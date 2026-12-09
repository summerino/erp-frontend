<template>
  <v-app>
    <v-system-bar v-if="demoBanner" app color="#F6EEC8" class="laras-demo justify-center text-caption" role="status">
      {{ demoBanner }}
    </v-system-bar>

    <!-- Layout component -->
    <!-- The free hosting tier sleeps when idle; hold the app until the API (and its DB) answer. -->
    <v-overlay :value="!apiReady && wakingSlow" z-index="9999999" color="#0E4D3A" opacity="1">
      <div class="d-flex flex-column align-center text-center px-4" role="status">
        <laras-mark :size="64" :tuning="!apiOffline" class="mb-6" />
        <div v-if="apiOffline" class="text-subtitle-1">Server demo sedang tidak tersedia. Coba lagi nanti.</div>
        <div v-else class="text-subtitle-1">Menyalakan server demo. Ini bisa memakan waktu hingga satu menit.</div>
      </div>
    </v-overlay>

    <component :is="currentLayout" v-if="isRouterLoaded && apiReady">
      <transition name="fade" mode="out-in">
        <router-view />
      </transition>
    </component>

    <v-snackbar v-model="toast.show" :timeout="toast.timeout" :color="toast.color" bottom right>
      <v-icon v-if="toast.icon" color="white" class="float-left" style="margin-right:4px">{{ toast.icon }}</v-icon>
      <div class="float-left" style="white-space:pre-line">{{ toastText }}</div>
      <v-btn v-if="toast.timeout === 0" color="white" text @click="toast.show = false">{{ $t('common.close') }}</v-btn>
    </v-snackbar>

    <v-overlay :value="loadOverlay" z-index="9999999" color="#15201B" opacity="0.4">
      <laras-mark :size="56" tuning />
    </v-overlay>
  </v-app>
</template>

<script>
import { mapState } from 'vuex'

import config from './configs'
import LarasMark from './components/brand/LarasMark'

// Layouts
import defaultLayout from './layouts/DefaultLayout'
import simpleLayout from './layouts/SimpleLayout'
import authLayout from './layouts/AuthLayout'
import errorLayout from './layouts/ErrorLayout'

/*
|---------------------------------------------------------------------
| Main Application Component
|---------------------------------------------------------------------
|
| In charge of choosing the layout according to the router metadata
|
*/
export default {
  components: {
    LarasMark,
    defaultLayout,
    simpleLayout,
    authLayout,
    errorLayout
  },
  data: () => ({
    demoBanner: process.env.VUE_APP_DEMO_BANNER,
    apiReady: false,
    wakingSlow: false,
    apiOffline: false
  }),
  async created() {
    const slowTimer = setTimeout(() => { this.wakingSlow = true }, 1000)
    const giveUpAt = Date.now() + (3 * 60 * 1000)

    while (Date.now() < giveUpAt) {
      try {
        const res = await fetch(`${process.env.VUE_APP_API_BASE_URL}/health`, { signal: AbortSignal.timeout(20000) })

        if (res.ok) {
          clearTimeout(slowTimer)
          this.apiReady = true

          return
        }
      } catch (e) {
        // still starting; retry below
      }
      await new Promise((resolve) => setTimeout(resolve, 3000))
    }
    this.apiOffline = true
  },
  computed: {
    ...mapState('app', ['toast', 'loadOverlay']),
    // Plain text only: messages carry user-typed names. Keep the API's <br/> and &bull; readable.
    toastText() {
      return String(this.toast.message ?? '')
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/&bull;/g, '•')
        .replace(/&nbsp;/g, ' ')
    },
    isRouterLoaded: function () {
      if (this.$route.name !== null) return true

      return false
    },
    currentLayout: function () {
      const layout = this.$route.meta.layout || 'default'

      return `${layout}Layout`
    }
  },
  head: {
    link: [
      // adds config/icons into the html head tag
      ...config.icons.map((href) => ({ rel: 'stylesheet', href }))
    ]
    // script: [
    //   { type: 'text/javascript', src: 'https://cdn.boldreports.com/3.1.45/scripts/common/ej2-base.min.js', body: true, async: true },
    //   { type: 'text/javascript', src: 'https://cdn.boldreports.com/3.1.45/scripts/common/ej2-data.min.js', body: true, async: true },
    //   { type: 'text/javascript', src: 'https://cdn.boldreports.com/3.1.45/scripts/common/ej2-pdf-export.min.js', body: true, async: true },
    //   { type: 'text/javascript', src: 'https://cdn.boldreports.com/3.1.45/scripts/common/ej2-svg-base.min.js', body: true, async: true }
    // ]
  }
}
</script>

<style scoped>
.laras-demo.v-system-bar {
  color: #6E5810;
  font-weight: 600;
  letter-spacing: 0.02em;
}

/**
 * Transition animation between pages
 */
.fade-enter-active,
.fade-leave-active {
  transition-duration: 0.2s;
  transition-property: opacity;
  transition-timing-function: ease;
}

.fade-enter,
.fade-leave-active {
  opacity: 0;
}
</style>
