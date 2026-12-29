/* Chyby, na které bot reaguje různě: chybějící podklady, vyčerpaný limit a špatné nastavení. */
export class NoNotesError extends Error {}
export class QuotaError extends Error {}
export class SetupError extends Error {}
