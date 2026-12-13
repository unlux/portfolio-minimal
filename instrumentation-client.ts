import posthog from "posthog-js";

const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;

if (key && host) {
  posthog.init(key, {
    api_host: host,
    defaults: "2025-05-24",
    // Visits are recorded (the footer says so). Inputs are masked, console
    // output is never sent, and surveys are off, so their script never loads.
    session_recording: { maskAllInputs: true },
    enable_recording_console_log: false,
    disable_surveys: true,
  });
}
