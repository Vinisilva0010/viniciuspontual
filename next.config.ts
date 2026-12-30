import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

// Dead URLs Google already knows (Search Console 2026-12-29: 404 x4) plus
// renamed project slugs and the /servicos/* menu links that never had pages.
// Permanent redirects send crawlers and old links to the closest live page.
const serviceTargets: Record<string, string> = {
  "agentic-ai": "/projetos/agentes-ia",
  "backend-security": "/projetos/review-harness",
  "crypto-security": "/projetos/solana-access-control-sdk",
  "defi-protocol": "/projetos/flash-loan-arbitragem-solana",
  "enterprise-blockchain": "/projetos/autenticacao-rwa-autopecas-solana",
  "smart-contracts-audits": "/projetos/launchproof",
  "trading-bots": "/projetos/motor-copy-trading-rust-solana",
  "wallet-treasury-security": "/projetos/camada-identidade-ssi-solana",
};

const renamedProjects: Record<string, string> = {
  "reputacao-academica-solana-2022": "reputacao-academica-token-2022",
  "protocolo-ativos-tranches-solana": "protocolo-strata-tranches-solana",
  "autenticacao-nao-autocustodia-demo": "autenticacao-rwa-autopecas-demo",
};

const nextConfig: NextConfig = {
  async redirects() {
    const locales = ["en", "pt"];
    return [
      // Birdeye API paths mentioned in the SmartFlow page text, crawled as URLs.
      { source: "/defi/token_trending", destination: "/en/projetos/smartflow-radar-smart-money-solana", permanent: true },
      { source: "/defi/v3/token/holder", destination: "/en/projetos/smartflow-radar-smart-money-solana", permanent: true },
      { source: "/defi/ohlcv", destination: "/en/projetos/smartflow-radar-smart-money-solana", permanent: true },
      { source: "/defi/token_security", destination: "/en/projetos/smartflow-radar-smart-money-solana", permanent: true },
      // Project roots that only exist as /arquitetura subpages.
      ...locales.flatMap((locale) => [
        { source: `/${locale}/projetos/parity`, destination: `/${locale}/projetos/parity/arquitetura`, permanent: true },
        { source: `/${locale}/projetos/veymark`, destination: `/${locale}/projetos/veymark/arquitetura`, permanent: true },
      ]),
      ...locales.flatMap((locale) =>
        Object.entries(serviceTargets).map(([slug, target]) => ({
          source: `/${locale}/servicos/${slug}`,
          destination: `/${locale}${target}`,
          permanent: true,
        })),
      ),
      ...locales.flatMap((locale) =>
        Object.entries(renamedProjects).map(([from, to]) => ({
          source: `/${locale}/projetos/${from}`,
          destination: `/${locale}/projetos/${to}`,
          permanent: true,
        })),
      ),
    ];
  },
};

export default withNextIntl(nextConfig);
