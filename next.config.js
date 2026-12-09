/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return ['/index.md', '/work/:slug.md'].map(source => ({
      source,
      headers: [
        { key: 'Content-Type', value: 'text/plain; charset=utf-8' },
        { key: 'Content-Disposition', value: 'inline' },
      ],
    }))
  },
}

module.exports = nextConfig
