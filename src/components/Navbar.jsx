import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import {
    LayoutDashboard, Upload, Brain, MessageSquare,
    FileText, Sun, Moon, Globe, LogOut, User,
    Menu, X, Activity, CheckCircle2
} from 'lucide-react';

export default function Navbar() {
    const { isDark, toggleTheme } = useTheme();
    const { language, changeLanguage, t, languageNames } = useLanguage();
    const { user, logout, demoLogout } = useAuth();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [langOpen, setLangOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
        } catch {
            demoLogout();
        }
        navigate('/login');
    };

    const navLinks = [
        { path: '/', icon: LayoutDashboard, label: t('dashboard') },
        { path: '/upload', icon: Upload, label: t('uploadReport') },
        { path: '/insights', icon: Brain, label: t('healthInsights') },
        { path: '/chat', icon: MessageSquare, label: t('aiAssistant') },
        { path: '/reports', icon: FileText, label: t('previousReports') },
        { path: '/doctor-verification', icon: CheckCircle2, label: 'Doctor Portal' },
    ];

    return (
        <nav className={`sticky top-0 z-50 backdrop-blur-xl border-b transition-all duration-300 ${isDark
            ? 'bg-navy-900/90 border-navy-700'
            : 'bg-white/90 border-medical-200'
            }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${isDark
                            ? 'bg-gradient-to-br from-neon-blue to-medical-500 shadow-lg shadow-neon-blue/20'
                            : 'bg-gradient-to-br from-medical-500 to-medical-700 shadow-lg shadow-medical-500/20'
                            }`}>
                            <Activity className="w-5 h-5 text-white" />
                        </div>
                        <span className={`text-xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-medical-800'
                            }`}>
                            CURA<span className={isDark ? 'text-neon-blue' : 'text-medical-500'}>LENS</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) => {
                            const Icon = link.icon;
                            const isActive = location.pathname === link.path;
                            return (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
                                        ? isDark
                                            ? 'bg-neon-blue/15 text-neon-blue'
                                            : 'bg-medical-100 text-medical-700'
                                        : isDark
                                            ? 'text-gray-400 hover:text-white hover:bg-white/5'
                                            : 'text-gray-600 hover:text-medical-700 hover:bg-medical-50'
                                        }`}
                                >
                                    <Icon className="w-4 h-4" />
                                    {link.label}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Right Controls */}
                    <div className="flex items-center gap-2">
                        {/* Language Selector */}
                        <div className="relative">
                            <button
                                onClick={() => setLangOpen(!langOpen)}
                                className={`flex items-center gap-1 px-2 py-1.5 rounded-lg text-sm transition-all ${isDark
                                    ? 'text-gray-400 hover:text-white hover:bg-white/5'
                                    : 'text-gray-600 hover:text-medical-700 hover:bg-medical-50'
                                    }`}
                            >
                                <Globe className="w-4 h-4" />
                                <span className="hidden sm:inline">{languageNames[language]}</span>
                            </button>
                            {langOpen && (
                                <div className={`absolute right-0 top-full mt-1 rounded-xl shadow-xl border overflow-hidden z-50 min-w-[140px] ${isDark ? 'bg-navy-800 border-navy-700' : 'bg-white border-medical-200'
                                    }`}>
                                    {Object.entries(languageNames).map(([code, name]) => (
                                        <button
                                            key={code}
                                            onClick={() => { changeLanguage(code); setLangOpen(false); }}
                                            className={`w-full text-left px-4 py-2.5 text-sm transition-all ${language === code
                                                ? isDark ? 'bg-neon-blue/15 text-neon-blue' : 'bg-medical-100 text-medical-700'
                                                : isDark ? 'text-gray-300 hover:bg-white/5' : 'text-gray-700 hover:bg-medical-50'
                                                }`}
                                        >
                                            {name}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Theme Toggle */}
                        <button
                            onClick={toggleTheme}
                            className={`p-2 rounded-lg transition-all ${isDark
                                ? 'text-yellow-400 hover:bg-yellow-400/10'
                                : 'text-medical-600 hover:bg-medical-50'
                                }`}
                            title={isDark ? 'Light Mode' : 'Dark Mode'}
                        >
                            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </button>

                        {/* Profile */}
                        <div className={`hidden sm:flex items-center gap-2 px-2.5 py-1.5 rounded-lg ${isDark ? 'bg-white/5' : 'bg-medical-50'
                            }`}>
                            <User className={`w-4 h-4 ${isDark ? 'text-neon-blue' : 'text-medical-600'}`} />
                            <span className={`text-sm font-medium truncate max-w-[100px] ${isDark ? 'text-gray-300' : 'text-gray-700'
                                }`}>
                                {user?.displayName || 'User'}
                            </span>
                        </div>

                        {/* Logout */}
                        <button
                            onClick={handleLogout}
                            className={`p-2 rounded-lg transition-all ${isDark
                                ? 'text-red-400 hover:bg-red-400/10'
                                : 'text-red-500 hover:bg-red-50'
                                }`}
                            title={t('logout')}
                        >
                            <LogOut className="w-5 h-5" />
                        </button>

                        {/* Mobile Menu Toggle */}
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className={`lg:hidden p-2 rounded-lg ${isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-medical-700'
                                }`}
                        >
                            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div className={`lg:hidden border-t animate-slide-up ${isDark ? 'bg-navy-900 border-navy-700' : 'bg-white border-medical-200'
                    }`}>
                    <div className="px-4 py-3 space-y-1">
                        {navLinks.map((link) => {
                            const Icon = link.icon;
                            const isActive = location.pathname === link.path;
                            return (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setMobileOpen(false)}
                                    className={`flex items-center gap-3 px-3 py-3 rounded-lg font-medium transition-all ${isActive
                                        ? isDark ? 'bg-neon-blue/15 text-neon-blue' : 'bg-medical-100 text-medical-700'
                                        : isDark ? 'text-gray-400 hover:bg-white/5' : 'text-gray-600 hover:bg-medical-50'
                                        }`}
                                >
                                    <Icon className="w-5 h-5" />
                                    {link.label}
                                </Link>
                            );
                        })}
                    </div>
                </div>
            )}
        </nav>
    );
}
