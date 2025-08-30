module.exports = {
  extends: ["@commitlint/cli", "@commitlint/config-conventional"],
  rules: {
    "type-enum": [
      2,
      "always",
      [
        "Feat",
        "Fix",
        "Docs",
        "Style",
        "Refactor",
        "Perf",
        "Test",
        "Build",
        "CI",
        "Chore",
        "REVERT",
      ],
    ],
    "subject-case": [2, "always", "sentence-case"],
  },
};
