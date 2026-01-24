import { config } from "@vue/test-utils";

// Global mocks if needed
config.global.mocks = {
  $t: (key: string) => key,
  $localePath: (path: string) => path,
};
