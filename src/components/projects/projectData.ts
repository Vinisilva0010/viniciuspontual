import type { MechBox, MechStep } from "./InteractiveMechanism";

export type Locale = "en" | "pt";
export type ProjectContent = {
  slug: string;
  repo: string;
  accent: string;
  paper: string;
  material: string;
  kicker: string;
  title: string;
  tagline: string;
  plain: string;
  boxes: MechBox[];
  steps: MechStep[];
  real: string[];
  limits: string[];
  next: string;
  payoff: string;
};

const L = {
  en: { step: "Step", of: "of", prev: "Prev", next: "Next", play: "Play", pause: "Pause", evidence: "Evidence on screen", real: "What is real", limits: "What is not proven yet", proofNext: "Next proof", repo: "Open repository", back: "All projects", mechanism: "Watch the mechanism", honest: "Honest status" },
  pt: { step: "Passo", of: "de", prev: "Voltar", next: "Avançar", play: "Tocar", pause: "Pausar", evidence: "Evidência na tela", real: "O que é real", limits: "O que ainda não está provado", proofNext: "Próxima prova", repo: "Abrir repositório", back: "Todos os projetos", mechanism: "Veja o mecanismo", honest: "Estado honesto" },
};
export const labelsFor = (locale: Locale) => L[locale];

export const projects: Record<string, Record<Locale, ProjectContent>> = {
  "duplicata-viva": {
    en: {
      slug: "duplicata-viva", repo: "https://github.com/Vinisilva0010/duplicata-viva", accent: "#14532d", paper: "#f3ead2", material: "Living borderô — warm paper, navy ink, green and red stamps",
      kicker: "Brazilian receivables / Arbitrum / USDG / Rust-Stylus prototype",
      title: "Duplicata Viva",
      tagline: "A supplier gets paid early only when the payer confirms the debt, agents compete with skin in the game, and investors fund the exact auction that won.",
      plain: "In plain words: a company sold today and will only receive in 60 days. Instead of accepting the first expensive advance, pricing agents bid how much they advance and how much of their own money they lock as first-loss guarantee. The best combined offer wins, small investors fund it, and if the payer pays less, the winning agent loses first — not the investors.",
      boxes: [
        { label: "Supplier", sub: "registers the receivable once" },
        { label: "Payer", sub: "confirms with own signature" },
        { label: "Agents bid", sub: "advance + guarantee" },
        { label: "Investors", sub: "fund in USDG fractions" },
        { label: "Escrow", sub: "releases or cuts guarantee" },
      ],
      steps: [
        { state: "Register", title: "The receivable enters once", body: "The supplier registers a Brazilian duplicata: who owes, how much, and when it matures. One record, no duplicate sale of the same debt inside the system.", evidence: "face value: R$ 100,000\nterm: 60 days\nsupplier: registered once", active: 0 },
        { state: "Confirm", title: "The payer signs, not the platform", body: "The payer confirms the debt with its own EIP-712 signature. The server only relays it. Without this confirmation, escrow never releases.", evidence: "payer signature: EIP-712\nserver role: relay only\nconfirmed: yes", active: 1 },
        { state: "Bid", title: "Agents compete with guarantee", body: "Score = advance + 0.5 × guarantee − fees. Agent A advances less cash but locks more guarantee, so A beats B. Winning requires risk, not just a bigger number.", evidence: "A: 93,800 + 0.5×5,000 = 96,300\nB: 94,200 + 0.5×3,000 = 95,700\nwinner: A", active: 2 },
        { state: "Fund", title: "Investors fund the winning auction", body: "Investors buy small USDG fractions of that specific auction. Escrow releases only with three locks closed: payer confirmed, auction closed, funding complete.", evidence: "platform fee: R$ 350\nsupplier receives: R$ 93,450\nlocks: confirmed + closed + funded", active: 3 },
        { state: "Settle", title: "Shortfall cuts the agent first", body: "If the payer pays R$ 96,000 instead of R$ 100,000, the winner's guarantee is cut by R$ 4,000 before investors lose. The agent earns 20% of the discount only after investors' rights.", evidence: "payer paid: R$ 96,000\nguarantee cut: R$ 4,000\ninvestors in demo: R$ 98,760", active: 4 },
      ],
      real: ["Working prototype with guided demo, varied seeded data, cost simulator and public proof page separating real, simulated and missing.", "Payer confirmation with own EIP-712 signature; server only relays.", "Session-key agent policy tested with refusals: only bid, one payer, caps and expiry.", "Rust pricing engine running locally in Nitro; Solidity port tested on Robinhood Chain testnet."],
      limits: ["Prototype and testnet only. No real money, no production.", "Official USDG proof was rehearsed in a fork; public testnet proof was blocked by balance.", "Stylus activation was paused on both public testnets when tested; Rust ran in local Nitro.", "Reverse auctions already exist (Monkey, Líber, Antecipa Fácil). The wedge — slashed first-loss guarantee, executable limit, public proof, supplier below the platform cut — is not validated yet.", "The R$ 100k / 60-day example costs about 3.45%/month, expensive versus bank and platform references. Price must fit.", "Zero validation conversations done so far. Registry, legal, KYC and registrar partner are production requirements, not solved."],
      next: "Validation conversations with accountants, suppliers, payers and factoring/FIDC operators; then official-USDG testnet proof and a price that beats the current cut.",
      payoff: "The agent who prices the risk is the first to pay for being wrong.",
    },
    pt: {
      slug: "duplicata-viva", repo: "https://github.com/Vinisilva0010/duplicata-viva", accent: "#14532d", paper: "#f3ead2", material: "Borderô vivo — papel quente, tinta azul-marinho, carimbos verde e vermelho",
      kicker: "Recebíveis brasileiros / Arbitrum / USDG / protótipo Rust-Stylus",
      title: "Duplicata Viva",
      tagline: "O fornecedor recebe antes só quando o sacado confirma a dívida, agentes disputam com garantia própria e investidores financiam exatamente o leilão que venceu.",
      plain: "Em palavras simples: a empresa vendeu hoje e só recebe em 60 dias. Em vez de aceitar o primeiro adiantamento caro, agentes de precificação dão lance de quanto adiantam e quanto do próprio dinheiro travam como garantia de primeira perda. A melhor oferta combinada vence, investidores pequenos financiam, e se o sacado pagar menos, o agente vencedor perde primeiro — não os investidores.",
      boxes: [
        { label: "Fornecedor", sub: "registra a duplicata uma vez" },
        { label: "Sacado", sub: "confirma com assinatura própria" },
        { label: "Agentes", sub: "adiantamento + garantia" },
        { label: "Investidores", sub: "financiam em frações USDG" },
        { label: "Escrow", sub: "libera ou corta a garantia" },
      ],
      steps: [
        { state: "Registra", title: "O recebível entra uma vez", body: "O fornecedor registra uma duplicata brasileira: quem deve, quanto e quando vence. Um registro só, sem vender a mesma dívida duas vezes dentro do sistema.", evidence: "valor de face: R$ 100.000\nprazo: 60 dias\nfornecedor: registrado uma vez", active: 0 },
        { state: "Confirma", title: "Quem assina é o sacado", body: "O sacado confirma a dívida com a própria assinatura EIP-712. O servidor só retransmite. Sem essa confirmação, o escrow nunca libera.", evidence: "assinatura do sacado: EIP-712\nservidor: só retransmite\nconfirmado: sim", active: 1 },
        { state: "Lance", title: "Agente disputa com garantia", body: "Pontuação = adiantamento + 0,5 × garantia − taxas. O agente A adianta menos dinheiro, mas trava mais garantia, então vence o B. Vencer exige risco, não só número maior.", evidence: "A: 93.800 + 0,5×5.000 = 96.300\nB: 94.200 + 0,5×3.000 = 95.700\nvencedor: A", active: 2 },
        { state: "Financia", title: "Investidor financia o leilão vencedor", body: "Investidores compram frações pequenas em USDG daquele leilão específico. O escrow só libera com três travas fechadas: sacado confirmado, leilão fechado e financiamento completo.", evidence: "taxa da plataforma: R$ 350\nfornecedor recebe: R$ 93.450\ntravas: confirmado + fechado + financiado", active: 3 },
        { state: "Liquida", title: "Falta corta o agente primeiro", body: "Se o sacado pagar R$ 96.000 em vez de R$ 100.000, a garantia do vencedor é cortada em R$ 4.000 antes de o investidor perder. O agente ganha 20% do desconto só depois do direito dos investidores.", evidence: "sacado pagou: R$ 96.000\ncorte na garantia: R$ 4.000\ninvestidores na demo: R$ 98.760", active: 4 },
      ],
      real: ["Protótipo funcionando com guia, dados variados, simulador de custo e página pública de prova separando real, simulado e falta.", "Confirmação do sacado com assinatura própria EIP-712; servidor só retransmite.", "Política de session key do agente testada com recusas: só lance, um sacado, tetos e validade.", "Motor de precificação Rust rodando local em Nitro; porte Solidity testado na testnet Robinhood Chain."],
      limits: ["Só protótipo e testnet. Sem dinheiro real, sem produção.", "Prova com USDG oficial foi ensaiada em fork; prova pública em testnet travou por saldo.", "Ativação Stylus estava pausada nas duas testnets públicas quando testada; Rust rodou em Nitro local.", "Leilão reverso já existe (Monkey, Líber, Antecipa Fácil). A diferença — garantia de primeira perda cortada, limite executável, prova pública e fornecedor abaixo do corte atual — ainda não foi validada.", "O exemplo de R$ 100 mil / 60 dias custa cerca de 3,45% ao mês, caro frente a referências de banco e plataformas. O preço precisa caber.", "Zero conversas de validação feitas até aqui. Registro, jurídico, KYC e parceiro registrador são exigências de produção, não resolvidas."],
      next: "Conversas de validação com contadores, fornecedores, sacados e factoring/FIDC; depois prova USDG oficial em testnet e preço abaixo do corte atual.",
      payoff: "Quem precifica o risco é o primeiro a pagar por errar.",
    },
  },
  "agente-local-auditavel": {
    en: {
      slug: "agente-local-auditavel", repo: "https://github.com/Vinisilva0010/agente-local-auditavel", accent: "#7c2d12", paper: "#f7efe3", material: "Paper vault — warm paper, deep navy ink, copper seal",
      kicker: "Local agent / permission gate / signed proof",
      title: "Local Auditable Agent",
      tagline: "An agent that works inside the company, reads sensitive documents without sending them to a third-party cloud, and leaves signed proof of everything it did.",
      plain: "In plain words: the document never leaves the building. The agent prepares the task, a permission gate decides what it may touch, a human approves the exact action, and afterwards anyone can verify a signed chain showing which data was used, which tool was called, who approved and what came out.",
      boxes: [
        { label: "Document", sub: "stays inside the company" },
        { label: "Isolated reader", sub: "Landlock + seccomp" },
        { label: "Permission gate", sub: "limits before action" },
        { label: "Human approval", sub: "bound to the hash" },
        { label: "Signed proof", sub: "Ed25519 chain + verifier" },
      ],
      steps: [
        { state: "Read", title: "The document stays local", body: "A sensitive document is read inside the company network. The server has no outbound connection, so the content is not sent to a third-party cloud to be processed.", evidence: "document: local only\noutbound connection: none\nthird-party cloud: no", active: 0 },
        { state: "Isolate", title: "The reader is boxed by the kernel", body: "The reader process runs under Landlock and seccomp: even if the document tries to trick the agent, the process cannot reach files or system calls outside its box.", evidence: "reader: Landlock + seccomp\nmanifest: declared access\nescape attempts: refused + logged", active: 1 },
        { state: "Gate", title: "Permission before action", body: "The agent only proposes. The gate checks the proposal against executable limits — allowed tool, allowed data, allowed destination — before anything happens.", evidence: "proposal: checked against limits\ntool: allowed list only\ndestination: inside policy", active: 2 },
        { state: "Approve", title: "Human approves the exact hash", body: "Approval is bound to the hash of the exact action. Change one field after approval and the approval no longer matches — the action stops.", evidence: "approval: bound to action hash\nchanged field: approval invalid\naction: blocked", active: 3 },
        { state: "Prove", title: "Signed chain, independent verifier", body: "Every step enters an Ed25519-signed proof chain. A separate verifier checks the chain and issues a receipt against truncation. Human corrections become evals, so the same mistake is tested forever.", evidence: "chain: Ed25519 signed\nverifier: independent\ncorrection -> eval case", active: 4 },
      ],
      real: ["Local prototype running with one command on Ubuntu, synthetic fixtures only.", "Isolated reader with Landlock + seccomp, manifest, hash-bound human approval and refusals written to the log.", "Independent verifier, receipt against truncation and an audit screen.", "Human corrections promoted to evals with regression checks."],
      limits: ["Synthetic data only. Not ready for real sensitive documents.", "No AI model integrated yet — extraction in the prototype is deterministic.", "Niche, pain and price are unvalidated. No customer, no pilot, no revenue claim.", "It only becomes a product if validation produces a paid pilot; otherwise it pauses."],
      next: "Ten conversations in one niche, three repeated expensive pains and one paid pilot — or kill/pause.",
      payoff: "The document never leaves. The proof does.",
    },
    pt: {
      slug: "agente-local-auditavel", repo: "https://github.com/Vinisilva0010/agente-local-auditavel", accent: "#7c2d12", paper: "#f7efe3", material: "Cofre de papel — papel quente, tinta azul-marinho profunda, selo de cobre",
      kicker: "Agente local / portão de permissão / prova assinada",
      title: "Agente Local Auditável",
      tagline: "Um agente que trabalha dentro da empresa, lê documento sensível sem mandar para nuvem de terceiro e deixa prova assinada de tudo que fez.",
      plain: "Em palavras simples: o documento nunca sai da empresa. O agente prepara a tarefa, um portão de permissão decide o que ele pode tocar, um humano aprova a ação exata e depois qualquer pessoa confere uma cadeia assinada mostrando qual dado foi usado, qual ferramenta foi chamada, quem aprovou e o que saiu.",
      boxes: [
        { label: "Documento", sub: "fica dentro da empresa" },
        { label: "Leitor isolado", sub: "Landlock + seccomp" },
        { label: "Portão", sub: "limite antes da ação" },
        { label: "Aprovação", sub: "presa ao hash" },
        { label: "Prova assinada", sub: "cadeia Ed25519 + verificador" },
      ],
      steps: [
        { state: "Lê", title: "O documento fica local", body: "Um documento sensível é lido dentro da rede da empresa. O servidor não tem conexão de saída, então o conteúdo não é enviado para nuvem de terceiro para ser processado.", evidence: "documento: só local\nconexão de saída: nenhuma\nnuvem de terceiro: não", active: 0 },
        { state: "Isola", title: "O leitor fica preso no kernel", body: "O processo leitor roda sob Landlock e seccomp: mesmo se o documento tentar enganar o agente, o processo não alcança arquivo nem chamada de sistema fora da caixa.", evidence: "leitor: Landlock + seccomp\nmanifesto: acesso declarado\ntentativa de fuga: recusada + registrada", active: 1 },
        { state: "Portão", title: "Permissão antes da ação", body: "O agente só propõe. O portão confere a proposta contra limites executáveis — ferramenta permitida, dado permitido, destino permitido — antes de qualquer coisa acontecer.", evidence: "proposta: conferida contra limites\nferramenta: só lista permitida\ndestino: dentro da política", active: 2 },
        { state: "Aprova", title: "Humano aprova o hash exato", body: "A aprovação fica presa ao hash da ação exata. Mudou um campo depois de aprovar, a aprovação não bate mais — a ação para.", evidence: "aprovação: presa ao hash da ação\ncampo mudado: aprovação inválida\nação: bloqueada", active: 3 },
        { state: "Prova", title: "Cadeia assinada, verificador independente", body: "Cada passo entra numa cadeia de prova assinada com Ed25519. Um verificador separado confere a cadeia e emite recibo contra corte. Correção humana vira eval, então o mesmo erro é testado para sempre.", evidence: "cadeia: assinada Ed25519\nverificador: independente\ncorreção -> caso de eval", active: 4 },
      ],
      real: ["Protótipo local rodando com um comando no Ubuntu, só dados sintéticos.", "Leitor isolado com Landlock + seccomp, manifesto, aprovação humana presa ao hash e recusas no log.", "Verificador independente, recibo contra corte e tela de auditoria.", "Correções humanas promovidas a evals com checagem de regressão."],
      limits: ["Só dados sintéticos. Não está pronto para documento sensível real.", "Ainda sem modelo de IA integrado — a extração do protótipo é determinística.", "Nicho, dor e preço não validados. Sem cliente, sem piloto, sem alegação de receita.", "Só vira produto se a validação render piloto pago; senão pausa."],
      next: "Dez conversas num nicho, três dores caras repetidas e um piloto pago — ou mata/pausa.",
      payoff: "O documento nunca sai. A prova sai.",
    },
  },
  "especialista-assistido": {
    en: {
      slug: "especialista-assistido", repo: "https://github.com/Vinisilva0010/especialista-assistido", accent: "#0f766e", paper: "#eef6f1", material: "Review desk — source paper beside every field, teal stamp",
      kicker: "Assisted expert / review desk / source beside every field",
      title: "Assisted Specialist",
      tagline: "The agent prepares repetitive professional work with the source beside every field. The human approves, corrects or rejects — and signs. Nothing is sent without the human.",
      plain: "In plain words: instead of a chatbot answer you must trust, you get a desk. Every filled field shows where it came from, uncertain fields are marked instead of guessed, and the professional decides field by field. Each correction becomes a test, and the cost of the task is shown openly.",
      boxes: [
        { label: "Source docs", sub: "the original evidence" },
        { label: "Agent prepares", sub: "field by field" },
        { label: "Uncertainty", sub: "marked, never guessed" },
        { label: "Human decides", sub: "approve / correct / reject" },
        { label: "Sign + eval", sub: "correction becomes a test" },
      ],
      steps: [
        { state: "Collect", title: "Sources enter first", body: "The task starts from source documents, not from a prompt. In the prototype: a physiotherapy session claim guide (SP/SADT) built from synthetic clinic data.", evidence: "task: physio claim guide SP/SADT\ndata: synthetic\nsource docs: attached", active: 0 },
        { state: "Prepare", title: "Every field shows its source", body: "The agent fills the guide field by field, with the source beside each value. Reviewing means checking evidence, not re-typing the whole form.", evidence: "patient code <- intake form p.1\nsession date <- schedule export\nprocedure <- treatment note", active: 1 },
        { state: "Mark", title: "Uncertainty is flagged, not guessed", body: "When sources disagree or a value is missing, the field is marked uncertain. The agent does not invent a plausible value to look complete.", evidence: "insurer code: CONFLICT\nsource A vs source B\nstatus: needs human", active: 2 },
        { state: "Decide", title: "The human approves or corrects", body: "The professional approves, corrects or rejects each item and signs. Nothing is sent, filed or billed without that signature.", evidence: "approved: 18 fields\ncorrected: 2 fields\nrejected: 0  signed: human", active: 3 },
        { state: "Learn", title: "Correction becomes an eval", body: "Every correction is stored as an eval case with the task cost beside it, so quality and price per task are measured, not promised.", evidence: "corrections -> eval cases\ncost per task: shown openly\nregression: checked on change", active: 4 },
      ],
      real: ["Local MVP with synthetic data, one-command run, source beside every value and uncertainty marking.", "Approve / correct / reject / sign flow with local export; corrections stored as evals.", "Open cost-per-task account in the interface.", "Adversarial reviews reproduced wrong-guide paths; fixes landed with regression tests."],
      limits: ["Prototype niche chosen by desk research: physiotherapy claim guides. No clinic was contacted.", "Speed versus manual review is unproven — no timed human test yet.", "No login, per-task deletion or expiry. Not ready for real data.", "Last fixes were not independently rechecked. It only becomes a product with a paid pilot."],
      next: "Timed review test with a real professional and a paid pilot conversation — or kill/pause.",
      payoff: "The agent prepares. The expert decides. The correction teaches.",
    },
    pt: {
      slug: "especialista-assistido", repo: "https://github.com/Vinisilva0010/especialista-assistido", accent: "#0f766e", paper: "#eef6f1", material: "Mesa de revisão — fonte ao lado de cada campo, carimbo verde-azulado",
      kicker: "Especialista assistido / mesa de revisão / fonte ao lado de cada campo",
      title: "Especialista Assistido",
      tagline: "O agente prepara trabalho profissional repetitivo com a fonte ao lado de cada campo. O humano aprova, corrige ou recusa — e assina. Nada é enviado sem o humano.",
      plain: "Em palavras simples: em vez de resposta de chatbot em que você precisa confiar, você recebe uma mesa. Cada campo preenchido mostra de onde veio, campo incerto é marcado em vez de chutado, e o profissional decide campo a campo. Cada correção vira teste, e o custo da tarefa aparece aberto.",
      boxes: [
        { label: "Fontes", sub: "a evidência original" },
        { label: "Agente prepara", sub: "campo a campo" },
        { label: "Incerteza", sub: "marcada, nunca chutada" },
        { label: "Humano decide", sub: "aprova / corrige / recusa" },
        { label: "Assina + eval", sub: "correção vira teste" },
      ],
      steps: [
        { state: "Coleta", title: "A fonte entra primeiro", body: "A tarefa começa dos documentos-fonte, não de um prompt. No protótipo: uma guia de sessão de fisioterapia (SP/SADT) montada com dados sintéticos de clínica.", evidence: "tarefa: guia de fisioterapia SP/SADT\ndados: sintéticos\ndocumentos-fonte: anexados", active: 0 },
        { state: "Prepara", title: "Cada campo mostra a fonte", body: "O agente preenche a guia campo a campo, com a fonte ao lado de cada valor. Revisar vira conferir evidência, não redigitar o formulário inteiro.", evidence: "código do paciente <- ficha p.1\ndata da sessão <- exportação da agenda\nprocedimento <- anotação do tratamento", active: 1 },
        { state: "Marca", title: "Incerteza é sinalizada, não chutada", body: "Quando as fontes discordam ou falta um valor, o campo é marcado incerto. O agente não inventa um valor plausível para parecer completo.", evidence: "código do convênio: CONFLITO\nfonte A contra fonte B\nestado: precisa do humano", active: 2 },
        { state: "Decide", title: "O humano aprova ou corrige", body: "O profissional aprova, corrige ou recusa cada item e assina. Nada é enviado, protocolado ou cobrado sem essa assinatura.", evidence: "aprovados: 18 campos\ncorrigidos: 2 campos\nrecusados: 0  assinatura: humana", active: 3 },
        { state: "Aprende", title: "Correção vira eval", body: "Cada correção é guardada como caso de eval com o custo da tarefa ao lado, então qualidade e preço por tarefa são medidos, não prometidos.", evidence: "correções -> casos de eval\ncusto por tarefa: aberto\nregressão: conferida na mudança", active: 4 },
      ],
      real: ["MVP local com dados sintéticos, um comando para rodar, fonte ao lado de cada valor e marcação de incerteza.", "Fluxo aprovar / corrigir / recusar / assinar com exportação local; correções guardadas como evals.", "Conta aberta de custo por tarefa na interface.", "Revisões adversárias reproduziram caminhos de guia errada; correções entraram com testes de regressão."],
      limits: ["Nicho do protótipo escolhido por pesquisa de mesa: guias de faturamento de fisioterapia. Nenhuma clínica foi contatada.", "Velocidade contra revisão manual não provada — nenhum humano cronometrado ainda.", "Sem login, exclusão por tarefa ou expiração. Não está pronto para dado real.", "Últimas correções não foram rechecadas independentemente. Só vira produto com piloto pago."],
      next: "Teste de revisão cronometrado com profissional real e conversa de piloto pago — ou mata/pausa.",
      payoff: "O agente prepara. O especialista decide. A correção ensina.",
    },
  },
  "sealed-flex": {
    en: {
      slug: "sealed-flex", repo: "https://github.com/Vinisilva0010/sealed-flex", accent: "#b45309", paper: "#fdf3e3", material: "Sealed meter room — electricity-bill paper, peak amber, sealed envelopes",
      kicker: "Zama FHE / BNB Chain testnet / confidential payouts",
      title: "SealedFlex",
      tagline: "Factories and condos sell peak-hour reduction without exposing anyone's consumption: readings stay encrypted, the contract sums them blind, and only the collective result is revealed.",
      plain: "In plain words: each participant seals their meter reading in an envelope nobody can open. The contract adds the sealed envelopes together without opening any of them, reveals only one bit — target met or not — and pays each participant in confidential tokens that only they can decrypt.",
      boxes: [
        { label: "Meters", sub: "readings sealed with FHE" },
        { label: "FHE sum", sub: "adds without opening" },
        { label: "KMS reveal", sub: "only the target boolean" },
        { label: "Attacks", sub: "replay / double claim refused" },
        { label: "Payout", sub: "confidential cUSDT" },
      ],
      steps: [
        { state: "Seal", title: "Readings enter encrypted", body: "Baselines and actual readings are encrypted on the client with Zama FHE and verified on BSC testnet. Individual consumption is never published.", evidence: "participants: synthetic in proof\nreadings: FHE-encrypted\nindividual values: never opened", active: 0 },
        { state: "Sum", title: "The contract adds blind", body: "The contract aggregates encrypted reductions homomorphically. It computes the collective total without decrypting any single participant.", evidence: "aggregate: computed on ciphertext\ntarget: 200 kWh\nper-person data: sealed", active: 1 },
        { state: "Reveal", title: "Only one bit is revealed", body: "The KMS decrypts exactly one public boolean: target met, true or false. In the real testnet proof on 25 Dec 2026, the target was met.", evidence: "KMS reveal: targetMet = true\nrevealed: 1 boolean only\nproof: 27 transactions, BSC testnet", active: 2 },
        { state: "Refuse", title: "Attacks are refused on-chain", body: "Replay by the same participant, replay with another participant's reading, double claim and outsider decryption were all attempted in the proof run — and refused.", evidence: "replay: AlreadySubmitted\nwrong meter: BadMeterSignature\ndouble claim: AlreadyPaid\noutsider: NotEntitledError", active: 3 },
        { state: "Pay", title: "Confidential payout per participant", body: "Each participant claims a confidential cUSDT payout and decrypts only their own amount. Everyone else sees ciphertext.", evidence: "payout: confidential token\nown amount: decryptable by owner\nothers: ciphertext only", active: 4 },
      ],
      real: ["Real BSC testnet FHE proof on 25 Dec 2026: 27 transactions, 200 kWh target met.", "KMS revealed only the target boolean; replay, double-claim and outsider decryption refused.", "Participants decrypted their own payouts; outsider was refused.", "Interface with guided flow, proof page separating real, unproven and simulated."],
      limits: ["Participants, meters, readings and money in the proof are synthetic; token is a mock confidential USDT.", "Local interface is a cleartext simulation — the FHE proof is the testnet run, not the local UI.", "Hosted demo, 3-minute video and public post are still pending; nothing submitted yet.", "Hackathon deadline: 15 Jan 2027, 20:59 America/Sao_Paulo. Baseline anti-gaming in production is an open problem."],
      next: "Hosted demo, 3-minute video and approved submission before the deadline.",
      payoff: "Nobody sees your consumption. Everybody sees the target was met.",
    },
    pt: {
      slug: "sealed-flex", repo: "https://github.com/Vinisilva0010/sealed-flex", accent: "#b45309", paper: "#fdf3e3", material: "Sala de medidores selada — papel de conta de luz, âmbar de pico, envelopes selados",
      kicker: "Zama FHE / testnet BNB Chain / pagamentos confidenciais",
      title: "SealedFlex",
      tagline: "Fábricas e condomínios vendem redução no horário de pico sem expor o consumo de ninguém: as leituras ficam criptografadas, o contrato soma sem abrir e só o resultado coletivo é revelado.",
      plain: "Em palavras simples: cada participante sela a leitura do medidor num envelope que ninguém abre. O contrato soma os envelopes selados sem abrir nenhum, revela um bit só — meta batida ou não — e paga cada participante em tokens confidenciais que só ele consegue decifrar.",
      boxes: [
        { label: "Medidores", sub: "leituras seladas com FHE" },
        { label: "Soma FHE", sub: "soma sem abrir" },
        { label: "KMS revela", sub: "só o booleano da meta" },
        { label: "Ataques", sub: "replay / double claim recusados" },
        { label: "Pagamento", sub: "cUSDT confidencial" },
      ],
      steps: [
        { state: "Sela", title: "Leitura entra criptografada", body: "Linhas de base e leituras reais são criptografadas no cliente com Zama FHE e verificadas na BSC testnet. O consumo individual nunca é publicado.", evidence: "participantes: sintéticos na prova\nleituras: criptografadas com FHE\nvalores individuais: nunca abertos", active: 0 },
        { state: "Soma", title: "O contrato soma no escuro", body: "O contrato agrega as reduções criptografadas de forma homomórfica. Ele calcula o total coletivo sem decifrar nenhum participante.", evidence: "agregado: calculado no ciphertext\nmeta: 200 kWh\ndado por pessoa: selado", active: 1 },
        { state: "Revela", title: "Um bit só é revelado", body: "O KMS decifra exatamente um booleano público: meta batida, sim ou não. Na prova real em testnet em 25/12/2026, a meta foi batida.", evidence: "KMS revelou: targetMet = true\nrevelado: 1 booleano só\nprova: 27 transações, BSC testnet", active: 2 },
        { state: "Recusa", title: "Ataque é recusado na rede", body: "Replay do mesmo participante, replay com leitura de outro, double claim e decifração por estranho foram tentados na rodada de prova — e recusados.", evidence: "replay: AlreadySubmitted\nmedidor errado: BadMeterSignature\ndouble claim: AlreadyPaid\nestranho: NotEntitledError", active: 3 },
        { state: "Paga", title: "Pagamento confidencial por participante", body: "Cada participante resgata um pagamento confidencial em cUSDT e decifra só o próprio valor. Todo o resto vê ciphertext.", evidence: "pagamento: token confidencial\nvalor próprio: só o dono decifra\nos outros: só ciphertext", active: 4 },
      ],
      real: ["Prova FHE real na BSC testnet em 25/12/2026: 27 transações, meta de 200 kWh batida.", "KMS revelou só o booleano da meta; replay, double-claim e decifração por estranho recusados.", "Participantes decifraram o próprio pagamento; estranho foi recusado.", "Interface com guia e página de prova separando real, não provado e simulado."],
      limits: ["Participantes, medidores, leituras e dinheiro da prova são sintéticos; o token é um cUSDT mock.", "A interface local é simulação em texto claro — a prova FHE é a rodada em testnet, não a UI local.", "Demo hospedada, vídeo de 3 minutos e post público ainda pendentes; nada submetido ainda.", "Prazo do hackathon: 15/01/2027 às 20:59 America/Sao_Paulo. Anti-gaming da linha de base em produção é problema aberto."],
      next: "Demo hospedada, vídeo de 3 minutos e submissão aprovada antes do prazo.",
      payoff: "Ninguém vê seu consumo. Todo mundo vê que a meta foi batida.",
    },
  },
};

export const featuredSlugs = ["duplicata-viva", "sealed-flex", "agente-local-auditavel", "especialista-assistido"];
