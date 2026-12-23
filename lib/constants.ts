/** Separate cookie for the admin credential system. */
export const ADMIN_SESSION_COOKIE = "kca_admin_session";

/** Shortest password accepted for an admin account. */
export const MIN_PASSWORD_LENGTH = 8;

/**
 * Marks Stripe payments made through this app. The Kingdom Culture Academy shares the same Stripe account,
 * and each site's webhook receives every event, so each one only handles payments tagged for itself.
 */
export const STRIPE_APP = "keynote";
