import React from 'react';
import { Link } from 'react-router-dom';

const SocialHubScreen = () => {
  return (
    <div className="bg-background text-text-main font-display overflow-hidden h-screen flex flex-col">
      <header className="h-16 border-b border-border bg-surface flex items-center justify-between px-6 shrink-0 z-20 relative shadow-soft">
        <div className="flex items-center gap-12">
          <div className="flex items-center gap-3 text-primary">
            <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white shadow-glow">
              <span className="material-symbols-outlined text-[20px]">swords</span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-text-main">QuizWar</h2>
          </div>
          <div className="hidden md:flex items-center bg-surface-alt border border-border rounded-full h-10 px-4 w-96 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary/50 transition-all duration-200 focus-within:bg-white shadow-sm">
            <span className="material-symbols-outlined text-text-body text-[20px] mr-2">search</span>
            <input className="bg-transparent border-none focus:ring-0 text-sm w-full text-text-main placeholder-text-body p-0 h-full" placeholder="Search players, tournaments..." type="text" />
            <kbd className="keycap ml-2">/</kbd>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="relative p-2 text-text-body hover:text-primary hover:bg-surface-alt rounded-full transition-colors">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-2 right-2 size-2 bg-accent rounded-full border-2 border-surface"></span>
          </button>
          <div className="flex items-center gap-3 pl-4 border-l border-border">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold leading-none text-text-main">Commander_Jane</p>
              <p className="text-xs text-text-body mt-1">Lvl 42 • Strategist</p>
            </div>
            <div className="size-10 rounded-full bg-cover bg-center border-2 border-border shadow-sm" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBJYOIPi1eC7UsHIxCaYYXofhBGaf9ZKfRe8nlOh5lc_6n1gWgiok8TLpLa4_Y-pDggjml2u3dm1qXU-6KmU-zBJdPyb4YX9M8x0TWp8lU4c12fSTkhGercA0ctqFHWgxP7oqtQ_753Bm4V7Qo2SKN5IuTzLPWCbd-jDZD1Kq2LvtfMr1nnhqnCFrag6_htqzeWNC1k24lWk8PeScmRQRQLqwtjMJJmAqUxcTxw9rt7iy4v5OhkqOIf4TH-B_v04sZkfwkoSOP3RME')" }}></div>
          </div>
        </div>
      </header>
      <div className="flex flex-1 overflow-hidden relative">
        <aside className="w-64 bg-surface flex flex-col border-r border-border shrink-0 z-10 hidden lg:flex">
          <nav className="flex-1 p-4 space-y-2">
            <p className="px-4 text-xs font-semibold text-text-body uppercase tracking-wider mb-4 mt-2">Main Menu</p>
            <Link className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-body hover:bg-surface-alt hover:text-primary transition-all duration-200 group" to="/">
              <span className="material-symbols-outlined group-hover:scale-110 transition-transform">dashboard</span>
              <span className="font-medium">Dashboard</span>
            </Link>
            <Link className="flex items-center justify-between px-4 py-3 rounded-xl bg-primary/5 text-primary border border-primary/10 shadow-[0_0_15px_rgba(109,40,217,0.05)] transition-all duration-200 hover:scale-[1.02] hover:shadow-md" to="/">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined filled">group</span>
                <span className="font-bold">Friends</span>
              </div>
              <kbd className="keycap border-primary/20 text-primary bg-white">F</kbd>
            </Link>
            <Link className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-body hover:bg-surface-alt hover:text-primary transition-all duration-200 group" to="/">
              <span className="material-symbols-outlined group-hover:scale-110 transition-transform">emoji_events</span>
              <span className="font-medium">Tournaments</span>
            </Link>
            <Link className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-body hover:bg-surface-alt hover:text-primary transition-all duration-200 group" to="/">
              <span className="material-symbols-outlined group-hover:scale-110 transition-transform">storefront</span>
              <span className="font-medium">Store</span>
            </Link>
            <div className="my-4 border-t border-border"></div>
            <p className="px-4 text-xs font-semibold text-text-body uppercase tracking-wider mb-4 mt-2">System</p>
            <Link className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-body hover:bg-surface-alt hover:text-primary transition-all duration-200 group" to="/">
              <span className="material-symbols-outlined group-hover:scale-110 transition-transform">settings</span>
              <span className="font-medium">Settings</span>
            </Link>
          </nav>
          <div className="p-4 border-t border-border">
            <div className="bg-gradient-to-br from-surface-alt to-white p-4 rounded-xl border border-border shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-text-body">Weekly Goal</span>
                <span className="text-xs font-bold text-primary">85%</span>
              </div>
              <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[85%] rounded-full shadow-[0_0_10px_rgba(109,40,217,0.3)]"></div>
              </div>
              <p className="text-xs text-text-body mt-2">Win 15 matches to rank up!</p>
            </div>
          </div>
        </aside>
        <main className="flex-1 overflow-y-auto bg-background p-6 lg:p-10 scroll-smooth">
          <div className="max-w-6xl mx-auto flex flex-col h-full">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
              <div>
                <h1 className="text-3xl font-bold text-text-main tracking-tight mb-2">Social Hub</h1>
                <p className="text-text-body">Manage your allies, track rivalries, and challenge opponents.</p>
              </div>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-text-main hover:bg-gray-50 transition-all hover:scale-102 hover:shadow-md active:scale-95 font-medium border border-border shadow-sm">
                  <span className="material-symbols-outlined text-[20px]">person_add</span>
                  <span>Add Friend</span>
                </button>
                <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-white hover:bg-primary-dark shadow-[0_4px_14px_0_rgba(109,40,217,0.3)] transition-all hover:scale-102 hover:shadow-lg active:scale-95 font-bold">
                  <span className="material-symbols-outlined text-[20px]">swords</span>
                  <span>Quick Match</span>
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-surface p-5 rounded-2xl border border-border flex items-center gap-4 hover:border-primary/50 transition-all hover:shadow-hover hover:scale-[1.02]">
                <div className="size-12 rounded-xl bg-green-100 flex items-center justify-center text-green-600">
                  <span className="material-symbols-outlined">wifi</span>
                </div>
                <div>
                  <p className="text-text-body text-sm font-medium">Online Friends</p>
                  <p className="text-2xl font-bold text-text-main">12 <span className="text-sm font-normal text-text-body">/ 48</span></p>
                </div>
              </div>
              <div className="bg-surface p-5 rounded-2xl border border-border flex items-center gap-4 hover:border-primary/50 transition-all hover:shadow-hover hover:scale-[1.02]">
                <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">mark_email_unread</span>
                </div>
                <div>
                  <p className="text-text-body text-sm font-medium">Pending Requests</p>
                  <p className="text-2xl font-bold text-text-main">3</p>
                </div>
              </div>
              <div className="bg-surface p-5 rounded-2xl border border-border flex items-center gap-4 hover:border-primary/50 transition-all hover:shadow-hover hover:scale-[1.02]">
                <div className="size-12 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600">
                  <span className="material-symbols-outlined">military_tech</span>
                </div>
                <div>
                  <p className="text-text-body text-sm font-medium">Friend Rank</p>
                  <p className="text-2xl font-bold text-text-main">#4 <span className="text-sm text-green-600 font-medium ml-1">▲ 2</span></p>
                </div>
              </div>
            </div>
            <div className="bg-surface border border-border rounded-2xl overflow-hidden shadow-soft flex-1 flex flex-col min-h-[500px]">
              <div className="p-4 border-b border-border flex items-center justify-between bg-white">
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-body text-[18px]">filter_list</span>
                    <select className="pl-10 pr-8 py-2 bg-surface-alt border border-border rounded-lg text-sm text-text-main focus:ring-1 focus:ring-primary focus:border-primary appearance-none cursor-pointer hover:bg-gray-100 transition-colors">
                      <option>All Friends</option>
                      <option>Online Only</option>
                      <option>In-Game</option>
                      <option>Favorites</option>
                    </select>
                  </div>
                </div>
                <div className="text-text-body text-sm">Showing <span className="text-text-main font-medium">4</span> of <span className="text-text-main font-medium">48</span> friends</div>
              </div>
              <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-surface-alt border-b border-border text-xs font-semibold text-text-body uppercase tracking-wider">
                <div className="col-span-4 pl-2">Player Name</div>
                <div className="col-span-2">Status</div>
                <div className="col-span-2">Last Played</div>
                <div className="col-span-2">Win Rate (vs You)</div>
                <div className="col-span-2 text-right pr-4">Actions</div>
              </div>
              <div className="flex-1 overflow-y-auto">
                <div className="group grid grid-cols-12 gap-4 px-6 py-4 items-center border-b border-border hover:bg-gray-50 transition-all duration-200 hover:scale-[1.02] hover:shadow-hover hover:z-10 relative cursor-default bg-white">
                  <div className="col-span-4 flex items-center gap-4">
                    <div className="relative">
                      <div className="size-10 rounded-full bg-cover bg-center border border-gray-300 shadow-sm" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCF6buQdonX-43V4TYHJyD4b38fTPG-O2roR2kSuraqDalxqD8EQUcDHNqkjK0YLTWXwbqERHRZ-ucYeS6tPTVynX9n4-FBc-kqipgXMSLa0IsKOOJkjVhgcnnQeqsXM5VxjIvc7DHS-zpYeRvnKbDGzOfbvNwQV0snfr7wON3wMxEaGCe1Krl3USicLezSdhlySK7pDyqM3ERy3XBnCHuaafp-2yxx4F2YS1NrxQtEtlG-QHUcOOKRsqZ0bW7zNm3pFDAC1iqa7sM')" }}></div>
                      <div className="absolute -bottom-1 -right-1 size-3 bg-green-500 rounded-full border-2 border-white"></div>
                    </div>
                    <div>
                      <p className="font-medium text-text-main text-sm">Alex_The_Great</p>
                      <p className="text-xs text-text-body">History Buff</p>
                    </div>
                  </div>
                  <div className="col-span-2">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 border border-green-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5 animate-pulse"></span>
                      Online
                    </span>
                  </div>
                  <div className="col-span-2 text-sm text-text-body">2h ago</div>
                  <div className="col-span-2">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-primary w-[65%] rounded-full shadow-sm"></div>
                      </div>
                      <span className="text-xs font-bold text-primary">65%</span>
                    </div>
                  </div>
                  <div className="col-span-2 flex justify-end">
                    <div className="action-buttons flex items-center gap-2">
                      <button className="size-8 flex items-center justify-center rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors hover:shadow-md hover:scale-105" title="Challenge [C]">
                        <span className="material-symbols-outlined text-[18px]">swords</span>
                      </button>
                      <button className="size-8 flex items-center justify-center rounded-lg bg-gray-100 text-text-body hover:bg-white hover:text-text-main hover:shadow-md hover:border hover:border-border transition-all" title="Message">
                        <span className="material-symbols-outlined text-[18px]">chat_bubble</span>
                      </button>
                      <button className="size-8 flex items-center justify-center rounded-lg bg-gray-100 text-text-body hover:bg-accent hover:text-white hover:shadow-md transition-all" title="Block">
                        <span className="material-symbols-outlined text-[18px]">block</span>
                      </button>
                    </div>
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

export default SocialHubScreen;
