const FACILITY_ICONS: [RegExp, string][] = [
  [/wi-?fi|internet/i, 'material-symbols:wifi'],
  [/\bac\b|pendingin/i, 'material-symbols:mode-fan-outline'],
  [/kamar mandi|km dalam|shower|toilet|wc/i, 'material-symbols:shower-outline'],
  [/kasur|ranjang|bed/i, 'material-symbols:bed-outline'],
  [/lemari/i, 'material-symbols:checkroom'],
  [/meja|kursi/i, 'material-symbols:desk'],
  [/\btv\b|televisi/i, 'material-symbols:tv-outline'],
  [/parkir|garasi/i, 'material-symbols:local-parking'],
  [/dapur|kulkas/i, 'material-symbols:kitchen-outline'],
  [/laundry|cuci/i, 'material-symbols:local-laundry-service-outline'],
  [/cctv|keamanan|satpam/i, 'material-symbols:videocam-outline'],
  [/kunci|akses/i, 'material-symbols:key-outline'],
  [/listrik/i, 'material-symbols:bolt-outline'],
  [/jendela/i, 'material-symbols:window-outline'],
  [/air panas|water heater/i, 'material-symbols:water-drop-outline'],
];

export const facilityIcon = (name: string) => FACILITY_ICONS.find(([pattern]) => pattern.test(name))?.[1] ?? 'material-symbols:check-circle-outline';
