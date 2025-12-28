import React from 'react';
import { 
  ArrowLeft, Star, Pencil, MoreVertical, 
  Phone, MessageSquareText, Video, Mail, MapPin, 
  X, MessageSquare, ChevronDown, Music2, 
  Files, ShieldCheck, Share2, LayoutGrid, 
  MoveRight, Voicemail, Ban, Trash2 
} from 'lucide-react';
import { Contact, CallLog } from '../types';
import { THEME, HISTORY_TODAY, HISTORY_YESTERDAY } from '../constants';
import { Avatar } from '../components/CallList';

interface ContactDetailViewProps {
  contact: Contact;
  onBack: () => void;
}

const ContactDetailView: React.FC<ContactDetailViewProps> = ({ contact, onBack }) => {
  // Mock history for this specific contact
  const history = [...HISTORY_TODAY, ...HISTORY_YESTERDAY].filter(h => h.name === contact.name || h.contactId === contact.id);

  return (
    <div className={`flex flex-col h-full ${THEME.bg} overflow-y-auto no-scrollbar pb-6`}>
      
      {/* Header */}
      <div className="sticky top-0 z-20 flex items-center justify-between px-4 py-3 bg-[#0e0e0e]/90 backdrop-blur-md">
        <button onClick={onBack} className="p-2 -ml-2 text-neutral-300 hover:text-white rounded-full hover:bg-white/10">
          <ArrowLeft size={24} />
        </button>
        <div className="flex items-center space-x-2">
          <button className="p-2 text-neutral-300 hover:text-white rounded-full hover:bg-white/10">
            <Star size={24} fill={contact.isFavorite ? "currentColor" : "none"} />
          </button>
          <button className="p-2 text-neutral-300 hover:text-white rounded-full hover:bg-white/10">
            <Pencil size={24} />
          </button>
          <button className="p-2 text-neutral-300 hover:text-white rounded-full hover:bg-white/10">
            <MoreVertical size={24} />
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="flex flex-col items-center pt-2 pb-6 px-0 w-full">
        <div className="mb-4">
          <Avatar name={contact.name} color={contact.avatarColor} size="w-32 h-32 text-4xl" />
        </div>
        <h1 className="text-3xl text-[#E2E2E2] font-normal mb-6 text-center">{contact.name}</h1>

        {/* Action Row */}
        <div className="w-full overflow-x-auto no-scrollbar scroll-smooth">
          <div className="flex items-center gap-6 px-6 min-w-max mx-auto sm:mx-0">
            <ActionButton icon={<Phone size={24} fill="currentColor" />} label="Call" />
            <ActionButton icon={<MessageSquareText size={24} />} label="Message" />
            <ActionButton icon={<Video size={24} />} label="Video" />
            <ActionButton icon={<Mail size={24} />} label="Email" />
            <ActionButton icon={<MapPin size={24} />} label="Location" />
          </div>
        </div>
      </div>

      {/* Content Cards */}
      <div className="px-4 space-y-3">
        
        {/* Banner */}
        <div className="bg-[#1E1F23] rounded-2xl p-4 flex items-start justify-between relative overflow-hidden">
           <div className="flex items-start gap-4 z-10">
              <div className="w-10 h-12 bg-gradient-to-br from-orange-300 to-pink-500 rounded-lg flex-shrink-0" />
              <div>
                 <h3 className="text-[#E2E2E2] text-sm font-medium mb-0.5">Try adding a calling card</h3>
                 <p className="text-[#9AA0A6] text-xs">Customise how {contact.name} appears during calls</p>
              </div>
           </div>
           <button className="text-neutral-400 hover:text-white"><X size={20} /></button>
        </div>

        {/* Phone Info */}
        <div className="bg-[#1E1F23] rounded-2xl p-4">
            <div className="flex items-center justify-between">
                <div>
                   <div className="text-lg text-[#E2E2E2] mb-0.5">{contact.number}</div>
                   <div className="text-sm text-[#9AA0A6]">{contact.type.charAt(0).toUpperCase() + contact.type.slice(1)} • Default</div>
                </div>
                <div className="flex items-center space-x-4">
                   <button className="p-2 text-neutral-300 hover:bg-white/10 rounded-full">
                      <Video size={24} />
                   </button>
                   <button className="p-2 text-neutral-300 hover:bg-white/10 rounded-full">
                      <MessageSquareText size={24} />
                   </button>
                </div>
            </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-[#1E1F23] rounded-2xl overflow-hidden">
           <div className="px-4 py-3 border-b border-white/5">
              <h3 className="text-sm text-[#E2E2E2]">Recent activity</h3>
           </div>
           {history.length > 0 ? (
             <div>
               {history.map((h, i) => (
                 <div key={i} className="px-4 py-3 flex items-start gap-3 hover:bg-white/5 transition-colors">
                    <div className="mt-1 text-neutral-400">
                       <Phone size={18} className={h.status === 'missed' ? 'text-red-400' : 'text-neutral-400'} />
                    </div>
                    <div className="flex-1">
                       <div className={`text-sm font-medium ${h.status === 'missed' ? 'text-red-400' : 'text-[#E2E2E2]'}`}>
                          {h.status === 'missed' ? 'Missed call' : `Call time 1m 5s`}
                       </div>
                       <div className="text-xs text-[#9AA0A6] flex items-center mt-0.5">
                          <span className="mr-2">↗ Mobile</span>
                          <span>{h.time}</span>
                       </div>
                    </div>
                 </div>
               ))}
               <div className="px-4 py-3 flex items-start gap-3 hover:bg-white/5 transition-colors">
                    <div className="mt-1 text-neutral-400">
                       <MessageSquare size={18} />
                    </div>
                    <div className="flex-1">
                       <div className="text-sm text-[#E2E2E2] line-clamp-2">
                          Dear Customer, {contact.number} is now available to take ca...
                       </div>
                       <div className="text-xs text-[#9AA0A6] mt-0.5">
                          Mobile • 14 Dec
                       </div>
                    </div>
                 </div>
             </div>
           ) : (
             <div className="px-4 py-6 text-center text-[#9AA0A6] text-sm">No recent activity</div>
           )}
        </div>

        {/* Connected Apps */}
        <div className="bg-[#1E1F23] rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
               <div className="w-8 h-8 bg-[#25D366] rounded-full flex items-center justify-center text-white">
                  <Phone size={16} fill="white" className="rotate-12" /> {/* Mocking Whatsapp Icon roughly */}
               </div>
               <span className="text-[#E2E2E2]">WhatsApp</span>
            </div>
            <ChevronDown size={20} className="text-[#9AA0A6]" />
        </div>

        {/* Contact Settings Section */}
        <div className="pt-2 pb-1">
           <h3 className="text-sm text-[#E2E2E2] px-2 mb-2">Contact settings</h3>
           <div className="bg-[#1E1F23] rounded-2xl overflow-hidden">
               <SettingsItem icon={<Music2 size={20} />} label="Contact ringtone" subLabel="Default (Video-102 (1))" />
               <SettingsItem icon={<Files size={20} />} label="Reminders" />
               <SettingsItem icon={<ShieldCheck size={20} />} label="Verify keys" subLabel="Verify end-to-end encryption with this contact" />
           </div>
        </div>

        {/* Actions Section */}
        <div className="bg-[#1E1F23] rounded-2xl overflow-hidden">
            <SettingsItem icon={<Share2 size={20} />} label="Share contact" />
            <SettingsItem icon={<LayoutGrid size={20} />} label="Add to home screen" />
            <SettingsItem icon={<MoveRight size={20} />} label="Move to another account" />
            
            <div className="flex items-center justify-between px-4 py-4 hover:bg-white/5 transition-colors cursor-pointer">
               <div className="flex items-center gap-4">
                  <div className="text-neutral-400"><Voicemail size={20} /></div>
                  <span className="text-base text-[#E2E2E2]">Send to voicemail</span>
               </div>
               {/* Switch Toggle */}
               <div className="w-10 h-6 rounded-full border border-neutral-600 bg-transparent relative">
                  <div className="w-4 h-4 rounded-full bg-neutral-400 absolute top-1 left-1" />
               </div>
            </div>

            <SettingsItem icon={<Ban size={20} />} label="Block numbers" isDestructive={true} color="text-red-300" />
            <SettingsItem icon={<Trash2 size={20} />} label="Delete" isDestructive={true} />
        </div>
        
        {/* Footer */}
        <div className="py-8 flex flex-col items-center justify-center space-y-6">
            <div className="flex items-center gap-2 text-[#9AA0A6] text-sm">
               <span>Contact info from</span>
               <div className="w-5 h-5 rounded-full bg-neutral-700 flex items-center justify-center overflow-hidden">
                   {/* Mock Google Profile Pic */}
                   <span className="text-[10px]">P</span>
               </div>
               <span>pratham.solanki30@gmail.com</span>
            </div>

            <div className="flex items-center gap-4 text-xs text-[#9AA0A6]">
               <span>Help & feedback</span>
               <span>•</span>
               <span>Report profile content</span>
            </div>
        </div>

      </div>
    </div>
  );
};

const ActionButton: React.FC<{ icon: React.ReactNode; label: string }> = ({ icon, label }) => (
  <div className="flex flex-col items-center space-y-1 min-w-[72px] flex-shrink-0">
     <button className="w-14 h-14 rounded-full bg-[#3F3847] flex items-center justify-center text-[#D0BCFF] shadow-sm active:scale-95 transition-transform">
        {icon}
     </button>
     <span className="text-xs text-[#E2E2E2] font-medium">{label}</span>
  </div>
);

const SettingsItem: React.FC<{ icon: React.ReactNode; label: string; subLabel?: string; isDestructive?: boolean; color?: string }> = ({ icon, label, subLabel, isDestructive, color }) => (
  <div className="flex items-center px-4 py-4 hover:bg-white/5 transition-colors cursor-pointer">
     <div className={`mr-4 ${color ? color : (isDestructive ? 'text-red-300' : 'text-neutral-400')}`}>
        {icon}
     </div>
     <div className="flex flex-col">
        <span className={`text-base ${isDestructive ? 'text-red-300' : 'text-[#E2E2E2]'}`}>{label}</span>
        {subLabel && <span className="text-xs text-[#9AA0A6] mt-0.5">{subLabel}</span>}
     </div>
  </div>
);

export default ContactDetailView;
