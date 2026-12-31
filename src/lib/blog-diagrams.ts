import type { MechBox, MechStep } from "@/components/projects/InteractiveMechanism";
// Daily post rule: every post gets an interactive diagram here + text in blog-posts.ts.
export type BlogDiagram = { accent:string; paper:string; en:{boxes:MechBox[];steps:MechStep[]}; pt:{boxes:MechBox[];steps:MechStep[]} };
const labels=(pt:boolean)=>pt?{step:"Passo",of:"de",prev:"Voltar",next:"Avançar",play:"Rodar",pause:"Pausar",evidence:"Evidência"}:{step:"Step",of:"of",prev:"Back",next:"Next",play:"Play",pause:"Pause",evidence:"Evidence"};
export { labels as blogDiagramLabels };
export const blogDiagrams: Record<string,BlogDiagram> = {
"processed-is-not-a-receipt":{accent:"#0e7490",paper:"#ecfeff",
 en:{boxes:[{label:"Send",sub:"signature, no result yet"},{label:"Processed",sub:"one node, reversible"},{label:"Certificate",sub:"80% once or 60% twice"},{label:"Finalized",sub:"block cannot roll back"},{label:"Act",sub:"only with err null"}],
 steps:[
  {state:"SEND",title:"A signature is not a result",body:"sendTransaction returns a signature. The cluster may not have processed anything yet.",evidence:"signature: returned\nlanded: unknown",active:0},
  {state:"PROCESSED",title:"One node saw it in its newest block",body:"That block can still be skipped. Processed is a preview, safe for display only.",evidence:"commitment: processed\nreversible: yes",active:1},
  {state:"CERTIFY",title:"Validators certify the block",body:"80% of stake in one round, or 60% in each of two rounds, produces the finalization certificate.",evidence:"fast path: 80% x 1 round\nslow path: 60% x 2 rounds",active:2},
  {state:"FINALIZED",title:"The block is final, about 150 ms later",body:"Confirmed reports the same block as finalized. Neither can roll back.",evidence:"commitment: finalized\nrollback: no",active:3},
  {state:"ACT",title:"Check err, then release value",body:"A finalized transaction can still have failed. Credit, ship or unlock only when err is null.",evidence:"err: null -> act\nerr: set -> failed, do not act",active:4}]},
 pt:{boxes:[{label:"Envio",sub:"assinatura, sem resultado"},{label:"Processado",sub:"um nó, reversível"},{label:"Certificado",sub:"80% uma vez ou 60% duas"},{label:"Finalizado",sub:"bloco não volta atrás"},{label:"Ação",sub:"só com err nulo"}],
 steps:[
  {state:"ENVIA",title:"Assinatura não é resultado",body:"sendTransaction devolve uma assinatura. A rede pode ainda não ter processado nada.",evidence:"assinatura: devolvida\npousou: desconhecido",active:0},
  {state:"PROCESSADO",title:"Um nó viu no bloco mais novo dele",body:"Esse bloco ainda pode ser pulado. Processado é prévia, seguro só para exibir.",evidence:"compromisso: processed\nreversível: sim",active:1},
  {state:"CERTIFICA",title:"Validadores certificam o bloco",body:"80% do stake numa rodada, ou 60% em cada uma de duas rodadas, produz o certificado de finalização.",evidence:"caminho rápido: 80% x 1 rodada\ncaminho lento: 60% x 2 rodadas",active:2},
  {state:"FINALIZADO",title:"O bloco é final, cerca de 150 ms depois",body:"Confirmed reporta o mesmo bloco que finalized. Nenhum dos dois volta atrás.",evidence:"compromisso: finalized\nrollback: não",active:3},
  {state:"AGE",title:"Confira o err, depois libere valor",body:"Transação finalizada ainda pode ter falhado. Credite, envie ou desbloqueie só com err nulo.",evidence:"err: null -> age\nerr: preenchido -> falhou, não age",active:4}]}},
"overflow-is-a-decision":{accent:"#9a3412",paper:"#fdf0e6",
 en:{boxes:[{label:"Amounts",sub:"u64 inputs"},{label:"Widen",sub:"u128 before multiply"},{label:"Checked ops",sub:"None, not wrap"},{label:"Refuse",sub:"typed error"},{label:"State",sub:"exact or unchanged"}],
 steps:[
  {state:"INPUT",title:"Every input fits in u64",body:"Deposit, total shares and total assets are all comfortable u64 values.",evidence:"deposit: 4,000,000,000\ntotal shares: 5,000,000,000",active:0},
  {state:"WIDEN",title:"Multiply in u128, not u64",body:"The intermediate product exceeds u64 max. Widened, it stays exact.",evidence:"4e9 x 5e9 = 2e19\nu64 max: 1.844e19",active:1},
  {state:"CHECK",title:"Checked add and subtract",body:"Overflow or underflow returns None instead of wrapping silently.",evidence:"balance max - 500, add 1,000\nunchecked: 499\nchecked: None",active:2},
  {state:"REFUSE",title:"None becomes a typed error",body:"Returned before state is written. The transaction rolls back.",evidence:"error: arithmetic overflow\nstate written: none",active:3},
  {state:"EXACT",title:"Exact shares minted",body:"20 billion shares, not the wrapped 1.55 billion.",evidence:"shares minted: 20,000,000,000\nwrapped path: 1,553,255,926",active:4}]},
 pt:{boxes:[{label:"Valores",sub:"entradas u64"},{label:"Alarga",sub:"u128 antes de multiplicar"},{label:"Conferido",sub:"None, não volta"},{label:"Recusa",sub:"erro tipado"},{label:"Estado",sub:"exato ou inalterado"}],
 steps:[
  {state:"ENTRADA",title:"Cada entrada cabe em u64",body:"Depósito, cotas totais e ativos totais são valores u64 confortáveis.",evidence:"depósito: 4.000.000.000\ncotas totais: 5.000.000.000",active:0},
  {state:"ALARGA",title:"Multiplica em u128, não u64",body:"O produto intermediário passa do máximo u64. Alargado, fica exato.",evidence:"4e9 x 5e9 = 2e19\nmáximo u64: 1,844e19",active:1},
  {state:"CONFERE",title:"Soma e subtração conferidas",body:"Estouro ou falta devolve None em vez de dar a volta em silêncio.",evidence:"saldo máximo - 500, soma 1.000\nsem conferir: 499\nconferido: None",active:2},
  {state:"RECUSA",title:"None vira erro tipado",body:"Devolvido antes de gravar estado. A transação desfaz tudo.",evidence:"erro: estouro aritmético\nestado gravado: nenhum",active:3},
  {state:"EXATO",title:"Cotas exatas emitidas",body:"20 bilhões de cotas, não os 1,55 bilhão que deram a volta.",evidence:"cotas emitidas: 20.000.000.000\ncaminho com volta: 1.553.255.926",active:4}]}},
"a-retry-is-not-a-second-payment":{accent:"#0f766e",paper:"#eef6f1",
 en:{boxes:[{label:"Intent",sub:"key stored first"},{label:"Server claim",sub:"atomic, payload-bound"},{label:"Timeout",sub:"result unknown"},{label:"Retry",sub:"same key, same payload"},{label:"Replay",sub:"stored result, one debit"}],
 steps:[
  {state:"STORE",title:"Key is stored before the first send",body:"The key names the intent. A crash after sending cannot invent a new one.",evidence:"intent: payout 1,200, invoice 4417\nkey K stored before send",active:0},
  {state:"CLAIM",title:"Server claims the key atomically",body:"Unique constraint plus payload hash decides who executes. Duplicates do not run in parallel.",evidence:"account + key: unique\npayload hash: bound",active:1},
  {state:"TIMEOUT",title:"Payment commits, response is lost",body:"Timeout means unknown, not failed. The money may already have moved.",evidence:"server: committed\nagent knows: nothing yet",active:2},
  {state:"RETRY",title:"Retry reuses the same key",body:"Same key and same payload is the same intent asking again. A new key would be a new payment.",evidence:"retry key: K\npayload: unchanged",active:3},
  {state:"REPLAY",title:"Stored result returns, one debit total",body:"Same payout identifier. Same key with a different amount would be refused.",evidence:"debits: 1 x 1,200\nresult: replayed, not re-executed",active:4}]},
 pt:{boxes:[{label:"Intenção",sub:"chave guardada antes"},{label:"Reivindicação",sub:"atômica, presa ao conteúdo"},{label:"Timeout",sub:"resultado desconhecido"},{label:"Repetição",sub:"mesma chave, mesmo conteúdo"},{label:"Devolução",sub:"resultado guardado, um débito"}],
 steps:[
  {state:"GUARDA",title:"Chave guardada antes do primeiro envio",body:"A chave nomeia a intenção. Queda depois do envio não inventa uma nova.",evidence:"intenção: pagamento 1.200, fatura 4417\nchave K guardada antes do envio",active:0},
  {state:"REIVINDICA",title:"Servidor reivindica a chave atomicamente",body:"Restrição única mais hash do conteúdo decide quem executa. Duplicata não roda em paralelo.",evidence:"conta + chave: único\nhash do conteúdo: preso",active:1},
  {state:"TIMEOUT",title:"Pagamento confirma, resposta se perde",body:"Timeout significa desconhecido, não falha. O dinheiro pode já ter se movido.",evidence:"servidor: confirmado\nagente sabe: nada ainda",active:2},
  {state:"REPETE",title:"Repetição reutiliza a mesma chave",body:"Mesma chave e mesmo conteúdo é a mesma intenção perguntando de novo. Chave nova seria pagamento novo.",evidence:"chave da repetição: K\nconteúdo: inalterado",active:3},
  {state:"DEVOLVE",title:"Resultado guardado volta, um débito no total",body:"Mesmo identificador de pagamento. Mesma chave com valor diferente seria recusada.",evidence:"débitos: 1 x 1.200\nresultado: devolvido, não reexecutado",active:4}]}},
"an-address-is-not-a-proof":{accent:"#6d28d9",paper:"#f5f3ff",
 en:{boxes:[{label:"Caller",sub:"chooses accounts"},{label:"Owner",sub:"who wrote the data"},{label:"Discriminator",sub:"which type"},{label:"PDA seeds",sub:"which instance"},{label:"Signer",sub:"who consented"}],
 steps:[
  {state:"PASS",title:"Caller passes the account list",body:"An address supplied by the caller proves nothing yet.",evidence:"accounts: chosen by caller\ntrust so far: none",active:0},
  {state:"OWNER",title:"Fake vault fails the owner check",body:"Copied bytes deserialize cleanly. The owner is the attacker program.",evidence:"deserialize: ok\nowner check: REFUSED",active:1},
  {state:"TYPE",title:"Discriminator separates account types",body:"A config account cannot stand in for a vault.",evidence:"type tag: checked\nwrong type: REFUSED",active:2},
  {state:"SEEDS",title:"Seeds bind the instance to the authority",body:"A real vault of another user derives a different address.",evidence:"seeds: vault + authority\nother user vault: REFUSED",active:3},
  {state:"SIGN",title:"Signer proves consent, body runs",body:"Public keys are public. Only the signature authorizes.",evidence:"authority signed: yes\nall checks pass -> execute",active:4}]},
 pt:{boxes:[{label:"Quem chama",sub:"escolhe as contas"},{label:"Dono",sub:"quem escreveu o dado"},{label:"Discriminador",sub:"qual tipo"},{label:"Seeds PDA",sub:"qual instância"},{label:"Assinante",sub:"quem consentiu"}],
 steps:[
  {state:"PASSA",title:"Quem chama passa a lista de contas",body:"Endereço fornecido por quem chama ainda não prova nada.",evidence:"contas: escolhidas por quem chama\nconfiança até aqui: nenhuma",active:0},
  {state:"DONO",title:"Cofre falso falha na conferência de dono",body:"Bytes copiados desserializam limpos. O dono é o programa do atacante.",evidence:"desserializa: ok\ndono: RECUSADO",active:1},
  {state:"TIPO",title:"Discriminador separa tipos de conta",body:"Conta de configuração não entra no lugar de cofre.",evidence:"etiqueta de tipo: conferida\ntipo errado: RECUSADO",active:2},
  {state:"SEEDS",title:"Seeds prendem a instância à autoridade",body:"Cofre real de outro usuário deriva endereço diferente.",evidence:"seeds: vault + autoridade\ncofre de outro: RECUSADO",active:3},
  {state:"ASSINA",title:"Assinante prova consentimento, corpo roda",body:"Chave pública é pública. Só a assinatura autoriza.",evidence:"autoridade assinou: sim\ntudo passa -> executa",active:4}]}},
"advance-plus-half-the-guarantee":{accent:"#14532d",paper:"#f3ead2",
 en:{boxes:[{label:"Supplier",sub:"R$100k receivable"},{label:"Payer",sub:"confirms debt"},{label:"Agents bid",sub:"advance + guarantee"},{label:"Escrow",sub:"funded in fractions"},{label:"Shortfall",sub:"guarantee cut first"}],
 steps:[
  {state:"REGISTER",title:"Supplier registers the receivable",body:"Face R$100,000 due in 60 days. Nothing moves yet.",evidence:"face: R$100,000\nterm: 60 days",active:0},
  {state:"CONFIRM",title:"Payer confirms with its own signature",body:"No confirmed debt, no auction. The server only relays.",evidence:"payer signature: EIP-712\ndebt confirmed: yes",active:1},
  {state:"BID",title:"Advance plus half the guarantee",body:"A advances less but locks more first-loss guarantee, so A wins.",evidence:"A 93,800 + 0.5x5,000 = 96,300\nB 94,200 + 0.5x3,000 = 95,700",active:2},
  {state:"FUND",title:"Investors fund fractions, escrow releases",body:"Release needs payer confirmed, auction closed and funding complete.",evidence:"fee: 350\nsupplier nets: 93,450",active:3},
  {state:"CUT",title:"Shortfall cuts the winner first",body:"Payer pays 96,000. Winner guarantee absorbs 4,000 before investors.",evidence:"shortfall: 4,000\nguarantee cut: 4,000\ninvestor loss: 0 first",active:4}]},
 pt:{boxes:[{label:"Fornecedor",sub:"duplicata R$100 mil"},{label:"Sacado",sub:"confirma a dívida"},{label:"Lances",sub:"adianta + garantia"},{label:"Escrow",sub:"frações financiadas"},{label:"Falta",sub:"garantia corta antes"}],
 steps:[
  {state:"REGISTRA",title:"Fornecedor registra a duplicata",body:"Face R$100.000 em 60 dias. Nada se move ainda.",evidence:"face: R$100.000\nprazo: 60 dias",active:0},
  {state:"CONFIRMA",title:"Sacado confirma com a própria assinatura",body:"Sem dívida confirmada, sem leilão. Servidor só retransmite.",evidence:"assinatura do sacado: EIP-712\ndívida confirmada: sim",active:1},
  {state:"LANCE",title:"Adiantamento mais metade da garantia",body:"A adianta menos, mas trava mais garantia de primeira perda. A vence.",evidence:"A 93.800 + 0,5x5.000 = 96.300\nB 94.200 + 0,5x3.000 = 95.700",active:2},
  {state:"FINANCIA",title:"Investidores financiam frações, escrow libera",body:"Liberação exige sacado confirmado, leilão fechado e financiamento completo.",evidence:"taxa: 350\nfornecedor recebe: 93.450",active:3},
  {state:"CORTA",title:"Falta corta o vencedor primeiro",body:"Sacado paga 96.000. Garantia do vencedor absorve 4.000 antes do investidor.",evidence:"falta: 4.000\ngarantia cortada: 4.000\nperda do investidor: 0 primeiro",active:4}]}},
"encrypted-readings-public-boolean":{accent:"#b45309",paper:"#fdf3e3",
 en:{boxes:[{label:"Meters",sub:"individual readings"},{label:"Sealed",sub:"FHE encryption"},{label:"Blind sum",sub:"contract adds encrypted"},{label:"KMS",sub:"one boolean"},{label:"Payout",sub:"own amount only"}],
 steps:[
  {state:"READ",title:"Each participant has a reading",body:"Publishing it would expose individual consumption.",evidence:"participants: synthetic\nreadings: private",active:0},
  {state:"SEAL",title:"Readings are encrypted",body:"The contract receives ciphertext, not consumption.",evidence:"input proof: verified\nclear reading on chain: none",active:1},
  {state:"SUM",title:"Encrypted values are added blind",body:"FHE lets the contract compute without decrypting.",evidence:"aggregate: encrypted\nindividual values: hidden",active:2},
  {state:"REVEAL",title:"KMS reveals one boolean",body:"Target met or not. That is the whole public reveal.",evidence:"target: 200 kWh\ntargetMet: true",active:3},
  {state:"PAY",title:"Each decrypts only their own payout",body:"Outsider decrypt and double claim were refused in the proof.",evidence:"27 transactions\nreplay / double claim / outsider: refused",active:4}]},
 pt:{boxes:[{label:"Medidores",sub:"leituras individuais"},{label:"Selado",sub:"criptografia FHE"},{label:"Soma cega",sub:"contrato soma cifrado"},{label:"KMS",sub:"um booleano"},{label:"Pagamento",sub:"só o próprio valor"}],
 steps:[
  {state:"LÊ",title:"Cada participante tem uma leitura",body:"Publicar exporia o consumo individual.",evidence:"participantes: sintéticos\nleituras: privadas",active:0},
  {state:"SELA",title:"Leituras são criptografadas",body:"O contrato recebe texto cifrado, não consumo.",evidence:"prova de entrada: verificada\nleitura aberta na chain: nenhuma",active:1},
  {state:"SOMA",title:"Valores cifrados somam no escuro",body:"FHE deixa o contrato calcular sem decifrar.",evidence:"agregado: criptografado\nvalores individuais: ocultos",active:2},
  {state:"REVELA",title:"KMS revela um booleano",body:"Meta batida ou não. É toda a revelação pública.",evidence:"meta: 200 kWh\nmetaBatida: true",active:3},
  {state:"PAGA",title:"Cada um decifra só o próprio pagamento",body:"Estranho decifrando e saque duplo foram recusados na prova.",evidence:"27 transações\nreplay / saque duplo / estranho: recusado",active:4}]}},
"the-model-proposes-the-harness-decides":{accent:"#1d4ed8",paper:"#eef2ff",
 en:{boxes:[{label:"Model",sub:"proposes action"},{label:"Reserve",sub:"limit before call"},{label:"Harness",sub:"checks policy"},{label:"Human",sub:"irreversible only"},{label:"Audit",sub:"hash-chained record"}],
 steps:[
  {state:"PROPOSE",title:"Model proposes, nothing runs yet",body:"Output is a proposal, not a permission.",evidence:"proposal: refund $180",active:0},
  {state:"RESERVE",title:"Task limit was reserved first",body:"Parallel calls cannot each spend the full budget.",evidence:"task limit: $50\nreserved before call",active:1},
  {state:"REFUSE",title:"Harness refuses over limit",body:"Deterministic check, before any tool executes.",evidence:"180 > 50\nresult: REFUSED",active:2},
  {state:"ESCALATE",title:"Human decides irreversible actions",body:"Approval is bound to the exact action and evidence.",evidence:"approval requested\ncontext attached",active:3},
  {state:"RECORD",title:"Every step leaves proof",body:"Proposal, refusal, approval and execution stay verifiable.",evidence:"audit: hash-chained\nsequence verifiable",active:4}]},
 pt:{boxes:[{label:"Modelo",sub:"propõe a ação"},{label:"Reserva",sub:"limite antes da chamada"},{label:"Harness",sub:"confere a política"},{label:"Humano",sub:"só irreversível"},{label:"Auditoria",sub:"registro encadeado"}],
 steps:[
  {state:"PROPÕE",title:"Modelo propõe, nada roda ainda",body:"Saída é proposta, não permissão.",evidence:"proposta: reembolso US$180",active:0},
  {state:"RESERVA",title:"Limite da tarefa já estava reservado",body:"Chamadas paralelas não gastam o orçamento inteiro cada uma.",evidence:"limite da tarefa: US$50\nreservado antes da chamada",active:1},
  {state:"RECUSA",title:"Harness recusa acima do limite",body:"Conferência determinística, antes de qualquer ferramenta.",evidence:"180 > 50\nresultado: RECUSADO",active:2},
  {state:"ESCALA",title:"Humano decide ação irreversível",body:"Aprovação presa à ação exata e à evidência.",evidence:"aprovação pedida\ncontexto anexado",active:3},
  {state:"REGISTRA",title:"Cada passo deixa prova",body:"Proposta, recusa, aprovação e execução verificáveis.",evidence:"auditoria: encadeada por hash\nsequência verificável",active:4}]}}
};
