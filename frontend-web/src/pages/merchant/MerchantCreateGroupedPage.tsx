import { useState } from 'react';
import { Button } from '@/components/Button';
import { Save } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function MerchantCreateGroupedPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    quantity: 10,
    totalPrice: 50,
    durationHours: 24
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulation d'enregistrement (à relier à Firebase plus tard)
    setTimeout(() => {
      alert('Offre groupée publiée avec succès !');
      navigate('/merchant/grouped-offers');
    }, 1000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-stone-900">Créer une Offre Groupée</h1>
        <p className="text-sm text-stone-500 mt-1">Proposez des packs à quantité fixe pour les associations et événements.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-3xl border border-[#E9C98B] shadow-sm space-y-5">
        <div>
          <label className="block text-sm font-bold text-stone-700 mb-1">Nom de l'offre (ex: Pack Assemblée Générale)</label>
          <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full px-4 py-3 border border-stone-300 rounded-xl outline-none focus:border-[#A84F32]" />
        </div>
        
        <div>
          <label className="block text-sm font-bold text-stone-700 mb-1">Description</label>
          <textarea required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full px-4 py-3 border border-stone-300 rounded-xl outline-none focus:border-[#A84F32]" rows={3} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-stone-700 mb-1">Quantité exacte (ex: 20 sandwichs)</label>
            <input required type="number" min="1" value={formData.quantity} onChange={e => setFormData({...formData, quantity: Number(e.target.value)})} className="w-full px-4 py-3 border border-stone-300 rounded-xl outline-none focus:border-[#A84F32]" />
          </div>
          <div>
            <label className="block text-sm font-bold text-stone-700 mb-1">Prix total du pack (DT)</label>
            <input required type="number" step="0.1" min="1" value={formData.totalPrice} onChange={e => setFormData({...formData, totalPrice: Number(e.target.value)})} className="w-full px-4 py-3 border border-stone-300 rounded-xl outline-none focus:border-[#A84F32]" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-stone-700 mb-1">Durée de disponibilité (heures)</label>
          <input required type="number" min="1" value={formData.durationHours} onChange={e => setFormData({...formData, durationHours: Number(e.target.value)})} className="w-full px-4 py-3 border border-stone-300 rounded-xl outline-none focus:border-[#A84F32]" />
        </div>

        <div className="pt-4 border-t border-stone-100">
          <Button type="submit" disabled={loading} className="w-full bg-[#4C6749] hover:bg-[#3d543a] text-white flex items-center justify-center gap-2 py-3">
            <Save className="w-5 h-5" /> Publier l'offre groupée
          </Button>
        </div>
      </form>
    </div>
  );
}