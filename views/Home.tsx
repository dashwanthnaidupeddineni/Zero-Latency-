import React from 'react';
import { View } from '../types';
import { ArrowRight, CheckCircle, Play } from 'lucide-react';

interface HomeProps {
  setView: (view: View) => void;
}

export const Home: React.FC<HomeProps> = ({ setView }) => {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-slate-900 text-white">
        <div className="absolute inset-0 z-0 opacity-20">
            <img 
                src="https://picsum.photos/1920/1080?grayscale" 
                alt="Background" 
                className="w-full h-full object-cover"
            />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-teal-500/20 border border-teal-500/50 text-teal-300 text-sm font-semibold mb-6">
            New: AI Lesson Planner
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
            Unlock Your Potential with <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500">
              Interactive Learning
            </span>
          </h1>
          <p className="max-w-2xl text-lg md:text-xl text-slate-300 mb-10">
            Join thousands of learners and educators. Access world-class courses, track your progress with advanced analytics, and use AI to streamline your teaching.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
            <button 
              onClick={() => setView(View.COURSES)}
              className="px-8 py-4 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-teal-900/50 flex items-center justify-center gap-2"
            >
              Explore Courses <ArrowRight size={20} />
            </button>
            <button 
                onClick={() => setView(View.TEACHER_AI)}
                className="px-8 py-4 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2"
            >
              Try AI Tools <Play size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900">Why EduVerse?</h2>
          <p className="mt-4 text-slate-600">Built for the modern learner and the dedicated educator.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Expert-Led Courses",
              desc: "Learn from industry professionals and certified teachers across varied subjects.",
              icon: "🎓"
            },
            {
              title: "Real-time Analytics",
              desc: "Track your learning curve with detailed charts and progress reports on your dashboard.",
              icon: "📊"
            },
            {
              title: "AI-Powered Tools",
              desc: "Generate comprehensive lesson plans and quizzes instantly using Gemini technology.",
              icon: "🤖"
            }
          ].map((feature, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-slate-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Social Proof */}
      <div className="bg-teal-900 py-16 text-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                {[
                    { val: "50k+", label: "Students" },
                    { val: "1.2k+", label: "Courses" },
                    { val: "200+", label: "Instructors" },
                    { val: "4.9/5", label: "Avg Rating" },
                ].map((stat, i) => (
                    <div key={i}>
                        <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.val}</div>
                        <div className="text-teal-200 text-sm uppercase tracking-wider">{stat.label}</div>
                    </div>
                ))}
            </div>
        </div>
      </div>

      {/* Newsletter / CTA */}
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-6">Ready to start learning?</h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full sm:w-auto px-6 py-3 rounded-full border border-slate-300 focus:ring-2 focus:ring-teal-500 outline-none"
            />
            <button className="w-full sm:w-auto px-8 py-3 bg-slate-900 text-white rounded-full font-semibold hover:bg-slate-800 transition-colors">
                Get Started Free
            </button>
        </div>
      </div>
    </div>
  );
};
