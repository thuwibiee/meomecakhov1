import React, { useState, useMemo } from 'react';
import { Character, OrderReceipt, CHARACTER_CATEGORIES } from '../types.ts';
import { CharacterCard } from './CharacterCard.tsx';
import { Search, Filter, ArrowUpDown, Sparkles, AlertCircle } from 'lucide-react';

interface ShopSectionProps {
  characters: (Character & { isOwned?: boolean })[];
  onRequestBuy: (character: Character) => void;
  onViewDetails: (char: Character) => void;
  onGoToInventory: () => void;
  onOpenStory: (char: Character) => void;
  onOpenComplain: (char: Character) => void;
  onOpenFitBach: (char: Character) => void;
  onOpenAuth: () => void;
  isLoggedIn: boolean;
  userBalance: number;
  isAdmin?: boolean;
  onAdminEdit?: (character: Character) => void;
}

export const ShopSection: React.FC<ShopSectionProps> = ({
  characters,
  onRequestBuy,
  onViewDetails,
  onGoToInventory,
  onOpenStory,
  onOpenComplain,
  onOpenFitBach,
  onOpenAuth,
  isLoggedIn,
  userBalance,
  isAdmin = false,
  onAdminEdit,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'fish_code' | 'newest' | 'price_asc' | 'price_desc'>('fish_code');

  // Fixed categories list
  const categories = useMemo(() => {
    return [...CHARACTER_CATEGORIES];
  }, []);

  // Filter & Sort
  const filteredCharacters = useMemo(() => {
    return characters
      .filter((c) => {
        const matchesSearch =
          c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          c.shortBio.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (c.fishCode && c.fishCode.toLowerCase().includes(searchTerm.toLowerCase()));
        const normalizedCat = c.category === 'khô hai nắng' ? 'khô cá hai nắng' : c.category;
        const matchesCategory = selectedCategory === 'all' || normalizedCat === selectedCategory;
        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        if (sortBy === 'price_asc') return a.price - b.price;
        if (sortBy === 'price_desc') return b.price - a.price;
        if (sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();

        // Default 'fish_code': sort by fishCode (e.g. CK-001, CK-002...)
        const codeA = String(a.fishCode || a.id || '');
        const codeB = String(b.fishCode || b.id || '');
        return codeA.localeCompare(codeB, undefined, { numeric: true, sensitivity: 'base' });
      });
  }, [characters, searchTerm, selectedCategory, sortBy]);

  // Handle Buy click: triggers cute purchase confirmation pop-up
  const handleBuyClick = (character: Character) => {
    if (!isLoggedIn) {
      onOpenAuth();
      return;
    }
    onRequestBuy(character);
  };

  return (
    <div className="space-y-6">
      {/* Search and Filters Container */}
      <div className="bg-[#FFF9F0] p-4 sm:p-5 rounded-3xl border-2 border-[#795653]/20 shadow-xs flex flex-col gap-4">
        {/* Top Row: Categories Strip & Sorting Dropdown */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Categories Strip */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none min-w-0 flex-1">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 rounded-xl text-xs transition-all shrink-0 cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#FFD6A8] border border-[#FFAE72] shadow-xs'
                  : 'bg-white/80 hover:bg-white border border-[#795653]/15'
              }`}
              style={{
                fontFamily: "'Cal Sans', sans-serif",
                fontWeight: 'normal',
                color: selectedCategory === 'all' ? '#A83B14' : '#DF5F26',
              }}
            >
              tất cả ({characters.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs transition-all shrink-0 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#FFD6A8] border border-[#FFAE72] shadow-xs'
                    : 'bg-white/80 hover:bg-white border border-[#795653]/15'
                }`}
                style={{
                  fontFamily: "'Cal Sans', sans-serif",
                  fontWeight: 'normal',
                  color: selectedCategory === cat ? '#A83B14' : '#DF5F26',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sorting Dropdown */}
          <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
            <ArrowUpDown className="w-4 h-4 text-[#795653]/60" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="py-1.5 px-2.5 rounded-xl border border-[#795653]/25 bg-white text-xs text-[#795653] focus:outline-hidden focus:ring-2 focus:ring-[#FFB884] cursor-pointer"
              style={{ fontFamily: "'Cal Sans', sans-serif", fontWeight: 'normal' }}
            >
              <option value="fish_code">Mã cá khô (Mặc định)</option>
              <option value="newest">Mới cập bến</option>
              <option value="price_asc">Giá tăng dần</option>
              <option value="price_desc">Giá giảm dần</option>
            </select>
          </div>
        </div>

        {/* Bottom Row: Character Search Input (Separated, directly below category strip) */}
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#795653]/50" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Quý khách cần tìm cá khô nào?"
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-[#795653]/25 bg-white/70 focus:bg-white text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-[#FFB884] transition-all"
            style={{ fontFamily: "'Cal Sans', sans-serif", color: '#8C5338' }}
          />
        </div>
      </div>

      {/* Grid on Desktop, Horizontal Swipe Carousel on Mobile/Tablet */}
      {filteredCharacters.length > 0 ? (
        <div className="w-full">
          <div className="flex lg:grid lg:grid-cols-3 flex-nowrap overflow-x-auto scroll-snap-x mandatory gap-4 lg:gap-6 pb-6 pt-2 scrollbar-none">
            {filteredCharacters.map((char) => (
              <div key={char.id} className="w-[84%] sm:w-[55%] lg:w-auto shrink-0 snap-center">
                <CharacterCard
                  character={char}
                  onViewDetails={onViewDetails}
                  isAdmin={isAdmin}
                  onAdminEdit={onAdminEdit}
                />
              </div>
            ))}
          </div>

          {/* Swipe Indicator / Hint for Mobile/Tablet */}
          <div className="flex lg:hidden items-center justify-center gap-2 mt-1 mb-2 text-xs font-bold text-[#795653]/80 select-none">
            <span className="animate-pulse text-[#DF5F26]">◀</span>
            <span style={{ fontFamily: "'Cal Sans', sans-serif", fontWeight: 'normal', color: '#DF5F26' }}>
              Vuốt ngang để xem thêm cá khô
            </span>
            <span className="animate-pulse text-[#DF5F26]">▶</span>
          </div>
        </div>
      ) : (
        <div className="p-12 text-center bg-[#FFF9F0] rounded-3xl border-2 border-dashed border-[#795653]/20">
          <div className="text-4xl mb-3">🐱🔍</div>
          <h3 className="text-base font-bold text-[#795653]">
            Không tìm thấy em cá khô nào phù hợp
          </h3>
          <p className="text-xs text-[#795653]/70 mt-1">
            Bà hãy thử tìm kiếm từ khóa khác hoặc bỏ chọn bộ lọc nhé!
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('all');
            }}
            className="mt-4 px-4 py-2 rounded-xl bg-[#FFB884]/50 hover:bg-[#FFB884] text-[#795653] text-xs font-bold transition-colors cursor-pointer"
          >
            Đặt lại bộ lọc
          </button>
        </div>
      )}
    </div>
  );
};
