const paths = {
  book: '<path d="M3 5.5c3.5-1.5 6.5-1 9 1 2.5-2 5.5-2.5 9-1v14c-3.5-1.5-6.5-1-9 1-2.5-2-5.5-2.5-9-1zM12 6.5v14"/>',
  test: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2m-6 9 2 2 4-5"/>',
  translate: '<path d="M3 5h12M9 3v2m4 0c-.5 5-4 8-9 10m2-7c1 2 3 4 6 5m1 8 4.5-11L22 21m-7-4h5"/>',
  campus: '<path d="M3 9h18L12 3zm0 12h18M6 12v6m4-6v6m4-6v6m4-6v6"/>',
  user: '<circle cx="12" cy="8" r="3.3"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c4 4 4 14 0 18-4-4-4-14 0-18z"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
  bookmark: '<path d="M6 4h12v17l-6-4-6 4z"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  cross: '<path d="m6 6 12 12M18 6 6 18"/>',
  equation: '<path d="m5 8 7 8m0-8-7 8m10-5h5m-5 3h5"/>',
  percent: '<path d="M6 18 18 6"/><circle cx="7" cy="7" r="2"/><circle cx="17" cy="17" r="2"/>',
  triangle: '<path d="M5 5v14h14zm0 10h4v4"/>',
  speed: '<path d="M4 17a8 8 0 1 1 16 0M12 17l4-5M3 17h18"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
  droplet: '<path d="M12 3c4 5 7 8 7 12a7 7 0 1 1-14 0c0-4 3-7 7-12z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>'
};

export function icon(name, size = 22) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
}
