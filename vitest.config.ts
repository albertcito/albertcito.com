import { defineConfig } from 'vitest/config'
import { computeSampleDownloadsVersion } from './app/utils/sampleDownloadsVersion'

export default defineConfig({
  define: {
    __SAMPLE_DOWNLOADS_VERSION__: JSON.stringify(computeSampleDownloadsVersion())
  },
  test: {
    include: ['tests/**/*.spec.ts']
  }
})
