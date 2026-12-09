import {defineCliConfig} from 'sanity/cli'

const isSelfHosted = process.env.STUDIO_TARGET === 'self-hosted'

export default defineCliConfig({
  api: {
    projectId: 'v487s9li',
    dataset: 'production',
  },

  // The same source supports two builds:
  // - Sanity-hosted: root path and the existing Sanity app ID.
  // - Self-hosted: /studio path, with the bundle copied to the website host.
  ...(isSelfHosted
    ? {
        project: {
          basePath: '/studio',
        },
      }
    : {
        deployment: {
          appId: 'tayivfjqg79lr4q65uul2kym',
          autoUpdates: false,
        },
      }),
})
