import { z } from "zod";
import { Workflow, activitiesFrom } from "@barry-rocks/sdk/workflows";
import type * as activities from "./activities.js";

const activity = activitiesFrom<typeof activities>();

export const macosAppQa = Workflow({
  name: "macos-app-qa",
  description: "QA a native macOS app through its accessibility tree. Use when asked to test, verify, or check a Mac app's UI — whether a window renders, whether a control works, or whether a UI change actually took effect.",
  input: z.object({}),
  output: z.string(),
  uses: ["macos-app-qa"],
  slashCommand: true,
  *run(input) {
    return yield* activity("macos-app-qa", input);
  },
});
