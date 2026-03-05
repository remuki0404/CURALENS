import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import Disclaimer from '../components/Disclaimer';
import DoctorVerification from '../components/DoctorVerification';
import { FileText, Upload, Trash2, Eye, Calendar, ChevronRight } from 'lucide-react';

export default function PreviousReports() {
    const { isDark } = useTheme();
    const { t } = useLanguage();
    const [reports, setReports] = useState([]);
    const [selectedReport, setSelectedReport] = useState(null);

    useEffect(() => {
        const stored = JSON.parse(localStorage.getItem('curalens-reports') || '[]');
        setReports(stored);
    }, []);

    const deleteReport = (id) => {
        const updated = reports.filter(r => r.id !== id);
        setReports(updated);
        localStorage.setItem('curalens-reports', JSON.stringify(updated));
        if (selectedReport?.id === id) setSelectedReport(null);
    };

    const formatDate = (dateStr) => {
        return new Date(dateStr).toLocaleDateString('en-US', {
            year: 'numeric', month: 'short', day: 'numeric',
            hour: '2-digit', minute: '2-digit'
        });
    };

    return (
        <div className="page-enter max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                📁 {t('previousReports')}
            </h1>

            {reports.length === 0 ? (
                <div className={`rounded-2xl p-12 text-center ${isDark ? 'bg-navy-800 border border-navy-700' : 'bg-white border border-medical-200'
                    }`}>
                    <FileText className={`w-16 h-16 mx-auto mb-4 ${isDark ? 'text-gray-600' : 'text-gray-300'}`} />
                    <h2 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {t('noReports')}
                    </h2>
                    <p className={`mb-6 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                        {t('uploadFirst')}
                    </p>
                    <Link to="/upload" className="btn-primary inline-flex">
                        <Upload className="w-5 h-5" />
                        {t('uploadCard')}
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Report List */}
                    <div className="lg:col-span-1 space-y-3">
                        {reports.map((report) => (
                            <div
                                key={report.id}
                                onClick={() => setSelectedReport(report)}
                                className={`rounded-xl p-4 cursor-pointer transition-all group ${selectedReport?.id === report.id
                                    ? isDark ? 'bg-neon-blue/10 border border-neon-blue/30' : 'bg-medical-50 border border-medical-300'
                                    : isDark ? 'bg-navy-800 border border-navy-700 hover:border-neon-blue/20' : 'bg-white border border-medical-200 hover:border-medical-300'
                                    }`}
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <FileText className={`w-8 h-8 ${isDark ? 'text-neon-blue' : 'text-medical-600'}`} />
                                        <div>
                                            <p className={`font-medium text-sm truncate max-w-[150px] ${isDark ? 'text-white' : 'text-gray-900'}`}>
                                                {report.fileName || 'Lab Report'}
                                            </p>
                                            <div className={`flex items-center gap-1 text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                                                <Calendar className="w-3 h-3" />
                                                {formatDate(report.date)}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <button
                                            onClick={(e) => { e.stopPropagation(); deleteReport(report.id); }}
                                            className="p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all text-red-400 hover:bg-red-500/10"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                        <ChevronRight className={`w-4 h-4 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Report Detail */}
                    <div className="lg:col-span-2">
                        {selectedReport ? (
                            <div className={`rounded-2xl p-6 ${isDark ? 'bg-navy-800 border border-navy-700' : 'bg-white border border-medical-200'}`}>
                                <h2 className={`text-lg font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                                    {selectedReport.fileName || 'Lab Report'}
                                </h2>
                                <p className={`text-sm mb-6 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                                    Uploaded on {formatDate(selectedReport.date)}
                                </p>

                                {selectedReport.results && selectedReport.results.length > 0 ? (
                                    <div className="space-y-3">
                                        {selectedReport.results.map((r, i) => (
                                            <div key={i} className={`flex items-center justify-between p-3 rounded-xl ${isDark ? 'bg-white/5' : 'bg-gray-50'
                                                }`}>
                                                <div>
                                                    <p className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>{r.testName}</p>
                                                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                                                        {r.patientValue} {r.unit} (Ref: {r.referenceRange})
                                                    </p>
                                                </div>
                                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${r.riskLevel === 'normal' ? 'risk-normal' :
                                                    r.riskLevel === 'mild' ? 'risk-mild' :
                                                        r.riskLevel === 'moderate' ? 'risk-moderate' : 'risk-high'
                                                    }`}>
                                                    {r.riskLevel}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                                        No detailed results available for this report.
                                    </p>
                                )}

                                {selectedReport.results && selectedReport.results.length > 0 && (
                                    <DoctorVerification />
                                )}
                            </div>
                        ) : (
                            <div className={`rounded-2xl p-12 text-center ${isDark ? 'bg-navy-800 border border-navy-700' : 'bg-white border border-medical-200'}`}>
                                <Eye className={`w-12 h-12 mx-auto mb-3 ${isDark ? 'text-gray-600' : 'text-gray-300'}`} />
                                <p className={`font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                                    Select a report to view details
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            )}

            <div className="mt-8">
                <Disclaimer />
            </div>
        </div>
    );
}
