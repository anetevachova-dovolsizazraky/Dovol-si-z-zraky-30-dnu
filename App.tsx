
import React, { useState, useEffect } from 'react';
import { AppView, UserProgress, DailyTask } from './types';
import { PROGRAM_DAYS, ICONS } from './constants';
import { Navigation } from './components/Navigation';
import { DailyContent } from './components/DailyContent';
import { AdminTable } from './components/AdminTable';
import { ChatBot } from './components/ChatBot';

const INITIAL_USERS: UserProgress[] = [
  { 
    userId: '1', 
    userName: 'Martina S.', 
    tasks: PROGRAM_DAYS.map(d => ({ ...d, completed: d.day < 5 })), 
    lastActive: 'Dnes, 08:30' 
  },
  { 
    userId: '2', 
    userName: 'Jakub V.', 
    tasks: PROGRAM_DAYS.map(d => ({ ...d, completed: d.day < 3 })), 
    lastActive: 'Před 2 hodinami' 
  },
  { 
    userId: '3', 
    userName: 'Lucie M.', 
    tasks: PROGRAM_DAYS.map(d => ({ ...d, completed: false })), 
    lastActive: 'Dnes, 09:15' 
  },
];

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.DASHBOARD);
  const [users, setUsers] = useState<UserProgress[]>(INITIAL_USERS);
  const [currentUserTasks, setCurrentUserTasks] = useState<DailyTask[]>(() => {
    const saved = localStorage.getItem('aneta_progress');
    return saved ? JSON.parse(saved) : PROGRAM_DAYS.map(d => ({ ...d, completed: false }));
  });
  const [showReminder, setShowReminder] = useState(false);

  useEffect(() => {
    localStorage.setItem('aneta_progress', JSON.stringify(currentUserTasks));
  }, [currentUserTasks]);

  // Simulace 19:00 připomenutí
  useEffect(() => {
    const checkReminder = () => {
      const now = new Date();
      // Pro účely dema: pokud je po 19:00 a dnešní úkol (den 1) není hotov
      if (now.getHours() >= 19 && !currentUserTasks[0].completed) {
        setShowReminder(true);
      }
    };
    checkReminder();
    const interval = setInterval(checkReminder, 60000);
    return () => clearInterval(interval);
  }, [currentUserTasks]);

  const handleComplete = (day: number) => {
    setCurrentUserTasks(prev => 
      prev.map(t => t.day === day ? { ...t, completed: true } : t)
    );
  };

  const renderView = () => {
    switch (view) {
      case AppView.TODAY:
        return <DailyContent task={currentUserTasks[0]} onComplete={() => handleComplete(1)} />;
      case AppView.CHAT:
        return (
          <div className="max-w-3xl mx-auto py-8">
            <ChatBot />
          </div>
        );
      case AppView.ADMIN:
        return <AdminTable users={users} />;
      case AppView.DASHBOARD:
      default:
        return (
          <div className="max-w-4xl mx-auto space-y-8">
            <header className="space-y-4">
              <h1 className="text-5xl font-serif text-stone-800 tracking-tight leading-tight">
                Vítej zpět, <br/><span className="italic text-amber-700">duše plná zázraků</span>
              </h1>
              <p className="text-stone-500 max-w-lg leading-relaxed">
                Tvoje cesta s knihou Zázraky pokračuje. Každý den je novou příležitostí k přeprogramování tvého podvědomí.
              </p>
            </header>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-4">
              {currentUserTasks.map((t) => (
                <button
                  key={t.day}
                  onClick={() => { setView(AppView.TODAY); }}
                  className={`aspect-square rounded-2xl flex flex-col items-center justify-center gap-2 border transition-all ${
                    t.completed 
                      ? 'bg-amber-50 border-amber-200 text-amber-800 shadow-inner' 
                      : 'bg-white border-stone-100 text-stone-400 hover:border-amber-300 hover:text-stone-800'
                  }`}
                >
                  <span className="text-[10px] uppercase font-bold">Den</span>
                  <span className="text-2xl font-serif">{t.day}</span>
                  {t.completed && <ICONS.Check className="w-4 h-4" />}
                </button>
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen pb-20 md:pb-0 md:pl-24">
      <Navigation currentView={view} setView={setView} />
      
      <main className="container mx-auto px-6 py-12">
        {renderView()}
      </main>

      {showReminder && (
        <div className="fixed top-6 right-6 left-6 md:left-auto md:w-96 glass bg-rose-50 border-rose-200 p-6 rounded-3xl shadow-2xl animate-bounce z-[60]">
          <div className="flex gap-4">
            <div className="bg-rose-100 p-3 rounded-2xl">
              <ICONS.Bell className="w-6 h-6 text-rose-600" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-rose-900">Jemné připomenutí</h4>
              <p className="text-sm text-rose-800 leading-relaxed">
                Je 19:00 a tvůj dnešní úkol ještě čeká. Dej si 5 minut pro sebe a své sny. Zasloužíš si to.
              </p>
              <button 
                onClick={() => { setShowReminder(false); setView(AppView.TODAY); }}
                className="mt-3 text-xs font-bold uppercase tracking-widest text-rose-700 underline"
              >
                Jdu na to hned
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
