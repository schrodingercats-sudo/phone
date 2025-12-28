import React, { useState } from 'react';
import { Phone } from 'lucide-react'; 
import { THEME, KEYPAD_NUMBERS, CONTACTS } from '../constants';
import { ContactItem } from '../components/CallList';
import { Contact } from '../types';

interface KeypadViewProps {
    onContactSelect: (contact: Contact) => void;
}

// Icon above the keypad (looks like backspace with X or hide keyboard)
const KeypadActionIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M22 3H7C6.31 3 5.77 3.35 5.41 3.88L0 12L5.41 20.11C5.77 20.64 6.31 21 7 21H22C23.1 21 24 20.1 24 19V5C24 3.9 23.1 3 22 3ZM22 19H7L2.28 12L7 5H22V19ZM15.5 12L19 16.37L17.63 17.75L14.13 13.37L10.63 17.75L9.25 16.37L12.75 12L9.25 7.63L10.63 6.25L14.13 10.63L17.63 6.25L19 7.63L15.5 12Z" fill="#5F6368"/>
    <path d="M15.5 12L19 16.37L17.63 17.75L14.13 13.37L10.63 17.75L9.25 16.37L12.75 12L9.25 7.63L10.63 6.25L14.13 10.63L17.63 6.25L19 7.63L15.5 12Z" fill="#1E1F23"/> 
    <path d="M14.13 10.63L15.5 12L19 7.63L17.63 6.25L14.13 10.63ZM14.13 13.37L10.63 17.75L9.25 16.37L12.75 12L14.13 13.37Z" fill="#9AA0A6"/> 
    <path d="M10.63 6.25L9.25 7.63L12.75 12L14.13 10.63L10.63 6.25Z" fill="#9AA0A6"/>
  </svg>
);

const KeypadView: React.FC<KeypadViewProps> = ({ onContactSelect }) => {
  const [dialNumber, setDialNumber] = useState('');

  const handleKeyPress = (digit: string) => {
    if (dialNumber.length < 15) {
      setDialNumber(prev => prev + digit);
    }
  };

  const handleBackspace = () => {
    setDialNumber(prev => prev.slice(0, -1));
  };
  
  const handleCall = () => {
    if (dialNumber) {
        console.log(`Calling ${dialNumber}...`);
    }
  }

  // Filter suggested contacts
  const suggested = dialNumber 
    ? CONTACTS.filter(c => c.number.includes(dialNumber) || c.name.toLowerCase().includes(dialNumber.toLowerCase()))
    : CONTACTS;

  return (
    <div className="flex flex-col h-full bg-[#0e0e0e] relative">
      
      {/* Suggested Contacts Section - Flex 1 to take available space */}
      <div className="flex-1 overflow-y-auto pt-2 px-3 pb-2 no-scrollbar min-h-0">
         <div className="mb-2 px-2">
             <span className="text-xs font-medium text-[#9AA0A6] tracking-wide">Suggested</span>
         </div>
         <div className="bg-[#1E1F23] rounded-[24px] overflow-hidden shadow-sm">
             {suggested.slice(0, 5).map((contact, idx) => (
                 <React.Fragment key={contact.id}>
                     <div className="px-4 hover:bg-white/5 transition-colors">
                        <ContactItem contact={contact} onClick={() => onContactSelect(contact)} />
                     </div>
                     {/* Separator with indentation */}
                     {idx < Math.min(suggested.length, 5) - 1 && (
                        <div className="h-[1px] bg-[#2C2C2C] ml-[60px]" />
                     )}
                 </React.Fragment>
             ))}
         </div>
      </div>

      {/* Control Bar (Display + Backspace/Hide Icon) */}
      <div className="flex items-end justify-between px-6 pb-2 shrink-0 h-[50px]">
          {/* Spacer to center the number */}
          <div className="w-8"></div>
          
          {/* Number Display */}
          <div className="flex items-center justify-center">
              <span className="text-4xl text-[#E2E2E2] font-normal tracking-wide h-10 flex items-center">
                  {dialNumber}
                  {dialNumber && <span className="w-[2px] h-8 bg-[#6DD58C] ml-1 animate-pulse" />}
              </span>
          </div>

          {/* Action Icon (Backspace / Hide) */}
          <button 
            onClick={handleBackspace}
            className="w-8 h-8 flex items-center justify-center rounded-full active:bg-white/10 transition-colors"
          >
             <KeypadActionIcon />
          </button>
      </div>

      {/* Keypad Grid - Compact Height */}
      <div className="px-4 pb-4 shrink-0">
          <div className="grid grid-cols-3 gap-x-3 gap-y-2">
              {KEYPAD_NUMBERS.map((btn) => (
                  <button
                    key={btn.digit}
                    onClick={() => handleKeyPress(btn.digit)}
                    className="flex flex-col items-center justify-center w-full h-[48px] rounded-[24px] bg-[#1E1F23] hover:bg-[#28292E] active:bg-[#151618] transition-colors duration-200"
                  >
                      <span className="text-2xl text-[#E2E2E2] font-normal leading-none mb-0.5">{btn.digit}</span>
                      <span className="text-[10px] text-[#9AA0A6] font-bold tracking-widest uppercase h-2.5">
                          {btn.letters}
                      </span>
                  </button>
              ))}
          </div>

          {/* Call Button */}
          <div className="mt-2 flex justify-center">
              <button 
                onClick={handleCall}
                className="w-[80px] h-[48px] bg-[#6DD58C] rounded-[24px] flex items-center justify-center text-[#0e0e0e] shadow-lg active:scale-95 transition-transform duration-150"
              >
                  <Phone size={24} fill="currentColor" />
              </button>
          </div>
      </div>
    </div>
  );
};

export default KeypadView;
