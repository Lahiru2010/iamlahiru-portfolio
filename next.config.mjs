/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  sassOptions: {
    // Bootstrap's own SCSS is not used (we import the compiled CSS),
    // so silence deprecation noise from old-style @import in our files.
    silenceDeprecations: ['import', 'legacy-js-api'],
  },
}

export default nextConfig
