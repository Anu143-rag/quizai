import React from 'react';

const LobbyScreen = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-[#111318] dark:text-white relative overflow-hidden h-screen w-full">
      {/* BACKGROUND LAYER (Blurred Dashboard) */}
      <div aria-hidden="true" className="absolute inset-0 z-0 flex flex-col h-full w-full overflow-hidden filter blur-[8px] opacity-60 pointer-events-none select-none">
        {/* ... (background content from HTML) ... */}
      </div>
      {/* OVERLAY & MODAL LAYER */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background-dark/30 backdrop-blur-sm">
        {/* The Matchmaking Modal */}
        <div className="relative w-full max-w-4xl bg-white dark:bg-[#1e293b] rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-fade-in-up border border-white/20 dark:border-gray-700/50">
          {/* ... (modal content from HTML) ... */}
        </div>
      </div>
    </div>
  );
};

export default LobbyScreen;
