import React, { useEffect, useState } from 'react';
import { Course, SyllabusModule, TopicContent, View } from '../types';
import { generateCourseSyllabus, generateTopicContent } from '../services/geminiService';
import { CodePlayground } from '../components/CodePlayground';
import { TutorChat } from '../components/TutorChat';
import { ChevronLeft, ChevronDown, ChevronRight, PlayCircle, BookOpen, Code, Lightbulb, Loader2, Youtube, MessageCircle, Terminal } from 'lucide-react';

interface CourseLearningProps {
  course: Course;
  setView: (view: View) => void;
}

type Tab = 'LESSON' | 'PLAYGROUND';

export const CourseLearning: React.FC<CourseLearningProps> = ({ course, setView }) => {
  const [syllabus, setSyllabus] = useState<SyllabusModule[]>([]);
  const [loadingSyllabus, setLoadingSyllabus] = useState(true);
  const [selectedModuleIndex, setSelectedModuleIndex] = useState<number>(0);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  
  const [topicContent, setTopicContent] = useState<TopicContent | null>(null);
  const [loadingContent, setLoadingContent] = useState(false);

  // Playground State
  const [playgroundCode, setPlaygroundCode] = useState<string>('// Select a topic to start...');
  const [playgroundLang, setPlaygroundLang] = useState<string>('python');

  const [activeTab, setActiveTab] = useState<Tab>('LESSON');
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Load Syllabus on Mount
  useEffect(() => {
    const loadSyllabus = async () => {
      setLoadingSyllabus(true);
      try {
        const modules = await generateCourseSyllabus(course.title);
        setSyllabus(modules);
        if (modules.length > 0 && modules[0].topics.length > 0) {
          // Automatically select first topic
          handleSelectTopic(modules[0].topics[0]);
        }
      } catch (e) {
        console.error("Failed to load syllabus");
      } finally {
        setLoadingSyllabus(false);
      }
    };
    loadSyllabus();
  }, [course.title]);

  const handleSelectTopic = async (topic: string) => {
    setSelectedTopic(topic);
    setLoadingContent(true);
    setTopicContent(null);
    setActiveTab('LESSON'); // Switch back to lesson when topic changes
    try {
      const content = await generateTopicContent(course.title, topic);
      setTopicContent(content);
      // Update playground with new topic example
      if (content.codeExample) {
          setPlaygroundCode(content.codeExample);
          setPlaygroundLang(content.language || 'python');
      }
    } catch (e) {
      console.error("Failed to load topic content");
    } finally {
      setLoadingContent(false);
    }
  };

  const handleRunCodeFromChat = (code: string, language: string) => {
    setPlaygroundCode(code);
    setPlaygroundLang(language || 'python');
    setActiveTab('PLAYGROUND');
    // On mobile, maybe close the chat to see the playground? 
    // For now, let's keep chat open as it is an overlay or side drawer.
  };

  const renderExplanation = (text: string) => {
    // Split by code blocks: ```lang code ```
    const parts = text.split(/```(\w*)\n?([\s\S]*?)```/g);
    
    return parts.map((part, index) => {
      if (index % 3 === 0) {
        // Text part
        if (!part.trim()) return null;
        return (
          <div key={index} className="whitespace-pre-wrap mb-4 text-slate-700 leading-relaxed text-lg">
            {part}
          </div>
        );
      } else if (index % 3 === 1) {
        // Language identifier (captured), ignore
        return null;
      } else if (index % 3 === 2) {
        // Code content
        const lang = parts[index - 1] || 'code';
        const code = part.trim();
        return (
          <div key={index} className="my-6 rounded-xl bg-slate-900 shadow-md overflow-hidden border border-slate-700 group">
            <div className="bg-slate-800 px-4 py-1.5 flex justify-between items-center border-b border-slate-700">
                <span className="text-xs text-slate-400 uppercase font-mono font-semibold tracking-wider">{lang}</span>
                <div className="flex gap-2">
                   <button 
                        onClick={() => handleRunCodeFromChat(code, lang)}
                        className="flex items-center gap-1 text-xs bg-slate-700 hover:bg-slate-600 text-slate-200 px-2 py-1 rounded transition-colors opacity-0 group-hover:opacity-100"
                    >
                        <Terminal size={12} /> Open in Playground
                   </button>
                    <div className="flex gap-1.5 items-center">
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-600"/>
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-600"/>
                    </div>
                </div>
            </div>
            <pre className="p-4 text-sm text-blue-100 font-mono overflow-x-auto bg-slate-900/50">
              <code>{code}</code>
            </pre>
          </div>
        );
      }
      return null;
    });
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50 overflow-hidden">
      {/* Header */}
      <header className="flex-none bg-white border-b border-slate-200 px-4 md:px-6 py-3 flex items-center justify-between z-10 shadow-sm">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setView(View.COURSES)}
            className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
          <div>
            <h1 className="text-lg md:text-xl font-bold text-slate-900 line-clamp-1">{course.title}</h1>
            <p className="text-xs text-slate-500 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              Live AI Tutor Mode
            </p>
          </div>
        </div>

        {/* Tab Switcher (Center) */}
        <div className="hidden md:flex bg-slate-100 p-1 rounded-lg">
            <button 
                onClick={() => setActiveTab('LESSON')}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                    activeTab === 'LESSON' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
            >
                <BookOpen size={16} /> Concept
            </button>
            <button 
                onClick={() => setActiveTab('PLAYGROUND')}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                    activeTab === 'PLAYGROUND' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
            >
                <Terminal size={16} /> Playground
            </button>
        </div>

        <button 
            onClick={() => setIsChatOpen(!isChatOpen)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                isChatOpen 
                ? 'bg-teal-50 border-teal-200 text-teal-700' 
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
        >
           <MessageCircle size={18} />
           <span className="hidden sm:inline">Ask Tutor</span>
        </button>
      </header>

      {/* Mobile Tabs */}
      <div className="md:hidden flex border-b border-slate-200 bg-white">
        <button 
            onClick={() => setActiveTab('LESSON')}
            className={`flex-1 py-3 text-sm font-medium text-center border-b-2 ${
                activeTab === 'LESSON' ? 'border-teal-500 text-teal-600' : 'border-transparent text-slate-500'
            }`}
        >
            Concept
        </button>
        <button 
            onClick={() => setActiveTab('PLAYGROUND')}
            className={`flex-1 py-3 text-sm font-medium text-center border-b-2 ${
                activeTab === 'PLAYGROUND' ? 'border-teal-500 text-teal-600' : 'border-transparent text-slate-500'
            }`}
        >
            Playground
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden relative">
        {/* Sidebar - Syllabus */}
        <aside className="w-80 flex-none bg-white border-r border-slate-200 overflow-y-auto hidden lg:block">
          <div className="p-4 border-b border-slate-100 bg-slate-50/50">
            <h2 className="font-bold text-slate-800 flex items-center gap-2">
              <BookOpen size={18} /> Syllabus
            </h2>
          </div>
          
          {loadingSyllabus ? (
            <div className="p-8 flex flex-col items-center text-slate-400">
              <Loader2 className="animate-spin mb-2" />
              <p className="text-sm">Building roadmap...</p>
            </div>
          ) : (
            <div className="p-2 space-y-2">
              {syllabus.map((module, mIdx) => (
                <div key={mIdx} className="border border-slate-100 rounded-lg overflow-hidden bg-slate-50">
                  <button 
                    onClick={() => setSelectedModuleIndex(selectedModuleIndex === mIdx ? -1 : mIdx)}
                    className="w-full flex items-center justify-between p-3 text-left hover:bg-slate-100 transition-colors"
                  >
                    <span className="font-semibold text-slate-700 text-sm">Module {mIdx + 1}: {module.title}</span>
                    {selectedModuleIndex === mIdx ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                  </button>
                  
                  {selectedModuleIndex === mIdx && (
                    <div className="bg-white border-t border-slate-100">
                      {module.topics.map((topic, tIdx) => (
                        <button
                          key={tIdx}
                          onClick={() => handleSelectTopic(topic)}
                          className={`w-full text-left px-4 py-3 text-sm border-l-4 transition-all flex items-center gap-2
                            ${selectedTopic === topic 
                              ? 'border-teal-500 bg-teal-50 text-teal-800 font-medium' 
                              : 'border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                            }`}
                        >
                          {selectedTopic === topic ? <PlayCircle size={14} className="fill-current"/> : <div className="w-3.5" />}
                          {topic}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth bg-slate-50 relative">
            {activeTab === 'LESSON' ? (
                 <div className="max-w-4xl mx-auto h-full">
                 {loadingContent ? (
                   <div className="flex flex-col items-center justify-center h-full text-slate-400 space-y-4">
                     <div className="relative">
                         <div className="w-16 h-16 border-4 border-slate-200 rounded-full"></div>
                         <div className="absolute top-0 w-16 h-16 border-4 border-teal-500 rounded-full border-t-transparent animate-spin"></div>
                     </div>
                     <p className="text-lg font-medium text-slate-600">AI is crafting your lesson...</p>
                   </div>
                 ) : topicContent ? (
                   <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
                     {/* Title & Key Takeaways */}
                     <div>
                       <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">{topicContent.title}</h1>
                       
                       <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 mb-8">
                         <h3 className="text-blue-900 font-bold flex items-center gap-2 mb-3">
                           <Lightbulb size={20} className="text-blue-600" /> Key Takeaways
                         </h3>
                         <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                           {topicContent.keyTakeaways.map((point, i) => (
                             <li key={i} className="flex items-start gap-2 text-blue-800 text-sm">
                               <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                               {point}
                             </li>
                           ))}
                         </ul>
                       </div>
                     </div>
     
                     {/* Explanation with Code Blocks */}
                     <div className="prose prose-slate max-w-none prose-headings:font-bold prose-a:text-teal-600">
                       <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                         <BookOpen size={20} className="text-teal-600" /> Concept
                       </h3>
                       <div>
                         {renderExplanation(topicContent.explanation)}
                       </div>
                     </div>
     
                     {/* Code Example Preview */}
                     {topicContent.codeExample && (
                       <div className="mt-8">
                         <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                                <Code size={20} className="text-purple-600" /> Example
                            </h3>
                            <button 
                                onClick={() => setActiveTab('PLAYGROUND')}
                                className="text-sm text-teal-600 font-medium hover:underline flex items-center gap-1"
                            >
                                Open in Playground <Terminal size={14} />
                            </button>
                         </div>
                         <div className="bg-slate-900 rounded-xl overflow-hidden shadow-lg">
                           <div className="bg-slate-800 px-4 py-2 text-xs text-slate-400 flex justify-between items-center">
                             <span className="uppercase font-mono">{topicContent.language || 'Code'}</span>
                             <div className="flex gap-1.5">
                               <div className="w-2.5 h-2.5 rounded-full bg-red-500"/>
                               <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"/>
                               <div className="w-2.5 h-2.5 rounded-full bg-green-500"/>
                             </div>
                           </div>
                           <pre className="p-6 overflow-x-auto text-sm font-mono text-slate-100 leading-relaxed">
                             <code>{topicContent.codeExample}</code>
                           </pre>
                         </div>
                       </div>
                     )}
     
                     {/* Video Resources */}
                     <div className="mt-12 pt-8 border-t border-slate-200">
                        <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                           <Youtube size={24} className="text-red-600" /> Video Resource
                        </h3>
                        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col md:flex-row items-center gap-6 hover:shadow-md transition-shadow">
                           <div className="w-full md:w-1/3 aspect-video bg-slate-100 rounded-lg flex items-center justify-center relative group cursor-pointer overflow-hidden" 
                                onClick={() => window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(topicContent.videoSearchTerm)}`, '_blank')}>
                              <img 
                                 src={`https://img.youtube.com/vi/default/hqdefault.jpg`} 
                                 alt="Video Thumbnail"
                                 className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-75 transition-opacity"
                                 onError={(e) => {
                                     (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80"; // Fallback
                                 }}
                              />
                              <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white shadow-lg z-10 group-hover:scale-110 transition-transform">
                                 <PlayCircle size={24} fill="currentColor" />
                              </div>
                           </div>
                           <div className="flex-1 text-center md:text-left">
                             <h4 className="font-bold text-lg mb-2">Recommended: "{topicContent.videoSearchTerm}"</h4>
                             <p className="text-slate-600 text-sm mb-4">
                               Watch the best tutorials for this specific topic curated by AI.
                             </p>
                             <a 
                               href={`https://www.youtube.com/results?search_query=${encodeURIComponent(topicContent.videoSearchTerm)}`}
                               target="_blank"
                               rel="noopener noreferrer"
                               className="inline-flex items-center gap-2 text-red-600 font-semibold hover:text-red-700 hover:underline"
                             >
                               Watch on YouTube <ChevronRight size={16} />
                             </a>
                           </div>
                        </div>
                     </div>
     
                   </div>
                 ) : (
                   <div className="flex flex-col items-center justify-center h-full text-slate-400">
                      <BookOpen size={48} className="mb-4 opacity-50" />
                      <p>Select a topic from the syllabus to start learning.</p>
                   </div>
                 )}
               </div>
            ) : (
                <div className="h-full max-w-5xl mx-auto pb-4">
                    <CodePlayground 
                        initialCode={playgroundCode} 
                        language={playgroundLang}
                    />
                </div>
            )}
        </main>

        {/* Tutor Chat Drawer */}
        <div className={`fixed inset-y-0 right-0 z-30 w-full md:w-96 shadow-2xl transform transition-transform duration-300 ease-in-out ${isChatOpen ? 'translate-x-0' : 'translate-x-full'}`}>
           <TutorChat 
                courseTitle={course.title} 
                currentTopic={selectedTopic || 'General'} 
                isOpen={isChatOpen} 
                onClose={() => setIsChatOpen(false)} 
                onRunCode={handleRunCodeFromChat}
            />
        </div>
      </div>
    </div>
  );
};
