import { z } from "zod";
import { Activity } from "@barry-rocks/sdk/workflows";

export const macosAppQa = Activity({
  name: "macos-app-qa",
  description: "QA a native macOS app through its accessibility tree. Use when asked to test, verify, or check a Mac app's UI — whether a window renders, whether a control works, or whether a UI change actually took effect.",
  input: z.object({}),
  output: z.string(),
  timeout: "10m",
  agent: { instructions: "./skills/macos-app-qa/SKILL.md", context: [] },
});
