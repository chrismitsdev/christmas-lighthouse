import type {NextConfig} from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const nextConfig: NextConfig = {
  transpilePackages: ['@chrismitsdev/menu-data', '@chrismitsdev/contact-mail'],
  // Stop `next dev` from writing AGENTS.md; Renovate handles upgrades.
  agentRules: false,
  experimental: {
    agentUpgrade: false
  }
}
const withNextIntl = createNextIntlPlugin()

export default withNextIntl(nextConfig)
