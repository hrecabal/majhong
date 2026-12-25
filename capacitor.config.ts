import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.majhong.tablet.offline',
  appName: 'Mahjong Imperial',
  webDir: 'dist',
  android: {
    backgroundColor: '#0c231c',
    allowMixedContent: false
  }
};

export default config;
