
import React, { useState, useEffect } from 'react';
import { BookOpen } from 'lucide-react';
import Layout from './components/Layout';
import { VISITS, DAILY_INTRO, DAILY_OUTRO, PRAYER_TEXTS } from './constants';
import { AppView, UserProgress, VisitData } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('home');
  const [currentVisit, setCurrentVisit] = useState<VisitData | null>(null);
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('visitas_progreso');
    return saved ? JSON.parse(saved) : { currentVisit: 1, completed: [] };
  });

  useEffect(() => {
    localStorage.setItem('visitas_progreso', JSON.stringify(progress));
  }, [progress]);

  const startVisit = (visit: VisitData) => {
    setCurrentVisit(visit);
    setView('visit');
    window.scrollTo(0, 0);
  };

  const markCompleted = (id: number) => {
    setProgress(prev => {
      const isAlreadyCompleted = prev.completed.includes(id);
      if (isAlreadyCompleted) return prev;
      
      const nextVisit = Math.min(id + 1, 40);
      return {
        currentVisit: nextVisit > prev.currentVisit ? nextVisit : prev.currentVisit,
        completed: [...prev.completed, id]
      };
    });
    setView('home');
  };

  const handleBack = () => {
    setView('home');
    setCurrentVisit(null);
  };

  const renderHome = () => (
    <div className="space-y-6">
      <div className="flex justify-center mb-6">
        <img 
          src="/caratula.jpg" 
          alt="40 Visitas al Santísimo Sacramento" 
          className="w-full max-w-md rounded-2xl shadow-2xl object-cover border-4 border-amber-900/20"
          onError={(e) => {
            // Fallback to a generic monstrance/eucharist image if the user hasn't uploaded theirs yet
            e.currentTarget.src = "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Custodia_de_la_Catedral_de_Toledo.jpg/800px-Custodia_de_la_Catedral_de_Toledo.jpg";
          }}
        />
      </div>

      <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg">
        <h2 className="text-amber-900 font-bold mb-2">Sobre las 40 Visitas</h2>
        <p className="text-stone-700 text-sm italic">
          Para rezarse durante Cuarenta dias en cualquier lugar donde se encuentre Jesús Sacramentado, aún en depósito pero también expuesto.
        </p>
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
        {VISITS.map((visit) => {
          const isCompleted = progress.completed.includes(visit.id);
          const isCurrent = progress.currentVisit === visit.id;
          
          return (
            <button
              key={visit.id}
              onClick={() => startVisit(visit)}
              className={`
                aspect-square rounded-xl flex flex-col items-center justify-center transition-all shadow-sm
                ${isCompleted ? 'bg-amber-700 text-white' : isCurrent ? 'bg-amber-100 border-2 border-amber-700 text-amber-900' : 'bg-white border border-stone-200 text-stone-400 hover:border-amber-300'}
              `}
            >
              <span className="text-xs font-semibold">Día</span>
              <span className="text-xl font-bold">{visit.id}</span>
              {isCompleted && (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mt-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );

  const renderVisit = () => {
    if (!currentVisit) return null;

    return (
      <div className="space-y-8 pb-12">
        {/* Intro Prayers */}
        <section className="space-y-4">
          <div className="text-center">
            <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">Inicio Diario</span>
          </div>
          <div className="bg-stone-50 p-6 rounded-2xl border border-stone-100 space-y-4 font-serif">
            <p className="font-bold text-amber-900 text-center">{DAILY_INTRO.alabanza}</p>
            <p className="italic text-stone-600 text-center">{DAILY_INTRO.respuesta}</p>
            <hr className="border-stone-200" />
            <p className="text-lg leading-relaxed">{DAILY_INTRO.signo}</p>
            <div className="border-l-4 border-amber-200 pl-4 py-1 italic">
              <p className="text-stone-800">{DAILY_INTRO.adoracion}</p>
              <p className="text-amber-700 text-right text-sm mt-1">{DAILY_INTRO.repeticionAdoracion}</p>
            </div>
          </div>
        </section>

        {/* Integrated Core Prayers (Padre Nuestro, Ave María, Gloria) */}
        <section className="space-y-4">
          <div className="text-center">
            <span className="bg-amber-700 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">Oraciones de la Visita</span>
          </div>
          <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200 space-y-6 font-serif shadow-inner">
            <div className="space-y-2">
              <h4 className="text-sm font-bold text-amber-800 uppercase text-center border-b border-amber-200 pb-1">Padre Nuestro</h4>
              <p className="text-lg text-stone-800 text-center leading-relaxed">{PRAYER_TEXTS.padreNuestro}</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-sm font-bold text-amber-800 uppercase text-center border-b border-amber-200 pb-1">Ave María</h4>
              <p className="text-lg text-stone-800 text-center leading-relaxed">{PRAYER_TEXTS.aveMaria}</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-sm font-bold text-amber-800 uppercase text-center border-b border-amber-200 pb-1">Gloria</h4>
              <p className="text-lg text-stone-800 text-center leading-relaxed">{PRAYER_TEXTS.gloria}</p>
            </div>
            <div className="text-center pt-2 border-t border-amber-200">
              <p className="text-stone-700">{DAILY_INTRO.aclamacion}</p>
              <p className="italic text-stone-600 font-bold">{DAILY_INTRO.respuestaAclamacion}</p>
            </div>
          </div>
        </section>

        {/* Visit Meditation */}
        <section className="space-y-4">
          <div className="text-center">
             <span className="bg-amber-800 text-white text-xs font-bold px-4 py-1 rounded-lg uppercase tracking-widest">
              Meditación
             </span>
          </div>
          <div className="bg-white p-8 rounded-2xl border-2 border-amber-700 shadow-lg space-y-4 font-serif">
            <h3 className="text-xl font-bold text-amber-700 text-center tracking-wider">{currentVisit.title}</h3>
            <h4 className="text-2xl font-bold text-amber-900 text-center">{currentVisit.subtitle}</h4>
            <p className="text-xl leading-relaxed text-stone-800 first-letter:text-4xl first-letter:font-bold first-letter:text-amber-800 first-letter:mr-1 first-letter:float-left pt-4">
              {currentVisit.content}
            </p>
            <p className="text-stone-400 italic text-center pt-6 text-sm">(Hágase una breve pausa para la súplica personal)</p>
            
            {currentVisit.bibleVerse && currentVisit.bibleExplanation && (
              <div className="mt-8 pt-6 border-t border-amber-200/50 bg-amber-50/50 p-6 rounded-xl">
                <h5 className="text-amber-900 font-bold mb-2 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-amber-700" />
                  Palabra de Dios
                </h5>
                <p className="text-stone-700 italic mb-3 font-medium">"{currentVisit.bibleVerse}"</p>
                <p className="text-stone-600 text-sm leading-relaxed">{currentVisit.bibleExplanation}</p>
              </div>
            )}
          </div>
        </section>

        {/* Outro Prayers */}
        <section className="space-y-4">
          <div className="text-center">
            <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">Conclusión</span>
          </div>
          <div className="bg-stone-50 p-6 rounded-2xl border border-stone-100 space-y-4 font-serif">
            <h4 className="font-bold text-amber-900 text-center">ORACIÓN FINAL</h4>
            <p className="text-lg leading-relaxed text-stone-800">{DAILY_OUTRO.oracion}</p>
            <hr className="border-stone-200" />
            <p className="font-bold text-amber-900 text-center mt-4">{DAILY_OUTRO.bendicion}</p>
          </div>
        </section>

        {/* Actions */}
        <div className="sticky bottom-6 flex gap-4">
           <button 
            onClick={() => markCompleted(currentVisit.id)}
            className="flex-1 bg-amber-700 hover:bg-amber-800 text-white py-4 rounded-xl font-bold text-lg shadow-xl transition-transform active:scale-95 border-2 border-amber-600"
          >
            Completar Visita
          </button>
        </div>
      </div>
    );
  };

  return (
    <Layout 
      title={view === 'visit' ? `Día ${currentVisit?.id}` : "40 Visitas al Santísimo Sacramento"} 
      onBack={view !== 'home' ? handleBack : undefined}
    >
      {view === 'home' && renderHome()}
      {view === 'visit' && renderVisit()}
    </Layout>
  );
};

export default App;
