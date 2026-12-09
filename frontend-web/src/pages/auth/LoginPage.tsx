import { useState, type SyntheticEvent } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/Button';
import { useAuth } from '@/context/AuthContext';
import { StudentAuthLayout } from '@/layouts/StudentAuthLayout'; // <-- On remet le Layout

export function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      // On nettoie l'email et le mot de passe des espaces invisibles
      await login(email.trim(), password.trim());
    } catch (err: unknown) {
      const errorCode = typeof err === 'object' && err !== null && 'code' in err ? err.code : undefined;
      console.error("Erreur exacte Firebase :", errorCode, err);
      
      if (errorCode === 'auth/invalid-credential' || errorCode === 'auth/user-not-found' || errorCode === 'auth/wrong-password' || errorCode === 'auth/invalid-email') {
        setError("Email ou mot de passe incorrect.");
      } else {
        setError("Une erreur est survenue lors de la connexion.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <StudentAuthLayout>
      <div className="space-y-6">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-[#4C6749]/10 text-[#4C6749] text-xs font-bold mb-3">
            Authentification
          </span>
          <h2 className="text-2xl font-extrabold text-stone-900">Connexion à CampusSave</h2>
          <p className="text-sm text-stone-500 mt-1">Accédez à votre espace personnel.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 bg-red-50 text-red-600 rounded-xl text-sm font-bold">
              {error}
            </div>
          )}
          
          <div>
            <label htmlFor="email" className="block text-sm font-bold text-stone-700 mb-1">
              Adresse email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-stone-300 rounded-xl outline-none focus:border-[#A84F32]"
              placeholder="votre.email@exemple.com"
              required
            />
          </div>
          
          <div>
            <label htmlFor="password" className="block text-sm font-bold text-stone-700 mb-1">
              Mot de passe
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full px-4 py-3 pr-12 border border-stone-300 rounded-xl outline-none focus:border-[#A84F32]"
                placeholder="••••••••"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-3 flex items-center text-stone-400 hover:text-stone-600"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>
          
          <Button type="submit" disabled={loading} className="w-full bg-[#A84F32] hover:bg-[#8E4128] text-white py-3">
            {loading ? 'Connexion...' : 'Se connecter'}
          </Button>
        </form>
      </div>
    </StudentAuthLayout>
  );
}