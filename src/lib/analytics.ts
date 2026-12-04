/**
 * Analytics slot. Nothing here is loaded until both fields are real values.
 * TODO: analytics provider — name the tool only after the privacy policy mentions it.
 * TODO: analytics id — leave this empty. Do not paste a tracking ID before the policy is updated.
 * CRM notes (Follow Up Boss) and live IDX search are future steps. See the README.
 */
export const analytics = {
  provider: '',
  measurementId: '',
};

export function analyticsEnabled(): boolean {
  return Boolean(analytics.provider.trim() && analytics.measurementId.trim() && !/^todo\b/i.test(analytics.measurementId.trim()));
}
