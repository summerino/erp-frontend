<template>
  <div class="d-flex flex-column flex-grow-1">
    <v-row dense>
      <v-col v-for="kpi in kpis" :key="kpi.label" cols="12" sm="6" lg="3">
        <v-card class="pa-4 fill-height">
          <div class="d-flex align-center">
            <v-icon large :color="kpi.color" class="mr-3">{{ kpi.icon }}</v-icon>
            <div>
              <div class="caption text--secondary">{{ kpi.label }}</div>
              <div class="text-h6 font-weight-bold">{{ kpi.value }}</div>
            </div>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <v-row dense>
      <v-col cols="12" md="8">
        <v-card class="pa-4 fill-height">
          <div class="subtitle-1 font-weight-bold mb-2">Sales vs purchases by month</div>
          <div class="chart-box"><canvas ref="monthly"></canvas></div>
        </v-card>
      </v-col>
      <v-col cols="12" md="4">
        <v-card class="pa-4 fill-height">
          <div class="subtitle-1 font-weight-bold mb-2">Receivables</div>
          <div class="chart-box"><canvas ref="receivables"></canvas></div>
        </v-card>
      </v-col>
      <v-col cols="12">
        <v-card class="pa-4">
          <div class="subtitle-1 font-weight-bold mb-2">Top 5 customers by sales</div>
          <div class="chart-box"><canvas ref="customers"></canvas></div>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script>
import {
  Chart, BarController, DoughnutController, BarElement, ArcElement,
  CategoryScale, LinearScale, Tooltip, Legend
} from 'chart.js'
import api from '@/services/axios.service'
import { formatCurrency } from '@/filters/formatCurrency'

Chart.register(BarController, DoughnutController, BarElement, ArcElement, CategoryScale, LinearScale, Tooltip, Legend)

const money = (v) => formatCurrency(v)
const short = (v) => new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(v)

export default {
  data() {
    return { summary: null }
  },
  computed: {
    kpis() {
      const s = this.summary || {}

      return [
        { label: 'Sales this month', value: money(s.salesThisMonth || 0), icon: 'mdi-cash-plus', color: 'primary' },
        { label: 'Purchases this month', value: money(s.purchasesThisMonth || 0), icon: 'mdi-cart-outline', color: 'secondary' },
        { label: 'Outstanding receivables', value: money(s.outstanding || 0), icon: 'mdi-account-cash-outline', color: 'warning' },
        { label: 'Active customers', value: s.customers || 0, icon: 'mdi-account-group-outline', color: 'success' }
      ]
    }
  },
  async mounted() {
    this.$store.commit('app/setBreadcrumbs', [])
    this.summary = (await api.getAll('dashboard')).data
    this.charts = this.draw(this.summary)
  },
  beforeDestroy() {
    (this.charts || []).forEach((c) => c.destroy())
  },
  methods: {
    draw(s) {
      const theme = this.$vuetify.theme.currentTheme
      Chart.defaults.color = this.$vuetify.theme.dark ? '#ccc' : '#555'
      const tooltipMoney = { callbacks: { label: (c) => `${c.dataset.label || c.label}: ${money(c.raw)}` } }
      const options = (extra) => ({ responsive: true, maintainAspectRatio: false, plugins: { tooltip: tooltipMoney }, ...extra })
      const month = (m) => new Date(`${m}-01T00:00:00`).toLocaleString('en', { month: 'short', year: 'numeric' })

      return [
        new Chart(this.$refs.monthly, {
          type: 'bar',
          data: {
            labels: s.monthly.map((x) => month(x.month)),
            datasets: [
              { label: 'Sales', data: s.monthly.map((x) => x.sales), backgroundColor: theme.primary },
              { label: 'Purchases', data: s.monthly.map((x) => x.purchases), backgroundColor: theme.secondary }
            ]
          },
          options: options({ scales: { y: { ticks: { callback: short } } } })
        }),
        new Chart(this.$refs.receivables, {
          type: 'doughnut',
          data: {
            labels: ['Paid', 'Not yet due', 'Overdue'],
            datasets: [{
              data: [s.receivables.paid, s.receivables.notDue, s.receivables.overdue],
              backgroundColor: [theme.success, theme.info, theme.error]
            }]
          },
          options: options({ plugins: { tooltip: tooltipMoney, legend: { position: 'bottom' } } })
        }),
        new Chart(this.$refs.customers, {
          type: 'bar',
          data: {
            labels: s.topCustomers.map((x) => x.name),
            datasets: [{ label: 'Sales', data: s.topCustomers.map((x) => x.total), backgroundColor: theme.primary }]
          },
          options: options({
            indexAxis: 'y',
            plugins: { tooltip: tooltipMoney, legend: { display: false } },
            scales: { x: { ticks: { callback: short } } }
          })
        })
      ]
    }
  }
}
</script>

<style scoped>
.chart-box {
  position: relative;
  height: 280px;
}
</style>
