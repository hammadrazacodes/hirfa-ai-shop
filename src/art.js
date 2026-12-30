// A small drawing for each product, so the shop ships no photo it has no right to. The markup is constant.

const DRAWINGS = {
  'ajrak-shawl': ['#e6ecf7', `<path d="M42 34h116v84H42z" fill="#8f1d2c"/><path d="M52 44h96v64H52z" fill="#1d2f6f"/>
    <g fill="#fff">${[70, 100, 130].flatMap((x) => [60, 92].map((y) => `<circle cx="${x}" cy="${y}" r="8"/>`)).join('')}</g>
    <g fill="#8f1d2c">${[70, 100, 130].flatMap((x) => [60, 92].map((y) => `<circle cx="${x}" cy="${y}" r="4"/>`)).join('')}</g>
    <path d="M46 118v12m12-12v12m12-12v12m12-12v12m12-12v12m12-12v12m12-12v12m12-12v12m12-12v12" stroke="#8f1d2c" stroke-width="3"/>`],
  'swati-wool-shawl': ['#f1eaf3', `<path d="M36 40h128v72H36z" fill="#4b2a56"/><path d="M48 40h18v72H48zm86 0h18v72h-18z" fill="#d9a21b"/>
    <path d="m57 44 7 8-7 8-7-8zm0 24 7 8-7 8-7-8zm0 24 7 8-7 8-7-8zm86-48 7 8-7 8-7-8zm0 24 7 8-7 8-7-8zm0 24 7 8-7 8-7-8z" fill="#8f1d2c"/>
    <path d="M36 44H24m12 11H24m12 11H24m12 11H24m12 11H24m12 11H24m12 9H24M164 44h12m-12 11h12m-12 11h12m-12 11h12m-12 11h12m-12 11h12m-12 9h12" stroke="#4b2a56" stroke-width="3"/>`],
  'sindhi-topi': ['#fbeceb', `<path d="M50 72c0-46 100-46 100 0z" fill="#b3263a"/><path d="M42 70h48l10-20 10 20h48v36H42z" fill="#8f1d2c"/>
    <g fill="#fff"><circle cx="58" cy="88" r="6"/><circle cx="79" cy="88" r="6"/><circle cx="100" cy="82" r="8"/><circle cx="121" cy="88" r="6"/><circle cx="142" cy="88" r="6"/></g>`],
  'blue-pottery-vase': ['#e2f0f5', `<path d="M86 24h28v16c0 12 28 22 28 50 0 26-16 44-42 44s-42-18-42-44c0-28 28-38 28-50z" fill="#fff"/>
    <path d="M84 24h32v9H84zM60 102h80l-4 10H64z" fill="#1d4fa3"/><g fill="#1d4fa3"><circle cx="100" cy="66" r="8"/><circle cx="100" cy="90" r="8"/><circle cx="88" cy="78" r="8"/><circle cx="112" cy="78" r="8"/></g><circle cx="100" cy="78" r="6" fill="#17a2a8"/>`],
  'blue-pottery-bowl': ['#e2f0f5', `<path d="M40 64h120c0 38-26 58-60 58S40 102 40 64z" fill="#fff"/><ellipse cx="100" cy="64" rx="60" ry="14" fill="#1d4fa3"/>
    <ellipse cx="100" cy="66" rx="48" ry="9" fill="#17a2a8"/><path d="m56 90 11-9 11 9 11-9 11 9 11-9 11 9 11-9 11 9" fill="none" stroke="#1d4fa3" stroke-width="4"/><path d="M80 120h40v9H80z" fill="#1d4fa3"/>`],
  'carved-box': ['#f3ece4', `<path d="M44 74h112v52H44z" fill="#6f3f1f"/><path d="M52 40h96l8 34H44z" fill="#8a5229"/><path d="M58 84h84v32H58z" fill="none" stroke="#c98d52" stroke-width="3"/>
    <path d="m100 86 14 14-14 14-14-14zm-28 5 9 9-9 9-9-9zm56 0 9 9-9 9-9-9z" fill="#c98d52"/><circle cx="100" cy="74" r="6" fill="#d9a21b"/>`],
  'walnut-tray': ['#f3ece4', `<rect x="32" y="48" width="136" height="68" rx="16" fill="#5a3319"/><rect x="46" y="60" width="108" height="44" rx="8" fill="#7d4a26"/>
    <path d="M52 72q48-12 96 0M52 84q48-12 96 0M52 96q48-12 96 0" stroke="#5a3319" stroke-width="2" fill="none"/><path d="M36 74v16M164 74v16" stroke="#f3ece4" stroke-width="5" stroke-linecap="round"/>`],
  'peshawari-chappal': ['#efe9e2', `<path d="M30 104c10-14 34-14 58-14 34 0 66-12 78 2 8 10 0 24-16 24H46c-12 0-20-4-16-12z" fill="#2c1a10"/>
    <path d="M92 92c2-26 26-44 44-34 18 8 26 24 22 36z" fill="#6f3f1f"/><path d="m104 88 38-30M122 92 98 68" stroke="#3d2314" stroke-width="9"/><path d="M42 92c-4-20 4-30 14-32l8 30" fill="none" stroke="#6f3f1f" stroke-width="8"/>`],
  'multani-khussa': ['#fbeceb', `<path d="M34 78c24 0 40 4 62 12 26 8 48 8 56-22 14 14 12 50-18 50H44c-12 0-14-22-10-40z" fill="#a51d49"/>
    <path d="M34 78c24 0 40 4 62 12l-6 10c-20-8-36-10-56-10z" fill="#d9a21b"/><path d="M34 116h104" stroke="#5a3319" stroke-width="6"/><g fill="#d9a21b"><circle cx="114" cy="104" r="5"/><circle cx="130" cy="98" r="4"/><circle cx="98" cy="106" r="4"/></g>`],
  'camel-skin-lamp': ['#fdf3d8', `<path d="M76 26h48l22 56H54z" fill="#f0a52b"/><path d="M62 62h76l4 10H58z" fill="#8f1d2c"/><path d="M92 82h16v12c20 6 24 32 4 36H88c-20-4-16-30 4-36z" fill="#c8641c"/>
    <g fill="#8f1d2c"><circle cx="86" cy="46" r="5"/><circle cx="100" cy="42" r="5"/><circle cx="114" cy="46" r="5"/><circle cx="100" cy="112" r="7"/></g>`],
  'truck-art-lantern': ['#e4f4ea', `<path d="M84 34a16 16 0 0 1 32 0" fill="none" stroke="#1c1f2b" stroke-width="5"/><path d="M70 50 84 34h32l14 16z" fill="#c4202f"/><path d="M66 50h68v66H66z" fill="#0f8a5f"/>
    <path d="M76 58h48v50H76z" fill="#ffd84a"/><path d="m100 64 6 13 14 2-10 10 2 14-12-7-12 7 2-14-10-10 14-2z" fill="#c4202f"/><path d="M60 116h80v12H60z" fill="#1d4fa3"/>`],
  'glass-bangles': ['#f1eaf3', `<g fill="none" stroke-width="7"><ellipse cx="78" cy="78" rx="34" ry="42" stroke="#a51d49"/><ellipse cx="90" cy="78" rx="34" ry="42" stroke="#d9a21b"/>
    <ellipse cx="102" cy="78" rx="34" ry="42" stroke="#0f8a5f"/><ellipse cx="114" cy="78" rx="34" ry="42" stroke="#1d4fa3"/><ellipse cx="126" cy="78" rx="34" ry="42" stroke="#a51d49"/></g>`],
};

export function drawingOf(id) {
  const [ground, shapes] = DRAWINGS[id];
  const holder = document.createElement('div');
  holder.className = 'art';
  holder.style.background = ground;
  holder.innerHTML = `<svg viewBox="0 0 200 156" aria-hidden="true">${shapes}</svg>`;
  return holder;
}
