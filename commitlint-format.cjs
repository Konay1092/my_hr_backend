module.exports = (report) => {
  const result = report.results[0];
  const errors = result.errors;
  const warnings = result.warnings;
  const msg = result.input || "";

  // Detect merge commits
  const isMergeCommit =
    msg.startsWith("Merge branch") ||
    msg.startsWith("Merge pull request") ||
    msg.startsWith("Merge remote");

  if (isMergeCommit) {
    return `
⚠ Merge commit detected — commitlint skipped.
(Commitlint does not validate auto-generated merge messages.)
`;
  }

  const TYPES = {
    feat: "A new feature",
    fix: "A bug fix",
    docs: "Documentation changes",
    style: "Code style changes only",
    refactor: "Code refactor without changing behavior",
    perf: "Performance improvements",
    test: "Add or update tests",
    build: "Build system or dependency changes",
    ci: "CI/CD pipeline changes",
    chore: "Maintenance tasks / small updates",
    revert: "Revert a previous commit"
  };

  // Success
  if (errors.length === 0 && warnings.length === 0) {
    return `✔ Commit message is valid!`;
  }

  let output = "\n❌ INVALID COMMIT MESSAGE\n\n";

  // Errors
  if (errors.length > 0) {
    output += `Errors:\n`;
    errors.forEach((e) => {
      output += `• ${e.message}\n`;
    });
    output += `\n`;
  }

  // Warnings
  if (warnings.length > 0) {
    output += `Warnings:\n`;
    warnings.forEach((w) => {
      output += `• ${w.message}\n`;
    });
    output += `\n`;
  }

  // Format guide
  output += `Correct commit message should be with space format:\n`;
  output += `  (type): short description\n\n`;

  output += `Accepted :\n`;
  output += `  (type): short description\n\n`;

  output += ` ❌ Not Accepted  :\n`;
  output += `  (type):short description\n\n`;

  output += `Examples:\n`;
  output += `  (feat): add user login page\n`;
  output += `  (fix): correct attendance rounding issue\n`;
  output += `  (docs): update API usage guide\n\n`;

  output += `Allowed commit types:\n`;
  for (const [type, desc] of Object.entries(TYPES)) {
    output += `  ${type} → ${desc}\n`;
  }

  return output;
};
