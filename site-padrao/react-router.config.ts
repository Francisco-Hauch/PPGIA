import type { Config } from "@react-router/dev/config";

const basename = process.env.BASE_PATH ?? "/";

export default {
  appDirectory: "src",
  ssr: false,
  basename,
  async prerender() {
    return ["/"];
  },
} satisfies Config;
