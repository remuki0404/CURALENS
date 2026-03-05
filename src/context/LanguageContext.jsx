import { createContext, useContext, useState } from 'react';
import translations from '../config/languages';

const LanguageContext = createContext();

const languageNames = {
    en: 'English',
    ta: 'தமிழ்',
    hi: 'हिन्दी',
    te: 'తెలుగు',
    ml: 'മലയാളം',
};

export function LanguageProvider({ children }) {
    const [language, setLanguage] = useState(() => {
        return localStorage.getItem('curalens-lang') || 'en';
    });

    const t = (key) => {
        return translations[language]?.[key] || translations.en[key] || key;
    };

    const changeLanguage = (lang) => {
        setLanguage(lang);
        localStorage.setItem('curalens-lang', lang);
    };

    return (
        <LanguageContext.Provider value={{ language, changeLanguage, t, languageNames }}>
            {children}
        </LanguageContext.Provider>
    );
}

export const useLanguage = () => useContext(LanguageContext);
