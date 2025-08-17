"use strict";
const micromatch = require("micromatch");
module.exports = {
  meta: { type: "problem", docs: { description: "Disallow cross-imports from pages/* and Seo in sections/*" } },
  create(ctx) {
    const filename = ctx.getFilename();
    const isLanding = micromatch.isMatch(filename, "**/src/pages/index.tsx");
    const isSection = micromatch.isMatch(filename, "**/src/sections/**/*.tsx");

    return {
      ImportDeclaration(node) {
        const source = node.source.value || "";
        if (isLanding && source.startsWith("@/pages/")) {
          ctx.report({ node, message: "Landing must not import from pages/* — import sections/* instead." });
        }
        if (isSection && (source.includes("/Seo") || source.includes("/JsonLd"))) {
          ctx.report({ node, message: "Sections must not import Seo/JsonLd — route pages own metadata." });
        }
      }
    };
  }
};
