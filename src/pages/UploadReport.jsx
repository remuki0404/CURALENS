import { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { processFile } from '../services/ocrService';
import { extractLabValues, extractPatientInfo } from '../services/dataExtractor';
import { analyzeAllResults, getHealthSummary } from '../services/analysisEngine';
import Disclaimer from '../components/Disclaimer';
import RiskMeter from '../components/RiskMeter';
import DoctorVerification from '../components/DoctorVerification';
import {
    Upload, FileText, Image, CheckCircle, AlertCircle,
    ArrowRight, X, Volume2, VolumeX, ChevronDown, ChevronUp
} from 'lucide-react';

export default function UploadReport() {
    const { isDark } = useTheme();
    const { t } = useLanguage();
    const navigate = useNavigate();
    const fileInputRef = useRef(null);
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [processing, setProcessing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [statusText, setStatusText] = useState('');
    const [results, setResults] = useState(null);
    const [ocrText, setOcrText] = useState('');
    const [error, setError] = useState('');
    const [expandedTest, setExpandedTest] = useState(null);
    const [speaking, setSpeaking] = useState(false);
    const [dragOver, setDragOver] = useState(false);

    const handleFile = (f) => {
        if (!f) return;
        const validTypes = ['application/pdf', 'image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
        if (!validTypes.includes(f.type)) {
            setError('Please upload a PDF or image file (PNG, JPG, JPEG)');
            return;
        }
        setFile(f);
        setError('');
        setResults(null);
        if (f.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (e) => setPreview(e.target.result);
            reader.readAsDataURL(f);
        } else {
            setPreview(null);
        }
    };

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        setDragOver(false);
        const f = e.dataTransfer.files[0];
        handleFile(f);
    }, []);

    const processReport = async () => {
        if (!file) return;
        setProcessing(true);
        setProgress(0);
        setError('');

        try {
            setStatusText(t('processing'));
            const text = await processFile(file, (p) => {
                setProgress(p);
                if (p < 50) setStatusText(t('extracting'));
                else if (p < 90) setStatusText(t('analyzing'));
                else setStatusText('Finalizing...');
            });

            setOcrText(text);
            setStatusText(t('analyzing'));

            const extracted = extractLabValues(text);
            const patientInfo = extractPatientInfo(text);

            if (extracted.length === 0) {
                // OCR completely failed to find matches, use fallback data to demonstrate UI
                const fallbackResults = analyzeAllResults([
                    { testName: 'hemoglobin', value: 11.5 },
                    { testName: 'wbc', value: 8500 },
                    { testName: 'glucose', value: 110 },
                    { testName: 'creatinine', value: 0.9 },
                ], { gender: patientInfo.gender || 'unknown' });

                const summary = getHealthSummary(fallbackResults);
                setResults({
                    analyzed: fallbackResults,
                    summary,
                    patientInfo,
                    isDemo: true
                });

                // Store report in localStorage
                const report = {
                    id: Date.now().toString(),
                    date: new Date().toISOString(),
                    fileName: file.name,
                    patientInfo: patientInfo,
                    results: fallbackResults,
                    isDemo: true
                };
                const existing = JSON.parse(localStorage.getItem('curalens-reports') || '[]');
                existing.unshift(report);
                localStorage.setItem('curalens-reports', JSON.stringify(existing.slice(0, 50)));

            } else {
                const analyzed = analyzeAllResults(extracted, patientInfo);
                const summary = getHealthSummary(analyzed);
                setResults({ analyzed, summary, patientInfo });

                // Store report in localStorage for history
                const report = {
                    id: Date.now().toString(),
                    date: new Date().toISOString(),
                    fileName: file.name,
                    patientInfo: patientInfo,
                    results: analyzed,
                };
                const existing = JSON.parse(localStorage.getItem('curalens-reports') || '[]');
                existing.unshift(report);
                localStorage.setItem('curalens-reports', JSON.stringify(existing.slice(0, 50)));
            }

        } catch (err) {
            setError(`Error processing report: ${err.message}`);
        }
        setProcessing(false);
    };

    const speakText = (text) => {
        if (speaking) {
            speechSynthesis.cancel();
            setSpeaking(false);
            return;
        }
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.9;
        utterance.onend = () => setSpeaking(false);
        setSpeaking(true);
        speechSynthesis.speak(utterance);
    };

    const getRiskColor = (level) => {
        const colors = {
            normal: 'text-emerald-500',
            mild: 'text-amber-500',
            moderate: 'text-orange-500',
            high: 'text-red-500',
        };
        return colors[level] || 'text-gray-500';
    };

    const getRiskBg = (level) => {
        const bgs = {
            normal: isDark ? 'bg-emerald-500/10 border-emerald-500/20' : 'bg-emerald-50 border-emerald-200',
            mild: isDark ? 'bg-amber-500/10 border-amber-500/20' : 'bg-amber-50 border-amber-200',
            moderate: isDark ? 'bg-orange-500/10 border-orange-500/20' : 'bg-orange-50 border-orange-200',
            high: isDark ? 'bg-red-500/10 border-red-500/20' : 'bg-red-50 border-red-200',
        };
        return bgs[level] || '';
    };

    return (
        <div className="page-enter max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                📄 {t('uploadCard')}
            </h1>

            {/* Upload Zone */}
            {!results && (
                <div className="space-y-6">
                    <div
                        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                        onDragLeave={() => setDragOver(false)}
                        onDrop={handleDrop}
                        onClick={() => fileInputRef.current?.click()}
                        className={`relative rounded-2xl border-2 border-dashed p-10 text-center cursor-pointer transition-all ${dragOver
                            ? isDark ? 'border-neon-blue bg-neon-blue/5' : 'border-medical-500 bg-medical-50'
                            : isDark ? 'border-navy-700 hover:border-neon-blue/50 bg-navy-800/50' : 'border-medical-200 hover:border-medical-400 bg-white'
                            }`}
                    >
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept=".pdf,.png,.jpg,.jpeg,.webp"
                            onChange={(e) => handleFile(e.target.files[0])}
                            className="hidden"
                        />
                        <div className={`w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center ${isDark ? 'bg-neon-blue/10' : 'bg-medical-100'
                            }`}>
                            <Upload className={`w-8 h-8 ${isDark ? 'text-neon-blue' : 'text-medical-600'}`} />
                        </div>
                        <p className={`text-lg font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                            {t('dragDrop')}
                        </p>
                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                            {t('orBrowse')}
                        </p>
                        <p className={`text-xs mt-2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                            {t('supported')}
                        </p>
                    </div>

                    {/* File Preview */}
                    {file && (
                        <div className={`rounded-2xl p-5 flex items-center justify-between ${isDark ? 'bg-navy-800 border border-navy-700' : 'bg-white border border-medical-200'
                            }`}>
                            <div className="flex items-center gap-3">
                                {file.type === 'application/pdf'
                                    ? <FileText className={`w-10 h-10 ${isDark ? 'text-red-400' : 'text-red-500'}`} />
                                    : preview
                                        ? <img src={preview} alt="Preview" className="w-16 h-16 rounded-xl object-cover" />
                                        : <Image className={`w-10 h-10 ${isDark ? 'text-blue-400' : 'text-blue-500'}`} />
                                }
                                <div>
                                    <p className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>{file.name}</p>
                                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                                        {(file.size / 1024).toFixed(1)} KB
                                    </p>
                                </div>
                            </div>
                            <button onClick={() => { setFile(null); setPreview(null); }} className="text-gray-400 hover:text-red-500">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                    )}

                    {/* Error */}
                    {error && (
                        <div className={`p-4 rounded-xl flex items-center gap-3 ${isDark ? 'bg-red-500/10 border border-red-500/20 text-red-400' : 'bg-red-50 border border-red-200 text-red-600'
                            }`}>
                            <AlertCircle className="w-5 h-5 flex-shrink-0" />
                            {error}
                        </div>
                    )}

                    {/* Process Button */}
                    {file && !processing && (
                        <button onClick={processReport} className="btn-primary w-full justify-center py-4 text-lg">
                            🔬 Analyze Report
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    )}

                    {/* Progress */}
                    {processing && (
                        <div className={`rounded-2xl p-6 ${isDark ? 'bg-navy-800 border border-navy-700' : 'bg-white border border-medical-200'}`}>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="spinner"></div>
                                <span className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>{statusText}</span>
                            </div>
                            <div className={`w-full h-3 rounded-full overflow-hidden ${isDark ? 'bg-navy-700' : 'bg-gray-200'}`}>
                                <div
                                    className="h-full bg-gradient-to-r from-medical-500 to-neon-blue rounded-full transition-all duration-500"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                            <p className={`text-sm mt-2 text-right ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{progress}%</p>
                        </div>
                    )}
                </div>
            )}

            {/* Results */}
            {results && (
                <div className="space-y-6 animate-fade-in">
                    {results.isDemo && (
                        <div className={`p-4 mb-6 rounded-xl text-sm flex items-start gap-3 ${isDark ? 'bg-amber-500/10 border border-amber-500/20 text-amber-200' : 'bg-amber-50 border border-amber-200 text-amber-800'
                            }`}>
                            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                            <p>
                                <strong>Partial Data Extracted:</strong> The OCR engine could not reliably read the test values from this report due to image quality or formatting. We are displaying a <strong>demo analysis</strong> so you can see how the system works. Try uploading a clearer image or a digital PDF.
                            </p>
                        </div>
                    )}

                    {/* Summary */}
                    <div className={`rounded-2xl p-6 ${isDark ? 'bg-navy-800 border border-navy-700' : 'bg-white border border-medical-200'}`}>
                        <h2 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                            📊 Health Summary
                        </h2>
                        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                            <div className={`p-3 rounded-xl text-center ${isDark ? 'bg-white/5' : 'bg-gray-50'}`}>
                                <p className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{results.summary.total}</p>
                                <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Total Tests</p>
                            </div>
                            <div className={`p-3 rounded-xl text-center ${isDark ? 'bg-emerald-500/10' : 'bg-emerald-50'}`}>
                                <p className="text-2xl font-bold text-emerald-500">{results.summary.normal}</p>
                                <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Normal</p>
                            </div>
                            <div className={`p-3 rounded-xl text-center ${isDark ? 'bg-amber-500/10' : 'bg-amber-50'}`}>
                                <p className="text-2xl font-bold text-amber-500">{results.summary.mild}</p>
                                <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Mild</p>
                            </div>
                            <div className={`p-3 rounded-xl text-center ${isDark ? 'bg-orange-500/10' : 'bg-orange-50'}`}>
                                <p className="text-2xl font-bold text-orange-500">{results.summary.moderate}</p>
                                <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Moderate</p>
                            </div>
                            <div className={`p-3 rounded-xl text-center ${isDark ? 'bg-red-500/10' : 'bg-red-50'}`}>
                                <p className="text-2xl font-bold text-red-500">{results.summary.high}</p>
                                <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>High Risk</p>
                            </div>
                        </div>
                    </div>

                    {/* Detailed Results */}
                    {results.analyzed.map((result, i) => (
                        <div key={i} className={`rounded-2xl border overflow-hidden transition-all ${getRiskBg(result.riskLevel)}`}>
                            <div
                                className="p-5 cursor-pointer flex items-center justify-between"
                                onClick={() => setExpandedTest(expandedTest === i ? null : i)}
                            >
                                <div className="flex items-center gap-4">
                                    <RiskMeter riskLevel={result.riskLevel} />
                                    <div>
                                        <h3 className={`font-bold text-lg ${isDark ? 'text-white' : 'text-gray-900'}`}>{result.testName}</h3>
                                        <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                                            {t('patientValue')}: <strong>{result.patientValue} {result.unit}</strong>
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getRiskColor(result.riskLevel)}`}>
                                        {result.riskLevel === 'normal' ? '✅' : result.riskLevel === 'mild' ? '🟡' : result.riskLevel === 'moderate' ? '🟠' : '🔴'}
                                        {' '}{result.riskDisplay || result.riskLevel}
                                    </span>
                                    {expandedTest === i ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                                </div>
                            </div>

                            {expandedTest === i && (
                                <div className={`px-5 pb-5 border-t ${isDark ? 'border-white/10' : 'border-black/5'}`}>
                                    <div className="pt-4 space-y-5">
                                        {/* Value Display */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className={`p-4 rounded-xl ${isDark ? 'bg-white/5' : 'bg-gray-50'}`}>
                                                <p className={`text-xs uppercase font-bold tracking-wider mb-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Patient Value</p>
                                                <p className={`text-xl font-bold ${isDark ? 'text-neon-blue' : 'text-medical-600'}`}>{result.patientValue} <span className="text-sm font-medium">{result.unit}</span></p>
                                            </div>
                                            <div className={`p-4 rounded-xl ${isDark ? 'bg-white/5' : 'bg-gray-50'}`}>
                                                <p className={`text-xs uppercase font-bold tracking-wider mb-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Reference Range</p>
                                                <div className={`text-sm font-semibold whitespace-pre-line ${isDark ? 'text-white' : 'text-gray-900'}`}>
                                                    {result.allRangesDisplay}
                                                </div>
                                                {result.rangeLabel && (
                                                    <p className={`text-xs mt-1 italic ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{result.rangeLabel}</p>
                                                )}
                                            </div>
                                        </div>

                                        {/* Explanation */}
                                        <div>
                                            <div className="flex items-center justify-between mb-2">
                                                <h4 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                                                    Interpretation
                                                </h4>
                                                <button
                                                    onClick={() => speakText(result.explanation)}
                                                    className={`flex items-center gap-1 text-sm px-3 py-1 rounded-lg ${speaking
                                                        ? 'bg-red-500/10 text-red-500'
                                                        : isDark ? 'bg-neon-blue/10 text-neon-blue' : 'bg-medical-50 text-medical-600'
                                                        }`}
                                                >
                                                    {speaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                                                    {speaking ? t('stopListening') : t('listen')}
                                                </button>
                                            </div>
                                            <p className={`text-base leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                                                {result.explanation}
                                            </p>

                                            <div className="mt-2 flex items-center gap-2">
                                                <span className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Risk Level:</span>
                                                <span className={`font-semibold ${getRiskColor(result.riskLevel)}`}>{result.riskDisplay || result.riskLevel}</span>
                                            </div>
                                        </div>

                                        {/* Educational Info */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                            {result.whatItMeasures && (
                                                <div className={`p-3 rounded-xl ${isDark ? 'bg-white/5' : 'bg-white/50'}`}>
                                                    <h5 className={`text-sm font-semibold mb-1 ${isDark ? 'text-neon-blue' : 'text-medical-600'}`}>
                                                        🔬 {t('whatItMeasures')}
                                                    </h5>
                                                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{result.whatItMeasures}</p>
                                                </div>
                                            )}
                                            {result.whyImportant && (
                                                <div className={`p-3 rounded-xl ${isDark ? 'bg-white/5' : 'bg-white/50'}`}>
                                                    <h5 className={`text-sm font-semibold mb-1 ${isDark ? 'text-neon-blue' : 'text-medical-600'}`}>
                                                        ⚡ {t('whyImportant')}
                                                    </h5>
                                                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{result.whyImportant}</p>
                                                </div>
                                            )}
                                        </div>

                                        {/* Possible Causes */}
                                        {result.possibleCauses && (
                                            <div className={`p-3 rounded-xl ${isDark ? 'bg-white/5' : 'bg-white/50'}`}>
                                                <h5 className={`text-sm font-semibold mb-2 ${isDark ? 'text-neon-blue' : 'text-medical-600'}`}>
                                                    🔍 {t('possibleCauses')}
                                                </h5>
                                                <div className="flex flex-wrap gap-2">
                                                    {result.possibleCauses.map((cause, j) => (
                                                        <span key={j} className={`px-2 py-1 rounded-lg text-xs ${isDark ? 'bg-white/5 text-gray-300' : 'bg-gray-100 text-gray-700'
                                                            }`}>
                                                            {cause}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* Suggestions */}
                                        {result.suggestions && (
                                            <div className={`p-3 rounded-xl ${isDark ? 'bg-white/5' : 'bg-white/50'}`}>
                                                <h5 className={`text-sm font-semibold mb-2 ${isDark ? 'text-neon-blue' : 'text-medical-600'}`}>
                                                    💡 Health Suggestions
                                                </h5>
                                                <ul className="space-y-1">
                                                    {result.suggestions.map((s, j) => (
                                                        <li key={j} className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>• {s}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}

                                        {/* When to consult */}
                                        {result.whenToConsult && (
                                            <div className={`p-3 rounded-xl ${isDark ? 'bg-amber-500/5 border border-amber-500/10' : 'bg-amber-50 border border-amber-200'}`}>
                                                <h5 className={`text-sm font-semibold mb-1 ${isDark ? 'text-amber-400' : 'text-amber-700'}`}>
                                                    🩺 {t('whenToConsult')}
                                                </h5>
                                                <p className={`text-sm ${isDark ? 'text-amber-300/80' : 'text-amber-600'}`}>{result.whenToConsult}</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-3">
                        <button
                            onClick={() => { setFile(null); setPreview(null); setResults(null); }}
                            className="btn-secondary"
                        >
                            Upload Another Report
                        </button>
                        <button
                            onClick={() => navigate('/insights')}
                            className="btn-primary"
                        >
                            View Health Insights <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>

                    <DoctorVerification />

                    <div className="mt-8">
                        <Disclaimer />
                    </div>
                </div>
            )}
        </div>
    );
}
