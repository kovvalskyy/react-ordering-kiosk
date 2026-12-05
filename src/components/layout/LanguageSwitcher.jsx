import { useI18n } from '@/store/I18nContext';

export default function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n();

  return (
    <div className="language-switcher" role="group" aria-label="Language switcher">
      <button
        type="button"
        className={locale === 'pl' ? 'lang-btn is-active' : 'lang-btn'}
        onClick={() => setLocale('pl')}
      >
        {t('lang.pl')}
      </button>
      <button
        type="button"
        className={locale === 'en' ? 'lang-btn is-active' : 'lang-btn'}
        onClick={() => setLocale('en')}
      >
        {t('lang.en')}
      </button>
    </div>
  );
}
