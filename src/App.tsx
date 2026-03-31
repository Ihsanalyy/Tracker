import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Dashboard, Finance, Freelance, Habits } from './Screens';
import { Screen, Habit, Project, Transaction, WealthBucket } from './types';
import { cn } from './lib/utils';
import { HABITS, PROJECTS, TRANSACTIONS, WEALTH_BUCKETS } from './constants';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<Screen>('dashboard');
  const [data, setData] = useState<{
    habits: Habit[];
    projects: Project[];
    transactions: Transaction[];
    buckets: WealthBucket[];
  }>({
    habits: HABITS,
    projects: PROJECTS,
    transactions: TRANSACTIONS,
    buckets: WEALTH_BUCKETS,
  });
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/data');
      if (response.ok) {
        const json = await response.json();
        setData(json);
      }
    } catch (error) {
      console.error("Failed to fetch data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const updateHabit = async (habitId: string, completed: boolean) => {
    try {
      const response = await fetch('/api/habits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: habitId, completed }),
      });
      if (response.ok) {
        fetchData();
      }
    } catch (error) {
      console.error("Failed to update habit:", error);
    }
  };

  const renderScreen = () => {
    if (loading) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
          <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
          <p className="text-on-surface-variant font-['Inter'] text-sm tracking-widest uppercase animate-pulse">Synchronizing with Ihsan...</p>
        </div>
      );
    }

    switch (activeScreen) {
      case 'dashboard': return <Dashboard buckets={data.buckets} transactions={data.transactions} />;
      case 'finance': return <Finance buckets={data.buckets} transactions={data.transactions} />;
      case 'freelance': return <Freelance projects={data.projects} />;
      case 'habits': return <Habits habits={data.habits} onToggleHabit={updateHabit} />;
      default: return <Dashboard buckets={data.buckets} transactions={data.transactions} />;
    }
  };

  const navItems: { id: Screen; label: string; icon: string }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: 'grid_view' },
    { id: 'finance', label: 'Finance', icon: 'account_balance_wallet' },
    { id: 'freelance', label: 'Freelance', icon: 'business_center' },
    { id: 'habits', label: 'Habits', icon: 'published_with_changes' },
  ];

  return (
    <div className="min-h-screen bg-background text-on-surface font-body selection:bg-primary/30 pb-32">
      {/* Top Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#0c1324]/60 backdrop-blur-xl flex items-center justify-between px-6 py-4 h-16 shadow-[0px_4px_30px_rgba(0,226,147,0.06)]">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 rounded-full flex items-center justify-center bg-primary/10 border border-primary/20 text-primary font-headline font-bold text-xs">
            I
          </div>
          <span className="text-xl font-bold tracking-widest text-slate-50 font-headline uppercase">IHSAN</span>
        </div>
        
        <div className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveScreen(item.id)}
              className={cn(
                "font-headline tracking-[0.2em] uppercase text-xs font-semibold transition-all hover:opacity-80",
                activeScreen === item.id ? "text-white" : "text-slate-400"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => fetchData()}
            className="text-[#00e293] active:scale-95 duration-300 disabled:opacity-50"
            disabled={loading}
            title="Refresh Data"
          >
            <span className={cn("material-symbols-outlined", loading && "animate-spin")}>sync</span>
          </button>
          <button className="text-[#00e293] active:scale-95 duration-300">
            <span className="material-symbols-outlined">notifications_active</span>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-24 px-6 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeScreen}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Floating Action Button */}
      <button className="fixed bottom-28 right-8 w-14 h-14 gradient-primary rounded-2xl flex items-center justify-center text-on-primary shadow-[0_8px_30px_rgba(0,226,147,0.3)] active:scale-90 transition-transform z-40">
        <span className="material-symbols-outlined text-3xl">add</span>
      </button>

      {/* Bottom Navigation (Mobile) */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pt-3 pb-6 bg-[#151b2d]/80 backdrop-blur-2xl rounded-t-[2rem] shadow-[0_-8px_40px_rgba(0,0,0,0.4)]">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveScreen(item.id)}
            className={cn(
              "flex flex-col items-center gap-1 transition-all duration-200 active:translate-y-[-2px]",
              activeScreen === item.id ? "text-[#00e293] scale-110" : "text-slate-500 opacity-60 hover:text-[#d4bbff]"
            )}
          >
            <span className="material-symbols-outlined" style={activeScreen === item.id ? { fontVariationSettings: "'FILL' 1" } : {}}>
              {item.icon}
            </span>
            <span className="font-['Inter'] text-[10px] tracking-wider uppercase">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
