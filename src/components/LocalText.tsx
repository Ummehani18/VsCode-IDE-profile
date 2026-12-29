import { useI18n } from '../i18n';
import { langAttr, localize, type LText } from '../lib/localize';

/** Renders translatable text; English is shown (and marked lang="en") when no translation exists yet. */
export default function LocalText({ value }: { value: LText }) {
  const { lang } = useI18n();
  const localized = localize(value, lang);
  return <span lang={langAttr(localized, lang)}>{localized.text}</span>;
}

/** Returns a function that resolves a translatable value to a plain string (for aria-labels etc.). */
export function useLocalize(): (value: LText) => string {
  const { lang } = useI18n();
  return (value) => localize(value, lang).text;
}
