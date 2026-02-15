import nodeConfig from "@repo/eslint-config/node";

export default [
  ...nodeConfig,
  {
    rules: {
      "no-console": "error",
      // You can add more rules here and these config is specific to only this apps or workspace
    },
  },
];
