import React from 'react';
import { Phone, ArrowDownLeft, ArrowUpRight, Skull, MonitorSmartphone } from 'lucide-react';
import { CallLog, Contact } from '../types';
import { THEME } from '../constants';

// --- Avatar Component ---
export const Avatar: React.FC<{ name: string; color: string; size?: string; isIcon?: boolean }> = ({ name, color, size = "w-10 h-10", isIcon = false }) => {
  const initials = name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  
  if (name === "Parth" || name.includes("media") || name === "Pmedia") {
     // Mocking an image avatar for specific user to match screenshot
     return (
        <div className={`${size} rounded-full bg-white flex items-center justify-center overflow-hidden shrink-0`}>
            {/* Simple representation of the logo in screenshot */}
            <div className="flex items-center justify-center">
              <span className="text-blue-600 font-bold text-[0.8em]">P</span>
              <span className="text-slate-800 font-bold text-[0.8em]">media</span>
            </div>
        </div>
     )
  }

  return (
    <div className={`${size} rounded-full ${color} flex items-center justify-center text-white font-medium text-sm shadow-sm shrink-0`}>
      {initials}
    </div>
  );
};

// --- History Item Component ---
interface HistoryItemProps {
  log: CallLog;
  contacts: Contact[];
  onClick?: () => void;
}

export const HistoryItem: React.FC<HistoryItemProps> = ({ log, contacts, onClick }) => {
  const contact = contacts.find(c => c.name === log.name) || contacts.find(c => c.id === log.contactId);
  const avatarColor = contact ? contact.avatarColor : 'bg-neutral-600';
  
  const isMissed = log.status === 'missed';
  
  return (
    <div className="flex items-center justify-between py-4 px-0 cursor-pointer group" onClick={onClick}>
      <div className="flex items-center space-x-4 overflow-hidden flex-1">
        <div className="flex-shrink-0">
           <Avatar name={log.name} color={avatarColor} />
        </div>
        
        <div className="flex flex-col min-w-0">
          <div className={`text-base font-normal truncate flex items-center ${isMissed ? 'text-red-400' : 'text-[#E2E2E2]'}`}>
            {log.name}
            {log.callCount && <span className="ml-1 text-sm text-neutral-500">({log.callCount})</span>}
            {/* Example icons based on screenshots */}
            {log.name.includes("Saumil") && <Skull size={14} className="ml-2 text-neutral-500" />}
            {log.name.includes("Samarjit") && <span className="ml-2 text-xs">🤡</span>}
            {log.name.includes("Vasant") && <span className="ml-2 text-xs">🗿</span>}
            {log.sim === 'HD' && <span className="ml-2 border border-neutral-600 rounded-[2px] px-[2px] text-[9px] text-neutral-500 font-bold">HD</span>}
          </div>
          
          <div className="flex items-center space-x-1.5 text-sm text-neutral-500">
            {isMissed ? (
               <ArrowDownLeft size={14} className="text-red-400" />
            ) : log.status === 'incoming' ? (
               <ArrowDownLeft size={14} className="text-green-400" />
            ) : (
               <ArrowUpRight size={14} className="text-blue-400" />
            )}
            <span>{log.number}</span>
            <span>•</span>
            <span>{log.time}</span>
          </div>
        </div>
      </div>

      <button className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 text-neutral-400" onClick={(e) => { e.stopPropagation(); /* Call action */ }}>
        <Phone size={20} />
      </button>
    </div>
  );
};

// --- Suggested/Contact Item Component for Keypad View ---
interface ContactItemProps {
  contact: Contact;
  onClick?: () => void;
}

export const ContactItem: React.FC<ContactItemProps> = ({ contact, onClick }) => {
  return (
    <div className="flex items-center justify-between py-3.5 cursor-pointer" onClick={onClick}>
       <div className="flex items-center space-x-4">
          <Avatar name={contact.name} color={contact.avatarColor} />
          <div className="flex flex-col">
            <span className="text-base text-[#E2E2E2] flex items-center">
                {contact.name}
                 {contact.name.includes("Saumil") && <Skull size={14} className="ml-2 text-neutral-500" />}
            </span>
            <span className="text-sm text-neutral-500">{`Mobile ${contact.number}`}</span>
          </div>
       </div>
       <button className="text-neutral-400 p-2 hover:bg-white/10 rounded-full transition-colors" onClick={(e) => { e.stopPropagation(); }}>
         <Phone size={20} />
       </button>
    </div>
  )
}
