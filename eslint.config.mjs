import withNuxt from "./.nuxt/eslint.config.mjs";
import prettierRecommended from "eslint-plugin-prettier/recommended";

export default withNuxt([
  prettierRecommended,
  {
    rules: {
      "prettier/prettier": [
        "error",
        {
          endOfLine: "auto",
        },
      ],
    },
  },
]);
