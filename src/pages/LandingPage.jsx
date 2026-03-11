import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        {/* Navigation */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 px-6 md:px-20 py-4 bg-background-light/80 backdrop-blur-md sticky top-0 z-50">
          <Link to="/" className="flex items-center gap-3 text-primary">
            <div className="size-8 flex items-center justify-center bg-primary rounded-lg text-white">
              <span className="material-symbols-outlined">account_balance</span>
            </div>
            <h2 className="text-slate-900 text-xl font-bold leading-tight tracking-[-0.015em]">CivicLens</h2>
          </Link>
          <div className="flex flex-1 justify-end gap-8 items-center">
            <nav className="hidden md:flex items-center gap-8">
              <a className="text-slate-700 text-sm font-medium hover:text-primary transition-colors" href="#solutions">Solutions</a>
              <a className="text-slate-700 text-sm font-medium hover:text-primary transition-colors" href="#paradox">Paradox</a>
              <Link className="text-slate-700 text-sm font-medium hover:text-primary transition-colors" to="/rewards">Rewards</Link>
              <a className="text-slate-700 text-sm font-medium hover:text-primary transition-colors" href="#about">About</a>
            </nav>
            <div className="flex items-center gap-4">
              <button onClick={() => navigate('/auth')} className="flex min-w-[120px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-5 bg-primary text-white text-sm font-bold hover:bg-primary/90 transition-all shadow-md">
                <span className="truncate">Get Started</span>
              </button>
              <button onClick={() => navigate('/auth')} className="bg-slate-200 rounded-full size-10 flex items-center justify-center text-slate-500 hover:bg-slate-300 transition-colors">
                <span className="material-symbols-outlined">person</span>
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1">
          {/* Hero Section */}
          <div className="px-6 md:px-20 py-12 md:py-24 max-w-[1280px] mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="flex flex-col gap-8 order-2 lg:order-1">
                <div className="flex flex-col gap-4 text-left">
                  <span className="text-primary font-bold tracking-wider text-sm uppercase">Revolutionizing City Life</span>
                  <h1 className="text-slate-900 text-4xl md:text-6xl font-black leading-tight tracking-[-0.033em]">The Digital Pulse of Urban Governance</h1>
                  <p className="text-slate-600 text-lg md:text-xl font-normal leading-relaxed max-w-[540px]">
                    Bridging the gap between citizens and cities through data-driven collaboration, real-time engagement, and verified civic action.
                  </p>
                </div>
                <div className="flex flex-wrap gap-4">
                  <button onClick={() => navigate('/auth')} className="flex min-w-[200px] cursor-pointer items-center justify-center rounded-lg h-14 px-8 bg-primary text-white text-base font-bold shadow-lg hover:scale-105 transition-transform">
                    <span className="truncate">Active Civic Partners</span>
                  </button>
                  <a className="flex min-w-[180px] cursor-pointer items-center justify-center rounded-lg h-14 px-8 border-2 border-primary text-primary text-base font-bold hover:bg-primary/5 transition-all" href="#paradox">
                    <span className="truncate">Learn More</span>
                  </a>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="w-full aspect-square md:aspect-video lg:aspect-square bg-slate-200 rounded-2xl overflow-hidden shadow-2xl relative">
                  <img alt="Smart City Infrastructure" className="w-full h-full object-cover mix-blend-overlay opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0n-h_PbN8QV6eVDek6BqxRjQuw3BghguKVAZqa77tLcSlvRwJqPA2nLjB3H02zffl-fNfh-2q7AngaByLPJ808DeY-hdcSplCQIvOVEDC3EGFPuDSymrF42mfwn6DIVN9UyHKJSYYBEQuRy6CCAD57BiEe0weZIyt8AOHsA71VD1RlZXxwcMaZvXV7eBqoPnqjVtHhADeBauynctA-U0Jq7eozIepaHX4xJtSUkqVIam6iGynjLIT5ax6x40DS2pCpLQQhf7AbS0" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="bg-primary/5 py-16" id="solutions">
            <div className="px-6 md:px-20 max-w-[1280px] mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { label: 'Cities Onboarded', val: '45+', change: '+12%' },
                  { label: 'Active Partners', val: '1.2M', change: '+25%' },
                  { label: 'Verified Contributions', val: '250M+', change: '+40%' },
                ].map(s => (
                  <div key={s.label} className="flex flex-col gap-2 p-8 rounded-xl bg-white shadow-sm border border-slate-100">
                    <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider">{s.label}</p>
                    <div className="flex items-baseline gap-2">
                      <p className="text-slate-900 text-4xl font-black">{s.val}</p>
                      <p className="text-green-600 text-sm font-bold flex items-center">
                        <span className="material-symbols-outlined text-sm">trending_up</span> {s.change}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Decoding Section */}
          <div className="px-6 md:px-20 py-24 max-w-[1280px] mx-auto" id="paradox">
            <div className="flex flex-col gap-4 mb-16 text-center max-w-[800px] mx-auto">
              <h2 className="text-slate-900 text-3xl md:text-5xl font-black leading-tight tracking-[-0.033em]">Decoding the Urban Paradox</h2>
              <p className="text-slate-600 text-lg">Why do modern cities struggle to engage their most vital asset? We solve the disconnect between administrative pace and citizen reality.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: 'analytics', title: 'The Urban Paradox', desc: 'High density living often paradoxically leads to lower individual civic participation and community isolation.' },
                { icon: 'speed', title: 'Engagement Gap', desc: 'Traditional feedback loops are analog and too slow for the hyper-connected pace of modern urban life.' },
                { icon: 'hub', title: 'Data Silos', desc: "Critical community insights are lost in fragmented communication channels that don't talk to each other." },
              ].map(c => (
                <div key={c.title} className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-8 hover:border-primary transition-colors group">
                  <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                    <span className="material-symbols-outlined">{c.icon}</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-slate-900 text-xl font-bold">{c.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{c.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Credit Catalyst Section */}
          <div className="bg-slate-900 text-white py-24" id="about">
            <div className="px-6 md:px-20 max-w-[1280px] mx-auto">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div className="flex flex-col gap-8">
                  <div className="flex flex-col gap-4">
                    <h2 className="text-4xl md:text-5xl font-black leading-tight tracking-tight">The Credit Catalyst Model</h2>
                    <p className="text-slate-400 text-lg font-normal leading-relaxed">Our unique reward system incentivizes meaningful contribution and verified civic action.</p>
                  </div>
                  <div className="flex flex-col gap-6">
                    {[
                      { n: '1', title: 'Contribute', desc: 'Report issues or suggest improvements for your neighborhood.' },
                      { n: '2', title: 'Verify', desc: 'Peer-to-peer verification ensures high-quality, actionable data.' },
                      { n: '3', title: 'Earn Rewards', desc: 'Earn CivicCredits redeemable for local transit, services, and perks.' },
                    ].map(s => (
                      <div key={s.n} className="flex gap-4">
                        <div className="flex-none size-8 rounded-full bg-primary flex items-center justify-center text-xs font-bold">{s.n}</div>
                        <div className="flex flex-col gap-1">
                          <h4 className="font-bold text-lg">{s.title}</h4>
                          <p className="text-slate-400">{s.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="relative">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="aspect-[4/5] bg-slate-800 rounded-2xl overflow-hidden mt-12">
                      <img alt="App interface" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdyQvT-ydJGQazRAKBwV1pyR30BysPxrvMeitDYgD-jfAQQIYs1i0hdkrgPmFZBgjuHeLzbBhTZmbKJNkSoPFsBZDS7gdpfXWjO0F94AHxdxbssDZYQIDHFAP1CaVw53OuCiePFroFLQZygXS_0wujrSMBpgsyHWCHvQDGyBmvybu1MYHqNLOYSMa2PHhiHPu5rzafOLa-rU3TpzOwApox9QDMIri1gBlFIyO_uUw33MtPUVItgf5ATt9Yev_Fq6m4jSQCtWydmWQ" />
                    </div>
                    <div className="aspect-[4/5] bg-primary/20 rounded-2xl overflow-hidden">
                      <img alt="Neighborhood" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAD6VkDxMySy-5eM8aByIoUcxMDobgGSuhv35J3QKIZ-IOLwX6LwdMnjHENzem4VoRP6j7HLty_eLmt4HiLbx_tWe3T1KiYfg1Drxz3Dq1RLap1Zp3NE624xsxakKQdEJRHCxUrq3NPdmnhZ0fidX_mZuql5UiA4d7Uso6KhXgiJK5vGK8eli9rxI9xiXJKyi6oLDdbQXYGvh8vSrFOunSNLi2S-VM093z7gJZusXlZcFJJURbQFuUP2dXg8XxMN9M2_N3TjSJxcos" />
                    </div>
                  </div>
                  <div className="absolute -bottom-6 -left-6 bg-primary p-6 rounded-2xl shadow-xl hidden md:block">
                    <p className="text-3xl font-black">CivicCredit™</p>
                    <p className="text-sm font-medium text-white/80">The future of urban loyalty</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="px-6 md:px-20 py-24 max-w-[1280px] mx-auto text-center">
            <div className="bg-primary rounded-3xl p-12 md:p-20 relative overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent"></div>
              <div className="relative z-10 max-w-[600px] mx-auto flex flex-col gap-8 items-center">
                <h2 className="text-white text-3xl md:text-5xl font-black">Ready to sync with your city?</h2>
                <p className="text-white/80 text-lg">Join thousands of civic partners shaping the future of governance.</p>
                <div className="flex flex-wrap justify-center gap-4">
                  <button onClick={() => navigate('/auth?mode=signup')} className="bg-white text-primary hover:bg-slate-100 px-10 py-4 rounded-xl font-black text-lg transition-all shadow-lg">Register Your City</button>
                  <button onClick={() => navigate('/auth')} className="bg-primary/20 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-primary/40 px-10 py-4 rounded-xl font-black text-lg transition-all">Become a Partner</button>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-slate-200 py-16 px-6 md:px-20">
          <div className="max-w-[1280px] mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12">
            <div className="col-span-2 lg:col-span-2 flex flex-col gap-6">
              <Link to="/" className="flex items-center gap-3 text-primary">
                <span className="material-symbols-outlined text-3xl font-bold">account_balance</span>
                <h2 className="text-slate-900 text-xl font-bold leading-tight">CivicLens</h2>
              </Link>
              <p className="text-slate-500 max-w-xs">Building the digital infrastructure for next-generation urban governance and citizen empowerment.</p>
            </div>
            {[
              { title: 'Solutions', links: ['City Council Portal', 'Citizen Mobile App', 'Data Analytics Hub', 'API for Developers'] },
              { title: 'Platform', links: ['Reward Model', 'Case Studies', 'Security', 'Trust Center'] },
              { title: 'Company', links: ['About Us', 'Press Kit', 'Contact', 'Privacy'] },
            ].map(col => (
              <div key={col.title}>
                <h4 className="text-slate-900 font-bold mb-6">{col.title}</h4>
                <ul className="flex flex-col gap-4 text-slate-500 text-sm">
                  {col.links.map(l => <li key={l}><a className="hover:text-primary transition-colors" href="#">{l}</a></li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="max-w-[1280px] mx-auto mt-16 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs">
            <p>© 2024 CivicLens Technologies Inc. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Cookie Settings</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default LandingPage;
