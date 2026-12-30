import { DodonaEnvironment } from "../dodonaEnvironment";
import { pluralise } from "../util/base";

export const INVALID_TOKEN_MSG = (env: DodonaEnvironment) =>
    `Your API token for the ${env.titlecase()} environment is invalid or has expired. You can create a new one under "Sign-in and security" on your profile page.`;
export const MISSING_TOKEN_MSG = (env: DodonaEnvironment) =>
    `You have not yet configured an API token for the ${env.titlecase()} environment.`;
export const UNREAD_NOTIFICATION_MSG = (amount: number) =>
    `You have ${amount} new unread ${pluralise(amount, "notification")}.`;