export default {
  '*.md': 'markdownlint-cli2 --fix',
  '*.{js,json,css,scss,md}': 'prettier --write',
  '*.{ts}': ['eslint --fix', 'prettier --write'],
  '*.{scss,css}': 'stylelint --fix',
};
