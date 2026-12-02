import React, { useState } from 'react';

interface MatchItem {
  teams: string;
  league: string;
  tip: string;
  odds: string;
}

export default function App() {
  // Nenosiri la Kufungua VIP (Unaweza kulibadili kwenye Admin)
  const [adminPin, setAdminPin] = useState(localStorage.getItem('vip_secret_pin') || '7841');
  const [userEnteredPin, setUserEnteredPin] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [adminAuth, setAdminAuth] = useState(false);
  const [adminPasswordInput, setAdminPasswordInput] = useState('');

  // Namba yako ya WhatsApp ya kupokea pesa (Weka yako hapa au kwenye Admin)
  const [whatsappNumber, setWhatsappNumber] = useState(localStorage.getItem('owner_whatsapp') || '2557XXXXXXXX');

  // Mechi za Bure za Leo (Free Rollover ~1.50)
  const [freeMatches] = useState<MatchItem[]>([
    { teams: "Arsenal vs Chelsea", league: "Premier League", tip: "1X & Over 1.5", odds: "1.28" },
    { teams: "Real Madrid vs AC Milan", league: "Champions League", tip: "Over 1.5 Goals", odds: "1.22" }
  ]);

  // Mechi za VIP Zilizofungwa (Locked Super Banker)
  const [vipMatches] = useState<MatchItem[]>([
    { teams: "Bayern Munich vs Dortmund", league: "Bundesliga", tip: "Home Win / Over 2.5", odds: "1.55" },
    { teams: "Inter Milan vs Napoli", league: "Serie A", tip: "Double Chance (1X)", odds: "1.30" }
  ]);

  // Kufungua VIP kwa PIN
  const handleUnlock = () => {
    if (userEnteredPin.trim() === adminPin.trim()) {
      setIsUnlocked(true);
      alert("✅ Umefanikiwa! VIP Slip imefunguliwa.");
    } else {
      alert("❌ Nenosiri sio sahihi! Hakikisha umelipia TZS 1,000 kupitia WhatsApp ili kupata PIN sahihi.");
    }
  };

  // Link ya WhatsApp ya wateja kukulipa
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Habari kiongozi, nahitaji nenosiri (PIN) la kufungua VIP Slip ya leo. Nitalipia TZS 1,000 kwa M-Pesa / Tigo Pesa sasa hivi.")}`;

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 font-sans pb-24 max-w-md mx-auto border-x border-slate-900 shadow-2xl">
      
      {/* 1. Header ya Kisasa */}
      <header className="sticky top-0 z-50 bg-[#0a101f]/90 backdrop-blur-md border-b border-slate-800/80 px-4 py-3.5 flex justify-between items-center">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <h1 className="text-base font-black tracking-wider text-white">BETPRO VIP TERMINAL</h1>
          </div>
          <p className="text-[10px] text-slate-400 font-medium">Daily 1.50 Rollover & VIP Bankers</p>
        </div>

        <button 
          onClick={() => setIsAdminOpen(!isAdminOpen)}
          className="text-xs bg-slate-900 border border-slate-800 text-slate-400 px-2.5 py-1 rounded-lg hover:text-white"
        >
          ⚙️ Admin
        </button>
      </header>

      {/* 2. Tangazo / Bango la Bonasi */}
      <div className="m-4 p-3 bg-gradient-to-r from-emerald-950/70 to-slate-900 border border-emerald-600/30 rounded-2xl flex items-center justify-between">
        <div>
          <span className="text-[10px] font-black uppercase text-emerald-400 tracking-wider">🎁 Bonasi ya 100%</span>
          <p className="text-xs font-bold text-white mt-0.5">Jisajili Sasa Upate Bonasi!</p>
        </div>
        <a 
          href="https://sportybet.com" 
          target="_blank" 
          rel="noreferrer"
          className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-3 py-1.5 rounded-xl text-xs transition"
        >
          Pata Bonasi
        </a>
      </div>

      <div className="px-4 space-y-6">

        {/* 3. SEHEMU YA BURE (FREE ROLLOVER 1.50) */}
        <div>
          <div className="flex justify-between items-center mb-2.5">
            <h2 className="text-xs font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
              <span>⚽</span> Free Daily Rollover (Odds ~1.50)
            </h2>
            <span className="text-[10px] bg-emerald-950 border border-emerald-800/50 text-emerald-300 font-bold px-2 py-0.5 rounded-full">
              Bure Kwa Wote
            </span>
          </div>

          <div className="space-y-2.5">
            {freeMatches.map((m, idx) => (
              <div key={idx} className="bg-[#0e1628] border border-slate-800/80 rounded-2xl p-3.5 shadow-sm">
                <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                  <span>{m.league}</span>
                  <span className="text-emerald-400 font-bold bg-emerald-950/60 px-2 py-0.5 rounded-md border border-emerald-800/30">
                    Odds {m.odds}
                  </span>
                </div>
                <div className="text-sm font-bold text-white my-1">{m.teams}</div>
                <div className="mt-2 text-xs font-black text-emerald-400 bg-[#060a12] p-2 rounded-xl border border-slate-800/80">
                  🎯 TIP: {m.tip}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4. SEHEMU YA KULIPIA (VIP LOCKED SLIP 🔒) */}
        <div className="relative">
          <div className="flex justify-between items-center mb-2.5">
            <h2 className="text-xs font-black uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
              <span>👑</span> VIP Super Banker (Odds 2.00+)
            </h2>
            <span className="text-[10px] bg-amber-950 border border-amber-800/50 text-amber-300 font-bold px-2 py-0.5 rounded-full">
              {isUnlocked ? "Imefunguliwa ✅" : "Imefungwa 🔒"}
            </span>
          </div>

          {/* Kadi ya VIP */}
          <div className="relative rounded-2xl overflow-hidden border border-amber-500/30 bg-[#0e1628] p-4">
            
            {/* Muonekano wa Mechi (Ukungu kama haijalipiwa) */}
            <div className={`space-y-3 transition duration-500 ${!isUnlocked ? "filter blur-md select-none pointer-events-none opacity-40" : ""}`}>
              {vipMatches.map((m, idx) => (
                <div key={idx} className="bg-[#070b14] p-3 rounded-xl border border-slate-800">
                  <div className="flex justify-between text-[11px] text-slate-400">
                    <span>{m.league}</span>
                    <span className="text-amber-400 font-bold">Odds {m.odds}</span>
                  </div>
                  <div className="text-sm font-bold text-white my-1">{m.teams}</div>
                  <div className="text-xs font-black text-amber-400">🎯 VIP TIP: {m.tip}</div>
                </div>
              ))}
            </div>

            {/* KUFULI & SEHEMU YA MALIPO */}
            {!isUnlocked && (
              <div className="absolute inset-0 bg-[#0a1020]/90 backdrop-blur-sm flex flex-col items-center justify-center p-5 text-center z-20">
                <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/30 rounded-full flex items-center justify-center text-2xl mb-2 shadow-lg">
                  🔒
                </div>
                <h3 className="text-base font-black text-white">VIP Slip Imefungwa</h3>
                <p className="text-xs text-slate-300 mt-1 max-w-[260px] leading-relaxed">
                  Pata mechi hizi zenye uhakika wa 98% kwa kulipia <b className="text-amber-400">TZS 1,000</b> tu leo!
                </p>

                {/* Kitufe cha WhatsApp */}
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full mt-3.5 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-black py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg transition"
                >
                  💬 Lipia TZS 1,000 kwa M-Pesa / Tigo
                </a>

                {/* Box ya Kuweka PIN */}
                <div className="mt-3.5 w-full pt-3 border-t border-slate-800 flex gap-2">
                  <input 
                    type="password"
                    placeholder="Weka Nenosiri (PIN)..."
                    value={userEnteredPin}
                    onChange={(e) => setUserEnteredPin(e.target.value)}
                    className="flex-1 bg-[#060a12] border border-slate-700 rounded-xl px-3 py-2 text-xs text-center font-bold tracking-widest text-white focus:outline-none focus:border-amber-400"
                  />
                  <button 
                    onClick={handleUnlock}
                    className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-4 py-2 rounded-xl text-xs transition"
                  >
                    Fungua 🔓
                  </button>
                </div>
                <span className="text-[10px] text-slate-500 mt-2">Ukishalipia WhatsApp utatumiwa PIN hii papo hapo</span>
              </div>
            )}

          </div>
        </div>

      </div>

      {/* 5. DAWATI LA MMILIKI (ADMIN) */}
      {isAdminOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md p-4 flex items-center justify-center">
          <div className="bg-[#0e1628] border border-slate-800 w-full max-w-sm rounded-2xl p-5 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-white text-sm">⚙️ Dawati la Mmiliki (Adrian)</h3>
              <button onClick={() => setIsAdminOpen(false)} className="text-slate-400 text-sm font-bold">✕</button>
            </div>

            {!adminAuth ? (
              <div className="space-y-3">
                <p className="text-xs text-slate-400">Weka nenosiri la mmiliki ili kubadili mipangilio:</p>
                <input 
                  type="password" 
                  placeholder="Password ya Admin..."
                  value={adminPasswordInput}
                  onChange={(e) => setAdminPasswordInput(e.target.value)}
                  className="w-full bg-[#060a12] border border-slate-700 rounded-xl p-2.5 text-xs text-white"
                />
                <button 
                  onClick={() => {
                    if (adminPasswordInput === "adrian123") setAdminAuth(true);
                    else alert("Nenosiri la Admin sio sahihi! (Password ya asili ni: adrian123)");
                  }}
                  className="w-full bg-emerald-500 text-slate-950 font-bold py-2 rounded-xl text-xs"
                >
                  Ingia Kama Mmiliki
                </button>
              </div>
            ) : (
              <div className="space-y-4 text-xs">
                <div>
                  <label className="text-slate-400 block mb-1">Namba Yako ya WhatsApp (mfano: 255712345678):</label>
                  <input 
                    type="text" 
                    value={whatsappNumber}
                    onChange={(e) => { setWhatsappNumber(e.target.value); localStorage.setItem('owner_whatsapp', e.target.value); }}
                    className="w-full bg-[#060a12] border border-slate-700 rounded-xl p-2 text-white"
                  />
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">PIN ya Leo ya Kufungua VIP (Wape wateja wakilipa):</label>
                  <input 
                    type="text" 
                    value={adminPin}
                    onChange={(e) => { setAdminPin(e.target.value); localStorage.setItem('vip_secret_pin', e.target.value); }}
                    className="w-full bg-[#060a12] border border-slate-700 rounded-xl p-2 text-emerald-400 font-bold text-base"
                  />
                </div>

                <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                  <span className="text-emerald-400 font-bold block mb-1">Jinsi ya Kufanya:</span>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    Weka namba yako ya WhatsApp hapo juu. Mteja akibonyeza kulipia, anatua WhatsApp kwako. Akishakutumia TZS 1,000 mpe hiyo PIN hapo juu ili aingize afungue slip!
                  </p>
                </div>

                <button 
                  onClick={() => { alert("Mipangilio Imehifadhiwa!"); setIsAdminOpen(false); }}
                  className="w-full bg-emerald-500 text-slate-950 font-bold py-2 rounded-xl"
                >
                  Hifadhi & Funga
                </button>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
