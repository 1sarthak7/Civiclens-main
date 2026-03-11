import React from 'react';

const ReportIssue = () => {
  const html = `<div class="layout-container flex flex-col min-h-screen">
<!-- Top Navigation -->
<header class="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 py-3 sticky top-0 z-50">
<a class="flex items-center gap-4" href="{{DATA:SCREEN:SCREEN_3}}">
<div class="size-8 bg-primary rounded-lg flex items-center justify-center text-white">
<span class="material-symbols-outlined">visibility</span>
</div>
<h2 class="text-xl font-bold tracking-tight">CivicLens</h2>
</a>
<div class="flex items-center gap-6">
<button class="relative p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
<span class="material-symbols-outlined text-slate-600 dark:text-slate-400">notifications</span>
<span class="absolute top-1.5 right-1.5 size-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
</button>
<a class="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-slate-800 hover:opacity-80 transition-opacity" href="{{DATA:SCREEN:SCREEN_6}}">
<div class="text-right hidden sm:block">
<p class="text-sm font-semibold">Alex Rivera</p>
<p class="text-xs text-slate-500 dark:text-slate-400">Contributor</p>
</div>
<div class="size-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden border-2 border-primary/20">
<img alt="User profile" data-alt="Headshot of a smiling young man" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmCy3RMfKOxHJfFlYERlnhITkdqXo0ytcNCDeaiEgzkleWteGCQwt4YmuwDIEmZqC-4f_tyI2MyJ7_5MQuJTA2HudCjHNJjlxOhuOcL7heVrUo1VLvuqm4daaBgZMOQg0sU1iRO2LF7kzF5zeeqTW71shZpBXj7z9kHU17qjEZTvMfUYgRA6qdpxLJxAH8RVTBCHRTOQyGUGs7WgSbrgs82ZlybQrwwAXhXTKIvKl08AbDnpIyiMF100c6qHQuh4nfjeiX6PcAwvk"/>
</div>
</a>
</div>
</header>
<main class="flex-1 max-w-4xl mx-auto w-full px-4 py-8">
<!-- Header & Progress -->
<div class="mb-8">
<h1 class="text-3xl font-bold mb-2">Report a New Issue</h1>
<p class="text-slate-500 dark:text-slate-400 mb-6">Help us improve your neighborhood by reporting local problems.</p>
<div class="space-y-3">
<div class="flex justify-between items-end">
<span class="text-sm font-semibold text-primary uppercase tracking-wider">Step 2 of 4: Details &amp; Location</span>
<span class="text-sm font-medium">50% Complete</span>
</div>
<div class="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
<div class="h-full bg-primary rounded-full transition-all duration-500" style="width: 50%;"></div>
</div>
</div>
</div>
<div class="space-y-8">
<!-- Section 1: Category Selection -->
<section class="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
<div class="flex items-center gap-3 mb-6">
<span class="size-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">1</span>
<h3 class="text-lg font-bold">Category Selection</h3>
</div>
<div class="grid grid-cols-2 md:grid-cols-4 gap-4">
<button class="flex flex-col items-center gap-3 p-4 rounded-xl border-2 border-primary bg-primary/5 transition-all">
<span class="material-symbols-outlined text-3xl text-primary">road</span>
<span class="text-sm font-semibold">Potholes</span>
</button>
<button class="flex flex-col items-center gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-primary/50 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all">
<span class="material-symbols-outlined text-3xl text-slate-500">lightbulb</span>
<span class="text-sm font-semibold">Street Lights</span>
</button>
<button class="flex flex-col items-center gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-primary/50 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all">
<span class="material-symbols-outlined text-3xl text-slate-500">format_paint</span>
<span class="text-sm font-semibold">Graffiti</span>
</button>
<button class="flex flex-col items-center gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-primary/50 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all">
<span class="material-symbols-outlined text-3xl text-slate-500">delete</span>
<span class="text-sm font-semibold">Sanitation</span>
</button>
</div>
</section>
<!-- Section 2: Details & Location -->
<section class="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
<div class="flex items-center gap-3 mb-6">
<span class="size-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">2</span>
<h3 class="text-lg font-bold">Details &amp; Location</h3>
</div>
<div class="space-y-6">
<div>
<label class="block text-sm font-semibold mb-2">Description</label>
<textarea class="w-full min-h-[120px] rounded-lg border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 focus:ring-2 focus:ring-primary focus:border-transparent transition-all p-4" placeholder="Describe the issue in detail (size, hazard level, etc.)..."></textarea>
</div>
<div>
<label class="block text-sm font-semibold mb-2">Location Picker</label>
<div class="relative h-[300px] w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
<img class="w-full h-full object-cover" data-alt="Simplified city street map view" data-location="Chicago" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfJWHKHHm7roj4waGkjDrGDl5H8eTzpsUCFgK81MbOZeKIs8ciR29hLkLpsSxxuzsOt63JhvMe2A-BKtI0tXsPjCXkhOncHkrNWiJpQC0T2d8oXIIV603uK8AKn_3IBOnC7e3V6ldEgq3Hv5trfGPJ6Oh1rRaSeRgJ8sTsIhYZdpe7APz4f-6bE3Rpn3cO_jHy-B5CyJd2MOOWs2lepl0TNlmHO9Ws2GJUbYZ7l5LEw7hOfUlVm1pPEaUbFDI60TKxBmusVCJSckc"/>
<div class="absolute inset-0 flex items-center justify-center pointer-events-none">
<span class="material-symbols-outlined text-primary text-5xl drop-shadow-lg">location_on</span>
</div>
<div class="absolute bottom-4 left-4 right-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm p-3 rounded-lg shadow-xl flex items-center gap-3 border border-slate-200 dark:border-slate-700">
<span class="material-symbols-outlined text-slate-400">search</span>
<input class="bg-transparent border-none focus:ring-0 p-0 text-sm flex-1" placeholder="Search address..." type="text" value="215 West Washington St, Chicago, IL"/>
</div>
</div>
</div>
</div>
</section>
<!-- Section 3: Photo Upload -->
<section class="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
<div class="flex items-center gap-3 mb-6">
<span class="size-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">3</span>
<h3 class="text-lg font-bold">Photo Upload</h3>
</div>
<div class="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl p-8 flex flex-col items-center justify-center text-center bg-slate-50/50 dark:bg-slate-800/20 group hover:border-primary/50 transition-all cursor-pointer">
<div class="size-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
<span class="material-symbols-outlined text-4xl text-slate-400 group-hover:text-primary">add_a_photo</span>
</div>
<p class="font-semibold mb-1">Drag and drop photos here</p>
<p class="text-sm text-slate-500 dark:text-slate-400 mb-4">Support for JPG, PNG up to 10MB</p>
<button class="px-6 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-bold shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-all">
                            Browse Files
                        </button>
</div>
</section>
<!-- Footer Actions -->
<div class="flex items-center justify-between pt-6 border-t border-slate-200 dark:border-slate-800">
<a class="px-8 py-3 rounded-xl font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all" href="{{DATA:SCREEN:SCREEN_4}}">
                        Back
                    </a>
<div class="flex gap-4">
<a class="px-8 py-3 rounded-xl font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all" href="{{DATA:SCREEN:SCREEN_4}}">
                        Back
                    </a>
<a class="px-10 py-3 rounded-xl font-bold bg-primary text-white shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all" href="{{DATA:SCREEN:SCREEN_9}}">
                            Next Step
                        </a>
</div>
</div>
</div>
</main>
<footer class="mt-auto py-10 px-6 border-t border-slate-200 dark:border-slate-800 text-center">
<p class="text-sm text-slate-500 dark:text-slate-400">© 2024 CivicLens. Powered by community participation.</p>
</footer>
</div>`;
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
};

export default ReportIssue;
