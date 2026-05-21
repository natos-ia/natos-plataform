# Natos Platform

> Plataforma horizontal de bots WhatsApp B2B inteligentes pra mid-market BR.
>
> Onboarding em 7 dias. Pricing R$ 1.500-4.000/mês. Multi-vertical (advocacia/seguros/clínica/síndico/etc).

---

## 🎯 Tese

**"Take Blip é caro/lento, Digisac é burro, SabioAdv é genérico. Natos é o bot vertical que entrega em 7 dias por R$ 2.000/mês."**

Diferenciais reais (whitespace identificado em pesquisa 11 agentes 2026-05-21):
- Hybrid AI (skills declarativas + LLM supervisor multi-layer)
- Multi-LLM cascade (Anthropic + Gemini + Groq — vendor-agnostic)
- Bot aprende com humano cliente (Loop B Shadow)
- LGPD-first BR (consentimento Art.11 + audit hash chain)
- Vertical depth (SkillPacks por nicho, não horizontal genérico)
- WhatsApp DNA (não omnichannel diluído)
- Pricing transparente publicado (vs Take Blip/Ada/Cognigy opacos)

---

## 📐 Arquitetura

Monorepo Turborepo. Stack:

- **Runtime**: Bun 1.3+ / Node 22+
- **Framework agent**: Mastra v1 + XState v5 + statelyai/agent
- **LLMs**: Anthropic Claude (Haiku 4.5 / Sonnet 4.6 / Opus 4.7) + Gemini + Groq fallback
- **Embeddings + RAG**: Voyage-3-lite + pgvector Supabase
- **DB + Auth**: Supabase (Postgres BR region + RLS multi-tenant + Auth + Storage)
- **WhatsApp**: Evolution API self-host + Twilio standby (BSP Meta oficial só Premium tier)
- **Observability**: OpenTelemetry → Honeycomb
- **Email**: Resend
- **Pagamento**: Stripe recurring + Asaas Pix dinâmico (tier Pro)
- **Status**: instatus.com
- **Frontend dashboard**: Next.js + TanStack Table + dnd-kit + TipTap + Driver.js + shadcn/ui

---

## 📁 Estrutura

```
natos-platform/
├── apps/
│   ├── bot/              # bot core
│   ├── dashboard/        # painel cliente B2B
│   └── admin/            # gestão interna Natos
├── packages/
│   ├── core/             # capabilities universais
│   │   ├── engine/       # XState + skills runtime
│   │   ├── supervisor/   # Silicon Mirror (trait+BAC+critic)
│   │   ├── extractor/    # LLM entity extraction estruturada
│   │   ├── memory/       # pgvector + Voyage wrapper
│   │   ├── citations/    # Anthropic Citations API
│   │   ├── observability/# OTel
│   │   └── safety/       # pre/post-generation pipeline
│   ├── skills/           # SkillPacks por nicho
│   │   ├── _base/        # tipos + interfaces
│   │   ├── core/         # universais (saudação/lgpd/handoff/objeção)
│   │   └── advocacia-ir/ # SkillPack LPJ
│   ├── compliance/       # LGPD framework
│   │   ├── consent/
│   │   ├── audit/        # SHA-256 hash chain
│   │   ├── art18/        # endpoints titular
│   │   └── pii/          # PII redaction logger middleware
│   ├── infra/            # multi-tenant, cascade, cache, fallback, idempotency
│   └── shared/           # tipos, config, utils globais
├── infrastructure/       # Supabase migrations, Docker, OTel, secrets
├── eval/                 # fixtures, replay prod, adversarial
├── docs/
│   ├── adr/              # Architecture Decision Records (33 cravados)
│   ├── legal/            # LGPD docs, contratos B2B
│   ├── runbook/          # operação VPS
│   ├── onboarding/       # cliente novo guide
│   └── skill-packs/      # knowledge per vertical
└── .github/              # workflows CI/CD, PR template
```

---

## 🚀 Setup local

```bash
bun install
bun run typecheck
bun run lint
bun run test
```

Requer:
- Bun 1.3+ instalado
- Node 22+
- Acesso Supabase BR project
- Anthropic API key

---

## ✅ Manifesto Natos (30 princípios não-negociáveis)

Vide [docs/MANIFESTO.md](docs/MANIFESTO.md) ou memória `manifesto_natos_excelencia_absoluta.md`.

Cravados automaticamente via:
- TypeScript strict (zero `any`)
- ESLint Natos rules custom
- Husky pre-commit (lint + typecheck + tests + PII scan)
- GitHub Actions CI gate
- Conventional commits enforced
- Coverage ≥ 90% módulos críticos
- Mutation testing Stryker ≥ 75%

---

## 📋 Plano

**Source of truth**: `docs/adr/` (33 ADRs)

Plano completo cronograma: vide repo `lidia-bot` legado → `docs/plano-mestre/12-priorizacao-p0-p1-p2-final.md`

P0 obrigatório: ~604h (~3.5-4 meses)
P1 importante: ~227h (~6 semanas)
P2 pool dinâmico: ~187h

---

## 🔒 Compliance

- **LGPD**: cliente = controlador, Natos = operador. DPA público.
- **AIUC-1**: tracking ativo, cert oficial roadmap 2027
- **SOC 2 Type II**: roadmap 2027-2028
- **Audit log**: SHA-256 hash chain forense
- **PII**: redacted automático em logs

---

## 📝 Licença

Proprietário. Todos direitos reservados Pedro Rapp.
