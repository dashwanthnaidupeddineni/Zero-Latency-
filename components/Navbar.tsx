import React, { useState } from 'react';
import { View } from '../types';
import { BookOpen, LayoutDashboard, BrainCircuit, Menu, X, Sparkles } from 'lucide-react';

interface NavbarProps {
  currentView: View;
  setView: (view: View) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, setView }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const NavItem = ({ view, label, icon: Icon }: { view: View; label: string; icon: any }) => (
    <button
      onClick={() => {
        setView(view);
        setIsMobileMenuOpen(false);
      }}
      className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 
        ${currentView === view 
          ? 'bg-teal-600 text-white shadow-lg shadow-teal-600/30' 
          : 'text-slate-600 hover:bg-teal-50 hover:text-teal-700'
        }`}
    >
      <Icon size={18} />
      {label}
    </button>
  );

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => setView(View.HOME)}
          >
            <div className="bg-gradient-to-tr from-teal-500 to-blue-600 p-2 rounded-lg text-white">
              <Sparkles size={24} />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-blue-700">
              EduVerse
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-2">
            <NavItem view={View.HOME} label="Home" icon={BookOpen} />
            <NavItem view={View.COURSES} label="Courses" icon={BookOpen} />
            <NavItem view={View.DASHBOARD} label="Dashboard" icon={LayoutDashboard} />
            <NavItem view={View.TEACHER_AI} label="Teacher AI" icon={BrainCircuit} />
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-600 hover:text-slate-900 p-2"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 p-4 space-y-2 shadow-lg">
          <NavItem view={View.HOME} label="Home" icon={BookOpen} />
          <NavItem view={View.COURSES} label="Courses" icon={BookOpen} />
          <NavItem view={View.DASHBOARD} label="Dashboard" icon={LayoutDashboard} />
          <NavItem view={View.TEACHER_AI} label="Teacher AI" icon={BrainCircuit} />
        </div>
      )}
    </nav>
  );
};
