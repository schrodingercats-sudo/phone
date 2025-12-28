import React from 'react';
import { Home, GripHorizontal } from 'lucide-react';
import { THEME } from '../constants';
import { ViewState } from '../types';

interface BottomNavProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentView, onNavigate }) => {
  return (
    <div className={`fixed bottom-0 left-0 right-0 ${THEME.bg} border-t border-white/5 h-[64px] flex items-start justify-around pt-2 pb-2 z-30`}>
      <NavButton 
        isActive={currentView === 'home'} 
        label="Home" 
        icon={<Home size={24} fill={currentView === 'home' ? "currentColor" : "none"} />}
        onClick={() => onNavigate('home')}
      />
      
      <NavButton 
        isActive={currentView === 'keypad'} 
        label="Keypad" 
        icon={<GripHorizontal size={26} />} 
        onClick={() => onNavigate('keypad')}
      />
    </div>
  );
};

const NavButton: React.FC<{ 
  isActive: boolean; 
  label: string; 
  icon: React.ReactNode; 
  onClick: () => void; 
}> = ({ isActive, label, icon, onClick }) => {
  return (
    <button onClick={onClick} className="flex flex-col items-center justify-center w-24">
      <div className={`
        flex items-center justify-center w-14 h-7 rounded-full mb-1 transition-all duration-300
        ${isActive ? THEME.accentPurple : 'bg-transparent'}
      `}>
        <div className={`${isActive ? THEME.accentPurpleText : 'text-neutral-400'}`}>
          {icon}
        </div>
      </div>
      <span className={`text-[11px] font-medium ${isActive ? THEME.accentPurpleText : 'text-neutral-400'}`}>
        {label}
      </span>
    </button>
  );
};

export default BottomNav;