import type { SandstoneConfig } from 'sandstone'

export default {
  name: 'auto-smelt',
  packs: {
    datapack: {
      description: '§7A pack by §6§l@ProdigeGasy',
      minFormat: 94,
      maxFormat: 125,
    },
  },
  onConflict: {
    default: 'warn',
  },
  namespace: 'auto-smelt',
  packUid: 'GhQKhf9n',
  mcmeta: 'latest',
  saveOptions: {},
} as SandstoneConfig
