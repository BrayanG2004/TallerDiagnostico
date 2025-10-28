import js from "@eslint/js";
import globals from "globals";

export default [
  {
    files: ["**/*.js"],
    languageOptions: {
      globals: globals.browser,
      ecmaVersion: "latest",
      sourceType: "script",
    },
    rules: {
      ...js.configs.recommended.rules,
      "no-unused-vars": "warn",
      "no-undef": "error",
      "no-console": "warn",
      "semi": ["error", "always"],
      "quotes": ["warn", "double"],
      "eqeqeq": "warn",
    },
  },
];
