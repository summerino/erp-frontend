<template>
  <div class="laras-auth d-flex flex-grow-1" :style="{ paddingTop: `${$vuetify.application.bar}px` }">
    <aside class="laras-auth__brand d-none d-md-flex">
      <div>
        <div class="d-flex align-center">
          <laras-mark :size="40" />
          <div class="laras-auth__word">{{ product.name }}</div>
        </div>
        <div class="laras-auth__tag">{{ product.tagline }}</div>
      </div>

      <div>
        <p class="laras-auth__lede">Penjualan, pembelian, persediaan dan akuntansi dalam satu buku.</p>
        <ul class="laras-auth__marks">
          <li v-for="m in divisions" :key="m.code"><b>{{ m.code }}</b>{{ m.name }}</li>
        </ul>
      </div>
    </aside>

    <main class="laras-auth__main d-flex flex-column flex-grow-1">
      <div class="d-flex d-md-none align-center mb-8">
        <laras-mark :size="36" />
        <div class="laras-auth__word laras-auth__word--ink">{{ product.name }}</div>
      </div>

      <div class="laras-auth__content w-full my-md-auto">
        <slot></slot>
      </div>

      <div class="laras-auth__version mt-8">{{ product.name }} {{ product.version }}</div>
    </main>
  </div>
</template>

<script>
import { mapState } from 'vuex'

import { divisionCode } from '@/configs/divisions'
import LarasMark from '../components/brand/LarasMark'

const MODULES = ['Penjualan', 'Pembelian', 'Persediaan', 'Keuangan', 'Akuntansi']

export default {
  components: {
    LarasMark
  },
  data: () => ({
    divisions: MODULES.map(name => ({ name, code: divisionCode(name) }))
  }),
  computed: {
    ...mapState('app', ['product'])
  }
}
</script>

<style scoped>
.laras-auth {
  min-height: 100%;
  background: #F4F3EF;
}

.laras-auth__brand {
  flex-direction: column;
  justify-content: space-between;
  width: 44%;
  max-width: 560px;
  padding: 48px 56px;
  background: #0E4D3A;
  color: #E7EFEA;
}

.laras-auth__word {
  margin-left: 16px;
  font-size: 30px;
  font-weight: 800;
  letter-spacing: 0.02em;
  line-height: 1;
  text-transform: uppercase;
  color: #fff;
}

.laras-auth__word--ink {
  margin-left: 12px;
  font-size: 20px;
  color: #0E4D3A;
}

.laras-auth__tag {
  margin-top: 14px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #9FC2B2;
}

.laras-auth__lede {
  max-width: 22ch;
  margin: 0 0 32px !important;
  font-size: 30px;
  font-weight: 700;
  line-height: 1.25;
  color: #fff;
}

.laras-auth__marks {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 10px 16px;
  margin: 0;
  padding: 18px 0 0 !important;
  list-style: none;
  border-top: 1px solid rgba(255, 255, 255, 0.18);
  font-size: 13px;
  font-weight: 500;
}

.laras-auth__marks li {
  display: flex;
  align-items: center;
  gap: 10px;
}

.laras-auth__marks b {
  display: inline-grid;
  place-items: center;
  width: 28px;
  height: 22px;
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
  font-size: 11px;
  font-weight: 800;
}

.laras-auth__main {
  align-items: center;
  padding: 32px 20px;
}

.laras-auth__content {
  max-width: 420px;
}

.laras-auth__version {
  font-size: 11px;
  letter-spacing: 0.08em;
  color: #4A5A52;
}
</style>
