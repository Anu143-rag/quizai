import React from 'react';

const MatchAnalysisScreen = () => {
  return (
    <div className="bg-background text-text-main font-display min-h-screen flex flex-col overflow-hidden">
      <header className="flex-none h-16 w-full bg-surface border-b border-border flex items-center justify-between px-6 z-30">
        {/* ... (header content from HTML) ... */}
      </header>
      <div className="flex flex-1 overflow-hidden h-full">
        <aside className="hidden lg:flex w-80 flex-col bg-surface border-r border-border overflow-y-auto">
          {/* ... (aside content from HTML) ... */}
        </aside>
        <main className="flex-1 flex flex-col bg-background overflow-y-auto relative">
          {/* ... (main content from HTML) ... */}
        </main>
      </div>
    </div>
  );
};

export default MatchAnalysisScreen;
