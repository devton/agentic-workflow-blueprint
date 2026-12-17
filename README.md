# Agentic Workflow Blueprint

![Agentic Workflow Blueprint: a blueprint board where a task goes from intake to a router, which sends it to the right agent or to a contract, and every path ends in done](docs/img/agentic-workflow-blueprint.webp)

A meta-skill that **documents your system at the agent level**: how it works, how the modules connect and how to
operate each layer. The result is a set of small skills the agent loads on demand, and when it loads one it already
knows where it is, what to touch and how to check its own work.

> **Why this skill exists and how it is used day to day:** read the post
> [Agentic Workflow Blueprint](https://www.tonlandia.com/concepts/agentic-workflow-blueprint.html)
> ([English](https://www.tonlandia.com/en/concepts/agentic-workflow-blueprint.html)) on tonlandia.

It has no dependencies. It is markdown your agent reads: [`SKILL.md`](SKILL.md) with the procedure, example
workflows in [`workflows/`](workflows/) and operator playbooks in [`runbooks/`](runbooks/).

## What it is for

Every project has an architecture behind it: auth, database layer, crons, background jobs, deploy pipeline. When an
agent has to work there, it usually finds out how things connect by reading random files, asking, or guessing. The
usual fix is one huge `AGENTS.md` that the agent loads every time, which burns tokens and dilutes focus.

This blueprint replaces that with a **router and scoped contracts**:

| Without the blueprint | With the blueprint |
|---|---|
| "Add a payment module": the agent loads 500+ lines of `AGENTS.md`, guesses the conventions and wings it. | The agent classifies the task, loads only `skills/<project>/workflows/modules/SKILL.md`, follows its procedure and passes its review gate. |
| A plan lives in one chat and is gone next session. | The plan becomes workflows in the repo: persistent, repeatable, reviewable. |
| A failure means redoing the whole conversation. | Only the failed gate is retried; steps hand off through defined inputs and outputs. |

Use it when you want to:

- make an existing repository agent-friendly (split a long `AGENTS.md` / `CLAUDE.md` into linked skills);
- turn a technical plan into executable workflows (`plan-to-blueprint`);
- package what you know about one technology or flow as a **reusable skill** you can share (see the
  [examples](#examples-skills-built-with-it) below).

## Install

The skill is this repository: `SKILL.md` at the root plus `workflows/` and `runbooks/`. Install it once, in your agent.

**Any agent that reads skills** (Claude Code, Cursor, Codex and others), with the
[skills CLI](https://github.com/vercel-labs/skills):

```sh
npx skills add devton/agentic-workflow-blueprint
```

**Claude Code by hand** (personal skill, available in every project):

```sh
git clone https://github.com/devton/agentic-workflow-blueprint ~/.claude/skills/workflow-blueprint
```

Or for one project only, clone it into `.claude/skills/workflow-blueprint/` in that repository.

**claude.ai**: zip `SKILL.md`, `workflows/` and `runbooks/` into one folder named `workflow-blueprint` and upload it
as a custom skill in your claude.ai settings.

To check it is installed, ask your agent "which skills do you have?" and look for `workflow-blueprint`.

## First run, step by step

1. **Open the repository you want to document** and start your agent there.
2. **Ask for it** in plain words:

   ```text
   blueprint this project.
   ```

3. **Answer a few questions.** The agent asks for:
   - `projectSlug`: short name for the repo (e.g. `my-backend`)
   - `baseBranch`: main integration branch (e.g. `main`)
   - `techStack`: e.g. `NestJS + PostgreSQL + Redis`
   - `workflowsWanted`: which workflows to scaffold (e.g. `modules`, `document`, `review`, `iac`)
   - `constraints`: hard rules (e.g. "no ORM, raw SQL only")
4. **Review the first deliverable**: `skills/<projectSlug>/SKILL.md`, the entry skill that routes every task. The
   agent also writes the workflows, the references, and links them from your `AGENTS.md` or `CLAUDE.md`, so there is
   no manual wiring.
5. **Use it.** From then on, ask for work normally ("add a payment module") or call a workflow through the entry
   skill:

   ```text
   /<projectSlug> document
   /<projectSlug> document review changelog     # chained: runs one after the other
   /<projectSlug> plan-to-blueprint             # turn a plan you already have into workflows
   ```

   If your agent does not parse subcommands, call `/<projectSlug>` and say it in the prompt: *"Run subcommand
   `document` using the command routing in skills/my-backend/SKILL.md."*

6. **Adjust in conversation.** A workflow is markdown: say "the review gate must also run `npm test`" and the agent
   edits the contract.

### What gets generated

```
skills/<projectSlug>/
  SKILL.md                          ← entry skill (router)
  template.json                     ← command manifest
  reference/
    routing-matrix.md               ← task → workflow mapping
    role-contracts.md               ← roles, boundaries, handoffs
    hook-blueprint.md               ← optional automation hooks
  workflows/
    <workflowName>/SKILL.md         ← one contract per workflow
    <workflowName>/template.json    ← optional per-workflow manifest

docs/runbooks/
  agent-role-system.md              ← operator-facing playbooks
  agent-role-hooks.md               ← optional hook runbook
  plan-to-blueprint.md              ← plan → skill scaffold playbook
```

`SKILL.md` is the source of truth. `template.json` mirrors its commands for agents and tools that expose a command
interface:

```json
{
  "name": "my-backend",
  "version": "1.0.0",
  "entry": "SKILL.md",
  "routing": "router-only",
  "commands": [
    { "name": "document", "description": "Build docs from implementation evidence", "skill": "workflows/document/SKILL.md" },
    { "name": "plan-to-blueprint", "description": "Turn a technical plan into executable project skills", "skill": "workflows/plan-to-blueprint/SKILL.md" }
  ]
}
```

Keep `commands[].name` aligned with the workflow folder names and with the command routing section of the entry
`SKILL.md`.

## The contract format

Every workflow is a `SKILL.md` with nine fixed sections, an executable contract the agent follows:

```
Goal        → 1 sentence: what this workflow does
Scope       → applies to / does not cover
Triggers    → file patterns + intent phrases
Inputs      → what the workflow needs
Invariants  → hard rules that cannot be violated
Procedure   → deterministic steps (evidence-driven)
Outputs     → what must be produced
Review gate → pass/fail checklist
References  → links to the parent skill and related workflows
```

Each contract is self-contained, linkable and bounded: the agent does not reason over the whole project, it follows
the contract for the current step.

```mermaid
flowchart TD
    A[Entry skill: router] --> B["Execution chain<br/>Workflow 1 → Workflow 2 → Workflow 3 → Delivery"]
    B -. "loads only the current contract" .-> C[Context slice 1]
    B -. "loads only the current contract" .-> D[Context slice 2]
    B -. "loads only the current contract" .-> E[Context slice 3]
    C --> F[Compact handoff to the next step]
    D --> F
    E --> F
```

## Examples: skills built with it

The same format works for a whole project and for a single reusable skill. These are open source and were written
with this blueprint; open any of them to see a router plus contracts in practice.

**[skills-blackhole](https://github.com/devton/skills-blackhole)**, a collection of skills, one per technology or
flow:

| Skill | What it does | Shape |
|---|---|---|
| [`devops/edge-mcp-platform`](https://github.com/devton/skills-blackhole/tree/main/skills/devops/edge-mcp-platform) | Multi-tenant Cloudflare platform where people and agents act through one policy-gated MCP server (OAuth MCP, OPA Wasm, per-tenant vault, SSH runner). | router + 7 workflows + tested reference code |
| [`devops/container-hardening`](https://github.com/devton/skills-blackhole/tree/main/skills/devops/container-hardening) | Hardens Docker / docker-compose services (capabilities, seccomp, read-only rootfs, userns-remap) and proves it with an audit script. | router + 7 workflows, each closed by an audit gate |
| [`devops/pscap-systemd-hardening`](https://github.com/devton/skills-blackhole/tree/main/skills/devops/pscap-systemd-hardening) | Hardens any systemd daemon "trace first, configure after": strace and pscap show what it needs, systemd grants only that. | single contract |
| [`redblue-designsystem`](https://github.com/devton/skills-blackhole/tree/main/skills/redblue-designsystem) | Minimal dark design system for a landing page and an app, with 12 testable rules. | router + 4 workflows (landing, app, component, review) |
| [`pagarme/v5`](https://github.com/devton/skills-blackhole/tree/main/skills/pagarme/v5) | Pagar.me API v5 (Brazilian payments): card, Pix, boleto, subscriptions, split, webhooks. | contract + endpoint map, routing matrix and CLI scripts |
| [`sim-ai`](https://github.com/devton/skills-blackhole/tree/main/skills/sim-ai) | Contributing to Sim Studio AI, an open-source visual agent workflow platform. | router + 7 workflows |
| [`auth`](https://github.com/devton/skills-blackhole/tree/main/skills/auth) | Reusable email/password + JWT auth API contract. | single contract |

**[sales-machine-scaffold](https://github.com/devton/sales-machine-scaffold)**, a skill that turns what a product
already does into a plan to sell it, with workflows and review gates in the same format. Its
[worked example](https://github.com/devton/sales-machine-scaffold/tree/main/examples/workflow-blueprint.com) is this
very repository.

Install any of them the same way, for example:

```sh
npx skills add devton/skills-blackhole        # lists the skills in the repo and lets you pick
```

Example prompts that use the blueprint to write a skill like those:

- "Use workflow-blueprint to write a skill for our Stripe integration: one router, workflows for checkout, webhooks
  and refunds, a review gate that runs the webhook tests."
- "Turn this hardening checklist into a skill with the blueprint contract format; each workflow ends with an audit
  command."
- "/my-backend plan-to-blueprint" followed by the plan: milestones, tasks, acceptance criteria, constraints.

## Included workflows

The [`workflows/`](workflows/) folder holds ready contracts you can copy, rename and adapt (deploy, test, migrate,
review...). The agent offers them as options for `workflowsWanted`.

<details>
<summary>All 46 workflow templates</summary>

| Workflow | What it does | When to use |
|----------|-------------|-------------|
| `embed-aihero-radioactive` | Full 14-phase development lifecycle embedding Matt Pocock / AI Hero skills | Deep discovery, domain modeling & quality-gated delivery |
| `mattpocock/wayfinder` | Strategic codebase orientation & intent framing | Pre-discovery codebase mapping & entry point identification |
| `mattpocock/grilling` | Socratic grilling & assumption interrogation protocol | Requirement clarification, trade-off & edge-case stress testing |
| `mattpocock/domain-modeling` | Domain entity, aggregate, state transition & schema modeling | Core domain design & UUIDv7 schema specification |
| `mattpocock/research` | Technical research spikes, API feasibility & benchmarking | Assessing technical risks & third-party dependencies |
| `mattpocock/prototype` | Disposable proof-of-concept prototyping & visual spikes | Validating UI/UX or complex logic hypotheses before spec |
| `mattpocock/to-spec` | Converts discovery, domain models & spikes into actionable specs | Synthesizing docs/tasks/task.<reference>.md execution plans from upstream evidence |
| `radioactive` | Full 11-phase development lifecycle workflow | End-to-end features, refactors, and quality-gated delivery |
| `brainstorming` | Socratic discovery protocol & decision log | Requirement discovery & scope clarification |
| `plan-writing` | Structured task breakdown with dependencies & verification | Pre-implementation task planning |
| `ui-ux-pro-max` | Design system, palette, typography & responsive rules | Frontend UI/UX component design |
| `remotion-video-motion` | Remotion video setup, component motion, Zod schemas & spring choreography | Programmatic video generation, UI motion demos & GIF exports |
| `thermo-nuclear-code-quality-review` | Strict code quality & maintainability review | Code audit & architectural verification |
| `thermo-fix` | Automated review fix loop (up to 3×) with build check | Applying review findings & build verification |
| `changelog-generator` | Customer-facing release notes from git commits | Generating user changelog |
| `document` | Builds docs from git diff evidence | After implementation is done |
| `review` | Validates docs with deterministic pass/fail | Auto-step after `document` |
| `changelog` | Generates changelog from approved docs | After `review` passes |
| `linear` | Creates Linear projects/issues via MCP | Multi-PR initiatives |
| `mcp-linear-planner` | Preflight check + execution plan for Linear | When you need stricter control |
| `mcp-linear-sync` | Executes planned Linear operations | After `planner` validates |
| `network-engineering` | Captures network architecture and change controls | Topology changes, routing/firewall updates, connectivity validation |
| `infra-operations` | Standardizes infrastructure operations workflow | Capacity changes, patch windows, rollback-ready infra updates |
| `iac` | Governs Infrastructure as Code lifecycle | Terraform/OpenTofu plans, policy checks, drift handling |
| `os-platform` | Defines operating system baseline and hardening workflow | Linux/Windows hardening, patching, service baseline enforcement |
| `implementing-devsecops-security-scanning` | Builds full CI/CD security scanning with gates | When integrating Gitleaks, Semgrep, Trivy, SBOM, and optional ZAP |
| `scanning-containers-with-trivy-in-cicd` | Adds Trivy security gates in CI/CD | Blocking container promotion on severity policy violations |
| `scanning-docker-images-with-trivy` | Runs comprehensive Docker image scanning with Trivy | Image security checks, SBOM generation, and registry release validation |
| `scanning-kubernetes-manifests-with-kubesec` | Scans Kubernetes manifests with Kubesec | Static manifest security validation before deployment |
| `implementing-network-policies-for-kubernetes` | Enforces Kubernetes network microsegmentation | Default-deny policy rollout with explicit allow-list validation |
| `implementing-rbac-hardening-for-kubernetes` | Hardens Kubernetes RBAC model | Least-privilege access and cluster-admin sprawl reduction |
| `implementing-pod-security-admission-controller` | Rolls out Pod Security Admission safely | Namespace policy enforcement via audit/warn/enforce strategy |
| `securing-aws-iam-permissions` | Hardens AWS IAM access posture | Least-privilege IAM, boundaries, key hygiene, and continuous monitoring |
| `securing-container-registry-images` | Secures container artifact lifecycle in registries | Scan/sign/SBOM gates before image promotion |
| `securing-kubernetes-on-cloud` | Hardens managed Kubernetes clusters on cloud | Provider-aware controls across identity, network, RBAC, admission, and runtime |
| `triaging-vulnerabilities-with-ssvc-framework` | Prioritizes vulnerabilities with SSVC decision model | Converts CVE data into Act/Attend/Track outcomes with SLA mapping |
| `performing-kubernetes-cis-benchmark-with-kube-bench` | Audits cluster posture against CIS benchmark | kube-bench assessment, remediation prioritization, and drift tracking |
| `analyzing-kubernetes-audit-logs` | Detects threats from Kubernetes API audit events | Finds exec/secret/RBAC abuse patterns and produces SOC-ready detections |
| `securing-github-actions-workflows` | Hardens GitHub Actions supply-chain security posture | Enforces SHA pinning, least-privilege tokens, and safe workflow execution |
| `performing-container-image-hardening` | Hardens container images for production | Reduces attack surface with non-root, minimal base, and validation checks |
| `remediating-s3-bucket-misconfiguration` | Remediates exposed or weak S3 bucket configurations | Closes public access, enforces encryption/logging, and adds preventive guardrails |
| `performing-container-security-scanning-with-trivy` | Runs full-spectrum Trivy security scanning | Covers vuln/misconfig/secret/license scans and SBOM outputs |
| `performing-vulnerability-scanning-with-nessus` | Performs authorized Nessus vulnerability assessments | Produces validated findings and remediation-priority reports |
| `implementing-syslog-centralization-with-rsyslog` | Centralizes logs securely with rsyslog | Enforces TLS forwarding, resilient queues, and per-source routing |
| `c4-architecture` | Generates C4 architecture documentation | Produces context/container/component/deployment Mermaid diagrams |
| `plan-to-blueprint` | Converts a technical plan into project skills + manifests | After Plan mode or before multi-workflow implementation |

</details>

### Chained flow example (document → review → changelog)

```
attempt = 1
while attempt <= 3:
  doc = run(document)
  review = run(review, input=doc)
  if review.pass:
    run(changelog, input=doc)
    break
  attempt += 1
```

1. `document` produces docs from implementation evidence.
2. `review` validates them against the evidence.
3. On fail, the findings go back to `document` (max 3 tries).
4. On pass, `changelog` writes the entry.

## Included runbooks

Runbooks are for the people managing agent runs; workflow `SKILL.md` files are for the agent.

- [`document-review-changelog.md`](runbooks/document-review-changelog.md): the 3-step doc loop with retries.
- [`plan-to-blueprint.md`](runbooks/plan-to-blueprint.md): plan → skill scaffold.
- [`linear-mcp.md`](runbooks/linear-mcp.md) and [`mcp-linear-sync.md`](runbooks/mcp-linear-sync.md): Linear, direct
  and planner → sync.
- [`network-change.md`](runbooks/network-change.md): controlled network changes.
- [`iac-delivery.md`](runbooks/iac-delivery.md): IaC plan / apply / policy.
- [`os-hardening-patching.md`](runbooks/os-hardening-patching.md): OS hardening and patch windows.

## What is in this repository

```
SKILL.md      the blueprint procedure: goal, scope, inputs, outputs, invariants, procedure, review gate
AGENTS.md     the same procedure, for agents that read AGENTS.md instead of skills
workflows/    contract templates the scaffold copies from
runbooks/     operator playbooks
docs/img/     the illustration above
```

Stack-agnostic by design. Stack-specific rules (ORM patterns, testing conventions, deployment quirks) go in the
project skill and get linked from the workflows.

## Related

- [tonlandia: Agentic Workflow Blueprint](https://www.tonlandia.com/concepts/agentic-workflow-blueprint.html): the
  post behind this repository.
- [skills-blackhole](https://github.com/devton/skills-blackhole): skills written in this format.
- [sales-machine-scaffold](https://github.com/devton/sales-machine-scaffold): selling a product with the same kind of
  contracts.
