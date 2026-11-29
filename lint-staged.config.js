// Checks the staged files before each commit.
// A big commit (many files) checks the whole project instead, because Windows
// refuses a command line with hundreds of file names.
const MAX_FILES = 50;

const quote = (files) => files.map((file) => `"${file}"`).join(' ');

export default {
  '*.{js,jsx}': (files) =>
    files.length > MAX_FILES
      ? ['eslint . --fix --max-warnings 0', 'prettier --write src']
      : [`eslint --fix --max-warnings 0 ${quote(files)}`, `prettier --write ${quote(files)}`],
  '*.{json,md,css,html,yml,yaml}': (files) =>
    files.length > MAX_FILES ? 'prettier --write .' : `prettier --write ${quote(files)}`,
};
