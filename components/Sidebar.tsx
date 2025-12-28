import React, { useEffect, useState } from 'react';
import { 
  Bot, 
  ListTodo, 
  MessageSquare, 
  FileText, 
  Zap, 
  Mic, 
  ShieldCheck, 
  History, 
  Lock, 
  Cpu, 
  ChevronDown, 
  ChevronUp,
  ArrowLeft,
  Check,
  Play,
  Trash2,
  AlertCircle
} from 'lucide-react';
import { THEME } from '../constants';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

type SidebarView = 'main' | 'rules' | 'style' | 'summaries' | 'urgent' | 'voice' | 'permissions' | 'ai_history' | 'privacy';

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  // Navigation State
  const [currentView, setCurrentView] = useState<SidebarView>('main');
  const [advancedOpen, setAdvancedOpen] = useState(false);

  // Feature States
  const [aiEnabled, setAiEnabled] = useState(true);
  
  const [answeringRule, setAnsweringRule] = useState('Always');
  const [speakingStyle, setSpeakingStyle] = useState('Polite and friendly');
  
  const [urgentSettings, setUrgentSettings] = useState({
    knownContacts: true,
    repeatedCalls: false,
    keywords: true
  });
  
  const [voiceSettings, setVoiceSettings] = useState({
    voice: 'Voice 1',
    speed: 50
  });
  
  const [permissions, setPermissions] = useState({
    sayBusy: true,
    sayCallBack: true,
    takeMessage: true,
    declineUnknown: true
  });

  // Prevent body scroll when menu is open & Reset view on close
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      // Small delay to reset view after transition finishes
      setTimeout(() => setCurrentView('main'), 300);
    }
  }, [isOpen]);

  // --- Sub-View Renderers ---

  const renderHeader = (title: string) => (
    <div className="flex items-center space-x-2 mb-4 pt-2">
      <button 
        onClick={() => setCurrentView('main')} 
        className="p-2 -ml-2 rounded-full hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
      >
        <ArrowLeft size={24} />
      </button>
      <h2 className="text-xl font-normal text-white">{title}</h2>
    </div>
  );

  const renderRules = () => (
    <div className="animate-in fade-in slide-in-from-right-4 duration-200">
      {renderHeader('When AI answers')}
      <div className="space-y-1">
        {['Always', 'When I’m busy', 'After I reject a call', 'After 4 rings', 'Scheduled hours'].map((option) => (
          <RadioItem 
            key={option} 
            label={option} 
            selected={answeringRule === option} 
            onClick={() => setAnsweringRule(option)} 
          />
        ))}
      </div>
    </div>
  );

  const renderStyle = () => (
    <div className="animate-in fade-in slide-in-from-right-4 duration-200">
      {renderHeader('AI speaking style')}
      <div className="space-y-1">
        {['Short and direct', 'Polite and friendly', 'Minimal responses'].map((option) => (
          <RadioItem 
            key={option} 
            label={option} 
            selected={speakingStyle === option} 
            onClick={() => setSpeakingStyle(option)} 
          />
        ))}
      </div>
    </div>
  );

  const renderSummaries = () => (
    <div className="animate-in fade-in slide-in-from-right-4 duration-200">
      {renderHeader('Call summaries')}
      <div className="space-y-4">
        {[
          { id: 1, number: 'Mom', time: '10:30 AM', summary: 'Asked about dinner plans for tonight.', urgent: false },
          { id: 2, number: '+1 (555) 0123', time: 'Yesterday', summary: 'Delivery driver looking for gate code.', urgent: true },
          { id: 3, number: 'Spam Risk', time: 'Yesterday', summary: 'Auto-warranty offer. Rejected.', urgent: false },
        ].map((item) => (
          <div key={item.id} className="bg-[#2C2C2C] p-4 rounded-2xl relative">
            <div className="flex justify-between items-start mb-1">
              <span className="font-medium text-[#E2E2E2]">{item.number}</span>
              <span className="text-xs text-[#9AA0A6]">{item.time}</span>
            </div>
            <p className="text-sm text-[#C4C7C5] leading-relaxed">{item.summary}</p>
            {item.urgent && (
              <div className="absolute top-4 right-20 flex items-center space-x-1 bg-red-900/30 text-red-300 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide">
                <AlertCircle size={10} />
                <span>Urgent</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  const renderUrgent = () => (
    <div className="animate-in fade-in slide-in-from-right-4 duration-200">
      {renderHeader('Urgent call handling')}
      <div className="space-y-1">
        <ToggleItem 
          label="Allow known contacts only" 
          active={urgentSettings.knownContacts} 
          onToggle={() => setUrgentSettings(s => ({...s, knownContacts: !s.knownContacts}))} 
        />
        <ToggleItem 
          label="Allow repeated calls" 
          description="If same number calls twice in 3 mins"
          active={urgentSettings.repeatedCalls} 
          onToggle={() => setUrgentSettings(s => ({...s, repeatedCalls: !s.repeatedCalls}))} 
        />
        <ToggleItem 
          label="Allow urgent keywords" 
          description="E.g., 'Emergency', 'Hospital'"
          active={urgentSettings.keywords} 
          onToggle={() => setUrgentSettings(s => ({...s, keywords: !s.keywords}))} 
        />
      </div>
    </div>
  );

  const renderVoice = () => (
    <div className="animate-in fade-in slide-in-from-right-4 duration-200">
      {renderHeader('Voice')}
      <div className="space-y-6 px-2">
        
        {/* Voice Selection */}
        <div className="space-y-3">
          <label className="text-sm text-[#9AA0A6] font-medium uppercase tracking-wider">Voice Selection</label>
          <div className="space-y-2">
            {['Voice 1 (Female)', 'Voice 2 (Male)'].map(v => (
               <button 
                key={v}
                onClick={() => setVoiceSettings(s => ({...s, voice: v}))}
                className={`w-full flex items-center justify-between p-3 rounded-xl transition-all ${
                  voiceSettings.voice === v ? 'bg-[#3F3847] text-[#D0BCFF]' : 'bg-[#2C2C2C] text-[#E2E2E2]'
                }`}
               >
                 <span>{v}</span>
                 {voiceSettings.voice === v && <Check size={18} />}
               </button>
            ))}
          </div>
        </div>

        {/* Speed */}
        <div className="space-y-3">
           <label className="text-sm text-[#9AA0A6] font-medium uppercase tracking-wider">Speaking Speed</label>
           <input 
             type="range" 
             min="0" 
             max="100" 
             value={voiceSettings.speed} 
             onChange={(e) => setVoiceSettings(s => ({...s, speed: parseInt(e.target.value)}))}
             className="w-full h-2 bg-[#2C2C2C] rounded-lg appearance-none cursor-pointer accent-[#D0BCFF]"
           />
           <div className="flex justify-between text-xs text-[#9AA0A6]">
             <span>Slow</span>
             <span>Normal</span>
             <span>Fast</span>
           </div>
        </div>

        {/* Test Button */}
        <button className="w-full py-3 bg-[#2C2C2C] rounded-full text-[#D0BCFF] font-medium flex items-center justify-center space-x-2 active:scale-95 transition-transform">
           <Play size={18} fill="currentColor" />
           <span>Test Voice</span>
        </button>

      </div>
    </div>
  );

  const renderPermissions = () => (
    <div className="animate-in fade-in slide-in-from-right-4 duration-200">
      {renderHeader('What AI can say')}
      <div className="space-y-1">
        <ToggleItem 
          label="Say I’m busy" 
          active={permissions.sayBusy} 
          onToggle={() => setPermissions(s => ({...s, sayBusy: !s.sayBusy}))} 
        />
        <ToggleItem 
          label="Say I’ll call back" 
          active={permissions.sayCallBack} 
          onToggle={() => setPermissions(s => ({...s, sayCallBack: !s.sayCallBack}))} 
        />
        <ToggleItem 
          label="Take a message" 
          active={permissions.takeMessage} 
          onToggle={() => setPermissions(s => ({...s, takeMessage: !s.takeMessage}))} 
        />
        <ToggleItem 
          label="Decline unknown callers" 
          description="Politely decline if no reason given"
          active={permissions.declineUnknown} 
          onToggle={() => setPermissions(s => ({...s, declineUnknown: !s.declineUnknown}))} 
        />
      </div>
    </div>
  );

  const renderAiHistory = () => (
    <div className="animate-in fade-in slide-in-from-right-4 duration-200">
      {renderHeader('AI-handled calls')}
      <div className="space-y-1">
         {[
           { name: 'Mom', status: 'Answered by AI', time: '10:30 AM', icon: <Check size={16} className="text-green-400" /> },
           { name: 'Unknown', status: 'Screened (Spam)', time: 'Yesterday', icon: <ShieldCheck size={16} className="text-yellow-400" /> },
           { name: 'Parth', status: 'Forwarded to you', time: 'Yesterday', icon: <Zap size={16} className="text-blue-400" /> },
         ].map((log, idx) => (
           <div key={idx} className="flex items-center justify-between p-3 border-b border-white/5 last:border-0">
              <div className="flex flex-col">
                 <span className="text-[#E2E2E2] font-medium">{log.name}</span>
                 <div className="flex items-center space-x-1.5 mt-0.5">
                    {log.icon}
                    <span className="text-xs text-[#9AA0A6]">{log.status}</span>
                 </div>
              </div>
              <span className="text-xs text-[#9AA0A6]">{log.time}</span>
           </div>
         ))}
      </div>
    </div>
  );

  const renderPrivacy = () => (
    <div className="animate-in fade-in slide-in-from-right-4 duration-200">
      {renderHeader('Privacy')}
      <div className="space-y-6 pt-2">
         <div className="bg-[#2C2C2C] p-4 rounded-2xl space-y-2">
            <h3 className="text-white font-medium flex items-center gap-2">
              <Lock size={18} className="text-[#D0BCFF]" />
              Data Storage
            </h3>
            <p className="text-sm text-[#9AA0A6]">
              All call summaries and recordings are processed locally on your device. Nothing is sent to the cloud without your explicit permission.
            </p>
         </div>

         <div className="space-y-2">
            <button className="w-full flex items-center justify-between p-4 bg-[#1E1F23] rounded-xl text-red-400 hover:bg-white/5 transition-colors">
               <span>Clear call summaries</span>
               <Trash2 size={18} />
            </button>
            <button className="w-full flex items-center justify-between p-4 bg-[#1E1F23] rounded-xl text-red-400 hover:bg-white/5 transition-colors">
               <span>Clear recordings</span>
               <Trash2 size={18} />
            </button>
         </div>
      </div>
    </div>
  );

  // --- Main View Renderer ---

  const renderMain = () => (
    <div className="animate-in fade-in slide-in-from-left-4 duration-200">
          {/* 1. AI Call Assistant Toggle */}
          <div className="mx-2 mb-4 p-4 rounded-3xl bg-[#2C2C2C] flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#3F3847] flex items-center justify-center text-[#D0BCFF]">
                 <Bot size={20} />
              </div>
              <div>
                <div className="text-base font-medium text-white">AI Call Assistant</div>
                <div className="text-xs text-[#9AA0A6]">{aiEnabled ? 'On' : 'Off'}</div>
              </div>
            </div>
            
            <button 
              onClick={() => setAiEnabled(!aiEnabled)}
              className={`w-[52px] h-8 rounded-full p-1 transition-colors duration-200 relative ${
                aiEnabled ? 'bg-[#D0BCFF]' : 'bg-[#49454F] border border-[#938F99]'
              }`}
            >
              <div 
                className={`w-6 h-6 rounded-full shadow-md transition-transform duration-200 flex items-center justify-center ${
                  aiEnabled 
                    ? 'translate-x-[20px] bg-[#381E72]' 
                    : 'translate-x-0 bg-[#E6E1E5]' 
                }`}
              >
                  {aiEnabled && <Bot size={12} className="text-[#D0BCFF]" />}
              </div>
            </button>
          </div>

          <div className="h-[1px] bg-white/5 mx-4 mb-2" />

          {/* 2-7. Main Configuration */}
          <div className="space-y-1 mb-2">
            <MenuItem 
              icon={<ListTodo size={22} />} 
              label="When AI answers" 
              subLabel={answeringRule} 
              onClick={() => setCurrentView('rules')}
            />
            <MenuItem 
              icon={<MessageSquare size={22} />} 
              label="AI speaking style" 
              subLabel={speakingStyle} 
              onClick={() => setCurrentView('style')}
            />
            <MenuItem 
              icon={<FileText size={22} />} 
              label="Call summaries" 
              onClick={() => setCurrentView('summaries')}
            />
            <MenuItem 
              icon={<Zap size={22} />} 
              label="Urgent call handling" 
              onClick={() => setCurrentView('urgent')}
            />
            <MenuItem 
              icon={<Mic size={22} />} 
              label="Voice" 
              onClick={() => setCurrentView('voice')}
            />
            <MenuItem 
              icon={<ShieldCheck size={22} />} 
              label="What AI can say" 
              onClick={() => setCurrentView('permissions')}
            />
          </div>

          <div className="h-[1px] bg-white/5 mx-4 my-2" />

          {/* 8-9. History & Privacy */}
          <div className="space-y-1 mb-2">
            <MenuItem 
              icon={<History size={22} />} 
              label="AI-handled calls" 
              onClick={() => setCurrentView('ai_history')}
            />
            <MenuItem 
              icon={<Lock size={22} />} 
              label="Privacy" 
              onClick={() => setCurrentView('privacy')}
            />
          </div>
          
          <div className="h-[1px] bg-white/5 mx-4 my-2" />

          {/* 10. Advanced */}
          <div className="mt-1">
             <button
               onClick={() => setAdvancedOpen(!advancedOpen)}
               className="flex items-center justify-between w-full px-4 py-3 rounded-full hover:bg-white/5 transition-colors text-[#E2E2E2] group"
             >
                <div className="flex items-center space-x-4">
                   <div className="text-[#9AA0A6] group-hover:text-white transition-colors">
                      <Cpu size={22} />
                   </div>
                   <span className="text-base font-medium">Advanced</span>
                </div>
                {advancedOpen ? <ChevronUp size={20} className="text-[#9AA0A6]" /> : <ChevronDown size={20} className="text-[#9AA0A6]" />}
             </button>

             <div className={`overflow-hidden transition-all duration-300 ease-in-out ${advancedOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="pl-[54px] pr-4 py-1 space-y-1">
                   <button className="w-full text-left py-2 text-sm text-[#E2E2E2] hover:text-white">Reset AI</button>
                   <button className="w-full text-left py-2 text-sm text-[#E2E2E2] hover:text-white">Diagnostics</button>
                   <div className="py-2 text-xs text-[#9AA0A6]">Version 1.0.0</div>
                </div>
             </div>
          </div>
    </div>
  );

  return (
    <>
      {/* Overlay Backdrop */}
      <div 
        className={`fixed inset-0 z-40 bg-black/60 transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div 
        className={`fixed top-0 left-0 bottom-0 z-50 w-[85%] max-w-[340px] ${THEME.bg} shadow-2xl transform transition-transform duration-300 ease-out flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="pt-12 pb-4 px-6 shrink-0">
          <h2 className="text-2xl font-normal text-white tracking-wide">Phone</h2>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar px-2 pb-6">
           {currentView === 'main' && renderMain()}
           {currentView === 'rules' && renderRules()}
           {currentView === 'style' && renderStyle()}
           {currentView === 'summaries' && renderSummaries()}
           {currentView === 'urgent' && renderUrgent()}
           {currentView === 'voice' && renderVoice()}
           {currentView === 'permissions' && renderPermissions()}
           {currentView === 'ai_history' && renderAiHistory()}
           {currentView === 'privacy' && renderPrivacy()}
        </div>
      </div>
    </>
  );
};

// --- Helper Components ---

interface MenuItemProps {
  icon: React.ReactNode;
  label: string;
  subLabel?: string;
  onClick: () => void;
}

const MenuItem: React.FC<MenuItemProps> = ({ icon, label, subLabel, onClick }) => (
  <button 
    onClick={onClick}
    className="flex items-center justify-between w-full px-4 py-3 rounded-full hover:bg-white/5 transition-colors text-[#E2E2E2] group text-left"
  >
    <div className="flex items-center space-x-4 overflow-hidden">
      <div className="text-[#9AA0A6] group-hover:text-white transition-colors shrink-0">
        {icon}
      </div>
      <div className="flex flex-col truncate">
        <span className="text-base font-medium truncate">{label}</span>
        {subLabel && <span className="text-xs text-[#9AA0A6] truncate">{subLabel}</span>}
      </div>
    </div>
  </button>
);

const RadioItem: React.FC<{ label: string; selected: boolean; onClick: () => void }> = ({ label, selected, onClick }) => (
  <button 
    onClick={onClick}
    className="w-full flex items-center justify-between px-4 py-3.5 rounded-full hover:bg-white/5 transition-colors"
  >
    <span className={`text-base ${selected ? 'text-[#D0BCFF]' : 'text-[#E2E2E2]'}`}>{label}</span>
    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selected ? 'border-[#D0BCFF]' : 'border-[#9AA0A6]'}`}>
       {selected && <div className="w-2.5 h-2.5 rounded-full bg-[#D0BCFF]" />}
    </div>
  </button>
);

const ToggleItem: React.FC<{ label: string; description?: string; active: boolean; onToggle: () => void }> = ({ label, description, active, onToggle }) => (
  <button 
    onClick={onToggle}
    className="w-full flex items-center justify-between px-4 py-3.5 rounded-2xl hover:bg-white/5 transition-colors text-left"
  >
    <div className="flex flex-col mr-4">
      <span className="text-base text-[#E2E2E2]">{label}</span>
      {description && <span className="text-xs text-[#9AA0A6]">{description}</span>}
    </div>
    
    <div className={`w-10 h-6 rounded-full p-1 transition-colors duration-200 relative shrink-0 ${
        active ? 'bg-[#D0BCFF]' : 'bg-[#49454F] border border-[#938F99]'
      }`}>
      <div className={`w-4 h-4 rounded-full shadow-md transition-transform duration-200 ${
         active ? 'translate-x-[16px] bg-[#381E72]' : 'translate-x-0 bg-[#E6E1E5]' 
      }`} />
    </div>
  </button>
);

export default Sidebar;