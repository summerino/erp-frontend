<template>
  <svg
    class="laras-mark"
    :class="{ 'laras-mark--tuning': tuning }"
    :width="size"
    :height="size"
    viewBox="0 0 36 36"
    role="img"
    aria-label="Laras"
  >
    <rect width="36" height="36" fill="#0E4D3A" />
    <rect x="3" y="3" width="30" height="30" fill="#F4F3EF" />
    <rect class="laras-mark__bar" x="9" y="10" width="18" height="4" fill="#0E4D3A" />
    <rect class="laras-mark__bar" x="9" y="16" width="18" height="4" fill="#0E4D3A" />
    <rect class="laras-mark__bar" x="9" y="22" width="18" height="4" fill="#D9462B" />
  </svg>
</template>

<script>
// Three tuned bars in a green-framed tile: two in the house green, the last in vermilion,
// the one colour Laras spends on what needs attention. The frame keeps it a tile on light grounds.
// `tuning` is the waiting state: the bars find their length one after another.
export default {
  props: {
    size: {
      type: [Number, String],
      default: 36
    },
    tuning: {
      type: Boolean,
      default: false
    }
  }
}
</script>

<style scoped>
.laras-mark {
  display: block;
  flex: none;
}

.laras-mark--tuning .laras-mark__bar {
  transform-box: fill-box;
  transform-origin: left center;
  animation: laras-tune 1.4s cubic-bezier(0.65, 0, 0.35, 1) infinite;
}

.laras-mark--tuning .laras-mark__bar:nth-of-type(4) {
  animation-delay: 0.14s;
}

.laras-mark--tuning .laras-mark__bar:nth-of-type(5) {
  animation-delay: 0.28s;
}

@keyframes laras-tune {
  0%,
  100% {
    transform: scaleX(1);
  }

  50% {
    transform: scaleX(0.4);
  }
}

@media (prefers-reduced-motion: reduce) {
  .laras-mark--tuning .laras-mark__bar {
    animation: none;
  }
}
</style>
