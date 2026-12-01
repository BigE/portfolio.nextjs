const { PHASE_DEVELOPMENT_SERVER } = require('next/dist/shared/lib/constants');
const path = require('path');

/** @type {import('next').NextConfig} */
module.exports = (phase, { defaultConfig }) => {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;

  return {
    ...defaultConfig,
    output: isDev ? undefined : 'export',
    images: {
      unoptimized: !isDev,
      remotePatterns: [
        {
          protocol: "https",
          hostname: "images.ctfassets.net",
        }
      ],
    },
    reactStrictMode: true,
    sassOptions: {
      includePaths: [path.join(__dirname, 'styles')],
    }
  };
};
