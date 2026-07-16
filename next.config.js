/** @type {import('next').NextConfig} */
const nextConfig = {
  // Next.js 16-ի և Turbopack-ի համար մաքուր կոնֆիգուրացիա
  reactStrictMode: true,
  logging: {
    fetches: { fullUrl: true }
  },
  // Հստակ նշել Turbopack-ի արմատական թղթապանակը
  turbopack: {
    root: './', // Սա նշանակում է ընթացիկ թղթապանակը, որտեղ գտնվում է next.config.js-ը
  }
}

module.exports = nextConfig