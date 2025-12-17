import React from 'react';
import { Link } from 'react-router-dom';

const CategoryScreen = () => {
  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-[#111318] dark:text-white h-screen flex flex-col overflow-hidden">
      {/* Top Navigation */}
      <header className="flex shrink-0 items-center justify-between whitespace-nowrap border-b border-solid border-b-[#e5e7eb] dark:border-b-gray-800 bg-white dark:bg-[#1a202c] px-6 py-3 z-30">
        <div className="flex items-center gap-4 text-[#111318] dark:text-white">
          <div className="flex items-center justify-center size-10 rounded-xl bg-primary/10 text-primary">
            <span className="material-symbols-outlined text-[28px]">sports_esports</span>
          </div>
          <h2 className="text-[#111318] dark:text-white text-xl font-bold leading-tight tracking-[-0.015em]">QuizWar</h2>
        </div>
        <div className="flex flex-1 justify-end gap-6 items-center">
          <nav className="hidden md:flex items-center gap-8">
            <Link className="text-primary text-sm font-semibold leading-normal" to="/">Discover</Link>
            <Link className="text-[#64748b] hover:text-primary dark:text-gray-400 transition-colors text-sm font-medium leading-normal" to="/">Library</Link>
            <Link className="text-[#64748b] hover:text-primary dark:text-gray-400 transition-colors text-sm font-medium leading-normal" to="/">Community</Link>
          </nav>
          <div className="h-6 w-px bg-gray-200 dark:bg-gray-700 hidden md:block"></div>
          <div className="flex gap-3 items-center">
            <button className="flex size-10 cursor-pointer items-center justify-center overflow-hidden rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-[#64748b] dark:text-gray-400">
              <span className="material-symbols-outlined text-[24px]">notifications</span>
            </button>
            <button className="flex size-10 cursor-pointer items-center justify-center overflow-hidden rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-[#64748b] dark:text-gray-400">
              <span className="material-symbols-outlined text-[24px]">settings</span>
            </button>
            <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 ring-2 ring-white dark:ring-gray-800 shadow-sm ml-2 cursor-pointer" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBYQ-24mWiNvOTAkenlam55AJ-JCHdpcOJnGdzIUFd59Pw7D0qMZr0zBA9QiaKB5jZlnks5BJAl5cIAV7H1AGeIwu9AtxBForDpxi6Q97MeRxlYItFVowQ3NCLd2Z9f7Y76IBWunguKUxgRce1U9MTwEXwdOG8B3sgW7L_UwDEbboc7SFk6DkU3bMWPFQ1zw0EGGB_3gPi8spQn64m2Q3CUXGa2MdEOIWDHY4o6HMCTTyfwm3n1_knj6lsBjbONP5asein6C3ag4RM')" }}></div>
          </div>
        </div>
      </header>
      {/* Holy Grail Layout Body */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Left Sidebar */}
        <aside className="hidden lg:flex w-64 flex-col justify-between bg-white dark:bg-[#1a202c] border-r border-[#e5e7eb] dark:border-gray-800 p-4 shrink-0 z-20">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <p className="px-3 text-xs font-bold text-[#94a3b8] uppercase tracking-wider mb-2">Menu</p>
              <Link className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-primary/10 text-primary" to="/">
                <span className="material-symbols-outlined">home</span>
                <p className="text-sm font-semibold">Home</p>
              </Link>
              <Link className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 text-[#64748b] dark:text-gray-400 transition-colors group" to="/">
                <span className="material-symbols-outlined group-hover:text-[#111318] dark:group-hover:text-white transition-colors">trophy</span>
                <p className="text-sm font-medium group-hover:text-[#111318] dark:group-hover:text-white transition-colors">Leaderboards</p>
              </Link>
              <Link className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 text-[#64748b] dark:text-gray-400 transition-colors group" to="/">
                <span className="material-symbols-outlined group-hover:text-[#111318] dark:group-hover:text-white transition-colors">bookmark</span>
                <p className="text-sm font-medium group-hover:text-[#111318] dark:group-hover:text-white transition-colors">Saved Topics</p>
              </Link>
              <Link className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 text-[#64748b] dark:text-gray-400 transition-colors group" to="/">
                <span className="material-symbols-outlined group-hover:text-[#111318] dark:group-hover:text-white transition-colors">history</span>
                <p className="text-sm font-medium group-hover:text-[#111318] dark:group-hover:text-white transition-colors">History</p>
              </Link>
            </div>
            <div className="h-px bg-gray-100 dark:bg-gray-800 mx-3"></div>
            <div className="flex flex-col gap-1">
              <p className="px-3 text-xs font-bold text-[#94a3b8] uppercase tracking-wider mb-2">My Lists</p>
              <Link className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 text-[#64748b] dark:text-gray-400 transition-colors" to="/">
                <span className="material-symbols-outlined text-[20px] text-pink-500">favorite</span>
                <p className="text-sm font-medium">Favorites</p>
              </Link>
              <Link className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 text-[#64748b] dark:text-gray-400 transition-colors" to="/">
                <span className="material-symbols-outlined text-[20px] text-purple-500">school</span>
                <p className="text-sm font-medium">Study Plan</p>
              </Link>
            </div>
          </div>
          <div className="p-4 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-primary text-xl">bolt</span>
              <span className="text-sm font-bold text-primary">Pro Plan</span>
            </div>
            <p className="text-xs text-[#64748b] mb-3">Unlock unlimited quizzes and detailed analytics.</p>
            <button className="w-full bg-primary text-white text-xs font-bold py-2 rounded-lg hover:bg-blue-700 transition-colors shadow-sm">Upgrade Now</button>
          </div>
        </aside>
        {/* Main Content Area */}
        <main className="flex-1 flex flex-col min-w-0 overflow-y-auto relative scroll-smooth bg-background-light dark:bg-background-dark">
          {/* Sticky Filter & Search Bar */}
          <div className="sticky top-0 z-20 w-full bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-[#e5e7eb] dark:border-gray-800 px-6 py-4">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between max-w-[1400px] mx-auto">
              {/* Chips/Pills */}
              <div className="flex items-center gap-3 overflow-x-auto w-full md:w-auto no-scrollbar mask-linear-fade pb-1 md:pb-0">
                <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-[#111318] text-white px-5 shadow-sm transition-transform hover:scale-105 active:scale-95">
                  <p className="text-sm font-medium">All</p>
                </button>
                <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white dark:bg-[#1a202c] border border-gray-200 dark:border-gray-700 hover:border-primary hover:text-primary px-5 transition-all hover:shadow-md hover:scale-105 active:scale-95 text-[#64748b] dark:text-gray-300">
                  <p className="text-sm font-medium">Science</p>
                </button>
                <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white dark:bg-[#1a202c] border border-gray-200 dark:border-gray-700 hover:border-primary hover:text-primary px-5 transition-all hover:shadow-md hover:scale-105 active:scale-95 text-[#64748b] dark:text-gray-300">
                  <p className="text-sm font-medium">History</p>
                </button>
                <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white dark:bg-[#1a202c] border border-gray-200 dark:border-gray-700 hover:border-primary hover:text-primary px-5 transition-all hover:shadow-md hover:scale-105 active:scale-95 text-[#64748b] dark:text-gray-300">
                  <p className="text-sm font-medium">Tech</p>
                </button>
                <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white dark:bg-[#1a202c] border border-gray-200 dark:border-gray-700 hover:border-primary hover:text-primary px-5 transition-all hover:shadow-md hover:scale-105 active:scale-95 text-[#64748b] dark:text-gray-300">
                  <p className="text-sm font-medium">Geography</p>
                </button>
                <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white dark:bg-[#1a202c] border border-gray-200 dark:border-gray-700 hover:border-primary hover:text-primary px-5 transition-all hover:shadow-md hover:scale-105 active:scale-95 text-[#64748b] dark:text-gray-300">
                  <p className="text-sm font-medium">Art</p>
                </button>
                <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white dark:bg-[#1a202c] border border-gray-200 dark:border-gray-700 hover:border-primary hover:text-primary px-5 transition-all hover:shadow-md hover:scale-105 active:scale-95 text-[#64748b] dark:text-gray-300">
                  <p className="text-sm font-medium">Sports</p>
                </button>
              </div>
              {/* Search Bar */}
              <div className="relative flex w-full md:w-72 items-center group/search">
                <span className="material-symbols-outlined absolute left-3 text-[#64748b] group-focus-within/search:text-primary transition-colors">search</span>
                <input className="w-full h-10 pl-10 pr-12 rounded-2xl bg-white dark:bg-[#1a202c] border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm placeholder:text-gray-400" placeholder="Search topics..." type="text" />
                <div className="absolute right-3 flex items-center pointer-events-none">
                  <kbd className="hidden md:inline-flex items-center justify-center h-5 px-1.5 text-[10px] font-bold text-gray-500 bg-gray-100 dark:bg-gray-800 dark:text-gray-400 border border-gray-300 dark:border-gray-600 rounded">⌘K</kbd>
                </div>
              </div>
            </div>
          </div>
          {/* Content Container */}
          <div className="flex-1 p-6 md:px-8 max-w-[1400px] mx-auto w-full">
            <div className="flex items-end justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-[#111318] dark:text-white mb-1">Featured Categories</h1>
                <p className="text-sm text-[#64748b] dark:text-gray-400">Challenge yourself with top-rated quizzes chosen for you.</p>
              </div>
              <div className="hidden sm:flex gap-2">
                <button className="size-8 rounded-full bg-white dark:bg-[#1a202c] border border-gray-200 dark:border-gray-700 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  <span className="material-symbols-outlined text-sm">grid_view</span>
                </button>
                <button className="size-8 rounded-full bg-transparent flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors">
                  <span className="material-symbols-outlined text-sm">list</span>
                </button>
              </div>
            </div>
            {/* DENSE GRID (5 per row) */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {/* Tile 1 */}
              <div className="group h-64 perspective-1000 cursor-pointer">
                <div className="relative w-full h-full duration-500 transform-style-3d group-hover:rotate-y-180 group-hover:scale-[1.02] transition-all group-hover:shadow-2xl rounded-2xl">
                  {/* Front */}
                  <div className="absolute inset-0 w-full h-full bg-white dark:bg-[#1a202c] rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-4 flex flex-col backface-hidden">
                    <div className="w-full aspect-square rounded-xl bg-blue-50 dark:bg-blue-900/20 mb-3 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAiqS12K_h9weOUa5JH8DkY9FwvWA2PFW3H1Cj3MDFeKwzZq5TRFG_1HkzoiVNhRgwwyvn3RMCmEmhaEqVXMlgq0IlKb8v2aPhPC1Bd1Ah_w-rz1TrSzQkyZgRSdRF4hBGClsxt1x5lARk0tn9xkGiizxCOl7coV8NfLu9JIvnKXAnywCm2GKtaDSuB7whQG2FS_pj-FMGfl0u6PnFa-ddN2swNZDy4BFnjs3qBCF8aoMv57mCH5wQYpgZPgmvVB70UQYsv2mSQb0w')" }}></div>
                    <div className="flex-1 flex flex-col justify-between">
                      <h3 className="font-bold text-[#111318] dark:text-white truncate">Quantum Physics</h3>
                      <div className="flex items-center gap-1.5 text-xs text-[#64748b] dark:text-gray-400">
                        <span className="size-2 rounded-full bg-red-500"></span>
                        <span>Hard</span>
                        <span className="mx-1">•</span>
                        <span>50 Qs</span>
                      </div>
                    </div>
                  </div>
                  {/* Back */}
                  <div className="absolute inset-0 w-full h-full bg-[#111318] dark:bg-black rounded-2xl shadow-xl p-5 flex flex-col justify-between items-center text-center backface-hidden rotate-y-180 border border-gray-800">
                    <div className="w-full flex justify-end">
                      <span className="material-symbols-outlined text-gray-500 hover:text-white transition-colors text-sm">info</span>
                    </div>
                    <div>
                      <p className="text-gray-400 text-xs uppercase tracking-widest font-bold mb-1">Top Score</p>
                      <p className="text-3xl font-black text-white mb-4">12,450</p>
                      <p className="text-gray-400 text-xs">Avg. Time: 4m 30s</p>
                    </div>
                    <button className="w-full py-2 bg-primary hover:bg-blue-600 text-white text-sm font-bold rounded-lg transition-colors shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2">
                      <span className="material-symbols-outlined text-lg">play_arrow</span> Play
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CategoryScreen;
