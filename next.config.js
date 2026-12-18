const path = require('path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  transpilePackages: ['@demo/design-system'],
  serverExternalPackages: ['@napi-rs/canvas', 'fluent-ffmpeg', 'uuid'],
  sassOptions: {
    includePaths: [path.join(__dirname, 'src')],
  },
};

module.exports = nextConfig;
