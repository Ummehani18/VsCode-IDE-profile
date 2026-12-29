import type { Lang } from '../i18n';

/**
 * Text that can exist in more than one language.
 * `ja` is optional: until a reviewed Japanese translation is supplied, the English text is shown.
 */
export interface LText {
  en: string;
  ja?: string;
}

export interface Localized {
  text: string;
  /** Language the returned text is actually written in. */
  lang: Lang;
}

/** Returns the text for `lang`, falling back to English when no (non-empty) translation exists. */
export function localize(value: LText, lang: Lang): Localized {
  if (lang === 'ja' && value.ja) return { text: value.ja, lang: 'ja' };
  return { text: value.en, lang: 'en' };
}

/**
 * Value for an HTML `lang` attribute on a piece of text: set only when the text is in a different
 * language from the page (e.g. English fallback shown while the UI is Japanese), so screen readers
 * pronounce it correctly. Returns undefined when no attribute is needed.
 */
export function langAttr(localized: Localized, uiLang: Lang): Lang | undefined {
  return localized.lang !== uiLang ? localized.lang : undefined;
}
