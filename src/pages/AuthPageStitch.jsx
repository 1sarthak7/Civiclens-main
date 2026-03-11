import React from 'react';

const AuthPage = () => {
  const html = `<div class="flex min-h-screen w-full">
<!-- Left Side: Illustration/Photo -->
<div class="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-primary">
<div class="absolute inset-0 opacity-40 bg-gradient-to-br from-primary to-slate-900 z-10"></div>
<div class="absolute inset-0 z-0 bg-cover bg-center" data-alt="Modern clean sustainable city street with trees and sunlight" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuA9Lzs6zyhYcNZWgFiGPkd-txA8zaiQ0W_w9365IElVF2wRVv0H2yXEQ9v49m0swpbYULPEhMab3UBZ1uUhweY7q4M4GSfvnr5Y0UTFhAKC0gu9xk5tWjz_V6BFoNpMHUdYZ7ZIBFx1w3TrIkrSIee-BO_BhDdUXjPD4hNhLHGPzib-y1tljPkuH1Npmp1U_YPk37qXk2TlhJZmpmdMUeOH-kjICkWRHSk6l_29eVXU6yPDgWZ6-2aCxTTuCP69c90SiJN0krlwQPE');"></div>
<div class="relative z-20 flex flex-col justify-between p-12 text-white h-full">
<a class="flex items-center gap-2 hover:opacity-80 transition-opacity" href="{{DATA:SCREEN:SCREEN_3}}">
<span class="material-symbols-outlined text-4xl">database</span>
<h1 class="text-2xl font-bold tracking-tight">CivicLens</h1>
</a>
<div class="max-w-md">
<h2 class="text-5xl font-black leading-tight mb-6">Empowering communities for a better city.</h2>
<p class="text-lg opacity-90 leading-relaxed">Join thousands of citizens and city authorities working together to report issues, track improvements, and build sustainable urban environments.</p>
</div>
<div class="flex gap-4">
<div class="flex -space-x-3">
<div class="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden" data-alt="User avatar profile picture small">
<img alt="User 1" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRY4ueGIrEQ2l9QaFuCrsm8fw7FumatrewKf6C0WzABga778NOnu614x3E_4xVxAaYls2CtlKxdKJK7Sr0ugnvkt535aunL9KXPZX58qYyJzzMgk8fKxHuIWC4rU229kXpxwlm0g8qsikgf5yZiPeu6QQCBGmE8LzIJvUKpbnxpLkSypTh_aoiU5C_J1tNkGO6addhp8c4PBhxvD-aT0C1KiMcZlkwIS-zRzWMeo9hd5mNK6rphhnHcXB0RXCfaTNIyKvz8FPXT9M"/>
</div>
<div class="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden" data-alt="User avatar profile picture small">
<img alt="User 2" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQIqmnGvcMscquDexycQSKLjYR3j6Riurq9Pj424lX_uFRNke-YffnXMKfy8nTg9AUNO5tSrJtxZgQs6YsqxuykEsQpbweYwWwpisrqMbBW6YJJO2ISJmQeOomf_QPJsUpJKJbgXHirphwFRyS5F2QQY2weL0KBJnLmDIBubvUkETN8FaJWU9MPhVHC6xYqNsy8Ia_IUhQKmppzp9OGKyYpJsu20zXcqUbVTsFOWtTxEJvyBtvtND_KRP-jLbg-Ub1Xb0OPGW8pxI"/>
</div>
<div class="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden" data-alt="User avatar profile picture small">
<img alt="User 3" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkGz2Kp3aqA_zIkcj--Yvwu3kmrHZVuTbtTi9HwccIioHcCqygXf0VP416OYOpFedvorgYOgYpGfIqQJxUAivP0_ej9dimS75Ot7BMKE0rhRRRc3Zn9FAL_SgduKrzGInEQAIDhApnYjyMTAt9xORRsnJMqWaPkd0yel4fx5JpwkU8W41t-f5pG9Pe0QsdtqnnNv2imlsHu8DHu91RBQMJt1OV7acckOXNSP8CvRGT01qcFvTdwy97A8tEws78yK9hXgC8iV934UU"/>
</div>
</div>
<p class="text-sm font-medium self-center">Joined by 12,000+ citizens this month</p>
</div>
</div>
</div>
<!-- Right Side: Auth Forms -->
<div class="w-full lg:w-1/2 flex flex-col justify-center items-center px-6 py-12 bg-background-light dark:bg-background-dark">
<div class="w-full max-w-md space-y-8">
<!-- Logo for mobile -->
<a class="lg:hidden flex items-center gap-2 mb-8 justify-center hover:opacity-80 transition-opacity" href="{{DATA:SCREEN:SCREEN_3}}">
<span class="material-symbols-outlined text-primary text-3xl">database</span>
<h1 class="text-xl font-bold tracking-tight text-slate-900 dark:text-white">CivicLens</h1>
</a>
<div class="space-y-2">
<h2 class="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Welcome back</h2>
<p class="text-slate-600 dark:text-slate-400">Please enter your details to sign in.</p>
</div>
<!-- User Role Selector -->
<div class="flex bg-slate-200 dark:bg-slate-800 p-1 rounded-xl">
<button class="flex-1 py-2 px-4 rounded-lg text-sm font-semibold transition-all bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white">
                        Citizen
                    </button>
<button class="flex-1 py-2 px-4 rounded-lg text-sm font-semibold transition-all text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">
                        Authority
                    </button>
</div>
<form action="{{DATA:SCREEN:SCREEN_4}}" class="space-y-5" method="POST">
<div>
<label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5" for="email">Email address</label>
<input autocomplete="email" class="block w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none" id="email" name="email" placeholder="name@example.com" required="" type="email"/>
</div>
<div>
<div class="flex items-center justify-between mb-1.5">
<label class="block text-sm font-medium text-slate-700 dark:text-slate-300" for="password">Password</label>
<a class="text-sm font-semibold text-primary hover:text-primary/80" href="#">Forgot password?</a>
</div>
<input autocomplete="current-password" class="block w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none" id="password" name="password" placeholder="••••••••" required="" type="password"/>
</div>
<div class="flex items-center">
<input class="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary" id="remember-me" name="remember-me" type="checkbox"/>
<label class="ml-2 block text-sm text-slate-700 dark:text-slate-300" for="remember-me">Remember me for 30 days</label>
</div>
<button class="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors" type="submit">
                        Sign in
                    </button>
</form>
<div class="relative">
<div aria-hidden="true" class="absolute inset-0 flex items-center">
<div class="w-full border-t border-slate-300 dark:border-slate-700"></div>
</div>
<div class="relative flex justify-center text-sm">
<span class="bg-background-light dark:bg-background-dark px-2 text-slate-500">Or continue with</span>
</div>
</div>
<div class="grid grid-cols-2 gap-4">
<button class="flex items-center justify-center gap-2 py-2.5 px-4 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors" onclick="window.location.href='#'">
<svg class="h-5 w-5" viewbox="0 0 24 24">
<path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
<path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
<path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
<path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
</svg>
<span class="text-sm font-semibold">Google</span>
</button>
<button class="flex items-center justify-center gap-2 py-2.5 px-4 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors" onclick="window.location.href='#'">
<span class="material-symbols-outlined text-primary text-[20px]">badge</span>
<span class="text-sm font-semibold">CivicID</span>
</button>
</div>
<p class="text-center text-sm text-slate-600 dark:text-slate-400">
                    Not a member? 
                    <a class="font-bold text-primary hover:text-primary/80" href="#">Create an account</a>
</p>
</div>
<div class="mt-auto pt-8 flex gap-6 text-xs text-slate-400">
<a class="hover:text-primary" href="#">Privacy Policy</a>
<a class="hover:text-primary" href="#">Terms of Service</a>
<a class="hover:text-primary" href="#">Help Center</a>
</div>
</div>
</div>`;
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
};

export default AuthPage;
