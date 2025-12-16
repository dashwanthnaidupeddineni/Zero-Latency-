import React, { useState } from 'react';
import { generateLessonPlan } from '../services/geminiService';
import { LessonPlan } from '../types';
import { BrainCircuit, Loader2, Save, Download, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';

export const AiStudio: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [grade, setGrade] = useState('Grade 9');
  const [duration, setDuration] = useState('45 minutes');
  const [context, setContext] = useState('');
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<LessonPlan | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setPlan(null);
    try {
      const result = await generateLessonPlan(topic, grade, duration, context);
      setPlan(result);
    } catch (err) {
      alert("Failed to generate plan. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-teal-100 text-teal-700 rounded-full mb-4">
            <BrainCircuit size={32} />
          </div>
          <h1 className="text-3xl font-bold text-slate-900">AI Teacher's Assistant</h1>
          <p className="text-slate-600 mt-2 max-w-2xl mx-auto">
            Generate comprehensive, standards-aligned lesson plans in seconds. 
            Powered by Google Gemini 2.5 Flash for instant creativity.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Form */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-teal-100 sticky top-24">
              <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Sparkles className="text-teal-500" size={20}/> Plan Details
              </h2>
              <form onSubmit={handleGenerate} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Topic</label>
                  <input
                    type="text"
                    required
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="e.g. Photosynthesis, Linear Equations"
                    className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-teal-500 outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Grade Level</label>
                  <select
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-teal-500 outline-none bg-white"
                  >
                    {['K', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'].map(g => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Duration</label>
                  <select
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-teal-500 outline-none bg-white"
                  >
                    {['30 minutes', '45 minutes', '60 minutes', '90 minutes'].map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Additional Context (Optional)</label>
                  <textarea
                    rows={3}
                    value={context}
                    onChange={(e) => setContext(e.target.value)}
                    placeholder="e.g. Focus on group work, include visual aids, adapt for ESL students..."
                    className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-teal-500 outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 px-4 bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-700 hover:to-teal-600 text-white font-bold rounded-xl shadow-md transform transition-transform active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" size={20} /> Generating...
                    </>
                  ) : (
                    'Generate Lesson Plan'
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Results Display */}
          <div className="lg:col-span-2">
            {!plan && !loading && (
              <div className="h-full flex flex-col items-center justify-center p-12 bg-white rounded-2xl border-2 border-dashed border-slate-200 text-slate-400 min-h-[400px]">
                <BrainCircuit size={48} className="mb-4 opacity-50" />
                <p className="text-lg">Enter details and hit generate to see magic happen.</p>
              </div>
            )}

            {loading && (
              <div className="h-full flex flex-col items-center justify-center p-12 bg-white rounded-2xl border border-slate-100 min-h-[400px]">
                <div className="relative w-20 h-20">
                    <div className="absolute top-0 left-0 w-full h-full border-4 border-teal-200 rounded-full animate-ping"></div>
                    <div className="absolute top-0 left-0 w-full h-full border-4 border-teal-500 rounded-full border-t-transparent animate-spin"></div>
                </div>
                <p className="mt-8 text-slate-600 font-medium animate-pulse">Consulting the educational archives...</p>
              </div>
            )}

            {plan && (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden animate-fade-in-up">
                <div className="bg-teal-600 px-6 py-4 flex justify-between items-center text-white">
                    <div>
                        <h2 className="text-xl font-bold">{plan.topic}</h2>
                        <p className="text-teal-100 text-sm">{plan.gradeLevel} • {plan.duration}</p>
                    </div>
                    <div className="flex gap-2">
                        <button className="p-2 hover:bg-white/20 rounded-lg transition-colors" title="Save">
                            <Save size={18} />
                        </button>
                        <button className="p-2 hover:bg-white/20 rounded-lg transition-colors" title="Export PDF">
                            <Download size={18} />
                        </button>
                    </div>
                </div>

                <div className="p-8 space-y-8">
                    {/* Objectives */}
                    <section>
                        <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2 mb-4">Learning Objectives</h3>
                        <ul className="list-disc list-inside space-y-2 text-slate-700">
                            {plan.objectives.map((obj, i) => <li key={i}>{obj}</li>)}
                        </ul>
                    </section>

                    {/* Materials */}
                    <section>
                        <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2 mb-4">Materials Needed</h3>
                        <div className="flex flex-wrap gap-2">
                            {plan.materials.map((mat, i) => (
                                <span key={i} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm">
                                    {mat}
                                </span>
                            ))}
                        </div>
                    </section>

                    {/* Activities - Accordion */}
                    <section>
                        <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2 mb-4">Lesson Activities</h3>
                        <div className="space-y-4">
                            {plan.activities.map((act, i) => (
                                <ActivityItem key={i} activity={act} index={i} />
                            ))}
                        </div>
                    </section>

                    {/* Assessment */}
                    <section className="bg-yellow-50 p-6 rounded-xl border border-yellow-100">
                        <h3 className="text-lg font-bold text-yellow-900 mb-2">Assessment Strategy</h3>
                        <p className="text-yellow-800">{plan.assessment}</p>
                    </section>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const ActivityItem: React.FC<{ activity: any; index: number }> = ({ activity, index }) => {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div className="border border-slate-200 rounded-lg overflow-hidden">
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 transition-colors text-left"
            >
                <div className="flex items-center gap-4">
                    <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-teal-100 text-teal-700 rounded-full text-sm font-bold">
                        {index + 1}
                    </span>
                    <div>
                        <h4 className="font-semibold text-slate-900">{activity.title}</h4>
                        <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">{activity.time}</span>
                    </div>
                </div>
                {isOpen ? <ChevronUp size={20} className="text-slate-400" /> : <ChevronDown size={20} className="text-slate-400" />}
            </button>
            {isOpen && (
                <div className="p-4 bg-white border-t border-slate-100 text-slate-700">
                    {activity.description}
                </div>
            )}
        </div>
    );
}