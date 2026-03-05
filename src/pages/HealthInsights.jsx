import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { analyzeLabResult } from '../services/analysisEngine';
import { getAllSuggestions, getDailyHealthTips } from '../services/healthSuggestions';
import medicalKnowledge from '../config/medicalKnowledge';
import Disclaimer from '../components/Disclaimer';
import RiskMeter from '../components/RiskMeter';
import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale, LinearScale, PointElement, LineElement,
    Title, Tooltip, Legend, Filler
} from 'chart.js';
import {
    Brain, TrendingUp, Lightbulb, Heart,
    CheckCircle, Clock, BarChart3
} from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

export default function HealthInsights() {
    const { isDark } = useTheme();
    const { t } = useLanguage();
    const [activeTab, setActiveTab] = useState('insights');
    const [followUpResponse, setFollowUpResponse] = useState(null);

    // Load reports from localStorage
    const reports = JSON.parse(localStorage.getItem('curalens-reports') || '[]');
    const latestReport = reports[0]?.results || [];

    // Demo analysis for display
    const demoResults = [
        analyzeLabResult('hemoglobin', 11.5),
        analyzeLabResult('wbc', 8500),
        analyzeLabResult('glucose', 115),
        analyzeLabResult('cholesterol', 225),
        analyzeLabResult('creatinine', 0.9),
        analyzeLabResult('rbc', 4.5),
        analyzeLabResult('platelets', 250000),
        analyzeLabResult('urea', 18),
    ];

    const results = latestReport.length > 0 ? latestReport : demoResults;
    const suggestions = getAllSuggestions(results);
    const dailyTips = getDailyHealthTips();

    // Trend data (demo)
    const trendLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    const [selectedTrend, setSelectedTrend] = useState('hemoglobin');
    const trendData = {
        hemoglobin: [12.5, 11.8, 11.5, 12.0, 12.3, 11.5],
        glucose: [95, 102, 110, 108, 115, 115],
        cholesterol: [190, 200, 210, 218, 225, 225],
    };

    const chartData = {
        labels: trendLabels,
        datasets: [{
            label: medicalKnowledge[selectedTrend]?.name || selectedTrend,
            data: trendData[selectedTrend] || [],
            borderColor: isDark ? '#00d4ff' : '#1a91eb',
            backgroundColor: isDark ? 'rgba(0,212,255,0.1)' : 'rgba(26,145,235,0.1)',
            fill: true,
            tension: 0.4,
            pointRadius: 5,
            pointBackgroundColor: isDark ? '#00d4ff' : '#1a91eb',
        }]
    };

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: isDark ? '#1a2744' : '#ffffff',
                titleColor: isDark ? '#f0f9ff' : '#111827',
                bodyColor: isDark ? '#cbd5e1' : '#6b7280',
                borderColor: isDark ? '#1e3a5f' : '#d1e9fb',
                borderWidth: 1,
            }
        },
        scales: {
            x: {
                grid: { color: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' },
                ticks: { color: isDark ? '#94a3b8' : '#6b7280' }
            },
            y: {
                grid: { color: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' },
                ticks: { color: isDark ? '#94a3b8' : '#6b7280' }
            }
        }
    };

    const tabs = [
        { id: 'insights', icon: Brain, label: t('healthInsights') },
        { id: 'trends', icon: TrendingUp, label: t('trendsCard') },
        { id: 'suggestions', icon: Lightbulb, label: t('suggestionsCard') },
    ];

    const handleFollowUp = (response) => {
        setFollowUpResponse(response);
        const existing = JSON.parse(localStorage.getItem('curalens-followups') || '[]');
        existing.push({ date: new Date().toISOString(), response });
        localStorage.setItem('curalens-followups', JSON.stringify(existing));
    };

    return (
        <div className="page-enter max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Tabs */}
            <div className={`flex gap-1 p-1 rounded-xl mb-8 inline-flex ${isDark ? 'bg-navy-800' : 'bg-medical-100'
                }`}>
                {tabs.map(tab => {
                    const Icon = tab.icon;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id
                                    ? isDark ? 'bg-neon-blue/15 text-neon-blue' : 'bg-white text-medical-700 shadow-sm'
                                    : isDark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            <Icon className="w-4 h-4" />
                            {tab.label}
                        </button>
                    );
                })}
            </div>

            {/* Insights Tab */}
            {activeTab === 'insights' && (
                <div className="space-y-6 animate-fade-in">
                    <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        📊 {t('healthInsights')}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {results.map((result, i) => (
                            <div key={i} className={`rounded-2xl p-5 ${isDark ? 'bg-navy-800 border border-navy-700' : 'bg-white border border-medical-200'
                                }`}>
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{result.testName}</h3>
                                    <RiskMeter riskLevel={result.riskLevel} />
                                </div>
                                <div className="flex justify-between mb-2">
                                    <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{t('patientValue')}</span>
                                    <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{result.patientValue} {result.unit}</span>
                                </div>
                                <div className="flex justify-between mb-3">
                                    <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{t('referenceRange')}</span>
                                    <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{result.referenceRange}</span>
                                </div>
                                {/* Mini bar */}
                                <div className={`h-2 rounded-full overflow-hidden ${isDark ? 'bg-navy-700' : 'bg-gray-200'}`}>
                                    <div className={`h-full rounded-full transition-all ${result.riskLevel === 'normal' ? 'bg-emerald-500' :
                                            result.riskLevel === 'mild' ? 'bg-amber-500' :
                                                result.riskLevel === 'moderate' ? 'bg-orange-500' : 'bg-red-500'
                                        }`} style={{ width: result.riskLevel === 'normal' ? '100%' : result.riskLevel === 'mild' ? '70%' : result.riskLevel === 'moderate' ? '40%' : '20%' }} />
                                </div>
                                <p className={`text-xs mt-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                                    {result.explanation?.substring(0, 100)}...
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Trends Tab */}
            {activeTab === 'trends' && (
                <div className="space-y-6 animate-fade-in">
                    <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        📈 {t('trendAnalysis')}
                    </h2>

                    <div className="flex gap-2 flex-wrap">
                        {Object.keys(trendData).map(key => (
                            <button
                                key={key}
                                onClick={() => setSelectedTrend(key)}
                                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${selectedTrend === key
                                        ? isDark ? 'bg-neon-blue/15 text-neon-blue border border-neon-blue/20' : 'bg-medical-100 text-medical-700 border border-medical-300'
                                        : isDark ? 'bg-navy-800 text-gray-400 border border-navy-700' : 'bg-white text-gray-600 border border-gray-200'
                                    }`}
                            >
                                {medicalKnowledge[key]?.name || key}
                            </button>
                        ))}
                    </div>

                    <div className={`rounded-2xl p-6 ${isDark ? 'bg-navy-800 border border-navy-700' : 'bg-white border border-medical-200'}`}>
                        <Line data={chartData} options={chartOptions} />
                    </div>

                    <p className={`text-sm text-center ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                        ℹ️ Showing demo trend data. Upload multiple reports over time to see your actual trends.
                    </p>
                </div>
            )}

            {/* Suggestions Tab */}
            {activeTab === 'suggestions' && (
                <div className="space-y-6 animate-fade-in">
                    <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        💡 {t('healthRoutine')}
                    </h2>

                    {/* Follow-up prompt */}
                    <div className={`rounded-2xl p-6 ${isDark ? 'bg-gradient-to-r from-violet-900/30 to-purple-900/30 border border-violet-500/20'
                            : 'bg-gradient-to-r from-violet-50 to-purple-50 border border-violet-200'
                        }`}>
                        <div className="flex items-center gap-3 mb-3">
                            <Clock className={`w-5 h-5 ${isDark ? 'text-violet-400' : 'text-violet-600'}`} />
                            <h3 className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                                {t('followUp')}
                            </h3>
                        </div>
                        {followUpResponse ? (
                            <div className={`flex items-center gap-2 ${isDark ? 'text-green-400' : 'text-green-600'}`}>
                                <CheckCircle className="w-5 h-5" />
                                <span>Response recorded: <strong>{followUpResponse}</strong></span>
                            </div>
                        ) : (
                            <div className="flex gap-3">
                                {[t('yes'), t('partially'), t('no')].map((opt) => (
                                    <button
                                        key={opt}
                                        onClick={() => handleFollowUp(opt)}
                                        className={`px-5 py-2.5 rounded-xl font-medium transition-all ${isDark ? 'bg-white/5 text-white hover:bg-white/10 border border-white/10' : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                                            }`}
                                    >
                                        {opt}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Personalized suggestions */}
                    {suggestions.length > 0 ? (
                        suggestions.map((s, i) => (
                            <div key={i} className={`rounded-2xl p-6 ${isDark ? 'bg-navy-800 border border-navy-700' : 'bg-white border border-medical-200'}`}>
                                <div className="flex items-center gap-3 mb-4">
                                    <Heart className={`w-5 h-5 ${s.riskLevel === 'mild' ? 'text-amber-500' : s.riskLevel === 'moderate' ? 'text-orange-500' : 'text-red-500'
                                        }`} />
                                    <div>
                                        <h3 className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{s.title}</h3>
                                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Based on your {s.testName} results</p>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    {s.tips.map((tip, j) => (
                                        <div key={j} className={`flex items-start gap-2 p-2.5 rounded-xl text-sm ${isDark ? 'bg-white/5 text-gray-300' : 'bg-gray-50 text-gray-700'
                                            }`}>
                                            {tip}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className={`rounded-2xl p-6 ${isDark ? 'bg-navy-800 border border-navy-700' : 'bg-white border border-medical-200'}`}>
                            <h3 className={`font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                                🌟 Daily Health Tips
                            </h3>
                            <div className="space-y-2">
                                {dailyTips.map((tip, i) => (
                                    <div key={i} className={`flex items-start gap-2 p-2.5 rounded-xl text-sm ${isDark ? 'bg-white/5 text-gray-300' : 'bg-gray-50 text-gray-700'
                                        }`}>
                                        {tip}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}

            <div className="mt-8">
                <Disclaimer />
            </div>
        </div>
    );
}
