import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User, Activity, Eye, EyeOff, ArrowRight } from 'lucide-react';

export default function Register() {
    const { isDark } = useTheme();
    const { t } = useLanguage();
    const { register, demoLogin, error, setError } = useAuth();
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPass, setConfirmPass] = useState('');
    const [showPass, setShowPass] = useState(false);
    const [loading, setLoading] = useState(false);
    const [localError, setLocalError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password !== confirmPass) {
            setLocalError('Passwords do not match');
            return;
        }
        if (password.length < 6) {
            setLocalError('Password must be at least 6 characters');
            return;
        }
        setLocalError('');
        setLoading(true);
        try {
            await register(name, email, password);
            navigate('/');
        } catch (err) {
            // Error handled by AuthContext
        }
        setLoading(false);
    };

    return (
        <div className={`min-h-screen flex items-center justify-center p-4 relative overflow-hidden ${isDark ? 'bg-navy-950' : 'bg-gradient-to-br from-medical-50 via-white to-medical-100'
            }`}>
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className={`absolute -top-40 -left-40 w-80 h-80 rounded-full blur-3xl opacity-20 ${isDark ? 'bg-neon-blue' : 'bg-medical-400'
                    }`} />
                <div className={`absolute -bottom-40 -right-40 w-80 h-80 rounded-full blur-3xl opacity-20 ${isDark ? 'bg-medical-500' : 'bg-medical-300'
                    }`} />
            </div>

            <div className={`w-full max-w-md rounded-2xl p-8 relative animate-fade-in ${isDark
                    ? 'bg-navy-800/80 backdrop-blur-xl border border-navy-700 shadow-2xl shadow-neon-blue/5'
                    : 'bg-white/80 backdrop-blur-xl border border-medical-200 shadow-2xl shadow-medical-500/10'
                }`}>
                <div className="text-center mb-8">
                    <div className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-4 ${isDark
                            ? 'bg-gradient-to-br from-neon-blue to-medical-500 shadow-lg shadow-neon-blue/30'
                            : 'bg-gradient-to-br from-medical-500 to-medical-700 shadow-lg shadow-medical-500/30'
                        }`}>
                        <Activity className="w-8 h-8 text-white" />
                    </div>
                    <h1 className={`text-2xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {t('createAccount')}
                    </h1>
                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                        {t('tagline')}
                    </p>
                </div>

                {(error || localError) && (
                    <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                        {localError || error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className={`block text-sm font-medium mb-1.5 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                            {t('name')}
                        </label>
                        <div className="relative">
                            <User className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className={`input-field pl-10 ${isDark ? 'bg-navy-900 border-navy-700' : ''}`}
                                placeholder="John Doe"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className={`block text-sm font-medium mb-1.5 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                            {t('email')}
                        </label>
                        <div className="relative">
                            <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className={`input-field pl-10 ${isDark ? 'bg-navy-900 border-navy-700' : ''}`}
                                placeholder="you@example.com"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className={`block text-sm font-medium mb-1.5 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                            {t('password')}
                        </label>
                        <div className="relative">
                            <Lock className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                            <input
                                type={showPass ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className={`input-field pl-10 pr-10 ${isDark ? 'bg-navy-900 border-navy-700' : ''}`}
                                placeholder="••••••••"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPass(!showPass)}
                                className={`absolute right-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}
                            >
                                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>

                    <div>
                        <label className={`block text-sm font-medium mb-1.5 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                            {t('confirmPassword')}
                        </label>
                        <div className="relative">
                            <Lock className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                            <input
                                type={showPass ? 'text' : 'password'}
                                value={confirmPass}
                                onChange={(e) => setConfirmPass(e.target.value)}
                                className={`input-field pl-10 ${isDark ? 'bg-navy-900 border-navy-700' : ''}`}
                                placeholder="••••••••"
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full justify-center text-base py-3"
                    >
                        {loading ? <span className="spinner w-5 h-5 border-2 border-white/30 border-t-white"></span> : (
                            <>
                                {t('createAccount')}
                                <ArrowRight className="w-4 h-4" />
                            </>
                        )}
                    </button>
                </form>

                <p className={`text-center mt-6 text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    {t('hasAccount')}{' '}
                    <Link to="/login" className={`font-semibold hover:underline ${isDark ? 'text-neon-blue' : 'text-medical-600'
                        }`}>
                        {t('login')}
                    </Link>
                </p>
            </div>
        </div>
    );
}
