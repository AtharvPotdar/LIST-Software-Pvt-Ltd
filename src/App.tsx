import React, { useState, useEffect } from 'react';
import { SharedNavbar, SharedFooter } from './components/Layout';
import { HomePage, CustodianPage, LitePage, ModulesPage, MbsPage, LvfPage } from './components/Pages';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState('home');
  const [formStatus, setFormStatus] = useState('idle');

  // Scroll to top when view changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  const handleNavigate = (view: string) => {
    setCurrentView(view);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    setTimeout(() => {
      setFormStatus('success');
      setTimeout(() => setFormStatus('idle'), 5000);
    }, 1500);
  };

  const renderView = () => {
    const props = { onNavigate: handleNavigate, formStatus, handleFormSubmit };
    switch (currentView) {
      case 'home': return <HomePage {...props} />;
      case 'custodian': return <CustodianPage {...props} />;
      case 'lite': return <LitePage {...props} />;
      case 'modules': return <ModulesPage {...props} />;
      case 'mbs': return <MbsPage {...props} />;
      case 'lvf': return <LvfPage {...props} />;
      default: return <HomePage {...props} />;
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-100 selection:text-blue-900">
      <SharedNavbar currentView={currentView} onNavigate={handleNavigate} />
      <main>
        {renderView()}
      </main>
      <SharedFooter onNavigate={handleNavigate} />
    </div>
  );
};

export default App;
