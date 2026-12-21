"""NISHIT on the hard hat in the phone hero film (client, 2026-12-12; redone 2026-12-17: lower on the shell, just above the
brim, printed on it, and on the hat for the whole shot). The lettering and tracking are ../hero-nishit/helmet.py, shared
with the desktop film; the hat's track is track.json (python track.py). Run from this folder:
  python render.py preview 40,90,130     writes preview.jpg (crops)
  python render.py encode <out.mp4>      the site film
  python render.py lossless <out.mkv>    an FFV1 copy, to try encodes from
"""
import cv2, numpy as np, sys, subprocess
sys.path.insert(0, '../hero-nishit')
from helmet import load_track, Path, Shell, Lettering, name_alpha, ink_over

MASTER = 'C:/Users/USER/Downloads/Drone_shot_of_hotel_construction_c60e3202_1080p.mp4'
SITE = '_src/hero-mobile.mp4'  # the earlier phone film (the blurred mark patch); moved out of public/ on 2026-12-21
FF = 'C:/Users/USER/AppData/Local/CapCut/Apps/9.1.0.3879/ffmpeg.exe'
# the site encode: scrub-friendly (a keyframe every 8 frames, no B-frames), faststart. cq 19 (client, 2026-12-12: "quality too
# degraded" on phones): 95% of the frames' fine detail kept, 15.8 MB; cq 25 (7.2 MB, the first version) kept 86%
ENC = ['-c:v', 'h264_nvenc', '-preset', 'p7', '-tune', 'hq', '-multipass', '2', '-spatial-aq', '1', '-rc', 'vbr', '-cq', '19', '-b:v', '11M',
       '-maxrate', '15M', '-bufsize', '30M', '-g', '8', '-bf', '0', '-pix_fmt', 'yuv420p', '-movflags', '+faststart']
CFG = dict(
    ink=(70, 60, 54), alpha=0.9, blur=0.55, shutter=0.05,  # BGR, the desktop film's slate grey; the hat isn't motion-blurred in this clip
    # the shell at the reference frame 100 (see helmet.Shell): outline 512-597 wide, widest at 1006-1012, top 958, brim lip ~1020
    shell=dict(cx=554.5, y_eq=1009, a=43, top=958, text_y=1003, width=36.1, cap=6.4),
    # trusted track: the template fit 24-157, the white hat's box from 160 (under 20 px there); bridged between
    keys=(24, 157), blob=(160, 181), span=(22, 181),
    # the name is on from the hat rising into view to the end of the shot (the cut to the paper cross-fades over ~172-182)
    weight=([21, 22, 176, 181], [0, 1, 1, 0]),
)

def load(p):
    c = cv2.VideoCapture(p); F = []
    while True:
        ok, f = c.read()
        if not ok: break
        F.append(f)
    return F

L = Lettering(); SH = Shell(**CFG['shell'])

def path():
    T = load_track('track.json'); info, P = T['M']; _, B = T['blob']
    a, b = CFG['keys']; c, d = CFG['blob']
    over = {i: B[i] for i in B if c <= i <= d}
    keys = [i for i in P if a <= i <= b] + sorted(over)
    return Path(info, P, keys, win=(5, 9, 13), span=CFG['span'], override=over)

def frame(i, M, W, pm, PT):
    f = M[i].astype(np.float32)
    f = f * (1 - pm) + W[i].astype(np.float32) * pm
    w = float(np.interp(i, *CFG['weight']))
    if w <= 0.002 or not (PT.t[0] <= i <= PT.t[-1]): return f
    r = name_alpha(SH, L, PT, i, f.shape, CFG['shutter'], CFG['blur'])
    if r is None: return f
    x0, y0, a = r; reg = f[y0:y0 + a.shape[0], x0:x0 + a.shape[1]]
    col, al = ink_over(reg, a, CFG['ink'], CFG['alpha'] * w)
    f[y0:y0 + a.shape[0], x0:x0 + a.shape[1]] = reg * (1 - al) + col * al
    return f

if __name__ == '__main__':
    M = load(MASTER); W = load(SITE); N = len(M)
    # the generator's mark (bottom right), blurred out in the first site file: taken from it, feathered
    pm = np.zeros(M[0].shape[:2], np.float32)
    pm[1675:1808, 842:970] = 1; pm = cv2.GaussianBlur(pm, (0, 0), 5)[..., None]
    PT = path()
    if sys.argv[1] == 'preview':
        cr = []
        for i in [int(x) for x in sys.argv[2].split(',')]:
            f = np.clip(frame(i, M, W, pm, PT), 0, 255).astype(np.uint8)
            c = PT.W(i) @ [SH.cx, SH.text_y - 15, 1]; z = int(80 * PT.scale(i)) + 16
            g = cv2.copyMakeBorder(f, 300, 300, 300, 300, cv2.BORDER_CONSTANT)[int(c[1]) - z + 300:int(c[1]) + z + 300, int(c[0]) - z + 300:int(c[0]) + z + 300]
            g = cv2.resize(g, (300, 300), interpolation=cv2.INTER_CUBIC); cv2.putText(g, str(i), (4, 18), 0, .6, (0, 0, 255), 2); cr.append(g)
        while len(cr) % 6: cr.append(np.zeros_like(cr[0]))
        cv2.imwrite('preview.jpg', np.vstack([np.hstack(cr[k:k + 6]) for k in range(0, len(cr), 6)]))
    else:
        out = sys.argv[2]
        enc = ['-c:v', 'ffv1', '-level', '3'] if sys.argv[1] == 'lossless' else ENC
        p = subprocess.Popen([FF, '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', '1080x1920', '-r', '24', '-i', '-', '-an', *enc, out],
                             stdin=subprocess.PIPE, stderr=subprocess.DEVNULL)
        for i in range(N):
            p.stdin.write(np.clip(frame(i, M, W, pm, PT) + 0.5, 0, 255).astype(np.uint8).tobytes())
        p.stdin.close(); print('ffmpeg exit', p.wait())
