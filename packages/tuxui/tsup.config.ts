import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    index: "src/index.ts",
  },
  format: ["esm", "cjs"],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  treeshake: true,
  minify: false,
  external: ["react", "react-dom", "tailwindcss"],
  esbuildOptions(options) {
    options.banner = {
      js: "// TuxUI — minimal, Linux-inspired React components",
    };
  },
  // After build, the CSS is copied via a separate onSuccess step
  async onSuccess() {
    const { copyFileSync, mkdirSync } = await import("fs");
    mkdirSync("dist", { recursive: true });
    copyFileSync("src/tuxui.css", "dist/tuxui.css");
    console.log("✓ Copied tuxui.css → dist/tuxui.css");
  },
});
