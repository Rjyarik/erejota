export type TrackEvent =
  | "hero_cta_click"
  | "showreel_open"
  | "package_selected"
  | "portfolio_view"
  | "portfolio_play"
  | "chat_open"
  | "chat_first_message"
  | "chat_voice_used"
  | "chat_works_shown"
  | "brief_started"
  | "brief_step"
  | "lead_submit"
  | "lead_submit_success"
  | "fallback_form_open";

/** No-op until a consent mechanism exists. */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function track(event: TrackEvent, props?: Record<string, unknown>): void {}
