// Ciência da Computação: fundamentos aprendidos na graduação, assunto por assunto.
// Estrutura fixa por página: problema real, desenho interativo, matemática por
// trás com exemplo concreto, onde aparece no trabalho, erro de quem não sabe.
export type CsTopicContent = {
  title: string;
  description: string;
  problem: string[];
  mechanism: string[];
  work: string;
  mistake: string;
  boxes: [string, string][];
  steps: [string, string, string, string][];
};
export type CsTopic = { slug: string; accent: string; paper: string; pt: CsTopicContent; en: CsTopicContent };

export const csTopics: CsTopic[] = [
 {
  "accent": "#0f766e",
  "en": {
   "boxes": [
    [
     "x goes in",
     "current input value"
    ],
    [
     "small step",
     "controlled perturbation"
    ],
    [
     "ratio Δy/Δx",
     "average rate over the step"
    ],
    [
     "limit",
     "derivative, the instantaneous rate"
    ],
    [
     "sum of slices",
     "integral, the accumulated total"
    ]
   ],
   "description": "The study of how one quantity changes as another changes, and how much accumulates along the way.",
   "mechanism": [
    "The derivative measures the instantaneous rate of change, meaning how much the output moves for a very small change in the input. Take f(x) = x² at x = 3, where f equals 9; raising x to 3.1 lifts f to 9.61, a change of 0.61 for a step of 0.1, which gives an average rate of 6.1. As the step shrinks further and further, that rate approaches 6, and this limiting value is the derivative of f at x = 3.",
    "The integral runs the other way: it adds up extremely thin slices of a rate over an interval to get the accumulated total. If an object's velocity is v(t) = 2t meters per second between t = 0 and t = 3 seconds, the integral of that velocity over the interval is 9 meters traveled. The fundamental theorem of calculus says derivative and integral undo each other: integrating the rate of change returns the total change, and differentiating the accumulation returns the rate."
   ],
   "mistake": "Someone who does not know calculus treats the average as the current behavior and extrapolates in a straight line what is actually curving. For example, if an operation's fee rose from 1 to 2 and then to 4 units over equal intervals, projecting the next step as 5 or 6 ignores that it is doubling and the next value tends toward 8. Another common error is optimizing by looking only at average total cost, without noticing that the cost of the next unit, the marginal cost, has already passed the benefit it brings.",
   "problem": [
    "Many quantities that matter do not sit still: an asset price, a server request queue, and the cost of an operation all change from moment to moment. Knowing only the current value is like looking at a photo of a car without knowing whether it is speeding up, braking, or about to crash. If a queue grows from 100 to 160 requests in 10 minutes, the average of 6 requests per minute hides whether the growth is slowing down or exploding right now.",
    "We also need the accumulated total, not just the rate at one instant. If a system processes 20 requests per second for one minute and then 50 per second the next minute, the total is not a single number multiplied by time, because the rate changed in between. Calculus is the tool that connects these two questions: how fast it changes, and how much accumulated."
   ],
   "steps": [
    [
     "INPUT",
     "Fix the point",
     "We choose where to measure the change, because the rate depends on the point and is not the same across the whole function. Here the point is x = 3 in the function f(x) = x².",
     "x = 3\nf(3) = 9"
    ],
    [
     "PERTURBATION",
     "Take a small step",
     "We increase the input slightly and watch how much the output responds. The step of 0.1 takes f from 9 to 9.61.",
     "Δx = 0.1\nΔy = 0.61"
    ],
    [
     "MEASUREMENT",
     "Compute the average rate",
     "We divide the change in output by the change in input to get the average speed over that stretch. The result, 6.1, still carries the size of the step.",
     "Δy/Δx = 0.61/0.1\naverage rate = 6.1"
    ],
    [
     "LIMIT",
     "Shrink the step to the limit",
     "We repeat with ever smaller steps and the average rate approaches a single number. That number is the derivative: at x = 3, the function grows by 6 units per unit of x.",
     "step 0.01 → rate 6.01\nderivative f'(3) = 6"
    ],
    [
     "ACCUMULATION",
     "Add the slices with the integral",
     "For the total, we sum the rate multiplied by thin slices of time across the whole interval. With velocity v(t) = 2t from 0 to 3 seconds, the accumulation is 9 meters.",
     "integral from 0 to 3 of 2t dt\ntotal = 9 meters"
    ]
   ],
   "title": "Calculus",
   "work": "In real systems, the derivative shows up whenever a cost depends on an adjustable variable, as in gradient descent used to train models and tune agent parameters, where each step moves in the direction that reduces error the most. Price curves in token exchange protocols are functions, and the derivative of that function is the marginal price, meaning what the next unit costs after previous buys already moved the price. On the backend, integrals and rates appear when estimating accumulated bandwidth usage, the total cost of API calls with variable pricing, and the point where adding concurrency stops reducing latency."
  },
  "paper": "#eef6f1",
  "pt": {
   "boxes": [
    [
     "x entra",
     "valor atual da entrada"
    ],
    [
     "passo pequeno",
     "perturbação controlada"
    ],
    [
     "razão Δy/Δx",
     "taxa média no passo"
    ],
    [
     "limite",
     "derivada, a taxa instantânea"
    ],
    [
     "soma de fatias",
     "integral, o total acumulado"
    ]
   ],
   "description": "O estudo de como uma quantidade muda quando outra muda, e de quanto ela acumula ao longo do caminho.",
   "mechanism": [
    "A derivada mede a taxa instantânea de mudança, ou seja, quanto a saída muda para uma mudança bem pequena na entrada. Tome f(x) = x² no ponto x = 3, onde f vale 9; ao aumentar x para 3,1, f sobe para 9,61, uma variação de 0,61 para um passo de 0,1, o que dá uma taxa média de 6,1. Ao encolher o passo cada vez mais, essa taxa se aproxima de 6, e esse valor limite é a derivada de f em x = 3.",
    "A integral faz o caminho inverso: ela soma fatias finíssimas de uma taxa ao longo de um intervalo para obter o total acumulado. Se a velocidade de um objeto é v(t) = 2t metros por segundo entre t = 0 e t = 3 segundos, a integral dessa velocidade no intervalo é 9 metros percorridos. O teorema fundamental do cálculo diz que derivada e integral se desfazem: integrar a taxa de mudança devolve a mudança total, e derivar o acumulado devolve a taxa."
   ],
   "mistake": "Quem não conhece cálculo trata a média como se fosse o comportamento atual e extrapola em linha reta o que está curvando. Por exemplo, se a taxa de uma operação subiu de 1 para 2 e depois para 4 unidades em intervalos iguais, projetar o próximo passo como 5 ou 6 ignora que ela está dobrando e o valor seguinte tende a 8. Outro erro comum é otimizar olhando só o custo total médio, sem perceber que o custo da próxima unidade, o custo marginal, já passou do benefício que ela traz.",
   "problem": [
    "Muitas quantidades importantes não ficam paradas: o preço de um ativo, a fila de requisições de um servidor e o custo de uma operação mudam a cada instante. Saber apenas o valor atual é como olhar uma foto de um carro sem saber se ele está acelerando, freando ou prestes a bater. Se uma fila cresce de 100 para 160 pedidos em 10 minutos, a média de 6 pedidos por minuto esconde se o crescimento está diminuindo ou explodindo agora.",
    "Também precisamos do total acumulado, e não só da taxa do momento. Se um sistema processa 20 requisições por segundo durante um minuto e depois 50 por segundo no minuto seguinte, o total não é um único número multiplicado pelo tempo, porque a taxa variou no meio. Cálculo é a ferramenta que liga essas duas perguntas: quão rápido muda, e quanto acumulou."
   ],
   "steps": [
    [
     "ENTRADA",
     "Fixe o ponto",
     "Escolhemos onde medir a mudança, porque a taxa depende do ponto e não é igual na função inteira. Aqui o ponto é x = 3 na função f(x) = x².",
     "x = 3\nf(3) = 9"
    ],
    [
     "PERTURBAÇÃO",
     "Dê um passo pequeno",
     "Aumentamos a entrada um pouco e observamos quanto a saída responde. O passo de 0,1 leva f de 9 para 9,61.",
     "Δx = 0,1\nΔy = 0,61"
    ],
    [
     "MEDIÇÃO",
     "Calcule a taxa média",
     "Dividimos a variação da saída pela variação da entrada para obter a velocidade média nesse trecho. O resultado, 6,1, ainda carrega o tamanho do passo.",
     "Δy/Δx = 0,61/0,1\ntaxa média = 6,1"
    ],
    [
     "LIMITE",
     "Encolha o passo até o limite",
     "Repetimos com passos cada vez menores e a taxa média se aproxima de um único número. Esse número é a derivada: em x = 3, a função cresce a 6 unidades por unidade de x.",
     "passo 0,01 → taxa 6,01\nderivada f'(3) = 6"
    ],
    [
     "ACÚMULO",
     "Some as fatias com a integral",
     "Para o total, somamos a taxa multiplicada por fatias finas de tempo ao longo de todo o intervalo. Com velocidade v(t) = 2t de 0 a 3 segundos, o acumulado é 9 metros.",
     "integral de 0 a 3 de 2t dt\ntotal = 9 metros"
    ]
   ],
   "title": "Cálculo",
   "work": "Em sistemas reais, a derivada aparece sempre que existe um custo que depende de uma variável ajustável, como no gradiente descendente usado para treinar modelos e ajustar parâmetros de agentes, onde cada passo anda na direção que mais reduz o erro. Curvas de preço em protocolos de troca de tokens são funções, e a derivada dessa função é o preço marginal, isto é, quanto custa comprar a próxima unidade depois que as anteriores já moveram o preço. No backend, integrais e taxas aparecem ao estimar consumo acumulado de banda, custo total de chamadas a uma API com preço variável e o ponto em que aumentar concorrência deixa de reduzir latência."
  },
  "slug": "calculo"
 },
 {
  "accent": "#9a3412",
  "en": {
   "boxes": [
    [
     "unknown x",
     "the missing value"
    ],
    [
     "equation",
     "two sides in balance"
    ],
    [
     "inverse operation",
     "undoes one step"
    ],
    [
     "isolate x",
     "answer alone on one side"
    ],
    [
     "check",
     "substitute back and close the account"
    ]
   ],
   "description": "The language for writing relations with unknown values and undoing them until the answer stands alone.",
   "mechanism": [
    "An equation is a balance: both sides are worth the same, and any operation applied to one side must be applied to the other to keep the balance. To solve 3x + 7 = 25, we subtract 7 from both sides to get 3x = 18, then divide both sides by 3 to reach x = 6. Checking means substituting back: 3 times 6 plus 7 is 25, so the answer closes the account.",
    "Functions describe how an input becomes an output, and some operations have inverses that undo the path: the square root undoes squaring, and the logarithm undoes exponentiation. Since 2 raised to 10 is 1024, the logarithm of 1024 in base 2 is 10, which answers how many doublings it takes to reach 1024. That question, how many times it doubled, is what measures exponential growth and the cost of algorithms that cut the problem in half."
   ],
   "mistake": "Someone who does not command algebra adds percentages as if they were fixed amounts: a 50% discount followed by a 50% increase does not return to the original price, because 100 becomes 50 and then 75. Another classic error is moving a term across the equals sign with the wrong operation, or dividing before subtracting, arriving at a plausible but wrong number. In code this appears as swapped operation order in integer division, where (a / b) * c can zero out a result that (a * c) / b would compute correctly.",
   "problem": [
    "In practice we almost never know the value we want: we know the fee charged, the final total, and the rule connecting them, but not the starting amount. Without a systematic way to invert the relation, every problem becomes trial and error, guessing numbers until one happens to work. With large values or rules that have several steps, guessing stops being viable and becomes a source of error.",
    "We also need to describe rules that hold for any input, not just one case. A fee function that works for a transfer of 10 tokens must work the same for 10,000 tokens, with the same predictable behavior. Algebra gives values names, writes the rule once, and lets us ask what happens at any point of it."
   ],
   "steps": [
    [
     "EQUATION",
     "Write the relation",
     "We translate the problem into symbols before computing any number. The rule says three times a value plus 7 equals 25.",
     "3x + 7 = 25\nx still unknown"
    ],
    [
     "UNDO ADDITION",
     "Subtract from both sides",
     "The last operation applied to x was adding 7, so we start by undoing it. Subtracting 7 from both sides keeps the balance level.",
     "3x + 7 − 7 = 25 − 7\n3x = 18"
    ],
    [
     "UNDO PRODUCT",
     "Divide both sides",
     "Now x is multiplied by 3, and the inverse of multiplication is division. Dividing both sides by 3 leaves x alone.",
     "3x / 3 = 18 / 3\nx = 6"
    ],
    [
     "CHECK",
     "Substitute back",
     "We plug the found value into the original equation to prove it satisfies the relation. If both sides match, the solution is right.",
     "3 × 6 + 7 = 25\n25 = 25"
    ],
    [
     "GENERALIZATION",
     "Rewrite as a function",
     "The same rule becomes a reusable function for any input, and its inverse answers the reverse question. With f(x) = 3x + 7, knowing the output lets us recover the input.",
     "f(6) = 25\ninverse: (25 − 7) / 3 = 6"
    ]
   ],
   "title": "Algebra",
   "work": "In development work, algebra shows up when inverting formulas: given the desired output of a token swap after fees, compute how much must go in; given a monthly cost cap for an agent, compute how many calls fit the budget. Unit conversions, such as turning an amount with 9 decimal places into the integer unit an on-chain program expects, are multiplications and divisions that must be exact. Pagination limits, batch sizes, and discount rules are also equations disguised as configuration."
  },
  "paper": "#fdf0e7",
  "pt": {
   "boxes": [
    [
     "incógnita x",
     "o valor que falta"
    ],
    [
     "equação",
     "dois lados em equilíbrio"
    ],
    [
     "operação inversa",
     "desfaz uma etapa"
    ],
    [
     "isolar x",
     "resposta sozinha de um lado"
    ],
    [
     "conferência",
     "substituir e fechar a conta"
    ]
   ],
   "description": "A linguagem para escrever relações com valores desconhecidos e desfazê-las até isolar a resposta.",
   "mechanism": [
    "Uma equação é uma balança: os dois lados valem o mesmo, e qualquer operação feita de um lado precisa ser feita do outro para manter o equilíbrio. Para resolver 3x + 7 = 25, subtraímos 7 dos dois lados e obtemos 3x = 18, depois dividimos os dois lados por 3 e chegamos a x = 6. Conferir é substituir de volta: 3 vezes 6 mais 7 é 25, então a resposta fecha a conta.",
    "Funções descrevem como uma entrada vira saída, e algumas operações têm inversas que desfazem o caminho: a raiz quadrada desfaz o quadrado, e o logaritmo desfaz a exponencial. Como 2 elevado a 10 é 1024, o logaritmo de 1024 na base 2 é 10, o que responde quantas dobras são necessárias para chegar a 1024. É essa pergunta, quantas vezes dobrou, que mede crescimento exponencial e o custo de algoritmos que cortam o problema pela metade."
   ],
   "mistake": "Quem não domina álgebra soma percentuais como se fossem valores fixos: um desconto de 50% seguido de um aumento de 50% não volta ao preço original, porque 100 vira 50 e depois 75. Outro erro clássico é mover um termo de lado trocando a operação errada, ou dividir antes de subtrair, chegando a um número plausível mas errado. Em código, isso aparece como ordem de operações trocada em divisão inteira, onde (a / b) * c pode zerar um resultado que (a * c) / b calcularia certo.",
   "problem": [
    "Na prática, quase nunca conhecemos o valor que queremos: sabemos a taxa cobrada, o total final e a regra que liga os dois, mas não o valor inicial. Sem uma forma sistemática de inverter a relação, cada problema vira tentativa e erro, chutando números até um deles funcionar. Com valores grandes ou regras com várias etapas, o chute deixa de ser viável e passa a ser uma fonte de erro.",
    "Também precisamos descrever regras que valem para qualquer entrada, e não só para um caso. Uma função de taxa que serve para uma transferência de 10 tokens precisa servir igual para 10.000 tokens, com o mesmo comportamento previsível. A álgebra dá nomes aos valores, escreve a regra uma vez e permite perguntar o que acontece em qualquer ponto dela."
   ],
   "steps": [
    [
     "EQUAÇÃO",
     "Escreva a relação",
     "Traduzimos o problema para símbolos antes de calcular qualquer número. A regra diz que o triplo de um valor mais 7 resulta em 25.",
     "3x + 7 = 25\nx ainda desconhecido"
    ],
    [
     "DESFAZER SOMA",
     "Subtraia dos dois lados",
     "A última operação aplicada sobre x foi somar 7, então começamos desfazendo ela. Subtrair 7 dos dois lados mantém a balança equilibrada.",
     "3x + 7 − 7 = 25 − 7\n3x = 18"
    ],
    [
     "DESFAZER PRODUTO",
     "Divida dos dois lados",
     "Agora x está multiplicado por 3, e a operação inversa da multiplicação é a divisão. Dividir os dois lados por 3 deixa x sozinho.",
     "3x / 3 = 18 / 3\nx = 6"
    ],
    [
     "CONFERÊNCIA",
     "Substitua de volta",
     "Colocamos o valor encontrado na equação original para provar que ele satisfaz a relação. Se os dois lados batem, a solução está certa.",
     "3 × 6 + 7 = 25\n25 = 25"
    ],
    [
     "GENERALIZAÇÃO",
     "Reescreva como função",
     "A mesma regra vira uma função reutilizável para qualquer entrada, e a inversa responde a pergunta contrária. Com f(x) = 3x + 7, saber a saída permite recuperar a entrada.",
     "f(6) = 25\ninversa: (25 − 7) / 3 = 6"
    ]
   ],
   "title": "Álgebra",
   "work": "No trabalho de desenvolvimento, álgebra aparece ao inverter fórmulas: dada a saída desejada de uma troca de tokens já descontada a taxa, calcular quanto precisa entrar; dado um limite de custo mensal de um agente, calcular quantas chamadas cabem no orçamento. Conversões de unidades, como transformar um valor com 9 casas decimais na unidade inteira que um programa on-chain espera, são multiplicações e divisões que precisam ser exatas. Limites de paginação, tamanhos de lote e regras de desconto também são equações disfarçadas de configuração."
  },
  "slug": "algebra"
 },
 {
  "accent": "#1e40af",
  "en": {
   "boxes": [
    [
     "vector",
     "list of numbers with direction"
    ],
    [
     "dot product",
     "measures alignment between vectors"
    ],
    [
     "matrix",
     "machine that transforms vectors"
    ],
    [
     "eigenvector",
     "direction that only stretches, never rotates"
    ],
    [
     "cosine",
     "normalized similarity from 0 to 1"
    ]
   ],
   "description": "The study of vectors and matrices: how to represent many numbers at once and transform them in a controlled way.",
   "mechanism": [
    "A vector is an ordered list of numbers that can be read as a point or an arrow in a space with many dimensions. The dot product of two vectors multiplies corresponding pairs and adds everything up: [2, 1] with [3, 4] gives 2×3 + 1×4 = 10. That number measures how much the two vectors point in the same direction, and divided by their lengths it becomes the cosine of the angle between them, a similarity measure between 0 and 1 for vectors of positive features.",
    "A matrix is a grid of numbers that works as a machine for transforming vectors: it can stretch, rotate, project, and mix coordinates. The diagonal matrix with 2 and 0.5 on its diagonal doubles the first coordinate of any vector and halves the second, so [3, 4] becomes [6, 2]. An eigenvector is a special direction the matrix does not rotate, only stretches by a factor called the eigenvalue, and those directions reveal the main axes of variation in the data."
   ],
   "mistake": "Someone who does not know linear algebra compares embeddings by raw distance without normalizing length, and a long document wins the search just for having a bigger vector, not for being more relevant. Another error is trying to invert a singular matrix, which represents a system with no unique solution, and getting huge numbers or noise instead of a clear warning. It is also common to treat strongly correlated features as independent evidence, counting the same information twice in the model.",
   "problem": [
    "Real data is rarely a single number: a user has age, average spending, and purchase frequency; a document has thousands of features at the same time. Treating each number in isolation loses the relations between them, such as spending and frequency rising together. We need a way to operate on the whole set at once, without writing a separate formula for every combination.",
    "We also face systems where several unknowns mix together: the prices of three products appear combined across three different receipts, and no single receipt reveals any price. Solving that by hand, substituting variable by variable, works for three unknowns and collapses for three hundred. Linear algebra organizes this chaos into structures a computer solves quickly and predictably."
   ],
   "steps": [
    [
     "VECTORIZATION",
     "Turn the question into a vector",
     "An embedding model converts the question text into a list of numbers that captures its meaning. Stored documents already went through the same process.",
     "question → vector q\n1,536 typical dimensions"
    ],
    [
     "NORMALIZATION",
     "Scale the length to 1",
     "We divide each vector by its length so only direction matters in the comparison. Without this, bigger vectors win by scale, not by content.",
     "length of q: 4.2\nnormalized q: length 1"
    ],
    [
     "DOT PRODUCT",
     "Measure alignment with each document",
     "The dot product of normalized vectors is the cosine of the angle between them. Values near 1 indicate meanings pointing almost the same way.",
     "doc A: cosine 0.92\ndoc B: cosine 0.31"
    ],
    [
     "RANKING",
     "Keep the highest scores",
     "We sort millions of scores and keep only the top entries for the next stage. The cut is usually small, such as the 5 most relevant passages.",
     "top 5 of 2,000,000\nminimum cutoff: 0.78"
    ],
    [
     "USE",
     "Hand the context to the model",
     "The winning passages enter the agent's prompt as evidence for answering. Answer quality now depends on the geometry of this search.",
     "5 passages attached\nanswer cites the sources"
    ]
   ],
   "title": "Linear Algebra",
   "work": "In AI agents, texts become vectors of hundreds of dimensions called embeddings, and finding the most relevant passage for a question means computing the dot product of the question against millions of stored vectors and keeping the largest scores. Recommendation systems, image search, and duplicate detection use the same similarity geometry. On the backend, regressions that fit a model to historical data, graphics transformations, and correlation analysis across portfolio assets are matrix operations executed in numerical libraries."
  },
  "paper": "#eaf0fe",
  "pt": {
   "boxes": [
    [
     "vetor",
     "lista de números com direção"
    ],
    [
     "produto escalar",
     "mede alinhamento entre vetores"
    ],
    [
     "matriz",
     "máquina que transforma vetores"
    ],
    [
     "autovetor",
     "direção que só estica, não gira"
    ],
    [
     "cosseno",
     "semelhança normalizada de 0 a 1"
    ]
   ],
   "description": "O estudo de vetores e matrizes: como representar muitos números de uma vez e transformá-los de forma controlada.",
   "mechanism": [
    "Um vetor é uma lista ordenada de números que pode ser lida como um ponto ou uma seta em um espaço com muitas dimensões. O produto escalar de dois vetores multiplica os pares correspondentes e soma tudo: [2, 1] com [3, 4] dá 2×3 + 1×4 = 10. Esse número mede o quanto os dois vetores apontam para a mesma direção, e dividido pelos comprimentos deles vira o cosseno do ângulo entre eles, uma medida de semelhança entre 0 e 1 para vetores de características positivas.",
    "Uma matriz é uma grade de números que funciona como uma máquina de transformar vetores: ela pode esticar, girar, projetar e misturar coordenadas. A matriz diagonal com 2 e 0,5 na diagonal dobra a primeira coordenada de qualquer vetor e corta a segunda pela metade, então [3, 4] vira [6, 2]. Um autovetor é uma direção especial que a matriz não gira, apenas estica por um fator chamado autovalor, e essas direções revelam os eixos principais de variação dos dados."
   ],
   "mistake": "Quem não conhece álgebra linear compara embeddings pela distância bruta sem normalizar o comprimento, e um documento longo vence a busca só por ter vetor maior, não por ser mais relevante. Outro erro é tentar inverter uma matriz singular, que representa um sistema sem solução única, e receber números gigantes ou ruído em vez de um aviso claro. Também é comum tratar características fortemente correlacionadas como se fossem evidências independentes, contando a mesma informação duas vezes no modelo.",
   "problem": [
    "Dados reais raramente são um número só: um usuário tem idade, gasto médio e frequência de compra; um documento tem milhares de características ao mesmo tempo. Tratar cada número isoladamente perde as relações entre eles, como o fato de gasto e frequência subirem juntos. Precisamos de uma forma de operar sobre o conjunto inteiro de uma vez, sem escrever uma fórmula separada para cada combinação.",
    "Também enfrentamos sistemas em que várias incógnitas se misturam: o preço de três produtos aparece combinado em três recibos diferentes, e nenhum recibo sozinho revela preço algum. Resolver isso na mão, substituindo variável por variável, funciona para três incógnitas e desmorona para trezentas. A álgebra linear organiza esse caos em estruturas que um computador resolve de forma rápida e previsível."
   ],
   "steps": [
    [
     "VETORIZAÇÃO",
     "Transforme a pergunta em vetor",
     "Um modelo de embeddings converte o texto da pergunta em uma lista de números que captura seu significado. Documentos guardados já passaram pelo mesmo processo.",
     "pergunta → vetor q\n1.536 dimensões típicas"
    ],
    [
     "NORMALIZAÇÃO",
     "Ajuste o comprimento para 1",
     "Dividimos cada vetor pelo seu comprimento para que só a direção importe na comparação. Sem isso, vetores maiores vencem pela escala, não pelo conteúdo.",
     "comprimento de q: 4,2\nq normalizado: comprimento 1"
    ],
    [
     "PRODUTO ESCALAR",
     "Meça o alinhamento com cada documento",
     "O produto escalar entre vetores normalizados é o cosseno do ângulo entre eles. Valores perto de 1 indicam significados quase na mesma direção.",
     "doc A: cosseno 0,92\ndoc B: cosseno 0,31"
    ],
    [
     "ORDENAÇÃO",
     "Fique com os maiores escores",
     "Ordenamos milhões de escores e mantemos apenas os primeiros colocados para a próxima etapa. O corte costuma ser pequeno, como os 5 trechos mais relevantes.",
     "top 5 de 2.000.000\ncorte mínimo: 0,78"
    ],
    [
     "USO",
     "Entregue o contexto ao modelo",
     "Os trechos vencedores entram no prompt do agente como evidência para responder. A qualidade da resposta passa a depender da geometria dessa busca.",
     "5 trechos anexados\nresposta cita as fontes"
    ]
   ],
   "title": "Álgebra Linear",
   "work": "Em agentes de IA, textos viram vetores de centenas de dimensões chamados embeddings, e buscar o trecho mais relevante para uma pergunta é calcular o produto escalar da pergunta com milhões de vetores guardados e ficar com os maiores. Sistemas de recomendação, busca por imagem e detecção de duplicatas usam a mesma geometria de semelhança. No backend, regressões que ajustam um modelo a dados históricos, transformações gráficas e a análise de correlação entre ativos de uma carteira são operações de matriz executadas em bibliotecas numéricas."
  },
  "slug": "algebra-linear"
 },
 {
  "accent": "#6d28d9",
  "en": {
   "boxes": [
    [
     "sample",
     "the part we measure"
    ],
    [
     "mean and median",
     "center, with and without extremes"
    ],
    [
     "standard deviation",
     "typical spread of the data"
    ],
    [
     "p-value",
     "chance it is only noise"
    ],
    [
     "margin of error",
     "uncertainty when concluding about the whole"
    ]
   ],
   "description": "The method for drawing honest conclusions from noisy data, while also measuring the size of the uncertainty.",
   "mechanism": [
    "The sample is the set we measure, and the population is the whole we want to conclude about; mean, median, and standard deviation summarize the sample from different angles. With latencies of 90, 100, 110, and 300 milliseconds, the mean is 150, but the median, the middle value, is 105, because a single extreme value pulls the mean upward. The standard deviation, about 87 milliseconds in this example, measures the typical spread around the mean and warns that behavior is unstable.",
    "To compare two groups, we ask how likely it is to see a difference as large as the one observed if there were actually no difference at all; that probability is the p-value. If one page converts 12 of 200 visits and another converts 18 of 200, the gap from 6% to 9% looks large, but with samples that size it arises by chance quite often. Larger samples narrow the uncertainty: quadrupling the sample size cuts the margin of error roughly in half."
   ],
   "mistake": "Someone who does not know statistics looks only at the average and declares the service fast while 1% of users wait 10 seconds, because the average dilutes the long tail of the worst cases. Another error is stopping a test as soon as the result looks pleasing, which inflates the chance of approving a useless change, or comparing tiny groups as if the difference were proof. It is also common to confuse correlation with cause: ice cream sales and drownings rise together in summer, but one does not cause the other; the heat causes both.",
   "problem": [
    "Real measurements come with noise: a service's latency varies on every call, and a page's conversion rate swings from one day to the next with nothing having changed. If we react to every swing as if it were a fact, we chase ghosts, reverting good changes and celebrating improvements that do not exist. We need to separate the signal, which is the real change, from the noise, which is the variation expected even with no change at all.",
    "We also never observe the whole: we test an agent on 200 cases and want to conclude about the millions of future cases, or we measure 1,000 users and want to speak about all of them. That step from part to whole always carries uncertainty, and pretending it does not exist produces overconfident decisions. Statistics quantifies that uncertainty instead of hiding it."
   ],
   "steps": [
    [
     "COLLECTION",
     "Measure a defined sample",
     "We define in advance what to measure and in how many cases, so we cannot later pick only the pretty results. Here it is 200 visits on each page version.",
     "version A: 200 visits\nversion B: 200 visits"
    ],
    [
     "SUMMARY",
     "Compute the observed rates",
     "We summarize each group as a rate, but still conclude nothing about which is better. Version B converted more in this specific sample.",
     "A: 12/200 = 6%\nB: 18/200 = 9%"
    ],
    [
     "UNCERTAINTY",
     "Measure the expected spread",
     "We calculate how much the rates would swing by pure chance if the versions were identical. With 200 visits, swings of a few percentage points are normal.",
     "approximate margin: ±4 points\nobserved difference: 3 points"
    ],
    [
     "TEST",
     "Ask whether noise explains it",
     "The p-value estimates the probability of seeing a difference like this with no real difference at all. A high value says noise is a plausible explanation.",
     "p-value ≈ 0.26\nabove the usual 0.05 cutoff"
    ],
    [
     "DECISION",
     "Collect more data or accept the doubt",
     "Without enough evidence, the honest decision is to enlarge the sample before swapping the live version. Quadrupling to 800 visits per group would cut the margin in half.",
     "next step: 800 per group\nmargin falls to ±2 points"
    ]
   ],
   "title": "Statistics",
   "work": "With AI agents, statistics decides whether a new prompt version truly improved or just got lucky on the test cases, and how many cases are needed for the comparison to mean anything. On the backend, monitoring alerts based on percentiles, such as p99 latency, keep the average from hiding the users who suffer the worst times. In financial and on-chain systems, detecting anomalous behavior, estimating transaction failure rates, and sizing risk limits depend on well-measured distributions, not a single number."
  },
  "paper": "#f2ecfe",
  "pt": {
   "boxes": [
    [
     "amostra",
     "a parte que medimos"
    ],
    [
     "média e mediana",
     "centro, com e sem extremos"
    ],
    [
     "desvio-padrão",
     "espalhamento típico dos dados"
    ],
    [
     "valor-p",
     "chance de ser só ruído"
    ],
    [
     "margem de erro",
     "incerteza ao concluir sobre o todo"
    ]
   ],
   "description": "O método para tirar conclusões honestas de dados ruidosos, medindo também o tamanho da incerteza.",
   "mechanism": [
    "A amostra é o conjunto que medimos, e a população é o todo sobre o qual queremos concluir; média, mediana e desvio-padrão resumem a amostra de ângulos diferentes. Com latências de 90, 100, 110 e 300 milissegundos, a média é 150, mas a mediana, o valor do meio, é 105, porque um único valor extremo puxa a média para cima. O desvio-padrão, cerca de 87 milissegundos nesse exemplo, mede o espalhamento típico em torno da média e avisa que o comportamento é instável.",
    "Para comparar dois grupos, perguntamos qual é a probabilidade de ver uma diferença tão grande quanto a observada se, na verdade, não houvesse diferença nenhuma; essa probabilidade é o valor-p. Se uma página converte 12 de 200 visitas e outra converte 18 de 200, a diferença de 6% para 9% parece grande, mas com amostras desse tamanho ela surge por acaso com frequência. Amostras maiores estreitam a incerteza: quadruplicar o tamanho da amostra corta a margem de erro aproximadamente pela metade."
   ],
   "mistake": "Quem não conhece estatística olha só a média e declara o serviço rápido enquanto 1% dos usuários espera 10 segundos, porque a média dilui a cauda longa dos piores casos. Outro erro é parar um teste assim que o resultado agrada, o que infla a chance de aprovar uma mudança inútil, ou comparar grupos de tamanhos minúsculos como se a diferença fosse prova. Também é comum confundir correlação com causa: vendas de sorvete e afogamentos sobem juntos no verão, mas um não causa o outro; o calor causa os dois.",
   "problem": [
    "Medições reais vêm com ruído: a latência de um serviço varia a cada chamada, e a taxa de conversão de uma página oscila de um dia para o outro sem nada ter mudado. Se reagirmos a cada oscilação como se fosse um fato, vamos perseguir fantasmas, revertendo mudanças boas e comemorando melhorias que não existem. Precisamos separar o sinal, que é a mudança real, do ruído, que é a variação esperada mesmo sem mudança alguma.",
    "Também nunca observamos o todo: testamos um agente em 200 casos e queremos concluir sobre os milhões de casos futuros, ou medimos 1.000 usuários e queremos falar de todos. Essa passagem da parte para o todo sempre carrega incerteza, e fingir que ela não existe produz decisões confiantes demais. A estatística quantifica essa incerteza em vez de escondê-la."
   ],
   "steps": [
    [
     "COLETA",
     "Meça uma amostra definida",
     "Definimos antes o que medir e em quantos casos, para não escolher depois só os resultados bonitos. Aqui são 200 visitas em cada versão da página.",
     "versão A: 200 visitas\nversão B: 200 visitas"
    ],
    [
     "RESUMO",
     "Calcule as taxas observadas",
     "Resumimos cada grupo em uma taxa, mas ainda sem concluir nada sobre qual é melhor. A versão B converteu mais nesta amostra específica.",
     "A: 12/200 = 6%\nB: 18/200 = 9%"
    ],
    [
     "INCERTEZA",
     "Meça o espalhamento esperado",
     "Calculamos quanto as taxas oscilariam por puro acaso se as versões fossem idênticas. Com 200 visitas, oscilações de alguns pontos percentuais são normais.",
     "margem aproximada: ±4 pontos\ndiferença observada: 3 pontos"
    ],
    [
     "TESTE",
     "Pergunte se o ruído explica",
     "O valor-p estima a probabilidade de ver uma diferença assim sem nenhuma diferença real. Um valor alto diz que o ruído é uma explicação plausível.",
     "valor-p ≈ 0,26\nacima do corte usual de 0,05"
    ],
    [
     "DECISÃO",
     "Colete mais dados ou aceite a dúvida",
     "Sem evidência suficiente, a decisão honesta é ampliar a amostra antes de trocar a versão no ar. Quadruplicar para 800 visitas por grupo cortaria a margem pela metade.",
     "próximo passo: 800 por grupo\nmargem cai para ±2 pontos"
    ]
   ],
   "title": "Estatística",
   "work": "Em agentes de IA, estatística decide se uma nova versão do prompt realmente melhorou ou só teve sorte nos casos de teste, e quantos casos são necessários para a comparação valer alguma coisa. No backend, alertas de monitoramento baseados em percentis, como o p99 de latência, evitam que a média esconda os usuários que sofrem os piores tempos. Em sistemas financeiros e on-chain, detectar comportamento anômalo, estimar taxas de falha de transações e dimensionar limites de risco dependem de distribuições bem medidas, não de um número único."
  },
  "slug": "estatistica"
 },
 {
  "accent": "#be123c",
  "en": {
   "boxes": [
    [
     "vertex",
     "one point in the network"
    ],
    [
     "edge",
     "connection, with direction and weight"
    ],
    [
     "path",
     "sequence of linked edges"
    ],
    [
     "cycle",
     "path that returns to the start"
    ],
    [
     "DAG",
     "directed graph with no cycles"
    ]
   ],
   "description": "The study of networks of points joined by connections, and of the paths, cycles, and structures that emerge from them.",
   "mechanism": [
    "A graph is a set of vertices, the points, joined by edges, the connections, which can carry direction and weight, such as cost or distance. Consider routes A–B with weight 2, B–D with weight 3, A–C with weight 1, and C–D with weight 10; the path A–C–D adds up to 11, while A–B–D adds up to only 5. Dijkstra's algorithm finds this minimum by always exploring the unvisited vertex with the smallest known distance and updating its neighbors whenever it discovers a shorter route to them.",
    "Other questions have their own algorithms: breadth-first search finds the fewest hops, depth-first search explores one branch to the end before backtracking, and connected components reveal groups isolated from the network. A directed graph with no cycles, called a DAG, admits a topological ordering, a queue where each task appears after all of its dependencies. If a cycle exists, that queue is impossible, because each task in the cycle waits on another task in the same cycle."
   ],
   "mistake": "Someone who does not know graphs treats the network as a tree and writes a recursion that loops forever at the first cycle, because it never marks vertices already visited. Another error is always picking the cheapest edge from the current point, the greedy strategy, and ending with the most expensive total path, like taking A–C for costing 1 and then paying 10 to reach D. Ignoring edge direction also produces false conclusions: if A transfers to B, it does not mean B transfers to A.",
   "problem": [
    "Many problems are not about isolated items but about how they connect: which services depend on which, which accounts transfer to which, which tasks must finish before others can start. A plain list does not store those links, and a tree, where each item has a single parent, breaks as soon as something has two parents or forms a cycle. Without a model for the connections, basic questions like what breaks if this service goes down have no reliable answer.",
    "We also need to find good routes inside these networks, and intuition fails fast: the path with the fewest hops can be the slowest, and the cheapest link now can lead into an expensive dead end later. With thousands of points and connections, testing every possible path is infeasible, because the number of combinations explodes. Graph theory provides algorithms that find the best path without enumerating all of them."
   ],
   "steps": [
    [
     "MODEL",
     "Draw vertices and weighted edges",
     "We represent each point as a vertex and each link as an edge with its cost. The problem becomes finding the path with the smallest sum from A to D.",
     "A–B: 2, B–D: 3\nA–C: 1, C–D: 10"
    ],
    [
     "INITIALIZATION",
     "Start with zero distance at the source",
     "The source A has distance 0 and every other vertex starts with unknown distance, treated as infinite. A priority queue keeps track of whom to explore first.",
     "dist(A) = 0\ndist(B) = dist(C) = dist(D) = ∞"
    ],
    [
     "RELAXATION",
     "Update A's neighbors",
     "From A, we discover B at cost 2 and C at cost 1, and record these provisional distances. Relaxing an edge is exactly this update when we find a smaller cost.",
     "dist(B) = 2\ndist(C) = 1"
    ],
    [
     "EXPLORATION",
     "Always visit the smallest known cost",
     "C is the cheapest unvisited vertex, but leaving it for D would cost 1 + 10 = 11, worse than the alternative through B. Next B offers D for 2 + 3 = 5, and that distance wins.",
     "via C: dist(D) = 11\nvia B: dist(D) = 5"
    ],
    [
     "RECONSTRUCTION",
     "Assemble the winning path",
     "We follow the records of who came before each vertex, from D back to A. The optimal path is A–B–D, with total cost 5, not the path that starts with the cheapest edge.",
     "path: A → B → D\ntotal cost = 5"
    ]
   ],
   "title": "Graph Theory",
   "work": "Graphs appear in package and build-task dependency graphs, where execution order is a topological ordering and a cycle means nothing can start. Agent tool workflows are state graphs, with decision nodes and conditional edges, and detecting a cycle with no exit prevents an agent stuck in a loop burning calls. In on-chain systems, accounts and transfers form a graph where fund-washing patterns, central accounts, and liquidity paths are questions about network structure, and on the backend the same holds for routing, social networks, and recommendation by shared neighbors."
  },
  "paper": "#fdeef1",
  "pt": {
   "boxes": [
    [
     "vértice",
     "um ponto da rede"
    ],
    [
     "aresta",
     "conexão, com direção e peso"
    ],
    [
     "caminho",
     "sequência de arestas ligadas"
    ],
    [
     "ciclo",
     "caminho que volta ao início"
    ],
    [
     "DAG",
     "grafo dirigido sem ciclos"
    ]
   ],
   "description": "O estudo de redes de pontos ligados por conexões, e dos caminhos, ciclos e estruturas que emergem delas.",
   "mechanism": [
    "Um grafo é um conjunto de vértices, os pontos, ligados por arestas, as conexões, que podem ter direção e peso, como custo ou distância. Considere as rotas A–B com peso 2, B–D com peso 3, A–C com peso 1 e C–D com peso 10; o caminho A–C–D soma 11, enquanto A–B–D soma apenas 5. O algoritmo de Dijkstra encontra esse mínimo explorando sempre o vértice não visitado de menor distância conhecida e atualizando os vizinhos quando descobre uma rota mais curta até eles.",
    "Outras perguntas têm algoritmos próprios: busca em largura encontra o menor número de saltos, busca em profundidade explora um ramo até o fim antes de voltar, e componentes conexos revelam grupos isolados da rede. Um grafo dirigido sem ciclos, chamado DAG, admite uma ordenação topológica, uma fila em que cada tarefa aparece depois de todas as suas dependências. Se existe um ciclo, essa fila é impossível, porque cada tarefa do ciclo espera outra do próprio ciclo."
   ],
   "mistake": "Quem não conhece grafos trata a rede como uma árvore e escreve uma recursão que entra em loop infinito no primeiro ciclo, porque nunca marca os vértices já visitados. Outro erro é escolher sempre a aresta mais barata a partir do ponto atual, a estratégia gulosa, e terminar no caminho total mais caro, como pegar A–C por custar 1 e depois pagar 10 até D. Ignorar a direção das arestas também gera conclusões falsas: se A transfere para B, não significa que B transfere para A.",
   "problem": [
    "Muitos problemas não são sobre itens isolados, e sim sobre como eles se ligam: quais serviços dependem de quais, quais contas transferem para quais, quais tarefas precisam terminar antes de outras começarem. Uma lista simples não guarda essas ligações, e uma árvore, onde cada item tem um único pai, quebra assim que algo tem dois pais ou forma um ciclo. Sem um modelo para as conexões, perguntas básicas como o que quebra se este serviço cair ficam sem resposta confiável.",
    "Também precisamos encontrar rotas boas dentro dessas redes, e a intuição falha rápido: o caminho com menos saltos pode ser o mais lento, e a ligação mais barata agora pode levar a um beco caro depois. Com milhares de pontos e conexões, testar todos os caminhos possíveis é inviável, porque o número de combinações explode. A teoria dos grafos fornece algoritmos que encontram o melhor caminho sem enumerar todos."
   ],
   "steps": [
    [
     "MODELO",
     "Desenhe vértices e arestas com peso",
     "Representamos cada ponto como vértice e cada ligação como aresta com seu custo. O problema vira encontrar o caminho de menor soma de A até D.",
     "A–B: 2, B–D: 3\nA–C: 1, C–D: 10"
    ],
    [
     "INICIALIZAÇÃO",
     "Comece com distância zero na origem",
     "A origem A tem distância 0 e todos os outros vértices começam com distância desconhecida, tratada como infinita. Uma fila de prioridade guarda quem explorar primeiro.",
     "dist(A) = 0\ndist(B) = dist(C) = dist(D) = ∞"
    ],
    [
     "RELAXAMENTO",
     "Atualize os vizinhos de A",
     "A partir de A, descobrimos B a custo 2 e C a custo 1, e registramos essas distâncias provisórias. Relaxar uma aresta é exatamente essa atualização quando achamos um custo menor.",
     "dist(B) = 2\ndist(C) = 1"
    ],
    [
     "EXPLORAÇÃO",
     "Visite sempre o menor custo conhecido",
     "C é o vértice mais barato não visitado, mas sair dele para D custaria 1 + 10 = 11, pior que a alternativa por B. Em seguida B oferece D por 2 + 3 = 5, e essa distância vence.",
     "via C: dist(D) = 11\nvia B: dist(D) = 5"
    ],
    [
     "RECONSTRUÇÃO",
     "Monte o caminho vencedor",
     "Seguimos os registros de quem veio antes de cada vértice, de D de volta até A. O caminho ótimo é A–B–D, com custo total 5, e não o caminho que começa pela aresta mais barata.",
     "caminho: A → B → D\ncusto total = 5"
    ]
   ],
   "title": "Teoria dos Grafos",
   "work": "Grafos aparecem em grafos de dependências de pacotes e de tarefas de build, onde a ordem de execução é uma ordenação topológica e um ciclo significa que nada pode começar. Fluxos de agentes com ferramentas são grafos de estados, com nós de decisão e arestas condicionais, e detectar um ciclo sem saída evita um agente preso em loop gastando chamadas. Em sistemas on-chain, contas e transferências formam um grafo onde padrões de lavagem de fundos, contas centrais e caminhos de liquidez são perguntas sobre estrutura de rede, e no backend o mesmo vale para roteamento, redes sociais e recomendação por vizinhos em comum."
  },
  "slug": "teoria-dos-grafos"
 },
 {
  "accent": "#065f46",
  "en": {
   "boxes": [
    [
     "Random variable",
     "an uncertain outcome turned into a number"
    ],
    [
     "Expectation",
     "average weighted by probabilities"
    ],
    [
     "Variance",
     "how far outcomes spread out"
    ],
    [
     "Markov process",
     "the future depends only on the current state"
    ],
    [
     "Monte Carlo",
     "estimating by simulating many times"
    ]
   ],
   "description": "The study of systems that evolve with randomness, where the right answer is a distribution of possible outcomes, not a single number.",
   "mechanism": [
    "A random variable is a rule that turns an uncertain outcome into a number: for example, X equals 1 if a request fails and 0 if it succeeds. If failure happens with probability 0.1, the expectation E[X] is the weighted average 1×0.1 + 0×0.9 = 0.1, meaning that in 1,000 requests we expect close to 100 failures. The variance measures the spread around that average: here it is 0.09, and the standard deviation, its square root, is 0.3, which warns that real counts of 80 or 120 failures are not an anomaly.",
    "A stochastic process is a sequence of such variables over time, and a Markov process is the case where the next state depends only on the current state, not on the whole history. If a service is 'healthy' and has a 2% chance per minute of dropping to 'degraded', and from 'degraded' it has a 30% chance per minute of recovering, we can compute the fraction of time spent in each state without simulating minute by minute. When the analytic calculation gets hard, Monte Carlo takes over: simulate the process 100,000 times with drawn numbers and count outcome frequencies, trading a closed formula for an estimate with known error."
   ],
   "mistake": "Someone who does not know this sizes everything by the average: they set a 150 ms timeout because the average is 100 ms, then discover that 20% of legitimate requests get cancelled. Another classic error is treating correlated events as independent, multiplying probabilities that cannot be multiplied, and concluding a system is a thousand times more reliable than it really is.",
   "problem": [
    "A server that answers in 100 milliseconds on average may answer in 40 ms for half the requests and in 900 ms for 1% of them. If the system only stores the average, it does not know how many users wait almost a second, nor how many requests will blow a 500 ms timeout. The problem is not a lack of precision: the phenomenon has real variation, and collapsing that variation into one number erases exactly the part that breaks the system.",
    "The same holds for a queue, a network that drops packets, or a price that moves. Each run produces a different result, so asking 'what is the value?' has no useful answer. The question that works is: which values can come out, with what probability does each one come out, and what happens when we repeat the process many times?"
   ],
   "steps": [
    [
     "OBSERVE",
     "Measure the distribution, not the average",
     "Collect real response times and count how many fall in each band instead of storing one average number.",
     "1,000 requests measured\nmean 100 ms, p99 900 ms"
    ],
    [
     "MODEL",
     "Name the variable and its probabilities",
     "Define X as failure or success and estimate each outcome's probability from the measurements.",
     "P(failure) = 0.1\nP(success) = 0.9"
    ],
    [
     "COMPUTE",
     "Expectation and spread",
     "Multiply each value by its probability and measure the variance to learn the size of normal fluctuation.",
     "E[X] = 0.1, deviation = 0.3\nexpected: ~100 failures in 1,000"
    ],
    [
     "SIMULATE",
     "Run the process many times",
     "With Monte Carlo, repeat the scenario 100,000 times drawing outcomes and count how often the limit is exceeded.",
     "100,000 simulations\ntimeout exceeded in 1.2%"
    ],
    [
     "DECIDE",
     "Choose parameters by accepted risk",
     "Set timeout, retries and replicas by the percentile the product tolerates, not by the typical case.",
     "timeout 500 ms, 3 attempts\nestimated residual failure: 0.1%"
    ]
   ],
   "title": "Stochastic Mathematics",
   "work": "This shows up in timeouts and retries: if each attempt fails with probability 0.1 independently, three attempts cut total failure to 0.1³ = 0.001, but if failures share a common cause, such as the database being down, independence does not hold and retries only amplify load. It also shows up in estimating the cost of AI agents, whose replies vary in length, in simulating liquidation and slippage before sending a transaction, and in deciding how many replicas a service needs so its queue does not grow without bound at peak load."
  },
  "paper": "#ecfdf5",
  "pt": {
   "boxes": [
    [
     "Variável aleatória",
     "resultado incerto virando número"
    ],
    [
     "Esperança",
     "média ponderada pelas probabilidades"
    ],
    [
     "Variância",
     "o quanto os resultados se espalham"
    ],
    [
     "Processo de Markov",
     "o futuro depende só do estado atual"
    ],
    [
     "Monte Carlo",
     "estimar simulando muitas vezes"
    ]
   ],
   "description": "O estudo de sistemas que evoluem com aleatoriedade, onde a resposta certa é uma distribuição de resultados possíveis, não um número único.",
   "mechanism": [
    "Uma variável aleatória é uma regra que transforma um resultado incerto em número: por exemplo, X vale 1 se uma requisição falha e 0 se ela passa. Se a falha acontece com probabilidade 0,1, a esperança E[X] é a média ponderada 1×0,1 + 0×0,9 = 0,1, ou seja, em 1.000 requisições esperamos perto de 100 falhas. A variância mede o espalhamento em torno dessa média: aqui ela vale 0,09, e o desvio-padrão, sua raiz quadrada, é 0,3, o que avisa que contagens reais de 80 ou 120 falhas não são anomalia.",
    "Um processo estocástico é uma sequência dessas variáveis no tempo, e um processo de Markov é o caso em que o próximo estado depende só do estado atual, não de todo o histórico. Se um serviço está 'saudável' e tem 2% de chance por minuto de cair para 'degradado', e de 'degradado' tem 30% de chance por minuto de se recuperar, dá para calcular a fração do tempo em cada estado sem simular minuto a minuto. Quando a conta analítica fica difícil, usa-se Monte Carlo: simular o processo 100.000 vezes com números sorteados e contar a frequência dos desfechos, trocando uma fórmula fechada por uma estimativa com erro conhecido."
   ],
   "mistake": "Quem não conhece o assunto dimensiona tudo pela média: coloca timeout de 150 ms porque a média é 100 ms e depois descobre que 20% das requisições legítimas são canceladas. Outro erro clássico é tratar eventos correlacionados como independentes, multiplicando probabilidades que não podem ser multiplicadas, e concluir que um sistema é mil vezes mais confiável do que ele realmente é.",
   "problem": [
    "Um servidor que responde em 100 milissegundos na média pode responder em 40 ms em metade das requisições e em 900 ms em 1% delas. Se o sistema só guarda a média, ele não sabe quantos usuários esperam quase um segundo, nem quantas requisições vão estourar um timeout de 500 ms. O problema não é falta de precisão: é que o fenômeno tem variação real, e resumir essa variação num número só apaga justamente a parte que quebra o sistema.",
    "O mesmo vale para uma fila, uma rede que perde pacotes ou um preço que oscila. Cada execução produz um resultado diferente, então perguntar 'qual é o valor?' não tem resposta útil. A pergunta que funciona é: quais valores podem sair, com que probabilidade cada um sai, e o que acontece quando repetimos o processo muitas vezes?"
   ],
   "steps": [
    [
     "OBSERVAR",
     "Medir a distribuição, não a média",
     "Coletar os tempos reais de resposta e contar quantos caem em cada faixa, em vez de guardar um número médio.",
     "1.000 requisições medidas\nmédia 100 ms, p99 900 ms"
    ],
    [
     "MODELAR",
     "Nomear a variável e suas probabilidades",
     "Definir X como falha ou sucesso e estimar a probabilidade de cada desfecho a partir das medições.",
     "P(falha) = 0,1\nP(sucesso) = 0,9"
    ],
    [
     "CALCULAR",
     "Esperança e espalhamento",
     "Multiplicar cada valor pela sua probabilidade e medir a variância para saber o tamanho da oscilação normal.",
     "E[X] = 0,1, desvio = 0,3\nesperado: ~100 falhas em 1.000"
    ],
    [
     "SIMULAR",
     "Rodar o processo muitas vezes",
     "Com Monte Carlo, repetir o cenário 100.000 vezes sorteando desfechos e contar quantas vezes o limite é estourado.",
     "100.000 simulações\ntimeout estourado em 1,2%"
    ],
    [
     "DECIDIR",
     "Escolher o parâmetro pelo risco aceito",
     "Fixar timeout, retries e réplicas pelo percentil que o produto tolera, não pelo caso típico.",
     "timeout 500 ms, 3 tentativas\nfalha residual estimada: 0,1%"
    ]
   ],
   "title": "Matemática Estocástica",
   "work": "Isso aparece em timeout e retry: se cada tentativa falha com probabilidade 0,1 de forma independente, três tentativas reduzem a falha total para 0,1³ = 0,001, mas se as falhas vêm de uma causa comum, como o banco fora do ar, a independência não vale e o retry só amplifica a carga. Aparece também em estimar custo de agentes de IA, cuja resposta varia em tamanho, em simular liquidação e slippage antes de enviar uma transação, e em decidir quantas réplicas um serviço precisa para que a fila não cresça sem limite nos picos."
  },
  "slug": "matematica-estocastica"
 },
 {
  "accent": "#1e40af",
  "en": {
   "boxes": [
    [
     "State vector",
     "the list of numbers describing the system"
    ],
    [
     "Amplitude",
     "a number whose square becomes probability"
    ],
    [
     "Unitary matrix",
     "a rotation that preserves length"
    ],
    [
     "Measurement",
     "the state collapses to one outcome"
    ],
    [
     "Tensor product",
     "combining systems multiplies dimensions"
    ]
   ],
   "description": "The concepts physics, quantum computing and artificial intelligence share: state as a vector, evolution as a matrix, and measurement as probability.",
   "mechanism": [
    "A qubit in superposition is a vector of two amplitudes, for example [0.6; 0.8], where an amplitude is a number whose squared magnitude gives the probability of each measurement outcome. Measuring this qubit yields 0 with probability 0.6² = 0.36 and 1 with probability 0.8² = 0.64, and after measurement the state collapses to the outcome obtained. Note that 0.36 + 0.64 = 1: this conservation is what forces amplitudes to live on a sphere rather than anywhere in the plane.",
    "Evolving the state means multiplying it by a matrix, and in the quantum case that matrix must be unitary, that is, it preserves lengths and angles, the way a rotation preserves an arrow's size. The same multiplication appears in a neural network layer, where a weight matrix transforms an input vector into another vector, except there nothing forces the matrix to be unitary, and that very freedom is what lets the model amplify some signals and erase others. When two systems combine, the tensor product applies: two qubits yield a state of 4 amplitudes, ten qubits yield 1,024, and that exponential growth is what makes simulating large quantum systems so expensive on a classical computer."
   ],
   "mistake": "The mistake of someone who does not know this is treating analogy as identity: saying a neural network 'is quantum' because it uses vectors, or that superposition means the qubit stores readable 0 and 1 at the same time, when measurement actually delivers a single bit with probabilities given by squared amplitudes. Another error is ignoring conservation and normalizing or scaling vectors without noticing that the probabilities or distances the system relied on have changed.",
   "problem": [
    "It seems odd that the same mathematical object shows up in an electron, a quantum circuit and a neural network, but all three must answer the same question: how do we represent a state, and how does that state change? A state vector is a list of numbers that fully describes the system at an instant, whether it is a particle's position and velocity, a qubit's amplitudes, or the 768 numbers representing a word in a language model. Without this shared representation, each field would reinvent its own language for the same structure.",
    "The second shared problem is that not every change is allowed. In physics, energy is conserved; in a quantum system, probabilities must keep summing to 1; in an AI embedding, the vector is often normalized to length 1 before comparison. These constraints are not decoration: they decide which transformations are valid and which ones destroy the information the state carries."
   ],
   "steps": [
    [
     "STATE",
     "Write the system as a vector",
     "Represent the qubit by its two amplitudes, which together must sum to total probability 1.",
     "state = [0.6; 0.8]\n0.36 + 0.64 = 1"
    ],
    [
     "EVOLVE",
     "Apply a matrix to the vector",
     "A quantum gate rotates the vector without changing its length; a neural layer transforms the vector with no such obligation.",
     "unitary matrix applied\nlength stays 1"
    ],
    [
     "COMBINE",
     "Join two systems",
     "The tensor product of two qubits produces 4 amplitudes; each added qubit doubles the state size.",
     "2 qubits → 4 amplitudes\n10 qubits → 1,024 amplitudes"
    ],
    [
     "MEASURE",
     "Draw one outcome by the probabilities",
     "Measurement delivers a single value, with chance given by each amplitude squared.",
     "P(0) = 36%, P(1) = 64%\ndrawn outcome: 1"
    ],
    [
     "REPEAT",
     "Rebuild the distribution by running again",
     "Since each measurement destroys the state, the circuit runs thousands of times and frequencies reveal the probabilities.",
     "4,096 runs\n~1,475 zeros, ~2,621 ones"
    ]
   ],
   "title": "Physics",
   "work": "In real work, this shows up in understanding why embeddings are compared by the cosine of the angle between vectors, why gradient descent behaves like a ball rolling down an energy slope into a valley, and why diffusion models generate images by removing noise step by step, in a process inspired by thermodynamics. It also shows up when evaluating quantum computing claims: whoever understands amplitude, measurement and tensor product can separate what a 50-qubit circuit actually does from what marketing says it does. In agent and backend systems, the useful analogy is conservation: balance, quota and budget are quantities no transformation may create out of nothing, and modeling that explicitly prevents whole classes of bugs."
  },
  "paper": "#eff6ff",
  "pt": {
   "boxes": [
    [
     "Vetor de estado",
     "a lista de números que descreve o sistema"
    ],
    [
     "Amplitude",
     "número cujo quadrado vira probabilidade"
    ],
    [
     "Matriz unitária",
     "rotação que preserva comprimento"
    ],
    [
     "Medição",
     "o estado colapsa num resultado só"
    ],
    [
     "Produto tensorial",
     "combinar sistemas multiplica dimensões"
    ]
   ],
   "description": "Os conceitos que a física, a computação quântica e a inteligência artificial compartilham: estado como vetor, evolução como matriz e medição como probabilidade.",
   "mechanism": [
    "Um qubit em superposição é um vetor de duas amplitudes, por exemplo [0,6; 0,8], onde amplitude é um número cuja magnitude ao quadrado dá a probabilidade de cada resultado ao medir. Medir esse qubit produz 0 com probabilidade 0,6² = 0,36 e 1 com probabilidade 0,8² = 0,64, e depois da medição o estado colapsa para o resultado obtido. Repare que 0,36 + 0,64 = 1: é essa conservação que obriga as amplitudes a viverem sobre uma esfera, e não em qualquer ponto do plano.",
    "Evoluir o estado é multiplicá-lo por uma matriz, e no caso quântico essa matriz precisa ser unitária, isto é, preservar comprimentos e ângulos, como uma rotação preserva o tamanho de uma seta. A mesma multiplicação aparece numa camada de rede neural, onde uma matriz de pesos transforma um vetor de entrada em outro vetor, só que ali ninguém obriga a matriz a ser unitária, e é justamente essa liberdade que permite ao modelo amplificar uns sinais e apagar outros. Quando dois sistemas se combinam, usa-se o produto tensorial: dois qubits geram um estado de 4 amplitudes, dez qubits geram 1.024, e é esse crescimento exponencial que torna simular sistemas quânticos grandes tão caro num computador clássico."
   ],
   "mistake": "O erro de quem não conhece é tratar analogia como identidade: dizer que uma rede neural 'é quântica' porque usa vetores, ou que superposição significa que o qubit guarda 0 e 1 legíveis ao mesmo tempo, quando na verdade a medição entrega um único bit com probabilidades dadas pelas amplitudes ao quadrado. Outro erro é ignorar a conservação e normalizar ou escalar vetores sem perceber que mudou as probabilidades ou as distâncias que o sistema usava para decidir.",
   "problem": [
    "Parece estranho que o mesmo objeto matemático apareça num elétron, num circuito quântico e numa rede neural, mas os três precisam responder à mesma pergunta: como representar um estado e como esse estado muda? Um vetor de estado é uma lista de números que descreve completamente o sistema num instante, seja a posição e a velocidade de uma partícula, as amplitudes de um qubit ou os 768 números que representam uma palavra num modelo de linguagem. Sem essa representação comum, cada área reinventaria a própria linguagem para a mesma estrutura.",
    "O segundo problema compartilhado é que nem toda mudança é permitida. Na física, a energia se conserva; num sistema quântico, a soma das probabilidades tem que continuar sendo 1; num embedding de IA, frequentemente se normaliza o vetor para comprimento 1 antes de comparar. Essas restrições não são decoração: elas decidem quais transformações são válidas e quais destroem a informação que o estado carrega."
   ],
   "steps": [
    [
     "ESTADO",
     "Escrever o sistema como vetor",
     "Representar o qubit pelas suas duas amplitudes, que juntas precisam somar probabilidade total 1.",
     "estado = [0,6; 0,8]\n0,36 + 0,64 = 1"
    ],
    [
     "EVOLUIR",
     "Aplicar uma matriz ao vetor",
     "Uma porta quântica gira o vetor sem mudar seu comprimento; uma camada neural transforma o vetor sem essa obrigação.",
     "matriz unitária aplicada\ncomprimento continua 1"
    ],
    [
     "COMBINAR",
     "Juntar dois sistemas",
     "O produto tensorial de dois qubits produz 4 amplitudes; cada qubit a mais dobra o tamanho do estado.",
     "2 qubits → 4 amplitudes\n10 qubits → 1.024 amplitudes"
    ],
    [
     "MEDIR",
     "Sortear um resultado pelas probabilidades",
     "A medição entrega um único valor, com chance dada pelo quadrado de cada amplitude.",
     "P(0) = 36%, P(1) = 64%\nresultado sorteado: 1"
    ],
    [
     "REPETIR",
     "Reconstruir a distribuição executando de novo",
     "Como cada medição destrói o estado, o circuito roda milhares de vezes e as frequências revelam as probabilidades.",
     "4.096 execuções\n~1.475 zeros, ~2.621 uns"
    ]
   ],
   "title": "Física",
   "work": "No trabalho real, isso aparece ao entender por que embeddings são comparados por cosseno do ângulo entre vetores, por que gradiente descendente se comporta como uma bola descendo uma ladeira de energia até um vale, e por que modelos de difusão geram imagens removendo ruído passo a passo, num processo inspirado na termodinâmica. Também aparece ao avaliar promessas de computação quântica: quem entende amplitude, medição e produto tensorial sabe separar o que um circuito de 50 qubits realmente faz do que o marketing diz que ele faz. Em sistemas de agentes e backend, a analogia útil é conservação: saldo, cota e orçamento são quantidades que não podem ser criadas do nada por uma transformação, e modelar isso explicitamente evita classes inteiras de bug."
  },
  "slug": "fisica"
 },
 {
  "accent": "#7c2d12",
  "en": {
   "boxes": [
    [
     "Shape",
     "the size of each tensor axis"
    ],
    [
     "Order",
     "how many axes the quantity has"
    ],
    [
     "Contraction",
     "summing over an index so it disappears"
    ],
    [
     "Broadcasting",
     "stretching size-1 axes during operations"
    ],
    [
     "Einstein indices",
     "a repeated index means summation"
    ]
   ],
   "description": "The language of quantities with several indices, describing at once an image, a batch of data and the curvature of spacetime.",
   "mechanism": [
    "A tensor is a quantity organized by axes, and its shape is the list of those axes' sizes: a batch of images has shape [32, 224, 224, 3], meaning 32 images of 224 by 224 pixels with 3 channels, totaling 32×224×224×3 = 4,816,896 numbers. The number of axes is the tensor's order: a scalar has order 0, a vector order 1, a matrix order 2. Saying 'tensor' without the shape is like saying 'file' without the format.",
    "The central operation is contraction: summing over an index that appears in both tensors, making that axis disappear. Multiplying a matrix A of shape [2, 3] by B of shape [3, 2] contracts the axis of size 3 and produces shape [2, 2]; entry (0,0) is 1×5 + 2×7 + 3×9 = 46 if A's first row is [1, 2, 3] and B's first column is [5, 7, 9]. Einstein notation writes this as C_ij = A_ik B_kj, where the repeated index k is summed automatically, and the same formalism describes the metric that measures distances in curved space in general relativity, where changing coordinates transforms the tensor's components by precise rules instead of changing the physical object."
   ],
   "mistake": "The classic mistake is treating shape as a detail: adding a vector of shape [3] to a matrix [32, 3] without noticing that broadcasting, the rule that stretches size-1 axes, applied the vector across all 32 rows, perhaps in the wrong direction. Another is transposing two axes of equal size, like height and width in a square 224×224 image: the program does not complain, the shape stays valid, and the model starts seeing the world sideways with no error ever raised.",
   "problem": [
    "A single number, called a scalar, holds a temperature. A list of numbers, a vector, holds a velocity with direction. A table, a matrix, holds how one vector transforms into another. But a color image needs height, width and color channel at the same time, and a batch of 32 images needs a fourth axis: none of these structures fits in 'list of lists' without losing track of what each axis means.",
    "The problem worsens when these structures must combine. Multiplying two matrices, differentiating a function of many variables, or changing coordinate systems are operations over indices: which axes get summed, which survive, and which must share the same size. Without notation for this, every operation becomes a nest of `for` loops where one swapped index produces a result with the right shape and the wrong value."
   ],
   "steps": [
    [
     "DECLARE",
     "Fix the shape before computing",
     "Name each axis and its size so invalid operations surface as shape errors, not wrong numbers.",
     "image batch\nshape [32, 224, 224, 3]"
    ],
    [
     "ALIGN",
     "Check the axes that will meet",
     "In multiplication, the inner axis of both tensors must share the same size; if it does not, the operation does not exist.",
     "A [2, 3] × B [3, 2]\nshared axis: 3 = 3"
    ],
    [
     "CONTRACT",
     "Sum over the repeated index",
     "Each output entry is a sum of products along the contracted axis, which disappears from the final shape.",
     "C_00 = 1×5 + 2×7 + 3×9 = 46\nresulting shape [2, 2]"
    ],
    [
     "TRANSFORM",
     "Change basis without changing the object",
     "Switching coordinates or transposing axes reorganizes components by fixed rules, preserving what the tensor represents.",
     "transpose [32, 224, 224, 3]\n→ [32, 3, 224, 224]"
    ],
    [
     "VERIFY",
     "Check output shape and memory",
     "Before moving on, confirm the expected shape and how many bytes it takes, because right shape with blown memory also breaks.",
     "[32, 1024, 1024] float32\n= 128 MiB"
    ]
   ],
   "title": "Tensor Calculus",
   "work": "Anyone working with AI models lives inside this: attention is a contraction among queries, keys and values with shapes like [batch, heads, sequence, dimension], and half of integration bugs are a transposed axis or a mismatched dimension. In backend and agent work, the same reasoning appears when designing multidimensional data formats, such as time series by user, metric and window, and when estimating memory: a [32, 1024, 1024] tensor in float32 takes 32×1024×1024×4 bytes = 128 MiB, a number that decides whether it fits on the GPU or crashes the process. In Solana and contracts, the transferable lesson is shape discipline: every account and instruction has an exact layout, and reading a field at the wrong offset yields a plausible, false value, exactly like a swapped index."
  },
  "paper": "#fff7ed",
  "pt": {
   "boxes": [
    [
     "Forma (shape)",
     "o tamanho de cada eixo do tensor"
    ],
    [
     "Ordem",
     "quantos eixos a quantidade tem"
    ],
    [
     "Contração",
     "somar sobre um índice e fazê-lo sumir"
    ],
    [
     "Broadcasting",
     "esticar eixos de tamanho 1 ao operar"
    ],
    [
     "Índices de Einstein",
     "índice repetido significa soma"
    ]
   ],
   "description": "A linguagem de quantidades com vários índices, que descreve ao mesmo tempo uma imagem, um lote de dados e a curvatura do espaço-tempo.",
   "mechanism": [
    "Um tensor é uma quantidade organizada por eixos, e sua forma (shape) é a lista de tamanhos desses eixos: um lote de imagens tem forma [32, 224, 224, 3], ou seja, 32 imagens de 224 por 224 pixels com 3 canais, totalizando 32×224×224×3 = 4.816.896 números. O número de eixos é a ordem do tensor: escalar tem ordem 0, vetor ordem 1, matriz ordem 2. Dizer 'tensor' sem dizer a forma é como dizer 'arquivo' sem dizer o formato.",
    "A operação central é a contração: somar sobre um índice que aparece nos dois tensores, fazendo esse eixo desaparecer. Multiplicar uma matriz A de forma [2, 3] por B de forma [3, 2] contrai o eixo de tamanho 3 e produz forma [2, 2]; a entrada (0,0) é 1×5 + 2×7 + 3×9 = 46 se a primeira linha de A é [1, 2, 3] e a primeira coluna de B é [5, 7, 9]. A notação de Einstein escreve isso como C_ij = A_ik B_kj, onde o índice repetido k é somado automaticamente, e o mesmo formalismo descreve a métrica que mede distâncias em espaço curvo na relatividade geral, onde mudar de coordenadas transforma os componentes do tensor por regras precisas em vez de mudar o objeto físico."
   ],
   "mistake": "O erro clássico é tratar forma como detalhe: somar um vetor de forma [3] com uma matriz [32, 3] sem perceber que o broadcasting, a regra que estica eixos de tamanho 1, aplicou o vetor em todas as 32 linhas, talvez na direção errada. Outro é transpor dois eixos do mesmo tamanho, como altura e largura numa imagem quadrada 224×224: o programa não reclama, o formato continua válido, e o modelo passa a enxergar o mundo deitado sem nenhum erro ser lançado.",
   "problem": [
    "Um número só, chamado escalar, guarda uma temperatura. Uma lista de números, um vetor, guarda uma velocidade com direção. Uma tabela, uma matriz, guarda como um vetor se transforma em outro. Mas uma imagem colorida precisa de altura, largura e canal de cor ao mesmo tempo, e um lote de 32 imagens precisa de um quarto eixo: nenhuma dessas estruturas cabe em 'lista de listas' sem perder de vista o que cada eixo significa.",
    "O problema piora quando é preciso combinar essas estruturas. Multiplicar duas matrizes, derivar uma função de muitas variáveis ou mudar de sistema de coordenadas são operações sobre índices: quais eixos se somam, quais sobrevivem e quais precisam ter o mesmo tamanho. Sem uma notação para isso, cada operação vira um ninho de laços `for` em que um índice trocado produz um resultado com o formato certo e o valor errado."
   ],
   "steps": [
    [
     "DECLARAR",
     "Fixar a forma antes de calcular",
     "Nomear cada eixo e seu tamanho para que operações inválidas apareçam como erro de forma, não como número errado.",
     "lote de imagens\nforma [32, 224, 224, 3]"
    ],
    [
     "ALINHAR",
     "Conferir os eixos que vão se encontrar",
     "Na multiplicação, o eixo interno dos dois tensores precisa ter o mesmo tamanho; se não tiver, a operação não existe.",
     "A [2, 3] × B [3, 2]\neixo comum: 3 = 3"
    ],
    [
     "CONTRAIR",
     "Somar sobre o índice repetido",
     "Cada entrada do resultado é uma soma de produtos ao longo do eixo contraído, que desaparece da forma final.",
     "C_00 = 1×5 + 2×7 + 3×9 = 46\nforma resultante [2, 2]"
    ],
    [
     "TRANSFORMAR",
     "Mudar de base sem mudar o objeto",
     "Trocar coordenadas ou transpor eixos reorganiza os componentes segundo regras fixas, preservando o que o tensor representa.",
     "transpor [32, 224, 224, 3]\n→ [32, 3, 224, 224]"
    ],
    [
     "CONFERIR",
     "Verificar forma e memória da saída",
     "Antes de seguir, confirmar a forma esperada e quantos bytes ela ocupa, porque forma certa com memória estourada também quebra.",
     "[32, 1024, 1024] float32\n= 128 MiB"
    ]
   ],
   "title": "Cálculo Tensorial",
   "work": "Quem trabalha com modelos de IA vive dentro disso: atenção é uma contração entre consultas, chaves e valores com formas como [lote, cabeças, sequência, dimensão], e metade dos bugs de integração é eixo transposto ou dimensão que não bate. No backend e em agentes, o mesmo raciocínio aparece ao desenhar formatos de dados multidimensionais, como séries temporais por usuário, métrica e janela, e ao estimar memória: um tensor [32, 1024, 1024] em float32 ocupa 32×1024×1024×4 bytes = 128 MiB, número que decide se ele cabe na GPU ou estoura o processo. Em Solana e contratos, a lição transferível é disciplina de forma: cada conta e instrução tem um layout exato, e ler um campo na posição errada produz um valor plausível e falso, igualzinho a um índice trocado."
  },
  "slug": "calculo-tensorial"
 },
 {
  "accent": "#581c87",
  "en": {
   "boxes": [
    [
     "Parameters",
     "the model's learned numbers"
    ],
    [
     "Softmax",
     "logits becoming probabilities that sum to 1"
    ],
    [
     "Cross-entropy",
     "loss that punishes confident error"
    ],
    [
     "Gradient",
     "which way each weight increases error"
    ],
    [
     "Attention",
     "vector mixing weighted by similarity"
    ]
   ],
   "description": "Linear algebra, probability and calculus working together: the model is a function with millions of parameters adjusted to err less.",
   "mechanism": [
    "The softmax function turns logits into probabilities by exponentiating each one and dividing by the sum: logits [2, 1, 0] become e², e¹, e⁰, roughly [7.39; 2.72; 1], which normalize to [0.665; 0.245; 0.090]. Cross-entropy loss measures error as the negative logarithm of the probability given to the correct answer: if the correct class is the first, the loss is −ln(0.665) ≈ 0.41, and had the model given only 0.01 to the correct answer, the loss would be −ln(0.01) ≈ 4.6, punishing confident error far more than honest doubt.",
    "The gradient is the vector of derivatives of the loss with respect to each parameter, indicating which way and how strongly each weight increases the error. Gradient descent moves each parameter in the opposite direction, scaled by a learning rate: if a weight is 0.50, its gradient is 0.20 and the rate is 0.1, the new value is 0.50 − 0.1×0.20 = 0.48. Backpropagation computes all these gradients at once by applying the chain rule backwards, and attention, the central mechanism of transformers, mixes vectors with weights given by a softmax over dot products divided by the square root of the dimension, so large dimensions like 64 do not produce giant logits that saturate the softmax."
   ],
   "mistake": "Someone who does not know this treats output as deterministic truth and probability as certainty: if the model answered in a confident tone, they assume it 'knows', when confidence is only the largest slice of a distribution that can be wrong with 0.99 probability. Another error is changing temperature, prompt and model at the same time without measuring, or evaluating on 5 examples and concluding things improved, when natural sampling variation swallows any difference that small.",
   "problem": [
    "An AI model does not store rules written by humans; it stores numbers, the parameters or weights, and a fixed function that turns input into output using those numbers. The problem is finding values for millions or billions of parameters so the output is right on examples never seen, not only on training examples. Nobody solves this by hand: it takes a numeric measure of error and an automatic method to reduce that error by moving all parameters at once.",
    "There is also the problem that the output must mean something usable. To classify, the model produces raw scores called logits, which can be any real number, but whoever decides needs probabilities that sum to 1. And to generate text, the model needs a distribution over the next token, from which the continuation is drawn, which explains why the same question can receive different answers."
   ],
   "steps": [
    [
     "SCORE",
     "The model produces logits",
     "Layers multiply vectors by weight matrices and deliver one raw score per possible option.",
     "logits = [2, 1, 0]\n3 possible classes"
    ],
    [
     "NORMALIZE",
     "Softmax becomes probability",
     "Exponentiating and dividing by the sum turns scores into a distribution summing to exactly 1.",
     "[0.665; 0.245; 0.090]\nsum = 1.000"
    ],
    [
     "MEASURE",
     "Cross-entropy quantifies the error",
     "The loss is the negative logarithm of the probability assigned to the training example's correct answer.",
     "correct answer: class 0\nloss = −ln(0.665) ≈ 0.41"
    ],
    [
     "DIFFERENTIATE",
     "Backpropagation computes gradients",
     "The chain rule, applied backwards, delivers the loss derivative for every parameter.",
     "one weight's gradient: 0.20\nmillions computed at once"
    ],
    [
     "UPDATE",
     "Step against the gradient",
     "Each weight moves a little in the direction that reduces loss, with step size set by the learning rate.",
     "0.50 − 0.1×0.20 = 0.48\nrepeat billions of times"
    ]
   ],
   "title": "Mathematics Behind AI Models",
   "work": "This shows up when using any model API with a sense of what the knobs do: temperature divides the logits before softmax, so temperature 0.2 sharpens the distribution and makes output almost deterministic, while 1.5 flattens it and increases variety and error. It shows up when building RAG and semantic search, where texts become vectors and similarity is a normalized dot product, and when evaluating cost and latency, because each generated token requires multiplying matrices the size of the whole model. In agents, understanding that output is drawn from a distribution explains why format validation, retry with correction and step limits are not bureaucracy: they are the necessary guardrails of a probabilistic system."
  },
  "paper": "#faf5ff",
  "pt": {
   "boxes": [
    [
     "Parâmetros",
     "os números aprendidos do modelo"
    ],
    [
     "Softmax",
     "logits virando probabilidades que somam 1"
    ],
    [
     "Entropia cruzada",
     "perda que pune confiança errada"
    ],
    [
     "Gradiente",
     "para onde cada peso aumenta o erro"
    ],
    [
     "Atenção",
     "mistura de vetores pesada por similaridade"
    ]
   ],
   "description": "Álgebra linear, probabilidade e cálculo trabalhando juntos: o modelo é uma função com milhões de parâmetros ajustados para errar menos.",
   "mechanism": [
    "A função softmax transforma logits em probabilidades exponenciando cada um e dividindo pela soma: logits [2, 1, 0] viram e², e¹, e⁰, ou seja, aproximadamente [7,39; 2,72; 1], que normalizados dão [0,665; 0,245; 0,090]. A perda de entropia cruzada mede o erro como o logaritmo negativo da probabilidade dada à resposta certa: se a classe correta é a primeira, a perda é −ln(0,665) ≈ 0,41, e se o modelo tivesse dado só 0,01 à resposta certa, a perda seria −ln(0,01) ≈ 4,6, punindo confiança errada muito mais que dúvida honesta.",
    "O gradiente é o vetor das derivadas da perda em relação a cada parâmetro, indicando para que lado e com que força cada peso aumenta o erro. O gradiente descendente move cada parâmetro no sentido contrário, multiplicado por uma taxa de aprendizado: se um peso vale 0,50, seu gradiente é 0,20 e a taxa é 0,1, o novo valor é 0,50 − 0,1×0,20 = 0,48. A retropropagação (backpropagation) calcula todos esses gradientes de uma vez aplicando a regra da cadeia de trás para frente, e a atenção, mecanismo central dos transformers, mistura vetores com pesos dados por um softmax sobre produtos escalares divididos pela raiz quadrada da dimensão, para que dimensões grandes como 64 não produzam logits gigantes que saturam o softmax."
   ],
   "mistake": "Quem não conhece trata a saída como verdade determinística e a probabilidade como certeza: se o modelo respondeu com tom confiante, assume que ele 'sabe', quando a confiança é só a maior fatia de uma distribuição que pode estar errada com 0,99 de probabilidade. Outro erro é mexer em temperatura, prompt e modelo ao mesmo tempo sem medir, ou avaliar com 5 exemplos e concluir que melhorou, quando a variação natural do sorteio engole qualquer diferença desse tamanho.",
   "problem": [
    "Um modelo de IA não guarda regras escritas por humanos; ele guarda números, os parâmetros ou pesos, e uma função fixa que transforma entrada em saída usando esses números. O problema é encontrar valores para milhões ou bilhões de parâmetros de modo que a saída acerte em exemplos nunca vistos, não só nos exemplos de treino. Ninguém resolve isso na mão: é preciso uma medida numérica do erro e um método automático para reduzir esse erro mexendo em todos os parâmetros ao mesmo tempo.",
    "Há ainda o problema de a saída precisar significar algo utilizável. Para classificar, o modelo produz pontuações brutas chamadas logits, que podem ser qualquer número real, mas quem decide precisa de probabilidades que somem 1. E para gerar texto, o modelo precisa de uma distribuição sobre o próximo token, de onde se sorteia a continuação, o que explica por que a mesma pergunta pode receber respostas diferentes."
   ],
   "steps": [
    [
     "PONTUAR",
     "O modelo produz logits",
     "As camadas multiplicam vetores por matrizes de pesos e entregam uma pontuação bruta por opção possível.",
     "logits = [2, 1, 0]\n3 classes possíveis"
    ],
    [
     "NORMALIZAR",
     "Softmax vira probabilidade",
     "Exponenciar e dividir pela soma transforma pontuações em uma distribuição que soma exatamente 1.",
     "[0,665; 0,245; 0,090]\nsoma = 1,000"
    ],
    [
     "MEDIR",
     "Entropia cruzada quantifica o erro",
     "A perda é o logaritmo negativo da probabilidade atribuída à resposta correta do exemplo de treino.",
     "resposta certa: classe 0\nperda = −ln(0,665) ≈ 0,41"
    ],
    [
     "DERIVAR",
     "Backpropagation calcula os gradientes",
     "A regra da cadeia, aplicada de trás para frente, entrega a derivada da perda para cada um dos parâmetros.",
     "gradiente de um peso: 0,20\nmilhões calculados de uma vez"
    ],
    [
     "ATUALIZAR",
     "Descer um passo contra o gradiente",
     "Cada peso anda um pouco no sentido que reduz a perda, com passo controlado pela taxa de aprendizado.",
     "0,50 − 0,1×0,20 = 0,48\nrepetir bilhões de vezes"
    ]
   ],
   "title": "Matemática dos Modelos de IA",
   "work": "Isso aparece ao usar qualquer API de modelo com noção do que os botões fazem: temperatura divide os logits antes do softmax, então temperatura 0,2 aguça a distribuição e torna a saída quase determinística, enquanto 1,5 achata e aumenta a variedade e o erro. Aparece ao montar RAG e busca semântica, onde textos viram vetores e a similaridade é um produto escalar normalizado, e ao avaliar custo e latência, porque cada token gerado exige multiplicar matrizes do tamanho do modelo inteiro. Em agentes, entender que a saída é sorteada de uma distribuição explica por que validação de formato, retry com correção e limites de passos não são burocracia: são o contorno necessário de um sistema probabilístico."
  },
  "slug": "matematica-modelos-ia"
 },
 {
  "accent": "#991b1b",
  "en": {
   "boxes": [
    [
     "Threat model",
     "who attacks, what they want, what they can do"
    ],
    [
     "Authentication",
     "proving who you are"
    ],
    [
     "Authorization",
     "what you may do after proving it"
    ],
    [
     "Salted hash",
     "storing a password without reading it back"
    ],
    [
     "Nonce",
     "single-use number against replay"
    ]
   ],
   "description": "Designing systems assuming an active adversary: who may do what, what happens when one part leaks, and how to prove identity without handing over the secret.",
   "mechanism": [
    "Authentication answers 'who are you?' and authorization answers 'what may you do?', and confusing the two is the origin of half of all failures: being logged in does not mean being allowed to see another user's record. Identity proof is often a digital signature: whoever holds the private key signs a message, and anyone verifies it with the public key without learning the secret, as in a Solana transaction where signing a 2 SOL transfer proves account ownership without revealing the key. For passwords, the mechanism differs: store a hash, a one-way function turning the password into a digest that cannot be reversed, with a salt, a unique random value per user, and high computational cost, so testing one guess takes about 250 milliseconds and a database leak does not hand over the passwords.",
    "Two mechanisms complete the design: least privilege and replay defense. Least privilege means each credential can do only the minimum necessary, so a leaked read-only token cannot delete data. Against replay, each sensitive operation carries a nonce, a number used exactly once, or a short expiry: a signed authorization valid for 5 minutes with a unique nonce cannot be captured and resent tomorrow to transfer again. Rate limiting closes the brute-force side: a 6-digit PIN has only 1,000,000 combinations, but with lockout after 5 attempts it stops being guessable in practice."
   ],
   "mistake": "The mistake of someone who does not know this is trusting the client: hiding the admin button in the interface and thinking the route is protected, or validating the transfer amount only in the browser while the API accepts any number from whoever calls it directly. Another classic error is storing passwords in plain text or with a fast unsalted hash, turning a database leak into a list of passwords reusable on other services, and giving an integration token full permission 'to avoid trouble later'.",
   "problem": [
    "An ordinary system is designed for users who cooperate; a secure system must work when someone is actively trying to break it, with time, automation and access to everything public. That changes the questions: it is not enough for the feature to work for well-behaved users, it must stay correct when input is malicious, when a request is replayed, when a token leaks and when the user themselves tries to do what they should not. Security is therefore not a layer added at the end; it is a property of every design decision.",
    "The starting point is the threat model: declaring who the adversary is, what they want and what they can already do. Without it, effort goes into shielding what does not matter while the obvious path stays open, such as an unauthenticated endpoint listing every record because 'nobody knows the URL'. Hiding is not protecting: the URL, client code and request format are public to anyone who cares to look."
   ],
   "steps": [
    [
     "THREATEN",
     "Declare the adversary before coding",
     "Write down who attacks, what they want and what is already public, to protect the real path, not the imagined one.",
     "adversary: malicious logged-in user\ngoal: read other users' records"
    ],
    [
     "AUTHENTICATE",
     "Prove identity without giving away the secret",
     "A private-key signature or a password checked against a salted hash proves possession without revealing the secret.",
     "bcrypt hash, cost ~250 ms\nunique salt per user"
    ],
    [
     "AUTHORIZE",
     "Check permission on every operation",
     "For each request, the server verifies whether that user may act on that specific resource.",
     "user 42 requests record 7\nrecord owner: 99 → denied"
    ],
    [
     "LIMIT",
     "Least privilege and attempt ceilings",
     "Credentials do only the minimum necessary and repeated attempts are blocked before becoming brute force.",
     "read-only token\nlockout after 5 attempts"
    ],
    [
     "EXPIRE",
     "Nonce and short expiry against replay",
     "Sensitive authorizations work once and briefly, so capturing one does not allow resending it later.",
     "unique nonce per operation\nvalidity: 5 minutes"
    ]
   ],
   "title": "Security",
   "work": "This shows up in every backend: validating input on the server even if the client already validates, parameterizing queries so user text never becomes SQL commands, keeping secrets out of code and rotating them when they leak. In AI agents, it shows up as treating external content, a page, email or document, as untrusted data and never as instruction, because malicious text inside a page may try to make the agent transfer funds or leak data, the so-called prompt injection. In Solana and smart contracts, it shows up as checking account owner, signer and balance before moving funds, because the program is public, immutable after deployment, and anyone can call it with forged accounts trying to pass as someone else."
  },
  "paper": "#fef2f2",
  "pt": {
   "boxes": [
    [
     "Modelo de ameaça",
     "quem ataca, o que quer, o que já pode"
    ],
    [
     "Autenticação",
     "provar quem você é"
    ],
    [
     "Autorização",
     "o que você pode fazer depois de provar"
    ],
    [
     "Hash com salt",
     "guardar senha sem poder lê-la de volta"
    ],
    [
     "Nonce",
     "número de uso único contra repetição"
    ]
   ],
   "description": "Projetar sistemas assumindo um adversário ativo: quem pode fazer o quê, o que acontece quando uma parte vaza e como provar identidade sem entregar o segredo.",
   "mechanism": [
    "Autenticação responde 'quem é você?' e autorização responde 'o que você pode fazer?', e confundir as duas é a origem de metade das falhas: estar logado não significa poder ver o registro de outro usuário. A prova de identidade costuma ser uma assinatura digital: quem tem a chave privada assina uma mensagem, e qualquer um verifica com a chave pública sem aprender o segredo, como numa transação Solana em que assinar a transferência de 2 SOL prova posse da conta sem revelar a chave. Para senhas, o mecanismo é outro: guarda-se um hash, uma função de mão única que transforma a senha num resumo impossível de reverter, com um salt, um valor aleatório único por usuário, e custo computacional alto, de modo que testar um palpite leve cerca de 250 milissegundos e um vazamento do banco não entregue as senhas.",
    "Dois mecanismos completam o desenho: menor privilégio e defesa contra repetição. Menor privilégio significa cada credencial poder fazer só o mínimo necessário, então um token de leitura vazado não apaga dados. Contra repetição (replay), cada operação sensível carrega um nonce, um número usado uma única vez, ou um prazo de validade curto: uma autorização assinada válida por 5 minutos e com nonce único não pode ser capturada e reenviada amanhã para transferir de novo. Rate limiting fecha o cerco no lado da força bruta: um PIN de 6 dígitos tem só 1.000.000 de combinações, mas com bloqueio após 5 tentativas ele deixa de ser adivinhável na prática."
   ],
   "mistake": "O erro de quem não conhece é confiar no cliente: esconder o botão de administrador na interface e achar que a rota ficou protegida, ou validar o valor da transferência só no navegador enquanto a API aceita qualquer número de quem chamar direto. Outro erro clássico é guardar senha em texto puro ou com hash rápido sem salt, transformando um vazamento de banco numa lista de senhas reutilizáveis em outros serviços, e dar a um token de integração permissão total 'para não dar problema depois'.",
   "problem": [
    "Um sistema comum é projetado para usuários que cooperam; um sistema seguro precisa funcionar quando alguém está tentando ativamente quebrá-lo, com tempo, automação e acesso a tudo que é público. Isso muda as perguntas: não basta a função funcionar para quem usa certo, é preciso que ela continue correta quando a entrada é maliciosa, quando um pedido é repetido, quando um token vaza e quando o próprio usuário tenta fazer o que não deveria. Segurança, portanto, não é uma camada que se adiciona no fim, é uma propriedade de cada decisão de desenho.",
    "O ponto de partida é o modelo de ameaça: declarar quem é o adversário, o que ele quer e o que ele já consegue fazer. Sem isso, gasta-se esforço blindando o que não importa e deixa-se aberto o caminho óbvio, como um endpoint sem autenticação que lista todos os registros porque 'ninguém conhece a URL'. Esconder não é proteger: URL, código do cliente e formato da requisição são públicos para quem quiser olhar."
   ],
   "steps": [
    [
     "AMEAÇAR",
     "Declarar o adversário antes de codar",
     "Escrever quem ataca, o que ele quer e o que já está público, para proteger o caminho real e não o imaginado.",
     "adversário: usuário logado malicioso\nmeta: ler registros de outros"
    ],
    [
     "AUTENTICAR",
     "Provar identidade sem entregar o segredo",
     "Assinatura com chave privada ou senha conferida contra hash com salt provam posse sem revelar o segredo.",
     "hash bcrypt, custo ~250 ms\nsalt único por usuário"
    ],
    [
     "AUTORIZAR",
     "Conferir permissão em cada operação",
     "Para cada pedido, o servidor verifica se aquele usuário pode agir sobre aquele recurso específico.",
     "usuário 42 pede registro 7\ndono do registro: 99 → negado"
    ],
    [
     "LIMITAR",
     "Menor privilégio e teto de tentativas",
     "Credenciais só fazem o mínimo necessário e tentativas repetidas são bloqueadas antes de virar força bruta.",
     "token só de leitura\nbloqueio após 5 tentativas"
    ],
    [
     "EXPIRAR",
     "Nonce e prazo curto contra repetição",
     "Autorizações sensíveis valem uma vez e por pouco tempo, então capturar uma não permite reenviá-la depois.",
     "nonce único por operação\nvalidade: 5 minutos"
    ]
   ],
   "title": "Segurança",
   "work": "Isso aparece em todo backend: validar entrada no servidor mesmo que o cliente já valide, parametrizar consultas para que texto do usuário nunca vire comando SQL, guardar segredos fora do código e rotacioná-los quando vazam. Em agentes de IA, aparece como tratar conteúdo externo, página, e-mail ou documento, como dado não confiável e nunca como instrução, porque um texto malicioso dentro de uma página pode tentar mandar o agente transferir fundos ou vazar dados, a chamada injeção de prompt. Em Solana e contratos inteligentes, aparece como conferir dono da conta, signatário e saldo antes de mover fundos, porque o programa é público, imutável depois do deploy e qualquer um pode chamá-lo com contas forjadas tentando passar por outra pessoa."
  },
  "slug": "seguranca"
 },
 {
  "accent": "#9a3412",
  "en": {
   "boxes": [
    [
     "Latency",
     "time of one operation"
    ],
    [
     "Throughput",
     "operations per second"
    ],
    [
     "p95",
     "the time of the unlucky ones"
    ],
    [
     "Bottleneck",
     "the stage that dominates the total"
    ],
    [
     "Cache",
     "a result stored for reuse"
    ]
   ],
   "description": "Performance is reducing the time and cost of an operation by measuring where they actually are, not where they seem to be.",
   "mechanism": [
    "Latency is the time of one operation, from request to response; throughput is how many operations fit in one second. The p95 is the time below which 95 out of every 100 operations fall, and it matters more than the average because it shows what happens to the unlucky ones. A bottleneck is the stage that dominates the total: if a request takes 800 milliseconds and 620 of them sit in a single database query, that query is the bottleneck, and speeding up the rest changes almost nothing.",
    "Profiling means measuring how much time each stage consumes instead of guessing. With the measurement in hand, the cut is usually concrete: a database index makes the query read 3 rows instead of scanning 120,000, or a cache, which means storing a result for reuse, avoids repeating a 300-millisecond network call that only changes once an hour. After the cut, you measure again under the same conditions, because without the before and after numbers there is no proof of improvement."
   ],
   "mistake": "Someone who does not know performance optimizes what they can see: they spend three days rewriting a 5-millisecond function while the 620-millisecond query stays untouched. Another common mistake is adding cache everywhere without thinking about invalidation, and then the system gets fast at delivering stale data, which is worse than being slow while delivering correct data.",
   "problem": [
    "A screen that takes 3 seconds to open is not just an annoyance: some people give up, click again, and create even more work for the server. The same goes for an AI agent that waits 40 seconds between one tool and the next, because the user cannot tell whether it froze or is still working.",
    "Cost also scales in silence. A query that takes 200 milliseconds with 1,000 records can take 8 seconds with 500,000, and an external call repeated 20 times per request becomes 200,000 calls a day once the system receives 10,000 requests."
   ],
   "steps": [
    [
     "MEASURE",
     "Time every stage",
     "The request is split into stages and each one gets a time, with no guessing.",
     "total: 800 ms\ndatabase query: 620 ms"
    ],
    [
     "LOCATE",
     "Find the bottleneck",
     "The biggest stage rules the total, so the work starts there.",
     "620 of 800 ms = 78% of the time\neverything else: 180 ms"
    ],
    [
     "CUT",
     "Attack the cause",
     "An index makes the database go straight to the right rows instead of scanning the table.",
     "rows read: 120,000 → 3\nquery: 620 ms → 12 ms"
    ],
    [
     "VERIFY",
     "Measure again the same way",
     "The same request runs under the same conditions to compare before and after.",
     "total: 800 ms → 192 ms\np95: 1,400 ms → 310 ms"
    ],
    [
     "WATCH",
     "Track it under real use",
     "Time keeps being recorded, because growing data moves the bottleneck elsewhere.",
     "alert if p95 passes 500 ms\nreview at every 10x of volume"
    ]
   ],
   "title": "Performance",
   "work": "In backend work, this shows up in queries that scan whole tables, in network calls made one by one when they could go together, and in responses far larger than what the screen uses. In agent systems and Solana integrations, it shows up in repeated RPC calls, in waiting for transaction confirmation, and in the size of the context sent to the model at every step. In every case, the question is the same: which stage consumes most of the time and the cost?"
  },
  "paper": "#fff7ed",
  "pt": {
   "boxes": [
    [
     "Latência",
     "tempo de uma operação"
    ],
    [
     "Vazão",
     "operações por segundo"
    ],
    [
     "p95",
     "o tempo de quem teve azar"
    ],
    [
     "Gargalo",
     "a etapa que domina o total"
    ],
    [
     "Cache",
     "resultado guardado para reuso"
    ]
   ],
   "description": "Performance é reduzir o tempo e o custo de uma operação medindo onde eles realmente estão, não onde parecem estar.",
   "mechanism": [
    "Latência é o tempo de uma operação, do pedido até a resposta; vazão é quantas operações cabem por segundo. O p95 é o tempo abaixo do qual ficam 95 de cada 100 operações, e ele importa mais que a média porque mostra o que acontece com quem teve azar. Gargalo é a etapa que domina o total: se uma requisição leva 800 milissegundos e 620 deles estão numa única consulta ao banco, essa consulta é o gargalo, e acelerar o resto quase não muda nada.",
    "Profiling é medir quanto tempo cada etapa consome, em vez de adivinhar. Com a medição na mão, o corte costuma ser concreto: um índice no banco faz a consulta ler 3 linhas em vez de varrer 120.000, ou um cache, que é guardar um resultado para reutilizar, evita repetir uma chamada de rede de 300 milissegundos que só muda uma vez por hora. Depois do corte, mede-se de novo nas mesmas condições, porque sem o número de antes e depois não há prova de melhora."
   ],
   "mistake": "Quem não conhece performance otimiza o que enxerga: reescreve uma função de 5 milissegundos por três dias enquanto a consulta de 620 milissegundos continua intocada. Outro erro comum é adicionar cache em tudo sem pensar em invalidação, e aí o sistema fica rápido entregando dado velho, o que é pior do que ser lento entregando dado certo.",
   "problem": [
    "Uma tela que demora 3 segundos para abrir não é só um incômodo: parte das pessoas desiste, clica de novo e gera ainda mais trabalho para o servidor. O mesmo vale para um agente de IA que espera 40 segundos entre uma ferramenta e outra, porque o usuário não sabe se ele travou ou se ainda está trabalhando.",
    "O custo também escala em silêncio. Uma consulta que leva 200 milissegundos com 1.000 registros pode levar 8 segundos com 500.000, e uma chamada externa repetida 20 vezes por requisição vira 200.000 chamadas por dia quando o sistema recebe 10.000 requisições."
   ],
   "steps": [
    [
     "MEDIR",
     "Cronometrar cada etapa",
     "A requisição é dividida em etapas e cada uma recebe um tempo, sem chute.",
     "total: 800 ms\nconsulta ao banco: 620 ms"
    ],
    [
     "LOCALIZAR",
     "Achar o gargalo",
     "A etapa maior manda no total, então é nela que o trabalho começa.",
     "620 de 800 ms = 78% do tempo\nresto inteiro: 180 ms"
    ],
    [
     "CORTAR",
     "Atacar a causa",
     "Um índice faz o banco ir direto às linhas certas em vez de varrer a tabela.",
     "linhas lidas: 120.000 → 3\nconsulta: 620 ms → 12 ms"
    ],
    [
     "VERIFICAR",
     "Medir de novo igual",
     "A mesma requisição roda nas mesmas condições para comparar antes e depois.",
     "total: 800 ms → 192 ms\np95: 1.400 ms → 310 ms"
    ],
    [
     "VIGIAR",
     "Acompanhar com o uso real",
     "O tempo continua sendo registrado, porque dado que cresce muda o gargalo de lugar.",
     "alerta se p95 passar de 500 ms\nrevisão a cada 10x de volume"
    ]
   ],
   "title": "Performance",
   "work": "No backend, isso aparece em consultas que varrem tabelas inteiras, em chamadas de rede feitas uma por uma quando poderiam ir juntas e em respostas grandes demais para o que a tela usa. Em sistemas com agentes e em integrações com Solana, aparece nas chamadas RPC repetidas, na espera por confirmação de transação e no tamanho do contexto enviado ao modelo a cada passo. Em todos os casos, a pergunta é a mesma: qual etapa consome a maior parte do tempo e do custo?"
  },
  "slug": "performance"
 },
 {
  "accent": "#166534",
  "en": {
   "boxes": [
    [
     "Coupling",
     "dependence on other parts' details"
    ],
    [
     "Cohesion",
     "what changes together lives together"
    ],
    [
     "Boundary",
     "a clear contract between parts"
    ],
    [
     "Regression",
     "the old behavior still works"
    ],
    [
     "Clear name",
     "read without opening the function"
    ]
   ],
   "description": "Maintainability is the cost of changing the system after it is already running, and that cost is decided while the code is being written.",
   "mechanism": [
    "Coupling is how much one part depends on the internal details of another: if changing a table format forces changes in 6 screens, coupling is high. Cohesion is the complementary opposite: things that change together live together, so the pricing rule sits in one place instead of being spread across 9 files with small differences between them. A boundary, or interface, is the point where one part talks to another through a clear contract, without knowing its insides.",
    "The numeric example is direct: swapping the payment provider in a well-separated system means rewriting 1 module of 300 lines and running its tests. In a coupled system, the same swap touches 14 files, requires testing the whole flow by hand, and takes a week. Regression tests, which are automatic checks that old behavior still holds, are what make change fearless: they turn 'I think nothing broke' into 'I ran 240 checks and all of them passed'."
   ],
   "mistake": "Someone who does not think about maintainability copies and pastes the same rule into 5 places because it is faster today, and three months later fixes the rule in 4 of them and forgets the fifth. Another mistake is giving everything vague names like data, process, and manager, forcing the next reader to open every function to find out what it does.",
   "problem": [
    "Almost every system spends far more time being changed than being created: a new rule, a new price, a new integration, a fix for a bug that only showed up with a real customer. If every small change means touching 14 files and hoping nothing breaks, the team starts to fear touching it, and the system freezes even while it is wrong.",
    "That fear has a measurable price. A change that should take 2 hours takes 2 days because nobody knows what else depends on that piece, and every fix produces a second fix the following week. Over time, the system becomes something only one person understands, and that person becomes the bottleneck for everything."
   ],
   "steps": [
    [
     "READ",
     "Understand before touching",
     "The change starts by mapping where the rule lives and who depends on it.",
     "rule found in 1 module\ndirect dependents: 3"
    ],
    [
     "ISOLATE",
     "Create the boundary",
     "The piece that will change is separated behind a stable contract.",
     "contract: 4 operations\ninsides free to change"
    ],
    [
     "CHANGE",
     "Edit in one place",
     "The swap happens inside the boundary, without spreading edits across the system.",
     "files touched: 2 of 60\nlines changed: 180"
    ],
    [
     "TEST",
     "Run the regression suite",
     "Automatic checks confirm that the old behavior survived.",
     "240 checks, 0 failures\nrun time: 90 s"
    ],
    [
     "RECORD",
     "Leave the reason written",
     "The decision and its motive stay recorded for whoever changes this in a year.",
     "a 6-line record\nnext change estimated: 2 h"
    ]
   ],
   "title": "Maintainability",
   "work": "In backend work, this shows up when a business rule needs to live in one place instead of being copied into every API route. In agent systems, it shows up when separating what the model decides from what the code executes, so the model can be swapped without rewriting the tools. In Solana integrations, it shows up when isolating network calls behind a boundary, so changing the RPC provider does not spread edits across the whole system."
  },
  "paper": "#f0fdf4",
  "pt": {
   "boxes": [
    [
     "Acoplamento",
     "dependência dos detalhes alheios"
    ],
    [
     "Coesão",
     "o que muda junto mora junto"
    ],
    [
     "Fronteira",
     "contrato claro entre partes"
    ],
    [
     "Regressão",
     "o antigo continua funcionando"
    ],
    [
     "Nome claro",
     "ler sem abrir a função"
    ]
   ],
   "description": "Manutenabilidade é o custo de mudar o sistema depois que ele já está funcionando, e esse custo é decidido enquanto o código é escrito.",
   "mechanism": [
    "Acoplamento é o quanto uma parte depende dos detalhes internos de outra: se mudar o formato de uma tabela obriga a mudar 6 telas, o acoplamento é alto. Coesão é o contrário complementar: as coisas que mudam juntas moram juntas, então a regra de preço fica num lugar só, e não espalhada em 9 arquivos com pequenas diferenças entre eles. Uma fronteira, ou interface, é o ponto onde uma parte conversa com outra por um contrato claro, sem conhecer o interior dela.",
    "O exemplo numérico é direto: trocar o provedor de pagamento num sistema bem separado significa reescrever 1 módulo de 300 linhas e rodar os testes dele. Num sistema acoplado, a mesma troca toca 14 arquivos, exige testar o fluxo inteiro na mão e leva uma semana. Testes de regressão, que são verificações automáticas de que o comportamento antigo continua igual, são o que permite mudar sem medo: eles transformam 'acho que não quebrou' em 'rodei 240 verificações e todas passaram'."
   ],
   "mistake": "Quem não pensa em manutenabilidade copia e cola a mesma regra em 5 lugares porque é mais rápido hoje, e três meses depois corrige a regra em 4 deles e esquece o quinto. Outro erro é dar nomes vagos como dados, processar e gerente para tudo, obrigando quem lê depois a abrir cada função para descobrir o que ela faz.",
   "problem": [
    "Quase todo sistema passa muito mais tempo sendo alterado do que sendo criado: regra nova, preço novo, integração nova, correção de um erro que só apareceu com cliente real. Se cada alteração pequena exige tocar 14 arquivos e torcer para nada quebrar, a equipe começa a ter medo de mexer, e o sistema congela mesmo estando errado.",
    "O medo tem preço mensurável. Uma mudança que deveria levar 2 horas leva 2 dias porque ninguém sabe o que mais depende daquele trecho, e cada correção gera uma segunda correção na semana seguinte. Com o tempo, o sistema vira algo que só uma pessoa entende, e essa pessoa vira o gargalo de tudo."
   ],
   "steps": [
    [
     "LER",
     "Entender antes de tocar",
     "A mudança começa mapeando onde a regra mora e quem depende dela.",
     "regra encontrada em 1 módulo\ndependentes diretos: 3"
    ],
    [
     "ISOLAR",
     "Criar a fronteira",
     "O trecho que vai mudar é separado atrás de um contrato estável.",
     "contrato: 4 operações\ninterior livre para mudar"
    ],
    [
     "MUDAR",
     "Alterar num lugar só",
     "A troca acontece dentro da fronteira, sem espalhar edição pelo sistema.",
     "arquivos tocados: 2 de 60\nlinhas alteradas: 180"
    ],
    [
     "TESTAR",
     "Rodar a regressão",
     "As verificações automáticas confirmam que o comportamento antigo sobreviveu.",
     "240 verificações, 0 falhas\ntempo de execução: 90 s"
    ],
    [
     "REGISTRAR",
     "Deixar o porquê escrito",
     "A decisão e o motivo ficam registrados para quem mudar daqui a um ano.",
     "registro de 6 linhas\npróxima mudança estimada: 2 h"
    ]
   ],
   "title": "Manutenabilidade",
   "work": "No backend, isso aparece quando uma regra de negócio precisa viver num lugar só, e não copiada em cada rota da API. Em sistemas de agentes, aparece ao separar o que o modelo decide do que o código executa, para trocar de modelo sem reescrever as ferramentas. Em integrações com Solana, aparece ao isolar as chamadas à rede atrás de uma fronteira, para que uma mudança de provedor RPC não espalhe alteração pelo sistema inteiro."
  },
  "slug": "manutenabilidade"
 },
 {
  "accent": "#581c87",
  "en": {
   "boxes": [
    [
     "Criticality",
     "damage if it fails, times the chance"
    ],
    [
     "Blast radius",
     "who gets hit when it breaks"
    ],
    [
     "Reversibility",
     "how easy it is to undo"
    ],
    [
     "Critical path",
     "where the money flows"
    ],
    [
     "The cut",
     "removing what does not pay off"
    ]
   ],
   "description": "Deciding well means treating each part of the system according to the damage it can cause, and cutting the code that does not pay for itself.",
   "mechanism": [
    "Criticality is the size of the damage if something fails, combined with the chance of it failing. Blast radius is how many people and how many other pieces are hit when something breaks: a payment webhook that fails hits 100% of sales, while a report screen used by 2 people once a month hits almost nobody. Reversibility is how easy it is to undo: changing a text is reversible in minutes, deleting customer records is not.",
    "With those three numbers on the table, the decision becomes concrete. A generic abstraction that took 3 days to build and serves 2 real cases can be cut and replaced by 40 direct lines, because the cost of maintaining it exceeds the benefit. The path that moves money gets the opposite treatment: double validation, a record of every step, and a test for every edge case, because there an error of 0.1% across 10,000 transactions means 10 customers charged wrong."
   ],
   "mistake": "Someone who does not think about criticality spends a week hardening an admin screen used by 2 people and ships the payment flow without testing what happens when the network drops halfway. Another mistake is never cutting anything out of fear, until the system becomes a museum where every change has to dodge code nobody remembers the reason for.",
   "problem": [
    "Not all code carries the same weight: a bug in a billing calculation takes money from customers, while a bug in the color of an internal report only annoys whoever reads it. Treating both with the same care wastes time on what does not matter and leaves too little care exactly where the damage is real.",
    "The other side of the problem is code nobody uses but everybody maintains. Every forgotten feature keeps demanding tests, updates, and reading time from whoever arrives next, and a system with 40% dead code becomes slow to change even in the parts that matter."
   ],
   "steps": [
    [
     "CLASSIFY",
     "Sort by damage",
     "Each part is marked by what happens if it fails today.",
     "critical: billing and login\nordinary: internal reports"
    ],
    [
     "MEASURE",
     "Count use and impact",
     "Real usage and blast radius replace opinion in the decision.",
     "report: 2 uses per month\nwebhook: 10,000 sales per month"
    ],
    [
     "CUT",
     "Remove what does not pay off",
     "The abstraction used by 2 cases becomes short, direct code.",
     "3 days of abstraction → 40 lines\nfiles removed: 7"
    ],
    [
     "PROTECT",
     "Harden the critical path",
     "The saved time goes to validation and tests where money is involved.",
     "double validation on billing\n18 edge cases tested"
    ],
    [
     "REVIEW",
     "Reassess over time",
     "What was critical may stop being so, and the cut is redone periodically.",
     "review every 3 months\ngoal: dead code below 10%"
    ]
   ],
   "title": "Decision and criticality: cutting code",
   "work": "In backend work, this decides where to put strict validation and where to accept the simple version: authentication, billing, and permissions are critical, internal reports are not. In agent systems, it decides which actions the model may execute alone and which require human confirmation before moving money or deleting data. In Solana integrations, it decides what needs on-chain confirmation and a permanent record, and what can be just a disposable read."
  },
  "paper": "#faf5ff",
  "pt": {
   "boxes": [
    [
     "Criticidade",
     "dano se falhar, vezes a chance"
    ],
    [
     "Raio de impacto",
     "quem é atingido na quebra"
    ],
    [
     "Reversibilidade",
     "facilidade de desfazer"
    ],
    [
     "Caminho crítico",
     "onde o dinheiro passa"
    ],
    [
     "Corte",
     "remover o que não se paga"
    ]
   ],
   "description": "Decidir bem é tratar cada parte do sistema conforme o dano que ela pode causar, e cortar o código que não paga o próprio custo.",
   "mechanism": [
    "Criticidade é o tamanho do dano se aquilo falhar, combinado com a chance de falhar. Raio de impacto é quantas pessoas e quantos outros trechos são atingidos quando algo quebra: um webhook de pagamento que falha atinge 100% das vendas, enquanto uma tela de relatório usada por 2 pessoas uma vez por mês atinge quase ninguém. Reversibilidade é a facilidade de desfazer: mudar um texto é reversível em minutos, apagar registros de clientes não é.",
    "Com esses três números na mesa, a decisão fica concreta. Uma abstração genérica que levou 3 dias para construir e serve a 2 casos reais pode ser cortada e substituída por 40 linhas diretas, porque o custo de mantê-la é maior que o benefício. Já o caminho que move dinheiro recebe o tratamento oposto: validação em dobro, registro de cada passo e teste para cada caso de borda, porque ali um erro de 0,1% em 10.000 transações são 10 clientes cobrados errado."
   ],
   "mistake": "Quem não pensa em criticidade gasta uma semana blindando uma tela administrativa usada por 2 pessoas e entrega o fluxo de pagamento sem testar o que acontece quando a rede cai no meio. Outro erro é nunca cortar nada por medo, até o sistema virar um museu onde cada mudança exige desviar de código que ninguém lembra por que existe.",
   "problem": [
    "Nem todo código tem o mesmo peso: um erro no cálculo de uma cobrança tira dinheiro de cliente, enquanto um erro na cor de um relatório interno só incomoda quem lê. Tratar os dois com o mesmo cuidado desperdiça tempo no que não importa e deixa faltar cuidado justamente onde o dano é real.",
    "O outro lado do problema é código que ninguém usa mas todo mundo mantém. Cada funcionalidade esquecida continua exigindo teste, atualização e leitura de quem chega novo, e um sistema com 40% de código morto fica lento de mudar mesmo nas partes que importam."
   ],
   "steps": [
    [
     "CLASSIFICAR",
     "Separar por dano",
     "Cada parte é marcada pelo que acontece se ela falhar hoje.",
     "crítico: cobrança e login\ncomum: relatórios internos"
    ],
    [
     "MEDIR",
     "Contar uso e impacto",
     "Uso real e raio de impacto substituem opinião na decisão.",
     "relatório: 2 usos por mês\nwebhook: 10.000 vendas por mês"
    ],
    [
     "CORTAR",
     "Remover o que não se paga",
     "A abstração usada por 2 casos vira código direto e curto.",
     "3 dias de abstração → 40 linhas\narquivos removidos: 7"
    ],
    [
     "PROTEGER",
     "Blindar o caminho crítico",
     "O tempo economizado vai para validação e teste onde há dinheiro.",
     "validação em dobro na cobrança\n18 casos de borda testados"
    ],
    [
     "REVISAR",
     "Reavaliar com o tempo",
     "O que era crítico pode deixar de ser, e o corte é refeito periodicamente.",
     "revisão a cada 3 meses\nmeta: código morto abaixo de 10%"
    ]
   ],
   "title": "Decisão e criticidade: cortar código",
   "work": "No backend, isso decide onde colocar validação rigorosa e onde aceitar o simples: autenticação, cobrança e permissão são críticos, relatório interno não é. Em sistemas de agentes, decide quais ações o modelo pode executar sozinho e quais exigem confirmação humana antes de mover dinheiro ou apagar dado. Em integrações com Solana, decide o que precisa de confirmação on-chain e registro permanente, e o que pode ser apenas uma leitura descartável."
  },
  "slug": "decisao-criticidade"
 },
 {
  "accent": "#1e40af",
  "en": {
   "boxes": [
    [
     "Diff",
     "what changed, line by line"
    ],
    [
     "Invariant",
     "the rule that never breaks"
    ],
    [
     "Edge case",
     "the rare but possible input"
    ],
    [
     "Failing test",
     "the break, reproduced"
    ],
    [
     "Real execution",
     "run it, do not imagine it"
    ]
   ],
   "description": "AI-generated code looks right before it is right, so reviewing it means hunting for the break, not admiring the shape.",
   "mechanism": [
    "Review starts with the diff, which is the exact list of what changed, line by line, not the summary the model wrote about its own work. Next you look for the invariant, which is the rule that must never be violated, such as 'the balance never goes negative' or 'each order is charged exactly once', and ask where the new code could violate it. An edge case is the rare but possible input: empty list, zero, maximum value, repeated call, delayed response.",
    "The fix follows the reverse order of temptation: first you write a failing test that reproduces the break with concrete numbers, such as charging the same order twice and watching the total go from 100 to 200. Only then is the code fixed, until the test passes without breaking the other 240 that already existed. Finally you run the real system, because code that never executed is just a well-formatted hypothesis."
   ],
   "mistake": "Someone who does not review pastes 200 generated lines, runs the happy path once, sees it work, and ships it. Two weeks later they discover the function charges twice when the customer double-clicks, because nobody tested the repeated call, which was exactly the case the model never thought of.",
   "problem": [
    "A language model writes fluent, well-named, well-commented code, and that fluency is exactly what hides the bug: the function handles the 3 obvious examples and breaks on the fourth, which is the empty list, the duplicated value, or the network dropping halfway. A quick reader sees beautiful text and approves it, and the defect only shows up with a real customer.",
    "There is also the confidently invented error: a library function that does not exist, a parameter with a swapped name, a security guarantee the code does not deliver. Since the text never hesitates, the reviewer has to hesitate on its behalf, and that takes method, not impression."
   ],
   "steps": [
    [
     "READ",
     "Read the whole diff",
     "Every changed line is read, ignoring the model's optimistic summary.",
     "200 lines generated\n14 touch billing and permissions"
    ],
    [
     "BREAK",
     "Hunt for the violation",
     "The question is where the invariant can fall: repetition, emptiness, delay.",
     "invariant: charge once per order\nsuspect: double click with no guard"
    ],
    [
     "PROVE",
     "Write the failing test",
     "The break becomes an automatic test with numbers, before any fix.",
     "order of 100 charged twice\nobserved total: 200"
    ],
    [
     "FIX",
     "Fix the cause",
     "The guard goes in the right place, not as a patch on the screen.",
     "idempotency key per order\nnew test: passing"
    ],
    [
     "RUN",
     "Execute everything again",
     "The full suite and the real system confirm nothing else broke.",
     "241 tests, 0 failures\nfull flow run 3 times"
    ]
   ],
   "title": "Reviewing and fixing AI code",
   "work": "In backend work, this shows up when checking whether generated code validates input, handles network errors, and never exposes one customer's data to another. In agent systems, it shows up when reviewing the tools the model can call, because an overly permissive tool becomes an open door. In Solana integrations, it shows up when checking amounts, signatures, and confirmations before any transaction goes out, since on a blockchain there is no undo."
  },
  "paper": "#eff6ff",
  "pt": {
   "boxes": [
    [
     "Diff",
     "o que mudou, linha por linha"
    ],
    [
     "Invariante",
     "a regra que nunca quebra"
    ],
    [
     "Caso de borda",
     "a entrada rara e possível"
    ],
    [
     "Teste que falha",
     "a quebra reproduzida"
    ],
    [
     "Execução real",
     "rodar, não imaginar"
    ]
   ],
   "description": "Código gerado por IA parece certo antes de estar certo, então revisá-lo é procurar a quebra, não admirar a forma.",
   "mechanism": [
    "A revisão começa pelo diff, que é a lista exata do que mudou, linha por linha, e não pelo resumo que o modelo escreveu sobre o próprio trabalho. Em seguida procura-se a invariante, que é a regra que nunca pode ser violada, como 'o saldo nunca fica negativo' ou 'cada pedido é cobrado uma única vez', e pergunta-se onde o código novo poderia violá-la. Caso de borda é a entrada rara mas possível: lista vazia, zero, valor máximo, chamada repetida, resposta atrasada.",
    "A correção segue a ordem inversa da tentação: primeiro escreve-se um teste que falha, reproduzindo a quebra com números concretos, como cobrar o mesmo pedido 2 vezes e ver o total ir de 100 para 200. Só depois o código é corrigido, até o teste passar sem quebrar os outros 240 que já existiam. Por fim roda-se o sistema de verdade, porque código que nunca executou é só uma hipótese bem formatada."
   ],
   "mistake": "Quem não revisa cola 200 linhas geradas, roda uma vez com o caminho feliz, vê funcionar e entrega. Duas semanas depois descobre que a função cobra em dobro quando o cliente clica duas vezes, porque ninguém testou a chamada repetida, que era justamente o caso que o modelo não pensou.",
   "problem": [
    "Um modelo de linguagem escreve código fluente, bem nomeado e comentado, e é exatamente essa fluência que esconde o erro: a função trata os 3 exemplos óbvios e quebra no quarto, que é a lista vazia, o valor duplicado ou a rede caindo no meio. Quem lê rápido vê um texto bonito e aprova, e o defeito só aparece com cliente real.",
    "Há também o erro inventado com confiança: uma função de biblioteca que não existe, um parâmetro com nome trocado, uma garantia de segurança que o código não entrega. Como o texto não hesita, quem revisa precisa hesitar por ele, e isso exige método, não impressão."
   ],
   "steps": [
    [
     "LER",
     "Ler o diff inteiro",
     "Cada linha alterada é lida, ignorando o resumo otimista do modelo.",
     "200 linhas geradas\n14 tocam cobrança e permissão"
    ],
    [
     "QUEBRAR",
     "Procurar a violação",
     "A pergunta é onde a invariante pode cair: repetição, vazio, atraso.",
     "invariante: cobrar 1 vez por pedido\nsuspeito: clique duplo sem trava"
    ],
    [
     "PROVAR",
     "Escrever o teste que falha",
     "A quebra vira um teste automático com números, antes de qualquer correção.",
     "pedido de 100 cobrado 2 vezes\ntotal observado: 200"
    ],
    [
     "CORRIGIR",
     "Corrigir a causa",
     "A trava entra no ponto certo, e não um remendo na tela.",
     "chave de idempotência por pedido\nteste novo: passando"
    ],
    [
     "RODAR",
     "Executar tudo de novo",
     "A suíte inteira e o sistema real confirmam que nada mais quebrou.",
     "241 testes, 0 falhas\nfluxo completo rodado 3 vezes"
    ]
   ],
   "title": "Revisar e corrigir código de IA",
   "work": "No backend, isso aparece ao conferir se o código gerado valida entrada, trata erro de rede e não expõe dado de um cliente para outro. Em sistemas de agentes, aparece ao revisar as ferramentas que o modelo pode chamar, porque uma ferramenta permissiva demais vira uma porta aberta. Em integrações com Solana, aparece ao conferir valores, assinaturas e confirmações antes de qualquer transação sair, já que na blockchain não existe desfazer."
  },
  "slug": "revisao-codigo-ia"
 },
 {
  "accent": "#9d174d",
  "en": {
   "boxes": [
    [
     "Verifiable",
     "checking costs little"
    ],
    [
     "Deterministic",
     "same input, same result"
    ],
    [
     "Sensitive data",
     "secrets never enter the prompt"
    ],
    [
     "Cost of error",
     "how much it hurts if wrong"
    ],
    [
     "Human decides",
     "where there is no undo"
    ]
   ],
   "description": "AI belongs where the result can be checked cheaply, and stays out where the error is expensive, invisible, or irreversible.",
   "mechanism": [
    "The central criterion is verifiability: how cheap it is to confirm the answer is right. Summarizing 500 lines of log and checking the summary in 2 minutes is verifiable; asking the model to compute the fee on 10,000 transactions without a checkable formula is not, because a 0.1% error slips through unnoticed and becomes a loss. Deterministic means always producing the same result for the same input, like a formula or an ordinary program, and that is what should handle money, permissions, and official records.",
    "The second criterion is the data: sensitive customer information does not go to an external service just because it is convenient, and no secret ever enters a prompt. The third is reversibility: drafts, ideas, and prototypes tolerate error because undoing is free, while deleting records, sending charges, and signing transactions do not. Putting the three together, the practical rule is simple: AI proposes and accelerates, deterministic code executes what is critical, and the human decides where the damage is irreversible."
   ],
   "mistake": "Someone who uses AI without criteria asks the model to decide on its own who can access what, and discovers the error when one customer sees another's data. The opposite mistake is banning the tool everywhere and spending 3 hours reading logs by hand to find the line that a checkable summary would show in 2 minutes.",
   "problem": [
    "Using AI for everything turns every plausible answer into a bet: the text arrives confident even when it is wrong, and whoever cannot check it ends up signing off on the error. Using it for nothing also costs, because reading, drafting, and searching tasks that would take 3 hours take 20 minutes with the model's help.",
    "The real problem, then, is not liking or disliking AI. It is knowing, task by task, how much an error costs, how much checking costs, and who answers for the result when it comes out wrong."
   ],
   "steps": [
    [
     "ASSESS",
     "Measure error and checking",
     "Before using it, estimate the cost of the error and the cost of checking.",
     "log summary: check in 2 min\nbilling fee: invisible error"
    ],
    [
     "BOUND",
     "Draw the boundary",
     "AI gets the open, interpretive part, never the critical decision.",
     "AI: propose and summarize\ncode: validate and execute"
    ],
    [
     "GENERATE",
     "Produce with the model",
     "The draft comes out fast, treated as a proposal and not as truth.",
     "500 log lines → 10-line summary\ntime: 3 h → 20 min"
    ],
    [
     "VERIFY",
     "Check against a real source",
     "The result is compared with the log, a test, or a known number.",
     "3 claims checked in the log\n1 corrected before use"
    ],
    [
     "DECIDE",
     "Human signs the irreversible",
     "Charges, deletions, and signatures go through human confirmation.",
     "irreversible actions: 100% reviewed\ndrafts: free to flow"
    ]
   ],
   "title": "Where to use AI and where not to",
   "work": "In backend work, AI helps read logs, draft tests, explain old code, and generate the first version of a route, while validation, billing, and permissions stay in ordinary, tested code. In agent systems, the model chooses the next step and interprets free text, but tools that move money or delete data require guards and confirmation. In Solana integrations, AI can assemble and explain a transaction, but deterministic code with human review is what signs it and checks amount and destination."
  },
  "paper": "#fdf2f8",
  "pt": {
   "boxes": [
    [
     "Verificável",
     "conferir custa pouco"
    ],
    [
     "Determinístico",
     "mesma entrada, mesmo resultado"
    ],
    [
     "Dado sensível",
     "segredo não entra no prompt"
    ],
    [
     "Custo do erro",
     "quanto dói se sair errado"
    ],
    [
     "Humano decide",
     "onde não há desfazer"
    ]
   ],
   "description": "IA entra onde o resultado pode ser conferido barato, e fica fora onde o erro é caro, invisível ou irreversível.",
   "mechanism": [
    "O critério central é verificabilidade: o quanto é barato confirmar que a resposta está certa. Resumir 500 linhas de log e conferir o resumo em 2 minutos é verificável; pedir ao modelo que calcule a taxa de 10.000 transações sem uma fórmula conferível não é, porque um erro de 0,1% passa despercebido e vira prejuízo. Determinístico é o que sempre produz o mesmo resultado para a mesma entrada, como uma fórmula ou um programa comum, e é isso que deve cuidar de dinheiro, permissão e registro oficial.",
    "O segundo critério é o dado: informação sensível de cliente não vai para um serviço externo só porque é conveniente, e segredo nenhum entra num prompt. O terceiro é reversibilidade: rascunho, ideia e protótipo aceitam erro porque desfazer é grátis, enquanto apagar registros, enviar cobrança e assinar transação não aceitam. Juntando os três, a regra prática fica simples: a IA propõe e acelera, o código determinístico executa o que é crítico, e o humano decide onde o dano é irreversível."
   ],
   "mistake": "Quem usa IA sem critério pede ao modelo que decida sozinho quem pode acessar o quê, e descobre o erro quando um cliente vê o dado de outro. O erro oposto é proibir a ferramenta em tudo e passar 3 horas lendo log na mão para achar a linha que um resumo conferível mostraria em 2 minutos.",
   "problem": [
    "Usar IA em tudo transforma cada resposta plausível numa aposta: o texto vem confiante mesmo quando está errado, e quem não tem como conferir acaba assinando embaixo do erro. Não usar em nada também custa, porque tarefas de leitura, rascunho e busca que levariam 3 horas passam a levar 20 minutos com ajuda do modelo.",
    "O problema real, portanto, não é gostar ou não gostar de IA. É saber, tarefa por tarefa, quanto custa o erro, quanto custa conferir e quem responde pelo resultado quando ele sai errado."
   ],
   "steps": [
    [
     "AVALIAR",
     "Medir erro e conferência",
     "Antes de usar, estima-se o custo do erro e o custo de conferir.",
     "resumo de log: conferir em 2 min\ntaxa de cobrança: erro invisível"
    ],
    [
     "DELIMITAR",
     "Desenhar a fronteira",
     "A IA recebe a parte aberta e interpretativa, nunca a decisão crítica.",
     "IA: propor e resumir\ncódigo: validar e executar"
    ],
    [
     "GERAR",
     "Produzir com o modelo",
     "O rascunho sai rápido, tratado como proposta e não como verdade.",
     "500 linhas de log → resumo de 10\ntempo: 3 h → 20 min"
    ],
    [
     "VERIFICAR",
     "Conferir com fonte real",
     "O resultado é comparado com log, teste ou número conhecido.",
     "3 afirmações conferidas no log\n1 corrigida antes de usar"
    ],
    [
     "DECIDIR",
     "Humano assina o irreversível",
     "Cobrança, exclusão e assinatura passam por confirmação humana.",
     "ações irreversíveis: 100% revisadas\nrascunhos: liberados sem trava"
    ]
   ],
   "title": "Onde usar IA e onde não usar",
   "work": "No backend, a IA ajuda a ler logs, escrever rascunhos de teste, explicar código antigo e gerar a primeira versão de uma rota, enquanto validação, cobrança e permissão ficam em código comum e testado. Em sistemas de agentes, o modelo escolhe o próximo passo e interpreta texto livre, mas as ferramentas que movem dinheiro ou apagam dado exigem trava e confirmação. Em integrações com Solana, a IA pode montar e explicar uma transação, mas quem assina e confere valor e destino é código determinístico com revisão humana."
  },
  "slug": "onde-usar-ia"
 }
];

export function getCsTopic(slug: string): CsTopic | undefined {
  return csTopics.find((t) => t.slug === slug);
}
