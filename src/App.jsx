import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';

// Components
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import UploadReport from './pages/UploadReport';
import HealthInsights from './pages/HealthInsights';
import AIChatAssistant from './pages/AIChatAssistant';
import PreviousReports from './pages/PreviousReports';
import DoctorDashboard from './pages/DoctorDashboard';

function AppContent() {
    return (
        <Router>
            <div className="flex flex-col min-h-screen">
                <Routes>
                    {/* Auth Routes - No Navbar */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    {/* Protected Routes - With Navbar */}
                    <Route path="/*" element={
                        <ProtectedRoute>
                            <div className="flex flex-col min-h-screen">
                                <Navbar />
                                <main className="flex-1">
                                    <Routes>
                                        <Route path="/" element={<Dashboard />} />
                                        <Route path="/upload" element={<UploadReport />} />
                                        <Route path="/insights" element={<HealthInsights />} />
                                        <Route path="/chat" element={<AIChatAssistant />} />
                                        <Route path="/reports" element={<PreviousReports />} />
                                        <Route path="/doctor-verification" element={<DoctorDashboard />} />
                                        <Route path="*" element={<Navigate to="/" replace />} />
                                    </Routes>
                                </main>
                            </div>
                        </ProtectedRoute>
                    } />
                </Routes>
            </div>
        </Router>
    );
}

export default function App() {
    return (
        <ThemeProvider>
            <LanguageProvider>
                <AuthProvider>
                    <AppContent />
                </AuthProvider>
            </LanguageProvider>
        </ThemeProvider>
    );
}
