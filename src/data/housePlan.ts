// The floor plan drawn in pen at the start of the homepage walk (WalkStory.tsx; client, 2026-12-05, after a blueprint
// reference image). A plan of the house in the client's photo (residence-exterior.webp): its ground floor, front garden,
// steps and path, drawn in the photo's own pixels (viewBox 1448 x 1086), so that when the sheet tilts back the house's
// front wall lies under the front of the house in the photo (the sheet tilts about y = 905, the foot of the steps).
// The rooms behind the front are a plausible layout only (no real plan was supplied); no names or sizes are written on it.
// Items are drawn in this order; `w` is the pen's width, `o` its strength, `label` a letter in a grid bubble.
export type PlanItem = { d: string; w: number; o?: number; label?: { x: number; y: number; t: string } };

export const PLAN_W = 1448;
export const PLAN_H = 1086;

const P: PlanItem[] = [];
const add = (d: string, w: number, o?: number) => P.push({ d, w, o });
const rect = (x0: number, y0: number, x1: number, y1: number) => `M${x0} ${y0}H${x1}V${y1}H${x0}Z`;
const circle = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;

// grid lines with their bubbles (construction lines running past the drawing, as on a working plan)
const GX = [120, 380, 640, 800, 950];
const GY = [360, 620, 860];
GX.forEach((x, i) => { P.push({ d: `${circle(x, 30, 15)}M${x} 45V1068`, w: 1, o: .5, label: { x, y: 30, t: String(i + 1) } }); });
GY.forEach((y, i) => { P.push({ d: `${circle(30, y, 15)}M45 ${y}H1430`, w: 1, o: .5, label: { x: 30, y, t: 'ABC'[i] } }); });
add('M45 1040H1430', 1, .4);
add('M1090 45V1068', 1, .35);
add('M60 300H1390V1040', 1.2, .55); // plot boundary
add('M60 300V1040', 1.2, .55);

// outside walls, with their openings left as gaps
add('M120 860V545M120 455V360H180M300 360H450M580 360H950V470M950 400V360', 10);
add('M950 470V860H920M815 860H790M720 860H655M585 860H410M410 860H120', 10);
add('M640 860H655', 10);
// inside walls
add('M380 360V620', 6);
add('M120 620H300M350 620H560M610 620H640', 6);
add('M640 360V740M640 800V860', 6);
add('M800 360V560M800 610V860', 6);
add('M800 520H950', 6);
add('M640 700H800', 6);
// windows (three lines in the gap), doors (leaf and swing), the side gate (slats)
add('M410 853H585M410 860H585M410 867H585', 1.4);
add('M180 353H300M180 360H300M180 367H300', 1.4);
add('M450 353H580M450 360H580M450 367H580', 1.4);
add('M113 455V545M120 455V545M127 455V545', 1.4);
add('M943 400V470M950 400V470M957 400V470', 1.4);
add('M720 860V790A70 70 0 0 1 790 860', 1.6);
add('M300 620V570A50 50 0 0 1 350 620', 1.6);
add('M560 620V570A50 50 0 0 1 610 620', 1.6);
add('M800 560H850A50 50 0 0 1 800 610', 1.6);
add('M640 740H700A60 60 0 0 1 640 800', 1.6);
add('M815 860H920' + [830, 845, 860, 875, 890, 905].map((x) => `M${x} 852V868`).join(''), 1.4);
// stairs: treads, the landing, the direction arrow
add(Array.from({ length: 13 }, (_, i) => `M652 ${388 + i * 22}H788`).join('') + 'M720 388V672', 1.2);
add('M720 660V420M708 436L720 420L732 436', 1.2);
// living: L sofa, coffee table, dining table and chairs
add('M150 650H360V695H195V830H150Z', 1.8);
add(rect(230, 720, 330, 785), 1.6);
add(rect(450, 690, 600, 770), 1.6);
add([470, 515, 560].map((x) => rect(x, 668, x + 30, 686) + rect(x, 774, x + 30, 792)).join(''), 1.4);
// bedroom: bed with pillows, nightstands, wardrobe
add(rect(170, 400, 330, 585) + 'M170 450H330', 1.8);
add(rect(185, 410, 245, 440) + rect(255, 410, 315, 440), 1.4);
add(rect(135, 400, 165, 430) + rect(335, 400, 365, 430), 1.4);
add(rect(132, 600, 300, 612), 1.2);
// kitchen: counters, hob, sink, island
add('M390 372H630V600H592V410H390Z', 1.8);
add(circle(450, 391, 9) + circle(480, 391, 9) + rect(540, 378, 580, 402), 1.2);
add(rect(450, 480, 545, 540), 1.6);
// toilet and utility
add(rect(905, 372, 940, 395) + 'M922 395c-16 0-20 32 0 36c20-4 16-36 0-36', 1.4);
add(rect(812, 470, 862, 508) + circle(837, 489, 12), 1.4);
add(rect(812, 372, 880, 440) + 'M812 372L880 440M880 372L812 440', 1.1);
add(rect(880, 540, 940, 600) + circle(910, 570, 20), 1.4);
// front: planter with plants, steps, path with its tiles, lawn
add(rect(104, 868, 645, 900), 1.6);
add([150, 230, 300, 370, 440, 520, 600].map((x) => circle(x, 884, 9)).join(''), 1.1);
add([872, 888, 904, 920].map((y) => `M650 ${y}H800`).join(''), 1.4);
add('M650 930H1000L1300 1040H560Z', 1.6);
add([700, 780, 860, 940].map((x) => `M${x} 930L${x - 60 + (x - 650) * .55} 1040`).join('') + 'M610 985H1150', 1, .7);
add(Array.from({ length: 34 }, (_, i) => { const x = 80 + (i % 17) * 30, y = 960 + Math.floor(i / 17) * 40 + (i % 2) * 8; return `M${x} ${y + 10}l5 -12l5 12`; }).join(''), 1, .7);
// trees, the right boundary wall and its planting
add(circle(70, 800, 52) + 'M48 780c14 18 28 8 44 30M60 830c10-16 22-20 30-6', 1.2, .8);
add(circle(1210, 880, 40) + 'M1192 868c12 14 22 6 34 24', 1.2, .8);
add('M1090 860H1390M1090 878H1390', 1.4);
add([1130, 1180, 1230, 1280, 1330].map((x) => circle(x, 905 + (x % 3) * 6, 10)).join(''), 1, .8);
// dimension line under the plan, north point
add('M120 1060H950' + GX.map((x) => `M${x - 6} 1066L${x + 6} 1054`).join(''), 1, .6);
P.push({ d: circle(1340, 180, 26) + 'M1340 214V146M1328 166L1340 146L1352 166', w: 1.3, label: { x: 1340, y: 236, t: 'N' } });

export const PLAN: PlanItem[] = P;
