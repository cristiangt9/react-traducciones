import { useTranslation, Trans } from 'react-i18next';

function Welcome() {
  const { t, i18n } = useTranslation();

  const languageNames = { es: 'Espa\u00f1ol', en: 'English', fr: 'Fran\u00e7ais' };

  return (
    <section className="welcome">
      <h2>{t('welcome.greeting', { name: 'Developer' })}</h2>
      <p>{t('welcome.subtitle')}</p>
      <p className="current-lang">
        <Trans
          i18nKey="welcome.currentLanguage"
          values={{ lang: languageNames[i18n.language] || i18n.language }}
          components={{ strong: <strong /> }}
        />
      </p>
    </section>
  );
}

export default Welcome;
