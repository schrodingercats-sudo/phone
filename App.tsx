import React, { useState } from 'react';
import { ViewState, Contact } from './types';
import BottomNav from './components/BottomNav';
import HomeView from './views/HomeView';
import KeypadView from './views/KeypadView';
import ContactDetailView from './views/ContactDetailView';
import Sidebar from './components/Sidebar';
import { THEME } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

  // When a contact is selected, we basically overlay the detail view
  // or simple replace content if it's considered a sub-page.
  
  return (
    <div className={`relative w-full h-screen overflow-hidden ${THEME.bg} text-white selection:bg-green-500 selection:text-black`}>
      
      {/* Sidebar Component (Drawer) */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main View Container */}
      <main className="h-full w-full"> 
        {selectedContact ? (
          <ContactDetailView 
            contact={selectedContact} 
            onBack={() => setSelectedContact(null)} 
          />
        ) : (
          <div className="h-full w-full pb-[64px]">
             {currentView === 'home' ? (
               <HomeView 
                 onOpenMenu={() => setSidebarOpen(true)} 
                 onContactSelect={setSelectedContact}
               />
             ) : (
               <KeypadView 
                 onContactSelect={setSelectedContact} 
               />
             )}
          </div>
        )}
      </main>

      {/* Bottom Navigation - Hide when in detail view */}
      {!selectedContact && (
         <BottomNav currentView={currentView} onNavigate={setCurrentView} />
      )}
      
    </div>
  );
};

export default App;
