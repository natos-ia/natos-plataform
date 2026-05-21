# Architecture Decision Records (ADRs)

> **Source**: Michael Nygard — "Documenting Architecture Decisions" (2011)
>
> ADRs documentam decisões arquiteturais importantes com **contexto, alternativas consideradas, consequências**.
>
> **Pra Natos:** toda decisão técnica importante (lib, padrão, abandono de approach) = 1 ADR aqui.

---

## Template ADR

Copiar `template.md` e numerar próximo na sequência.

```
docs/adr/
├── 000-records.md           # este arquivo (index)
├── template.md              # template
├── 001-mastra-framework.md
├── 002-xstate-hybrid-ai.md
├── 003-pgvector-memory.md
└── ...
```

---

## Status possíveis

- **Proposto** — sob discussão
- **Aceito** — implementado ou aprovado pra implementar
- **Depreciado** — substituído por ADR posterior
- **Rejeitado** — analisado e descartado

---

## Records (índice)

| ID | Título | Status | Data |
|----|--------|--------|------|
| 001 | Mastra como framework principal | Aceito | 2026-05-21 |
| 002 | XState v5 + statelyai/agent (Hybrid AI) | Aceito | 2026-05-21 |
| 003 | pgvector + Voyage custom (não Memory API) | Aceito | 2026-05-21 |
| 004 | Open Agent Spec YAML (não inventar) | Aceito | 2026-05-21 |
| 005 | Silicon Mirror supervisor multi-layer | Aceito | 2026-05-21 |
| 006 | Constellation Haiku/Sonnet 4.6/Opus 4.7 | Aceito | 2026-05-21 |
| 007 | Multi-tenant Postgres RLS | Aceito | 2026-05-21 |
| 008 | OTel + Honeycomb observability | Aceito | 2026-05-21 |
| 009 | Evolution + Twilio standby (BSP só Premium) | Aceito | 2026-05-21 |
| 010 | pdfme contratos PDF dinâmicos | Aceito | 2026-05-21 |
| 011 | TanStack Table + dnd-kit + TipTap dashboard | Aceito | 2026-05-21 |
| 012 | Driver.js onboarding tutorial | Aceito | 2026-05-21 |
| 013 | Resend email transactional | Aceito | 2026-05-21 |
| 014 | Stripe recurring (Natos cobra clientes) | Aceito | 2026-05-21 |
| 015 | Cross-sell híbrido pgvector + LLM | Aceito | 2026-05-21 |
| 016 | Hierarchical recursive summarization | Aceito | 2026-05-21 |
| 017 | Thompson Sampling best time message | Aceito | 2026-05-21 |
| 018 | CSAT inferido (não formulário 0-10) | Aceito | 2026-05-21 |
| 019 | Tolt programa indicação ($29/mês) | Aceito | 2026-05-21 |
| 020 | Discord = INTERNO Natos (cliente nunca recebe) | Aceito | 2026-05-21 |
| 021 | Templates IA-driven (não rígidos) | Aceito | 2026-05-21 |
| 022 | Natos = 24/7 always-on | Aceito | 2026-05-21 |
| 023 | Cliente = controlador, Natos = operador (LGPD) | Aceito | 2026-05-21 |
| 024 | Dashboard-first UX pra notif Dr. | Aceito | 2026-05-21 |
| 025 | Trial 7 dias + card on file + 3 tiers + gamificação | Aceito | 2026-05-21 |
| 026 | Plataforma horizontal (SkillPacks por nicho) | Aceito | 2026-05-21 |
| 027 | SSH via Tailscale (não IP público) | Aceito | 2026-05-20 |
| 028 | Anthropic Memory API REJEITADA | Rejeitado | 2026-05-21 |
| 029 | Botões interativos WhatsApp REJEITADOS | Rejeitado | 2026-05-21 |
| 030 | Voice agent ROADMAP 2027 | Postergado | 2026-05-21 |
| 031 | SOC 2 cert ROADMAP 2027-2028 | Postergado | 2026-05-21 |
| 032 | Bot emoji reactions A.4 (com matrix conservadora) | Aceito | 2026-05-21 |
| 033 | Reply quoted A.4 (decision layer híbrida) | Aceito | 2026-05-21 |

---

Próximo ID: **034**.

Vide [template.md](template.md).
