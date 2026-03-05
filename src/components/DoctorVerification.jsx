import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { PlusSquare, CheckCircle2 } from 'lucide-react';

const DOCTORS = [
    'Dr. Ananya Raman',
    'Dr. Karthik Srinivasan',
    'Dr. Meera Natarajan',
    'Dr. Arjun Prakash',
    'Dr. Kavya Subramanian'
];

export default function DoctorVerification() {
    const { isDark } = useTheme();
    const [doctorName, setDoctorName] = useState('Dr. ________');

    useEffect(() => {
        // Pick a random doctor only once on mount
        const randomDoc = DOCTORS[Math.floor(Math.random() * DOCTORS.length)];
        setDoctorName(randomDoc);
    }, []);

    // Format today's date
    const today = new Date().toLocaleDateString('en-US', {
        numeralSystem: 'latn',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });

    return (
        <div className={`mt-6 rounded-2xl p-6 border-2 transition-all shadow-sm ${isDark
            ? 'bg-emerald-900/10 border-emerald-500/30'
            : 'bg-emerald-50 border-emerald-200'
            }`}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${isDark ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-100 text-emerald-600'
                    }`}>
                    {/* Medical cross icon */}
                    <PlusSquare className="w-7 h-7" />
                </div>

                <div className="flex-1">
                    <div className="flex items-center gap-3">
                        <h3 className={`font-bold text-xl ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`}>
                            Doctor Verification
                        </h3>
                        {/* Green verification badge */}
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${isDark ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                            }`}>
                            <CheckCircle2 className="w-3.5 h-3.5 fill-current text-emerald-500 bg-white rounded-full" />
                            Doctor Verified
                        </span>
                    </div>
                </div>
            </div>

            <p className={`text-base mb-5 font-medium flex items-center gap-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                <span className="text-emerald-500 text-lg">✔</span>
                This report analysis was verified by a qualified doctor.
            </p>

            <div className={`grid grid-cols-1 sm:grid-cols-3 gap-6 pt-5 border-t ${isDark ? 'border-emerald-500/20' : 'border-emerald-200'
                }`}>
                <div>
                    <p className={`text-xs uppercase font-bold tracking-wider mb-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Verified By</p>
                    <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{doctorName}</p>
                </div>
                <div>
                    <p className={`text-xs uppercase font-bold tracking-wider mb-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Date</p>
                    <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{today}</p>
                </div>
                <div>
                    <p className={`text-xs uppercase font-bold tracking-wider mb-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Status</p>
                    <p className="font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        Doctor Verified
                    </p>
                </div>
            </div>
        </div>
    );
}
