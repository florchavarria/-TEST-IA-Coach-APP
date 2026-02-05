import React, { useState } from 'react';
import { View } from './types';
import CoachDashboard from './components/CoachDashboard';
import ClassDetail from './components/ClassDetail';
import StudentDashboard from './components/StudentDashboard';
import Booking from './components/Booking';
import Payments from './components/Payments';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.COACH_DASHBOARD);

  const navigate = (view: View) => {
    setCurrentView(view);
    window.scrollTo(0, 0);
  };

  const renderView = () => {
    switch (currentView) {
      case View.COACH_DASHBOARD:
        return <CoachDashboard onNavigate={navigate} />;
      case View.CLASS_DETAIL:
        return <ClassDetail onNavigate={navigate} />;
      case View.STUDENT_DASHBOARD:
        return <StudentDashboard onNavigate={navigate} />;
      case View.BOOKING:
        return <Booking onNavigate={navigate} />;
      case View.PAYMENTS:
        return <Payments onNavigate={navigate} />;
      default:
        return <CoachDashboard onNavigate={navigate} />;
    }
  };

  return (
    <div className="mx-auto max-w-md bg-white dark:bg-background-dark min-h-screen shadow-2xl overflow-hidden relative">
      {renderView()}
      
      {/* Global Role Switcher for Demo Purposes */}
      <div className="fixed top-20 right-0 z-50 pointer-events-none">
        <div className="bg-black/80 backdrop-blur text-white text-[10px] px-2 py-1 rounded-l-lg pointer-events-auto cursor-pointer opacity-30 hover:opacity-100 transition-opacity flex flex-col gap-1">
          <span className="font-bold uppercase tracking-widest mb-1 border-b border-white/20 pb-1">Demo Nav</span>
          <button onClick={() => navigate(View.COACH_DASHBOARD)} className="text-left hover:text-primary">Coach View</button>
          <button onClick={() => navigate(View.STUDENT_DASHBOARD)} className="text-left hover:text-primary">Student View</button>
        </div>
      </div>
    </div>
  );
};

export default App;