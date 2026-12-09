export default {
  // global theme for the app
  globalTheme: 'light', // light | dark

  // side menu theme, use global theme or custom
  menuTheme: 'global', // global | light | dark

  // toolbar theme, use global theme or custom
  toolbarTheme: 'global', // global | light | dark

  // show toolbar detached from top
  isToolbarDetached: false,

  // wrap pages content with a max-width
  isContentBoxed: false,

  // application is right to left
  isRTL: false,

  // dark theme colors
  dark: {
    background: '#05090c',
    surface: '#111b27',
    primary: '#0096c7',
    secondary: '#829099',
    accent: '#82B1FF',
    error: '#FF5252',
    info: '#2196F3',
    success: '#4CAF50',
    warning: '#FFC107'
  },

  // light theme colors
  // Laras identity: one committed green, vermilion only for overdue and errors, gold as the second data series.
  // Every value below carries white text at 4.5:1 or better, except accent (gold), which takes ink text.
  light: {
    background: '#F4F3EF',
    surface: '#FFFFFF',
    primary: '#0E4D3A',
    secondary: '#4A5A52',
    accent: '#C9A227',
    error: '#B53A22',
    info: '#1F5F8B',
    success: '#2E7D4F',
    warning: '#8A6400'
  }
}
