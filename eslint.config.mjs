import js from "@eslint/js";
import tseslint from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";
import eslintConfigPrettier from "eslint-config-prettier";
import globals from "globals";

const config = [
    js.configs.recommended,
    {
        files: ["**/*.ts", "**/*.tsx"],
        languageOptions: {
            parser: tsParser,
            parserOptions: {
                project: "./tsconfig.json",
                sourceType: "module",
                ecmaVersion: "latest"
            },
            globals: {
                ...globals.node
            }
        },
        plugins: {
            "@typescript-eslint": tseslint
        },
        rules: {
            "no-console": "warn",
            quotes: ["error", "double", { allowTemplateLiterals: true }],
            "no-useless-catch": 0,
            "no-unused-vars": "off",
            "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
            "@typescript-eslint/no-explicit-any": "warn",
            "@typescript-eslint/explicit-function-return-type": "off"
        }
    },
    eslintConfigPrettier,
    {
        ignores: ["dist/**", "commitlint.config.js"]
    }
];

export default config;