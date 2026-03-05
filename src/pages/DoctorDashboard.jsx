import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { CheckCircle, XCircle, Edit3, Save, Search, Filter, AlertCircle, FileText, Calendar, CheckCircle2 } from 'lucide-react';
import RiskMeter from '../components/RiskMeter';

export default function DoctorDashboard() {
    const { isDark } = useTheme();
    const { t } = useLanguage();

    // We'll use mocked pending reports for the UI, in a real app this would fetch from Firestore "pending_verification" collection
    const [pendingReports, setPendingReports] = useState([
        {
            id: 'req-1',
            patientName: 'Arun Kumar',
            age: 32,
            gender: 'Male',
            date: new Date().toLocaleDateString('en-US'),
            status: 'pending',
            results: [
                {
                    testName: 'Hemoglobin',
                    patientValue: 11.5,
                    unit: 'g/dL',
                    computedRange: '13 - 17 g/dL',
                    riskLevel: 'mild',
                    riskDisplay: 'Mild Concern',
                    explanation: 'Your hemoglobin level is slightly lower than the normal range for males. This may indicate mild anemia, which means your blood may not carry enough oxygen efficiently.',
                    isEditing: false
                },
                {
                    testName: 'Blood Glucose (Fasting)',
                    patientValue: 110,
                    unit: 'mg/dL',
                    computedRange: '70 - 100 mg/dL',
                    riskLevel: 'mild',
                    riskDisplay: 'Mild Concern',
                    explanation: 'Your blood glucose level is slightly above the normal range. This may indicate pre-diabetes or stress.',
                    isEditing: false
                }
            ]
        },
        {
            id: 'req-2',
            patientName: 'Priya Sharma',
            age: 28,
            gender: 'Female',
            date: new Date(Date.now() - 86400000).toLocaleDateString('en-US'),
            status: 'pending',
            results: [
                {
                    testName: 'WBC',
                    patientValue: 12500,
                    unit: 'cells/µL',
                    computedRange: '4000 - 11000 cells/µL',
                    riskLevel: 'moderate',
                    riskDisplay: 'Moderate Concern',
                    explanation: 'Your WBC count is moderately higher than the normal range. This usually indicates your body is fighting an infection or inflammation.',
                    isEditing: false
                }
            ]
        }
    ]);

    const [selectedReport, setSelectedReport] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [editValue, setEditValue] = useState('');

    const getRiskColor = (level) => {
        const colors = {
            normal: 'text-emerald-500',
            mild: 'text-amber-500',
            moderate: 'text-orange-500',
            high: 'text-red-500',
        };
        return colors[level] || 'text-gray-500';
    };

    const handleApprove = (reportId) => {
        setPendingReports(prev => prev.filter(r => r.id !== reportId));
        if (selectedReport?.id === reportId) setSelectedReport(null);
        // In reality, this would update Firestore status to "approved" and add the doctor's details
        alert('Report verified and approved successfully.');
    };

    const handleReject = (reportId) => {
        setPendingReports(prev => prev.filter(r => r.id !== reportId));
        if (selectedReport?.id === reportId) setSelectedReport(null);
        // In reality, this would update Firestore status to "rejected" 
        alert('Report rejected.');
    };

    const startEditing = (testIndex, currentExplanation) => {
        setEditValue(currentExplanation);

        const updated = { ...selectedReport };
        updated.results[testIndex].isEditing = true;
        setSelectedReport(updated);
    };

    const saveEditing = (testIndex) => {
        const updated = { ...selectedReport };
        updated.results[testIndex].explanation = editValue;
        updated.results[testIndex].isEditing = false;
        setSelectedReport(updated);

        // Update main state array too
        setPendingReports(prev => prev.map(r => r.id === updated.id ? updated : r));
    };

    const filteredReports = pendingReports.filter(r =>
        r.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="page-enter max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className={`text-2xl font-bold mb-1 flex items-center gap-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        <CheckCircle2 className={`w-6 h-6 ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`} />
                        Doctor Verification Portal
                    </h1>
                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                        Review AI interpretations, edit medical explanations, and approve results.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <div className={`relative flex items-center ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                        <Search className="w-4 h-4 absolute left-3" />
                        <input
                            type="text"
                            placeholder="Search patients..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className={`pl-9 pr-4 py-2 rounded-xl text-sm w-full md:w-64 border focus:outline-none focus:ring-2 focus:ring-medical-500 transition-all ${isDark
                                    ? 'bg-navy-800 border-navy-700 text-white placeholder-gray-500'
                                    : 'bg-white border-medical-200 text-gray-900 focus:border-medical-500'
                                }`}
                        />
                    </div>
                    <button className={`p-2 rounded-xl border flex items-center gap-2 ${isDark ? 'bg-navy-800 border-navy-700 hover:bg-navy-700' : 'bg-white border-medical-200 hover:bg-gray-50'
                        }`}>
                        <Filter className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Pending Validation List */}
                <div className="lg:col-span-1 space-y-4">
                    <h2 className={`font-semibold text-lg ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        Pending Reviews ({filteredReports.length})
                    </h2>

                    {filteredReports.length === 0 ? (
                        <div className={`rounded-2xl p-8 text-center border ${isDark ? 'bg-navy-800 border-navy-700' : 'bg-white border-medical-200'}`}>
                            <CheckCircle className={`w-12 h-12 mx-auto mb-3 ${isDark ? 'text-emerald-500/50' : 'text-emerald-200'}`} />
                            <p className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>All Caught Up!</p>
                            <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>No laboratory reports currently need verification.</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {filteredReports.map(report => (
                                <div
                                    key={report.id}
                                    onClick={() => setSelectedReport(report)}
                                    className={`rounded-xl p-4 cursor-pointer transition-all border ${selectedReport?.id === report.id
                                            ? isDark ? 'bg-medical-900/20 border-medical-500/50' : 'bg-medical-50 border-medical-300'
                                            : isDark ? 'bg-navy-800 border-navy-700 hover:border-medical-500/30' : 'bg-white border-medical-200 hover:border-medical-300'
                                        }`}
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="flex items-center gap-2">
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${isDark ? 'bg-navy-700 text-white' : 'bg-medical-100 text-medical-700'
                                                }`}>
                                                {report.patientName.charAt(0)}
                                            </div>
                                            <div>
                                                <p className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-gray-900'}`}>{report.patientName}</p>
                                                <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{report.age} yrs • {report.gender}</p>
                                            </div>
                                        </div>
                                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${isDark ? 'bg-amber-500/20 text-amber-400' : 'bg-amber-100 text-amber-700'
                                            }`}>
                                            Pending
                                        </span>
                                    </div>
                                    <div className={`flex items-center justify-between text-xs mt-3 pt-3 border-t ${isDark ? 'border-navy-700' : 'border-gray-100'}`}>
                                        <span className={`flex items-center gap-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                                            <Calendar className="w-3 h-3" /> {report.date}
                                        </span>
                                        <span className={`flex items-center gap-1 font-medium ${isDark ? 'text-medical-400' : 'text-medical-600'}`}>
                                            <FileText className="w-3 h-3" /> {report.results.length} flags
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Verification Detail View */}
                <div className="lg:col-span-2">
                    {selectedReport ? (
                        <div className={`rounded-2xl border flex flex-col h-[calc(100vh-200px)] lg:sticky lg:top-8 ${isDark ? 'bg-navy-800 border-navy-700' : 'bg-white border-medical-200'
                            }`}>
                            {/* Header */}
                            <div className={`p-5 flex items-center justify-between border-b ${isDark ? 'border-navy-700' : 'border-gray-100'}`}>
                                <div>
                                    <h2 className={`font-bold text-xl ${isDark ? 'text-white' : 'text-gray-900'}`}>{selectedReport.patientName}'s Report</h2>
                                    <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                                        Review AI interpretation for {selectedReport.results.length} flagged out-of-range results.
                                    </p>
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => handleReject(selectedReport.id)}
                                        className={`px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-colors ${isDark ? 'bg-navy-700 text-white hover:bg-red-500/20 hover:text-red-400' : 'bg-gray-100 text-gray-700 hover:bg-red-50 hover:text-red-600'
                                            }`}
                                    >
                                        <XCircle className="w-4 h-4" /> Reject
                                    </button>
                                    <button
                                        onClick={() => handleApprove(selectedReport.id)}
                                        className="btn-primary py-2 px-5 !text-sm flex items-center gap-2"
                                    >
                                        <CheckCircle className="w-4 h-4" /> Approve Results
                                    </button>
                                </div>
                            </div>

                            {/* Content to Review */}
                            <div className="p-5 overflow-y-auto flex-1 space-y-6">
                                {selectedReport.results.map((result, i) => (
                                    <div key={i} className={`rounded-xl border p-5 ${isDark ? 'bg-navy-900/50 border-navy-700' : 'bg-gray-50 border-medical-100'
                                        }`}>
                                        {/* Test Header */}
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="flex items-center gap-3">
                                                <RiskMeter riskLevel={result.riskLevel} />
                                                <div>
                                                    <h3 className={`font-bold text-lg ${isDark ? 'text-white' : 'text-gray-900'}`}>{result.testName}</h3>
                                                    <span className={`text-sm font-semibold ${getRiskColor(result.riskLevel)}`}>{result.riskDisplay}</span>
                                                </div>
                                            </div>

                                            <div className="text-right">
                                                <p className={`font-bold text-lg ${isDark ? 'text-white' : 'text-gray-900'}`}>{result.patientValue} <span className="text-sm font-normal text-gray-500">{result.unit}</span></p>
                                                <p className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Ref: {result.computedRange}</p>
                                            </div>
                                        </div>

                                        {/* AI Interpretation to Review/Edit */}
                                        <div>
                                            <div className="flex items-center justify-between mb-2">
                                                <h4 className={`text-sm font-semibold flex items-center gap-1.5 ${isDark ? 'text-neon-blue' : 'text-medical-600'}`}>
                                                    <AlertCircle className="w-4 h-4" /> AI Interpretation
                                                </h4>
                                                {!result.isEditing && (
                                                    <button
                                                        onClick={() => startEditing(i, result.explanation)}
                                                        className={`text-xs flex items-center gap-1 px-2 py-1 rounded hover:bg-black/5 ${isDark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-900'}`}
                                                    >
                                                        <Edit3 className="w-3 h-3" /> Edit
                                                    </button>
                                                )}
                                            </div>

                                            {result.isEditing ? (
                                                <div className="space-y-3">
                                                    <textarea
                                                        value={editValue}
                                                        onChange={(e) => setEditValue(e.target.value)}
                                                        className={`w-full p-3 rounded-lg text-sm min-h-[100px] focus:ring-2 focus:ring-medical-500 focus:outline-none ${isDark ? 'bg-navy-800 border border-navy-700 text-white' : 'bg-white border border-gray-300 text-gray-900'
                                                            }`}
                                                    />
                                                    <div className="flex justify-end gap-2">
                                                        <button
                                                            onClick={() => saveEditing(i)}
                                                            className="btn-primary !py-1.5 !px-3 !text-xs flex items-center gap-1"
                                                        >
                                                            <Save className="w-3 h-3" /> Save Changes
                                                        </button>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className={`p-4 rounded-lg text-sm leading-relaxed ${isDark ? 'bg-navy-800 text-gray-300' : 'bg-white text-gray-700 shadow-sm'
                                                    }`}>
                                                    {result.explanation}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className={`rounded-2xl border flex flex-col items-center justify-center h-full min-h-[400px] text-center p-8 ${isDark ? 'bg-navy-800 border-navy-700' : 'bg-white border-medical-200'
                            }`}>
                            <FileText className={`w-16 h-16 mb-4 ${isDark ? 'text-navy-600' : 'text-gray-200'}`} />
                            <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Select a Report</h3>
                            <p className={`max-w-md ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                                Select a patient report from the list to review the AI's interpretations, make corrections if necessary, and officially verify the results.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
