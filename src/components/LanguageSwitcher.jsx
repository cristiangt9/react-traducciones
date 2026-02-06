import { useTranslation } from 'react-i18next';

const languages = ['es', 'en', 'fr'];

function LanguageSwitcher() {
  const { t, i18n } = useTranslation();

  return (
    <div className="language-switcher">
      {languages.map((lang) => (
        <button
          key={lang}
          onClick={() => i18n.changeLanguage(lang)}
          className={i18n.language === lang ? 'active' : ''}
        >
          {t(`languages.${lang}`)}
        </button>
      ))}
    </div>
  );
}

export default LanguageSwitcher;
