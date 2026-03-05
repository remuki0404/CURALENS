import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import Disclaimer from '../components/Disclaimer';
import {
    Upload, MessageSquare, FileText, Brain,
    Lightbulb, TrendingUp, Heart, Stethoscope,
    ArrowRight, Activity, Sparkles
} from 'lucide-react';

export default function Dashboard() {
    const { isDark } = useTheme();
    const { t } = useLanguage();
    const { user } = useAuth();

    const cards = [
        {
            to: '/upload',
            icon: Upload,
            title: t('uploadCard'),
            desc: t('uploadDesc'),
            gradient: 'from-blue-500 to-cyan-500',
            darkGradient: 'from-blue-600 to-cyan-600',
            iconBg: 'bg-blue-500/10',
        },
        {
            to: '/chat',
            icon: MessageSquare,
            title: t('chatCard'),
            desc: t('chatDesc'),
            gradient: 'from-violet-500 to-purple-500',
            darkGradient: 'from-violet-600 to-purple-600',
            iconBg: 'bg-violet-500/10',
        },
        {
            to: '/reports',
            icon: FileText,
            title: t('reportsCard'),
            desc: t('reportsDesc'),
            gradient: 'from-emerald-500 to-teal-500',
            darkGradient: 'from-emerald-600 to-teal-600',
            iconBg: 'bg-emerald-500/10',
        },
        {
            to: '/insights',
            icon: Brain,
            title: t('insightsCard'),
            desc: t('insightsDesc'),
            gradient: 'from-rose-500 to-pink-500',
            darkGradient: 'from-rose-600 to-pink-600',
            iconBg: 'bg-rose-500/10',
        },
        {
            to: '/insights',
            icon: Lightbulb,
            title: t('suggestionsCard'),
            desc: t('suggestionsDesc'),
            gradient: 'from-amber-500 to-orange-500',
            darkGradient: 'from-amber-600 to-orange-600',
            iconBg: 'bg-amber-500/10',
        },
        {
            to: '/insights',
            icon: TrendingUp,
            title: t('trendsCard'),
            desc: t('trendsDesc'),
            gradient: 'from-indigo-500 to-blue-500',
            darkGradient: 'from-indigo-600 to-blue-600',
            iconBg: 'bg-indigo-500/10',
        },
    ];

    return (
        <div className="page-enter">
            {/* Hero Section */}
            <div className={`relative overflow-hidden ${isDark ? 'bg-navy-900' : 'bg-gradient-to-br from-medical-500 to-medical-700'
                }`}>
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full blur-3xl opacity-20 bg-white" />
                    <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full blur-3xl opacity-10 bg-white" />
                    {/* Floating particles */}
                    <div className="absolute top-1/4 left-1/3 w-1 h-1 bg-white/40 rounded-full animate-float" />
                    <div className="absolute top-3/4 right-1/3 w-1.5 h-1.5 bg-white/30 rounded-full animate-float" style={{ animationDelay: '2s' }} />
                    <div className="absolute top-1/2 left-2/3 w-1 h-1 bg-white/50 rounded-full animate-float" style={{ animationDelay: '4s' }} />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="text-white max-w-lg">
                            <div className="flex items-center gap-2 mb-3">
                                <Sparkles className="w-5 h-5 text-yellow-300" />
                                <span className="text-sm font-medium text-white/80">AI-Powered Healthcare</span>
                            </div>
                            <h1 className="text-3xl md:text-4xl font-bold mb-3 leading-tight">
                                {t('welcome')}, <span className="text-yellow-300">{user?.displayName || 'User'}</span>! 👋
                            </h1>
                            <p className="text-lg text-white/80 leading-relaxed">
                                {t('tagline')}. Upload your lab report and let AI analyze your results in simple language.
                            </p>
                            <Link
                                to="/upload"
                                className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-white text-medical-700 font-bold rounded-xl hover:bg-gray-50 transition-all hover:shadow-lg hover:-translate-y-0.5"
                            >
                                <Upload className="w-5 h-5" />
                                {t('uploadCard')}
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>

                        {/* Statistics cards */}
                        <div className="flex gap-4">
                            <div className={`rounded-2xl p-5 text-center min-w-[120px] ${isDark ? 'bg-white/5 backdrop-blur-lg border border-white/10' : 'bg-white/10 backdrop-blur-lg border border-white/20'
                                }`}>
                                <Heart className="w-8 h-8 text-red-300 mx-auto mb-2" />
                                <p className="text-2xl font-bold text-white">8</p>
                                <p className="text-xs text-white/60">Tests Supported</p>
                            </div>
                            <div className={`rounded-2xl p-5 text-center min-w-[120px] ${isDark ? 'bg-white/5 backdrop-blur-lg border border-white/10' : 'bg-white/10 backdrop-blur-lg border border-white/20'
                                }`}>
                                <Stethoscope className="w-8 h-8 text-cyan-300 mx-auto mb-2" />
                                <p className="text-2xl font-bold text-white">5</p>
                                <p className="text-xs text-white/60">Languages</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Cards Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {cards.map((card, i) => {
                        const Icon = card.icon;
                        return (
                            <Link
                                key={i}
                                to={card.to}
                                className={`group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${isDark
                                        ? 'bg-navy-800 border border-navy-700 hover:border-neon-blue/30 hover:shadow-neon-blue/10'
                                        : 'bg-white border border-medical-100 hover:border-medical-300 hover:shadow-medical-500/10'
                                    }`}
                                style={{ animationDelay: `${i * 100}ms` }}
                            >
                                {/* Gradient top accent */}
                                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${isDark ? card.darkGradient : card.gradient} opacity-0 group-hover:opacity-100 transition-opacity`} />

                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all group-hover:scale-110 ${isDark ? 'bg-white/5' : card.iconBg
                                    }`}>
                                    <Icon className={`w-6 h-6 ${isDark ? 'text-neon-blue' : 'text-medical-600'}`} />
                                </div>
                                <h3 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                                    {card.title}
                                </h3>
                                <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                                    {card.desc}
                                </p>
                                <div className={`flex items-center gap-1 mt-4 text-sm font-medium ${isDark ? 'text-neon-blue' : 'text-medical-600'
                                    }`}>
                                    <span>Get Started</span>
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </Link>
                        );
                    })}
                </div>

                {/* Daily Health Tips */}
                <div className={`mt-10 rounded-2xl p-6 ${isDark ? 'bg-navy-800 border border-navy-700' : 'bg-white border border-medical-100'
                    }`}>
                    <h2 className={`text-xl font-bold mb-4 flex items-center gap-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        <Lightbulb className="w-5 h-5 text-amber-500" />
                        Daily Health Tips
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {[
                            "💧 Drink at least 8 glasses of water today",
                            "🥗 Include fruits and vegetables in every meal",
                            "🏃 Take a 30-minute walk or exercise",
                            "😴 Aim for 7-8 hours of quality sleep tonight",
                            "🧘 Practice 10 minutes of mindfulness",
                            "📊 Track your health metrics regularly"
                        ].map((tip, i) => (
                            <div key={i} className={`flex items-start gap-2 p-3 rounded-xl text-sm ${isDark ? 'bg-white/5 text-gray-300' : 'bg-medical-50 text-gray-700'
                                }`}>
                                {tip}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Disclaimer */}
                <div className="mt-8">
                    <Disclaimer />
                </div>
            </div>
        </div>
    );
}
