<template>
  <div class="laras-dash flex-grow-1">
    <header class="laras-dash__head">
      <span class="laras-dash__mark" aria-hidden="true">DB</span>
      <div>
        <h1>Ringkasan Usaha</h1>
        <div class="laras-dash__period">{{ period }}</div>
      </div>
    </header>

    <v-alert v-if="failed" text tile type="error" class="mt-5 mb-0">
      Data ringkasan tidak dapat dimuat.
      <template v-slot:append>
        <v-btn text small color="error" @click="load">Muat ulang</v-btn>
      </template>
    </v-alert>

    <section class="laras-dash__kpis" aria-label="Angka utama">
      <div v-for="kpi in kpis" :key="kpi.label" class="laras-kpi" :class="{ 'laras-kpi--alert': kpi.alert }">
        <div class="laras-label">{{ kpi.label }}</div>
        <div class="laras-kpi__value">
          <small v-if="kpi.money">Rp</small>{{ summary ? kpi.value : '–' }}
        </div>
        <div class="laras-kpi__note">{{ summary ? kpi.note : 'Memuat…' }}</div>
      </div>
    </section>

    <section class="laras-dash__grid">
      <article class="laras-panel laras-panel--wide">
        <div class="laras-panel__title">Penjualan vs pembelian <span>per bulan</span></div>
        <div class="laras-chart laras-chart--tall"><canvas ref="monthly" aria-label="Penjualan dan pembelian per bulan" role="img"></canvas></div>
      </article>

      <article class="laras-panel laras-panel--narrow">
        <div class="laras-panel__title">Menunggu persetujuan <span>{{ queue.total }}</span></div>
        <table class="laras-queue">
          <thead>
            <tr><th>Dokumen</th><th class="laras-queue__age text-right">Menunggu</th></tr>
          </thead>
          <tbody>
            <tr v-for="doc in queue.rows" :key="doc.code" tabindex="0" @click="openQueue" @keyup.enter="openQueue">
              <td>
                <div class="laras-queue__code">{{ doc.code }}</div>
                <div class="laras-queue__meta">{{ doc.source }} · {{ doc.partner }}</div>
              </td>
              <td class="text-right">
                <span class="laras-status" :class="doc.days >= 7 ? 'laras-status--late' : 'laras-status--wait'">{{ doc.age }}</span>
              </td>
            </tr>
            <tr v-if="queue.loaded && !queue.rows.length">
              <td colspan="2" class="laras-queue__empty">Tidak ada dokumen yang menunggu persetujuan.</td>
            </tr>
          </tbody>
        </table>
        <v-btn v-if="queue.total" text small color="primary" class="mt-2 px-1" :to="{ name: 'approval' }">
          Buka antrean persetujuan
        </v-btn>
      </article>

      <article class="laras-panel laras-panel--narrow">
        <div class="laras-panel__title">Piutang <span>posisi hari ini</span></div>
        <div class="laras-chart"><canvas ref="receivables" aria-label="Komposisi piutang" role="img"></canvas></div>
      </article>

      <article class="laras-panel laras-panel--wide">
        <div class="laras-panel__title">Lima pelanggan teratas <span>penjualan 3 bulan</span></div>
        <div class="laras-chart"><canvas ref="customers" aria-label="Lima pelanggan dengan penjualan terbesar" role="img"></canvas></div>
      </article>
    </section>
  </div>
</template>

<script>
import {
  Chart, BarController, DoughnutController, BarElement, ArcElement,
  CategoryScale, LinearScale, Tooltip, Legend
} from 'chart.js'
import api from '@/services/axios.service'
import { numberFormat } from '@/filters/formatCurrency'

Chart.register(BarController, DoughnutController, BarElement, ArcElement, CategoryScale, LinearScale, Tooltip, Legend)

const INK = '#15201B'
const MUTED = '#4A5A52'
const GREEN = '#0E4D3A'
const GOLD = '#C9A227'
const VERMILION = '#D9462B'
const RULE = '#E3E5E0'
const DAY = 24 * 60 * 60 * 1000

const amount = (v) => numberFormat(v || 0, 0, '.', ',')
const money = (v) => `Rp ${amount(v)}`
const short = (v) => new Intl.NumberFormat('id', { notation: 'compact', maximumFractionDigits: 1 }).format(v)
const monthLabel = (m, opts) => new Date(`${m}-01T00:00:00`).toLocaleString('id', opts)

export default {
  data() {
    return {
      summary: null,
      failed: false,
      queue: { rows: [], total: 0, loaded: false }
    }
  },
  computed: {
    period() {
      const m = this.summary?.monthly || []

      if (!m.length) return 'Tiga bulan terakhir · faktur disetujui'

      return `${monthLabel(m[0].month, { month: 'short' })} – ${monthLabel(m[m.length - 1].month, { month: 'short', year: 'numeric' })} · faktur disetujui`
    },
    kpis() {
      const s = this.summary || {}
      const months = (s.monthly || []).length || 1
      const r = s.receivables || {}

      return [
        { label: 'Penjualan 3 bulan', value: amount(s.sales), money: true, note: `rata-rata Rp ${amount(s.sales / months)} per bulan` },
        { label: 'Pembelian 3 bulan', value: amount(s.purchases), money: true, note: `rata-rata Rp ${amount(s.purchases / months)} per bulan` },
        { label: 'Piutang lewat jatuh tempo', value: amount(r.overdue), money: true, alert: true, note: `dari Rp ${amount(s.outstanding)} piutang terbuka` },
        { label: 'Pelanggan aktif', value: amount(s.customers), note: 'terdaftar dan aktif' }
      ]
    }
  },
  mounted() {
    this.load()
  },
  beforeDestroy() {
    this.destroyCharts()
  },
  methods: {
    async load() {
      this.failed = false
      this.loadQueue()
      try {
        this.summary = (await api.getAll('dashboard')).data
        this.destroyCharts()
        this.charts = this.draw(this.summary)
      } catch (e) {
        this.failed = true
      }
    },
    async loadQueue() {
      try {
        const { data } = await api.getAll('approval', {
          params: { skip: 0, take: 5, filters: '[]', sorts: JSON.stringify([{ field: 'date', direction: 'asc' }]) }
        })
        const today = new Date().setHours(0, 0, 0, 0)

        this.queue = {
          loaded: true,
          total: data.rowCount || 0,
          rows: (data.tableData || []).map((x) => {
            const days = Math.max(0, Math.round((today - new Date(x.date).setHours(0, 0, 0, 0)) / DAY))

            return {
              code: x.code,
              source: x.sourceTrans,
              partner: (x.descr || '').split(' - ').slice(1).join(' - ') || x.descr,
              days,
              age: days === 0 ? 'HARI INI' : `${days} HARI`
            }
          })
        }
      } catch (e) {
        this.queue = { rows: [], total: 0, loaded: true }
      }
    },
    openQueue() {
      this.$router.push({ name: 'approval' })
    },
    destroyCharts() {
      (this.charts || []).forEach((c) => c.destroy())
      this.charts = []
    },
    draw(s) {
      Chart.defaults.color = MUTED
      Chart.defaults.font.family = 'Archivo, "Segoe UI", Arial, sans-serif'
      Chart.defaults.font.size = 12
      Chart.defaults.borderColor = RULE

      const tooltip = {
        backgroundColor: INK,
        cornerRadius: 0,
        padding: 10,
        callbacks: { label: (c) => ` ${c.dataset.label || c.label}: ${money(c.raw)}` }
      }
      const legend = { position: 'bottom', align: 'start', labels: { boxWidth: 12, boxHeight: 12, color: INK } }
      const options = (extra) => ({ responsive: true, maintainAspectRatio: false, animation: matchMedia('(prefers-reduced-motion: reduce)').matches ? false : { duration: 400 }, ...extra })
      const bar = { borderRadius: 0, maxBarThickness: 48, categoryPercentage: 0.6, barPercentage: 0.9 }
      const valueAxis = { grid: { color: RULE, drawBorder: false }, ticks: { callback: short } }

      return [
        new Chart(this.$refs.monthly, {
          type: 'bar',
          data: {
            labels: s.monthly.map((x) => monthLabel(x.month, { month: 'short', year: 'numeric' })),
            datasets: [
              { label: 'Penjualan', data: s.monthly.map((x) => x.sales), backgroundColor: GREEN, ...bar },
              { label: 'Pembelian', data: s.monthly.map((x) => x.purchases), backgroundColor: GOLD, ...bar }
            ]
          },
          options: options({
            plugins: { tooltip, legend },
            scales: { x: { grid: { display: false }, ticks: { color: INK } }, y: valueAxis }
          })
        }),
        new Chart(this.$refs.receivables, {
          type: 'doughnut',
          data: {
            labels: ['Lunas', 'Belum jatuh tempo', 'Lewat jatuh tempo'],
            datasets: [{
              data: [s.receivables.paid, s.receivables.notDue, s.receivables.overdue],
              backgroundColor: [GREEN, GOLD, VERMILION],
              borderColor: '#fff',
              borderWidth: 2
            }]
          },
          options: options({ cutout: '62%', plugins: { tooltip, legend } })
        }),
        new Chart(this.$refs.customers, {
          type: 'bar',
          data: {
            labels: s.topCustomers.map((x) => x.name),
            datasets: [{ label: 'Penjualan', data: s.topCustomers.map((x) => x.total), backgroundColor: GREEN, ...bar, maxBarThickness: 22 }]
          },
          options: options({
            indexAxis: 'y',
            plugins: { tooltip, legend: { display: false } },
            scales: { x: valueAxis, y: { grid: { display: false }, ticks: { color: INK } } }
          })
        })
      ]
    }
  }
}
</script>

<style scoped>
.laras-dash__head {
  display: flex;
  align-items: flex-end;
  gap: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid #D5D8D2;
}

.laras-dash__mark {
  display: grid;
  place-items: center;
  flex: none;
  width: 52px;
  height: 52px;
  background: #0E4D3A;
  color: #fff;
  font-size: 20px;
  font-weight: 800;
}

.laras-dash__head h1 {
  font-size: 30px;
  font-weight: 700;
  line-height: 1.15;
  color: #15201B;
}

.laras-dash__period {
  margin-top: 2px;
  font-size: 13px;
  color: #4A5A52;
}

.laras-dash__kpis,
.laras-dash__grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.laras-kpi {
  grid-column: span 3;
  padding: 18px 20px;
  background: #fff;
  border-top: 4px solid #0E4D3A;
}

.laras-kpi--alert {
  border-top-color: #D9462B;
}

.laras-label {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #4A5A52;
}

.laras-kpi__value {
  margin-top: 8px;
  font-size: 30px;
  font-weight: 700;
  line-height: 1.1;
  color: #15201B;
  white-space: nowrap;
}

.laras-kpi__value small {
  margin-right: 4px;
  font-size: 13px;
  font-weight: 600;
  color: #4A5A52;
}

.laras-kpi__note {
  margin-top: 6px;
  font-size: 13px;
  color: #4A5A52;
}

.laras-kpi--alert .laras-kpi__note {
  color: #B53A22;
  font-weight: 600;
}

.laras-panel {
  padding: 20px;
  background: #fff;
  min-width: 0;
}

.laras-panel--wide {
  grid-column: span 8;
}

.laras-panel--narrow {
  grid-column: span 4;
}

.laras-panel__title {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 16px;
  font-size: 15px;
  font-weight: 700;
  color: #15201B;
}

.laras-panel__title span {
  font-size: 13px;
  font-weight: 500;
  color: #4A5A52;
}

.laras-chart {
  position: relative;
  height: 240px;
}

.laras-chart--tall {
  height: 280px;
}

.laras-queue {
  width: 100%;
  table-layout: fixed;
  border-collapse: collapse;
  font-size: 13px;
}

.laras-queue th {
  padding: 0 6px 8px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  text-align: left;
  color: #4A5A52;
  border-bottom: 2px solid #15201B;
}

.laras-queue th.laras-queue__age {
  width: 100px;
}

.laras-queue td {
  padding: 9px 6px;
  border-bottom: 1px solid #E3E5E0;
  vertical-align: middle;
}

.laras-queue tbody tr {
  cursor: pointer;
  transition: background-color 0.15s;
}

.laras-queue tbody tr:hover {
  background: #F1F5F2;
}

.laras-queue__code,
.laras-queue__meta {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.laras-queue__code {
  font-weight: 700;
  color: #15201B;
}

.laras-queue__meta {
  margin-top: 2px;
  font-size: 13px;
  color: #4A5A52;
}

.laras-queue__empty {
  color: #4A5A52;
  cursor: default;
}

.laras-status {
  display: inline-block;
  width: 84px;
  padding: 3px 0;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-align: center;
}

.laras-status--wait {
  background: #F6EEC8;
  color: #6E5810;
}

.laras-status--late {
  background: #FBE5DF;
  color: #B53A22;
}

@media (max-width: 1263px) {
  .laras-kpi {
    grid-column: span 6;
  }
}

@media (max-width: 959px) {
  .laras-panel--wide,
  .laras-panel--narrow {
    grid-column: span 12;
  }
}

@media (max-width: 599px) {
  .laras-dash__kpis,
  .laras-dash__grid {
    gap: 12px;
  }

  .laras-kpi {
    grid-column: span 12;
  }
}
</style>
