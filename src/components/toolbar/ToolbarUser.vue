<template>
  <v-menu offset-y left transition="slide-y-transition">
    <template v-slot:activator="{ on }">
      <v-btn tile depressed color="primary" class="laras-avatar" :aria-label="`Menu pengguna ${user.name}`" v-on="on">
        {{ user.initials }}
      </v-btn>
    </template>

    <!-- user menu list -->
    <v-list dense nav>
      <div class="px-2 pt-1 pb-2 text-caption font-weight-bold">{{ user.name }}</div>
      <v-list-item
        v-for="(item, index) in menu"
        :key="index"
        :to="{ name: item.link }"
        :exact="item.exact"
        :disabled="item.disabled"
        link
      >
        <v-list-item-icon>
          <v-icon small :class="{ 'grey--text': item.disabled }">{{ item.icon }}</v-icon>
        </v-list-item-icon>
        <v-list-item-content>
          <v-list-item-title>{{ item.text }}</v-list-item-title>
        </v-list-item-content>
      </v-list-item>

      <v-divider class="my-1"></v-divider>

      <v-list-item @click="logout">
        <v-list-item-icon>
          <v-icon small>mdi-logout-variant</v-icon>
        </v-list-item-icon>
        <v-list-item-content>
          <v-list-item-title>Keluar</v-list-item-title>
        </v-list-item-content>
      </v-list-item>
    </v-list>
  </v-menu>
</template>

<script>
import config from '../../configs'
import auth from '@/services/authorization.service'
/*
|---------------------------------------------------------------------
| Toolbar User Component
|---------------------------------------------------------------------
|
| Quickmenu for user menu shortcuts on the toolbar
|
*/
export default {
  data() {
    const info = auth.getUserInfo() || {}
    const name = info.sub || ''

    return {
      menu: config.toolbar.user,
      user: { name, initials: (info.given_name || name).slice(0, 2).toUpperCase() }
    }
  },
  methods: {
    logout() {
      this.$store.dispatch('auth/logout')
    }
  }
}
</script>

<style scoped>
.laras-avatar.v-btn {
  min-width: 36px !important;
  width: 36px;
  height: 36px !important;
  padding: 0 !important;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.04em;
}
</style>
