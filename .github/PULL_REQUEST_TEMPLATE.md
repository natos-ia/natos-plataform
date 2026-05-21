# PR — [tipo]: [escopo] [descrição curta]

## O que muda

<!-- 1-3 frases. WHY > WHAT (código já mostra what) -->

## Tipo

- [ ] feat — nova feature
- [ ] fix — bug fix
- [ ] refactor — refator sem mudar comportamento externo
- [ ] perf — performance
- [ ] test — testes
- [ ] docs — documentação
- [ ] chore — manutenção
- [ ] revert

## Checklist Manifesto Natos

### Code quality
- [ ] TypeScript strict (zero `any`, zero `@ts-ignore` sem justificativa)
- [ ] Coverage ≥ 90% nos módulos core tocados
- [ ] ESLint passou sem warnings
- [ ] Prettier formatado
- [ ] Zero `console.log` (só `console.warn` / `console.error`)
- [ ] Zero `.catch(() => {})` — todo erro tem alert/log estruturado
- [ ] JSDoc em funções públicas novas

### Architectural
- [ ] Single Source of Truth (não duplica lógica/dado)
- [ ] Multi-tenant: queries têm `cliente_id` quando aplicável
- [ ] Idempotency: mutations têm `idempotency_key` quando aplicável
- [ ] Observability: funções públicas tracejadas (OTel)
- [ ] LGPD: nenhum PII em logs (CPF/email/telefone mascarados)
- [ ] Cost-aware: chamadas LLM têm budget cap awareness

### Operational
- [ ] Migrations DB têm script DOWN reversível (se aplicável)
- [ ] Feature atrás de flag Unleash se risco médio/alto
- [ ] Container tag versionada (não `latest`) se deploy
- [ ] Rollback procedure documentada se mudança crítica

### Documentation
- [ ] ADR criado se decisão arquitetural importante (`docs/adr/`)
- [ ] README atualizado nos packages tocados
- [ ] CHANGELOG.md gerado por conventional commits

### Tests
- [ ] Test-first (test escrito ANTES da feature)
- [ ] Test cobre golden path
- [ ] Test cobre edge cases (input vazio, null, malformado)
- [ ] Test cobre adversarial cases (se relevante)
- [ ] Mutation testing roda (Stryker)

### Smoke
- [ ] Smoke manual Pedro feito em sandbox
- [ ] Validation gate da fase passou

## Como testar

<!-- Steps reproduzíveis pra reviewer testar -->

1.
2.
3.

## Screenshots (se UI)

<!-- mobile 375px obrigatório se UI muda -->

## Riscos

<!-- O que pode quebrar? Rollback se pegar mal? -->

## Issues relacionadas

Closes #
Refs ADR-XXX

---

🤖 _Generated/reviewed com Claude Code seguindo Manifesto Natos_
