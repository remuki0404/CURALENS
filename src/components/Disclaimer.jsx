import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { AlertTriangle } from 'lucide-react';

export default function Disclaimer() {
    const { isDark } = useTheme();
    const { t } = useLanguage();

    return (
        <div className={`flex items-start gap-3 px-4 py-3 rounded-xl text-sm ${isDark
                ? 'bg-amber-500/10 border border-amber-500/20 text-amber-200'
                : 'bg-amber-50 border border-amber-200 text-amber-800'
            }`}>
            <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <p className="leading-relaxed">{t('disclaimer')}</p>
        </div>
    );
}
