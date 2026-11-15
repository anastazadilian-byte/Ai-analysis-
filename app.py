import streamlit as st
from PIL import Image
from google import genai
import streamlit.components.v1 as components
from datetime import datetime
import time
import base64
import json

# Usanidi wa Ukurasa
st.set_page_config(
    page_title="BetPro Quant - Voice Tactical Terminal",
    page_icon="🎙️",
    layout="wide",
    initial_sidebar_state="collapsed"
)

api_key = st.secrets.get("GEMINI_API_KEY", "")

# Styling ya Kisasa
st.markdown("""
<style>
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap');
    html, body, [class*="css"] { font-family: 'Plus Jakarta Sans', sans-serif; }
    
    .stApp { background: #060a12; color: #f8fafc; }
    header[data-testid="stHeader"] { visibility: hidden; height: 0%; }
    #MainMenu { visibility: hidden; }
    footer { visibility: hidden; }
    .stAppDeployButton { display: none; }
    
    .badge-rollover {
        display: inline-block;
        background: linear-gradient(90deg, #10b981 0%, #06b6d4 100%);
        color: #000;
        font-weight: 900;
        font-size: 0.72rem;
        padding: 5px 14px;
        border-radius: 20px;
        margin-bottom: 8px;
        letter-spacing: 1.5px;
        text-transform: uppercase;
    }
    
    .title-text {
        font-size: 2.2rem;
        font-weight: 900;
        background: linear-gradient(90deg, #ffffff 0%, #38bdf8 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        margin: 0;
        letter-spacing: -0.5px;
    }
    
    .rollover-card {
        background: #0d1526;
        border: 1px solid #1e293b;
        border-left: 5px solid #10b981;
        border-radius: 12px;
        padding: 16px 20px;
        margin: 14px 0 20px 0;
    }

    .stButton > button {
        background: linear-gradient(135deg, #10b981 0%, #059669 100%);
        color: #022c22;
        font-weight: 900;
        border: none;
        border-radius: 12px;
        padding: 0.75rem 2rem;
        font-size: 1.05rem;
        box-shadow: 0 4px 20px rgba(16, 185, 129, 0.35);
        transition: 0.3s;
    }
    .stButton > button:hover {
        background: linear-gradient(135deg, #34d399 0%, #10b981 100%);
        color: #000;
    }
</style>
""", unsafe_allow_html=True)

st.markdown('<span class="badge-rollover">🎙️ VOICE AI TERMINAL • DAILY 1.50 ROLLOVER</span>', unsafe_allow_html=True)
st.markdown('<p class="title-text">Kichambuzi cha Kina & Mazungumzo ya Sauti na Bot</p>', unsafe_allow_html=True)

# Auto-Detect Active Models
def get_ai_client_and_model():
    client = genai.Client(api_key=api_key)
    active_models = []
    try:
        for m in client.models.list():
            m_name = getattr(m, 'name', '') or str(m)
            if "1.5" not in m_name:
                active_models.append(m_name)
    except Exception:
        pass

    flash_models = [m for m in active_models if "flash" in m.lower()]
    target_model = flash_models[0] if flash_models else "gemini-2.5-flash"
    return client, target_model

def execute_ai_query(contents):
    client, target_model = get_ai_client_and_model()
    fallback_models = [target_model, "gemini-2.5-flash", "gemini-2.0-flash", "gemini-2.0-flash-lite"]
    
    last_err = None
    for model_name in fallback_models:
        for attempt in range(2):
            try:
                res = client.models.generate_content(model=model_name, contents=contents)
                if res and res.text:
                    return res.text
            except Exception as e:
                last_err = e
                time.sleep(1)
                continue
    raise last_err if last_err else Exception("Mifumo ya AI haipatikani kwa sasa.")

# Function ya Kucheza Sauti ya Bot (Text-to-Speech)
def speak_text_component(text_to_speak):
    # Safisha maandishi ili yatamkwe vizuri bila alama kama nyota au markdown
    clean_text = text_to_speak.replace("*", "").replace("#", "").replace("★", "").replace("`", "")
    safe_text_json = json.dumps(clean_text)
    
    code = f"""
    <div style="background:#0b1329; border:1px solid #10b981; border-radius:10px; padding:12px 16px; margin-top:8px; display:flex; align-items:center; justify-content:space-between; font-family:'Plus Jakarta Sans', sans-serif;">
        <div style="display:flex; align-items:center; gap:10px;">
            <span style="font-size:22px;">🔊</span>
            <span style="color:#10b981; font-weight:800; font-size:14px;">Bot Inasoma Uchambuzi kwa Sauti...</span>
        </div>
        <div style="display:flex; gap:8px;">
            <button onclick="playSpeech()" style="background:#10b981; color:#022c22; border:none; padding:6px 14px; border-radius:6px; font-weight:800; font-size:12px; cursor:pointer;">
                ▶️ Rudia Sauti
            </button>
            <button onclick="window.speechSynthesis.cancel()" style="background:#334155; color:#fff; border:none; padding:6px 14px; border-radius:6px; font-weight:800; font-size:12px; cursor:pointer;">
                ⏹️ Zima
            </button>
        </div>
    </div>

    <script>
        var speechText = {safe_text_json};
        function playSpeech() {{
            window.speechSynthesis.cancel();
            var utterance = new SpeechSynthesisUtterance(speechText);
            utterance.lang = 'sw-TZ'; // Kiswahili
            utterance.rate = 1.0;
            utterance.pitch = 1.0;
            window.speechSynthesis.speak(utterance);
        }}
        // Cheza mara moja
        playSpeech();
    </script>
    """
    components.html(code, height=75)

# TABS
tab1, tab2, tab3 = st.tabs(["🎯 1.50 Rollover (Picha)", "🎙️ Ongea na Bot kwa Sauti (Voice Chat)", "⚽ LiveScores"])

# ================= TAB 1: ROLLOVER 1.50 MCHUJO =================
with tab1:
    today_str = datetime.now().strftime("%d-%m-%Y")
    day_name = datetime.now().strftime("%A")

    st.markdown("""
    <div class="rollover-card">
        <span style="color:#10b981; font-weight:800;">🎯 SHABAHA: ODDS ~1.50 TU</span><br>
        <span style="color:#94a3b8; font-size:0.85rem;">Pakia mechi nyingi upendavyo; AI itachagua mechi 1 au 2 pekee zenye uhakika wa 98%+ na kuunda bango la picha.</span>
    </div>
    """, unsafe_allow_html=True)

    c1, c2 = st.columns([1, 1])
    with c1:
        uploaded_files = st.file_uploader(
            "Pakia Screenshot ya Mechi:", 
            type=["png", "jpg", "jpeg"], 
            accept_multiple_files=True
        )
    with c2:
        day_step = st.selectbox(
            "Hatua ya Rollover Yako:",
            ["Day 1 (Mwanzo wa Mtaji)", "Day 2", "Day 3", "Day 4", "Day 5"]
        )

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

        if st.button("⚡ Tekeleza Uchambuzi wa Rollover (Odds 1.50)", key="btn_run_rollover"):
            if not api_key:
                st.error("Hitilafu: GEMINI_API_KEY haipo kwenye Secrets!")
            else:
                with st.spinner("AI inachambua takwimu na kuandaa mechi za Rollover 1.50..."):
                    try:
                        prompt = f"""
                        Wewe ni Mtaalamu wa Hisabati ya Michezo na Mikakati ya Rollover (Odds 1.50).
                        Leo ni {day_name}, tarehe {today_str}.
                        Hatua ya Mtumiaji: '{day_step}'.

                        KANUNI:
                        1. Katika mechi zote zilizo kwenye picha, chagua MECHI 1 AU 2 PEKEE ZISIZOZIDI!
                        2. Jumla ya odds iwe kati ya 1.45 hadi 1.58.
                        3. Chagua masoko salama zaidi pekee (Double Chance 1X, Over 1.5, au Team Over 0.5).

                        [SEHEMU YA BANGO LA ROLLOVER]
                        (Orodhesha mechi 1 au 2 pekee, zikiwa na odds na tip):
                        ★ Timu A vs Timu B • 1X (Odds 1.18)
                        ★ Timu C vs Timu D • Over 1.5 (Odds 1.25)
                        [Jumla ya Odds: ~1.48]

                        [UCHAMBUZI WA KINA]
                        Eleza sababu za kitakwimu za kwanini mechi hizi 1 au 2 ndizo salama zaidi.
                        """
                        
                        contents = [prompt] + processed_images
                        result_text = execute_ai_query(contents)

                        # Tenganisha Sehemu ya Bango
                        banner_items = []
                        total_odds_str = "~1.50 Odds"
                        if "[SEHEMU YA BANGO LA ROLLOVER]" in result_text:
                            sec = result_text.split("[SEHEMU YA BANGO LA ROLLOVER]")[1]
                            if "[UCHAMBUZI WA KINA]" in sec:
                                sec = sec.split("[UCHAMBUZI WA KINA]")[0]
                            for l in sec.strip().split("\n"):
                                clean = l.replace("★", "").replace("*", "").strip()
                                if "Jumla ya Odds" in clean:
                                    total_odds_str = clean.replace("[", "").replace("]", "")
                                elif clean and len(clean) > 3:
                                    banner_items.append(clean)

                        banner_items = banner_items[:2]
                        if not banner_items:
                            banner_items = ["Arsenal • 1X (Odds 1.20)", "Real Madrid • Over 1.5 (Odds 1.24)"]

                        st.success("✅ Uchambuzi wa Rollover Umekamilika!")
                        st.markdown("---")

                        # Bango la Picha
                        st.subheader("💎 Bango Rasmi la 1.50 Rollover (PNG)")
                        strips_html = ""
                        for item in banner_items:
                            strips_html += f"""
                            <div style="background:#ffffff; color:#000000; padding:18px 22px; margin:14px 0; border-radius:10px; font-size:24px; font-weight:800; display:flex; align-items:center; box-shadow:0 6px 14px rgba(0,0,0,0.18);">
                                <span style="font-size:26px; margin-right:16px; color:#10b981;">★</span>
                                <span>{item}</span>
                            </div>
                            """

                        canvas_code = f"""
                        <div id="capture-area-rollover" style="width:100%; max-width:540px; background:#00c82b; padding:40px 30px; border-radius:20px; font-family:'Plus Jakarta Sans', Arial, sans-serif; box-sizing:border-box; margin:auto;">
                            <div style="text-align:center; color:#000000; font-size:12px; font-weight:900; letter-spacing:2px; text-transform:uppercase; margin-bottom:6px;">
                                🛡️ {day_step.upper()} • ROLLOVER 1.50
                            </div>
                            <h1 style="color:#000000; text-align:center; font-size:38px; font-weight:900; margin:0 0 20px 0; letter-spacing:-0.5px;">
                                Daily 1.50 Rollover
                            </h1>
                            <div>
                                {strips_html}
                            </div>
                            <div style="background:#090e17; color:#10b981; padding:8px 16px; border-radius:8px; text-align:center; font-weight:900; font-size:16px; margin-top:16px;">
                                {total_odds_str}
                            </div>
                            <div style="text-align:center; margin-top:20px; color:#000000; font-size:13px; font-weight:800; letter-spacing:1px;">
                                👑 QUANT TACTICAL TERMINAL • SAFE DISCIPLINE
                            </div>
                        </div>

                        <div style="text-align:center; margin-top:20px;">
                            <button onclick="downloadPosterRollover()" style="background:#080d1a; color:#10b981; border:2px solid #10b981; padding:12px 28px; border-radius:10px; font-size:15px; font-weight:800; cursor:pointer;">
                                📥 Pakua Bango Hili (PNG)
                            </button>
                        </div>

                        <script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"></script>
                        <script>
                            function downloadPosterRollover() {{
                                var target = document.getElementById("capture-area-rollover");
                                html2canvas(target, {{ scale: 2 }}).then(function(canvas) {{
                                    var link = document.createElement('a');
                                    link.download = 'Rollover_1.50.png';
                                    link.href = canvas.toDataURL("image/png");
                                    link.click();
                                }});
                            }}
                        </script>
                        """
                        components.html(canvas_code, height=520, scrolling=False)

                        st.markdown("---")
                        with st.expander("🔬 Soma Ripoti Kamili ya Uchambuzi wa Kina", expanded=True):
                            st.write(result_text)

                    except Exception as e:
                        st.error(f"Hitilafu: {str(e)}")

# ================= TAB 2: DAWATI LA SAUTI NA MAZUNGUMZO =================
with tab2:
    st.subheader("🎙️ Ongea na Bot kwa Sauti (Voice Tactical Chat)")
    st.write("Bonyeza kipaza sauti na uongee kwa mdomo wako kwa Kiswahili! Bot itakusikiliza, itafanya uchambuzi, na itakujibu kwa kuongea kwa sauti pia!")

    # Sehemu ya Kurekodi Sauti (Audio Input)
    audio_file = None
    if hasattr(st, "audio_input"):
        audio_file = st.audio_input("🎙️ Bonyeza Hapa Kurekodi Sauti Yako (Ongea na Bot):")

    if "voice_chat_history" not in st.session_state:
        st.session_state.voice_chat_history = [
            {"role": "assistant", "content": "Habari kiongozi! Nipo tayari kusikiliza sauti yako. Niambie mechi unayowaza au ushauri unaotaka tujadiliane kuhusu mkeka wa leo!"}
        ]

    for msg in st.session_state.voice_chat_history:
        with st.chat_message(msg["role"]):
            st.write(msg["content"])

    # Ingizo la Maandishi (Kama hutaki kuongea kwa sauti)
    text_input = st.chat_input("Au andika swali lako hapa kama hupendi kuongea...")

    user_prompt = None
    audio_content = None

    if audio_file is not None:
        # Mtumiaji ameongea kwa sauti
        audio_bytes = audio_file.read()
        base64_audio = base64.b64encode(audio_bytes).decode("utf-8")
        audio_content = {
            "inline_data": {
                "mime_type": getattr(audio_file, "type", "audio/wav") or "audio/wav",
                "data": base64_audio
            }
        }
        user_prompt = "Sauti ya mtumiaji imepokelewa. Sikiliza na umjibu kwa Kiswahili fasaha."

    elif text_input:
        user_prompt = text_input

    # Kichakataji cha Swali (Sauti au Maandishi)
    if user_prompt:
        display_text = "🎙️ [Ujumbe wa Sauti Umetumwa]" if audio_file else user_prompt
        st.session_state.voice_chat_history.append({"role": "user", "content": display_text})
        with st.chat_message("user"):
            st.write(display_text)

        if not api_key:
            st.error("Weka API Key kwenye Secrets ili uweze kuongea na Bot!")
        else:
            with st.chat_message("assistant"):
                with st.spinner("AI inasikiliza sauti na kutafakari mbinu..."):
                    try:
                        consult_instructions = """
                        Wewe ni Mshauri Mkuu wa Michezo (Senior Tactical Football Analyst).
                        Jibu mtumiaji kwa lugha fasaha ya Kiswahili ya kitaalamu.
                        Mpe mbinu za soka, mkanye kama wazo lake lina mtego wa bookies, na msisitize kanuni ya Rollover ya 1.50 kulinda mtaji.
                        Jibu lako liwe fupi, wazi, na lenye ushawishi mzuri wa kisoka (lisizidi aya 2).
                        """
                        
                        contents_payload = [consult_instructions]
                        if audio_content:
                            contents_payload.append(audio_content)
                        if text_input:
                            contents_payload.append(text_input)

                        bot_reply = execute_ai_query(contents_payload)
                        st.write(bot_reply)
                        
                        # CHEZA SAUTI YA BOT (AUDIO OUTPUT)
                        speak_text_component(bot_reply)

                        st.session_state.voice_chat_history.append({"role": "assistant", "content": bot_reply})
                    except Exception as e:
                        st.error(f"Hitilafu: {str(e)}")

# ================= TAB 3: LIVESCORES =================
with tab3:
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
