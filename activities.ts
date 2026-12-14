import { z } from "zod";
import { Activity } from "@barry-rocks/sdk/workflows";

export const macosAppQa = Activity({
  name: "macos-app-qa",
  description: "QA a native macOS app through its accessibility tree. Use when asked to test, verify, or check a Mac app's UI — whether a window renders, whether a control works, or whether a UI change actually took effect.",
  input: z.object({}),
  output: z.string(),
  timeout: "10m",
  requires: {
    tools: [
      "macos-app-testing:status",
      "macos-app-testing:list_running_apps",
      "macos-app-testing:list_windows",
      "macos-app-testing:snapshot_ui",
      "macos-app-testing:find_element",
      "macos-app-testing:wait_for_element",
      "macos-app-testing:assert_window_healthy",
      "macos-app-testing:screenshot_app",
      "macos-app-testing:click_element",
      "macos-app-testing:set_element_value",
    ],
  },
  agent: { instructions: "./skills/macos-app-qa/SKILL.md", context: [] },
});
