// A small drawing for each product, so the shop ships no photo it has no right to. The markup is constant.

const at = (xs, draw) => xs.map(draw).join('');

const DRAWINGS = {
  'al-sadu-cushion': ['#fbeae7', `<rect x="44" y="24" width="112" height="108" rx="14" fill="#a3202c"/><path d="M44 46h112v12H44zm0 52h112v12H44z" fill="#1b1b1b"/>
    <path d="M44 62h112v32H44z" fill="#fff"/>${at([58, 86, 114, 142], (x) => `<path d="m${x} 64 13 14-13 14-13-14z" fill="#1b1b1b"/><path d="m${x} 71 6 7-6 7-6-7z" fill="#a3202c"/>`)}
    ${at([54, 70, 86, 102, 118, 134], (x) => `<path d="m${x} 42 6-10 6 10zm0 72 6 10 6-10z" fill="#fff"/>`)}`],
  'camel-wool-shawl': ['#f5ede0', `<path d="M36 40h128v72H36z" fill="#c69a63"/><path d="M50 40h10v72H50zm90 0h10v72h-10z" fill="#7b5230"/><path d="M66 40h4v72h-4zm64 0h4v72h-4z" fill="#f5ede0"/>
    <path d="M36 44H24m12 11H24m12 11H24m12 11H24m12 11H24m12 11H24m12 9H24M164 44h12m-12 11h12m-12 11h12m-12 11h12m-12 11h12m-12 11h12m-12 9h12" stroke="#7b5230" stroke-width="3"/>`],
  'talli-scarf': ['#efeaf5', `<path d="M62 24h34v96H62z" fill="#3b2a5c"/><path d="M96 24h42l-12 108H84z" fill="#553d80"/><path d="M62 106h34v8H62zm24 10h42l-1 9H85z" fill="#dfe3ea"/>
    <path d="m64 110 5-4 5 4 5-4 5 4 5-4 5 4M88 121l6-4 6 4 6-4 6 4 6-4 6 4" fill="none" stroke="#8d94a3" stroke-width="2"/><path d="M58 20h84v8H58z" fill="#7b5230"/>`],
  'clay-mabkhara': ['#f8ebe2', `<path d="M66 62h68l-12 32H78z" fill="#b5683c"/><path d="M60 52h80v12H60z" fill="#8f4c28"/><path d="M90 94h20v14H90zM72 108h56l8 22H64z" fill="#b5683c"/>
    <path d="m84 72 6 8-6 8-6-8zm16 0 6 8-6 8-6-8zm16 0 6 8-6 8-6-8zM92 130v-8a8 8 0 0 1 16 0v8z" fill="#5f2f17"/><path d="M88 46c-10-12 8-16 0-30m22 30c-10-12 8-16 0-30" fill="none" stroke="#b9b3ad" stroke-width="4" stroke-linecap="round"/>`],
  'finjan-set': ['#e3f1ee', at([[34, 96], [78, 96], [122, 96], [56, 56], [100, 56], [78, 16]], ([x, y]) => (
    `<path d="M${x} ${y}h44l-8 36H${x + 8}z" fill="#fff"/><path d="M${x} ${y}h44l-2 8H${x + 2}z" fill="#c9972f"/>
    <circle cx="${x + 22}" cy="${y + 21}" r="6" fill="#0f5a49"/>`))],
  'khoos-basket': ['#f3f2df', `<path d="M68 64c0-52 64-52 64 0" fill="none" stroke="#a87f35" stroke-width="7"/><path d="M46 60h108l-14 72H60z" fill="#d6b160"/><path d="M50 78h100l-3 14H53zm6 30h88l-3 12H59z" fill="#a3202c"/>
    <path d="m54 92 8-14 8 14 8-14 8 14 8-14 8 14 8-14 8 14 8-14 8 14 8-14" fill="none" stroke="#f3f2df" stroke-width="3"/><path d="M42 56h116v10H42z" fill="#a87f35"/>`],
  'surood-mat': ['#f3f2df', `<circle cx="100" cy="78" r="60" fill="#d6b160"/><circle cx="100" cy="78" r="49" fill="none" stroke="#a3202c" stroke-width="7"/><circle cx="100" cy="78" r="35" fill="none" stroke="#0f5a49" stroke-width="6"/>
    <circle cx="100" cy="78" r="22" fill="none" stroke="#a3202c" stroke-width="5" stroke-dasharray="8 6"/><circle cx="100" cy="78" r="8" fill="#a87f35"/>`],
  'wooden-dhow': ['#e2eff6', `<path d="M96 18h6v84h-6z" fill="#5a3319"/><path d="M104 22c34 16 46 42 44 68h-44z" fill="#fff"/><path d="M92 40v50H56c6-22 18-38 36-50z" fill="#f3e6cf"/><path d="M28 92c30 10 104 10 146-8-6 26-20 40-40 40H68c-20 0-34-12-40-32z" fill="#8a5229"/>
    <path d="M36 106c34 8 92 8 130-4l-4 8c-36 10-86 10-122 4z" fill="#c98d52"/><path d="M20 134q10-8 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0" fill="none" stroke="#3d87ab" stroke-width="4"/>`],
  'mandoos-chest': ['#f4e9df', `<path d="M40 72h120v52H40z" fill="#6b2f1b"/><path d="M46 38h108l6 34H40z" fill="#8a4226"/><path d="M48 124h14v10H48zm90 0h14v10h-14z" fill="#4a1f11"/>
    <g fill="#e0b23f">${at([52, 68, 84, 116, 132, 148], (x) => `<circle cx="${x}" cy="82" r="3.5"/><circle cx="${x}" cy="114" r="3.5"/><circle cx="${x}" cy="54" r="3.5"/>`)}<path d="M90 64h20v26H90z"/></g><circle cx="100" cy="77" r="4" fill="#4a1f11"/>`],
  'leather-naal': ['#f4e9df', `${at([44, 108], (x) => `<path d="M${x} 58c0-44 48-44 48 0 0 24-8 34-6 54 2 26-38 26-36 0 2-20-6-30-6-54z" fill="#5a3319"/><path d="M${x + 5} 58c0-36 38-36 38 0 0 24-8 34-6 54 0 18-26 18-26 0 2-20-6-30-6-54z" fill="#b87a44"/><path d="M${x - 2} 62c14-20 38-20 52 0v16c-14-16-38-16-52 0z" fill="#2f190c"/><path d="M${x + 24} 30v24" stroke="#2f190c" stroke-width="6"/>`)}`],
  'brass-dallah': ['#fdf3d8', `<path d="M96 14h8v12h-8z" fill="#a9771b"/><path d="M78 42c4-20 40-20 44 0z" fill="#d9a21b"/><path d="M80 42h40l-6 24c20 12 26 34 18 62H68c-8-28-2-50 18-62z" fill="#e0b23f"/><path d="M74 66 34 46c-4 14 10 34 36 44z" fill="#d9a21b"/>
    <path d="M118 50c44-8 44 58 14 64" fill="none" stroke="#a9771b" stroke-width="8"/><path d="M84 62h32v7H84zM66 122h68v10H66z" fill="#a9771b"/><path d="m100 82 11 13-11 13-11-13z" fill="#0f5a49"/>`],
  'pearl-bracelet': ['#e6eef3', `<g fill="#fff" stroke="#a9bac6" stroke-width="2">${at([...Array(16).keys()], (i) => `<circle cx="${(100 + 54 * Math.cos(i * Math.PI / 8)).toFixed(1)}" cy="${(80 + 46 * Math.sin(i * Math.PI / 8)).toFixed(1)}" r="10"/>`)}</g>
    <path d="M90 24h20v18H90z" fill="#8d9aa6"/><path d="M96 29h8v8h-8z" fill="#e6eef3"/>`],
};

export function drawingOf(id) {
  const [ground, shapes] = DRAWINGS[id];
  const holder = document.createElement('div');
  holder.className = 'art';
  holder.style.background = ground;
  holder.innerHTML = `<svg viewBox="0 0 200 156" aria-hidden="true">${shapes}</svg>`;
  return holder;
}
