import { LayoutGrid, Gamepad2, Smartphone } from 'lucide-react';
import { useLocation } from 'react-router-dom';

interface BottomNavProps {
  currentType: string;
  onTypeChange: (type: string) => void;
}

export default function BottomNav({ currentType, onTypeChange }: BottomNavProps) {
  const location = useLocation();

  // Only show on home page
  if (location.pathname !== '/') return null;

  const handleTypeClick = (type: string) => {
    if (currentType !== type) {
      onTypeChange(type);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navItems = [
    { id: 'app', label: 'Apps', icon: Smartphone },
    { id: 'all', label: 'Explore', icon: LayoutGrid },
    { id: 'game', label: 'Games', icon: Gamepad2 },
  ];

  return (
    <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4 md:hidden pointer-events-none">
      <div className="bg-[#1a1a1a]/90 backdrop-blur-xl border border-white/10 p-1.5 rounded-full shadow-2xl flex items-center space-x-1 pointer-events-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentType === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => handleTypeClick(item.id)}
              className={`relative flex items-center justify-center px-5 py-2.5 rounded-full transition-all duration-300 ease-out ${
                isActive 
                  ? 'text-white' 
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              {isActive && (
                <div className="absolute inset-0 bg-gradient-to-r from-[#00D4FF] to-[#FF6B35] rounded-full opacity-20" />
              )}
              {isActive && (
                <div className="absolute inset-0 bg-gradient-to-r from-[#00D4FF] to-[#FF6B35] rounded-full blur-md opacity-30" />
              )}
              <Icon className={`w-5 h-5 relative z-10 transition-transform duration-300 ${isActive ? 'scale-110' : 'scale-100'}`} />
              {isActive && (
                <span className="ml-2 text-sm font-semibold relative z-10 tracking-wide">
                  {item.label}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
