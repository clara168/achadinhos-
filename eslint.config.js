export default [
  {
    ignores: ["dist/**", "node_modules/**"]
  },
  {
    files: ["src/**/*.js", "tests/**/*.js", "scripts/**/*.js"],
    languageOptions: {
       ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        console: "readonly",
        document: "readonly",
        window: "readonly",
        localStorage: "readonly",
        Intl: "readonly",
        Number: "readonly",
        JSON: "readonly",
        Array: "readonly",
        String: "readonly",
        Math: "readonly",
        setTimeout: "readonly"
      }
    },
    rules: {
      "no-unused-vars": "error",
      "no-undef": "error",
      "no-alert": "error",
      "no-eval": "error"
    }
  }
];
