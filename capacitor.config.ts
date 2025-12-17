import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.raj.myapp',
  appName: 'myAppFlowTest',
  webDir: 'www',

   plugins: {
    LiveUpdates: {
      appId: '4b7e38d0',
      channel: 'Production',
      autoUpdateMethod: 'background',
      maxVersions: 2
    }
  }

};

export default config;
