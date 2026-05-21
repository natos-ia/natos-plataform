/**
 * Conventional Commits enforced.
 * Manifesto Natos: commits granulares, mensagem clara, escopo identificado.
 */
export default {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "type-enum": [
      2,
      "always",
      [
        "feat",     // nova feature
        "fix",      // bug fix
        "refactor", // refator sem mudar comportamento externo
        "perf",     // melhoria performance
        "test",     // adicionar/ajustar testes
        "docs",     // só documentação
        "build",    // build system, deps
        "ci",       // CI/CD
        "chore",    // task manutenção
        "revert",   // revert commit
        "style",    // formatação (não código)
      ],
    ],
    "subject-case": [2, "never", ["pascal-case", "upper-case"]],
    "subject-empty": [2, "never"],
    "subject-full-stop": [2, "never", "."],
    "header-max-length": [2, "always", 100],
    "body-leading-blank": [1, "always"],
    "footer-leading-blank": [1, "always"],
  },
};
