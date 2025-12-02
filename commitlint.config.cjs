module.exports = {
  extends: ["@commitlint/config-conventional"],
  formatter: "./commitlint-format.cjs",

  parserPreset: {
    name: "parser-preset-custom",
    parserOpts: {
      // Accepts: (type): message
      headerPattern: /^\((\w+)\):\s(.+)$/,
      headerCorrespondence: ["type", "subject"]
    }
  },

  rules: {
    "header-max-length": [2, "always", 200],

    "type-enum": [
      2,
      "always",
      [
        "feat",
        "fix",
        "docs",
        "style",
        "refactor",
        "perf",
        "test",
        "build",
        "ci",
        "chore",
        "revert"
      ]
    ],

    "type-empty": [2, "never"],
    "subject-empty": [2, "never"]
  }
};
