export const connectionIssues = {
  connect: "The VPN will not connect",
  drops: "The VPN keeps disconnecting",
  slow: "The connection is slow",
  website: "One website or app will not load",
} as const;

export const networkTypes = {
  wifi: "Wi-Fi",
  mobile: "Cellular / mobile data",
} as const;

export const baselineResults = {
  unknown: "I have not checked",
  works: "Yes, the same task works without the VPN",
  fails: "No, it also fails without the VPN",
} as const;

export type TroubleshootingAnswers = {
  issue: keyof typeof connectionIssues;
  network: keyof typeof networkTypes;
  baseline: keyof typeof baselineResults;
};

export function getTroubleshootingPlan({ issue, network, baseline }: TroubleshootingAnswers) {
  const steps: string[] = [];

  if (baseline === "unknown") {
    steps.push("On a trusted network, pause sensitive activity, disconnect the VPN briefly, and retry the same task. Record whether it works, then reconnect. If you cannot safely disconnect, skip this comparison and tell support the baseline is unknown.");
  } else if (baseline === "fails") {
    steps.push("The task also fails without the VPN, so start with the underlying connection or the service itself. This result does not isolate a VPN fault. Check another website, then try another trusted network if available.");
  } else {
    steps.push("The task works without the VPN. Keep the same device and network for the next comparison, reconnect the VPN, and change only one setting at a time.");
  }

  if (network === "wifi") {
    steps.push("If this Wi-Fi uses a hotel, café, or airport sign-in page, complete that network’s sign-in before connecting the VPN. Avoid sensitive browsing while disconnected. If permitted, compare with a trusted Wi-Fi network or mobile data.");
  } else {
    steps.push("Check whether mobile data works in this location and whether you have a usable signal and data allowance. Try again while stationary, then compare with trusted Wi-Fi if available; note whether the problem follows the network.");
  }

  const issueSteps: Record<TroubleshootingAnswers["issue"], string[]> = {
    connect: [
      "Open Aura VPN and retry the connection. If the operating system asks to allow a VPN configuration, review and accept the prompt for Aura VPN. Check for an app update in the official store.",
      "Try a second VPN location. If another VPN or network-filtering app is active, check for a conflict. On a work or school device, ask the administrator before changing managed settings.",
    ],
    drops: [
      "Keep the device on one network and observe when the disconnect occurs: while actively using it, after the screen locks, or when moving between Wi-Fi and mobile data. Record the time and time zone.",
      "Reconnect and try a second VPN location. If the drop only happens after locking the screen, check the device’s power and background-app settings. Ask support for instructions for your OS version instead of disabling protections broadly.",
    ],
    slow: [
      "Choose a nearby VPN location, pause large downloads, and repeat the same task on the same device. Try a second nearby location to see whether the slowdown is limited to one server.",
      "For a speed comparison on a trusted network, use the same test server with and without the VPN and repeat each measurement. Record download speed, upload speed, and latency separately. A single result cannot distinguish congestion from VPN overhead.",
    ],
    website: [
      "Try another website through the VPN. If other sites work, note the failing service and its exact error. A working tunnel does not guarantee that a particular service accepts VPN connections.",
      "Check the service’s status and VPN policy. Do not repeatedly change accounts or payment information to work around an access restriction. If only that service fails, its support team may need to explain the restriction.",
    ],
  };

  steps.push(...issueSteps[issue]);
  steps.push("Reconnect the VPN after any comparison. If the problem persists, send support your device model, OS version, Aura VPN version, selected VPN location, time of the failure, and the observations above. Do not include passwords, payment details, or browsing history.");

  return {
    heading: baseline === "fails" ? "Check the underlying connection first" : "Work through one comparison at a time",
    steps,
    summary: [
      "Aura VPN connection troubleshooting",
      `Problem: ${connectionIssues[issue]}`,
      `Network: ${networkTypes[network]}`,
      `Without VPN: ${baselineResults[baseline]}`,
      "Device / OS / app version: ",
      "VPN location: ",
      "Failure time and time zone: ",
      "Checks tried and results: ",
    ].join("\n"),
  };
}
