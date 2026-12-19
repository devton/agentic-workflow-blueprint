// Text of /docs/ and /radioactive/, in both languages. The workflow catalog is in src/data/workflows.ts.
import type { Lang } from "./copy";

const en = {
  title: "Docs · workflow-blueprint",
  description: "How workflow-blueprint works: the first blueprint, the orchestrator, template.json, the routing matrix, the nine contract sections and every bundled workflow.",
  side: {
    learn: "Learn the idea",
    start: "Start here",
    loop: "The learning loop",
    first: "Your first blueprint",
    reference: "Reference",
    skill: "SKILL.md orchestrator",
    template: "template.json",
    routing: "Routing matrix",
    sections: "Contract sections",
    glossary: "Glossary",
    workflows: "Workflows",
  },
  start: {
    kicker: "Docs",
    h1: "Pick the path that matches where you are.",
    p: "These docs are something the agent follows, not just reads. Start with the idea, then set it up, then shape it to your project.",
    paths: [
      { tag: "Understand", name: "How the agent learns", text: "The four levels, the route, do, record loop, and why lessons live in the repo.", href: "/#problem", cta: "Start reading" },
      { tag: "Set up", name: "Your first blueprint", text: "Install, say “blueprint this project” and read what it wrote.", href: "#first", cta: "Get started" },
      { tag: "Extend", name: "Write a contract by hand", text: "The nine sections, the review gate, and keeping template.json in sync.", href: "#sections", cta: "See the sections" },
    ],
  },
  first: {
    h2: "Your first blueprint",
    p: "Three steps. The agent does the writing; you answer a few questions and review the result like any pull request.",
    steps: [
      { name: "Install the meta-skill once", text: "With the skills CLI, for any agent that reads skills (Claude Code, Cursor, Codex and others). For Claude Code by hand, clone the repo into ~/.claude/skills/workflow-blueprint." },
      { name: "Ask for the notebook", text: "In the repository you want to document, say “blueprint this project”. The agent asks for a short slug, the base branch, the stack, your root doc (AGENTS.md or CLAUDE.md), the workflows you want and your hard rules." },
      { name: "Read what it wrote", text: "It writes the tree below and adds links to your root doc. Review it in a pull request: from now on every task opens only the contract it needs." },
    ],
    treeCaption: "What “blueprint this project” writes",
  },
  skill: {
    h2: "SKILL.md orchestrator",
    p: "skills/<project>/SKILL.md is the entry point, about a hundred lines. It never holds the details. It says how to classify a task, picks one workflow, and says how to close (the gate). Users call it as /<skill> <command>; the orchestrator maps the command to workflows/<command>/SKILL.md and loads only that contract.",
    points: ["What the skill is for, in a few lines", "How to classify a task and pick one workflow", "Command routing: /<skill> <command> → one contract", "The project's hard rules, as short testable bullets"],
  },
  template: {
    h2: "template.json",
    p: "A machine-readable manifest for CLIs, IDE plugins and CI. SKILL.md stays the source of truth: every command here must be a folder under workflows/ and a row in the routing matrix, and the consistency check fails if they drift.",
  },
  routing: {
    h2: "Routing matrix",
    p: "reference/routing-matrix.md is the table of contents the agent reads first. One row per kind of task, pointing to exactly one contract.",
    head: ["Task", "Command", "Contract"],
    rows: [
      ["Write or update docs from a diff", "/shop document", "workflows/document/SKILL.md"],
      ["Review the docs before merge", "/shop review", "workflows/review/SKILL.md"],
      ["Payment methods, checkout, refunds", "/shop payments", "workflows/payments/SKILL.md"],
      ["A feature end to end, learning at the end", "/shop radioactive", "workflows/radioactive/SKILL.md"],
    ],
  },
  sections: {
    h2: "Contract sections",
    p: "Every workflow contract is a markdown file with these nine sections. If one is missing or the review gate fails, the workflow fails. There is no best-effort fallback.",
  },
  glossary: {
    h2: "Glossary",
    items: [
      ["Skill", "A folder of markdown the agent can load. The blueprint is a skill that writes other skills."],
      ["Orchestrator", "skills/<project>/SKILL.md. Classifies the task and picks one workflow."],
      ["Routing matrix", "The table of contents. Maps task types and commands to one contract each."],
      ["Workflow contract", "workflows/<name>/SKILL.md with the nine required sections. One lesson per module or kind of task."],
      ["Review gate", "Pass or fail checks at the end of a contract. Failures become new invariants."],
      ["template.json", "The machine-readable manifest. Must match the workflows folder and the routing matrix."],
      ["Runbook", "An operator playbook in docs/runbooks/, for the steps a person runs."],
    ],
  },
  catalog: {
    h2: "Workflows",
    p: "The contracts bundled with the blueprint. Each page shows the real SKILL.md from the repository, so you can copy one into your project and adapt it.",
  },
};

export type DocsCopy = typeof en;

const pt: DocsCopy = {
  title: "Docs · workflow-blueprint",
  description: "Como o workflow-blueprint funciona: o primeiro blueprint, o orquestrador, o template.json, a matriz de roteamento, as nove seções do contrato e todos os workflows que vêm junto.",
  side: {
    learn: "Entender a ideia",
    start: "Comece aqui",
    loop: "O loop de aprendizado",
    first: "Seu primeiro blueprint",
    reference: "Referência",
    skill: "Orquestrador SKILL.md",
    template: "template.json",
    routing: "Matriz de roteamento",
    sections: "Seções do contrato",
    glossary: "Glossário",
    workflows: "Workflows",
  },
  start: {
    kicker: "Docs",
    h1: "Escolha o caminho de onde você está.",
    p: "Esta documentação é algo que o agente segue, não só lê. Comece pela ideia, depois instale, depois molde ao seu projeto.",
    paths: [
      { tag: "Entender", name: "Como o agente aprende", text: "Os quatro níveis, o loop rotear, fazer, registrar, e por que as lições moram no repo.", href: "/pt/#problem", cta: "Começar a ler" },
      { tag: "Instalar", name: "Seu primeiro blueprint", text: "Instale, diga “blueprint this project” e leia o que ele escreveu.", href: "#first", cta: "Começar" },
      { tag: "Estender", name: "Escrever um contrato à mão", text: "As nove seções, o review gate e como manter o template.json em dia.", href: "#sections", cta: "Ver as seções" },
    ],
  },
  first: {
    h2: "Seu primeiro blueprint",
    p: "Três passos. Quem escreve é o agente; você responde umas perguntas e revisa o resultado como qualquer pull request.",
    steps: [
      { name: "Instale a meta-skill uma vez", text: "Com a CLI de skills, para qualquer agente que lê skills (Claude Code, Cursor, Codex e outros). No Claude Code à mão, clone o repo em ~/.claude/skills/workflow-blueprint." },
      { name: "Peça o caderno", text: "No repositório que você quer documentar, diga “blueprint this project”. O agente pergunta um slug curto, o branch base, a stack, o doc raiz (AGENTS.md ou CLAUDE.md), os workflows que você quer e as regras duras." },
      { name: "Leia o que ele escreveu", text: "Ele escreve a árvore abaixo e põe links no doc raiz. Revise num pull request: daqui pra frente cada tarefa abre só o contrato de que precisa." },
    ],
    treeCaption: "O que o “blueprint this project” escreve",
  },
  skill: {
    h2: "Orquestrador SKILL.md",
    p: "skills/<projeto>/SKILL.md é a porta de entrada, umas cem linhas. Ele nunca guarda os detalhes. Diz como classificar a tarefa, escolhe um workflow e diz como fechar (o gate). Quem usa chama /<skill> <comando>; o orquestrador liga o comando a workflows/<comando>/SKILL.md e carrega só esse contrato.",
    points: ["Para que serve a skill, em poucas linhas", "Como classificar a tarefa e escolher um workflow", "Roteamento de comandos: /<skill> <comando> → um contrato", "As regras duras do projeto, em itens curtos e testáveis"],
  },
  template: {
    h2: "template.json",
    p: "Um manifesto legível por máquina, para CLIs, plugins de IDE e CI. O SKILL.md continua sendo a fonte da verdade: cada comando aqui precisa ser uma pasta em workflows/ e uma linha na matriz de roteamento, e a checagem de consistência falha se eles se desencontram.",
  },
  routing: {
    h2: "Matriz de roteamento",
    p: "reference/routing-matrix.md é o índice que o agente lê primeiro. Uma linha por tipo de tarefa, apontando para exatamente um contrato.",
    head: ["Tarefa", "Comando", "Contrato"],
    rows: [
      ["Escrever ou atualizar docs a partir de um diff", "/shop document", "workflows/document/SKILL.md"],
      ["Revisar as docs antes do merge", "/shop review", "workflows/review/SKILL.md"],
      ["Meios de pagamento, checkout, reembolso", "/shop payments", "workflows/payments/SKILL.md"],
      ["Uma feature de ponta a ponta, aprendendo no fim", "/shop radioactive", "workflows/radioactive/SKILL.md"],
    ],
  },
  sections: {
    h2: "Seções do contrato",
    p: "Todo contrato de workflow é um arquivo markdown com estas nove seções. Se falta uma ou o review gate falha, o workflow falha. Não existe “fiz o que deu”.",
  },
  glossary: {
    h2: "Glossário",
    items: [
      ["Skill", "Uma pasta de markdown que o agente pode carregar. O blueprint é uma skill que escreve outras skills."],
      ["Orquestrador", "skills/<projeto>/SKILL.md. Classifica a tarefa e escolhe um workflow."],
      ["Matriz de roteamento", "O índice. Liga tipos de tarefa e comandos a um contrato cada."],
      ["Contrato de workflow", "workflows/<nome>/SKILL.md com as nove seções obrigatórias. Uma lição por módulo ou tipo de tarefa."],
      ["Review gate", "Checagens de passa ou falha no fim do contrato. Falhas viram invariantes novas."],
      ["template.json", "O manifesto legível por máquina. Precisa bater com a pasta de workflows e com a matriz de roteamento."],
      ["Runbook", "Um roteiro de operação em docs/runbooks/, para os passos que uma pessoa executa."],
    ],
  },
  catalog: {
    h2: "Workflows",
    p: "Os contratos que vêm com o blueprint. Cada página mostra o SKILL.md de verdade do repositório (em inglês), então dá para copiar um para o seu projeto e adaptar.",
  },
};

export const docs: Record<Lang, DocsCopy> = { en, pt };

const radEn = {
  title: "radioactive · workflow-blueprint",
  description: "radioactive: a full development cycle in eleven gated phases. The last ones write what the run learned into permanent contracts.",
  kicker: "Workflow · full lifecycle",
  lede: "A full development cycle with eleven gates. Unproven output “decays” phase by phase until it is tested, reviewed and documented. The last phases turn what the agent learned into permanent contracts.",
  pipeline: {
    kicker: "The pipeline · classic",
    h2: "Eleven phases. The last two are where it learns.",
    legend: ["Still unproven", "Knowledge written back to skills/", "Only for UI work"],
  },
  phases: [
    ["Classify & init", "pick the task type, branch"],
    ["Discover", "Socratic questions, wait for answers"],
    ["UX design", "only for UI work"],
    ["Plan", "task breakdown, approved by you"],
    ["Blueprint", "the task as a contract"],
    ["Execute", "write the change"],
    ["Tests", "specs pass 100%"],
    ["Review", "severity-ranked findings"],
    ["Fix loop", "fix and re-review, up to 3×"],
    ["Blueprints", "discoveries become rules"],
    ["Changelog", "what changed and why"],
  ],
  p10: {
    kicker: "Phase 10, up close",
    h2: "“The agent learned something. Make it permanent.”",
    p: "A review finding fixed once is luck. A review finding written into the contract is never made again. Phase 10 opens the contracts this run used and adds what the run taught.",
  },
  variant: {
    kicker: "Variant · embed-aihero-radioactive",
    h2: "14 phases, for when rigor matters more than speed.",
    p: "Adds Socratic grilling, domain modeling, research and a prototype before any code, with six AI Hero skills by Matt Pocock. Each extra phase gates the next.",
  },
  aiphases: [
    ["Classify & wayfind", "project skill first, then wayfinder"],
    ["Grilling", "Socratic questions, decision log"],
    ["Domain modeling", "entities, keys, state machines"],
    ["Research", "spikes, dependencies, APIs"],
    ["Prototype", "proof of concept for risky logic"],
    ["UX design", "only for UI work"],
    ["To-spec", "findings become the task spec"],
    ["Blueprint", "the feature as a contract"],
    ["Execute", "write the change"],
    ["Tests", "specs pass 100%"],
    ["Review", "severity-ranked findings"],
    ["Fix loop", "up to 3×"],
    ["Blueprints", "discoveries become rules"],
    ["Changelog", "release notes"],
  ],
  facts: [
    ["Six AI Hero skills", "wayfinder, grilling, research, domain-modeling, to-spec, prototype. Each one is loaded only in its phase."],
    ["Learning still comes last", "Phase 13 writes what the run found into the project skills and contracts, and 14 closes the changelog."],
    ["When to use it", "New features, fuzzy scope, unfamiliar domains: wherever a wrong first step costs more than the extra rigor."],
  ],
  keep: [
    ["What you get every run", "A task spec, a walkthrough, a commit and changelog notes."],
    ["What you keep for good", "A reusable workflow contract and updated project skills. The next runs load them instead of starting over."],
    ["Classic or embed-aihero", "Classic: 11 phases, fast, for daily work. Embed-aihero: 14 phases, more research and domain modeling, for new features."],
  ],
  contract: "Read the contract",
};

export type RadCopy = typeof radEn;

const radPt: RadCopy = {
  title: "radioactive · workflow-blueprint",
  description: "radioactive: um ciclo de desenvolvimento completo em onze fases com gate. As últimas escrevem o que a run aprendeu em contratos permanentes.",
  kicker: "Workflow · ciclo completo",
  lede: "Um ciclo de desenvolvimento completo com onze gates. O que ainda não foi provado “decai” fase a fase até estar testado, revisado e documentado. As últimas fases transformam o que o agente aprendeu em contratos permanentes.",
  pipeline: {
    kicker: "O pipeline · clássico",
    h2: "Onze fases. As duas últimas são onde ele aprende.",
    legend: ["Ainda sem prova", "Conhecimento escrito de volta em skills/", "Só para trabalho de UI"],
  },
  phases: [
    ["Classificar e iniciar", "tipo de tarefa, branch"],
    ["Descobrir", "perguntas socráticas, espera respostas"],
    ["Design de UX", "só para trabalho de UI"],
    ["Planejar", "quebra em tarefas, aprovada por você"],
    ["Blueprint", "a tarefa vira contrato"],
    ["Executar", "escreve a mudança"],
    ["Testes", "specs passam 100%"],
    ["Revisão", "achados por severidade"],
    ["Loop de correção", "corrige e revisa de novo, até 3×"],
    ["Blueprints", "descobertas viram regras"],
    ["Changelog", "o que mudou e por quê"],
  ],
  p10: {
    kicker: "A fase 10 de perto",
    h2: "“O agente aprendeu algo. Torne isso permanente.”",
    p: "Um achado de revisão corrigido uma vez é sorte. Um achado escrito no contrato nunca mais se repete. A fase 10 abre os contratos que a run usou e acrescenta o que ela ensinou.",
  },
  variant: {
    kicker: "Variante · embed-aihero-radioactive",
    h2: "14 fases, para quando rigor importa mais que velocidade.",
    p: "Acrescenta grilling socrático, modelagem de domínio, pesquisa e protótipo antes de qualquer código, com seis skills do AI Hero, do Matt Pocock. Cada fase extra é gate da próxima.",
  },
  aiphases: [
    ["Classificar e se achar", "skill do projeto primeiro, depois wayfinder"],
    ["Grilling", "perguntas socráticas, log de decisões"],
    ["Modelagem de domínio", "entidades, chaves, máquinas de estado"],
    ["Pesquisa", "spikes, dependências, APIs"],
    ["Protótipo", "prova de conceito para lógica arriscada"],
    ["Design de UX", "só para trabalho de UI"],
    ["To-spec", "os achados viram a spec da tarefa"],
    ["Blueprint", "a feature vira contrato"],
    ["Executar", "escreve a mudança"],
    ["Testes", "specs passam 100%"],
    ["Revisão", "achados por severidade"],
    ["Loop de correção", "até 3×"],
    ["Blueprints", "descobertas viram regras"],
    ["Changelog", "notas de release"],
  ],
  facts: [
    ["Seis skills do AI Hero", "wayfinder, grilling, research, domain-modeling, to-spec, prototype. Cada uma é carregada só na sua fase."],
    ["O aprendizado continua no fim", "A fase 13 escreve o que a run descobriu nas skills e contratos do projeto, e a 14 fecha o changelog."],
    ["Quando usar", "Features novas, escopo nebuloso, domínio desconhecido: onde um primeiro passo errado custa mais que o rigor extra."],
  ],
  keep: [
    ["O que você recebe a cada run", "Uma spec da tarefa, um walkthrough, um commit e notas de changelog."],
    ["O que fica para sempre", "Um contrato de workflow reutilizável e as skills do projeto atualizadas. As próximas runs carregam isso em vez de começar do zero."],
    ["Clássico ou embed-aihero", "Clássico: 11 fases, rápido, para o dia a dia. Embed-aihero: 14 fases, mais pesquisa e modelagem de domínio, para features novas."],
  ],
  contract: "Ler o contrato",
};

export const radioactive: Record<Lang, RadCopy> = { en: radEn, pt: radPt };
