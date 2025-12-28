import React from 'react';
import { Menu, Mic, UserPlus, Phone } from 'lucide-react';
import { THEME, CONTACTS, HISTORY_TODAY, HISTORY_YESTERDAY } from '../constants';
import { Avatar, HistoryItem } from '../components/CallList';
import { Contact } from '../types';

interface HomeViewProps {
  onOpenMenu: () => void;
  onContactSelect: (contact: Contact) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ onOpenMenu, onContactSelect }) => {
  const favorites = CONTACTS.filter(c => c.isFavorite);

  // Helper to find contact object from log
  const getContactFromLog = (logName: string) => {
    return CONTACTS.find(c => c.name === logName) || {
      id: 'temp', name: logName, number: 'Unknown', type: 'mobile', avatarColor: 'bg-neutral-600'
    } as Contact;
  };

  return (
    <div className="flex flex-col h-full pb-[100px] overflow-y-auto no-scrollbar">
      {/* Search Header */}
      <div className="px-4 py-3 sticky top-0 z-10 bg-[#121212]/95 backdrop-blur-sm">
        <div className={`flex items-center justify-between ${THEME.surfaceHighlight} rounded-full h-12 px-2 shadow-md`}>
          <button onClick={onOpenMenu} className="p-2 text-neutral-300 hover:text-white">
            <Menu size={24} />
          </button>
          
          <input 
            type="text" 
            placeholder="Search contacts" 
            className={`flex-1 bg-transparent border-none outline-none text-[#E2E2E2] px-2 text-base placeholder-neutral-400 font-normal`}
          />
          
          <div className="flex items-center pr-1">
             <button className="p-2 text-neutral-300 hover:text-white">
                <Mic size={20} />
             </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex space-x-3 mt-4 overflow-x-auto no-scrollbar pb-1">
           <FilterPill label="All" active />
           <FilterPill label="Missed" />
           <FilterPill label="Contacts" />
           <FilterPill label="Non-spam" />
           <FilterPill label="Spam" />
           <FilterPill label="Recordings" />
        </div>
      </div>

      {/* Content */}
      <div className="px-4 mt-2">
        
        {/* Favorites Section */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
             <h3 className="text-xs font-medium text-neutral-400 uppercase tracking-wider">Favourites</h3>
             <button className="text-xs font-medium text-neutral-400 bg-[#2C2C2C] px-3 py-1 rounded-full">View contacts</button>
          </div>
          
          <div className="flex space-x-6 overflow-x-auto no-scrollbar py-1">
             {favorites.map(fav => (
               <div key={fav.id} className="flex flex-col items-center min-w-[64px] space-y-2 cursor-pointer" onClick={() => onContactSelect(fav)}>
                  <div className="relative">
                    <Avatar name={fav.name} color={fav.avatarColor} size="w-14 h-14" />
                    <div className="absolute -bottom-1 -right-1 bg-[#121212] rounded-full p-[2px]">
                       <div className="bg-neutral-700 rounded-full p-[3px]">
                         <Phone size={10} className="text-white fill-white" />
                       </div>
                    </div>
                  </div>
                  <span className="text-xs text-center text-[#E2E2E2] truncate w-full">{fav.name}</span>
               </div>
             ))}
             <div className="flex flex-col items-center min-w-[64px] space-y-2">
                 <div className="w-14 h-14 rounded-full bg-[#2C2C2C] flex items-center justify-center text-white">
                    <UserPlus size={24} />
                 </div>
                 <span className="text-xs text-center text-[#E2E2E2]">Add</span>
             </div>
          </div>
        </div>

        {/* Today List */}
        <div className="mb-4">
          <h3 className="text-sm font-medium text-neutral-400 mb-2">Today</h3>
          <div className={`rounded-3xl ${THEME.surface} px-4 py-1 overflow-hidden`}>
            {HISTORY_TODAY.map((log, idx) => (
              <React.Fragment key={log.id}>
                 <HistoryItem 
                    log={log} 
                    contacts={CONTACTS} 
                    onClick={() => onContactSelect(getContactFromLog(log.name))}
                 />
                 {idx < HISTORY_TODAY.length - 1 && <div className="h-[1px] bg-neutral-800 ml-14" />}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Yesterday List */}
        <div className="mb-4">
          <h3 className="text-sm font-medium text-neutral-400 mb-2">Yesterday</h3>
          <div className={`rounded-3xl ${THEME.surface} px-4 py-1 overflow-hidden`}>
            {HISTORY_YESTERDAY.map((log, idx) => (
              <React.Fragment key={log.id}>
                 <HistoryItem 
                    log={log} 
                    contacts={CONTACTS}
                    onClick={() => onContactSelect(getContactFromLog(log.name))}
                 />
                 {idx < HISTORY_YESTERDAY.length - 1 && <div className="h-[1px] bg-neutral-800 ml-14" />}
              </React.Fragment>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

const FilterPill: React.FC<{ label: string; active?: boolean }> = ({ label, active }) => (
  <button className={`
    px-5 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors
    ${active ? 'bg-[#5F5868] text-white' : 'bg-[#1E1F23] border border-neutral-700 text-neutral-300'}
  `}>
    {label}
  </button>
);

export default HomeView;
