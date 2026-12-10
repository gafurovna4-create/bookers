import { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, LockKeyhole, Mail, Scissors, User } from 'lucide-react';

export type AuthRole = 'admin' | 'master' | 'client';

export interface AuthUser {
  name: string;
  email: string;
  role: AuthRole;
}

interface AuthPageProps {
  onAuthenticate: (user: AuthUser) => void;
  onBack?: () => void;
}

interface StoredUser extends AuthUser {
  password: string;
}

const USERS_KEY = 'bookers-users';
const SESSION_KEY = 'bookers-session';

export default function AuthPage({ onAuthenticate, onBack }: AuthPageProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [role, setRole] = useState<AuthRole>('client');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const getUsers = (): StoredUser[] => {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    } catch {
      return [];
    }
  };

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) {
      setError('Email va parolni kiriting.');
      return;
    }

    if (mode === 'register' && name.trim().length < 2) {
      setError('Ismingizni kiriting.');
      return;
    }

    if (password.length < 6) {
      setError('Parol kamida 6 ta belgidan iborat bo‘lishi kerak.');
      return;
    }

    const users = getUsers();

    if (mode === 'register') {
      if (users.some((user) => user.email === cleanEmail)) {
        setError('Bu email bilan akkaunt mavjud.');
        return;
      }

      const user: StoredUser = { name: name.trim(), email: cleanEmail, password, role };
      localStorage.setItem(USERS_KEY, JSON.stringify([...users, user]));
      const session = { name: user.name, email: user.email, role: user.role };
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      onAuthenticate(session);
      return;
    }

    const credentialUser = users.find((item) => item.email === cleanEmail && item.password === password);

    if (!credentialUser) {
      setError('Email yoki parol noto‘g‘ri.');
      return;
    }

    if (credentialUser.role !== role) {
      const roleLabels: Record<AuthRole, string> = {
        admin: 'Admin',
        master: 'Master',
        client: 'Mijoz',
      };
      setError(`Bu akkaunt ${roleLabels[credentialUser.role]} roli bilan ro‘yxatdan o‘tgan. To‘g‘ri rolni tanlang.`);
      return;
    }

    const session = { name: credentialUser.name, email: credentialUser.email, role: credentialUser.role };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    onAuthenticate(session);
  };

  const switchMode = () => {
    setMode((current) => (current === 'login' ? 'register' : 'login'));
    setError('');
  };

  return (
    <div className="min-h-screen bg-[#f8f4f5] p-3 sm:p-6">
      <div className="mx-auto grid min-h-[calc(100vh-24px)] max-w-6xl overflow-hidden rounded-[28px] border border-[#eadfe3] bg-white shadow-[0_24px_70px_rgba(93,48,61,.12)] lg:grid-cols-[1.08fr_.92fr]">
        <section className="relative hidden overflow-hidden bg-linear-to-br from-[#68172f] via-[#8c2041] to-[#c0607a] p-12 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full border border-white/15" />
          <div className="absolute -right-10 bottom-16 h-56 w-56 rounded-full bg-white/5 blur-2xl" />
          <div className="relative flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/20">
              <Scissors className="h-6 w-6" />
            </div>
            <div>
              <p className="font-serif text-2xl font-bold">BOOKERS</p>
              <p className="text-xs font-bold tracking-[0.18em] text-white/70 uppercase">Salon Admin</p>
            </div>
          </div>

          <div className="relative max-w-lg">
            <p className="mb-4 text-sm font-bold tracking-[0.18em] text-white/65 uppercase">Zamonaviy boshqaruv</p>
            <h1 className="font-serif text-5xl leading-tight">Salon ishini bitta joydan nazorat qiling</h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-white/75">
              Bronlar, masterlar va xizmatlarni qulay hamda tez boshqarish uchun tizimga kiring.
            </p>
          </div>

          <p className="relative text-sm text-white/60">© 2026 Bookers. Barcha huquqlar himoyalangan.</p>
        </section>

        <section className="flex items-center justify-center px-6 py-10 sm:px-12">
          <div className="w-full max-w-md">
            <div className="mb-8 flex items-center justify-between">
              {onBack && (
                <button type="button" onClick={onBack} className="inline-flex items-center gap-2 rounded-xl border border-[#eadfe3] px-3 py-2 text-sm font-bold text-[#71575e] transition hover:bg-[#f8f3f4]">
                  <ArrowLeft className="h-4 w-4" />
                  Orqaga
                </button>
              )}
              <div className="ml-auto flex items-center">
                <span className="hidden text-sm text-[#9b8189] sm:block">
                  {mode === 'login' ? 'Akkauntingiz yo‘qmi?' : 'Akkauntingiz bormi?'}
                </span>
                <button type="button" onClick={switchMode} className="ml-3 text-sm font-bold text-[#963650] hover:text-[#6f1832]">
                  {mode === 'login' ? 'Ro‘yxatdan o‘tish' : 'Kirish'}
                </button>
              </div>
            </div>

            <p className="mb-2 text-xs font-bold tracking-[0.16em] text-[#a35a70] uppercase">
              {mode === 'login' ? 'Xush kelibsiz' : 'Yangi akkaunt'}
            </p>
            <h2 className="font-serif text-4xl font-bold text-[#542531]">
              {mode === 'login' ? 'Tizimga kiring' : 'Ro‘yxatdan o‘ting'}
            </h2>
            <p className="mt-2 text-sm text-[#9b8189]">
              {mode === 'login' ? 'Admin panelingizga kirish uchun ma’lumotlarni kiriting.' : 'Salon admin panelidan foydalanish uchun akkaunt yarating.'}
            </p>

            <form className="mt-8 space-y-5" onSubmit={submit}>
              {mode === 'register' && (
                <div>
                  <label className="mb-2 block text-sm font-bold text-[#71575e]">Ismingiz</label>
                  <div className="relative">
                    <User className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-[#b59aa2]" />
                    <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Masalan: Munira" className="h-13 w-full rounded-xl border border-[#eadfe3] bg-[#fcf9fa] pr-4 pl-12 text-base text-[#542531] outline-none transition placeholder:text-[#bba6ac] focus:border-[#b85c78] focus:bg-white focus:ring-4 focus:ring-[#a93d60]/10" />
                  </div>
                </div>
              )}

              <div>
                <label className="mb-2 block text-sm font-bold text-[#71575e]">Email</label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-[#b59aa2]" />
                  <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="admin@bookers.uz" className="h-13 w-full rounded-xl border border-[#eadfe3] bg-[#fcf9fa] pr-4 pl-12 text-base text-[#542531] outline-none transition placeholder:text-[#bba6ac] focus:border-[#b85c78] focus:bg-white focus:ring-4 focus:ring-[#a93d60]/10" />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-[#71575e]">Parol</label>
                <div className="relative">
                  <LockKeyhole className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-[#b59aa2]" />
                  <input type={showPassword ? 'text' : 'password'} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Kamida 6 ta belgi" className="h-13 w-full rounded-xl border border-[#eadfe3] bg-[#fcf9fa] pr-12 pl-12 text-base text-[#542531] outline-none transition placeholder:text-[#bba6ac] focus:border-[#b85c78] focus:bg-white focus:ring-4 focus:ring-[#a93d60]/10" />
                  <button type="button" onClick={() => setShowPassword((current) => !current)} aria-label={showPassword ? 'Parolni yashirish' : 'Parolni ko‘rsatish'} className="absolute top-1/2 right-3 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg text-[#a78d95] hover:bg-[#f4e9ec] hover:text-[#963650]">
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-[#71575e]">Tizimga kim sifatida kirasiz?</label>
                <div className="grid grid-cols-3 gap-2">
                  {([
                    ['admin', 'Admin'],
                    ['master', 'Master'],
                    ['client', 'Mijoz'],
                  ] as [AuthRole, string][]).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setRole(id)}
                      className={`rounded-xl border px-2 py-3 text-sm font-bold transition ${role === id ? 'border-[#963650] bg-[#963650] text-white shadow-[0_8px_18px_rgba(150,54,80,.16)]' : 'border-[#eadfe3] bg-[#fcf9fa] text-[#71575e] hover:border-[#dcb8c3] hover:bg-[#f8f3f4]'}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {error && <p className="rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">{error}</p>}

              <button type="submit" className="h-13 w-full rounded-xl bg-linear-to-r from-[#78182f] to-[#b83d65] text-base font-bold text-white shadow-[0_12px_28px_rgba(127,23,52,.22)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgba(127,23,52,.28)] active:translate-y-0">
                {mode === 'login' ? 'Kirish' : 'Akkaunt yaratish'}
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
