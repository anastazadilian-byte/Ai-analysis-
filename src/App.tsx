<!DOCTYPE html>
<html lang="sw">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>BetPro VIP Terminal • FotMob & AI Analytics</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Plus Jakarta Sans', sans-serif; background-color: #050811; color: #f8fafc; }
        .tab-active { background-color: #10b981; color: #022c22; font-weight: 900; }
        .tab-inactive { background-color: #0c1222; color: #94a3b8; border: 1px solid #1e293b; }
    </style>
</head>
<body class="min-h-screen pb-24">

    <div class="max-w-md mx-auto border-x border-slate-900 min-h-screen bg-[#050811] shadow-2xl">
        
        <!-- Header -->
        <header class="sticky top-0 z-40 bg-[#080d1a]/95 backdrop-blur-md border-b border-slate-800/80 px-4 py-3 flex justify-between items-center">
            <div>
                <div class="flex items-center gap-2">
                    <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <h1 class="text-base font-black tracking-wider text-white">BETPRO TERMINAL</h1>
                </div>
                <p id="system-status-text" class="text-[10px] text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-1">
                    <span>●</span> FotMob & Football-Data Connected
                </p>
            </div>
            <button onclick="openAdminModal()" class="text-xs bg-slate-900 border border-slate-800 text-slate-300 font-bold px-2.5 py-1.5 rounded-lg hover:text-white">
                ⚙️ Admin
            </button>
        </header>

        <!-- SEHEMU YA KUPAKIA PICHA YA SCREENSHOT -->
        <div class="m-4 p-4 bg-gradient-to-b from-[#0c1426] to-[#060a14] border border-emerald-500/40 rounded-2xl shadow-xl">
            <div class="flex items-center justify-between mb-2">
                <span class="text-xs font-black uppercase text-emerald-400 tracking-wider flex items-center gap-1.5">
                    <span>📸</span> Pakia Screenshot ya Mechi
                </span>
                <span class="text-[10px] bg-emerald-950 text-emerald-300 font-bold px-2 py-0.5 rounded-md border border-emerald-800/50">
                    Auto-Compressor Active
                </span>
            </div>

            <p class="text-[11px] text-slate-300 leading-relaxed mb-3">
                Pakia screenshot au chagua mechi moja kwa moja kutoka <b>FotMob Live</b> chini. AI itajaza tiketi zote kwa data halisi!
            </p>

            <label class="cursor-pointer block bg-[#050811] hover:bg-slate-900 border border-slate-700 hover:border-emerald-500 py-2.5 px-3 rounded-xl text-xs font-bold text-slate-200 text-center transition">
                <span id="file-label-text">📷 Chagua Picha ya Screenshot</span>
                <input type="file" id="image-input" accept="image/*" class="hidden" onchange="handleSingleImageSelect(event)">
            </label>

            <div id="image-preview-container" class="hidden mt-3 relative rounded-xl overflow-hidden border border-slate-800 max-h-40">
                <img id="image-preview" src="" alt="Screenshot" class="w-full object-cover">
            </div>

            <button id="btn-analyze" onclick="startAiVisionAnalysis()" class="w-full mt-3 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 text-slate-950 font-black py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg transition">
                ⚡ Kagua Mechi Zilizopo & Jaza Tiketi 3
            </button>
        </div>

        <!-- Navigation Tabs (5 Tabs) -->
        <div class="grid grid-cols-5 gap-1 p-2.5 bg-[#050811] border-b border-slate-800/80 text-[10px] font-bold">
            <button onclick="switchTab('tips')" id="tab-btn-tips" class="tab-active py-2 rounded-xl text-center transition">
                🎯 Tiketi 3
            </button>
            <button onclick="switchTab('fotmob')" id="tab-btn-fotmob" class="tab-inactive py-2 rounded-xl text-center transition">
                ⚡ FotMob
            </button>
            <button onclick="switchTab('train')" id="tab-btn-train" class="tab-inactive py-2 rounded-xl text-center transition">
                🚂 Treni
            </button>
            <button onclick="switchTab('audit')" id="tab-btn-audit" class="tab-inactive py-2 rounded-xl text-center transition">
                📊 Data
            </button>
            <button onclick="switchTab('offers')" id="tab-btn-offers" class="tab-inactive py-2 rounded-xl text-center transition">
                🎁 Ofa
            </button>
        </div>

        <!-- ================= TAB 1: TIKETI ZOTE 3 ================= -->
        <div id="page-tips" class="p-4 space-y-5">
            <!-- 1. FREE ROLLOVER -->
            <div class="bg-[#0b1120] border border-slate-800/90 rounded-2xl p-3.5 shadow-sm">
                <div class="flex justify-between text-[11px] text-slate-400 mb-1">
                    <span id="free-league">Free Rollover</span>
                    <span id="free-odds" class="text-emerald-400 font-bold bg-emerald-950/60 px-2 py-0.5 rounded-md border border-emerald-800/30">Odds ~1.30</span>
                </div>
                <div id="free-teams" class="text-sm font-bold text-white my-1">Inasubiri mechi za leo...</div>
                <div id="free-tip" class="text-xs font-black text-emerald-400 bg-[#050811] p-2 rounded-xl border border-slate-800/80">
                    🎯 TIP: Pakia screenshot au chagua mechi kwenye FotMob
                </div>
            </div>

            <!-- 2. TIKETI YA TANGAZO -->
            <div class="relative rounded-2xl overflow-hidden border border-cyan-500/30 bg-[#0b1120] p-4">
                <div class="flex justify-between items-center mb-2">
                    <h2 class="text-xs font-black uppercase text-cyan-400">🎬 Tiketi ya Tangazo</h2>
                    <span id="ad-ticket-badge" class="text-[10px] bg-cyan-950 text-cyan-300 font-bold px-2 py-0.5 rounded-full">Gusa Ufungue 🔒</span>
                </div>
                <div id="ad-matches-list" class="space-y-2 filter blur-md select-none pointer-events-none opacity-40 transition">
                    <div class="bg-[#050811] p-3 rounded-xl border border-slate-800">
                        <div class="flex justify-between text-[11px] text-slate-400"><span id="ad-league">Value Pick</span><span id="ad-odds" class="text-cyan-400 font-bold">Odds ~1.50</span></div>
                        <div id="ad-teams" class="text-sm font-bold text-white my-1">Mechi itasomwa kiotomatiki</div>
                        <div id="ad-tip" class="text-xs font-black text-cyan-400">🎯 TIP: Inasubiri data</div>
                    </div>
                </div>
                <div id="ad-lock-overlay" class="absolute inset-0 bg-[#080d1a]/95 backdrop-blur-sm flex flex-col items-center justify-center p-4 text-center z-20">
                    <h3 class="text-sm font-black text-white">Tiketi Imefungwa</h3>
                    <p class="text-[11px] text-slate-300 mt-1 max-w-[220px]">Tazama tangazo kufungua tiketi hii bure:</p>
                    <button id="ad-unlock-btn" onclick="triggerAdUnlock()" class="w-full mt-2.5 bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-black py-2 rounded-xl text-xs transition shadow-lg">
                        ⚡ Gusa Hapa Kutazama Tangazo
                    </button>
                </div>
            </div>

            <!-- 3. VIP SUPER BANKER -->
            <div class="relative rounded-2xl overflow-hidden border border-amber-500/40 bg-[#0b1120] p-4">
                <div class="flex justify-between items-center mb-2">
                    <h2 class="text-xs font-black uppercase text-amber-400">👑 VIP Super Banker</h2>
                    <span id="vip-status-badge" class="text-[10px] bg-amber-950 text-amber-300 font-bold px-2 py-0.5 rounded-full">Imefungwa 🔒</span>
                </div>
                <div id="vip-matches-list" class="space-y-2 filter blur-md select-none pointer-events-none opacity-40 transition">
                    <div class="bg-[#050811] p-3 rounded-xl border border-slate-800">
                        <div class="flex justify-between text-[11px] text-slate-400"><span id="vip-league">VIP Pick</span><span id="vip-odds" class="text-amber-400 font-bold">Odds 2.00+</span></div>
                        <div id="vip-teams" class="text-sm font-bold text-white my-1">Mechi ya VIP ya Leo</div>
                        <div id="vip-tip" class="text-xs font-black text-amber-400">🎯 VIP TIP: Inasubiri data</div>
                    </div>
                </div>
                <div id="vip-lock-overlay" class="absolute inset-0 bg-[#080d1a]/95 backdrop-blur-sm flex flex-col items-center justify-center p-4 text-center z-20">
                    <h3 class="text-sm font-black text-white">VIP Super Banker</h3>
                    <p class="text-[11px] text-slate-300 mt-1">Lipia TZS 1,000 kupata PIN ya kufungulia:</p>
                    <a id="whatsapp-pay-btn" href="#" target="_blank" class="w-full mt-2 bg-gradient-to-r from-emerald-600 to-green-600 text-white font-black py-2 rounded-xl text-xs flex items-center justify-center gap-1.5 transition shadow-lg">
                        💬 Lipia TZS 1,000 kwa M-Pesa / Tigo
                    </a>
                    <div class="mt-2.5 w-full flex gap-1.5">
                        <input id="vip-pin-input" type="password" placeholder="PIN ya VIP..." class="flex-1 bg-[#050811] border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-center font-bold text-white focus:outline-none">
                        <button onclick="unlockVip()" class="bg-amber-500 text-slate-950 font-black px-3 py-1.5 rounded-xl text-xs">Fungua</button>
                    </div>
                </div>
            </div>
        </div>

        <!-- ================= TAB 2: FOTMOB LIVE FEED ENGINE ================= -->
        <div id="page-fotmob" class="hidden p-4 space-y-4">
            <div class="flex justify-between items-center">
                <div>
                    <h2 class="text-xs font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                        <span>⚡</span> FotMob Real-Time Matches
                    </h2>
                    <p class="text-[11px] text-slate-400 mt-0.5">Mechi halisi zilizovutwa moja kwa moja kutoka FotMob:</p>
                </div>
                <button onclick="fetchFotmobLiveMatches()" class="px-2.5 py-1 bg-slate-900 border border-slate-700 hover:border-emerald-500 text-emerald-400 rounded-lg text-xs font-bold transition">
                    🔄 Refresh
                </button>
            </div>

            <!-- Orodha ya Mechi za FotMob -->
            <div id="fotmob-matches-container" class="space-y-2.5">
                <div class="text-center py-10 text-xs text-slate-500 animate-pulse">
                    Inavuta mechi za leo kutoka FotMob API...
                </div>
            </div>
        </div>

        <!-- ================= TAB 3: TRENI LA MECHI ================= -->
        <div id="page-train" class="hidden p-4 space-y-4">
            <div class="p-4 bg-gradient-to-b from-[#10172a] to-[#070b14] border border-amber-500/40 rounded-2xl shadow-xl">
                <div class="flex items-center justify-between mb-2">
                    <span class="text-xs font-black uppercase text-amber-400 tracking-wider flex items-center gap-1.5">
                        <span>🚂</span> Skauti ya Treni (Multi-Screenshot)
                    </span>
                    <span class="text-[10px] bg-amber-950 text-amber-300 font-bold px-2 py-0.5 rounded-full border border-amber-800/40">
                        Odds 15+ hadi 50+
                    </span>
                </div>
                <p class="text-[11px] text-slate-300 leading-relaxed mb-3">
                    Pakia screenshot 1 hadi 3 za mechi. Boti itaunda treni refu lenye odds halisi bila kurudia timu!
                </p>
                <label class="cursor-pointer block bg-[#050811] hover:bg-slate-900 border border-slate-700 hover:border-amber-500 py-3 px-3 rounded-xl text-xs font-bold text-slate-200 text-center transition">
                    <span id="train-label-text">📁 Chagua Screenshot 1, 2 au 3 za Mechi</span>
                    <input type="file" id="train-images-input" accept="image/*" multiple class="hidden" onchange="handleMultipleTrainImages(event)">
                </label>
                <div id="train-preview-grid" class="hidden grid grid-cols-3 gap-2 mt-3"></div>
                <button id="btn-analyze-train" onclick="startMegaTrainAnalysis()" class="w-full mt-3.5 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 hover:from-amber-400 text-slate-950 font-black py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg transition">
                    🚂 Unda Treni la Ushindi
                </button>
            </div>

            <div id="train-result-container" class="space-y-3">
                <div class="flex justify-between items-center text-xs">
                    <span class="font-bold text-slate-400 uppercase tracking-wider">Tiketi ya Treni:</span>
                    <span id="train-total-odds-badge" class="font-black text-amber-400 bg-amber-950/70 border border-amber-800/50 px-2.5 py-0.5 rounded-full">
                        Jumla ya Odds: Inasubiri
                    </span>
                </div>
                <div id="train-matches-list" class="space-y-2">
                    <div class="p-4 bg-[#0b1120] border border-slate-800 rounded-xl text-center text-xs text-slate-400">
                        Bado hujapakia screenshot za treni.
                    </div>
                </div>
                <div id="train-actions" class="hidden pt-2 grid grid-cols-2 gap-2">
                    <button onclick="shareTrainWhatsApp()" class="py-2.5 bg-green-600 hover:bg-green-500 text-white font-black rounded-xl text-xs flex items-center justify-center gap-1 transition">
                        📲 Tuma WhatsApp
                    </button>
                    <button onclick="downloadTrainSlip()" class="py-2.5 bg-slate-900 border border-amber-500/50 hover:bg-slate-800 text-amber-400 font-black rounded-xl text-xs flex items-center justify-center gap-1 transition">
                        📥 Pakua Bango (PNG)
                    </button>
                </div>
            </div>
        </div>

        <!-- ================= TAB 4: DATA ZA KWELI ================= -->
        <div id="page-audit" class="hidden p-4 space-y-4">
            <h2 class="text-xs font-black uppercase tracking-wider text-emerald-400">🔬 Ripoti ya Ujasusi wa Takwimu</h2>
            <div class="bg-[#0b1120] border border-slate-800/90 rounded-2xl p-4 space-y-3.5">
                <div class="flex justify-between items-center border-b border-slate-800 pb-2.5">
                    <span id="audit-match-title" class="text-xs font-black text-white">Inasubiri Mechi...</span>
                    <span class="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-800/50 px-2.5 py-0.5 rounded-full font-black">Data Audited</span>
                </div>
                <div class="bg-[#050811] p-3 rounded-xl border border-slate-800 text-xs">
                    <div class="text-[10px] text-slate-400 uppercase font-black tracking-wider">1. 📊 Msimamo, Pointi & Fomu</div>
                    <div id="audit-standings" class="text-slate-200 mt-1 font-semibold leading-relaxed">Data itaonekana baada ya kuchambua mechi.</div>
                </div>
                <div class="bg-[#050811] p-3 rounded-xl border border-slate-800 text-xs">
                    <div class="text-[10px] text-slate-400 uppercase font-black tracking-wider">2. 📐 Hesabu ya Magoli & xG</div>
                    <div id="audit-xg" class="text-slate-200 mt-1 font-semibold leading-relaxed">Hesabu ya magoli itaonekana hapa.</div>
                </div>
                <div class="bg-[#050811] p-3 rounded-xl border border-slate-800 text-xs">
                    <div class="text-[10px] text-slate-400 uppercase font-black tracking-wider">3. ⚔️ Rekodi Halisi ya H2H</div>
                    <div id="audit-h2h" class="text-slate-200 mt-1 font-semibold leading-relaxed">Rekodi ya mechi zilizopita.</div>
                </div>
                <div class="p-3 bg-emerald-950/40 border border-emerald-800/50 rounded-xl text-xs">
                    <span class="text-emerald-400 font-black tracking-wider block mb-1">4. 🛡️ Mtego Ulioshtukiwa:</span>
                    <p id="audit-verdict" class="text-slate-300 text-[11px] leading-relaxed">Tathmini ya soko salama itaonekana hapa.</p>
                </div>
            </div>
        </div>

        <!-- ================= TAB 5: OFA NA BONASI ================= -->
        <div id="page-offers" class="hidden p-4 space-y-4">
            <h2 class="text-xs font-black uppercase tracking-wider text-cyan-400">🎁 Bonasi, Ofa & Shukrani</h2>
            <div class="bg-gradient-to-r from-emerald-950/80 to-slate-900 border border-emerald-500/40 rounded-2xl p-4 flex justify-between items-center">
                <div>
                    <span class="text-[10px] font-black uppercase text-emerald-400">🎁 Ofa ya Kipekee</span>
                    <h3 class="text-sm font-bold text-white mt-0.5">Bonasi ya 100% Ya Kuanzia</h3>
                </div>
                <a id="affiliate-link-btn" href="https://sportybet.com" target="_blank" class="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-3.5 py-2 rounded-xl text-xs transition">
                    Dai Hapa
                </a>
            </div>
            <div class="bg-[#0b1120] border border-slate-800 rounded-2xl p-4 space-y-2">
                <span class="text-[10px] font-black uppercase text-amber-400">🤝 Tuma Shukrani (Tip ya Ushindi)</span>
                <p class="text-xs text-slate-300">Umeshinda na mkeka wetu na unataka kumuunga mkono mchambuzi:</p>
                <div class="bg-[#050811] p-3 rounded-xl border border-slate-800 text-xs">
                    <div class="text-slate-400">M-Pesa / Tigo Pesa:</div>
                    <div id="tip-phone-display" class="text-emerald-400 font-bold text-base mt-0.5">+255 795 759 388</div>
                </div>
            </div>
        </div>

    </div>

    <!-- ADMIN MODAL -->
    <div id="admin-modal" class="hidden fixed inset-0 z-50 bg-black/85 backdrop-blur-md p-4 flex items-center justify-center">
        <div class="bg-[#0b1120] border border-slate-800 w-full max-w-sm rounded-2xl p-5 max-h-[90vh] overflow-y-auto">
            <div class="flex justify-between items-center mb-4">
                <h3 class="font-bold text-white text-sm">⚙️ Dawati la Mmiliki (Adrian)</h3>
                <button onclick="closeAdminModal()" class="text-slate-400 text-sm font-bold">✕</button>
            </div>
            <div id="admin-auth-box" class="space-y-3">
                <input id="admin-password" type="password" placeholder="Password ya Admin (adrian123)..." class="w-full bg-[#050811] border border-slate-700 rounded-xl p-2.5 text-xs text-white">
                <button onclick="loginAdmin()" class="w-full bg-emerald-500 text-slate-950 font-bold py-2 rounded-xl text-xs">Ingia Kama Mmiliki</button>
            </div>
            <div id="admin-panel" class="hidden space-y-4 text-xs">
                <div class="p-2.5 bg-emerald-950/60 border border-emerald-800/40 rounded-xl text-emerald-300 font-bold text-center">
                    👑 Hali ya Mmiliki: Umefunguliwa Kuona VIP Moja kwa Moja!
                </div>
                <div>
                    <label class="text-slate-400 block mb-1">Link Yako ya Matangazo (Monetag):</label>
                    <input id="admin-ad-link" type="text" class="w-full bg-[#050811] border border-slate-700 rounded-xl p-2 text-cyan-400">
                </div>
                <div>
                    <label class="text-slate-400 block mb-1">Google Gemini API Key:</label>
                    <input id="admin-gemini-key" type="password" placeholder="AIzaSy..." class="w-full bg-[#050811] border border-slate-700 rounded-xl p-2 text-white">
                </div>
                <div>
                    <label class="text-slate-400 block mb-1">Namba Yako ya WhatsApp:</label>
                    <input id="admin-phone" type="text" class="w-full bg-[#050811] border border-slate-700 rounded-xl p-2 text-white">
                </div>
                <div>
                    <label class="text-slate-400 block mb-1">PIN ya Leo ya Kufungua VIP:</label>
                    <input id="admin-pin-setting" type="text" class="w-full bg-[#050811] border border-slate-700 rounded-xl p-2 text-emerald-400 font-bold text-base">
                </div>
                <button onclick="saveAdminSettings()" class="w-full bg-emerald-500 text-slate-950 font-bold py-2 rounded-xl">Hifadhi Mabadiliko</button>
            </div>
        </div>
    </div>

    <!-- Script Logic Yenye FotMob Direct Integration -->
    <script>
        let ownerPhone = localStorage.getItem('owner_whatsapp') || '255795759388';
        let secretPin = localStorage.getItem('vip_secret_pin') || '7841';
        let geminiKey = localStorage.getItem('gemini_api_key') || '';
        let adLinkUrl = localStorage.getItem('ad_network_link') || 'https://sportybet.com';
        let isOwnerLoggedIn = localStorage.getItem('is_admin_logged_in') === 'true';

        let singleBase64 = null;
        let trainImagesList = [];
        let currentTrainData = null;

        if (isOwnerLoggedIn) unlockVipForAdmin();

        function switchTab(tab) {
            ['tips', 'fotmob', 'train', 'audit', 'offers'].forEach(t => {
                document.getElementById('page-' + t).classList.add('hidden');
                document.getElementById('tab-btn-' + t).className = 'tab-inactive py-2 rounded-xl text-center transition';
            });
            document.getElementById('page-' + tab).classList.remove('hidden');
            document.getElementById('tab-btn-' + tab).className = 'tab-active py-2 rounded-xl text-center transition';

            if (tab === 'fotmob') {
                fetchFotmobLiveMatches();
            }
        }

        // ================= KUVUTA MECHI ZA LEO KUTOKA FOTMOB (BURE 100%) =================
        async function fetchFotmobLiveMatches() {
            const container = document.getElementById('fotmob-matches-container');
            container.innerHTML = `<div class="text-center py-8 text-xs text-slate-400 animate-pulse">⏳ Inavuta mechi halisi kutoka FotMob API...</div>`;

            const today = new Date();
            const y = today.getFullYear();
            const m = String(today.getMonth() + 1).padStart(2, '0');
            const d = String(today.getDate()).padStart(2, '0');
            const dateStr = `${y}${m}${d}`;

            // API ya FotMob kupitia CORS Proxy ili isizuiwe
            const targetUrl = `https://www.fotmob.com/api/matches?date=${dateStr}`;
            const proxyUrl = `https://corsproxy.io/?${encodeURIComponent(targetUrl)}`;

            try {
                const res = await fetch(proxyUrl);
                const data = await res.json();
                const leagues = data.leagues || [];

                let matchesHtml = '';
                let count = 0;

                leagues.forEach(lg => {
                    // Chuja ligi maarufu za kwanza
                    const lgMatches = lg.matches || [];
                    lgMatches.forEach(m => {
                        if (count < 20) {
                            const home = m.home.name;
                            const away = m.away.name;
                            const status = m.status.reason ? m.status.reason.short : (m.status.liveTime ? 'LIVE ' + m.status.liveTime.short : m.time);
                            const homeScore = m.home.score !== undefined ? m.home.score : '-';
                            const awayScore = m.away.score !== undefined ? m.away.score : '-';

                            matchesHtml += `
                            <div class="bg-[#0b1120] border border-slate-800 rounded-2xl p-3 shadow-sm hover:border-emerald-500/50 transition">
                                <div class="flex justify-between items-center text-[10px] text-slate-400 mb-1.5 border-b border-slate-800 pb-1">
                                    <span>${lg.name} • ${lg.country}</span>
                                    <span class="font-bold text-emerald-400">${status}</span>
                                </div>
                                <div class="flex justify-between items-center py-1 font-bold text-xs text-white">
                                    <span>${home}</span>
                                    <span class="px-2 py-0.5 bg-[#050811] rounded border border-slate-800 text-emerald-400">${homeScore} : ${awayScore}</span>
                                    <span>${away}</span>
                                </div>
                                <button onclick="analyzeSelectedFotmobMatch('${home}', '${away}', '${lg.name}')" class="w-full mt-2 py-1.5 bg-slate-900 hover:bg-emerald-500 hover:text-slate-950 border border-slate-700 rounded-xl text-[11px] font-bold text-emerald-400 transition">
                                    ⚡ Chambua Mechi Hii kwa AI
                                </button>
                            </div>
                            `;
                            count++;
                        }
                    });
                });

                if (count === 0) {
                    container.innerHTML = `<div class="p-4 bg-[#0b1120] border border-slate-800 rounded-xl text-center text-xs text-slate-400">Hakuna mechi iliyopatikana FotMob kwa sasa.</div>`;
                } else {
                    container.innerHTML = matchesHtml;
                }
            } catch(e) {
                // Kama Proxy ikikwama, tumia mechi za wazi za ESPN kama mbadala
                fallbackToOpenLiveScores(container);
            }
        }

        async function fallbackToOpenLiveScores(container) {
            try {
                const res = await fetch('https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/scoreboard');
                const data = await res.json();
                const events = data.events || [];
                let html = '';
                events.forEach(ev => {
                    const comp = ev.competitions[0];
                    const home = comp.competitors.find(c => c.homeAway === 'home').team.name;
                    const away = comp.competitors.find(c => c.homeAway === 'away').team.name;
                    html += `
                    <div class="bg-[#0b1120] border border-slate-800 rounded-2xl p-3 text-xs">
                        <div class="flex justify-between text-[10px] text-slate-400 mb-1">Premier League</div>
                        <div class="font-bold text-white">${home} vs ${away}</div>
                        <button onclick="analyzeSelectedFotmobMatch('${home}', '${away}', 'Premier League')" class="w-full mt-2 py-1.5 bg-slate-900 border border-slate-700 text-emerald-400 font-bold rounded-xl text-[11px]">
                            ⚡ Chambua Mechi Hii
                        </button>
                    </div>`;
                });
                container.innerHTML = html || `<div class="text-xs text-center text-slate-400">Jaribu tena baada ya sekunde chache.</div>`;
            } catch(err) {
                container.innerHTML = `<div class="text-xs text-center text-slate-400">Mtandao unasita kidogo, bonyeza Refresh hapo juu.</div>`;
            }
        }

        // KUCHAMBUA MECHI ILIYOCHAGULIWA MOJA KWA MOJA KUTOKA FOTMOB
        async function analyzeSelectedFotmobMatch(home, away, league) {
            if (!geminiKey) {
                alert("Weka Gemini API Key yako kwanza kwenye ⚙️ Admin!");
                openAdminModal();
                return;
            }

            switchTab('tips');
            document.getElementById('free-teams').innerText = `${home} vs ${away}`;
            document.getElementById('free-league').innerText = league;
            document.getElementById('free-tip').innerText = "⏳ Inachambua takwimu za FotMob...";

            const prompt = `
            WEWE NI MCHAMBUZI WA SOKA.
            Chambua mechi hii halisi ya FotMob: ${home} vs ${away} (${league}).
            Toa takwimu za msimamo halisi, H2H, magoli, na soko salama (1X au Over 1.5).
            Jaza JSON:
            {
              "freeTicket": { "league": "${league}", "teams": "${home} vs ${away}", "tip": "1X au Over 1.5", "odds": "1.25" },
              "adTicket": { "league": "${league}", "teams": "${home} vs ${away}", "tip": "Tip", "odds": "1.45" },
              "vipTicket": { "league": "${league}", "teams": "${home} vs ${away} (VIP)", "tip": "VIP Tip", "odds": "1.90" },
              "audit": {
                "match": "${home} vs ${away}",
                "standings": "Msimamo halisi wa timu hizi",
                "xg": "Hesabu ya magoli",
                "h2h": "Rekodi ya mechi walizokutana",
                "verdict": "Mtego ulioshtukiwa"
              }
            }
            `;

            try {
                const models = ["gemini-2.5-flash", "gemini-3.5-flash-lite", "gemini-2.5-pro"];
                let responseData = null;
                for (let m of models) {
                    try {
                        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${geminiKey}`, {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
                        });
                        const json = await res.json();
                        if (json.candidates && json.candidates[0].content.parts[0].text) {
                            responseData = json.candidates[0].content.parts[0].text;
                            break;
                        }
                    } catch(e) {}
                }

                const result = JSON.parse(responseData.replace(/```json|```/g, "").trim());
                document.getElementById('free-tip').innerText = "🎯 TIP: " + result.freeTicket.tip;
                document.getElementById('free-odds').innerText = "Odds " + result.freeTicket.odds;
                document.getElementById('ad-teams').innerText = result.adTicket.teams;
                document.getElementById('ad-tip').innerText = "🎯 TIP: " + result.adTicket.tip;
                document.getElementById('vip-teams').innerText = result.vipTicket.teams;
                document.getElementById('vip-tip').innerText = "🎯 VIP TIP: " + result.vipTicket.tip;

                document.getElementById('audit-match-title').innerText = result.audit.match;
                document.getElementById('audit-standings').innerText = result.audit.standings;
                document.getElementById('audit-xg').innerText = result.audit.xg;
                document.getElementById('audit-h2h').innerText = result.audit.h2h;
                document.getElementById('audit-verdict').innerText = result.audit.verdict;

                alert(`✅ Mechi ya ${home} vs ${away} imechambuliwa kwa data za FotMob!`);
            } catch(e) {
                alert("Hitilafu wakati wa kuchambua: " + e.message);
            }
        }

        // ================= AUTO IMAGE COMPRESSOR & AI VISION =================
        function compressImage(file, maxWidth = 1000, quality = 0.75) {
            return new Promise((resolve) => {
                const reader = new FileReader();
                reader.readAsDataURL(file);
                reader.onload = (event) => {
                    const img = new Image();
                    img.src = event.target.result;
                    img.onload = () => {
                        const canvas = document.createElement('canvas');
                        let width = img.width;
                        let height = img.height;
                        if (width > maxWidth) {
                            height = Math.round((height * maxWidth) / width);
                            width = maxWidth;
                        }
                        canvas.width = width;
                        canvas.height = height;
                        const ctx = canvas.getContext('2d');
                        ctx.drawImage(img, 0, 0, width, height);
                        const compUrl = canvas.toDataURL('image/jpeg', quality);
                        resolve({ dataUrl: compUrl, base64: compUrl.split(',')[1] });
                    };
                };
            });
        }

        async function handleSingleImageSelect(event) {
            const file = event.target.files[0];
            if (file) {
                document.getElementById('file-label-text').innerText = "⏳ Inapakia screenshot...";
                const comp = await compressImage(file);
                singleBase64 = comp.base64;
                document.getElementById('image-preview').src = comp.dataUrl;
                document.getElementById('image-preview-container').classList.remove('hidden');
                document.getElementById('file-label-text').innerText = "✅ Screenshot Imepanda Tayari!";
            }
        }

        async function handleMultipleTrainImages(event) {
            const files = event.target.files;
            trainImagesList = [];
            const grid = document.getElementById('train-preview-grid');
            grid.innerHTML = '';
            if (files && files.length > 0) {
                grid.classList.remove('hidden');
                document.getElementById('train-label-text').innerText = `⏳ Inachakata screenshot ${files.length}...`;
                for (let i = 0; i < files.length; i++) {
                    const comp = await compressImage(files[i]);
                    trainImagesList.push(comp.base64);
                    const thumb = document.createElement('div');
                    thumb.className = "h-20 rounded-lg overflow-hidden border border-slate-700 relative";
                    thumb.innerHTML = `<img src="${comp.dataUrl}" class="w-full h-full object-cover"><span class="absolute bottom-1 right-1 bg-black/80 text-[9px] px-1 rounded text-white font-bold">#${i+1}</span>`;
                    grid.appendChild(thumb);
                }
                document.getElementById('train-label-text').innerText = `✅ Screenshot ${files.length} Zimepanda!`;
            }
        }

        async function startAiVisionAnalysis() {
            if (!singleBase64) {
                alert("Tafadhali chagua screenshot ya mechi za leo kwanza!");
                return;
            }
            if (!geminiKey) {
                alert("Weka Gemini API Key kwanza kwenye ⚙️ Admin!");
                openAdminModal();
                return;
            }

            const btn = document.getElementById('btn-analyze');
            btn.innerText = "⏳ AI Inasoma Majina Kwenye Screenshot...";
            btn.disabled = true;

            const prompt = `
            WEWE NI MCHAMBUZI WA KINA WA TAKWIMU ZA SOKA.
            SOMA PICHA HII KWA UMAKINI MKUBWA SANA.
            PIGA MARUFUKU KUBUNI TIMU: Tumia timu ZILIZOMO KWENYE PICHA HII PEKEE.
            Kama picha ina mechi 2 au 3 tu, tumia mechi hizo hizo bila kurudia timu!
            Toa takwimu halisi na ujaze tiketi zote:
            {
              "freeTicket": { "league": "Ligi", "teams": "Timu A vs B", "tip": "1X au Over 1.5", "odds": "1.25" },
              "adTicket": { "league": "Ligi", "teams": "Timu C vs D", "tip": "Tip", "odds": "1.50" },
              "vipTicket": { "league": "Ligi", "teams": "Timu E vs F", "tip": "Tip", "odds": "2.00" },
              "audit": {
                "match": "Timu A vs B",
                "standings": "Msimamo halisi wa timu hizi",
                "xg": "Tathmini halisi ya magoli",
                "h2h": "Rekodi halisi ya H2H",
                "verdict": "Mtego ulioshtukiwa"
              }
            }
            `;

            try {
                const models = ["gemini-2.5-flash", "gemini-3.5-flash-lite", "gemini-2.5-pro"];
                let responseData = null;
                for (let m of models) {
                    try {
                        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${geminiKey}`, {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ contents: [{ parts: [{ text: prompt }, { inline_data: { mime_type: "image/jpeg", data: singleBase64 } }] }] })
                        });
                        const json = await res.json();
                        if (json.candidates && json.candidates[0].content.parts[0].text) {
                            responseData = json.candidates[0].content.parts[0].text;
                            break;
                        }
                    } catch(e) {}
                }

                const result = JSON.parse(responseData.replace(/```json|```/g, "").trim());
                document.getElementById('free-league').innerText = result.freeTicket.league;
                document.getElementById('free-teams').innerText = result.freeTicket.teams;
                document.getElementById('free-tip').innerText = "🎯 TIP: " + result.freeTicket.tip;
                document.getElementById('free-odds').innerText = "Odds " + result.freeTicket.odds;
                document.getElementById('ad-teams').innerText = result.adTicket.teams;
                document.getElementById('ad-tip').innerText = "🎯 TIP: " + result.adTicket.tip;
                document.getElementById('vip-teams').innerText = result.vipTicket.teams;
                document.getElementById('vip-tip').innerText = "🎯 VIP TIP: " + result.vipTicket.tip;

                document.getElementById('audit-match-title').innerText = result.audit.match;
                document.getElementById('audit-standings').innerText = result.audit.standings;
                document.getElementById('audit-xg').innerText = result.audit.xg;
                document.getElementById('audit-h2h').innerText = result.audit.h2h;
                document.getElementById('audit-verdict').innerText = result.audit.verdict;

                alert("🎉 Uchambuzi umekamilika kwa mechi zako halisi za kwenye screenshot!");
            } catch(err) {
                alert("Hitilafu: " + err.message);
            } finally {
                btn.innerText = "⚡ Kagua Mechi Zilizopo & Jaza Tiketi 3";
                btn.disabled = false;
            }
        }

        // MEGA TRAIN ANALYSIS
        async function startMegaTrainAnalysis() {
            if (trainImagesList.length === 0) {
                alert("Tafadhali chagua screenshot ya mechi za wiki kwanza!");
                return;
            }
            if (!geminiKey) {
                alert("Weka Gemini API Key kwanza kwenye ⚙️ Admin!");
                openAdminModal();
                return;
            }

            const btn = document.getElementById('btn-analyze-train');
            btn.innerText = `⏳ Inachambua Screenshot Zote Bila Kurudia...`;
            btn.disabled = true;

            const prompt = `
            WEWE NI MCHAMBUZI WA SOKA. SOMA SCREENSHOT ZOTE ${trainImagesList.length}.
            PIGA MARUFUKU KURUDIA MECHI. Mechi moja = Tip moja pekee!
            Toa JSON:
            {
              "totalOdds": "3.50",
              "trainMatches": [
                { "match": "Timu A vs B", "league": "Ligi", "tip": "1X", "odds": "1.25" }
              ],
              "advice": "Ushauri wa treni hili."
            }
            `;

            try {
                const parts = [{ text: prompt }];
                trainImagesList.forEach(b64 => {
                    parts.push({ inline_data: { mime_type: "image/jpeg", data: b64 } });
                });

                const models = ["gemini-2.5-flash", "gemini-3.5-flash-lite", "gemini-2.5-pro"];
                let responseData = null;
                for (let m of models) {
                    try {
                        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${geminiKey}`, {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ contents: [{ parts }] })
                        });
                        const json = await res.json();
                        if (json.candidates && json.candidates[0].content.parts[0].text) {
                            responseData = json.candidates[0].content.parts[0].text;
                            break;
                        }
                    } catch(e) {}
                }

                const result = JSON.parse(responseData.replace(/```json|```/g, "").trim());
                currentTrainData = result;

                document.getElementById('train-total-odds-badge').innerText = `Jumla ya Odds: ~${result.totalOdds}`;
                document.getElementById('train-matches-list').innerHTML = result.trainMatches.map((m, idx) => `
                    <div class="bg-[#0b1120] border border-slate-800 rounded-xl p-3 flex justify-between items-center text-xs">
                        <div>
                            <div class="text-[10px] text-slate-400 font-bold">${m.league} • #${idx+1}</div>
                            <div class="font-bold text-white mt-0.5">${m.match}</div>
                            <div class="text-[11px] font-black text-emerald-400 mt-1">🎯 ${m.tip}</div>
                        </div>
                        <div class="bg-[#050811] border border-amber-500/40 text-amber-400 font-black px-2.5 py-1 rounded-lg text-xs">
                            ${m.odds}
                        </div>
                    </div>
                `).join('');

                document.getElementById('train-actions').classList.remove('hidden');
                alert(`🎉 Treni limekamilika na mechi ${result.trainMatches.length}!`);
            } catch(err) {
                alert("Hitilafu: " + err.message);
            } finally {
                btn.innerText = "🚂 Unda Treni la Ushindi";
                btn.disabled = false;
            }
        }

        // WhatsApp & Canvas Slip
        function shareTrainWhatsApp() {
            if (!currentTrainData) return;
            let text = `🚂 *BETPRO MEGA TRAIN* 🚂\n💰 *Odds:* ~${currentTrainData.totalOdds}\n\n`;
            currentTrainData.trainMatches.forEach((m, i) => {
                text += `${i+1}. ⚽ ${m.match} [${m.league}]\n   🎯 *Tip:* ${m.tip} (Odds ${m.odds})\n\n`;
            });
            text += `🔗 Fungua hapa: https://adrian-snowy.vercel.app`;
            window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
        }

        function downloadTrainSlip() {
            if (!currentTrainData) return;
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            const width = 800;
            const height = 240 + (currentTrainData.trainMatches.length * 85);
            canvas.width = width;
            canvas.height = height;

            ctx.fillStyle = '#050811';
            ctx.fillRect(0, 0, width, height);
            const grad = ctx.createLinearGradient(0, 0, width, 100);
            grad.addColorStop(0, '#d97706');
            grad.addColorStop(1, '#0b1120');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, width, 100);

            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 30px sans-serif';
            ctx.fillText('🚂 BETPRO TRAIN • ACCUMULATOR', 40, 50);
            ctx.fillStyle = '#fde68a';
            ctx.font = 'bold 18px sans-serif';
            ctx.fillText(`Jumla ya Odds: ~${currentTrainData.totalOdds} • Mechi ${currentTrainData.trainMatches.length}`, 40, 85);

            let currentY = 130;
            currentTrainData.trainMatches.forEach((m, idx) => {
                ctx.fillStyle = '#0b1120';
                ctx.fillRect(40, currentY, width - 80, 75);
                ctx.strokeStyle = '#334155';
                ctx.strokeRect(40, currentY, width - 80, 75);
                ctx.fillStyle = '#94a3b8';
                ctx.font = '12px sans-serif';
                ctx.fillText(`[${m.league}] #${idx+1}`, 60, currentY + 24);
                ctx.fillStyle = '#ffffff';
                ctx.font = 'bold 18px sans-serif';
                ctx.fillText(m.match, 60, currentY + 48);
                ctx.fillStyle = '#10b981';
                ctx.font = 'bold 16px sans-serif';
                ctx.fillText(`🎯 TIP: ${m.tip}`, 60, currentY + 70);
                ctx.fillStyle = '#f59e0b';
                ctx.font = 'bold 16px sans-serif';
                ctx.fillText(`Odds ${m.odds}`, width - 180, currentY + 45);
                currentY += 85;
            });

            const link = document.createElement('a');
            link.download = `Train_Odds_${currentTrainData.totalOdds}.png`;
            link.href = canvas.toDataURL('image/png');
            link.click();
        }

        function triggerAdUnlock() {
            window.open(adLinkUrl, "_blank");
            const btn = document.getElementById('ad-unlock-btn');
            let timeLeft = 4;
            btn.disabled = true;
            const cd = setInterval(() => {
                if (timeLeft > 0) {
                    btn.innerText = `⏳ Tangazo Linafunguka... (${timeLeft}s)`;
                    timeLeft--;
                } else {
                    clearInterval(cd);
                    document.getElementById('ad-lock-overlay').classList.add('hidden');
                    document.getElementById('ad-matches-list').classList.remove('blur-md', 'select-none', 'pointer-events-none', 'opacity-40');
                    document.getElementById('ad-ticket-badge').innerText = "Imefunguliwa na Tangazo ✅";
                    btn.innerText = "⚡ Gusa Hapa Kutazama Tangazo";
                    btn.disabled = false;
                }
            }, 1000);
        }

        function unlockVipForAdmin() {
            document.getElementById('vip-lock-overlay').classList.add('hidden');
            document.getElementById('vip-matches-list').classList.remove('blur-md', 'select-none', 'pointer-events-none', 'opacity-40');
            document.getElementById('vip-status-badge').innerText = "Imefunguliwa na Mmiliki 👑";
        }

        function unlockVip() {
            const entered = document.getElementById('vip-pin-input').value.trim();
            if (entered === secretPin.trim()) {
                document.getElementById('vip-lock-overlay').classList.add('hidden');
                document.getElementById('vip-matches-list').classList.remove('blur-md', 'select-none', 'pointer-events-none', 'opacity-40');
                document.getElementById('vip-status-badge').innerText = "Imefunguliwa ✅";
                alert("✅ VIP Slip Imefunguliwa!");
            } else {
                alert("❌ PIN sio sahihi!");
            }
        }

        const msg = encodeURIComponent("Habari kiongozi, nahitaji nenosiri (PIN) la kufungua VIP Slip ya leo. Nitalipia TZS 1,000 kwa M-Pesa / Tigo Pesa sasa hivi.");
        document.getElementById('whatsapp-pay-btn').href = `https://wa.me/${ownerPhone}?text=${msg}`;
        document.getElementById('tip-phone-display').innerText = `+${ownerPhone}`;
        document.getElementById('affiliate-link-btn').href = adLinkUrl;

        function openAdminModal() { document.getElementById('admin-modal').classList.remove('hidden'); }
        function closeAdminModal() { document.getElementById('admin-modal').classList.add('hidden'); }

        function loginAdmin() {
            if (document.getElementById('admin-password').value === "adrian123") {
                document.getElementById('admin-auth-box').classList.add('hidden');
                document.getElementById('admin-panel').classList.remove('hidden');
                document.getElementById('admin-phone').value = ownerPhone;
                document.getElementById('admin-pin-setting').value = secretPin;
                document.getElementById('admin-gemini-key').value = geminiKey;
                document.getElementById('admin-ad-link').value = adLinkUrl;
                localStorage.setItem('is_admin_logged_in', 'true');
                unlockVipForAdmin();
            } else {
                alert("Password sio sahihi!");
            }
        }

        function saveAdminSettings() {
            ownerPhone = document.getElementById('admin-phone').value.trim();
            secretPin = document.getElementById('admin-pin-setting').value.trim();
            geminiKey = document.getElementById('admin-gemini-key').value.trim();
            adLinkUrl = document.getElementById('admin-ad-link').value.trim() || 'https://sportybet.com';

            localStorage.setItem('owner_whatsapp', ownerPhone);
            localStorage.setItem('vip_secret_pin', secretPin);
            localStorage.setItem('gemini_api_key', geminiKey);
            localStorage.setItem('ad_network_link', adLinkUrl);

            alert("Mipangilio Imehifadhiwa!");
            closeAdminModal();
            location.reload();
        }
    </script>
</body>
</html>
