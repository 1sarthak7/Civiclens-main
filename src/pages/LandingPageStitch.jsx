import React from 'react';

const LandingPage = () => {
  const html = `<div class="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
<div class="layout-container flex h-full grow flex-col">
<!-- Navigation -->
<header class="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-800 px-6 md:px-20 py-4 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md sticky top-0 z-50">
<a class="flex items-center gap-3 text-primary" href="{{DATA:SCREEN:SCREEN_3}}">
<div class="size-8 flex items-center justify-center bg-primary rounded-lg text-white">
<span class="material-symbols-outlined">account_balance</span>
</div>
<h2 class="text-slate-900 dark:text-slate-100 text-xl font-bold leading-tight tracking-[-0.015em]">CivicLens</h2>
</a>
<div class="flex flex-1 justify-end gap-8 items-center">
<nav class="hidden md:flex items-center gap-8">
<a class="text-slate-700 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors" href="#solutions">Solutions</a>
<a class="text-slate-700 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors" href="#paradox">Paradox</a>
<a class="text-slate-700 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors" href="{{DATA:SCREEN:SCREEN_12}}">Rewards</a>
<a class="text-slate-700 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors" href="#about">About</a>
</nav>
<div class="flex items-center gap-4">
<a class="flex min-w-[120px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-5 bg-primary text-white text-sm font-bold hover:bg-primary/90 transition-all shadow-md" href="{{DATA:SCREEN:SCREEN_6}}"><span class="truncate">Get Started</span></a>
<div class="bg-slate-200 dark:bg-slate-700 rounded-full size-10 flex items-center justify-center text-slate-500" data-alt="User profile avatar placeholder">
<span class="material-symbols-outlined">person</span>
</div>
</div>
</div>
</header>
<main class="flex-1">
<!-- Hero Section -->
<div class="px-6 md:px-20 py-12 md:py-24 max-w-[1280px] mx-auto">
<div class="grid lg:grid-cols-2 gap-12 items-center">
<div class="flex flex-col gap-8 order-2 lg:order-1">
<div class="flex flex-col gap-4 text-left">
<span class="text-primary font-bold tracking-wider text-sm uppercase">Revolutionizing City Life</span>
<h1 class="text-slate-900 dark:text-slate-100 text-4xl md:text-6xl font-black leading-tight tracking-[-0.033em]">
                                    The Digital Pulse of Urban Governance
                                </h1>
<p class="text-slate-600 dark:text-slate-400 text-lg md:text-xl font-normal leading-relaxed max-w-[540px]">
                                    Bridging the gap between citizens and cities through data-driven collaboration, real-time engagement, and verified civic action.
                                </p>
</div>
<div class="flex flex-wrap gap-4">
<button class="flex min-w-[200px] cursor-pointer items-center justify-center rounded-lg h-14 px-8 bg-primary text-white text-base font-bold shadow-lg hover:scale-105 transition-transform">
<span class="truncate">Active Civic Partners</span>
</button>
<a class="flex min-w-[180px] cursor-pointer items-center justify-center rounded-lg h-14 px-8 border-2 border-primary text-primary text-base font-bold hover:bg-primary/5 transition-all" href="#paradox"><span class="truncate">Learn More</span></a>
</div>
</div>
<div class="order-1 lg:order-2">
<div class="w-full aspect-square md:aspect-video lg:aspect-square bg-slate-200 dark:bg-slate-800 rounded-2xl overflow-hidden shadow-2xl relative" data-alt="Aerial view of a smart city with data visualization overlays">
<img alt="Smart City Infrastructure" class="w-full h-full object-cover mix-blend-overlay opacity-80" data-alt="Futuristic glowing city grid network pattern" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0n-h_PbN8QV6eVDek6BqxRjQuw3BghguKVAZqa77tLcSlvRwJqPA2nLjB3H02zffl-fNfh-2q7AngaByLPJ808DeY-hdcSplCQIvOVEDC3EGFPuDSymrF42mfwn6DIVN9UyHKJSYYBEQuRy6CCAD57BiEe0weZIyt8AOHsA71VD1RlZXxwcMaZvXV7eBqoPnqjVtHhADeBauynctA-U0Jq7eozIepaHX4xJtSUkqVIam6iGynjLIT5ax6x40DS2pCpLQQhf7AbS0"/>
<div class="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent"></div>
</div>
</div>
</div>
</div>
<!-- Stats Section -->
<div class="bg-primary/5 py-16" id="solutions">
<div class="px-6 md:px-20 max-w-[1280px] mx-auto">
<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
<div class="flex flex-col gap-2 p-8 rounded-xl bg-white dark:bg-slate-900 shadow-sm border border-slate-100 dark:border-slate-800">
<p class="text-slate-500 dark:text-slate-400 text-sm font-semibold uppercase tracking-wider">Cities Onboarded</p>
<div class="flex items-baseline gap-2">
<p class="text-slate-900 dark:text-slate-100 text-4xl font-black">45+</p>
<p class="text-green-600 text-sm font-bold flex items-center">
<span class="material-symbols-outlined text-sm">trending_up</span> +12%
                                    </p>
</div>
</div>
<div class="flex flex-col gap-2 p-8 rounded-xl bg-white dark:bg-slate-900 shadow-sm border border-slate-100 dark:border-slate-800">
<p class="text-slate-500 dark:text-slate-400 text-sm font-semibold uppercase tracking-wider">Active Partners</p>
<div class="flex items-baseline gap-2">
<p class="text-slate-900 dark:text-slate-100 text-4xl font-black">1.2M</p>
<p class="text-green-600 text-sm font-bold flex items-center">
<span class="material-symbols-outlined text-sm">trending_up</span> +25%
                                    </p>
</div>
</div>
<div class="flex flex-col gap-2 p-8 rounded-xl bg-white dark:bg-slate-900 shadow-sm border border-slate-100 dark:border-slate-800">
<p class="text-slate-500 dark:text-slate-400 text-sm font-semibold uppercase tracking-wider">Verified Contributions</p>
<div class="flex items-baseline gap-2">
<p class="text-slate-900 dark:text-slate-100 text-4xl font-black">250M+</p>
<p class="text-green-600 text-sm font-bold flex items-center">
<span class="material-symbols-outlined text-sm">trending_up</span> +40%
                                    </p>
</div>
</div>
</div>
</div>
</div>
<!-- Decoding Section -->
<div class="px-6 md:px-20 py-24 max-w-[1280px] mx-auto" id="paradox">
<div class="flex flex-col gap-4 mb-16 text-center max-w-[800px] mx-auto">
<h2 class="text-slate-900 dark:text-slate-100 text-3xl md:text-5xl font-black leading-tight tracking-[-0.033em]">
                            Decoding the Urban Paradox
                        </h2>
<p class="text-slate-600 dark:text-slate-400 text-lg">
                            Why do modern cities struggle to engage their most vital asset? We solve the disconnect between administrative pace and citizen reality.
                        </p>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
<div class="flex flex-col gap-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 hover:border-primary transition-colors group">
<div class="size-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
<span class="material-symbols-outlined">analytics</span>
</div>
<div class="flex flex-col gap-2">
<h3 class="text-slate-900 dark:text-slate-100 text-xl font-bold">The Urban Paradox</h3>
<p class="text-slate-600 dark:text-slate-400 leading-relaxed">High density living often paradoxically leads to lower individual civic participation and community isolation.</p>
</div>
</div>
<div class="flex flex-col gap-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 hover:border-primary transition-colors group">
<div class="size-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
<span class="material-symbols-outlined">speed</span>
</div>
<div class="flex flex-col gap-2">
<h3 class="text-slate-900 dark:text-slate-100 text-xl font-bold">Engagement Gap</h3>
<p class="text-slate-600 dark:text-slate-400 leading-relaxed">Traditional feedback loops are analog and too slow for the hyper-connected pace of modern urban life.</p>
</div>
</div>
<div class="flex flex-col gap-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 hover:border-primary transition-colors group">
<div class="size-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
<span class="material-symbols-outlined">hub</span>
</div>
<div class="flex flex-col gap-2">
<h3 class="text-slate-900 dark:text-slate-100 text-xl font-bold">Data Silos</h3>
<p class="text-slate-600 dark:text-slate-400 leading-relaxed">Critical community insights are lost in fragmented communication channels that don't talk to each other.</p>
</div>
</div>
</div>
</div>
<!-- Reward Model Section -->
<div class="bg-slate-900 text-white py-24" id="about">
<div class="px-6 md:px-20 max-w-[1280px] mx-auto">
<div class="grid lg:grid-cols-2 gap-16 items-center">
<div class="flex flex-col gap-8">
<div class="flex flex-col gap-4">
<h2 class="text-4xl md:text-5xl font-black leading-tight tracking-tight">
                                        The Credit Catalyst Model
                                    </h2>
<p class="text-slate-400 text-lg font-normal leading-relaxed">
                                        Our unique reward system incentivizes meaningful contribution and verified civic action. We turn participation into a tangible community currency.
                                    </p>
</div>
<div class="flex flex-col gap-6">
<div class="flex gap-4">
<div class="flex-none size-8 rounded-full bg-primary flex items-center justify-center text-xs font-bold">1</div>
<div class="flex flex-col gap-1">
<h4 class="font-bold text-lg">Contribute</h4>
<p class="text-slate-400">Report issues or suggest improvements for your neighborhood with ease.</p>
</div>
</div>
<div class="flex gap-4">
<div class="flex-none size-8 rounded-full bg-primary flex items-center justify-center text-xs font-bold">2</div>
<div class="flex flex-col gap-1">
<h4 class="font-bold text-lg">Verify</h4>
<p class="text-slate-400">Peer-to-peer verification ensures high-quality, actionable data for city officials.</p>
</div>
</div>
<div class="flex gap-4">
<div class="flex-none size-8 rounded-full bg-primary flex items-center justify-center text-xs font-bold">3</div>
<div class="flex flex-col gap-1">
<h4 class="font-bold text-lg">Earn Rewards</h4>
<p class="text-slate-400">Earn CivicCredits redeemable for local transit, services, and community perks.</p>
</div>
</div>
</div>
</div>
<div class="relative">
<div class="grid grid-cols-2 gap-4">
<div class="aspect-[4/5] bg-slate-800 rounded-2xl overflow-hidden mt-12" data-alt="Smartphone showing a civic reward interface">
<img alt="App interface" class="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdyQvT-ydJGQazRAKBwV1pyR30BysPxrvMeitDYgD-jfAQQIYs1i0hdkrgPmFZBgjuHeLzbBhTZmbKJNkSoPFsBZDS7gdpfXWjO0F94AHxdxbssDZYQIDHFAP1CaVw53OuCiePFroFLQZygXS_0wujrSMBpgsyHWCHvQDGyBmvybu1MYHqNLOYSMa2PHhiHPu5rzafOLa-rU3TpzOwApox9QDMIri1gBlFIyO_uUw33MtPUVItgf5ATt9Yev_Fq6m4jSQCtWydmWQ"/>
</div>
<div class="aspect-[4/5] bg-primary/20 rounded-2xl overflow-hidden" data-alt="Local park improvement project in progress">
<img alt="Neighborhood collaboration" class="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAD6VkDxMySy-5eM8aByIoUcxMDobgGSuhv35J3QKIZ-IOLwX6LwdMnjHENzem4VoRP6j7HLty_eLmt4HiLbx_tWe3T1KiYfg1Drxz3Dq1RLap1Zp3NE624xsxakKQdEJRHCxUrq3NPdmnhZ0fidX_mZuql5UiA4d7Uso6KhXgiJK5vGK8eli9rxI9xiXJKyi6oLDdbQXYGvh8vSrFOunSNLi2S-VM093z7gJZusXlZcFJJURbQFuUP2dXg8XxMN9M2_N3TjSJxcos"/>
</div>
</div>
<div class="absolute -bottom-6 -left-6 bg-primary p-6 rounded-2xl shadow-xl hidden md:block">
<p class="text-3xl font-black">CivicCredit™</p>
<p class="text-sm font-medium text-white/80">The future of urban loyalty</p>
</div>
</div>
</div>
</div>
</div>
<!-- CTA Section -->
<div class="px-6 md:px-20 py-24 max-w-[1280px] mx-auto text-center" id="paradox">
<div class="bg-primary rounded-3xl p-12 md:p-20 relative overflow-hidden shadow-2xl">
<div class="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent"></div>
<div class="relative z-10 max-w-[600px] mx-auto flex flex-col gap-8 items-center">
<h2 class="text-white text-3xl md:text-5xl font-black">Ready to sync with your city?</h2>
<p class="text-white/80 text-lg">Join thousands of civic partners shaping the future of governance.</p>
<div class="flex flex-wrap justify-center gap-4">
<a class="bg-white text-primary hover:bg-slate-100 px-10 py-4 rounded-xl font-black text-lg transition-all shadow-lg" href="{{DATA:SCREEN:SCREEN_6}}">Register Your City</a>
<a class="bg-primary/20 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-primary/40 px-10 py-4 rounded-xl font-black text-lg transition-all" href="#paradox">Become a Partner</a>
</div>
</div>
</div>
</div>
</main>
<!-- Footer -->
<footer class="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900 py-16 px-6 md:px-20">
<div class="max-w-[1280px] mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12">
<div class="col-span-2 lg:col-span-2 flex flex-col gap-6">
<a class="flex items-center gap-3 text-primary" href="{{DATA:SCREEN:SCREEN_3}}">
<span class="material-symbols-outlined text-3xl font-bold">account_balance</span>
<h2 class="text-slate-900 dark:text-slate-100 text-xl font-bold leading-tight">CivicLens</h2>
</a>
<p class="text-slate-500 dark:text-slate-400 max-w-xs">Building the digital infrastructure for next-generation urban governance and citizen empowerment.</p>
<div class="flex gap-4">
<a class="size-10 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center hover:bg-primary hover:text-white transition-all" href="#"><span class="material-symbols-outlined text-sm">public</span></a>
<a class="size-10 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center hover:bg-primary hover:text-white transition-all" href="#"><span class="material-symbols-outlined text-sm">share</span></a>
<a class="size-10 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center hover:bg-primary hover:text-white transition-all" href="#"><span class="material-symbols-outlined text-sm">mail</span></a>
</div>
</div>
<div>
<h4 class="text-slate-900 dark:text-slate-100 font-bold mb-6">Solutions</h4>
<ul class="flex flex-col gap-4 text-slate-500 dark:text-slate-400 text-sm">
<li><a class="hover:text-primary transition-colors" href="#">City Council Portal</a></li>
<li><a class="hover:text-primary transition-colors" href="#">Citizen Mobile App</a></li>
<li><a class="hover:text-primary transition-colors" href="#">Data Analytics Hub</a></li>
<li><a class="hover:text-primary transition-colors" href="#">API for Developers</a></li>
</ul>
</div>
<div>
<h4 class="text-slate-900 dark:text-slate-100 font-bold mb-6">Platform</h4>
<ul class="flex flex-col gap-4 text-slate-500 dark:text-slate-400 text-sm">
<li><a class="hover:text-primary transition-colors" href="#">Reward Model</a></li>
<li><a class="hover:text-primary transition-colors" href="#">Case Studies</a></li>
<li><a class="hover:text-primary transition-colors" href="#">Security</a></li>
<li><a class="hover:text-primary transition-colors" href="#">Trust Center</a></li>
</ul>
</div>
<div>
<h4 class="text-slate-900 dark:text-slate-100 font-bold mb-6">Company</h4>
<ul class="flex flex-col gap-4 text-slate-500 dark:text-slate-400 text-sm">
<li><a class="hover:text-primary transition-colors" href="#">About Us</a></li>
<li><a class="hover:text-primary transition-colors" href="#">Press Kit</a></li>
<li><a class="hover:text-primary transition-colors" href="#">Contact</a></li>
<li><a class="hover:text-primary transition-colors" href="#">Privacy</a></li>
</ul>
</div>
</div>
<div class="max-w-[1280px] mx-auto mt-16 pt-8 border-t border-slate-100 dark:border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs">
<p>© 2024 CivicLens Technologies Inc. All rights reserved.</p>
<div class="flex gap-6">
<a href="#">Privacy Policy</a>
<a href="#">Terms of Service</a>
<a href="#">Cookie Settings</a>
</div>
</div>
</footer>
</div>
</div>`;
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
};

export default LandingPage;
