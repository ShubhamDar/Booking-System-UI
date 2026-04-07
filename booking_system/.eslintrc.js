module.exports = {
  root: true,
  env: {
    node: true,
    'vue/setup-compiler-macros': true // ✅ ADD THIS LINE
  },
  extends: [
    'plugin:vue/vue3-essential',
    'eslint:recommended'
  ],
  parserOptions: {
    parser: '@babel/eslint-parser',
    requireConfigFile: false
  },
  rules: {
    // optional
    // 'vue/multi-word-component-names': 'off'
  }
}