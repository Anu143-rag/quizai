import React from 'react';
import { Link } from 'react-router-dom';

const GameModeScreen = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-[#111318] flex flex-col h-screen overflow-hidden">
      {/* Top Navigation */}
      <header className="flex-none flex items-center justify-between whitespace-nowrap border-b border-solid border-[#e5e7eb] bg-white px-6 py-3 z-20">
        <div className="flex items-center gap-4 text-[#111318]">
          <div className="size-8 text-primary">
            <span className="material-symbols-outlined text-[32px]">bolt</span>
          </div>
          <h2 className="text-[#111318] text-xl font-bold leading-tight tracking-tight">QuizWar</h2>
        </div>
        <div className="flex items-center gap-8">
          <nav className="hidden md:flex items-center gap-9">
            <Link className="text-primary font-bold text-sm leading-normal border-b-2 border-primary pb-0.5" to="/">Play</Link>
            <Link className="text-[#616f89] hover:text-[#111318] text-sm font-medium leading-normal transition-colors" to="/">Shop</Link>
            <Link className="text-[#616f89] hover:text-[#111318] text-sm font-medium leading-normal transition-colors" to="/">Leaderboard</Link>
          </nav>
          <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-[#111318]">PlayerOne</p>
              <p className="text-[10px] text-[#616f89]">Lvl 42</p>
            </div>
            <div className="bg-center bg-no-repeat bg-cover rounded-full size-10 ring-2 ring-gray-100 cursor-pointer" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBWz_nFPnEbSVrsuVRf6dhMQjR9mMlCPDhoGbwxxE9ZazqlTaj0Tmt6VIYT9rIJB6P6Uwv-2CfTJPMxtwEKFNRWFr0NErMtpBd9bW-JUePWgbKY04J8RHG5paJFo5HFy4kzigNpYBZuvtBFEDZbRKEs35Y_de4jWWDHHIcALsf7PIHn1QTevlk1SIfON0KBvej5gY7_xN4aKWY8QTatWmgapqulBlFei8xZkBwjl4LI4pWL1gcGL1kHoKk1a7rZS7BpmTEuexoHCHI')" }}></div>
          </div>
        </div>
      </header>
      {/* Holy Grail Main Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar: Quests */}
        <aside className="w-80 hidden lg:flex flex-col bg-white border-r border-[#e5e7eb] z-10">
          <div className="p-6 border-b border-[#f0f2f4]">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <span className="material-symbols-outlined text-yellow-500">emoji_events</span>
              Daily Quests
            </h3>
          </div>
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
            {/* Quest Item 1 */}
            <div className="flex items-center gap-4 bg-white p-3 rounded-xl border border-[#f0f2f4] hover:border-primary/20 transition-colors shadow-sm">
              <div className="text-[#111318] flex items-center justify-center rounded-lg bg-[#f0f2f4] shrink-0 size-10">
                <span className="material-symbols-outlined text-[20px]">swords</span>
              </div>
              <div className="flex flex-col flex-1">
                <p className="text-[#111318] text-sm font-semibold line-clamp-1">Gladiator</p>
                <p className="text-[#616f89] text-xs font-normal line-clamp-1">Win 3 Duels</p>
              </div>
              <div className="shrink-0 flex flex-col items-end gap-1">
                <span className="text-[10px] font-bold text-primary">1/3</span>
                <div className="w-12 h-1 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-1/3"></div>
                </div>
              </div>
            </div>
            {/* Quest Item 2 */}
            <div className="flex items-center gap-4 bg-white p-3 rounded-xl border border-[#f0f2f4] hover:border-primary/20 transition-colors shadow-sm">
              <div className="text-[#111318] flex items-center justify-center rounded-lg bg-[#f0f2f4] shrink-0 size-10">
                <span className="material-symbols-outlined text-[20px]">timer</span>
              </div>
              <div className="flex flex-col flex-1">
                <p className="text-[#111318] text-sm font-semibold line-clamp-1">Speedster</p>
                <p className="text-[#616f89] text-xs font-normal line-clamp-1">Complete 5 Time Attacks</p>
              </div>
              <div className="shrink-0 flex flex-col items-end gap-1">
                <span className="text-[10px] font-bold text-green-600">Done</span>
                <div className="w-12 h-1 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 w-full"></div>
                </div>
              </div>
            </div>
            {/* Quest Item 3 */}
            <div className="flex items-center gap-4 bg-white p-3 rounded-xl border border-[#f0f2f4] hover:border-primary/20 transition-colors shadow-sm opacity-60">
              <div className="text-[#111318] flex items-center justify-center rounded-lg bg-[#f0f2f4] shrink-0 size-10">
                <span className="material-symbols-outlined text-[20px]">group</span>
              </div>
              <div className="flex flex-col flex-1">
                <p className="text-[#111318] text-sm font-semibold line-clamp-1">Team Spirit</p>
                <p className="text-[#616f89] text-xs font-normal line-clamp-1">Play 1 Squad Match</p>
              </div>
              <div className="shrink-0 flex flex-col items-end gap-1">
                <span className="text-[10px] font-bold text-[#616f89]">0/1</span>
                <div className="w-12 h-1 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-0"></div>
                </div>
              </div>
            </div>
          </div>
          <div className="p-4 border-t border-[#f0f2f4]">
            <button className="w-full py-2.5 rounded-lg bg-[#f0f2f4] text-[#111318] text-sm font-semibold hover:bg-[#e1e4e8] transition-colors">
              View All Quests
            </button>
          </div>
        </aside>
        {/* Center Stage: Tarot Cards */}
        <main className="flex-1 relative flex flex-col overflow-hidden">
          <div className="flex-1 flex flex-col items-center justify-center p-6 md:p-12 overflow-y-auto">
            <div className="mb-8 text-center">
              <h1 className="text-3xl font-extrabold text-[#111318] tracking-tight mb-2">Choose Your Arena</h1>
              <p className="text-[#616f89] text-sm">Select a game mode to start your battle.</p>
            </div>
            <div className="flex flex-col md:flex-row gap-6 w-full max-w-6xl h-[600px] items-stretch perspective-1000">
              {/* Card 1: Solo */}
              <div className="game-card group relative flex-1 bg-white rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl hover:scale-[1.02] hover:flex-[1.5] border border-[#f0f2f4]">
                {/* Background Image */}
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBsR652dA5lSaDsQBrzzGfcYEEwGK7UXva6aEoGUnSnGa_YIJABqDRxr0R8UsyKcEILxlYiQvOm96CTMd6xPDbfBHy8-VYL2Rme2OgDzC023b-v0l6tCK78GxufcUKuhuqb1niRvISIJWvoykYyG3ip3wZSZwTmaD0Pc1gVvcwTG1qV2YXJvKjgXlQAi8WnlXgSNQzlwSc5tRKEAoNXlYgBQD4y-1AGEeXkbgV3s7sTnNFZXEBRAJijfe6Y6bAJ1ZyMUXkModWxYHI')" }}>
                </div>
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/80"></div>
                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="transform transition-transform duration-300 group-hover:-translate-y-2">
                    <div className="size-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-4 text-white border border-white/10">
                      <span className="material-symbols-outlined text-3xl">timer</span>
                    </div>
                    <h3 className="text-white text-3xl font-bold mb-1">Solo</h3>
                    <p className="text-gray-300 text-sm font-medium mb-4 opacity-80 group-hover:opacity-100 transition-opacity">Time Attack Mode</p>
                    <p className="text-gray-400 text-xs max-w-[200px] opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 hidden md:block">
                      Race against the clock to answer as many questions as possible.
                    </p>
                  </div>
                </div>
                {/* Keycap Hint */}
                <div className="absolute bottom-6 right-6 hidden md:block">
                  <div className="keycap bg-white text-[#111318] px-3 py-1.5 rounded-lg text-xs font-bold font-mono border border-b-4 border-gray-200">
                    [1]
                  </div>
                </div>
                {/* Hover Border Effect */}
                <div className="absolute inset-0 border-4 border-transparent group-hover:border-primary/50 rounded-3xl transition-colors pointer-events-none"></div>
              </div>
              {/* Card 2: Duel (Highlighted) */}
              <div className="game-card group relative flex-1 md:flex-[1.2] bg-white rounded-3xl overflow-hidden cursor-pointer shadow-xl hover:shadow-2xl hover:scale-[1.02] hover:flex-[1.5] border border-primary/20 ring-4 ring-primary/5">
                {/* Background Image */}
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD6zOe2pwJ7FA7kYSpa46PsSqvXQUrFw_JbtdqwCfu-Io22mD_zqdNwHXeaIYEzXfkPBfY2b0J33AD_5np4Hz-DpMiCkxlOtD225SIKN2Pt2g2fsXZ6WU2xHtoZWZHFetgK9C3NopSOM2W1Knjz-w1J6d2NPdNRYYS4rzmh_ghF_CBgUL-ERDepiXRXnQyMepSYK3vAu0GiOookpda6UstiyqKE8O-v5X-vBOjOSNkkJI7nYKoeff9wCErQjapD4GytYwYQgkk0pDQ')" }}>
                </div>
                {/* Pseudo-video element (using opacity for demo) */}
                <div className="video-bg absolute inset-0 bg-black/40 opacity-0 transition-opacity duration-500 bg-cover bg-center mix-blend-overlay" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCOqKFns3MyB3iIk7vLeuuPescPWmftG2EGGWXEob5fK4h0h5L3CGCimvS77rjNSKEeSpfCHUTgnnpOo97gkkI7fkJVO5uenL8eRV2BJ0MyoWt137i0D1wDbzcu2Endt_nIUl0MlhlrRSNncew7zChv1aq8ChooHWCLB2OROOlpmKEFWkIW5F-NQ7H4h8faUu1ZgzeEtULJAIAbtpmFFqUcSQIGeEoHR7Oo9Pdvq2f2Iubql16Ikbb-Keyef3D__EZrIS_3VQ6tvRQ')" }}>
                </div>
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-black/20 to-black/90"></div>
                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="transform transition-transform duration-300 group-hover:-translate-y-2">
                    <div className="size-14 rounded-2xl bg-primary text-white flex items-center justify-center mb-4 shadow-lg shadow-primary/30">
                      <span className="material-symbols-outlined text-4xl">swords</span>
                    </div>
                    <h3 className="text-white text-4xl font-extrabold mb-1">Duel</h3>
                    <p className="text-primary-200 text-base font-medium mb-4 group-hover:text-white transition-colors">1v1 Arena</p>
                    <button className="mt-2 bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-full font-bold text-sm opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 shadow-lg shadow-primary/20">
                      Find Match
                    </button>
                  </div>
                </div>
                {/* Keycap Hint */}
                <div className="absolute bottom-6 right-6 hidden md:block">
                  <div className="keycap bg-white text-primary px-3 py-1.5 rounded-lg text-xs font-bold font-mono border border-b-4 border-primary/20">
                    [2]
                  </div>
                </div>
                {/* Hover Border Effect */}
                <div className="absolute inset-0 border-4 border-primary/30 group-hover:border-primary rounded-3xl transition-colors pointer-events-none"></div>
              </div>
              {/* Card 3: Squad */}
              <div className="game-card group relative flex-1 bg-white rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl hover:scale-[1.02] hover:flex-[1.5] border border-[#f0f2f4]">
                {/* Background Image */}
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCPOeVjmZ50KImkkJUc-Lyp4ooNGDeNmLSJjaz3V6Kcir6hoiTNnG3aJJZ8j6oIQ6AD2PWroZcLn_gIpvGPEQNbMH5O6hex1b2eghT_kBy8X9ed19JX9azPm9axRCxbgmkurzQ5d5D1dxUDGHXn_BnvbNvFSWnYLTm3QAIsyFKrp6vVvJqb9krVQaw83BdFgjd7YZfLki2VNfRdn-0tGF2POMz9Wap3i-cECcBZB5rLaPCyPg-lpZvUyfu_SNDhY8GvHsQYYZlFWsQ')" }}>
                </div>
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/80"></div>
                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="transform transition-transform duration-300 group-hover:-translate-y-2">
                    <div className="size-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-4 text-white border border-white/10">
                      <span className="material-symbols-outlined text-3xl">diversity_3</span>
                    </div>
                    <h3 className="text-white text-3xl font-bold mb-1">Squad</h3>
                    <p className="text-gray-300 text-sm font-medium mb-4 opacity-80 group-hover:opacity-100 transition-opacity">Team Battle</p>
                    <p className="text-gray-400 text-xs max-w-[200px] opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 hidden md:block">
                      Join forces with friends and dominate the leaderboard together.
                    </p>
                  </div>
                </div>
                {/* Keycap Hint */}
                <div className="absolute bottom-6 right-6 hidden md:block">
                  <div className="keycap bg-white text-[#111318] px-3 py-1.5 rounded-lg text-xs font-bold font-mono border border-b-4 border-gray-200">
                    [3]
                  </div>
                </div>
                {/* Hover Border Effect */}
                <div className="absolute inset-0 border-4 border-transparent group-hover:border-primary/50 rounded-3xl transition-colors pointer-events-none"></div>
              </div>
            </div>
          </div>
          {/* Footer Status Bar */}
          <div className="flex-none bg-white border-t border-[#e5e7eb] px-6 py-2 flex justify-between items-center text-xs text-[#616f89]">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5"><div className="size-2 rounded-full bg-green-500"></div> US-East-1 (24ms)</span>
              <span>v2.4.1</span>
            </div>
            <div className="flex gap-4">
              <button className="hover:text-primary">Terms</button>
              <button className="hover:text-primary">Privacy</button>
              <button className="hover:text-primary">Support</button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default GameModeScreen;
