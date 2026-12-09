import { Button } from '@/components/Button';
import { Clock, ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface GroupedOffer {
  id: string;
  restaurantId: string;
  merchantName: string;
  title: string;
  description: string;
  quantity: number;
  totalPrice: number;
  availableUntil: string;
}

// Simulation des offres groupées (viendra de Firebase plus tard)
const MOCK_GROUPED_OFFERS: GroupedOffer[] = [
  { id: 'g1', restaurantId: 'g1', merchantName: 'Cafétéria ESSECT', title: 'Pack Assemblée Générale', description: '20 Sandwichs Poulet + 20 Jus d\'orange', quantity: 20, totalPrice: 60.0, availableUntil: 'Aujourd\'hui à 18:00' },
  { id: 'g2', restaurantId: 'g2', merchantName: 'Pâtisserie Le Délice', title: 'Pack Réunion Bureau', description: '15 Assortiments de pâtisseries', quantity: 15, totalPrice: 45.0, availableUntil: 'Demain à 12:00' },
];

export function AssociationGroupedOffersPage() {
  const { addToCart } = useCart();

  const handleAddToCart = (offer: GroupedOffer) => {
    const cartOffer = {
      id: offer.id,
      restaurantId: offer.restaurantId,
      title: offer.title,
      category: 'Offre Groupée',
      imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=600&auto=format&fit=crop',
      initialPrice: offer.totalPrice,
      discountedPrice: offer.totalPrice,
      quantity: 1, // Le pack entier compte comme 1
    };
    addToCart(cartOffer, 1);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-stone-900">Offres Groupées</h1>
        <p className="text-sm text-stone-500 mt-1">Commandez des packs prêts à l'emploi pour vos événements de club.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MOCK_GROUPED_OFFERS.map(offer => (
          <div key={offer.id} className="bg-white rounded-2xl border border-[#E9C98B] shadow-sm p-6 flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-[#D98245] bg-[#D98245]/10 px-2 py-1 rounded-md">{offer.merchantName}</span>
              <span className="text-xs font-bold text-red-600 flex items-center gap-1"><Clock className="w-3 h-3" /> {offer.availableUntil}</span>
            </div>
            <h3 className="font-extrabold text-stone-900 text-lg mt-2">{offer.title}</h3>
            <p className="text-sm text-stone-600 mt-1 flex-grow">{offer.description}</p>
            
            <div className="flex items-center justify-between mt-6 pt-4 border-t border-stone-100">
              <div>
                <span className="text-xs text-stone-500 block">Prix du pack ({offer.quantity} articles)</span>
                <span className="text-2xl font-extrabold text-[#4C6749]">{offer.totalPrice.toFixed(2)} DT</span>
              </div>
              <Button onClick={() => handleAddToCart(offer)} className="bg-[#A84F32] text-white flex gap-2">
                <ShoppingCart className="w-4 h-4" /> Ajouter
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}