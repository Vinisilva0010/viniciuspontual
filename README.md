# Vinicius Silva Pontual — Portfolio

AI Agent Engineer building with **Rust, Solana and Python**. Founder of **Zanvexis**, based in São Paulo, Brazil. B.S. in Computer Science.

I build the control layer between AI agents and their tools: spending limits reserved before the call, human approval for irreversible actions, and a hash-chained audit record. On the blockchain side I build Solana programs in Rust and Anchor, plus verification systems that pair physical proof with on-chain records.

**Live site:** https://viniciuspontual.zanvexis.com/en · **GitHub:** https://github.com/Vinisilva0010 · **LinkedIn:** https://www.linkedin.com/in/vinicius-pontual-dev · **Studio:** https://www.zanvexis.com

## Featured mechanisms

Four recent builds, each with a public page that animates the mechanism step by step and separates what is real from what is still prototype. No invented customers, revenue or metrics.

### Duplicata Viva — Brazilian receivables with first-loss guarantee

Supplier advances a receivable only after the payer confirms with its own EIP-712 signature. Pricing agents bid advance plus locked first-loss guarantee (score = advance + 0.5 × guarantee − fees), investors fund the winning auction in USDG fractions, shortfall cuts the winner before investors.

- Page: https://viniciuspontual.zanvexis.com/en/projetos/duplicata-viva
- Repo: https://github.com/Vinisilva0010/duplicata-viva
- Honest status: prototype/testnet. Official-USDG proof rehearsed in a fork, Stylus paused on public testnets when tested, validation conversations not done, example price still expensive.

### SealedFlex — encrypted readings, one revealed bit

Factories and condos sell peak reduction without exposing consumption: Zama FHE seals readings, the contract sums blind, KMS reveals only the target boolean, payouts are confidential.

- Page: https://viniciuspontual.zanvexis.com/en/projetos/sealed-flex
- Repo: https://github.com/Vinisilva0010/sealed-flex
- Honest status: real BSC testnet proof 25 Dec 2026 — 27 transactions, 200 kWh target met, replay/double-claim/outsider decryption refused. Participants/readings/money synthetic; local UI is cleartext simulation.

### Local Auditable Agent — documents never leave

Agent inside the company, no third-party cloud: isolated reader (Landlock + seccomp), permission gate, hash-bound human approval, Ed25519 proof chain, independent verifier, corrections become evals.

- Page: https://viniciuspontual.zanvexis.com/en/projetos/agente-local-auditavel
- Repo: https://github.com/Vinisilva0010/agente-local-auditavel
- Honest status: local prototype, synthetic data, no AI model yet, niche/demand/price unvalidated.

### Assisted Specialist — the human signs

Review desk: agent prepares each field with source beside it, marks uncertainty instead of guessing, human approves/corrects/rejects and signs. Nothing sent without the human; corrections become evals; cost per task shown openly.

- Page: https://viniciuspontual.zanvexis.com/en/projetos/especialista-assistido
- Repo: https://github.com/Vinisilva0010/especialista-assistido
- Honest status: synthetic prototype, physiotherapy claim-guide niche by desk research, no clinic contacted, speed vs manual unproven, not real data.

## Stack

Rust, TypeScript, Python, Go · Solana, Anchor, Token-2022, EVM/Arbitrum, Zama FHE · PostgreSQL, REST/WebSockets, MCP · Next.js, React, Tailwind CSS · design before code, adversarial review, honest real-vs-mock labelling.

## Run it

```bash
npm install && npm run dev
```

Open http://localhost:3000/en or http://localhost:3000/pt. Production: `npm run build && npm run start`.

## Structure

```text
messages/                                  English / Portuguese UI copy
src/app/[locale]/                          Localized pages
src/app/[locale]/projetos/<slug>/page.tsx  One public case page per project
src/components/projects/                   Interactive diagram + bilingual data
src/components/layout/                     Header/footer project navigation
src/app/sitemap.ts                         Sitemap with locale alternates
```

## Contact

vns.pontual77@gmail.com · zanvexistech@gmail.com · English: advanced reading, spoken in development; async written work preferred.
