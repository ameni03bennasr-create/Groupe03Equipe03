import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react'; // <-- Import
import { authService } from '@/services/authService';
import { useNavigate } from 'react-router-dom';

export function StudentRegisterPage({ onGoLogin }: { onGoLogin: () => void }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ 
    fullName: '', email: '', password: '', phone: '', filiere: '', etablissement: '' 
  });
  const [showPassword, setShowPassword] = useState(false); // <-- État
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await authService.signUp(formData, 'student');
      navigate('/student/home');
    } catch {
      setError("Erreur lors de la création (email déjà utilisé ?)");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="inline-block px-3 py-1 rounded-full bg-[#4C6749]/10 text-[#4C6749] text-xs font-bold mb-3">Nouveau compte</span>
        <h2 className="text-2xl font-extrabold text-stone-900">Créer un compte étudiant</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <div className="p-3 bg-red-50 text-red-600 rounded-xl text-sm font-bold">{error}</div>}
        
        {/* ... autres champs (nom, email, téléphone, filière, établissement) ... */}

        <div>
          <label className="block text-sm font-bold text-stone-700 mb-1">Mot de passe</label>
          <div className="relative">
            <input
              required
              type={showPassword ? 'text' : 'password'} // <-- Type dynamique
              value={formData.password}
              onChange={e => setFormData({...formData, password: e.target.value})}
              className="w-full px-4 py-3 pr-12 border border-stone-300 rounded-xl outline-none focus:border-[#A84F32]"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-3 flex items-center text-stone-400 hover:text-stone-600"
              aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>
        
        <button type="submit" disabled={loading} className="w-full py-3 rounded-xl bg-[#A84F32] hover:bg-[#8E4128] text-white font-bold transition-colors">
          {loading ? 'Création...' : 'Créer mon compte'}
        </button>
      </form>

      <p className="text-center text-sm text-stone-600">
        Déjà un compte ? <button onClick={onGoLogin} className="font-bold text-[#A84F32] hover:underline">Se connecter</button>
      </p>
    </div>
  );
}