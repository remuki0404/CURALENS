import { useTheme } from '../context/ThemeContext';

export default function RiskMeter({ riskLevel }) {
    const { isDark } = useTheme();

    const levels = {
        normal: { angle: 25, color: '#10b981', label: 'Normal' },
        mild: { angle: 65, color: '#f59e0b', label: 'Mild' },
        moderate: { angle: 110, color: '#f97316', label: 'Moderate' },
        high: { angle: 155, color: '#ef4444', label: 'High' },
        unknown: { angle: 0, color: '#6b7280', label: 'Unknown' }
    };

    const config = levels[riskLevel] || levels.unknown;
    const needleAngle = -90 + config.angle;

    return (
        <div className="flex flex-col items-center">
            <svg width="120" height="70" viewBox="0 0 120 70">
                {/* Background arc */}
                <path
                    d="M 10 65 A 50 50 0 0 1 110 65"
                    fill="none"
                    stroke={isDark ? '#1e3a5f' : '#e5e7eb'}
                    strokeWidth="8"
                    strokeLinecap="round"
                />
                {/* Green section */}
                <path d="M 10 65 A 50 50 0 0 1 35 20" fill="none" stroke="#10b981" strokeWidth="8" strokeLinecap="round" opacity="0.6" />
                {/* Yellow section */}
                <path d="M 35 20 A 50 50 0 0 1 60 15" fill="none" stroke="#f59e0b" strokeWidth="8" strokeLinecap="round" opacity="0.6" />
                {/* Orange section */}
                <path d="M 60 15 A 50 50 0 0 1 85 20" fill="none" stroke="#f97316" strokeWidth="8" strokeLinecap="round" opacity="0.6" />
                {/* Red section */}
                <path d="M 85 20 A 50 50 0 0 1 110 65" fill="none" stroke="#ef4444" strokeWidth="8" strokeLinecap="round" opacity="0.6" />

                {/* Needle */}
                <line
                    x1="60"
                    y1="65"
                    x2={60 + 40 * Math.cos((needleAngle * Math.PI) / 180)}
                    y2={65 + 40 * Math.sin((needleAngle * Math.PI) / 180)}
                    stroke={config.color}
                    strokeWidth="3"
                    strokeLinecap="round"
                    style={{ transition: 'all 0.5s ease' }}
                />
                {/* Center dot */}
                <circle cx="60" cy="65" r="4" fill={config.color} />
            </svg>
            <span className="text-xs font-semibold mt-1" style={{ color: config.color }}>
                {config.label}
            </span>
        </div>
    );
}
