// markdownlint has no built-in rule for empty lines at the start of a file.
module.exports = {
  names: ["no-leading-blank-lines"],
  description: "Empty lines at the start of a file",
  tags: ["blank_lines"],
  parser: "none",
  function: (params, onError) => {
    for (const [index, line] of params.lines.entries()) {
      if (line.trim() !== "") {
        break;
      }
      onError({
        lineNumber: index + 1,
        fixInfo: { lineNumber: index + 1, deleteCount: -1 },
      });
    }
  },
};
