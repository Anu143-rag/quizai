import React from 'react';

const LoginScreen = () => {
  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-slate-900 dark:text-white h-screen overflow-hidden selection:bg-primary selection:text-white">
      <div className="flex flex-col lg:flex-row h-full w-full">
        {/* Left Panel: Immersive 3D Brand Loop */}
        <div className="relative hidden lg:flex flex-col w-1/2 h-full overflow-hidden bg-slate-900">
          {/* ... (left panel content from HTML) ... */}
        </div>
        {/* Right Panel: Login Form */}
        <div className="flex flex-1 flex-col items-center justify-center relative w-full lg:w-1/2 h-full bg-background-light dark:bg-background-dark p-6">
          {/* ... (right panel content from HTML) ... */}
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
