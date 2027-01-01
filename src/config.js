// Where "Request access" goes.
// Set VITE_FORM_ENDPOINT in Vercel (e.g. a Formspree / Basin / own API URL) to POST {email, source} as JSON.
// Without it, the form opens the visitor's mail client addressed to CONTACT_EMAIL.
export const CONTACT_EMAIL = 'hello@klarvo.space';
export const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || '';
