import assert from "node:assert/strict";
import test from "node:test";
import { getTroubleshootingPlan } from "../src/lib/vpnTroubleshooting.ts";

test("a failing baseline starts with the underlying connection instead of diagnosing a VPN fault", () => {
  const plan = getTroubleshootingPlan({ issue: "connect", network: "wifi", baseline: "fails" });
  assert.match(plan.heading, /underlying connection/);
  assert.match(plan.steps[0], /does not isolate a VPN fault/);
});

test("an unknown baseline offers a safe way to skip the disconnected test", () => {
  const plan = getTroubleshootingPlan({ issue: "slow", network: "mobile", baseline: "unknown" });
  assert.match(plan.steps[0], /trusted network/);
  assert.match(plan.steps[0], /skip this comparison/);
  assert.match(plan.summary, /Without VPN: I have not checked/);
  assert.doesNotMatch(plan.steps.join(" "), /complete that network’s sign-in/);
});

test("a single-service failure does not promise that switching VPN locations will bypass restrictions", () => {
  const plan = getTroubleshootingPlan({ issue: "website", network: "wifi", baseline: "works" });
  assert.match(plan.steps.join(" "), /does not guarantee/);
  assert.match(plan.steps.join(" "), /service’s status and VPN policy/);
});

test("all supported answer combinations produce a usable plan and a matching support template", () => {
  for (const issue of ["connect", "drops", "slow", "website"]) {
    for (const network of ["wifi", "mobile"]) {
      for (const baseline of ["unknown", "works", "fails"]) {
        const plan = getTroubleshootingPlan({ issue, network, baseline });
        assert.ok(plan.steps.length >= 4);
        assert.ok(plan.steps.every((step) => typeof step === "string" && step.length > 0));
        assert.match(plan.steps.at(-1), /Reconnect the VPN/);
        assert.doesNotMatch(plan.summary, /undefined/);
        assert.match(plan.summary, /Checks tried and results:/);
      }
    }
  }
});
