
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  title: string;
  onBack?: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, title, onBack }) => {
  return (
    <div className="min-h-screen flex flex-col max-w-2xl mx-auto bg-white shadow-xl">
      <header className="bg-amber-700 text-white p-4 sticky top-0 z-10 flex items-center shadow-md">
        {onBack && (
          <button 
            onClick={onBack}
            className="mr-4 p-2 hover:bg-amber-800 rounded-full transition-colors"
            aria-label="Volver"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}
        <h1 className="text-xl font-bold font-serif flex-1 text-center">{title}</h1>
      </header>
      <main className="flex-1 p-6 overflow-y-auto">
        {children}
      </main>
      <footer className="bg-stone-100 p-4 border-t border-stone-200 text-center text-sm text-stone-500">
        &copy; {new Date().getFullYear()} - 40 Visitas al Santísimo Sacramento
      </footer>
    </div>
  );
};

export default Layout;
