// Division marks: every module's square two-letter code, shown on the rail and in the top bar.
const CODES = {
  'Dashboard': 'DB',
  'Umum': 'UM',
  'Persediaan': 'PS',
  'Pembelian': 'PB',
  'Penjualan': 'PJ',
  'Ekspedisi': 'EK',
  'Keuangan': 'KU',
  'Akuntansi': 'AK',
  'Manajemen Aset': 'MA',
  'Sumber Daya Manusia': 'SD',
  'Mobile Penjual': 'MP',
  'Mobile Gudang': 'MG',
  'Manajemen Sistem': 'SM',
  'Parameter': 'PR'
}

// Modules added later in the menu table fall back to their initials.
export function divisionCode(name = '') {
  if (CODES[name]) return CODES[name]
  const words = name.trim().split(/\s+/)

  return (words.length > 1 ? words[0][0] + words[1][0] : name.slice(0, 2)).toUpperCase()
}

// Every module repeats the same submenu kinds, so each kind gets one icon the eye learns once.
// The menu table's own icons (a circled M, a clipboard, a line) are too generic to tell apart in the narrow rail.
const KIND_ICONS = {
  'Data Master': 'mdi-database-outline',
  'Transaksi': 'mdi-file-document-edit-outline',
  'Laporan': 'mdi-chart-box-outline',
  'Utilitas': 'mdi-cog-outline'
}

export function menuIcon(item = {}) {
  return KIND_ICONS[item.text] || item.icon || 'mdi-circle-medium'
}

// The chain of menu labels that leads to a route, e.g. ['Penjualan', 'Transaksi', 'Order Penjualan'].
export function menuTrail(menu, routeName, trail = []) {
  for (const node of menu || []) {
    const here = node.text ? [...trail, node.text] : trail

    if (node.link === routeName) return here
    const found = menuTrail(node.items, routeName, here)

    if (found) return found
  }

  return null
}
