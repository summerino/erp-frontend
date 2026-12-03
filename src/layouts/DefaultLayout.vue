<template>
  <div class="d-flex flex-grow-1">
    <!-- Navigation: the green rail -->
    <v-navigation-drawer
      v-model="drawer"
      app
      dark
      floating
      width="248"
      mini-variant-width="72"
      :mini-variant="collapsed"
      :expand-on-hover="collapsed"
      color="primary"
      class="laras-rail"
      :right="$vuetify.rtl"
    >
      <template v-slot:prepend>
        <div class="laras-brand">
          <div class="d-flex align-center">
            <laras-mark :size="36" />
            <div class="laras-wordmark laras-rail__wide">{{ product.name }}</div>
          </div>
          <div class="laras-tagline laras-rail__wide">{{ product.tagline }}</div>
        </div>
      </template>

      <main-menu :menu="navigation.menu" :active="trail[0]" />

      <template v-slot:append>
        <div class="laras-version laras-rail__wide">{{ product.name }} {{ product.version }}</div>
      </template>
    </v-navigation-drawer>

    <!-- Top bar: where you are, for which company, as whom -->
    <v-app-bar app flat color="white" height="64" class="laras-topbar">
      <v-app-bar-nav-icon :aria-label="menuToggleLabel" class="ml-n2 mr-2" @click.stop="toggleMenu"></v-app-bar-nav-icon>

      <div class="d-flex align-center min-w-0">
        <span v-if="division && $route.name !== 'dashboard'" class="laras-division mr-3" aria-hidden="true">{{ division }}</span>
        <nav class="laras-crumbs text-truncate" aria-label="Lokasi halaman">
          <span>{{ product.name }}</span>
          <template v-for="(crumb, i) in trail">
            <span :key="`s${i}`" class="laras-crumbs__sep">/</span>
            <b v-if="i === trail.length - 1" :key="i">{{ crumb }}</b>
            <span v-else :key="i">{{ crumb }}</span>
          </template>
        </nav>
      </div>

      <v-spacer></v-spacer>

      <div v-if="companyName" class="laras-company d-none d-sm-block mr-4 text-truncate">{{ companyName }}</div>
      <toolbar-user />
    </v-app-bar>

    <v-main>
      <v-container class="fill-height laras-page" :fluid="!isContentBoxed">
        <v-layout>
          <slot></slot>
        </v-layout>
      </v-container>
    </v-main>
  </div>
</template>

<script>
import { mapState } from 'vuex'

import api from '@/services/axios.service'
import auth from '@/services/authorization.service'

import { divisionCode, menuTrail } from '@/configs/divisions'
import LarasMark from '../components/brand/LarasMark'
import MainMenu from '../components/navigation/MainMenu'
import ToolbarUser from '../components/toolbar/ToolbarUser'

const COLLAPSED_KEY = 'laras.railCollapsed'

function readCollapsed() {
  try {
    return localStorage.getItem(COLLAPSED_KEY) === '1'
  } catch (e) {
    return false
  }
}

export default {
  components: {
    LarasMark,
    MainMenu,
    ToolbarUser
  },
  
  data() {
    return {
      drawer: null,
      collapsed: readCollapsed(),
      navigation: []
    }
  },

  created: function () {
    this.getCompanyInfo()
    this.getMenu()
    this.getAction()
  },
  
  computed: {
    ...mapState({
      product: state => state.app.product,
      isContentBoxed: state => state.app.isContentBoxed,
      companyName: state => state.api.companyName,
      endpoint: state => state.api.endpoint
    }),
    trail() {
      // A submenu and its only page often share a name ("Pelanggan / Pelanggan"); show it once.
      return (menuTrail(this.navigation.menu, this.$route.name) || []).filter((x, i, all) => x !== all[i - 1])
    },
    // large screens collapse the rail to its marks; smaller ones slide the drawer in and out
    canCollapse() {
      return this.$vuetify.breakpoint.lgAndUp
    },
    menuToggleLabel() {
      if (!this.canCollapse) return this.drawer ? 'Tutup menu' : 'Buka menu'

      return this.collapsed ? 'Lebarkan menu' : 'Ciutkan menu'
    },
    division() {
      return this.trail.length ? divisionCode(this.trail[0]) : ''
    }
  },

  methods: {
    toggleMenu() {
      if (!this.canCollapse) {
        this.drawer = !this.drawer

        return
      }
      this.collapsed = !this.collapsed
      try {
        localStorage.setItem(COLLAPSED_KEY, this.collapsed ? '1' : '')
      } catch (e) {
        // storage blocked: the choice lasts for this visit only
      }
    },
    getCompanyInfo() {
      api.getAll(this.endpoint.systemManagement.companyProfile, {
        params: {
          filters: JSON.stringify([{
            field: 'catalogTenantId',
            operator: 'eq',
            keyword: auth.getUserInfo()?.TenantId ?? 0
          }])
        }
      })
        .then(response => {
          this.$store.commit('api/setCompanyInfo', response.data.tableData[0])
        })
    },
    getMenu() {
      api.getAll(`${this.endpoint.systemManagement.menu}/navigation`, {})
        .then(response => {
          this.navigation = {
            menu: response.data
          }
        })
    },
    async getAction() {
      const resp = await api.getAll(this.endpoint.systemManagement.action)
      this.$store.commit('api/setAction', resp.data)
    }
  }
}
</script>

<style lang="scss">
// Collapse and expand: rail width, top bar and page padding move together on one curve.
// Every mark and icon is anchored so its centre is 36px from the rail's edge in both widths,
// so nothing re-centres mid-motion; text fades instead of popping out.
$rail-motion: 240ms cubic-bezier(0.2, 0.8, 0.2, 1);

.laras-rail.v-navigation-drawer {
  transition: transform $rail-motion, width $rail-motion, visibility $rail-motion;

  // a pointer passing across the collapsed rail should not fling it open
  &.v-navigation-drawer--is-mouseover,
  &.v-navigation-drawer--is-mouseover .laras-rail__wide,
  &.v-navigation-drawer--is-mouseover .laras-menu__label {
    transition-delay: 120ms;
  }
}

.v-application .v-main,
.v-application .laras-topbar {
  transition-duration: 240ms !important;
  transition-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1) !important;
}

@media (prefers-reduced-motion: reduce) {
  .laras-rail.v-navigation-drawer,
  .v-application .v-main,
  .v-application .laras-topbar {
    transition: none !important;
  }
}

.laras-rail {
  // a scrollbar would steal width and shift every mark; the rail still scrolls by wheel, touch and keys
  .v-navigation-drawer__content {
    overflow-x: hidden;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }

  .laras-rail__wide {
    white-space: nowrap;
    transition: opacity 160ms ease-out;
  }

  &.v-navigation-drawer--mini-variant {
    .laras-rail__wide {
      opacity: 0;
    }

    // only module marks and submenu kinds show; open submenus fold away
    .v-list-group__items {
      display: none;
    }
  }

  // left-anchored in both widths (Vuetify centres items when collapsed, which shifts the icons)
  .v-list-item {
    justify-content: flex-start !important;
    padding: 0 12px;
  }

  .laras-brand {
    padding: 24px 18px 20px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.14);
  }

  .laras-wordmark {
    margin-left: 12px;
    font-size: 30px;
    font-weight: 800;
    letter-spacing: 0.02em;
    line-height: 1;
    text-transform: uppercase;
    color: #fff;
  }

  .laras-tagline {
    margin-top: 10px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #9FC2B2;
  }

  .laras-version {
    padding: 12px 18px;
    font-size: 11px;
    letter-spacing: 0.08em;
    color: #9FC2B2;
    border-top: 1px solid rgba(255, 255, 255, 0.14);
  }

  .v-list-item,
  .v-list-item .v-list-item__title {
    color: #E7EFEA !important;
  }

  .v-list-item .v-icon {
    color: #CFE0D7 !important;
  }

  .v-list-item.laras-active {
    background: #F4F3EF;

    &::before {
      opacity: 0 !important;
    }

    .v-list-item__title,
    .v-icon {
      color: #0E4D3A !important;
    }
  }
}

.laras-topbar.v-app-bar.v-toolbar.v-sheet {
  border-bottom: 2px solid #0E4D3A !important;

  .laras-crumbs {
    font-size: 13px;
    color: #4A5A52;

    b {
      color: #15201B;
      font-weight: 700;
    }
  }

  .laras-crumbs__sep {
    margin: 0 6px;
    color: #9DAEA5;
  }

  .laras-company {
    font-size: 13px;
    font-weight: 600;
    color: #15201B;
    max-width: 320px;
  }
}

.laras-division {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 32px;
  height: 32px;
  background: #0E4D3A;
  color: #fff;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.04em;
}

.laras-page {
  align-items: flex-start;
  padding: 24px 28px;

  @media (max-width: 599px) {
    padding: 16px 12px;
  }
}

.min-w-0 {
  min-width: 0;
}
</style>
