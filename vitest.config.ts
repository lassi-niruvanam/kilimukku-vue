import { defineConfig } from "vitest/config";
import vue from "@vitejs/plugin-vue";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  test: {
    include: ["**/*.{test,spec,சோதனை}.?(c|m)[jt]s?(x)"],
    environment: "happy-dom",
    setupFiles: ["./சோதனை/கருவிகள்/சுட்டுப்பட்டத்_தத.ts"],
    coverage: {
      provider: "istanbul",
    },
  }
});
