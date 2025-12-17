import React from 'react';
import { Link } from 'react-router-dom';

const DashboardScreen = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 font-display overflow-hidden h-screen flex selection:bg-primary selection:text-white">
      {/* Left Sidebar: Navigation */}
      <aside className="w-72 bg-card-light dark:bg-card-dark border-r border-slate-200 dark:border-slate-800 flex flex-col h-full z-20 hidden md:flex shrink-0">
        <div className="p-6 pb-2">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 rounded-xl p-2">
              <span className="material-symbols-outlined text-primary text-3xl">bolt</span>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">QuizWar</h1>
              <p className="text-xs text-slate-500 font-medium tracking-wide uppercase">Command Center</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
          {/* Nav Item: Active */}
          <Link className="group flex items-center justify-between px-4 py-3 bg-primary/10 text-primary rounded-2xl transition-colors" to="/">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>dashboard</span>
              <span className="font-semibold text-sm">Dashboard</span>
            </div>
          </Link>
          {/* Nav Item */}
          <Link className="group flex items-center justify-between px-4 py-3 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl transition-colors" to="/">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined">swords</span>
              <span className="font-medium text-sm">Battle Arena</span>
            </div>
            <kbd className="hidden group-hover:inline-block border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 rounded px-1.5 py-0.5 text-[10px] text-slate-400 font-mono">B</kbd>
          </Link>
          {/* Nav Item */}
          <Link className="group flex items-center justify-between px-4 py-3 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl transition-colors" to="/">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined">style</span>
              <span className="font-medium text-sm">My Deck</span>
            </div>
            <div className="bg-red-500 text-white text-[10px] font-bold px-1.5 rounded-full">3</div>
          </Link>
          {/* Nav Item */}
          <Link className="group flex items-center justify-between px-4 py-3 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl transition-colors" to="/">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined">trophy</span>
              <span className="font-medium text-sm">Leaderboards</span>
            </div>
          </Link>
          {/* Nav Item */}
          <Link className="group flex items-center justify-between px-4 py-3 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl transition-colors" to="/">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined">storefront</span>
              <span className="font-medium text-sm">Store</span>
            </div>
            <span className="material-symbols-outlined text-sm text-yellow-500" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
          </Link>
          <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800">
            <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Settings</p>
            <Link className="group flex items-center justify-between px-4 py-3 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl transition-colors" to="/">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined">settings</span>
                <span className="font-medium text-sm">Preferences</span>
              </div>
            </Link>
          </div>
        </nav>
        <div className="p-4 border-t border-slate-200 dark:border-slate-800">
          <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-3 flex items-center gap-3 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
            <div className="h-10 w-10 rounded-full bg-cover bg-center border-2 border-white dark:border-slate-600 shadow-sm" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCXVhxs_DmtyL9D2lEEuIP2Ejgs3O24Nc8vB0HTaUF1xQsSuHDL-Mcea8eXnbZ0z05rw9HHs5i44VIazwz77PIqSTCxpd2_FYsL0YTMfkWWT70hNJOomvPkAGhePqjrO8Vtw0pQUcU_U18IxEMlROZdO472Uf2UAz2vegUvSQE1CcJ77H3XhSEj5AzK3HAG3Ik9_K218GYlFtfsyT1P7wCxzGa2Vz8ZO7vhd7ZDzbUV2KtpGvS0NHHywbET69lRf7xU2YAMSSeXfvs')" }}></div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-slate-900 dark:text-white truncate">Alex Commander</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <div className="h-1.5 flex-1 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-2/3 rounded-full"></div>
                </div>
                <span className="text-[10px] text-slate-500 font-mono font-medium">Lvl 24</span>
              </div>
            </div>
          </div>
        </div>
      </aside>
      {/* Center Stage: Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-full overflow-hidden relative">
        {/* Header / Search */}
        <header className="px-8 py-5 flex items-center justify-between shrink-0 bg-background-light dark:bg-background-dark z-10">
          <div className="w-full max-w-xl">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="material-symbols-outlined text-slate-400">search</span>
              </div>
              <input className="block w-full pl-10 pr-12 py-3 bg-white dark:bg-card-dark border-none rounded-2xl text-sm shadow-sm ring-1 ring-slate-200 dark:ring-slate-800 focus:ring-2 focus:ring-primary placeholder:text-slate-400 transition-shadow" placeholder="Search quizzes, friends, or topics..." type="text" />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <kbd className="border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 rounded px-1.5 py-0.5 text-xs text-slate-400 font-sans font-medium">⌘K</kbd>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-2 right-2 h-2.5 w-2.5 bg-red-500 border-2 border-background-light dark:border-background-dark rounded-full"></span>
            </button>
          </div>
        </header>
        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto px-8 pb-10">
          <div className="grid grid-cols-12 gap-6 max-w-7xl mx-auto">
            {/* Hero Section: Daily Challenge */}
            <div className="col-span-12 relative overflow-hidden rounded-3xl bg-slate-900 text-white shadow-xl group hover-scale cursor-pointer">
              {/* Background Image with Overlay */}
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC5xia9wCokL-099yEaLlkuTd_f41Tav9R95b3adMtBWUDX8PRIy-H7y_ZNrQqZZ___IPQTVTFW22KHRTP_whzWt70uSFWQDOyyVm5vP0AhQj4T1eOYr_UYBtmzI2Hqc7gm3QQhlLWIQ4wEPDMhI2cqCbL6g0Tp71rIo90rreZfygcS9u_DQm5l6TElddv6jAvyHNcgH5gYUBn4cMEC0wPB7s1W7OycImKVZa2XimDm8mcb8z50GvMpgUD80DvIvLpuTxRO9JGcF2s')" }}>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent"></div>
              <div className="relative p-8 md:p-10 flex flex-col md:flex-row items-start md:items-end justify-between h-full min-h-[280px] gap-6">
                <div className="flex-1 max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-white/10 backdrop-blur-md border border-white/10 text-xs font-semibold uppercase tracking-wider mb-4 text-primary-200">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                    Live Event
                  </div>
                  <h2 className="text-3xl md:text-5xl font-bold mb-3 leading-tight tracking-tight">Daily Challenge: <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Ancient History</span></h2>
                  <p className="text-slate-300 text-lg mb-6 max-w-lg">Test your knowledge of the Roman Empire and Greek mythology. Earn double XP for the next 4 hours!</p>
                  <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-slate-300">
                    <div className="flex items-center gap-2 bg-slate-800/50 px-3 py-1.5 rounded-lg border border-slate-700">
                      <span className="material-symbols-outlined text-yellow-400 text-lg">military_tech</span>
                      <span>Reward: <span className="text-white">500 XP</span></span>
                    </div>
                    <div className="flex items-center gap-2 bg-slate-800/50 px-3 py-1.5 rounded-lg border border-slate-700">
                      <span className="material-symbols-outlined text-blue-400 text-lg">timer</span>
                      <span>Ends in: <span className="text-white font-mono">04:22:10</span></span>
                    </div>
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <button className="bg-primary hover:bg-primary-dark text-white text-base font-semibold py-4 px-8 rounded-2xl shadow-lg shadow-primary/30 transition-all active:scale-95 flex items-center gap-2">
                    <span className="material-symbols-outlined">play_arrow</span>
                    Start Challenge
                  </button>
                </div>
              </div>
            </div>
            {/* Stats Card: Win Rate */}
            <div className="col-span-12 md:col-span-6 lg:col-span-4 bg-card-light dark:bg-card-dark p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 hover-scale">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase tracking-wide">Weekly Performance</h3>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-4xl font-bold text-slate-900 dark:text-white">68%</span>
                    <span className="text-sm font-semibold text-green-500 flex items-center bg-green-50 dark:bg-green-900/30 px-1.5 py-0.5 rounded-md">
                      <span className="material-symbols-outlined text-base">trending_up</span>
                      12%
                    </span>
                  </div>
                </div>
                <button className="text-slate-400 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">more_horiz</span>
                </button>
              </div>
              {/* Chart Graphic */}
              <div className="relative h-40 w-full">
                <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 50">
                  {/* Gradient fill */}
                  <defs>
                    <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#135bec" stopOpacity="0.2"></stop>
                      <stop offset="100%" stopColor="#135bec" stopOpacity="0"></stop>
                    </linearGradient>
                  </defs>
                  <path d="M0 40 Q 10 35, 20 38 T 40 25 T 60 30 T 80 15 T 100 20 V 50 H 0 Z" fill="url(#chartGradient)"></path>
                  {/* Line */}
                  <path d="M0 40 Q 10 35, 20 38 T 40 25 T 60 30 T 80 15 T 100 20" fill="none" stroke="#135bec" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                  {/* Points */}
                  <circle cx="20" cy="38" fill="white" r="1.5" stroke="#135bec" strokeWidth="1"></circle>
                  <circle cx="60" cy="30" fill="white" r="1.5" stroke="#135bec" strokeWidth="1"></circle>
                  <circle cx="100" cy="20" fill="#135bec" r="2.5" stroke="white" strokeWidth="1"></circle>
                </svg>
              </div>
              <div className="flex justify-between text-xs text-slate-400 font-medium mt-2 px-1">
                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
              </div>
            </div>
            {/* Recent Matches List */}
            <div className="col-span-12 md:col-span-6 lg:col-span-4 bg-card-light dark:bg-card-dark p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 hover-scale flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-slate-900 dark:text-white text-lg font-bold">Recent Matches</h3>
                <Link className="text-primary text-sm font-semibold hover:underline" to="/">View All</Link>
              </div>
              <div className="flex-1 flex flex-col gap-3">
                {/* Match Item: Win */}
                <div className="flex items-center gap-3 p-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group cursor-pointer">
                  <div className="h-10 w-10 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400">
                    <span className="material-symbols-outlined">science</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-slate-900 dark:text-white">Science Trivia</p>
                    <p className="text-xs text-slate-500">vs. DrStrange</p>
                  </div>
                  <div className="text-right">
                    <span className="block text-sm font-bold text-green-600">+45 XP</span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-green-600/70">Victory</span>
                  </div>
                </div>
                {/* Match Item: Loss */}
                <div className="flex items-center gap-3 p-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group cursor-pointer">
                  <div className="h-10 w-10 rounded-xl bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400">
                    <span className="material-symbols-outlined">palette</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-slate-900 dark:text-white">Art History</p>
                    <p className="text-xs text-slate-500">vs. PicassoJunior</p>
                  </div>
                  <div className="text-right">
                    <span className="block text-sm font-bold text-slate-400">+10 XP</span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Defeat</span>
                  </div>
                </div>
                {/* Match Item: Win */}
                <div className="flex items-center gap-3 p-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group cursor-pointer">
                  <div className="h-10 w-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <span className="material-symbols-outlined">public</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-slate-900 dark:text-white">World Geo</p>
                    <p className="text-xs text-slate-500">vs. AtlasMap</p>
                  </div>
                  <div className="text-right">
                    <span className="block text-sm font-bold text-green-600">+50 XP</span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-green-600/70">Victory</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Ghost Template / Upcoming */}
            <div className="col-span-12 md:col-span-6 lg:col-span-4 border-2 border-dashed border-slate-300 dark:border-slate-700 p-6 rounded-3xl flex flex-col items-center justify-center text-center gap-4 group hover:border-primary hover:bg-primary/5 transition-all cursor-pointer min-h-[250px]">
              <div className="h-14 w-14 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center group-hover:bg-white group-hover:shadow-md transition-all">
                <span className="material-symbols-outlined text-slate-400 group-hover:text-primary text-2xl">lock_clock</span>
              </div>
              <div>
                <h3 className="text-slate-900 dark:text-white font-bold text-lg">Weekly Mega Quiz</h3>
                <p className="text-slate-500 text-sm mt-1 px-4">Unlocks in 2 days. Prepare your decks!</p>
              </div>
              <button className="mt-2 text-xs font-semibold text-primary uppercase tracking-wider py-2 px-4 rounded-lg bg-transparent hover:bg-white/50 transition-colors">
                Set Reminder
              </button>
            </div>
            {/* Deck Quick View */}
            <div className="col-span-12 lg:col-span-8 bg-card-light dark:bg-card-dark p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 hover-scale">
              <div className="flex justify-between items-center mb-5">
                <h3 className="text-slate-900 dark:text-white text-lg font-bold">Your Battle Deck</h3>
                <button className="flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-primary">
                  <span>Edit Deck</span>
                  <span className="material-symbols-outlined text-base">edit</span>
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {/* Card 1 */}
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden group">
                  <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDdNPKf8PVQtzEmd3zDTzPzxm5dF34kz2uBehopCob85Eh1a35NilIdb92_osuJ5Ntq5UjybWHnM8vCKCamlX16SOUFImqcv-MuQssdC8IWij5irBZWdMhjCfEPM_CzVtHNsg1gXjhxmBmdsbv7wbfnE9-PduCokAduS-xwNSpjrCNWL4QNmZhUy9odCZJB1Hl9AgiwgFxAY41ORc16WooJkGzz_dCyOIJYoDbuXTuI2eVuKbDrXFQyqJ7bH4USZxGpqc3lvNdcfFA')" }}></div>
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                    <p className="text-white font-bold text-sm">Geo Master</p>
                    <p className="text-white/70 text-xs">Lvl 5</p>
                  </div>
                </div>
                {/* Card 2 */}
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden group">
                  <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDodnKCjGQf6T8cVurLLjqhlJNMcPqTA6NjEALwDcuI3q8QZPXJEvSX6_Tc-4j9Ieagh_St9rPl5oYZ8gMuAtxRcsv_B9WHxGt-uCz_IjIp6nVIg7B_uH6rmvPu9as61RGXc_-flEdrKEWKfQzynG-VUJE9mzY37NwhNEWXXifsN88oWpAzrzTjATd1-TWVmLtY3KT4yc9WGwcQCfVyfMsTEcD3s9EXREdJLHYZD0DA-anqlppcY8YxU1ssh3ImE2wmo361-OixLic')" }}></div>
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                    <p className="text-white font-bold text-sm">Lab Rat</p>
                    <p className="text-white/70 text-xs">Lvl 3</p>
                  </div>
                </div>
                {/* Card 3 */}
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden group">
                  <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDmOSYPqh7OdNWZqpkHADFfkDDeXQjcUnej_GBkhq9hhRougiQe_Tpm6t-89m075tE_UKiTABmCrSSpBkYw1yVtTvJuGv_aLijhDM0eII1SnVLZAPJUlD46-waxtDduGkbHwEzvYPifEUN6XuCIbMyUwJXfT5FTRfbcQtu8UlBwxwib3EB6H4TKRzfWAqCg3fYExyAHOo8jB70b2BGGtwgD18uzNAhU5b2IPoYcS_GpfM_fyx_vedEeF7Q7Wgf5XRtMkGgHeJJ7ppc')" }}></div>
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                    <p className="text-white font-bold text-sm">Time Traveler</p>
                    <p className="text-white/70 text-xs">Lvl 8</p>
                  </div>
                </div>
                {/* Card 4 Add New */}
                <div className="relative aspect-[3/4] rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  <span className="material-symbols-outlined text-slate-400 text-3xl">add</span>
                  <span className="text-slate-400 text-xs font-bold uppercase">Add Card</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardScreen;
