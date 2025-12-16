import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Home } from './views/Home';
import { Courses } from './views/Courses';
import { Dashboard } from './views/Dashboard';
import { AiStudio } from './views/AiStudio';
import { CourseLearning } from './views/CourseLearning';
import { View, Course } from './types';

function App() {
  const [currentView, setView] = useState<View>(View.HOME);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const renderView = () => {
    switch (currentView) {
      case View.HOME:
        return <Home setView={setView} />;
      case View.COURSES:
        return <Courses 
          setView={setView} 
          onCourseSelect={setSelectedCourse} 
        />;
      case View.DASHBOARD:
        return <Dashboard />;
      case View.TEACHER_AI:
        return <AiStudio />;
      case View.LEARNING:
        if (!selectedCourse) {
          // Fallback if no course is selected but URL/state is somehow LEARNING
          setView(View.COURSES);
          return null;
        }
        return <CourseLearning course={selectedCourse} setView={setView} />;
      default:
        return <Home setView={setView} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Hide standard navbar in Learning mode for immersion, or keep it. Let's hide it for immersion. */}
      {currentView !== View.LEARNING && (
        <Navbar currentView={currentView} setView={setView} />
      )}
      
      <main className="animate-in fade-in duration-500">
        {renderView()}
      </main>
      
      {/* Hide footer in Learning mode as it has its own scrolling container */}
      {currentView !== View.LEARNING && (
        <footer className="bg-white border-t border-slate-200 py-12 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
              <div className="mb-4 md:mb-0">
                <span className="font-bold text-slate-900 text-lg mr-2">EduVerse</span>
                © 2024 Education Platform Inc.
              </div>
              <div className="flex space-x-6">
                <a href="#" className="hover:text-teal-600 transition-colors">Privacy</a>
                <a href="#" className="hover:text-teal-600 transition-colors">Terms</a>
                <a href="#" className="hover:text-teal-600 transition-colors">Contact</a>
              </div>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}

export default App;
