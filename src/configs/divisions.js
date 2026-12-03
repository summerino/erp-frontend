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
