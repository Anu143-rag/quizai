import React from 'react';
import { Link } from 'react-router-dom';

const LeaderboardScreen = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-[#111318] dark:text-gray-100 font-display overflow-hidden h-screen flex flex-col antialiased">
      {/* Top Navigation */}
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#f0f2f4] dark:border-gray-800 bg-surface-light dark:bg-surface-dark px-6 py-3 shrink-0 z-20">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-4">
            <div className="size-8 text-primary">
              <svg className="w-full h-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M13.8261 30.5736C16.7203 29.8826 20.2244 29.4783 24 29.4783C27.7756 29.4783 31.2797 29.8826 34.1739 30.5736C36.9144 31.2278 39.9967 32.7669 41.3563 33.8352L24.8486 7.36089C24.4571 6.73303 23.5429 6.73303 23.1514 7.36089L6.64374 33.8352C8.00331 32.7669 11.0856 31.2278 13.8261 30.5736Z" fill="currentColor"></path>
                <path clipRule="evenodd" d="M39.998 35.764C39.9944 35.7463 39.9875 35.7155 39.9748 35.6706C39.9436 35.5601 39.8949 35.4259 39.8346 35.2825C39.8168 35.2403 39.7989 35.1993 39.7813 35.1602C38.5103 34.2887 35.9788 33.0607 33.7095 32.5189C30.9875 31.8691 27.6413 31.4783 24 31.4783C20.3587 31.4783 17.0125 31.8691 14.2905 32.5189C12.0012 33.0654 9.44505 34.3104 8.18538 35.1832C8.17384 35.2075 8.16216 35.233 8.15052 35.2592C8.09919 35.3751 8.05721 35.4886 8.02977 35.589C8.00356 35.6848 8.00039 35.7333 8.00004 35.7388C8.00004 35.739 8 35.7393 8.00004 35.7388C8.00004 35.7641 8.0104 36.0767 8.68485 36.6314C9.34546 37.1746 10.4222 37.7531 11.9291 38.2772C14.9242 39.319 19.1919 40 24 40C28.8081 40 33.0758 39.319 36.0709 38.2772C37.5778 37.7531 38.6545 37.1746 39.3151 36.6314C39.9006 36.1499 39.9857 35.8511 39.998 35.764ZM4.95178 32.7688L21.4543 6.30267C22.6288 4.4191 25.3712 4.41909 26.5457 6.30267L43.0534 32.777C43.0709 32.8052 43.0878 32.8338 43.104 32.8629L41.3563 33.8352C43.104 32.8629 43.1038 32.8626 43.104 32.8629L43.1051 32.865L43.1065 32.8675L43.1101 32.8739L43.1199 32.8918C43.1276 32.906 43.1377 32.9246 43.1497 32.9473C43.1738 32.9925 43.2062 33.0545 43.244 33.1299C43.319 33.2792 43.4196 33.489 43.5217 33.7317C43.6901 34.1321 44 34.9311 44 35.7391C44 37.4427 43.003 38.7775 41.8558 39.7209C40.6947 40.6757 39.1354 41.4464 37.385 42.0552C33.8654 43.2794 29.133 44 24 44C18.867 44 14.1346 43.2794 10.615 42.0552C8.86463 41.4464 7.30529 40.6757 6.14419 39.7209C4.99695 38.7775 3.99999 37.4427 3.99999 35.7391C3.99999 34.8725 4.29264 34.0922 4.49321 33.6393C4.60375 33.3898 4.71348 33.1804 4.79687 33.0311C4.83898 32.9556 4.87547 32.8935 4.9035 32.8471C4.91754 32.8238 4.92954 32.8043 4.93916 32.7889L4.94662 32.777L4.95178 32.7688ZM35.9868 29.004L24 9.77997L12.0131 29.004C12.4661 28.8609 12.9179 28.7342 13.3617 28.6282C16.4281 27.8961 20.0901 27.4783 24 27.4783C27.9099 27.4783 31.5719 27.8961 34.6383 28.6282C35.082 28.7342 35.5339 28.8609 35.9868 29.004Z" fill="currentColor" fillRule="evenodd"></path>
              </svg>
            </div>
            <h2 className="text-xl font-bold leading-tight tracking-[-0.015em] text-[#111318] dark:text-white">QuizWar</h2>
          </div>
          <label className="flex flex-col min-w-40 !h-10 max-w-64 group">
            <div className="flex w-full flex-1 items-stretch rounded-xl h-full bg-[#f0f2f4] dark:bg-gray-800 transition-all focus-within:ring-2 focus-within:ring-primary/20">
              <div className="text-[#616f89] dark:text-gray-400 flex border-none items-center justify-center pl-4 rounded-l-xl border-r-0">
                <span className="material-symbols-outlined text-[20px]">search</span>
              </div>
              <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-[#111318] dark:text-white focus:outline-0 focus:ring-0 border-none bg-transparent focus:border-none h-full placeholder:text-[#616f89] px-4 rounded-l-none border-l-0 pl-2 text-sm font-normal leading-normal" placeholder="Search players..." value="" />
              <div className="flex items-center pr-2">
                <kbd className="hidden group-hover:flex items-center justify-center h-6 w-6 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-xs text-gray-500 dark:text-gray-300 font-sans shadow-sm transition-opacity duration-200">/</kbd>
              </div>
            </div>
          </label>
        </div>
        <div className="flex flex-1 justify-end gap-6">
          <div className="flex items-center gap-4">
            <button className="relative hover-lift flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 bg-[#f0f2f4] dark:bg-gray-800 text-[#111318] dark:text-white gap-2 text-sm font-bold leading-normal tracking-[0.015em] min-w-0 px-2.5 transition-colors hover:bg-gray-200 dark:hover:bg-gray-700">
              <span className="material-symbols-outlined text-[20px]">notifications</span>
              <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-red-500 border border-white dark:border-gray-800"></span>
            </button>
            <button className="hover-lift flex cursor-pointer items-center justify-between gap-3 overflow-hidden rounded-xl h-10 px-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm font-bold leading-normal transition-colors hover:border-primary/50">
              <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-lg size-8 ml-1" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD94_LJtlHW4dpzQ1ls4ClkdQ5QRr_2ZMtKI4bRplbtrMsmlGFaajvmorX0Q7tKtt91AxdSescaMICLauuIANUUmBTR78IJd3L23bTFf-gXJxVuMlGpd1Cnw3XJ-BPyOEa3mSn0aQTFhJsZRTyEOK_KgtPEJrHmIkIjZuvN9H1g9lssySREnmCqTXWrBeecq8tzrUi7DhNFEGjZaj_AEi8wRS9oVOqrme0M_t7t1wtj7oy_hZaDDGyfvDhw5ljpXQjZZNEdaGUig8I')" }}></div>
              <span className="truncate mr-2 dark:text-white">ProGamer99</span>
              <span className="material-symbols-outlined text-[18px] mr-1 text-gray-400">expand_more</span>
            </button>
          </div>
        </div>
      </header>
      {/* Holy Grail Layout Container */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Left Sidebar (Nav) */}
        <aside className="hidden md:flex flex-col w-[260px] bg-surface-light dark:bg-surface-dark border-r border-[#f0f2f4] dark:border-gray-800 h-full p-4 overflow-y-auto shrink-0 z-10">
          <div className="flex flex-col gap-6">
            {/* User Summary */}
            <div className="flex gap-3 p-3 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-transparent hover:border-gray-200 dark:hover:border-gray-700 transition-colors cursor-pointer group">
              <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-xl size-12 shadow-sm group-hover:scale-105 transition-transform" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCTu5qRWJTl3EoCNRNFpFYpj4rq1Jo99q8cHL8yKQqdFg3WUiKzaL4iLCP5UFfVDwPAv8qQn9FaCWkGD2sFiKVVs_xO_DwmPqFJ-FdQvaW7qKrlNtmWwfmQn3A8S85gnQYlxFLvdVIoDcx6OvpT-eBERBVFvYaxx6h1I2pWXMoO2ws5EdDJ-QanF7B8QTngRtlAFzPr-kzmcxkSzE-V70N5VsPkstnq6AcfoT1mDTy-RDJ_vgEAfczqFpc8Tj9Xu4ot_kcz2PBt3Hk')" }}></div>
              <div className="flex flex-col justify-center">
                <h1 className="text-[#111318] dark:text-white text-base font-bold leading-tight">ProGamer99</h1>
                <p className="text-[#616f89] dark:text-gray-400 text-xs font-medium bg-gray-200 dark:bg-gray-700 px-2 py-0.5 rounded-md w-fit mt-1">Lvl 24</p>
              </div>
            </div>
            <nav className="flex flex-col gap-2">
              <Link className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all hover:scale-[1.02] text-[#616f89] dark:text-gray-400 hover:text-[#111318] dark:hover:text-white group" to="/">
                <span className="material-symbols-outlined group-hover:text-primary transition-colors">home</span>
                <span className="text-sm font-medium">Home</span>
              </Link>
              <Link className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-primary text-white shadow-lg shadow-primary/30 transition-all hover:scale-[1.02] hover:shadow-primary/50" to="/">
                <span className="material-symbols-outlined fill-current">leaderboard</span>
                <span className="text-sm font-bold">Leaderboard</span>
              </Link>
              <Link className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all hover:scale-[1.02] text-[#616f89] dark:text-gray-400 hover:text-[#111318] dark:hover:text-white group" to="/">
                <span className="material-symbols-outlined group-hover:text-primary transition-colors">sports_esports</span>
                <span className="text-sm font-medium">Play</span>
              </Link>
              <Link className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all hover:scale-[1.02] text-[#616f89] dark:text-gray-400 hover:text-[#111318] dark:hover:text-white group" to="/">
                <span className="material-symbols-outlined group-hover:text-primary transition-colors">group</span>
                <span className="text-sm font-medium">Friends</span>
                <span className="ml-auto bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">2</span>
              </Link>
              <Link className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all hover:scale-[1.02] text-[#616f89] dark:text-gray-400 hover:text-[#111318] dark:hover:text-white group" to="/">
                <span className="material-symbols-outlined group-hover:text-primary transition-colors">shopping_bag</span>
                <span className="text-sm font-medium">Store</span>
              </Link>
            </nav>
            <div className="mt-auto pt-6 border-t border-gray-100 dark:border-gray-800">
              <Link className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all hover:scale-[1.02] text-[#616f89] dark:text-gray-400 hover:text-[#111318] dark:hover:text-white group" to="/">
                <span className="material-symbols-outlined group-hover:text-primary transition-colors">settings</span>
                <span className="text-sm font-medium">Settings</span>
              </Link>
            </div>
          </div>
        </aside>
        {/* Main Content (Scrollable) */}
        <main className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark scroll-smooth relative">
          <div className="px-6 py-8 md:px-12 md:py-10 max-w-6xl mx-auto flex flex-col gap-8 min-h-full">
            {/* Page Title */}
            <div className="text-center md:text-left flex justify-between items-end">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-[#111318] dark:text-white mb-2">Global Leaderboard</h1>
                <p className="text-[#616f89] dark:text-gray-400">Rise through the ranks and claim your victory.</p>
              </div>
              <div className="hidden md:flex gap-2">
                <div className="flex items-center space-x-1 bg-white dark:bg-surface-dark rounded-lg p-1 border border-gray-200 dark:border-gray-700 shadow-sm">
                  <button className="px-3 py-1.5 rounded-md bg-gray-100 dark:bg-gray-700 text-xs font-semibold text-gray-800 dark:text-white shadow-sm">All Time</button>
                  <button className="px-3 py-1.5 rounded-md text-xs font-medium text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">Weekly</button>
                  <button className="px-3 py-1.5 rounded-md text-xs font-medium text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">Daily</button>
                </div>
              </div>
            </div>
            {/* Podium Section (Top 3) */}
            <div className="relative w-full flex justify-center items-end h-[360px] md:h-[400px] mb-8 pt-10 perspective-1000">
              {/* Rank 2 (Silver) */}
              <div className="relative flex flex-col items-center justify-end z-10 -mr-4 md:-mr-8 group cursor-pointer hover-lift">
                <div className="relative mb-4">
                  <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-gradient-to-br from-gray-200 to-gray-400 p-[3px] shadow-lg transform rotate-[-3deg] group-hover:rotate-0 transition-all duration-300">
                    <div className="w-full h-full rounded-[13px] bg-white dark:bg-gray-800 overflow-hidden">
                      <img alt="Rank 2 player avatar abstract" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqHtjmTKO87QyBOZkRRqZRJwaTZ5Doa4DeC1XR1Fy779aThP5ZiJozj3MusMfLTvLRotiPkyBR04iEgEsD-TvHy-aDLLhfUZzBdY-vNCafs9qQCgsA5tcJSgku9gj_xL8a4eSGlXmXco-5bU9hyGkkMJSfYRY_ZTX2zMZifZ8lIty_3aLnQFHcKlxP06WFDbQqBriIGCdMYW4WnVa2qcxJ-mfBR_lfeR_GiEwqc1sMBTCvAweDJ53kq5PdkIaEti8iAHhdwQmBqFw" />
                    </div>
                  </div>
                  <div className="absolute -top-3 -right-3 bg-gray-300 text-gray-800 w-8 h-8 rounded-full flex items-center justify-center font-bold border-2 border-white dark:border-gray-900 shadow-sm z-20">2</div>
                </div>
                <div className="flex flex-col items-center mb-3">
                  <span className="font-bold text-gray-800 dark:text-white text-lg">MysticOwl</span>
                  <span className="text-sm text-primary font-bold tabular-nums">14,200 XP</span>
                </div>
                <div className="w-28 md:w-40 h-32 md:h-48 bg-gradient-to-t from-gray-300 via-gray-200 to-white dark:from-gray-700 dark:via-gray-600 dark:to-gray-500 rounded-t-2xl shadow-xl flex flex-col justify-start pt-4 items-center border-t border-white/50">
                  <span className="material-symbols-outlined text-gray-400 text-4xl opacity-50">emoji_events</span>
                </div>
              </div>
              {/* Rank 1 (Gold) */}
              <div className="relative flex flex-col items-center justify-end z-20 mb-6 group cursor-pointer hover-lift">
                <div className="relative mb-6">
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-yellow-500 animate-bounce">
                    <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>crown</span>
                  </div>
                  <div className="w-28 h-28 md:w-32 md:h-32 rounded-2xl bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-600 p-[4px] shadow-2xl shadow-yellow-400/30 transform group-hover:scale-105 transition-transform">
                    <div className="w-full h-full rounded-[12px] bg-white dark:bg-gray-800 overflow-hidden">
                      <img alt="Rank 1 player avatar, king of trivia" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlEiLw8YVoWQN8sem8r1CbXIWEzlcTGnfNh2MU6-8E6cMSZSpk1WlQbAFbdTHTL5WFH_B580gpGGwi5mn3RE2Qrx79KyX6fkro0pChzNDMiVHOd-1bpwurcy26VI9SzZjjcKjq3jRkZ9kSXNnKMaivUZ326J0WfaY7_HlpgztXiZUKSnYqsNk6TzW3r_q6YJV38zNlrRVtJ4r8MGAX8To3xMout2WK00xc-PPpPYgo8eaaM_XM2HE5rdZ4MQ21_cPY1_HQrE7vFl8" />
                    </div>
                  </div>
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-yellow-400 text-yellow-900 w-10 h-10 rounded-full flex items-center justify-center font-black text-lg border-4 border-white dark:border-gray-900 shadow-lg z-20">1</div>
                </div>
                <div className="flex flex-col items-center mb-3">
                  <span className="font-bold text-gray-900 dark:text-white text-xl">QuizMasterX</span>
                  <span className="text-base text-primary font-bold tabular-nums">15,400 XP</span>
                  <span className="text-xs font-semibold text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30 dark:text-yellow-400 px-2 py-0.5 rounded-md mt-1">King of Trivia</span>
                </div>
                <div className="w-32 md:w-48 h-44 md:h-60 bg-gradient-to-t from-primary-dark via-primary to-blue-400 rounded-t-2xl shadow-2xl shadow-primary/20 flex flex-col justify-start pt-6 items-center border-t border-white/30 relative overflow-hidden">
                  {/* Decorative gloss */}
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none"></div>
                  <span className="material-symbols-outlined text-white text-5xl opacity-80" style={{ fontVariationSettings: "'FILL' 1" }}>emoji_events</span>
                </div>
              </div>
              {/* Rank 3 (Bronze) */}
              <div className="relative flex flex-col items-center justify-end z-10 -ml-4 md:-ml-8 group cursor-pointer hover-lift">
                <div className="relative mb-4">
                  <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-gradient-to-br from-orange-300 to-orange-600 p-[3px] shadow-lg transform rotate-[3deg] group-hover:rotate-0 transition-all duration-300">
                    <div className="w-full h-full rounded-[13px] bg-white dark:bg-gray-800 overflow-hidden">
                      <img alt="Rank 3 player avatar abstract" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZhsq7jR1iF21nB-Kmg2PsY8WdeI2K5x9NAeR0t2AbOgKVTHY2k-ubgfL2J5otj9i-95cYcu_wIfj4Bh3UZiIrG9HVqm9KbAcIQF6VQTJkxosZSXGYcZdY2i4MGADJ-AePGahgnFzLiW_3RO15shiMEDUUHnGHb-twClqBpGwxqz5B8T_brTUC1FVKwH_WAmpLIvnN0T95jUF9czJP_oBRLtd39Rhvp1myNhZzQYRdNjc6uFDx711WYYjrfTKHm6aoDhUzGazd-v4" />
                    </div>
                  </div>
                  <div className="absolute -top-3 -left-3 bg-orange-300 text-orange-900 w-8 h-8 rounded-full flex items-center justify-center font-bold border-2 border-white dark:border-gray-900 shadow-sm z-20">3</div>
                </div>
                <div className="flex flex-col items-center mb-3">
                  <span className="font-bold text-gray-800 dark:text-white text-lg">BrainiacJane</span>
                  <span className="text-sm text-primary font-bold tabular-nums">13,900 XP</span>
                </div>
                <div className="w-28 md:w-40 h-24 md:h-36 bg-gradient-to-t from-orange-200 via-orange-100 to-white dark:from-orange-900 dark:via-orange-800 dark:to-orange-700 rounded-t-2xl shadow-xl flex flex-col justify-start pt-4 items-center border-t border-white/50">
                  <span className="material-symbols-outlined text-orange-400 dark:text-orange-300 text-4xl opacity-50">emoji_events</span>
                </div>
              </div>
            </div>
            {/* Leaderboard Table */}
            <div className="bg-white dark:bg-surface-dark rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden flex-1 flex flex-col">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 text-[#616f89] dark:text-gray-400 text-xs uppercase tracking-wider font-semibold">
                      <th className="px-6 py-4 sticky top-0 backdrop-blur-md z-10">Rank</th>
                      <th className="px-6 py-4 sticky top-0 backdrop-blur-md z-10 w-full">Player</th>
                      <th className="px-6 py-4 sticky top-0 backdrop-blur-md z-10 text-center">Win Rate</th>
                      <th className="px-6 py-4 sticky top-0 backdrop-blur-md z-10 text-right">Matches</th>
                      <th className="px-6 py-4 sticky top-0 backdrop-blur-md z-10 text-right">Score</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50 dark:divide-gray-800 text-sm">
                    {/* Rows */}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default LeaderboardScreen;
