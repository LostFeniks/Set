module.exports = {
  env: {
    browser: true,
    es2021: true,
    node: true,
    jest: true,
  },
  extends: [
    'airbnb-base',
    'eslint:recommended',
  ],
  parserOptions: {
    ecmaVersion: 2021,
    sourceType: 'module',
  },
  settings: {
    'import/resolver': {
      node: {
        extensions: ['.js', '.jsx', '.json'],
        paths: ['src'],
      },
      webpack: {
        config: 'webpack.config.js',
      },
    },
  },
  rules: {
    'no-console': 'off',
    'import/prefer-default-export': 'off',
    'class-methods-use-this': 'off',
    'no-underscore-dangle': 'off',
    'max-classes-per-file': 'off',
    'import/extensions': ['error', 'ignorePackages', {
      js: 'never', // Не требовать расширения для .js файлов
    }],
  },
  overrides: [
    {
      files: ['**/tests/**/*.test.js', '**/test/**/*.test.js'],
      env: {
        jest: true,
      },
      rules: {
        'no-undef': 'off',
        'import/extensions': 'off',
      },
    },
  ],
};