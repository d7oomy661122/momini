import { useState, useMemo, useEffect } from 'react';
import { motion } from 'motion/react';
import { games } from '../data/games';
import GameCard from '../components/GameCard';

interface HomeProps {
  searchTerm: string;
  currentCategory: string;
  currentType: string;
}

export default function Home({ searchTerm, currentCategory, currentType }: HomeProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [displayType, setDisplayType] = useState(currentType);

  useEffect(() => {
    document.title = 'Brixa Gaming Hub - Premium Mobile Games';
  }, []);

  useEffect(() => {
    if (currentType !== displayType) {
      setIsLoading(true);
      const timer = setTimeout(() => {
        setDisplayType(currentType);
        setIsLoading(false);
      }, 600); // 600ms loader
      return () => clearTimeout(timer);
    }
  }, [currentType, displayType]);

  const filteredGames = useMemo(() => {
    return games.filter((game) => {
      const matchesSearch = game.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            game.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = currentCategory === 'all' || game.category === currentCategory;
      const matchesType = displayType === 'all' || game.type === displayType;
      return matchesSearch && matchesCategory && matchesType;
    });
  }, [searchTerm, currentCategory, displayType]);

  const getSectionTitle = () => {
    if (searchTerm) return 'Search Results';
    if (currentCategory !== 'all') return `${currentCategory.charAt(0).toUpperCase() + currentCategory.slice(1)} ${displayType === 'app' ? 'Apps' : 'Games'}`;
    
    switch (displayType) {
      case 'app': return 'Featured Apps';
      case 'game': return 'Featured Games';
      default: return 'Featured Content';
    }
  };

  return (
    <motion.main 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="pt-32 pb-24 min-h-screen"
    >
      <div className="max-w-7xl mx-auto px-4">
        <section className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent transition-all duration-300">
              {getSectionTitle()}
            </h2>
          </div>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-32">
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 rounded-full border-t-2 border-[#00D4FF] animate-spin"></div>
                <div className="absolute inset-2 rounded-full border-r-2 border-[#FF6B35] animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
                <div className="absolute inset-4 rounded-full border-b-2 border-white/20 animate-spin" style={{ animationDuration: '2s' }}></div>
              </div>
              <p className="mt-6 text-gray-400 font-medium animate-pulse">Loading {displayType === 'app' ? 'apps' : displayType === 'game' ? 'games' : 'content'}...</p>
            </div>
          ) : filteredGames.length > 0 ? (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filteredGames.map((game) => (
                <GameCard key={game.id} game={game} />
              ))}
            </motion.div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center bg-white/5 rounded-2xl border border-white/10">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                <span className="text-3xl">🎮</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">No content found</h3>
              <p className="text-gray-400 max-w-md">
                We couldn't find any items matching your criteria. Try adjusting your search or category filter.
              </p>
            </div>
          )}
        </section>
      </div>
    </motion.main>
  );
}
