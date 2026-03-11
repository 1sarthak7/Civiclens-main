import React from 'react';

const CitizenDashboard = () => {
  const html = `<div class="layout-container flex h-full grow flex-col">
<!-- Header -->
<header class="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark px-6 md:px-10 py-3 sticky top-0 z-50">
<div class="flex items-center gap-4 text-primary cursor-pointer" onclick="window.location.href='{{DATA:SCREEN:SCREEN_3}}'">
<div class="size-8 flex items-center justify-center bg-primary/10 rounded-lg">
<span class="material-symbols-outlined text-primary">account_balance</span>
</div>
<h2 class="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-tight">CivicLens</h2>
</div>
<div class="flex flex-1 justify-end gap-4">
<div class="hidden md:flex gap-2">
<button class="flex items-center justify-center rounded-lg h-10 w-10 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
<span class="material-symbols-outlined text-slate-600 dark:text-slate-400">notifications</span>
</button>
<button class="flex items-center justify-center rounded-lg h-10 w-10 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors" onclick="window.location.href='#'">
<span class="material-symbols-outlined text-slate-600 dark:text-slate-400">settings</span>
</button>
</div>
<div class="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-slate-800 cursor-pointer" onclick="window.location.href='{{DATA:SCREEN:SCREEN_6}}'">
<div class="text-right hidden sm:block">
<p class="text-sm font-semibold">Alex Rivera</p>
<p class="text-xs text-slate-500">Active Civic Partner</p>
</div>
<div class="bg-primary/20 rounded-full size-10 border-2 border-primary overflow-hidden">
<img class="w-full h-full object-cover" data-alt="Profile picture of an active citizen" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSdGi6r-e-WnS2Z86sKUM9Xy5nl4x-biy1Wft3zCTsqbmWheE82YXwdiXFuatP1Q0kgWp2U-vIpWb0PjGdnS4-miuwPZp2_hecOtqjtoP7Lpw-DjGBQqBh_IYbyxIt8u2KMmgjaYyvdbllProD6mtxTOK321t7UqeSCyfhbgsWZFsrDYdZKX_4VghUh4EEh0lxy7bwZAx68BqJcizqCkSc_OV5Putilb0rRFGLx8LeAmu5LcolaB60Pw4DENwH6MJ8itIHhCuiK80"/>
</div>
</div>
</div>
</header>
<div class="flex flex-1 overflow-hidden">
<!-- Sidebar Navigation -->
<aside class="hidden lg:flex flex-col w-64 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark p-4 gap-2">
<div class="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/10 text-primary">
<span class="material-symbols-outlined">dashboard</span>
<p class="text-sm font-semibold">Dashboard</p>
</div>
<div class="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-colors cursor-pointer" onclick="window.location.href='#'">
<span class="material-symbols-outlined">map</span>
<p class="text-sm font-medium">City Map</p>
</div>
<div class="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-colors cursor-pointer" onclick="window.location.href='#'">
<span class="material-symbols-outlined">assignment</span>
<p class="text-sm font-medium">My Reports</p>
</div>
<div class="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-colors cursor-pointer" onclick="window.location.href='{{DATA:SCREEN:SCREEN_12}}'">
<span class="material-symbols-outlined">military_tech</span>
<p class="text-sm font-medium">Rewards</p>
</div>
<div class="mt-auto p-4 bg-primary/5 rounded-xl border border-primary/10">
<p class="text-xs font-bold text-primary uppercase tracking-wider mb-2">Community Impact</p>
<p class="text-sm text-slate-600 dark:text-slate-400">You've helped resolve 12 issues this month!</p>
</div>
</aside>
<!-- Main Content Area -->
<main class="flex-1 overflow-y-auto p-4 md:p-8">
<!-- Welcome Section -->
<div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
<div>
<h1 class="text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100">Citizen Dashboard</h1>
<p class="text-slate-500 mt-1">Empowering change in your neighborhood, one report at a time.</p>
</div>
<button class="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-bold hover:opacity-90 transition-all shadow-lg shadow-primary/25" onclick="window.location.href='{{DATA:SCREEN:SCREEN_8}}'">
<span class="material-symbols-outlined">add_circle</span>
                        Report an Issue
                    </button>
</div>
<!-- Digital Pulse & Credit Catalyst Section -->
<div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
<!-- Digital Pulse -->
<div class="lg:col-span-2 bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
<div class="flex items-center justify-between mb-6">
<h2 class="text-xl font-bold flex items-center gap-2">
<span class="material-symbols-outlined text-primary">query_stats</span>
                                Digital Pulse
                            </h2>
<span class="text-xs font-medium text-slate-400 uppercase tracking-widest">Live Status</span>
</div>
<div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
<div class="bg-background-light dark:bg-slate-800/50 p-4 rounded-lg border border-slate-100 dark:border-slate-700">
<p class="text-slate-500 text-sm font-medium">Active Reports</p>
<div class="flex items-baseline gap-2 mt-1">
<span class="text-3xl font-bold text-primary">4</span>
<span class="text-xs font-bold text-emerald-500">+1 today</span>
</div>
</div>
<div class="bg-background-light dark:bg-slate-800/50 p-4 rounded-lg border border-slate-100 dark:border-slate-700">
<p class="text-slate-500 text-sm font-medium">Resolved</p>
<div class="flex items-baseline gap-2 mt-1">
<span class="text-3xl font-bold text-emerald-600">12</span>
<span class="text-xs font-bold text-emerald-500">+3 this week</span>
</div>
</div>
<div class="bg-background-light dark:bg-slate-800/50 p-4 rounded-lg border border-slate-100 dark:border-slate-700">
<p class="text-slate-500 text-sm font-medium">Avg. Response</p>
<div class="flex items-baseline gap-2 mt-1">
<span class="text-3xl font-bold text-slate-700 dark:text-slate-300">2.4h</span>
<span class="text-xs font-bold text-emerald-500">Fastest in city</span>
</div>
</div>
</div>
</div>
<!-- Credit Catalyst -->
<div class="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
<div class="flex items-center justify-between mb-6">
<h2 class="text-xl font-bold flex items-center gap-2">
<span class="material-symbols-outlined text-amber-500">payments</span>
                                Credit Catalyst
                            </h2>
</div>
<div class="flex flex-col items-center justify-center flex-1">
<p class="text-slate-500 text-sm font-medium">Current Balance</p>
<h3 class="text-4xl font-black text-slate-900 dark:text-slate-100 mt-1">2,450 <span class="text-lg font-bold text-primary">pts</span></h3>
<div class="w-full mt-6">
<div class="flex justify-between text-xs font-bold mb-2">
<span>NEXT REWARD: CITY PASS</span>
<span class="text-primary">82%</span>
</div>
<div class="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
<div class="h-full bg-primary rounded-full w-[82%]"></div>
</div>
<p class="text-xs text-slate-500 mt-2 text-center">550 pts until your next reward</p>
</div>
</div>
</div>
</div>
<!-- Recent Activity & Map Integration -->
<div class="grid grid-cols-1 xl:grid-cols-2 gap-6">
<!-- Recent Activity Feed -->
<div class="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
<div class="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
<h2 class="text-lg font-bold">Recent Activity</h2>
<button class="text-primary text-sm font-bold hover:underline">View All</button>
</div>
<div class="divide-y divide-slate-100 dark:divide-slate-800">
<!-- Activity Item 1 -->
<div class="p-6 flex gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
<div class="size-10 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 shrink-0">
<span class="material-symbols-outlined">check_circle</span>
</div>
<div class="flex-1">
<div class="flex justify-between items-start">
<p class="text-sm font-bold">Pothole Resolved</p>
<span class="text-xs text-slate-400">2h ago</span>
</div>
<p class="text-sm text-slate-600 dark:text-slate-400 mt-1">"Damaged asphalt at 4th &amp; Main" has been successfully repaired.</p>
<div class="flex items-center gap-2 mt-2">
<span class="text-[10px] font-bold bg-primary/10 text-primary px-2 py-0.5 rounded-full">+50 PTS EARNED</span>
</div>
</div>
</div>
<!-- Activity Item 2 -->
<div class="p-6 flex gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
<div class="size-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 shrink-0">
<span class="material-symbols-outlined">engineering</span>
</div>
<div class="flex-1">
<div class="flex justify-between items-start">
<p class="text-sm font-bold">Work In Progress</p>
<span class="text-xs text-slate-400">5h ago</span>
</div>
<p class="text-sm text-slate-600 dark:text-slate-400 mt-1">Maintenance crew dispatched to "Street light outage in Oak Park".</p>
</div>
</div>
<!-- Activity Item 3 -->
<div class="p-6 flex gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer" onclick="window.location.href='{{DATA:SCREEN:SCREEN_9}}'">
<div class="size-10 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-amber-600 shrink-0">
<span class="material-symbols-outlined">report</span>
</div>
<div class="flex-1">
<div class="flex justify-between items-start">
<p class="text-sm font-bold">New Report Filed</p>
<span class="text-xs text-slate-400">1d ago</span>
</div>
<p class="text-sm text-slate-600 dark:text-slate-400 mt-1">You reported "Graffiti on North High Wall".</p>
</div>
</div>
</div>
</div>
<!-- Map Preview Card -->
<div class="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col">
<div class="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
<h2 class="text-lg font-bold">Your Impact Area</h2>
<button class="text-primary text-sm font-bold hover:underline">Expand Map</button>
</div>
<div class="flex-1 relative min-h-[300px] bg-slate-200 dark:bg-slate-800">
<!-- Mock Map UI -->
<div class="absolute inset-0 opacity-40 grayscale pointer-events-none">
<img class="w-full h-full object-cover" data-alt="Abstract map pattern of a city grid" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDheZQhxez_N66FxRt7EHHR6WQz0Hnr-bn158kNRqy7R_roI53Mf3PUMgE5KZUJ1NRVfNt5Dt1SG3tZ-oKGfYnx6B9m84s7X3ccpL0RIUZubzMEe1yt-qHSQAFhxkAmwyohb95cZw-n-tqhbRQMbhCYCqXcorg-nB-fxLw4NYkw6XrlHyKr-CWbjdBhMMwJNyDfXRrWnwinhPXS8Jtbvp5vD7eigKVIOMiFzwG1IyMZRGpu9DuVwhGA_hCSi2fZA7tORkcbeBJq1J4"/>
</div>
<div class="absolute inset-0 flex items-center justify-center">
<div class="relative">
<!-- Map Markers -->
<div class="absolute -top-10 -left-12 bg-white dark:bg-slate-900 p-2 rounded-lg shadow-lg border border-primary flex items-center gap-2">
<span class="material-symbols-outlined text-primary text-sm">location_on</span>
<span class="text-[10px] font-bold">Resolved Pothole</span>
</div>
<div class="size-12 bg-primary/20 rounded-full flex items-center justify-center border-2 border-primary">
<div class="size-3 bg-primary rounded-full"></div>
</div>
<div class="absolute -bottom-8 -right-16 bg-white dark:bg-slate-900 p-2 rounded-lg shadow-lg border border-amber-500 flex items-center gap-2">
<span class="material-symbols-outlined text-amber-500 text-sm">priority_high</span>
<span class="text-[10px] font-bold">Light Outage</span>
</div>
</div>
</div>
<!-- Map Data Overlay -->
<div class="absolute bottom-4 left-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur p-3 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-800">
<div class="flex items-center gap-2 mb-1">
<div class="size-2 rounded-full bg-emerald-500"></div>
<span>12 Active Projects in District 4</span>
</div>
<div class="flex items-center gap-2">
<div class="size-2 rounded-full bg-primary"></div>
<span>2 reports in your immediate vicinity</span>
</div>
</div>
</div>
</div>
</div>
</main>
</div>
</div>`;
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
};

export default CitizenDashboard;
