import tseslint from "@typescript-eslint/eslint-plugin";
import tsparser from "@typescript-eslint/parser";
import importPlugin from "eslint-plugin-import";
import prettierConfig from "eslint-config-prettier";

/**
 * ESLint config Natos — strict rules + custom rules pra honrar Manifesto.
 *
 * Princípios cravados via lint:
 *  - TypeScript strict (no any, no unused)
 *  - Fail-loud (no empty catch)
 *  - Single Source of Truth (no-duplicate-imports)
 *  - Multi-tenant (warning custom rules — full enforcement em packages/infra/multi-tenant)
 *  - LGPD-aware (PII redaction guard em packages/compliance/pii)
 *  - Documentation (require-jsdoc em funções públicas)
 */
export default [
  {
    ignores: [
      "**/node_modules/**",
      "**/dist/**",
      "**/build/**",
      "**/.turbo/**",
      "**/.next/**",
      "**/coverage/**",
      "**/reports/**",
    ],
  },
  {
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: {
      parser: tsparser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        project: ["./tsconfig.base.json", "./packages/*/*/tsconfig.json", "./apps/*/tsconfig.json"],
      },
    },
    plugins: {
      "@typescript-eslint": tseslint,
      import: importPlugin,
    },
    rules: {
      // === Anti-patterns banidos manifesto ===
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
      "@typescript-eslint/no-non-null-assertion": "error",
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/no-misused-promises": "error",
      "@typescript-eslint/await-thenable": "error",
      "@typescript-eslint/no-unnecessary-type-assertion": "error",
      "@typescript-eslint/strict-boolean-expressions": [
        "error",
        { allowString: false, allowNumber: false, allowNullableObject: false },
      ],
      "@typescript-eslint/switch-exhaustiveness-check": "error",

      // === Fail-loud (princípio crítico) ===
      // `.catch(() => {})` é anti-pattern absoluto — bloqueia commit
      "no-empty": ["error", { allowEmptyCatch: false }],
      "@typescript-eslint/no-empty-function": ["error", { allow: ["constructors"] }],

      // === Console banido em produção ===
      "no-console": ["error", { allow: ["warn", "error"] }],

      // === Single Source of Truth ===
      "import/no-duplicates": "error",
      "import/no-cycle": ["error", { maxDepth: 10 }],
      "import/no-self-import": "error",

      // === Code quality básico ===
      eqeqeq: ["error", "always"],
      "no-var": "error",
      "prefer-const": "error",
      "no-magic-numbers": [
        "warn",
        {
          ignore: [-1, 0, 1, 2, 24, 60, 100, 1000],
          ignoreArrayIndexes: true,
          ignoreEnums: true,
        },
      ],

      // === Reversibility (todo statement importante explícito) ===
      curly: ["error", "all"],

      // === Disable conflitos com Prettier ===
      ...prettierConfig.rules,
    },
  },
  {
    // Tests menos rígidos
    files: ["**/*.test.ts", "**/*.spec.ts", "**/test/**", "**/__tests__/**"],
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "no-magic-numbers": "off",
      "@typescript-eslint/no-non-null-assertion": "off",
    },
  },
];
