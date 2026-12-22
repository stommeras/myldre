import { configDefaults, defineConfig } from "vitest/config";
import solid from "@solidjs/vite-plugin";

export default defineConfig({
  plugins: [solid()],
  test: { environment: "node", exclude: [...configDefaults.exclude, ".claude/**"] },
});
