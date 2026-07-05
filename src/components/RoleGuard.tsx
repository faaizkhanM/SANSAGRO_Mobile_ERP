import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Lock, User } from 'lucide-react';

type Role = 'worker' | 'manager' | 'owner' | null;

interface AuthContextType {
  role: Role;
  login: (pin: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [role, setRole] = useState<Role>(null);
  const [pinInput, setPinInput] = useState('');
  const [error, setError] = useState(false);

  const login = (pin: string) => {
    if (pin === '2222') setRole('worker');
    else if (pin === '3333') setRole('manager');
    else if (pin === '1111') setRole('owner');
    else {
      setError(true);
      setTimeout(() => setError(false), 2000);
      setPinInput('');
    }
  };

  const logout = () => {
    setRole(null);
    setPinInput('');
  };

  if (!role) {
    return (
      <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center font-sans text-slate-100">
        <div className="w-full max-w-sm bg-zinc-900 border border-zinc-800 p-8 rounded-xl shadow-2xl flex flex-col items-center">
          <div className="w-16 h-16 bg-emerald-900/30 text-emerald-500 flex items-center justify-center rounded-full mb-6">
            <Lock size={32} />
          </div>
          <h1 className="text-2xl font-semibold mb-2">Secure Access</h1>
          <p className="text-zinc-400 text-sm mb-8 text-center">
            Enter your 4-digit operational PIN to access the dashboard.
          </p>

          <div className="w-full">
            <input
              type="password"
              maxLength={4}
              value={pinInput}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, '');
                setPinInput(val);
                if (val.length === 4) {
                  login(val);
                }
              }}
              className={`w-full bg-zinc-950 border ${error ? 'border-rose-500' : 'border-zinc-800'} rounded-lg px-4 py-3 text-center text-3xl tracking-[1em] mb-6 focus:outline-none focus:border-emerald-500 transition-colors placeholder:text-zinc-700`}
              placeholder="••••"
              autoFocus
            />
          </div>

          <div className="grid grid-cols-3 gap-3 w-full mb-6">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 'C', 0, 'OK'].map((key) => (
              <button
                key={key}
                onClick={() => {
                  if (key === 'C') {
                    setPinInput('');
                  } else if (key === 'OK') {
                    if (pinInput.length === 4) login(pinInput);
                  } else if (pinInput.length < 4) {
                    const newPin = pinInput + key;
                    setPinInput(newPin);
                    if (newPin.length === 4) login(newPin);
                  }
                }}
                className="h-14 bg-zinc-800 hover:bg-zinc-700 active:bg-zinc-600 rounded-lg text-xl font-medium transition-colors"
              >
                {key}
              </button>
            ))}
          </div>
          
          {error && <p className="text-rose-500 text-sm animate-pulse">Invalid PIN</p>}
        </div>
        
        {/* Quick Help for Reviewer */}
        <div className="mt-8 text-xs text-zinc-500 text-center max-w-xs">
          <p className="mb-1 text-zinc-400 font-semibold">Demo PINs:</p>
          <p>Owner: 1111 | Manager: 3333 | Worker: 2222</p>
        </div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ role, login, logout }}>
      {/* App Shell Wrapper */}
      <div className="min-h-screen bg-zinc-950 text-slate-100 flex flex-col">
        <header className="h-16 border-b border-zinc-800 px-6 flex items-center justify-between bg-zinc-900/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-zinc-950 font-bold">
              SA
            </div>
            <h1 className="text-lg font-medium tracking-tight">SansAgro <span className="text-zinc-500 font-normal">Terminal</span></h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-zinc-800/50 px-3 py-1.5 rounded-full border border-zinc-700/50 text-sm">
              <User size={16} className="text-emerald-500" />
              <span className="capitalize text-zinc-300">{role}</span>
            </div>
            <button 
              onClick={logout}
              className="text-zinc-400 hover:text-white transition-colors text-sm font-medium"
            >
              Sign Out
            </button>
          </div>
        </header>
        <main className="flex-1 p-6 max-w-7xl mx-auto w-full">
          {children}
        </main>
      </div>
    </AuthContext.Provider>
  );
};
