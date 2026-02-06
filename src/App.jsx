import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './components/LanguageSwitcher';
import Welcome from './components/Welcome';
import Features from './components/Features';
import './App.css';

function App() {
  const { t } = useTranslation();

  return (
    <div className="app">
      <header>
        <h1>{t('nav.title')}</h1>
        <LanguageSwitcher />
      </header>
      <main>
        <Welcome />
        <Features />
      </main>
    </div>
  );
}

export default App;
