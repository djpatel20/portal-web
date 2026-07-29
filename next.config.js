/* eslint-disable @typescript-eslint/no-var-requires */
const withLess = require('next-with-less/dist')
const dns = require('dns')

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  staticPageGenerationTimeout: 1000,
}
module.exports = nextConfig

module.exports = withLess({
  lessLoaderOptions: {
    lessOptions: {
      modifyVars: {},
      javascriptEnabled: true,
    },
  },
  output: 'standalone',
})

dns.setDefaultResultOrder('ipv4first')
