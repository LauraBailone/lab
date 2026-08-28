import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'v487s9li',
    dataset: 'production'
  },
  studioHost: 'labgastronomy',
  deployment: {
    appId: 'tayivfjqg79lr4q65uul2kym',
    autoUpdates: false,
  },
  vite: (config) => {
    config.base = '/studio/'
    return config
  }
})
