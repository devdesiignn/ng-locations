export default {
  extends: ["@commitlint/config-conventional"],
  rules: {
    // Conventional types, plus "data" for dataset changes (states, LGAs, universities, airports).
    "type-enum": [
      2,
      "always",
      ["build", "chore", "ci", "data", "docs", "feat", "fix", "perf", "refactor", "revert", "style", "test"],
    ],
  },
};
