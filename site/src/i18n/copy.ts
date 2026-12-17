// Every word of the home page, in both languages. The layout and the diagrams
// live in src/components/Home.astro; only text lives here.

export type Lang = "en" | "pt";

export const install = "npx skills add devton/agentic-workflow-blueprint";
export const repo = "https://github.com/devton/agentic-workflow-blueprint";
export const post = {
  en: "https://www.tonlandia.com/en/concepts/agentic-workflow-blueprint.html",
  pt: "https://www.tonlandia.com/concepts/agentic-workflow-blueprint.html",
};

type Run = {
  label: string;
  said: string;
  wf: number;
  rules: number;
  q: number;
  learned: string;
  // [line of the skills/ tree, "new" | "dim" | ""]
  tree: [string, string][];
};

const runTrees: [string, string][][] = [
  [["skills/shop/", ""], ["├─ SKILL.md", "new"], ["├─ reference/routing-matrix.md", "new"], ["└─ workflows/", ""], ["   ├─ document/", "new"], ["   ├─ review/", "new"], ["   └─ radioactive/", "new"]],
  [["skills/shop/", ""], ["├─ SKILL.md", "dim"], ["├─ reference/routing-matrix.md", "dim"], ["└─ workflows/", ""], ["   ├─ document/", "dim"], ["   ├─ review/", "dim"], ["   ├─ radioactive/", "dim"], ["   └─ payments/       + cents rule", "new"]],
  [["skills/shop/", ""], ["├─ SKILL.md", "dim"], ["├─ reference/routing-matrix.md  + pix", "new"], ["└─ workflows/", ""], ["   ├─ document/", "dim"], ["   ├─ review/", "dim"], ["   ├─ radioactive/", "dim"], ["   ├─ payments/       + webhook retries", "new"], ["   └─ notifications/", "new"]],
  [["skills/shop/", ""], ["├─ SKILL.md", "dim"], ["├─ reference/routing-matrix.md", "dim"], ["└─ workflows/", ""], ["   ├─ document/ review/ radioactive/", "dim"], ["   ├─ payments/       6 rules", "new"], ["   ├─ notifications/  3 rules", "new"], ["   ├─ catalog/        2 rules", "new"], ["   ├─ auth/           2 rules", "new"], ["   ├─ search/         1 rule", "new"], ["   └─ infra/", "new"]],
];

const en = {
  htmlLang: "en",
  title: "workflow-blueprint · Teach your agent how to learn your project",
  description:
    "A meta-skill for coding agents: your agent writes its own skills for each part of your codebase and corrects them after every job.",
  nav: { loop: "How it learns", contract: "The contract", start: "Get started", github: "GitHub", theme: "Switch light and dark theme" },
  hero: {
    eyebrow: "A meta-skill for coding agents",
    h1a: "Don't teach your agent",
    strike: "the task",
    h1b: "Teach it how to learn your project.",
    lede:
      "Your agent forgets everything between sessions. workflow-blueprint teaches it to keep its own notebook: one small skill per part of your codebase, opened only when needed, and corrected after every job.",
    copy: "Copy",
    copied: "Copied",
    see: "See how it learns",
    art: "A blueprint board: a task goes from intake to a router, which sends it to the right agent or to a contract, and every path ends in done.",
  },
  problem: {
    kicker: "The problem",
    h2: "Every session, your agent starts from zero.",
    p: "Think of a brilliant new colleague who wakes up every morning with no memory of yesterday. There are four ways to work with them.",
    levels: [
      { n: "1", name: "Explain it every time", text: "You paste context into every prompt. It works until you forget a rule.", who: "You are the memory.", cost: "Costs your time, every task." },
      { n: "2", name: "Write one giant manual", text: "A 500-line AGENTS.md. The agent reads all of it for every task, and the one rule that matters gets buried.", who: "One file is the memory.", cost: "Costs tokens and focus." },
      { n: "3", name: "Teach it to keep a notebook", text: "The agent writes one short contract per module and a table of contents. For each task it opens only the right page.", who: "The agent writes the memory.", cost: "Costs one setup prompt.", tag: "blueprint" },
      { n: "4", name: "Let the notebook correct itself", text: "After every job, what went wrong in review becomes a new rule in the contract. Run ten is better than run one.", who: "The agent improves the memory.", cost: "Costs nothing, it is a phase.", tag: "radioactive" },
    ],
  },
  loop: {
    kicker: "How it learns",
    h2: "Three verbs, repeated on every task.",
    steps: [
      { name: "Route", text: "The agent reads a short table of contents (the routing matrix), decides what kind of task this is, and opens only that contract. A bug fix never loads your infra docs." },
      { name: "Do", text: "It follows the contract step by step and has to pass the review gate at the end. No gate, no “done”." },
      { name: "Record", text: "Whatever it found out or got wrong goes back into the contract as a rule, a trigger or a new workflow. This is what makes the next run better." },
    ],
    diagram: {
      notebook: "skills/",
      notebookSub: "the notebook",
      route: "Route",
      routeSub: "opens one page",
      do: "Do",
      doSub: "passes the gate",
      record: "Record",
      recordSub: "writes the lesson",
      next: "next task starts smarter",
      caption: "The learning loop. The model never changes; the notebook in your repo does.",
    },
  },
  runs: {
    kicker: "Watch it grow",
    h2: "The same agent on run 1 and on run 10.",
    p: "Click through the runs of an example online shop. The model never changes. The notebook does.",
    said: "You said",
    learned: "What it learned",
    metrics: { wf: "workflow contracts", rules: "rules learned from review", q: "questions it had to ask you" },
    note: "Illustrative example. The numbers show the shape of the effect, not a benchmark.",
    list: [
      { label: "Run 1", said: "blueprint this project.", wf: 3, rules: 0, q: 5, learned: "It asks for your stack and hard rules, then writes the entry skill, the routing matrix and the first contracts." },
      { label: "Run 2", said: "add a refund button to checkout.", wf: 4, rules: 1, q: 2, learned: "Review caught float rounding on refunds. The record step wrote a payments contract with the rule “amounts are integers in cents”." },
      { label: "Run 3", said: "add pix as a payment method.", wf: 5, rules: 3, q: 1, learned: "The router opened only payments/. The cents rule held, so review passed on the first try. A webhook retry rule was added." },
      { label: "Run 10", said: "add installments to pix.", wf: 9, rules: 14, q: 0, learned: "Nine contracts and fourteen rules from past reviews. For payment work it no longer needs to ask you anything." },
    ].map((r, i) => ({ ...r, tree: runTrees[i] })) as Run[],
  },
  contract: {
    kicker: "What a lesson looks like",
    h2: "Each contract answers nine plain questions.",
    p: "A workflow contract is a markdown file. If a section is missing or the gate fails, the workflow fails. There is no best-effort fallback.",
    file: "skills/shop/workflows/payments/SKILL.md",
    rev: "rev 3",
    learnedNote: "learned in review, run 2",
    sections: [
      ["Goal", "What are we doing?", "One sentence the agent can check its result against."],
      ["Scope", "Where may I touch?", "Folders and modules in bounds, and the ones that are not."],
      ["Triggers", "When do I open this page?", "The phrases and task types that route here."],
      ["Inputs", "What do I need first?", "Files, tickets or answers required before starting."],
      ["Invariants", "What must never break?", "The rules learned so far. This list grows the most."],
      ["Procedure", "What are the steps?", "A fixed sequence, so two runs do the same thing."],
      ["Outputs", "What do I hand over?", "The files, diff or notes the next step expects."],
      ["Review gate", "How do I know I'm done?", "Pass or fail checks. Failing here feeds the next lesson."],
      ["References", "Where do I read more?", "Links back to the project skill and to deeper docs, never copies of them."],
    ],
  },
  why: {
    kicker: "Why it works with any model",
    h2: "Contracts change. Weights don't need to.",
    model: { name: "Learning in the model", items: ["Needs fine-tuning or a vendor feature", "You can't read what it learned", "Lost when you switch models"] },
    repo: { name: "Learning in the repo", items: ["Plain markdown, reviewed in a pull request", "You can read, edit or delete any lesson", "Works with Claude, Codex, Cursor or the next one"] },
  },
  start: {
    kicker: "Get started",
    h2: "Teach it once. It keeps learning.",
    steps: [
      { name: "Install the meta-skill", code: install, text: "Adds the blueprint to your agent's skills." },
      { name: "Ask for the notebook", code: "blueprint this project.", text: "It asks for your stack and hard rules, then writes skills/<project>/ and wires AGENTS.md." },
      { name: "Work normally", code: "/shop radioactive \"add pix payments\"", text: "Each finished task ends by updating the contracts it used." },
    ],
    more: "Why this skill exists and how it is used day to day:",
    postLabel: "the long read on tonlandia",
  },
  footer: { by: "Open source, MIT. Made by", other: "Português" },
};

export type Copy = typeof en;

const pt: Copy = {
  htmlLang: "pt-BR",
  title: "workflow-blueprint · Ensine seu agente a aprender o seu projeto",
  description:
    "Uma meta-skill para agentes de código: o agente escreve as próprias skills de cada parte do código e corrige depois de cada trabalho.",
  nav: { loop: "Como aprende", contract: "O contrato", start: "Começar", github: "GitHub", theme: "Alternar tema claro e escuro" },
  hero: {
    eyebrow: "Uma meta-skill para agentes de código",
    h1a: "Não ensine ao seu agente",
    strike: "a tarefa",
    h1b: "Ensine ele a aprender o seu projeto.",
    lede:
      "Seu agente esquece tudo entre uma sessão e outra. O workflow-blueprint ensina ele a manter o próprio caderno: uma skill pequena por parte do código, aberta só quando precisa, e corrigida depois de cada trabalho.",
    copy: "Copiar",
    copied: "Copiado",
    see: "Ver como ele aprende",
    art: "Um quadro de blueprint: a tarefa entra, passa por um roteador que manda para o agente certo ou para um contrato, e todo caminho termina em pronto.",
  },
  problem: {
    kicker: "O problema",
    h2: "A cada sessão, seu agente começa do zero.",
    p: "Pense num colega brilhante que acorda toda manhã sem lembrar de ontem. Existem quatro jeitos de trabalhar com ele.",
    levels: [
      { n: "1", name: "Explicar toda vez", text: "Você cola o contexto em cada prompt. Funciona até você esquecer uma regra.", who: "Você é a memória.", cost: "Custa seu tempo, em toda tarefa." },
      { n: "2", name: "Escrever um manual gigante", text: "Um AGENTS.md de 500 linhas. O agente lê tudo em toda tarefa, e a regra que importa fica enterrada.", who: "Um arquivo é a memória.", cost: "Custa tokens e foco." },
      { n: "3", name: "Ensinar a manter um caderno", text: "O agente escreve um contrato curto por módulo e um índice. Em cada tarefa ele abre só a página certa.", who: "O agente escreve a memória.", cost: "Custa um prompt de setup.", tag: "blueprint" },
      { n: "4", name: "Deixar o caderno se corrigir", text: "Depois de cada trabalho, o que deu errado na revisão vira regra nova no contrato. A décima run é melhor que a primeira.", who: "O agente melhora a memória.", cost: "Não custa nada, é uma fase.", tag: "radioactive" },
    ],
  },
  loop: {
    kicker: "Como aprende",
    h2: "Três verbos, repetidos em toda tarefa.",
    steps: [
      { name: "Rotear", text: "O agente lê um índice curto (a matriz de roteamento), decide que tipo de tarefa é e abre só aquele contrato. Um bug fix nunca carrega a documentação de infra." },
      { name: "Fazer", text: "Ele segue o contrato passo a passo e precisa passar no review gate no fim. Sem gate, sem “pronto”." },
      { name: "Registrar", text: "O que ele descobriu ou errou volta para o contrato como regra, gatilho ou workflow novo. É isso que deixa a próxima run melhor." },
    ],
    diagram: {
      notebook: "skills/",
      notebookSub: "o caderno",
      route: "Rotear",
      routeSub: "abre uma página",
      do: "Fazer",
      doSub: "passa no gate",
      record: "Registrar",
      recordSub: "escreve a lição",
      next: "a próxima tarefa começa sabendo mais",
      caption: "O loop de aprendizado. O modelo não muda; o caderno no seu repo muda.",
    },
  },
  runs: {
    kicker: "Veja crescer",
    h2: "O mesmo agente na run 1 e na run 10.",
    p: "Clique nas runs de uma loja online de exemplo. O modelo não muda. O caderno muda.",
    said: "Você disse",
    learned: "O que ele aprendeu",
    metrics: { wf: "contratos de workflow", rules: "regras aprendidas na revisão", q: "perguntas que precisou fazer" },
    note: "Exemplo ilustrativo. Os números mostram o formato do efeito, não são benchmark.",
    list: [
      { label: "Run 1", said: "blueprint this project.", wf: 3, rules: 0, q: 5, learned: "Ele pergunta sua stack e as regras que não podem quebrar, e escreve a skill de entrada, a matriz de roteamento e os primeiros contratos." },
      { label: "Run 2", said: "add a refund button to checkout.", wf: 4, rules: 1, q: 2, learned: "A revisão pegou arredondamento de float no reembolso. O passo de registrar escreveu um contrato de pagamentos com a regra “valores são inteiros em centavos”." },
      { label: "Run 3", said: "add pix as a payment method.", wf: 5, rules: 3, q: 1, learned: "O roteador abriu só payments/. A regra dos centavos segurou, e a revisão passou de primeira. Entrou uma regra de retry de webhook." },
      { label: "Run 10", said: "add installments to pix.", wf: 9, rules: 14, q: 0, learned: "Nove contratos e catorze regras de revisões passadas. Para mexer em pagamentos ele não precisa mais te perguntar nada." },
    ].map((r, i) => ({ ...r, tree: runTrees[i] })) as Run[],
  },
  contract: {
    kicker: "Como é uma lição",
    h2: "Cada contrato responde nove perguntas simples.",
    p: "Um contrato de workflow é um arquivo markdown. Se falta uma seção ou o gate falha, o workflow falha. Não existe “fiz o que deu”.",
    file: "skills/shop/workflows/payments/SKILL.md",
    rev: "rev 3",
    learnedNote: "aprendido na revisão, run 2",
    sections: [
      ["Goal", "O que estamos fazendo?", "Uma frase contra a qual o agente confere o resultado."],
      ["Scope", "Onde posso mexer?", "Pastas e módulos dentro do escopo, e os que estão fora."],
      ["Triggers", "Quando abro esta página?", "As frases e os tipos de tarefa que caem aqui."],
      ["Inputs", "Do que preciso antes?", "Arquivos, tickets ou respostas exigidos antes de começar."],
      ["Invariants", "O que nunca pode quebrar?", "As regras aprendidas até agora. É a lista que mais cresce."],
      ["Procedure", "Quais são os passos?", "Uma sequência fixa, para duas runs fazerem a mesma coisa."],
      ["Outputs", "O que eu entrego?", "Os arquivos, o diff ou as notas que o próximo passo espera."],
      ["Review gate", "Como sei que terminei?", "Checagens de passa ou falha. Falhar aqui alimenta a próxima lição."],
      ["References", "Onde leio mais?", "Links de volta para a skill do projeto e para docs mais fundas, nunca cópias delas."],
    ],
  },
  why: {
    kicker: "Por que funciona com qualquer modelo",
    h2: "Os contratos mudam. Os pesos não precisam mudar.",
    model: { name: "Aprender no modelo", items: ["Precisa de fine-tuning ou de um recurso do fornecedor", "Você não consegue ler o que ele aprendeu", "Some quando você troca de modelo"] },
    repo: { name: "Aprender no repo", items: ["Markdown puro, revisado num pull request", "Você lê, edita ou apaga qualquer lição", "Funciona com Claude, Codex, Cursor ou o próximo"] },
  },
  start: {
    kicker: "Começar",
    h2: "Ensine uma vez. Ele continua aprendendo.",
    steps: [
      { name: "Instale a meta-skill", code: install, text: "Adiciona o blueprint às skills do seu agente." },
      { name: "Peça o caderno", code: "blueprint this project.", text: "Ele pergunta sua stack e as regras duras, escreve skills/<projeto>/ e liga no AGENTS.md." },
      { name: "Trabalhe normalmente", code: "/shop radioactive \"add pix payments\"", text: "Toda tarefa terminada acaba atualizando os contratos que usou." },
    ],
    more: "Por que essa skill existe e como ela é usada no dia a dia:",
    postLabel: "o texto longo na tonlandia",
  },
  footer: { by: "Código aberto, MIT. Feito por", other: "English" },
};

export const copy: Record<Lang, Copy> = { en, pt };
