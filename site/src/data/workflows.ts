// The workflow catalog: the bundled contracts in ../workflows, grouped for the docs.
// Each page under /workflows/<id>/ renders the real SKILL.md from the repo at build time,
// so the site can't drift from the contracts. Only the grouping and the one-line blurbs live here.
// A workflow folder that is not listed here fails the build (see workflowCheck below).
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";
import type { Lang } from "../i18n/copy";

type Blurb = Record<Lang, string>;
type Entry = { id: string; blurb: Blurb };
type Category = { id: string; name: Blurb; items: Entry[] };

export const categories: Category[] = [
  {
    id: "full-lifecycle",
    name: { en: "Full lifecycle", pt: "Ciclo completo" },
    items: [
      { id: "radioactive", blurb: { en: "11-phase dev cycle. Each run ends by writing what it learned into permanent contracts.", pt: "Ciclo de dev em 11 fases. Cada run termina escrevendo o que aprendeu em contratos permanentes." } },
      { id: "embed-aihero-radioactive", blurb: { en: "14-phase variant with grilling, domain modeling, research spikes and prototyping.", pt: "Variante em 14 fases, com grilling, modelagem de domínio, spikes de pesquisa e protótipo." } },
      { id: "plan-writing", blurb: { en: "Turn a vague request into a structured, evidence-backed plan.", pt: "Transforma um pedido vago num plano estruturado e apoiado em evidência." } },
      { id: "plan-to-blueprint", blurb: { en: "Turn a technical plan into an entry skill, routing, contracts and runbook links.", pt: "Transforma um plano técnico em skill de entrada, roteamento, contratos e links de runbook." } },
      { id: "brainstorming", blurb: { en: "Socratic questions that surface constraints before building.", pt: "Perguntas socráticas que trazem as restrições à tona antes de construir." } },
    ],
  },
  {
    id: "code-quality",
    name: { en: "Code quality", pt: "Qualidade de código" },
    items: [
      { id: "thermo-nuclear-code-quality-review", blurb: { en: "Very strict maintainability review: abstractions, coupling, naming.", pt: "Revisão de manutenibilidade bem rígida: abstrações, acoplamento, nomes." } },
      { id: "thermo-fix", blurb: { en: "Review the changed files, apply every fix, verify the build, up to 3 cycles.", pt: "Revisa os arquivos alterados, aplica cada correção e verifica o build, até 3 ciclos." } },
      { id: "review", blurb: { en: "Review documentation quality and correctness with pass/fail criteria.", pt: "Revisa qualidade e correção da documentação com critérios de passa ou falha." } },
    ],
  },
  {
    id: "documentation",
    name: { en: "Documentation", pt: "Documentação" },
    items: [
      { id: "document", blurb: { en: "Read the code and the diff, write the docs. Evidence first.", pt: "Lê o código e o diff, escreve a documentação. Evidência primeiro." } },
      { id: "c4-architecture", blurb: { en: "C4 model architecture docs with Mermaid diagrams.", pt: "Documentação de arquitetura no modelo C4, com diagramas Mermaid." } },
      { id: "changelog", blurb: { en: "A short changelog entry once the docs review passes.", pt: "Uma entrada curta de changelog depois que a revisão da documentação passa." } },
      { id: "changelog-generator", blurb: { en: "Customer-facing release notes from commits and PR diffs.", pt: "Notas de release para o cliente a partir de commits e diffs de PR." } },
    ],
  },
  {
    id: "project-management",
    name: { en: "Project management", pt: "Gestão de projeto" },
    items: [
      { id: "linear", blurb: { en: "Turn a plan into a tracked Linear project through the Linear MCP server.", pt: "Transforma um plano num projeto acompanhado no Linear, pelo MCP do Linear." } },
      { id: "mcp-linear-planner", blurb: { en: "Break work into Linear issues through MCP.", pt: "Quebra o trabalho em issues do Linear via MCP." } },
      { id: "mcp-linear-sync", blurb: { en: "Two-way sync between local state and Linear.", pt: "Sincronização nos dois sentidos entre o estado local e o Linear." } },
    ],
  },
  {
    id: "infrastructure",
    name: { en: "Infrastructure", pt: "Infraestrutura" },
    items: [
      { id: "iac", blurb: { en: "Terraform/OpenTofu plan and apply with policy gates and drift checks.", pt: "Plan e apply de Terraform/OpenTofu com gates de política e checagem de drift." } },
      { id: "infra-operations", blurb: { en: "Infra changes with evidence and incident-safe handoffs.", pt: "Mudanças de infra com evidência e passagem de bastão segura para incidentes." } },
      { id: "network-engineering", blurb: { en: "Network changes with design evidence, validation and rollback ready.", pt: "Mudanças de rede com evidência de desenho, validação e rollback pronto." } },
      { id: "os-platform", blurb: { en: "OS baseline, hardening and patching with health checks you can verify.", pt: "Baseline, hardening e patch de sistema operacional com checagens verificáveis." } },
      { id: "implementing-syslog-centralization-with-rsyslog", blurb: { en: "Central syslog with rsyslog: TLS transport, structured routing.", pt: "Syslog central com rsyslog: transporte TLS, roteamento estruturado." } },
    ],
  },
  {
    id: "security",
    name: { en: "Security", pt: "Segurança" },
    items: [
      { id: "implementing-devsecops-security-scanning", blurb: { en: "A DevSecOps pipeline: secrets, SAST, SCA and container scans in CI/CD.", pt: "Pipeline DevSecOps: secrets, SAST, SCA e scan de container no CI/CD." } },
      { id: "scanning-docker-images-with-trivy", blurb: { en: "Image CVEs, misconfigurations, secrets and SBOM with Trivy.", pt: "CVEs de imagem, configurações erradas, secrets e SBOM com Trivy." } },
      { id: "scanning-containers-with-trivy-in-cicd", blurb: { en: "A Trivy gate in CI/CD that blocks vulnerable images.", pt: "Um gate do Trivy no CI/CD que barra imagens vulneráveis." } },
      { id: "performing-container-security-scanning-with-trivy", blurb: { en: "Trivy across images, filesystems and config files.", pt: "Trivy em imagens, sistemas de arquivos e arquivos de configuração." } },
      { id: "performing-container-image-hardening", blurb: { en: "Smaller attack surface: non-root, immutable runtime.", pt: "Menos superfície de ataque: sem root, runtime imutável." } },
      { id: "securing-container-registry-images", blurb: { en: "Registry gates: scanning, signing, SBOM traceability.", pt: "Gates no registry: scan, assinatura, rastreio de SBOM." } },
      { id: "scanning-kubernetes-manifests-with-kubesec", blurb: { en: "Kubesec checks of workload configs against thresholds.", pt: "Kubesec nos manifests dos workloads, com limites de política." } },
      { id: "implementing-pod-security-admission-controller", blurb: { en: "Pod Security Admission rollout: audit, warn, enforce.", pt: "Rollout do Pod Security Admission: audit, warn, enforce." } },
      { id: "implementing-network-policies-for-kubernetes", blurb: { en: "Zero-trust NetworkPolicies with repeatable validation.", pt: "NetworkPolicies zero-trust com validação repetível." } },
      { id: "implementing-rbac-hardening-for-kubernetes", blurb: { en: "Least-privilege RBAC, less cluster-admin, access audits.", pt: "RBAC de menor privilégio, menos cluster-admin, auditoria de acesso." } },
      { id: "securing-kubernetes-on-cloud", blurb: { en: "Harden EKS, AKS and GKE: pod security, workload identity, segmentation.", pt: "Endurece EKS, AKS e GKE: pod security, workload identity, segmentação." } },
      { id: "performing-kubernetes-cis-benchmark-with-kube-bench", blurb: { en: "CIS benchmark with kube-bench, fixes ranked by priority.", pt: "Benchmark CIS com kube-bench, correções por prioridade." } },
      { id: "analyzing-kubernetes-audit-logs", blurb: { en: "Audit logs: privilege escalation, secret access, lateral movement.", pt: "Logs de auditoria: escalada de privilégio, acesso a secrets, movimento lateral." } },
      { id: "securing-aws-iam-permissions", blurb: { en: "Least-privilege IAM, boundary guardrails, fewer risky keys.", pt: "IAM de menor privilégio, guardrails de boundary, menos chaves arriscadas." } },
      { id: "remediating-s3-bucket-misconfiguration", blurb: { en: "Fix S3 exposure findings and add preventive controls.", pt: "Corrige exposição de S3 e põe controles preventivos." } },
      { id: "securing-github-actions-workflows", blurb: { en: "Harden Actions: SHA pinning, least-privilege permissions.", pt: "Endurece Actions: pin por SHA, permissões mínimas." } },
      { id: "performing-vulnerability-scanning-with-nessus", blurb: { en: "Nessus scans with validated findings and auditable evidence.", pt: "Scans Nessus com achados validados e evidência auditável." } },
      { id: "triaging-vulnerabilities-with-ssvc-framework", blurb: { en: "SSVC decisions for CVEs: Act, Attend or Track.", pt: "Decisão SSVC para CVEs: Act, Attend ou Track." } },
    ],
  },
  {
    id: "creative",
    name: { en: "Creative", pt: "Criativo" },
    items: [
      { id: "ui-ux-pro-max", blurb: { en: "From a brief to a full design system document.", pt: "De um briefing a um documento de design system completo." } },
      { id: "remotion-video-motion", blurb: { en: "React components into programmatic video with Remotion.", pt: "Componentes React viram vídeo programático com Remotion." } },
    ],
  },
];

// The AI Hero skills that embed-aihero-radioactive loads, one per phase.
export const aihero = ["wayfinder", "grilling", "research", "domain-modeling", "to-spec", "prototype"].map((s) => `mattpocock/${s}`);

export const workflowCount = categories.reduce((n, c) => n + c.items.length, 0);

const root = resolve(process.cwd(), "..", "workflows");

export type Contract = {
  id: string;
  category?: Category;
  blurb?: Blurb;
  // frontmatter description, or the Goal paragraph
  summary: string;
  // the contract without its frontmatter
  body: string;
  // the file as it is in the repo
  raw: string;
};

function read(id: string): Contract {
  const raw = readFileSync(join(root, id, "SKILL.md"), "utf8");
  const fm = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  const body = fm ? raw.slice(fm[0].length) : raw;
  // description: one line, or a YAML block (| or >) of indented lines
  const dm = fm?.[1].match(/^description:[ \t]*(.*)\n?((?:[ \t]+.*\n?)*)/m);
  const desc = dm && (/^[|>]/.test(dm[1]) ? dm[2] : dm[1]).replace(/\s+/g, " ").trim().replace(/^["']|["']$/g, "");
  const goal = body.match(/^###\s+Goal\s*\n+([\s\S]*?)(\n\s*\n|\n#)/m)?.[1].replace(/\s+/g, " ").trim();
  const category = categories.find((c) => c.items.some((i) => i.id === id));
  const blurb = category?.items.find((i) => i.id === id)?.blurb;
  return { id, category, blurb, summary: desc ?? goal ?? "", body, raw };
}

export function contracts(): Contract[] {
  const listed = [...categories.flatMap((c) => c.items.map((i) => i.id)), ...aihero];
  // every folder with a SKILL.md must be in the catalog, and every catalog entry must exist
  const onDisk = readdirSync(root, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .flatMap((d) => (existsSync(join(root, d.name, "SKILL.md")) ? [d.name] : readdirSync(join(root, d.name)).map((s) => `${d.name}/${s}`)));
  const missing = onDisk.filter((id) => !listed.includes(id));
  const gone = listed.filter((id) => !onDisk.includes(id));
  if (missing.length || gone.length) {
    throw new Error(`site/src/data/workflows.ts is out of sync with workflows/: not listed ${missing.join(", ") || "-"}; listed but missing ${gone.join(", ") || "-"}`);
  }
  return listed.map(read);
}
