import commonConfig from './common';
import devConfig from './development';
import prodConfig from './production';

const getConfig = () => {
  const appMode = import.meta.env.VITE_APP_MODE;
  console.log('App mode:', appMode);

  // vercel deploy
  const branch = import.meta.env.VITE_VERCEL_GIT_COMMIT_REF;
  if (branch) {
    switch (branch) {
      // explicitly setting configurations for specific branches for future flexibility,
      // such as renaming branches or adding new ones
      case 'main':
      case 'staging':
        return { ...commonConfig, ...prodConfig };
      case 'dev':
        return { ...commonConfig, ...devConfig };
      default:
        return { ...commonConfig, ...prodConfig };
    }
  }

  // Check custom app mode for other deployments
  if (appMode === 'production') {
    return { ...commonConfig, ...prodConfig };
  }

  // default to development mode
  return { ...commonConfig, ...devConfig };
};

const config = getConfig();

export default config;
