import React, { useState } from 'react';
import { ContactInfo } from '../types';
import { Search, ChevronRight, ChevronLeft, Trash2 } from 'lucide-react';

interface SavedCardsProps {
  cards: ContactInfo[];
  onBack: () => void;
  onSelect: (card: ContactInfo) => void;
  onDelete?: (id: string) => void;
}

const SavedCards: React.FC<SavedCardsProps> = ({ cards, onBack, onSelect, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  const filteredCards = cards.filter(card => {
    const searchLower = searchTerm.toLowerCase();
    const fullName = `${card.firstName} ${card.lastName}`.toLowerCase();
    const company = card.company.toLowerCase();
    return fullName.includes(searchLower) || company.includes(searchLower);
  });

  // Function to generate a consistent color based on name
  const getAvatarColor = (name: string) => {
    const colors = [
      'bg-red-100 text-red-600',
      'bg-green-100 text-green-600',
      'bg-blue-100 text-blue-600',
      'bg-yellow-100 text-yellow-600',
      'bg-purple-100 text-purple-600',
      'bg-pink-100 text-pink-600',
      'bg-indigo-100 text-indigo-600',
    ];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col">
      {/* Header */}
      <div className="bg-[#F9FAFB] pt-6 pb-2 px-4 sticky top-0 z-10">
        <div className="flex justify-between items-center mb-6">
          <button 
            onClick={onBack}
            className="flex items-center text-indigo-600 font-medium -ml-2"
          >
            <ChevronLeft size={24} />
            <span className="text-sm">Back</span>
          </button>
          <button 
            onClick={() => setIsEditing(!isEditing)}
            className="text-indigo-600 font-semibold text-base hover:text-indigo-700 transition-colors"
          >
            {isEditing ? 'Done' : 'Edit'}
          </button>
        </div>
        
        <h1 className="text-3xl font-bold text-slate-900 mb-6">Saved vCards</h1>

        {/* Search Bar */}
        <div className="relative mb-2">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={20} className="text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search Name or Company"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#E8EDF2] text-gray-700 rounded-xl py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all placeholder-gray-500"
          />
        </div>
      </div>

      {/* List */}
      <div className="flex-1 px-4 pb-8 overflow-y-auto">
        <div className="space-y-1">
          {filteredCards.length > 0 ? (
            filteredCards.map((card, index) => {
              const fullName = `${card.firstName} ${card.lastName}`;
              const avatarColor = getAvatarColor(fullName);
              const initials = `${card.firstName[0] || ''}${card.lastName[0] || ''}`;

              return (
                <div 
                  key={card.id || index}
                  className="flex items-center py-4 border-b border-gray-100 last:border-0 cursor-pointer group hover:bg-white/50 rounded-xl px-2 transition-colors"
                  onClick={() => !isEditing && onSelect(card)}
                >
                  {/* Avatar */}
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold mr-4 flex-shrink-0 ${avatarColor} overflow-hidden`}>
                    {/* Placeholder for real images if available, else initials */}
                     {initials}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-slate-900 truncate">
                      {fullName || 'Unknown Name'}
                    </h3>
                    <p className="text-slate-500 text-sm truncate">
                      {card.company || 'No Company'}
                    </p>
                  </div>

                  {/* Action Icon */}
                  <div className="ml-4 text-gray-300">
                    {isEditing ? (
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onDelete && card.id) onDelete(card.id);
                        }}
                        className="p-2 bg-red-100 text-red-600 rounded-full hover:bg-red-200"
                      >
                        <Trash2 size={18} />
                      </button>
                    ) : (
                      <ChevronRight size={20} />
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-12 text-gray-400">
              <p>No cards found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SavedCards;
