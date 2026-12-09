<template>
  <v-list nav dense class="laras-menu">
    <div v-for="(item, index) in menu" :key="index">
      <div v-if="item.text" class="laras-menu__group" :class="{ 'laras-menu__group--active': item.text === active }">
        <span class="laras-menu__mark" aria-hidden="true">{{ code(item.text) }}</span>
        <span class="laras-menu__label">{{ item.text }}</span>
      </div>
      <nav-menu :menu="item.items" />
    </div>
  </v-list>
</template>

<script>
import { divisionCode } from '@/configs/divisions'
import NavMenu from './NavMenu'

export default {
  components: {
    NavMenu
  },
  props: {
    menu: {
      type: Array,
      default: () => []
    },
    // the module the current page belongs to; its mark is lit
    active: {
      type: String,
      default: ''
    }
  },
  methods: {
    code: divisionCode
  }
}
</script>

<style lang="scss">
.laras-menu.v-list {
  padding: 8px 12px;
  background: transparent !important;

  .laras-menu__group {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 20px 8px 6px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #CFE0D7;
  }

  .laras-menu__label {
    white-space: nowrap;
    transition: opacity 160ms ease-out;
  }

  // collapsed rail: the marks sit where they always sit (centre 36px), only the labels fade
  .v-navigation-drawer--mini-variant & .laras-menu__label {
    opacity: 0;
  }

  .laras-menu__group--active {
    color: #fff;
  }

  .laras-menu__mark {
    display: inline-grid;
    place-items: center;
    flex: none;
    width: 32px;
    height: 24px;
    border: 1px solid #CFE0D7;
    color: #fff;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.04em;
  }

  .laras-menu__group--active .laras-menu__mark {
    background: #F4F3EF;
    border-color: #F4F3EF;
    color: #0E4D3A;
  }
}
</style>
