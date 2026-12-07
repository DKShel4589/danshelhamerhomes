/**
 * Runs after Netlify verifies a form submission (spam filtering already
 * applied). The file name is submission-created, which is the form event
 * Netlify still routes as submission_created. The formSubmitted method is
 * the current handler for that same event.
 *
 * FUB_API_KEY, FUB_DRY_RUN, and FUB_ACTION_PLANS_ENABLED are read from
 * process.env here and nowhere else. The key is never written to the
 * client, the repo, or the logs. When FUB_DRY_RUN=true the would-be
 * payload is logged without personal data and Follow Up Boss is not called.
 * Action plans run unless FUB_ACTION_PLANS_ENABLED=false.
 */
import type { FormSubmittedEvent } from '@netlify/functions';
import { deliverToFollowUpBoss } from './fub-deliver.ts';

export default {
  async formSubmitted(event: FormSubmittedEvent) {
    try {
      await deliverToFollowUpBoss(event?.data ?? {}, {
        FUB_API_KEY: process.env.FUB_API_KEY,
        FUB_DRY_RUN: process.env.FUB_DRY_RUN,
        FUB_ACTION_PLANS_ENABLED: process.env.FUB_ACTION_PLANS_ENABLED,
      });
    } catch {
      console.error('FUB submission handler error');
    }
  },
};
