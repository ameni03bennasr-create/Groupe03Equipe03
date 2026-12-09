import { useState } from 'react';
import { Button } from '@/components/Button';
import { Save } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function MerchantCreateSurprisePage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: 'Panier Surprise du Jour',
    description: 'Un assortiment d\'invendus salés et sucrés.',
    price: 5.0,
    initialPrice: 15.0,
    quantity: 5,
    durationHours: 3
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      alert('Panier surprise créé avec succès !');
      navigate('/merchant/dashboard');
    }, 1000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-stone-900">Créer un Panier Surprise</h1>
        <p className="text-sm text-stone-500 mt-1">Ces paniers apparaîtront dans l'onglet "Explorer" des étudiants et associations.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-3xl border border-[#E9C98B] shadow-sm space-y-5">
        <div>
          <label className="block text-sm font-bold text-stone-700 mb-1">Nom du panier</label>
          <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full px-4 py-3 border border-stone-300 rounded-xl outline-none focus:border-[#A84F32]" />
        </div>
        
        <div>
          <label className="block text-sm font-bold text-stone-700 mb-1">Contenu (Description)</label>
          <textarea required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full px-4 py-3 border border-stone-300 rounded-xl outline-none focus:border-[#A84F32]" rows={3} />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-bold text-stone-700 mb-1">Prix (DT)</label>
            <input required type="number" step="0.1" value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} className="w-full px-4 py-3 border border-stone-300 rounded-xl outline-none focus:border-[#A84F32]" />
          </div>
          <div>
            <label className="block text-sm font-bold text-stone-700 mb-1">Quantité</label>
            <input required type="number" min="1" value={formData.quantity} onChange={e => setFormData({...formData, quantity: Number(e.target.value)})} className="w-full px-4 py-3 border border-stone-300 rounded-xl outline-none focus:border-[#A84F32]" />
          </div>
          <div>
            <label className="block text-sm font-bold text-stone-700 mb-1">Dispo (heures)</label>
            <input required type="number" min="1" value={formData.durationHours} onChange={e => setFormData({...formData, durationHours: Number(e.target.value)})} className="w-full px-4 py-3 border border-stone-300 rounded-xl outline-none focus:border-[#A84F32]" />
          </div>
        </div>

        <div className="pt-4 border-t border-stone-100">
          <Button type="submit" disabled={loading} className="w-full bg-[#D98245] hover:bg-[#c0723a] text-white flex items-center justify-center gap-2 py-3">
            <Save className="w-5 h-5" /> Créer le Panier Surprise
          </Button>
        </div>
      </form>
    </div>
  );
}