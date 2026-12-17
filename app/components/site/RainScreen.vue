<template>
  <main class="relative flex min-h-dvh items-center justify-center overflow-x-hidden px-5 py-16">
    <img
      src="/images/hero.webp"
      alt=""
      width="2048"
      height="1152"
      class="pointer-events-none absolute inset-0 size-full object-cover object-[28%_center]"
    >
    <div
      class="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(7_11_20/0.9)_0%,rgb(7_11_20/0.62)_72%)]"
      aria-hidden="true"
    />
    <div class="relative flex w-full max-w-xl flex-col items-center text-center">
      <slot />
    </div>
  </main>
</template>
