/** @type {import('next').NextConfig} */
export default {
  poweredByHeader: false,
  devIndicators: false, // le bouton de dev cachait le bandeau légal
  async redirects() {
    return [{ source: '/index.html', destination: '/', permanent: true }];
  },
};
