import type { Metadata } from "next";
import { alternatesFor } from "@/lib/seo";

// Single source of truth for project page SEO. Every /projetos/* route must
// appear here: unique title/description per locale, self canonical, hreflang.
// Search Console (2026-12-29) flagged 19 project URLs as duplicates without
// a user-selected canonical because pages shipped one static English metadata
// block for both locales. Do not add a project page without an entry here.

export type ProjectSeoEntry = {
  en: { title: string; description: string };
  pt: { title: string; description: string };
  keywords?: string[];
};

export const projectSeo: Record<string, ProjectSeoEntry> = {
  "agente-local-auditavel": {
    en: { title: "Local Auditable Agent — Sensitive Documents, Kernel Isolation and Signed Proof", description: "An agent that works inside the company, reads sensitive documents without sending them to a third-party cloud, and leaves signed proof of everything it did." },
    pt: { title: "Agente Local Auditável — Documento Sensível, Isolamento no Kernel e Prova Assinada", description: "Um agente que trabalha dentro da empresa, lê documento sensível sem mandar para nuvem de terceiro e deixa prova assinada de tudo que fez." },
  },
  "agentes-ia": {
    en: { title: "AI Agent Orchestration at Scale — From 1 to 50+ Agents", description: "How I design, build and deploy multi-agent systems: from small businesses running 2 or 3 agents to enterprises coordinating dozens, all with human oversight, per-tool least privilege, and infrastructure that costs almost nothing to run." },
    pt: { title: "Orquestração de Agentes de IA em Escala — De 1 a Mais de 50 Agentes", description: "Como desenho, construo e coloco sistemas multiagente no ar: de empresa pequena com 2 ou 3 agentes a operação com dezenas, sempre com supervisão humana, privilégio mínimo por ferramenta e infraestrutura quase sem custo." },
  },
  "agentes-ia/agentes-uteis": {
    en: { title: "Agents that give your dev team its time back", description: "Six agents I build for engineering teams: code review, bug triage, dependency updates, on-call triage, PR summaries, docs sync. What each one does, when it's worth it, and where the risks are." },
    pt: { title: "Agentes que devolvem tempo para o time de desenvolvimento", description: "Seis agentes que construo para times de engenharia: revisão de código, triagem de bug, atualização de dependência, plantão, resumo de PR e sincronização de docs. O que cada um faz, quando vale e onde está o risco." },
  },
  "agentes-ia/como-usar": {
    en: { title: "Using the agent-toolkit — what to edit per client", description: "The four files that change when adapting the toolkit to a new client. Everything else stays." },
    pt: { title: "Usando o agent-toolkit — o que editar por cliente", description: "Os quatro arquivos que mudam ao adaptar o toolkit para um cliente novo. O resto fica." },
  },
  "autenticacao-rwa-autopecas-demo": {
    en: { title: "Auto Parts Authentication Demo — Original, Clone and Reported States", description: "Interactive demo of genuine auto part authentication: scan the NFC passport and see original, clone and reported states decided by proof, not by appearance." },
    pt: { title: "Demo de Autenticação de Autopeças — Original, Clone e Denunciada", description: "Demo interativa de autenticação de peça genuína: escaneia o passaporte NFC e vê original, clone e denunciada decididos por prova, não por aparência." },
  },
  "autenticacao-rwa-autopecas-solana": {
    en: { title: "AutoOrigem — Phygital Anti-Counterfeiting & Solana Compressed NFT Passports", description: "Industrial supply chain authentication engine binding uncloneable NXP NTAG 424 DNA cryptographic NFC chips to Metaplex Bubblegum compressed NFTs on Solana." },
    pt: { title: "AutoOrigem — Antifalsificação Phygital e Passaportes NFT Comprimidos na Solana", description: "Motor de autenticação de cadeia industrial ligando chips NFC criptográficos NXP NTAG 424 DNA não clonáveis a NFTs comprimidos Metaplex Bubblegum na Solana." },
    keywords: ["Solana", "RWA", "Phygital", "Metaplex Bubblegum", "Compressed NFTs", "Anchor", "Rust", "NFC NTAG 424 DNA", "Supply Chain Security", "Anti-Counterfeiting"],
  },
  "camada-identidade-ssi-solana": {
    en: { title: "SSI Trust Layer — Self-Sovereign Identity & Authorization PDAs on Solana", description: "Institutional compliance and identity layer for Solana DeFi. Integrates Veramo W3C Verifiable Credentials with ephemeral Authorization PDAs in Anchor to verify KYC off-chain without leaking PII." },
    pt: { title: "Camada de Confiança SSI — Identidade Autossoberana e PDAs de Autorização na Solana", description: "Camada institucional de conformidade e identidade para DeFi na Solana: credenciais verificáveis W3C com Veramo e PDAs de autorização efêmeros em Anchor, KYC fora da cadeia sem vazar dado pessoal." },
    keywords: ["Solana", "Self-Sovereign Identity", "SSI", "Verifiable Credentials", "Anchor", "Rust", "W3C DID", "Zero-Knowledge Proofs", "Authorization PDA", "DeFi Compliance"],
  },
  "duplicata-viva": {
    en: { title: "Duplicata Viva — Brazilian Receivables, Agent Auctions and First-Loss Guarantees", description: "A supplier gets paid early only when the payer confirms the debt, pricing agents compete with their own guarantee, and investors fund the exact auction that won." },
    pt: { title: "Duplicata Viva — Recebíveis, Leilão de Agentes e Garantia de Primeira Perda", description: "O fornecedor recebe antes só quando o sacado confirma a dívida, agentes disputam com garantia própria e investidores financiam exatamente o leilão que venceu." },
  },
  "especialista-assistido": {
    en: { title: "Assisted Specialist — Agent Prepares, Human Approves and Signs", description: "The agent prepares repetitive professional work with the source beside every field. The human approves, corrects or rejects — and signs. Nothing is sent without the human." },
    pt: { title: "Especialista Assistido — O Agente Prepara, o Humano Aprova e Assina", description: "O agente prepara trabalho profissional repetitivo com a fonte ao lado de cada campo. O humano aprova, corrige ou recusa — e assina. Nada é enviado sem o humano." },
  },
  "faturamento-kirapay-anchor-solana": {
    en: { title: "InvoiceChain — Cross-Chain Freelance Invoicing & Solana Anchor State Settlement", description: "Decentralized billing infrastructure bridging KIRAPAY multi-chain payment rails with deterministic Solana Anchor smart contract invoice lifecycle verification." },
    pt: { title: "InvoiceChain — Faturamento Freelance Cross-Chain e Liquidação em Anchor na Solana", description: "Infraestrutura de cobrança descentralizada ligando os trilhos de pagamento multichain da KIRAPAY à verificação determinística do ciclo de vida da fatura em contrato Anchor na Solana." },
    keywords: ["Solana", "Anchor", "Rust", "KIRAPAY", "Cross-Chain Payments", "USDC", "Invoicing Protocol", "Next.js 16", "Freelance Finance"],
  },
  "flash-loan-arbitragem-solana": {
    en: { title: "Solana Flash Loan Arbitrage Engine — Low-Level CPI Routing in Anchor", description: "Production-grade Solana smart contract executing atomic flash loan arbitrage across MarginFi V2, Raydium AMM V4, and Orca Whirlpool within a single transaction slot." },
    pt: { title: "Motor de Arbitragem com Flash Loan na Solana — Roteamento CPI em Anchor", description: "Contrato Solana executando arbitragem atômica com flash loan entre MarginFi V2, Raydium AMM V4 e Orca Whirlpool dentro de um único slot." },
    keywords: ["Solana", "Flash Loan", "Arbitrage", "Anchor", "Rust", "MarginFi", "Raydium AMM", "Orca Whirlpool", "Cross-Program Invocation", "DeFi"],
  },
  "ia-medica-federada-solana": {
    en: { title: "Sinapse Protocol — Trustless Federated Medical AI Coordination on Solana", description: "Decentralized orchestration for federated learning in healthcare. Uses Anchor on Solana and Arcium MPC to verify diagnostic contributions without exposing raw patient records." },
    pt: { title: "Protocolo Sinapse — IA Médica Federada sem Confiança na Solana", description: "Orquestração descentralizada de aprendizado federado em saúde: Anchor na Solana e MPC da Arcium verificam contribuições diagnósticas sem expor prontuário bruto." },
    keywords: ["Federated Learning", "Solana", "Anchor", "Rust", "Medical AI", "Arcium MPC", "Colosseum Eternal", "Bioinformatics", "MedMNIST"],
  },
  "launchproof": {
    en: { title: "LaunchProof — On-Chain Bundle Detection & Guarded Swaps for Solana", description: "Production-grade Solana smart contract and deterministic graph investigator built for the MLH Solana Hackathon (Nov 2026). Enforces 97-byte Ed25519 signed attestations and atomic in-transaction policy assertions on Pump.fun launches." },
    pt: { title: "LaunchProof — Detecção de Bundle e Swaps Protegidos na Solana", description: "Contrato Solana e investigador de grafo determinístico do hackathon MLH Solana: atestados Ed25519 assinados de 97 bytes e asserções de política atômicas dentro da transação em lançamentos Pump.fun." },
    keywords: ["Solana", "Pump.fun", "Anti-Rugpull", "Anchor Framework", "Ed25519 Instruction", "On-Chain Attestation", "Sybil Detection", "Model Context Protocol", "MCP", "MLH Hackathon"],
  },
  "motor-copy-trading-rust-solana": {
    en: { title: "Solana HFT Copy Trading Engine — Low-Latency Asynchronous Execution in Rust", description: "Production-grade asynchronous copy-trading engine built with Rust, Tokio, and Solana SVM primitives. Sub-second target wallet log ingestion, versioned transaction assembly, and blockhash lifecycle management." },
    pt: { title: "Motor de Copy Trading HFT na Solana — Execução Assíncrona de Baixa Latência em Rust", description: "Motor de copy trading assíncrono em Rust, Tokio e primitivas SVM da Solana: ingestão de logs de carteira em menos de um segundo, montagem de transação versionada e ciclo de vida do blockhash." },
    keywords: ["Solana", "Rust", "Tokio", "HFT", "Copy Trading", "Versioned Transactions", "Yellowstone gRPC", "Jito MEV", "Low Latency"],
  },
  "muse-kernel-challenge": {
    en: { title: "Muse Spark Kernel Challenge — 816B MoE Acceleration on NVIDIA H200", description: "High-performance CUDA kernels and SGLang runtime serving patch for Meta's 816B Muse Spark MoE on 8x NVIDIA H200 nodes. Benchmarking up to 2.58x speedups and zero-copy Marlin FP4 execution." },
    pt: { title: "Desafio de Kernel Muse Spark — Aceleração de MoE 816B em NVIDIA H200", description: "Kernels CUDA de alta performance e patch de runtime SGLang para o MoE Muse Spark 816B da Meta em 8 nós NVIDIA H200, com speedups de até 2,58x e execução Marlin FP4 zero-copy." },
    keywords: ["CUDA Kernels", "NVIDIA H200", "SGLang", "Meta Muse Spark", "Mixture of Experts", "MoE", "NVFP4", "Marlin Quantization", "Speculative Decoding", "DFlash", "High Performance Computing"],
  },
  "octopus-crowd-previsoes-esportivas": {
    en: { title: "Octopus Crowd — Real-Time Sports Predictions & Oracle Merkle Proofs on Solana", description: "Skill-based fan prediction protocol utilizing TxLINE sports oracle SSE streams, Solana identity layer, and cryptographic Merkle proof verification." },
    pt: { title: "Octopus Crowd — Previsões Esportivas em Tempo Real e Provas Merkle na Solana", description: "Protocolo de previsão por habilidade usando streams SSE do oráculo esportivo TxLINE, camada de identidade Solana e verificação criptográfica de prova Merkle." },
    keywords: ["Solana", "TxLINE Oracle", "Merkle Proofs", "Next.js 16", "Sports Prediction", "Server-Sent Events", "Neon Postgres", "Fan Engagement", "World Cup 2026"],
  },
  "orquestracao-agentes": {
    en: { title: "Orquestração de Agentes — Self-Hosted Human-in-the-Loop AI Workspace in Rust", description: "Self-hosted multi-service workspace for autonomous AI agents and human teams. Enforces encrypted gateway key vaults, pre-reserved token budgets, irreversible action gates, and hash-chained audit trails." },
    pt: { title: "Orquestração de Agentes — Workspace de IA Self-Hosted com Humano no Loop em Rust", description: "Workspace multisserviço self-hosted para agentes autônomos e times humanos: cofre de chaves do gateway criptografado, orçamento de tokens pré-reservado, portões para ação irreversível e trilha de auditoria encadeada por hash." },
    keywords: ["AI Agent Orchestration", "Human in the Loop", "Rust", "DevSecOps", "Next.js", "PostgreSQL", "Docker Sandbox", "Security Invariants", "Audit Logging", "Token Budgeting"],
  },
  "orquestracao-agentes/arquitetura": {
    en: { title: "Agent Orchestration Architecture — System Design", description: "System design of the self-hosted agent orchestration workspace: gateway, key vault, token budgets, action gates and hash-chained audit trail." },
    pt: { title: "Arquitetura da Orquestração de Agentes — Desenho do Sistema", description: "Desenho do sistema do workspace de orquestração de agentes: gateway, cofre de chaves, orçamento de tokens, portões de ação e trilha de auditoria encadeada por hash." },
  },
  "parity/arquitetura": {
    en: { title: "Parity Architecture — System Design", description: "System design of Parity: how the parts fit, where state lives, and which invariants keep the system honest." },
    pt: { title: "Arquitetura do Parity — Desenho do Sistema", description: "Desenho do sistema do Parity: como as partes se encaixam, onde o estado mora e quais invariantes mantêm o sistema honesto." },
  },
  "plataforma-agendamento-financeiro-go": {
    en: { title: "Enterprise Core Backend — High-Throughput Modular Architecture in Go & PostgreSQL", description: "Production-grade backend foundation for multi-tenant business systems. Built with Go 1.22+, pgx/v5, sqlc, and strict modular boundaries for authentication, RBAC, organizations, and immutable audit logs." },
    pt: { title: "Backend Enterprise Core — Arquitetura Modular de Alta Vazão em Go e PostgreSQL", description: "Base de backend para sistemas empresariais multitenant em Go, pgx/v5 e sqlc, com fronteiras modulares rígidas para autenticação, RBAC, organizações e logs de auditoria imutáveis." },
    keywords: ["Go", "Golang", "PostgreSQL", "pgx/v5", "sqlc", "RBAC", "Multi-Tenant", "Enterprise Architecture", "Backend Foundation", "Audit Logs"],
  },
  "protocolo-strata-tranches-solana": {
    en: { title: "STRATA Protocol — On-Chain FIDC Tranche Isolation on Solana", description: "Smart contract architecture in Rust/Anchor routing onchain capital into Brazilian structured credit via deterministic senior/junior tranche isolation." },
    pt: { title: "Protocolo STRATA — Isolamento de Tranches de FIDC na Solana", description: "Arquitetura de contrato em Rust/Anchor roteando capital onchain para crédito estruturado brasileiro com isolamento determinístico de tranches sênior e júnior." },
  },
  "reputacao-academica-token-2022": {
    en: { title: "Campus Points Protocol — Soulbound Academic Reputation on Solana Token-2022", description: "Decentralized student incentive and academic reputation infrastructure on Solana utilizing SPL Token-2022 Non-Transferable extensions and atomic CPI burn mechanics." },
    pt: { title: "Campus Points — Reputação Acadêmica Soulbound em Token-2022 na Solana", description: "Infraestrutura descentralizada de incentivo estudantil e reputação acadêmica na Solana com extensões não transferíveis do SPL Token-2022 e queima atômica via CPI." },
    keywords: ["Solana", "Token-2022", "SPL Token", "Non-Transferable", "Soulbound Tokens", "Anchor", "Rust", "Academic Reputation", "Proof of Attendance"],
  },
  "review-harness": {
    en: { title: "review-harness — Autonomous PR Review & Security Engine for AI-Generated Code", description: "Production-grade CI/CD gatekeeper and Rust CLI orchestrating tiered risk analysis, deterministic security scanners (Gitleaks, cargo-audit), and budgeted LLM review for pull requests." },
    pt: { title: "review-harness — Revisão Autônoma de PR e Segurança para Código de IA", description: "Gatekeeper de CI/CD e CLI em Rust orquestrando análise de risco em camadas, scanners determinísticos de segurança (Gitleaks, cargo-audit) e revisão por LLM com orçamento." },
    keywords: ["AI Code Review", "DevSecOps", "GitHub Actions", "Rust", "Pull Request Security", "Gitleaks", "cargo-audit", "Gemini API", "Claude Code Review", "Autonomous Agents"],
  },
  "review-harness/arquitetura": {
    en: { title: "review-harness Architecture — System Design", description: "System design of review-harness: tiered risk analysis, deterministic scanners and budgeted LLM review for pull requests." },
    pt: { title: "Arquitetura do review-harness — Desenho do Sistema", description: "Desenho do sistema do review-harness: análise de risco em camadas, scanners determinísticos e revisão por LLM com orçamento para pull requests." },
  },
  "sandbox-agentes-ia-rust-mcp": {
    en: { title: "Aegis-Agent-Sandbox — Zero-Trust Security Middleware for Autonomous AI Agents in Rust", description: "Deterministic security proxy and execution sandbox built in Rust and Tokio. Intercepts Model Context Protocol (MCP) tool calls, enforces strict domain whitelists, and isolates headless CDP browser execution." },
    pt: { title: "Aegis-Agent-Sandbox — Middleware de Segurança Zero-Trust para Agentes em Rust", description: "Proxy de segurança determinístico e sandbox de execução em Rust e Tokio: intercepta chamadas de ferramenta MCP, impõe whitelist rígida de domínios e isola execução de navegador headless via CDP." },
    keywords: ["AI Agent Security", "Model Context Protocol", "MCP", "Rust", "Tokio", "Axum", "Chrome DevTools Protocol", "CDP", "Prompt Injection Defense", "Zero Trust"],
  },
  "sealed-flex": {
    en: { title: "SealedFlex — Peak-Hour Reduction Without Exposing Consumption, Zama FHE", description: "Factories and condos sell peak-hour reduction without exposing anyone's consumption: readings stay encrypted with Zama FHE, the contract sums them blind, and only the collective result is revealed." },
    pt: { title: "SealedFlex — Redução no Horário de Pico sem Expor Consumo, FHE da Zama", description: "Fábricas e condomínios vendem redução no horário de pico sem expor o consumo de ninguém: as leituras ficam criptografadas com FHE da Zama, o contrato soma sem abrir e só o resultado coletivo é revelado." },
  },
  "smartflow-radar-smart-money-solana": {
    en: { title: "SmartFlow — Automated Smart Money Radar & Wallet Intelligence on Solana", description: "Automated onchain intelligence engine analyzing Birdeye OHLCV data and Helius RPC feeds to discover, score, and alert insider wallets hours before tokens trend." },
    pt: { title: "SmartFlow — Radar de Smart Money e Inteligência de Carteiras na Solana", description: "Motor de inteligência onchain analisando dados OHLCV da Birdeye e feeds RPC da Helius para descobrir, pontuar e alertar carteiras insider horas antes do token virar tendência." },
    keywords: ["Solana", "Smart Money", "Birdeye API", "Helius RPC", "Onchain Analytics", "Next.js 14", "Supabase", "Vercel Cron", "Wallet Tracking"],
  },
  "solana-access-control-sdk": {
    en: { title: "Solana Dual Access Control & PDA Auth SDK — Rust & TypeScript Devkit", description: "Developer SDK providing composable dual access control, off-chain signature gating, and single-use Authorization PDA verification for Solana Anchor programs." },
    pt: { title: "SDK de Controle de Acesso Duplo e Autenticação PDA na Solana — Rust e TypeScript", description: "SDK para desenvolvedores com controle de acesso duplo componível, portão de assinatura fora da cadeia e verificação de PDA de autorização de uso único para programas Anchor." },
    keywords: ["Solana SDK", "Anchor Framework", "Rust", "TypeScript", "Access Control", "PDA Authorization", "DeFi Security", "Smart Contract Tooling"],
  },
  "trend-pullback": {
    en: { title: "trend-pullback — Quantitative Research & Multi-Period Backtesting Engine in Rust", description: "Systematic trading research and automated alerting platform written in Rust. Enforces statistical alpha validation across multi-year out-of-sample periods and strict baseline hurdle rates before dispatching signals." },
    pt: { title: "trend-pullback — Pesquisa Quantitativa e Backtest Multiperíodo em Rust", description: "Plataforma sistemática de pesquisa de trading e alertas automatizados em Rust, com validação estatística de alfa em períodos fora da amostra e hurdle rates rígidos antes de disparar sinal." },
    keywords: ["Quantitative Trading", "Backtesting Engine", "Rust", "Algorithmic Trading", "Technical Analysis", "Stormer Traps", "Paper Trading", "Telegram Alerts", "Next.js Dashboard"],
  },
  "trend-pullback/arquitetura": {
    en: { title: "trend-pullback Architecture — System Design", description: "System design of trend-pullback: data pipeline, backtesting engine, signal rules and alerting with statistical validation." },
    pt: { title: "Arquitetura do trend-pullback — Desenho do Sistema", description: "Desenho do sistema do trend-pullback: pipeline de dados, motor de backtest, regras de sinal e alertas com validação estatística." },
  },
  "veymark/arquitetura": {
    en: { title: "Veymark Architecture — NFC Auto Part Passport on Solana", description: "System design of Veymark: NFC chip on the genuine part, Solana passport as proof of origin, and verification anyone can check." },
    pt: { title: "Arquitetura da Veymark — Passaporte NFC de Autopeça na Solana", description: "Desenho do sistema da Veymark: chip NFC na peça genuína, passaporte Solana como prova de origem e verificação que qualquer um confere." },
  },
};

export const projectSeoSlugs = Object.keys(projectSeo);

export function projectMetadata(slug: string, locale: string): Metadata {
  const entry = projectSeo[slug];
  const loc = locale === "pt" ? "pt" : "en";
  const { title, description } = entry[loc];
  const alternates = alternatesFor(`/projetos/${slug}`, loc);
  return {
    title, description,
    ...(entry.keywords ? { keywords: entry.keywords } : {}),
    alternates,
    openGraph: { title, description, url: alternates.canonical, type: "article", locale: loc === "pt" ? "pt_BR" : "en_US" },
    twitter: { card: "summary_large_image", title, description },
  };
}
