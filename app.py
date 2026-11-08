import streamlit as st
from PIL import Image
from google import genai
import streamlit.components.v1 as components
from datetime import datetime
import time

# Usanidi wa Ukurasa
st.set_page_config(
    page_title="BetPro Elite - Tactical Filter (Top 2-3 Matches)",
    page_icon="🎯",
    layout="wide",
    initial_sidebar_state="collapsed"
)

api_key = st.secrets.get("GEMINI_API_KEY", "")

# Styling ya Kisasa
st.markdown("""
<style>
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap');
    html, body, [class*="css"] { font-family: 'Plus Jakarta Sans', sans-serif; }
    
    .stApp { background: #080d1a; color: #f8fafc; }
    header[data-testid="stHeader"] { visibility: hidden; height: 0%; }
    #MainMenu { visibility: hidden; }
    footer { visibility: hidden; }
    .stAppDeployButton { display: none; }
    
    .badge-filter {
        display: inline-block;
        background: #10b981;
        color: #000;
        font-weight: 800;
        font-size: 0.72rem;
        padding: 4px 12px;
        border-radius: 20px;
        margin-bottom: 6px;
        letter-spacing: 1px;
    }
    
    .title-text {
        font-size: 2.1rem;
        font-weight: 800;
        background: linear-gradient(90deg, #10b981 0%, #38bdf8 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        margin: 0;
    }
    
    .card-box {
        background: #0f172a;
        border: 1px solid #1e293b;
        border-left: 4px solid #10b981;
        border-radius: 8px;
        padding: 14px 18px;
        margin: 12px 0 20px 0;
        font-size: 0.9rem;
        color: #94a3b8;
    }

    .stButton > button {
        background: linear-gradient(135deg, #10b981 0%, #059669 100%);
        color: white;
        font-weight: 800;
        border: none;
        border-radius: 10px;
        padding: 0.75rem 2rem;
        font-size: 1.05rem;
        box-shadow: 0 4px 16px rgba(16, 185, 129, 0.3);
        transition: 0.3s;
    }
    .stButton > button:hover {
        background: linear-gradient(135deg, #059669 0%, #047857 100%);
        color: #fff;
    }
</style>
""", unsafe_allow_html=True)

st.markdown('<span class="badge-filter">🎯 ELITE MATCH FILTER • KISAFISHA MITEGO</span>', unsafe_allow_html=True)
st.markdown('<p class="title-text">Mchujo Mkali: Pakia Mechi 10+, AI Ichague Mechi 2 au 3 Bora Zaidi</p>', unsafe_allow_html=True)

st.markdown("""
<div class="card-box">
    🧠 <b>Mchakato wa Kijanja:</b> Pakia screenshot yenye mechi nyingi upendavyo (hata zikiwa 10 au 15). 
    AI itazichambua zote kimyakimya, itatupa mechi zote zenye viashiria vya mitego, na <b>itakuletea mechi 2 au 3 pekee zenye uhakika wa juu zaidi</b> zikiwa na uchambuzi wa kina na bango la picha!
</div>
""", unsafe_allow_html=True)

# Auto-Detect Models
def get_ai_analysis(client, contents):
    active_models = []
    try:
        for m in client.models.list():
            m_name = getattr(m, 'name', '') or str(m)
            if "1.5" not in m_name:
                active_models.append(m_name)
    except Exception:
        pass

    flash_models = [m for m in active_models if "flash" in m.lower()]
    other_models = [m for m in active_models if m not in flash_models]
    final_list = flash_models + other_models

    if not final_list:
        final_list = ["gemini-2.5-flash", "gemini-2.0-flash", "gemini-2.5-pro"]

    last_error = None
    for model_name in final_list:
        for attempt in range(2):
            try:
                res = client.models.generate_content(model=model_name, contents=contents)
                if res and res.text:
                    return res.text
            except Exception as e:
                last_error = e
                time.sleep(1)
                continue

    raise last_error if last_error else Exception("Mifumo ya AI haipatikani kwa sasa.")

# TABS
tab1, tab2 = st.tabs(["📸 Mchujo wa Mechi Nyingi (Elite 2-3)", "⚽ LiveScores Mubashara"])

# ================= TAB 1 =================
with tab1:
    today_str = datetime.now().strftime("%d-%m-%Y")
    day_name = datetime.now().strftime("%A")

    c1, c2 = st.columns([1, 1])
    with c1:
        uploaded_files = st.file_uploader(
            "Pakia Screenshot Yenye Mechi Nyingi (Hata 10+):", 
            type=["png", "jpg", "jpeg"], 
            accept_multiple_files=True
        )
    with c2:
        filter_mode = st.radio(
            "Kiwango cha Mchujo wa AI:",
            ["Chagua Mechi 2 Bora Zaidi ya Zote (Ulinzi wa Hali ya Juu)", "Chagua Mechi 3 Bora Zaidi ya Zote (Uwiano Sawa)"],
            horizontal=False
        )
        target_count = 2 if "2" in filter_mode else 3

    if uploaded_files:
        st.write(f"📸 **Picha Zilizopakiwa:** {len(uploaded_files)}")
        processed_images = []
        grid = st.columns(min(len(uploaded_files), 4))
        for i, f in enumerate(uploaded_files):
            img = Image.open(f).convert("RGB")
            img.thumbnail((1024, 1024), Image.Resampling.LANCZOS)
            processed_images.append(img)
            with grid[i % 4]:
                st.image(img, caption=f"Picha {i+1}", use_container_width=True)

        if st.button(f"🔍 Chuja Mechi Zote & Chagua {target_count} Bora Zaidi", key="btn_run"):
            if not api_key:
                st.error("Hitilafu: GEMINI_API_KEY haipo kwenye Secrets!")
            else:
                with st.spinner(f"AI inakagua mechi zote, inatupa zenye mitego na kuchagua {target_count} zilizo bora zaidi..."):
                    try:
                        client = genai.Client(api_key=api_key)
                        prompt = f"""
                        Wewe ni Mkuu wa Kitengo cha Skauti na Ujasusi wa Michezo (Chief Tactical Betting Scout).
                        Leo ni tarehe {today_str}.

                        MAAGIZO MAKALI YA MCHUJO:
                        1. SOMA PICHA KWA UMAKINI: Angalia mechi zote zilizomo (hata zikiwa 10 au zaidi).
                        2. USICHUKUE MECHI ZA JUU BILA KUFANYA MCHUJO:
                           - Kagua kila mechi kwanza.
                           - TUPA KABISA mechi zote zenye viashiria vya mitego (mfano: timu kubwa iliyo ugenini na yenye odds za mtego, timu zenye uchovu, au dabi za vurugu).
                        3. KUTEUA MECHI {target_count} BORA ZAIDI YA ZOTE:
                           - Kutoka kwenye orodha yote ya mechi, chagua MECHI {target_count} PEKEE ambazo ndizo imara zaidi, zenye nafasi kubwa zaidi ya kutiki bila maumivu.
                           - Kwa mechi hizo {target_count}, toa tip salama kabisa (kama vile 1X/X2, au Over 1.5).

                        MUUNDO WA MAJIBU (ZINGATIA SANA VICHELEZO HIVI):

                        [SEHEMU YA BANGO]
                        (Weka zile mechi {target_count} bora pekee zilizoteuliwa, kila moja kwenye mstari wake na ★ mbele):
                        ★ Timu A vs Timu B (Tip Salama)
                        ★ Timu C vs Timu D (Tip Salama)

                        [KWANINI ZIMESHINDA MECHI NYINGINE ZOTE]
                        Eleza kwa kina uchambuzi wa kiufundi kwa mechi hizi {target_count}:
                        - Mbinu za makocha na safu za ushambuliaji/ulinzi.
                        - Takwimu maalum zilizozifanya zionekane na thamani kubwa kuliko mechi nyingine zote zilizokataliwa.

                        [MITEGO ILIYOGUNDULIWA KWENYE MECHI ZILIZOTUPWA]
                        Taja kwa ufupi mechi kubwa zilizokataliwa kutoka kwenye picha na kwanini AI imeamua kuziacha (nini kilichoonekana kuwa hatari).
                        """
                        
                        contents = [prompt] + processed_images
                        result_text = get_ai_analysis(client, contents)

                        # Kuchuja Mechi za Bango
                        banner_items = []
                        if "[SEHEMU YA BANGO]" in result_text:
                            section = result_text.split("[SEHEMU YA BANGO]")[1]
                            stop_words = ["[KWANINI", "[MITEGO", "---"]
                            for sw in stop_words:
                                if sw in section:
                                    section = section.split(sw)[0]
                            for l in section.strip().split("\n"):
                                clean = l.replace("★", "").replace("-", "").replace("*", "").strip()
                                if clean and len(clean) > 3:
                                    banner_items.append(clean)

                        # Hakikisha hazizidi kiwango kilichopangwa
                        banner_items = banner_items[:target_count]

                        if not banner_items:
                            banner_items = ["Mechi 1 ya Dhahabu (Double Chance)", "Mechi 2 ya Dhahabu (Over 1.5)"][:target_count]

                        st.success(f"✅ Mchujo Umekamilika! AI Imechagua Mechi {len(banner_items)} Bora Zaidi Kati ya Zote!")
                        st.markdown("---")

                        # ================= HTML5 CANVAS BANNER =================
                        st.subheader(f"🖼️ Bango Rasmi: Mechi {len(banner_items)} Bora Zilizoshinda Mchujo")

                        strips_html = ""
                        for item in banner_items:
                            strips_html += f"""
                            <div style="background:#ffffff; color:#000000; padding:18px 22px; margin:14px 0; border-radius:10px; font-size:24px; font-weight:800; display:flex; align-items:center; box-shadow:0 6px 14px rgba(0,0,0,0.18);">
                                <span style="font-size:26px; margin-right:16px; color:#10b981;">★</span>
                                <span>{item}</span>
                            </div>
                            """

                        canvas_code = f"""
                        <div id="capture-area-elite" style="width:100%; max-width:540px; background:#00c82b; padding:40px 30px; border-radius:20px; font-family:'Plus Jakarta Sans', Arial, sans-serif; box-sizing:border-box; margin:auto;">
                            <div style="text-align:center; color:#000000; font-size:12px; font-weight:900; letter-spacing:2px; text-transform:uppercase; margin-bottom:8px;">
                                👑 ELITE SELECTION • BEST {len(banner_items)} PICKS
                            </div>
                            <h1 style="color:#000000; text-align:center; font-size:38px; font-weight:900; margin:0 0 25px 0; letter-spacing:-0.5px;">
                                {day_name} Top Picks
                            </h1>
                            <div>
                                {strips_html}
                            </div>
                            <div style="text-align:center; margin-top:25px; color:#000000; font-size:13px; font-weight:800; letter-spacing:1px;">
                                🛡️ BETPRO TACTICAL TERMINAL • ZERO TRAPS
                            </div>
                        </div>

                        <div style="text-align:center; margin-top:20px;">
                            <button onclick="downloadPosterElite()" style="background:#080d1a; color:#10b981; border:2px solid #10b981; padding:12px 28px; border-radius:10px; font-size:15px; font-weight:800; cursor:pointer;">
                                📥 Pakua Bango Hili (PNG)
                            </button>
                        </div>

                        <script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"></script>
                        <script>
                            function downloadPosterElite() {{
                                var target = document.getElementById("capture-area-elite");
                                html2canvas(target, {{ scale: 2 }}).then(function(canvas) {{
                                    var link = document.createElement('a');
                                    link.download = 'Elite_Picks_{len(banner_items)}_Matches.png';
                                    link.href = canvas.toDataURL("image/png");
                                    link.click();
                                }});
                            }}
                        </script>
                        """
                        components.html(canvas_code, height=480 + (len(banner_items) * 40), scrolling=False)

                        # Ripoti Kamili ya Uchambuzi wa Kina
                        st.markdown("---")
                        with st.expander("🔬 Soma Ripoti ya Kina (Uchambuzi wa Mechi Zilizochaguliwa na Kwanini Nyingine Zimetupwa)", expanded=True):
                            st.write(result_text)

                    except Exception as e:
                        st.error(f"Hitilafu: {str(e)}")

# ================= TAB 2 =================
with tab2:
    today_str = datetime.now().strftime("%d-%m-%Y")
    st.subheader(f"⚽ LiveScores & Ratiba ya Leo ({today_str})")
    components.html(
        """
        <div style="border-radius:12px; overflow:hidden; border:1px solid #334155;">
            <iframe src="https://www.scorebat.com/embed/livescore/" 
                    frameborder="0" width="100%" height="800" 
                    style="width:100%;height:800px;border:none;background:#1e293b;">
            </iframe>
        </div>
        """, 
        height=820, 
        scrolling=True
    )
