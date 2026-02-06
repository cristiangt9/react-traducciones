import { useState } from 'react';
import { useTranslation } from 'react-i18next';

function Features() {
  const { t } = useTranslation();
  const [count, setCount] = useState(1);

  const featureKeys = [
    'basic',
    'interpolation',
    'pluralization',
    'detection',
    'switching',
  ];

  return (
    <section className="features">
      <h2>{t('features.title')}</h2>

      <ul>
        {featureKeys.map((key) => (
          <li key={key}>{t(`features.${key}`)}</li>
        ))}
      </ul>

      <div className="plural-demo">
        <h3>{t('features.pluralDemo')}</h3>
        <p className="message-count">{t('features.message', { count })}</p>
        <div className="plural-controls">
          <button
            onClick={() => setCount((c) => Math.max(0, c - 1))}
            disabled={count === 0}
          >
            {t('features.removeMessage')}
          </button>
          <span className="count-badge">{count}</span>
          <button onClick={() => setCount((c) => c + 1)}>
            {t('features.addMessage')}
          </button>
        </div>
      </div>
    </section>
  );
}

export default Features;
