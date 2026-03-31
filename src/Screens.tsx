import { motion } from 'motion/react';
import { cn } from './lib/utils';
import { Habit, Project, Transaction, WealthBucket } from './types';

interface DashboardProps {
  buckets: WealthBucket[];
  transactions: Transaction[];
}

export function Dashboard({ buckets, transactions }: DashboardProps) {
  const vault = buckets.find(b => b.title === 'Vault')?.amount || 42890;
  const growth = buckets.find(b => b.title === 'Growth')?.amount || 18420;
  const todaySpend = transactions
    .filter(t => t.date.includes('Today'))
    .reduce((acc, t) => acc + (t.amount < 0 ? Math.abs(t.amount) : 0), 0) || 142.50;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="font-label text-secondary text-xs uppercase tracking-[0.2em] mb-1">Morning briefing</p>
          <h1 className="font-headline text-4xl font-extrabold tracking-tight text-on-surface">Good morning, Ihsan</h1>
          <p className="text-on-surface-variant mt-2 max-w-md">The sky is clear. Your energy level is predicted to peak at 11:00 AM. Ready for your deep work session?</p>
        </div>
        <div className="flex items-center gap-6 glass-card px-6 py-3 rounded-xl">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
            <div className="flex flex-col">
              <span className="text-lg font-bold leading-none">12</span>
              <span className="text-[10px] uppercase tracking-wider opacity-60">Day Streak</span>
            </div>
          </div>
          <div className="h-8 w-[1px] bg-outline-variant/20"></div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
            <div className="flex flex-col">
              <span className="text-lg font-bold leading-none">82%</span>
              <span className="text-[10px] uppercase tracking-wider opacity-60">Momentum</span>
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-8 group relative overflow-hidden rounded-[2rem] bg-surface-container-low min-h-[300px] flex flex-col justify-end p-8">
          <div className="absolute inset-0 z-0 opacity-20 group-hover:scale-105 transition-transform duration-700">
            <img 
              className="w-full h-full object-cover" 
              src="https://picsum.photos/seed/zenith-focus/1200/800" 
              alt="Focus background"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low via-transparent to-transparent z-10"></div>
          <div className="relative z-20">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-3 py-1 rounded-full mb-4">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              <span className="text-primary text-xs font-semibold tracking-wider uppercase">In Progress</span>
            </div>
            <h2 className="font-headline text-3xl font-bold mb-2">Deep Work</h2>
            <p className="text-on-surface-variant mb-6">Ihsan Project • Design System Refinement</p>
            <div className="flex flex-wrap gap-4">
              <div className="glass-card px-6 py-4 rounded-2xl flex items-center gap-4">
                <span className="text-2xl font-bold font-headline tracking-widest">42:15</span>
                <span className="text-xs text-on-surface-variant uppercase tracking-widest">Remaining</span>
              </div>
              <button className="gradient-primary text-on-primary px-8 py-4 rounded-xl font-headline font-bold text-sm tracking-widest uppercase hover:shadow-[0_0_20px_rgba(0,226,147,0.3)] transition-all active:scale-95">
                Complete Focus
              </button>
            </div>
          </div>
        </div>

        <div className="md:col-span-4 rounded-[2rem] bg-surface-container-high p-8 flex flex-col justify-between border border-outline-variant/10">
          <div>
            <h3 className="font-label text-xs uppercase tracking-[0.2em] text-on-surface-variant mb-6">Financial Health</h3>
            <div className="relative w-32 h-32 mx-auto mb-6">
              <svg className="w-full h-full transform -rotate-90">
                <circle className="text-surface-container-lowest" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" strokeWidth="8"></circle>
                <circle className="text-primary" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" strokeDasharray="364.4" strokeDashoffset="65.6" strokeWidth="8"></circle>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold font-headline">82%</span>
                <span className="text-[10px] uppercase opacity-60">On Track</span>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-on-surface-variant">Savings Rate</span>
              <span className="font-semibold text-primary">+4.2%</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-on-surface-variant">Budget Drift</span>
              <span className="font-semibold">Minimal</span>
            </div>
          </div>
        </div>

        <div className="md:col-span-6 rounded-[2rem] bg-surface-container-low p-8">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-label text-xs uppercase tracking-[0.2em] text-on-surface-variant">Wealth Buckets</h3>
            <button className="text-secondary text-xs font-semibold tracking-wider uppercase hover:opacity-70">Deep Dive</button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-surface-container-lowest p-6 rounded-2xl">
              <span className="material-symbols-outlined text-secondary mb-3" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance</span>
              <p className="text-on-surface-variant text-[10px] uppercase tracking-widest mb-1">Vault</p>
              <p className="text-xl font-bold font-headline">${vault.toLocaleString()}</p>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-2xl">
              <span className="material-symbols-outlined text-primary mb-3" style={{ fontVariationSettings: "'FILL' 1" }}>monitoring</span>
              <p className="text-on-surface-variant text-[10px] uppercase tracking-widest mb-1">Growth</p>
              <p className="text-xl font-bold font-headline">${growth.toLocaleString()}</p>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-outline-variant/10">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-on-surface-variant text-[10px] uppercase tracking-widest mb-1">Today's Spend</p>
                <p className="text-2xl font-bold font-headline">${todaySpend.toFixed(2)}</p>
              </div>
              <div className="h-10 w-32">
                <svg className="w-full h-full text-primary" viewBox="0 0 100 40">
                  <path d="M0 35 Q 25 35, 40 20 T 70 10 T 100 25" fill="none" stroke="currentColor" strokeWidth="2"></path>
                  <path d="M0 35 Q 25 35, 40 20 T 70 10 T 100 25 V 40 H 0 Z" fill="currentColor" fillOpacity="0.1"></path>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-6 rounded-[2rem] bg-surface-container-low p-8">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-label text-xs uppercase tracking-[0.2em] text-on-surface-variant">Essential Routine</h3>
            <span className="text-on-surface-variant text-xs">4 of 6 completed</span>
          </div>
          <div className="space-y-4">
            {[
              { label: '15 min Sunlight exposure', icon: 'wb_sunny', done: true },
              { label: 'Hydration target (1L)', icon: 'water_drop', done: true },
              { label: 'Review Q3 Vision Statement', icon: 'psychology', done: false },
              { label: 'Evening mobility flow', icon: 'self_improvement', done: false },
            ].map((item, i) => (
              <div key={i} className={cn(
                "flex items-center gap-4 p-4 rounded-2xl border transition-all",
                item.done ? "bg-surface-container-lowest/50 border-outline-variant/5 opacity-60" : "bg-primary/5 border-primary/10"
              )}>
                <div className={cn(
                  "w-6 h-6 rounded-md border-2 flex items-center justify-center",
                  item.done ? "border-primary/40" : "border-primary"
                )}>
                  {item.done && <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>}
                </div>
                <span className={cn("text-sm font-medium", item.done && "line-through")}>{item.label}</span>
                <span className={cn("ml-auto material-symbols-outlined text-lg", item.done ? "text-on-surface-variant/40" : "text-primary")}>{item.icon}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

interface FinanceProps {
  buckets: WealthBucket[];
  transactions: Transaction[];
}

export function Finance({ buckets, transactions }: FinanceProps) {
  const totalStrength = buckets.reduce((acc, b) => acc + b.amount, 0) || 42850;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12"
    >
      <section className="relative">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="font-['Inter'] text-[10px] tracking-widest uppercase text-secondary/70">TOTAL FINANCIAL STRENGTH</span>
            <h1 className="font-['Manrope'] text-5xl md:text-7xl font-extrabold tracking-tight text-on-surface">
              ${totalStrength.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </h1>
          </div>
          <button className="bg-gradient-to-br from-primary to-on-primary-container px-8 py-4 rounded-xl text-on-primary font-['Manrope'] font-bold text-sm tracking-wide shadow-[0px_8px_24px_rgba(0,226,147,0.2)] active:scale-95 transition-transform">
            TRANSFER TO BUCKETS
          </button>
        </div>
        <div className="absolute -z-10 top-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px]"></div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-8 bg-surface-container-low rounded-[2rem] p-8 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="font-['Manrope'] text-xl font-bold text-on-surface">Wealth Buckets</h2>
            <span className="material-symbols-outlined text-slate-500 cursor-pointer">more_horiz</span>
          </div>
          <div className="space-y-6">
            {buckets.map((bucket) => (
              <div key={bucket.id} className="space-y-3">
                <div className="flex justify-between items-end">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-10 h-10 rounded-xl bg-surface-container-highest flex items-center justify-center",
                      bucket.color === 'primary' ? 'text-primary' : bucket.color === 'secondary' ? 'text-secondary' : 'text-primary-fixed'
                    )}>
                      <span className="material-symbols-outlined">{bucket.icon}</span>
                    </div>
                    <div>
                      <p className="font-['Manrope'] font-semibold text-on-surface">{bucket.title}</p>
                      <p className="font-['Inter'] text-xs text-on-surface-variant">{bucket.subtitle}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-['Manrope'] font-bold text-on-surface">${bucket.amount.toLocaleString()}</p>
                    <p className={cn(
                      "font-['Inter'] text-[10px]",
                      bucket.color === 'primary' ? 'text-primary' : bucket.color === 'secondary' ? 'text-secondary' : 'text-primary-fixed'
                    )}>{bucket.targetPercent}% {bucket.targetPercent === 100 ? 'SECURED' : 'OF TARGET'}</p>
                  </div>
                </div>
                <div className="h-2 w-full bg-surface-container-lowest rounded-full overflow-hidden">
                  <div 
                    className={cn(
                      "h-full rounded-full",
                      bucket.color === 'primary' ? 'bg-primary shadow-[0_0_12px_rgba(0,226,147,0.4)]' : 
                      bucket.color === 'secondary' ? 'bg-secondary shadow-[0_0_12px_rgba(212,187,255,0.4)]' : 
                      'bg-primary-fixed'
                    )} 
                    style={{ width: `${bucket.targetPercent}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-4 flex flex-col gap-6">
          <div className="flex-1 bg-gradient-to-br from-surface-container-high to-surface-container-low rounded-[2rem] p-8 border border-outline-variant/10 relative overflow-hidden group">
            <div className="relative z-10 space-y-4">
              <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center text-primary mb-4">
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>vaping_rooms</span>
              </div>
              <h3 className="font-['Manrope'] text-2xl font-bold leading-tight">Peace of Mind Score</h3>
              <p className="font-['Inter'] text-on-surface-variant text-sm">Your buffer covers <span className="text-primary font-bold">4.2 months</span> of essential living expenses without new income.</p>
              <div className="pt-4">
                <span className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold">
                  <span className="material-symbols-outlined text-sm">trending_up</span>
                  +0.4 Mo from last month
                </span>
              </div>
            </div>
            <div className="absolute -bottom-8 -right-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <span className="material-symbols-outlined text-[120px]">check_circle</span>
            </div>
          </div>

          <div className="bg-surface-container-low rounded-[2rem] p-6 border border-outline-variant/5">
            <div className="flex justify-between items-start mb-2">
              <span className="font-['Inter'] text-[10px] tracking-widest uppercase text-on-surface-variant">FREELANCE REVENUE</span>
              <span className="text-primary text-xs font-bold font-['Inter']">+12%</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-['Manrope'] text-3xl font-extrabold text-on-surface">$6,840</span>
              <span className="text-on-surface-variant text-xs">this month</span>
            </div>
            <div className="mt-4 flex gap-1 items-end h-12">
              <div className="w-full bg-primary/20 rounded-t h-[40%]"></div>
              <div className="w-full bg-primary/20 rounded-t h-[60%]"></div>
              <div className="w-full bg-primary/20 rounded-t h-[45%]"></div>
              <div className="w-full bg-primary/20 rounded-t h-[75%]"></div>
              <div className="w-full bg-primary rounded-t h-[100%] shadow-[0_-4px_12px_rgba(0,226,147,0.2)]"></div>
            </div>
          </div>
        </div>
      </div>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-['Manrope'] text-xl font-bold text-on-surface">Recent Activity</h2>
          <button className="text-secondary text-sm font-['Inter'] font-medium hover:underline">View Ledger</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {transactions.map((tx) => (
            <div key={tx.id} className="bg-surface-container-lowest p-4 rounded-2xl flex items-center justify-between group hover:bg-surface-container-low transition-colors duration-300 cursor-pointer">
              <div className="flex items-center gap-4">
                <div className={cn(
                  "w-12 h-12 rounded-full flex items-center justify-center",
                  tx.type === 'received' ? "bg-primary/10 text-primary" : "bg-surface-container-high text-on-surface-variant"
                )}>
                  <span className="material-symbols-outlined">{tx.icon}</span>
                </div>
                <div>
                  <p className="font-['Manrope'] font-semibold text-on-surface">{tx.title}</p>
                  <p className="font-['Inter'] text-xs text-on-surface-variant">{tx.category} • {tx.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={cn("font-['Manrope'] font-bold", tx.type === 'received' ? "text-primary" : "text-on-surface")}>
                  {tx.amount < 0 ? '-' : '+'}${Math.abs(tx.amount).toFixed(2)}
                </p>
                <p className={cn("font-['Inter'] text-[10px] uppercase", tx.type === 'received' ? "text-primary/60" : "text-error/60")}>
                  {tx.type === 'received' ? 'RECEIVED' : 'DEDUCTED'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}

interface FreelanceProps {
  projects: Project[];
}

export function Freelance({ projects }: FreelanceProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12"
    >
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <span className="font-label text-xs uppercase tracking-[0.2em] text-secondary font-medium">Pipeline Overview</span>
          <h1 className="font-headline text-4xl md:text-5xl font-extrabold text-on-surface">Freelance Tracker</h1>
        </div>
        <button className="bg-gradient-to-br from-primary to-on-primary-container text-on-primary px-8 py-3.5 rounded-xl font-headline font-bold text-sm flex items-center gap-3 shadow-[0_8px_30px_rgb(0,226,147,0.2)] hover:scale-[1.02] transition-transform active:scale-95">
          <span className="material-symbols-outlined text-lg">add_circle</span>
          CREATE NEW INVOICE
        </button>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-8 bg-surface-container-low rounded-[2rem] p-8 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] -mr-32 -mt-32 group-hover:bg-primary/10 transition-colors"></div>
          <div className="relative z-10 flex flex-col h-full justify-between gap-8">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-on-surface-variant text-sm font-medium flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-base">calendar_month</span>
                  EXPECTED PAYMENTS FOR THE MONTH
                </span>
                <div className="font-headline text-5xl font-extrabold tracking-tight text-on-surface">
                  $24,850.00
                </div>
              </div>
              <div className="text-right">
                <span className="text-primary font-bold text-lg">+12.4%</span>
                <p className="text-xs text-on-surface-variant/60 uppercase tracking-widest">vs last month</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <div className="space-y-1">
                  <p className="text-xs text-on-surface-variant uppercase tracking-widest font-semibold">Payment Progress</p>
                  <p className="text-2xl font-headline font-bold text-on-surface">75% <span className="text-sm font-normal text-on-surface-variant/60">Collected</span></p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-on-surface-variant uppercase tracking-widest font-semibold">Remaining</p>
                  <p className="text-xl font-headline font-bold text-secondary">$6,212.50</p>
                </div>
              </div>
              <div className="h-3 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary to-primary-fixed w-[75%] rounded-full shadow-[0_0_15px_rgba(0,226,147,0.4)]"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-4 bg-surface-container-high rounded-[2rem] p-8 flex flex-col justify-between border border-outline-variant/10">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <span className="material-symbols-outlined p-3 bg-secondary/10 text-secondary rounded-2xl">insights</span>
              <span className="text-xs text-on-surface-variant uppercase tracking-widest">Active Velocity</span>
            </div>
            <div className="space-y-1">
              <h3 className="text-sm text-on-surface-variant font-medium">Projects In Progress</h3>
              <p className="text-4xl font-headline font-extrabold">08</p>
            </div>
          </div>
          <div className="pt-6 border-t border-outline-variant/10 flex gap-2">
            <div className="flex -space-x-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-surface-container-high bg-surface-container-highest overflow-hidden">
                  <img className="w-full h-full object-cover" src={`https://i.pravatar.cc/150?u=${i}`} alt="Stakeholder" referrerPolicy="no-referrer" />
                </div>
              ))}
              <div className="w-8 h-8 rounded-full border-2 border-surface-container-high bg-surface-container-highest flex items-center justify-center bg-surface-container text-[10px] font-bold">+6</div>
            </div>
            <span className="text-[10px] text-on-surface-variant/60 flex items-center">Shared with stakeholders</span>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-xl font-bold tracking-tight">Active Pipeline</h2>
          <div className="flex gap-2">
            <button className="p-2 hover:bg-surface-container-high rounded-lg transition-colors text-on-surface-variant">
              <span className="material-symbols-outlined">filter_list</span>
            </button>
            <button className="p-2 hover:bg-surface-container-high rounded-lg transition-colors text-on-surface-variant">
              <span className="material-symbols-outlined">search</span>
            </button>
          </div>
        </div>
        <div className="space-y-4">
          {projects.map((project) => (
            <div key={project.id} className="glass-panel group p-6 rounded-[1.5rem] flex flex-col md:flex-row md:items-center justify-between gap-6 border border-outline-variant/5 hover:border-primary/20 transition-all cursor-pointer">
              <div className="flex items-center gap-5">
                <div className={cn(
                  "w-12 h-12 rounded-xl bg-surface-container-highest flex items-center justify-center",
                  project.status === 'paid' ? "text-primary" : project.status === 'sent' ? "text-secondary" : "text-tertiary"
                )}>
                  <span className="material-symbols-outlined" style={project.status === 'paid' ? { fontVariationSettings: "'FILL' 1" } : {}}>{project.icon}</span>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-on-surface">{project.title}</h4>
                  <p className="text-sm text-on-surface-variant">Client: {project.client}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-16 flex-1 max-w-2xl">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold mb-1">Amount</p>
                  <p className="font-headline font-bold">${project.amount.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold mb-1">Due Date</p>
                  <p className={cn("font-medium text-sm", project.status === 'sent' && "text-secondary")}>{project.dueDate}</p>
                </div>
                <div className="col-span-2 md:col-span-1">
                  <span className={cn(
                    "inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                    project.status === 'paid' ? "bg-primary/10 text-primary" : 
                    project.status === 'sent' ? "bg-secondary/10 text-secondary" : 
                    "bg-tertiary/10 text-tertiary"
                  )}>
                    {project.status}
                  </span>
                </div>
              </div>
              <button className="p-2 text-on-surface-variant hover:text-on-surface">
                <span className="material-symbols-outlined">more_vert</span>
              </button>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}

interface HabitsProps {
  habits: Habit[];
  onToggleHabit?: (id: string, completed: boolean) => void;
}

export function Habits({ habits, onToggleHabit }: HabitsProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-10"
    >
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="font-headline text-xs font-semibold tracking-[0.2em] uppercase text-secondary mb-2">Daily Overview</p>
          <h2 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tight text-on-surface">Digital Sanctuary</h2>
        </div>
        <div className="flex items-center gap-8 bg-surface-container-low p-6 rounded-xl">
          <div className="text-center">
            <p className="text-[10px] tracking-wider uppercase text-on-surface-variant mb-1">Mental Clarity</p>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-headline font-bold text-primary">72</span>
              <span className="text-sm text-on-surface-variant">%</span>
            </div>
          </div>
          <div className="w-px h-10 bg-outline-variant/20"></div>
          <div className="text-center">
            <p className="text-[10px] tracking-wider uppercase text-on-surface-variant mb-1">Focus Mode</p>
            <span className="material-symbols-outlined text-secondary">flare</span>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 space-y-4">
          <h3 className="font-headline text-sm font-bold tracking-widest uppercase text-on-surface-variant px-2">Core Habits</h3>
          <div className="space-y-3">
            {habits.map((habit) => (
              <div 
                key={habit.id} 
                onClick={() => onToggleHabit?.(habit.id, !habit.completed)}
                className="group flex items-center justify-between p-5 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-12 h-12 flex items-center justify-center rounded-xl",
                    habit.id === '1' ? "bg-primary/10 text-primary" : 
                    habit.id === '2' ? "bg-secondary/10 text-secondary" : 
                    habit.id === '3' ? "bg-tertiary/10 text-tertiary" : "bg-blue-500/10 text-blue-400"
                  )}>
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>{habit.icon}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-on-surface">{habit.title}</h4>
                    <p className="text-xs text-on-surface-variant">{habit.subtitle}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "flex items-center gap-1 bg-surface-container-lowest px-3 py-1 rounded-full border",
                    habit.id === '1' ? "border-primary/20 text-primary" : 
                    habit.id === '2' ? "border-secondary/20 text-secondary" : 
                    habit.id === '3' ? "border-outline-variant/20 text-tertiary" : "border-blue-400/20 text-blue-400"
                  )}>
                    <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
                    <span className="text-xs font-bold">{habit.streak}</span>
                  </div>
                  <span className={cn(
                    "material-symbols-outlined transition-colors",
                    habit.completed ? "text-primary" : "text-on-surface-variant group-hover:text-primary"
                  )}>check_circle</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <aside className="lg:col-span-5 space-y-6">
          <div className="glass-panel p-6 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <span className="material-symbols-outlined text-8xl">smartphone</span>
            </div>
            <p className="text-[10px] tracking-wider uppercase text-secondary mb-4 font-bold">Digital Wellbeing</p>
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-4xl font-headline font-extrabold text-on-surface">2h 15m</span>
              <span className="text-xs text-error">-12% vs yesterday</span>
            </div>
            <div className="flex items-center gap-1 h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
              <div className="h-full bg-secondary w-1/4"></div>
              <div className="h-full bg-primary w-1/3"></div>
              <div className="h-full bg-surface-bright w-1/2 opacity-30"></div>
            </div>
            <div className="mt-4 flex justify-between text-[10px] text-on-surface-variant uppercase tracking-tighter">
              <span>Social</span>
              <span>Work</span>
              <span>Other</span>
            </div>
          </div>

          <div className="bg-surface-container-low p-6 rounded-3xl">
            <h3 className="font-headline text-sm font-bold tracking-widest uppercase text-on-surface-variant mb-6">Daily Routine</h3>
            <div className="space-y-8 relative">
              <div className="absolute left-3 top-2 bottom-2 w-px bg-outline-variant/30"></div>
              {[
                { time: '05:30 AM', label: 'Wakeup & Hydrate', color: 'bg-primary', active: true },
                { time: '06:15 AM', label: 'Quran Reading', sub: 'Surah Al-Kahf', color: 'bg-secondary', active: true },
                { time: '09:00 AM', label: 'Deep Work Bloc 1', color: 'bg-surface-variant', active: false },
                { time: '10:00 PM', label: 'Sleep Time', sub: 'Wind down started', color: 'bg-outline-variant', active: false },
              ].map((item, i) => (
                <div key={i} className="relative flex items-center gap-6 group">
                  <div className={cn(
                    "z-10 w-6 h-6 rounded-full border-4 border-surface-container-low",
                    item.color,
                    item.active && item.color === 'bg-primary' && "shadow-[0_0_15px_rgba(0,226,147,0.4)]"
                  )}></div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-on-surface-variant">{item.time}</p>
                    <h5 className="text-sm font-semibold text-on-surface">{item.label}</h5>
                    {item.sub && <p className="text-xs text-on-surface-variant">{item.sub}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <section className="bg-surface-container-lowest p-8 rounded-[2.5rem] border border-outline-variant/10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="max-w-md">
            <h3 className="font-headline text-2xl font-bold mb-2">Consistency is Clarity</h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">You've hit 90% of your targets this week. Your mental clarity score is up by 8 points compared to the last 7 days.</p>
          </div>
          <div className="flex gap-2">
            {[75, 50, 100, 66, 80].map((h, i) => (
              <div key={i} className="h-24 w-12 bg-surface-container-highest rounded-t-xl flex flex-col justify-end overflow-hidden">
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: i * 0.1 }}
                  className={cn("bg-primary rounded-t-xl", i === 4 && "bg-primary/40")}
                ></motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
