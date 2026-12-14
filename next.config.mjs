/** @type {import('next').NextConfig} */
const nextConfig = {
  // The dev server defaults to the `localhost` origin. The site is also
  // audited and used through 127.0.0.1, which must be allowed for HMR.
  allowedDevOrigins: ['127.0.0.1'],
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'm.media-amazon.com' },
      { protocol: 'https', hostname: 'covers.openlibrary.org' },
      { protocol: 'https', hostname: 'upload.wikimedia.org' },
      { protocol: 'https', hostname: 'rukminim2.flixcart.com' },
      { protocol: 'https', hostname: 'cdn.exoticindia.com' },
    ],
  },
};

export default nextConfig;
