import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Trophy, 
  Wallet, 
  Settings, 
  ShieldCheck, 
  Bell, 
  User, 
  LogOut, 
  Search,
  TrendingUp,
  Clock,
  AlertCircle,
  ChevronRight,
  ArrowUpRight,
  ArrowDownLeft,
  CreditCard,
  History,
  Lock,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

type View = 'dashboard' | 'markets' | 'wallet' | 'settings' | 'responsible-gaming';

interface Match {
  id: string;
  sport: string;
  league: string;
  homeTeam: string;
  awayTeam: string;
  time: string;
  odds: {
    home: number;
    draw: number;
    away: number;
  };
  isLive?: boolean;
}

// --- Mock Data ---

const MOCK_MATCHES: Match[] = [
  {
    id: '1',
    sport: 'Football',
    league: 'Premier League',
    homeTeam: 'Arsenal',
    awayTeam: 'Man City',
    time: '20:00',
    odds: { home: 2.45, draw: 3.40, away: 2.80 },
    isLive: true
  },
  {
    id: '2',
    sport: 'Football',
    league: 'La Liga',
    homeTeam: 'Real Madrid',
    awayTeam: 'Barcelona',
    time: '21:00',
    odds: { home: 2.10, draw: 3.60, away: 3.20 }
  },
  {
    id: '3',
    sport: 'Basketball',
    league: 'NBA',
    homeTeam: 'Lakers',
    awayTeam: 'Warriors',
    time: '02:30',
    odds: { home: 1.85, draw: 0, away: 1.95 }
  }
];

// --- Components ---

const SidebarItem: React.FC<{ icon: any, label: string, active: boolean, onClick: () => void }> = ({ icon: Icon, label, active, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-6 py-4 transition-all duration-200 ${
        active 
          ? 'bg-emerald-50 text-emerald-700 border-r-4 border-emerald-500 font-medium' 
          : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
      }`}
    >
      <Icon size={20} />
      <span className="text-sm">{label}</span>
    </button>
  );
};

const StatCard: React.FC<{ label: string, value: string, trend?: string, icon: any }> = ({ label, value, trend, icon: Icon }) => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 bg-slate-50 rounded-lg text-slate-600">
          <Icon size={20} />
        </div>
        {trend && (
          <span className={`text-xs font-medium px-2 py-1 rounded-full ${
            trend.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
          }`}>
            {trend}
          </span>
        )}
      </div>
      <p className="text-sm text-slate-500 mb-1">{label}</p>
      <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
    </div>
  );
};

const MatchCard: React.FC<{ match: Match }> = ({ match }) => {
  return (
    <div className="bg-white p-4 rounded-xl border border-slate-200 hover:border-emerald-200 transition-colors group">
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50 px-2 py-0.5 rounded">
            {match.league}
          </span>
          {match.isLive && (
            <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-rose-600 bg-rose-50 px-2 py-0.5 rounded">
              <span className="w-1.5 h-1.5 bg-rose-600 rounded-full animate-pulse" />
              Live
            </span>
          )}
        </div>
        <span className="text-xs text-slate-500 font-mono">{match.time}</span>
      </div>
      
      <div className="flex justify-between items-center mb-4">
        <div className="flex-1">
          <p className="text-sm font-semibold text-slate-900">{match.homeTeam}</p>
          <p className="text-sm font-semibold text-slate-900">{match.awayTeam}</p>
        </div>
        <div className="flex gap-2">
          {[match.odds.home, match.odds.draw, match.odds.away].map((odd, i) => (
            odd > 0 && (
              <button key={i} className="flex flex-col items-center justify-center w-14 h-12 rounded-lg border border-slate-100 bg-slate-50 hover:bg-emerald-500 hover:text-white hover:border-emerald-500 transition-all">
                <span className="text-[10px] opacity-60 font-medium">{i === 0 ? '1' : i === 1 ? 'X' : '2'}</span>
                <span className="text-xs font-bold">{odd.toFixed(2)}</span>
              </button>
            )
          ))}
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [balance, setBalance] = useState(25450.00);

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col fixed h-full z-20">
        <div className="p-6 mb-4">
          <div className="flex items-center gap-2 text-emerald-600">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white">
              <Trophy size={20} />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">NaijaBet<span className="text-emerald-600">Pro</span></h1>
          </div>
        </div>

        <nav className="flex-1">
          <SidebarItem 
            icon={LayoutDashboard} 
            label="Dashboard" 
            active={activeView === 'dashboard'} 
            onClick={() => setActiveView('dashboard')} 
          />
          <SidebarItem 
            icon={Trophy} 
            label="Sports Markets" 
            active={activeView === 'markets'} 
            onClick={() => setActiveView('markets')} 
          />
          <SidebarItem 
            icon={Wallet} 
            label="Wallet & Payments" 
            active={activeView === 'wallet'} 
            onClick={() => setActiveView('wallet')} 
          />
          <SidebarItem 
            icon={Settings} 
            label="Account Settings" 
            active={activeView === 'settings'} 
            onClick={() => setActiveView('settings')} 
          />
          <SidebarItem 
            icon={ShieldCheck} 
            label="Responsible Gaming" 
            active={activeView === 'responsible-gaming'} 
            onClick={() => setActiveView('responsible-gaming')} 
          />
        </nav>

        <div className="p-4 mt-auto">
          <div className="bg-slate-900 rounded-xl p-4 text-white mb-4">
            <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">Total Balance</p>
            <p className="text-lg font-bold">₦{balance.toLocaleString()}</p>
          </div>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-rose-600 transition-colors text-sm font-medium">
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64">
        {/* Top Bar */}
        <header className="h-20 bg-white border-bottom border-slate-200 px-8 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-4 bg-slate-50 px-4 py-2 rounded-full border border-slate-200 w-96">
            <Search size={18} className="text-slate-400" />
            <input 
              type="text" 
              placeholder="Search teams, leagues, or events..." 
              className="bg-transparent border-none outline-none text-sm w-full text-slate-600"
            />
          </div>

          <div className="flex items-center gap-6">
            <button className="relative p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-500 border-2 border-white rounded-full" />
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
              <div className="text-right">
                <p className="text-sm font-bold text-slate-900">Paul Akpata</p>
                <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">KYC Verified</p>
              </div>
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 border border-slate-200">
                <User size={20} />
              </div>
            </div>
          </div>
        </header>

        {/* View Content */}
        <div className="p-8 max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            {activeView === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                <div className="flex justify-between items-end">
                  <div>
                    <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Welcome back, Paul</h2>
                    <p className="text-slate-500 mt-1">Here's what's happening in your account today.</p>
                  </div>
                  <div className="flex gap-3">
                    <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
                      View History
                    </button>
                    <button className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-semibold hover:bg-emerald-700 transition-colors shadow-sm shadow-emerald-200">
                      Quick Deposit
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <StatCard label="Active Bets" value="12" icon={TrendingUp} trend="+2 new" />
                  <StatCard label="Total Winnings" value="₦142,000" icon={Trophy} trend="+12.5%" />
                  <StatCard label="Pending Payouts" value="₦12,400" icon={Clock} />
                  <StatCard label="Safety Score" value="98/100" icon={ShieldCheck} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-slate-900">Featured Matches</h3>
                      <button className="text-sm font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
                        View All Markets <ChevronRight size={16} />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {MOCK_MATCHES.map(match => (
                        <MatchCard key={match.id} match={match} />
                      ))}
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-lg font-bold text-slate-900">Recent Activity</h3>
                    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                      {[
                        { type: 'win', amount: '+₦5,000', label: 'Bet Won: Arsenal vs Man City', time: '2h ago' },
                        { type: 'bet', amount: '-₦2,000', label: 'Bet Placed: Lakers vs Warriors', time: '5h ago' },
                        { type: 'deposit', amount: '+₦10,000', label: 'Deposit via Flutterwave', time: '1d ago' },
                      ].map((item, i) => (
                        <div key={i} className={`p-4 flex items-center justify-between ${i !== 2 ? 'border-b border-slate-100' : ''}`}>
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${
                              item.type === 'win' ? 'bg-emerald-50 text-emerald-600' : 
                              item.type === 'bet' ? 'bg-slate-50 text-slate-600' : 'bg-blue-50 text-blue-600'
                            }`}>
                              {item.type === 'win' ? <Trophy size={16} /> : item.type === 'bet' ? <TrendingUp size={16} /> : <ArrowDownLeft size={16} />}
                            </div>
                            <div>
                              <p className="text-xs font-bold text-slate-900">{item.label}</p>
                              <p className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">{item.time}</p>
                            </div>
                          </div>
                          <span className={`text-xs font-bold ${item.type === 'win' || item.type === 'deposit' ? 'text-emerald-600' : 'text-slate-900'}`}>
                            {item.amount}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                      <div className="flex items-start gap-3">
                        <ShieldCheck className="text-emerald-600 mt-0.5" size={18} />
                        <div>
                          <p className="text-xs font-bold text-emerald-900">Responsible Gaming Tip</p>
                          <p className="text-[11px] text-emerald-700 mt-1 leading-relaxed">
                            Setting a daily deposit limit helps you stay in control of your spending. 
                            <button className="block mt-1 font-bold underline" onClick={() => setActiveView('responsible-gaming')}>Set limits now</button>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeView === 'wallet' && (
              <motion.div
                key="wallet"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Wallet & Payments</h2>
                  <p className="text-slate-500 mt-1">Manage your funds securely with Nigerian-compliant payment gateways.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-1 space-y-6">
                    <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden">
                      <div className="relative z-10">
                        <p className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-2">Available Balance</p>
                        <h3 className="text-4xl font-bold mb-8">₦{balance.toLocaleString()}</h3>
                        <div className="flex gap-3">
                          <button className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2">
                            <ArrowDownLeft size={18} /> Deposit
                          </button>
                          <button className="flex-1 bg-white/10 hover:bg-white/20 text-white py-3 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2">
                            <ArrowUpRight size={18} /> Withdraw
                          </button>
                        </div>
                      </div>
                      <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl" />
                    </div>

                    <div className="bg-white rounded-2xl border border-slate-200 p-6">
                      <h4 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                        <CreditCard size={18} className="text-slate-400" /> Linked Methods
                      </h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 rounded-xl border border-slate-100 bg-slate-50">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-6 bg-slate-200 rounded flex items-center justify-center text-[10px] font-bold text-slate-500">VISA</div>
                            <span className="text-xs font-medium text-slate-700">**** 4242</span>
                          </div>
                          <span className="text-[10px] font-bold text-emerald-600 uppercase">Primary</span>
                        </div>
                        <button className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-xs font-bold text-slate-400 hover:border-emerald-300 hover:text-emerald-600 transition-all">
                          + Add New Method
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-slate-900">Transaction History</h3>
                      <div className="flex gap-2">
                        <button className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50">Filter</button>
                        <button className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50">Export PDF</button>
                      </div>
                    </div>
                    
                    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-50 border-b border-slate-100">
                            <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-400">Reference</th>
                            <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-400">Type</th>
                            <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-400">Amount</th>
                            <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-400">Status</th>
                            <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-400">Date</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                          {[
                            { ref: 'NB-92831', type: 'Deposit', amount: '₦10,000', status: 'Success', date: 'Mar 03, 2026' },
                            { ref: 'NB-92830', type: 'Bet Stake', amount: '-₦2,000', status: 'Settled', date: 'Mar 02, 2026' },
                            { ref: 'NB-92829', type: 'Winning', amount: '₦5,450', status: 'Credited', date: 'Mar 02, 2026' },
                            { ref: 'NB-92828', type: 'Withdrawal', amount: '-₦15,000', status: 'Processing', date: 'Mar 01, 2026' },
                          ].map((tx, i) => (
                            <tr key={i} className="hover:bg-slate-50 transition-colors">
                              <td className="px-6 py-4 text-xs font-mono text-slate-500">{tx.ref}</td>
                              <td className="px-6 py-4 text-xs font-bold text-slate-900">{tx.type}</td>
                              <td className={`px-6 py-4 text-xs font-bold ${tx.amount.startsWith('-') ? 'text-slate-900' : 'text-emerald-600'}`}>
                                {tx.amount}
                              </td>
                              <td className="px-6 py-4">
                                <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${
                                  tx.status === 'Success' || tx.status === 'Credited' ? 'bg-emerald-50 text-emerald-600' :
                                  tx.status === 'Processing' ? 'bg-amber-50 text-amber-600' : 'bg-slate-50 text-slate-600'
                                }`}>
                                  {tx.status}
                                </span>
                              </td>
                              <td className="px-6 py-4 text-xs text-slate-500">{tx.date}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeView === 'responsible-gaming' && (
              <motion.div
                key="responsible-gaming"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Responsible Gaming</h2>
                    <p className="text-slate-500 mt-1 max-w-2xl">
                      We are committed to providing a safe and controlled environment. Use these tools to manage your activity and ensure sports betting remains a form of entertainment.
                    </p>
                  </div>
                  <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-center gap-3">
                    <ShieldCheck className="text-emerald-600" size={24} />
                    <div>
                      <p className="text-xs font-bold text-emerald-900 uppercase tracking-wider">Certified Safe</p>
                      <p className="text-[10px] text-emerald-700 font-medium">NLRC Compliant Platform</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                      <History size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Deposit Limits</h4>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">Control how much you can deposit into your account over a daily, weekly, or monthly period.</p>
                    </div>
                    <div className="pt-2">
                      <div className="flex justify-between text-xs font-bold mb-2">
                        <span className="text-slate-500">Daily Limit</span>
                        <span className="text-slate-900">₦50,000</span>
                      </div>
                      <button className="w-full py-2 bg-slate-50 text-slate-600 rounded-lg text-xs font-bold hover:bg-slate-100 transition-colors">Edit Limit</button>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
                    <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
                      <Clock size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Cooling-Off Period</h4>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">Take a short break from betting. Your account will be restricted for a period of 24 hours to 30 days.</p>
                    </div>
                    <button className="w-full py-2 bg-slate-50 text-slate-600 rounded-lg text-xs font-bold hover:bg-slate-100 transition-colors">Request Break</button>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
                    <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center">
                      <Lock size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Self-Exclusion</h4>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">Permanently or indefinitely close your account if you feel your gambling is becoming problematic.</p>
                    </div>
                    <button className="w-full py-2 bg-rose-50 text-rose-600 rounded-lg text-xs font-bold hover:bg-rose-100 transition-colors">Self-Exclude</button>
                  </div>
                </div>

                <div className="bg-slate-900 rounded-3xl p-8 text-white">
                  <div className="flex flex-col md:flex-row gap-8 items-center">
                    <div className="flex-1 space-y-4">
                      <div className="flex items-center gap-2 text-emerald-400">
                        <AlertCircle size={20} />
                        <span className="text-xs font-bold uppercase tracking-widest">Help is Available</span>
                      </div>
                      <h3 className="text-2xl font-bold">Concerned about your betting habits?</h3>
                      <p className="text-slate-400 text-sm leading-relaxed max-w-xl">
                        If you or someone you know is struggling with gambling, there are free, confidential resources available in Nigeria. You are not alone.
                      </p>
                      <div className="flex flex-wrap gap-4 pt-2">
                        <div className="px-4 py-2 bg-white/5 rounded-xl border border-white/10">
                          <p className="text-[10px] text-slate-400 font-bold uppercase">Helpline</p>
                          <p className="text-sm font-bold">0800-GAMBLE-SAFE</p>
                        </div>
                        <div className="px-4 py-2 bg-white/5 rounded-xl border border-white/10">
                          <p className="text-[10px] text-slate-400 font-bold uppercase">Support Site</p>
                          <p className="text-sm font-bold">www.gamblinghelp.ng</p>
                        </div>
                      </div>
                    </div>
                    <div className="w-full md:w-64 aspect-square bg-emerald-500/10 rounded-2xl border border-emerald-500/20 flex items-center justify-center p-8 text-center">
                      <div>
                        <ShieldCheck size={48} className="text-emerald-500 mx-auto mb-4" />
                        <p className="text-xs font-bold text-emerald-400">Stay in Control</p>
                        <p className="text-[10px] text-slate-400 mt-2">Your safety is our priority.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeView === 'settings' && (
              <motion.div
                key="settings"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Account Settings</h2>
                  <p className="text-slate-500 mt-1">Manage your profile, security, and verification status.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white rounded-2xl border border-slate-200 p-8">
                      <h3 className="text-lg font-bold text-slate-900 mb-6">Personal Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Full Name</label>
                          <input type="text" defaultValue="Paul Akpata" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-emerald-500 outline-none" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
                          <input type="email" defaultValue="paul.akpata@example.com" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-emerald-500 outline-none" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Phone Number</label>
                          <input type="tel" defaultValue="+234 801 234 5678" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-emerald-500 outline-none" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Date of Birth</label>
                          <input type="text" defaultValue="12/05/1992" disabled className="w-full px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-sm font-medium text-slate-500 cursor-not-allowed" />
                        </div>
                      </div>
                      <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end">
                        <button className="px-6 py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-bold hover:bg-emerald-700 transition-colors">Save Changes</button>
                      </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-slate-200 p-8">
                      <h3 className="text-lg font-bold text-slate-900 mb-6">Security</h3>
                      <div className="space-y-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="p-2 bg-slate-50 rounded-lg text-slate-600">
                              <Lock size={20} />
                            </div>
                            <div>
                              <p className="text-sm font-bold text-slate-900">Two-Factor Authentication</p>
                              <p className="text-xs text-slate-500">Add an extra layer of security to your account.</p>
                            </div>
                          </div>
                          <button className="px-4 py-2 bg-emerald-50 text-emerald-600 rounded-lg text-xs font-bold hover:bg-emerald-100 transition-colors">Enabled</button>
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                          <div className="flex items-center gap-4">
                            <div className="p-2 bg-slate-50 rounded-lg text-slate-600">
                              <ShieldCheck size={20} />
                            </div>
                            <div>
                              <p className="text-sm font-bold text-slate-900">Login Activity</p>
                              <p className="text-xs text-slate-500">Review your recent login sessions.</p>
                            </div>
                          </div>
                          <button className="px-4 py-2 bg-slate-50 text-slate-600 rounded-lg text-xs font-bold hover:bg-slate-100 transition-colors">View Logs</button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-white rounded-2xl border border-slate-200 p-6">
                      <h3 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wider">KYC Verification</h3>
                      <div className="space-y-4">
                        <div className="flex items-center gap-3 p-3 bg-emerald-50 rounded-xl border border-emerald-100">
                          <CheckCircle2 size={20} className="text-emerald-600" />
                          <div>
                            <p className="text-xs font-bold text-emerald-900">Identity Verified</p>
                            <p className="text-[10px] text-emerald-700">Verified on Mar 12, 2025</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-emerald-50 rounded-xl border border-emerald-100">
                          <CheckCircle2 size={20} className="text-emerald-600" />
                          <div>
                            <p className="text-xs font-bold text-emerald-900">Address Verified</p>
                            <p className="text-[10px] text-emerald-700">Verified on Mar 15, 2025</p>
                          </div>
                        </div>
                        <p className="text-[10px] text-slate-500 leading-relaxed pt-2">
                          Your account is fully verified. You have access to all features including high-limit withdrawals.
                        </p>
                      </div>
                    </div>

                    <div className="bg-rose-50 rounded-2xl border border-rose-100 p-6">
                      <h3 className="text-sm font-bold text-rose-900 mb-2">Danger Zone</h3>
                      <p className="text-xs text-rose-700 leading-relaxed mb-4">
                        Once you delete your account, there is no going back. Please be certain.
                      </p>
                      <button className="w-full py-2.5 bg-rose-600 text-white rounded-xl text-xs font-bold hover:bg-rose-700 transition-colors">Delete Account</button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeView === 'markets' && (
              <motion.div
                key="markets"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                <div className="flex items-end justify-between">
                  <div>
                    <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Sports Markets</h2>
                    <p className="text-slate-500 mt-1">Explore thousands of events across global sports.</p>
                  </div>
                  <div className="flex gap-2">
                    {['All', 'Football', 'Basketball', 'Tennis', 'Cricket'].map((sport, i) => (
                      <button 
                        key={i} 
                        className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                          i === 0 ? 'bg-emerald-600 text-white shadow-md shadow-emerald-200' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {sport}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                  <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                      <div className="p-4 bg-slate-50 border-b border-slate-100">
                        <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest">Top Leagues</h4>
                      </div>
                      <div className="divide-y divide-slate-50">
                        {['Premier League', 'La Liga', 'Serie A', 'Bundesliga', 'Ligue 1', 'Champions League'].map((league, i) => (
                          <button key={i} className="w-full text-left px-4 py-3 text-xs font-medium text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 transition-colors flex items-center justify-between group">
                            {league}
                            <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-3 space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-slate-900">Upcoming Events</h3>
                      <div className="flex items-center gap-4">
                        <span className="text-xs font-bold text-slate-400">Sort by:</span>
                        <select className="bg-transparent border-none outline-none text-xs font-bold text-slate-900 cursor-pointer">
                          <option>Time</option>
                          <option>Popularity</option>
                          <option>Odds</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Repeat match cards for variety */}
                      {[...MOCK_MATCHES, ...MOCK_MATCHES].map((match, i) => (
                        <MatchCard key={`${match.id}-${i}`} match={match} />
                      ))}
                    </div>
                    
                    <button className="w-full py-4 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-500 hover:bg-slate-50 transition-colors">
                      Load More Events
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer / Compliance Bar */}
      <footer className="fixed bottom-0 left-64 right-0 bg-white border-t border-slate-200 px-8 py-3 flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase tracking-widest z-10">
        <div className="flex items-center gap-6">
          <span>© 2026 NaijaBet Pro</span>
          <span className="flex items-center gap-1 text-emerald-600">
            <ShieldCheck size={12} /> NLRC License No: 00001234
          </span>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-rose-600">18+ Play Responsibly</span>
          <button className="hover:text-slate-600 transition-colors">Terms of Service</button>
          <button className="hover:text-slate-600 transition-colors">Privacy Policy</button>
        </div>
      </footer>
    </div>
  );
}
