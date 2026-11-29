// Interactive Visual Diagrams & Hands-on Mini-Labs for WebSec Portal (localhost:8096)

window.VISUAL_LABS = {
  xp: parseInt(localStorage.getItem("websec_xp") || "150", 10),
  completedLabs: JSON.parse(localStorage.getItem("websec_labs_done") || '["ua","vip"]'),

  awardLab(labId, points) {
    if (!this.completedLabs.includes(labId)) {
      this.completedLabs.push(labId);
      this.xp += points;
      localStorage.setItem("websec_xp", String(this.xp));
      localStorage.setItem("websec_labs_done", JSON.stringify(this.completedLabs));
      if (window.updateXpDisplay) window.updateXpDisplay(true);
    }
  },

  isDone(labId) {
    return this.completedLabs.includes(labId);
  }
};

// ============================================================================
// CHAPTER 1 VISUALIZER: Interactive HTTP Packet & Cookie Flow
// ============================================================================
window.ch1Step = 0;
window.renderCh1Visual = function () {
  const steps = [
    {
      title: "שלב 1: הלחיצה בדפדפן (צד־לקוח)",
      desc: "אתה לוחץ על כפתור באתר הפיצה. הדפדפן שלך אורז מעטפת HTTP עם הכתובת, הכותרות (User-Agent) והעוגיות השמורות (pizza_session).",
      activeNode: "client",
      arrow: "none",
      packet: "GET /history HTTP/1.1\nHost: pizzaluigi\nUser-Agent: Chrome/130\nCookie: pizza_session=V2ScSD..."
    },
    {
      title: "שלב 2: המעטפה טסה ברשת אל השרת",
      desc: "בדרך לשרת אפשר לצפות במעטפה (ב־Network ב־F12) או אפילו לעצור ולערוך אותה (בתוכנת Fiddler)!",
      activeNode: "net",
      arrow: "toServer",
      packet: "📦 בדרך לשרת...\n[ כותרת: User-Agent ] [ עוגייה: pizza_session ] [ פרמטרים ]"
    },
    {
      title: "שלב 3: השרת בודק במסד הנתונים (צד־שרת)",
      desc: "השרת לא זוכר אותך לבד (HTTP הוא Stateless) — הוא מסתכל על העוגייה pizza_session כדי לזהות מי אתה, ושולף את הנתונים ממסד הנתונים.",
      activeNode: "server",
      arrow: "serverWork",
      packet: "🔍 השרת בודק:\npizza_session == 'V2ScSD...'  ➜  משתמש מזוהה: אילן (ID #49)"
    },
    {
      title: "שלב 4: תשובת השרת חוזרת לדפדפן (200 OK)",
      desc: "השרת מחזיר קוד מצב (200 OK) ודף HTML+JavaScript. הדפדפן שלך מצייר את הפיצות על המסך ומריץ כל JavaScript שכתוב בדף!",
      activeNode: "clientRender",
      arrow: "toClient",
      packet: "HTTP/1.1 200 OK\nContent-Type: text/html\n\n<html>...הדפדפן מציג את הדף...</html>"
    }
  ];

  const s = steps[window.ch1Step];
  return `
    <div class="v-card">
      <div class="v-card-head">
        <div>
          <span class="v-chip blue">🎬 סימולציית זרימת HTTP</span>
          <h3>איך שיחה בין הדפדפן לשרת באמת נראית?</h3>
        </div>
        <div class="step-pills">
          ${steps.map((_, idx) => `
            <button class="step-dot ${window.ch1Step === idx ? "active" : ""}" onclick="window.ch1Step=${idx}; renderMain();">שלב ${idx + 1}</button>
          `).join("")}
        </div>
      </div>

      <div class="flow-diagram">
        <div class="flow-node ${s.activeNode === "client" || s.activeNode === "clientRender" ? "glow-blue" : ""}">
          <div class="node-icon">💻</div>
          <div class="node-title">הדפדפן שלך (צד־לקוח)</div>
          <div class="node-sub">HTML • CSS • JS • Cookies<br><span class="danger-tag">בשליטה מלאה של המשתמש!</span></div>
        </div>

        <div class="flow-pipe">
          <div class="pipe-arrow ${s.arrow === "toServer" ? "anim-left" : ""}">⬅️ בקשת HTTP (Request)</div>
          <div class="pipe-proxy">🔎 F12 Network / Fiddler</div>
          <div class="pipe-arrow ${s.arrow === "toClient" ? "anim-right" : ""}">תשובת HTTP (200 OK) ➡️</div>
        </div>

        <div class="flow-node ${s.activeNode === "server" ? "glow-green" : ""}">
          <div class="node-icon">🗄️</div>
          <div class="node-title">השרת של לואיג'י (צד־שרת)</div>
          <div class="node-sub">קוד פייתון + מסד נתונים<br><span class="safe-tag">המקום היחיד לבדיקות אבטחה!</span></div>
        </div>
      </div>

      <div class="packet-xray">
        <div class="packet-info">
          <h4>${s.title}</h4>
          <p>${s.desc}</p>
          <button class="v-btn primary" onclick="window.ch1Step=(window.ch1Step+1)%4; renderMain();">
            ${window.ch1Step < 3 ? "הבא: שלב " + (window.ch1Step + 2) + " ⬅️" : "🔄 הרץ מהתחלה"}
          </button>
        </div>
        <pre class="terminal-box">${s.packet}</pre>
      </div>
    </div>
  `;
};

// ============================================================================
// CHAPTER 2 HANDS-ON LABS: Live HTML Inspector + Live Browser Bar & Cookie Editor
// ============================================================================
window.lab2State = {
  vipDisabledRemoved: false,
  vipChecked: false,
  vipRegistered: false,
  discountVal: "0",
  balance: 40,
  lastOrderMsg: "",
  serverProtected: false,
  urlGetId: "49",
  cookieLevel: "0"
};

window.renderCh2Visual = function () {
  const st = window.lab2State;
  const vipDone = VISUAL_LABS.isDone("vip_live");
  const negDone = VISUAL_LABS.isDone("neg_price");
  const idorDone = VISUAL_LABS.isDone("idor_url");
  const cookieDone = VISUAL_LABS.isDone("cookie_lvl");

  // Orders database for mini-IDOR playground
  const ordersDb = {
    "49": ["אין הזמנות עדיין בחשבון הרגיל שלך (#49)"],
    "53": ["🍕 Pizza Roma ($8.00 - VIP)", "🍕 Pizza America ($5.00 - App Coupon)", "🍕 Pizza Venezia ($12.00 - VIP)"],
    "1": ["🍕 Pizza Margherita ($10.00) — ההזמנה האישית של המנהל לואיג'י!"]
  };
  const shownOrders = st.serverProtected
    ? ordersDb["49"]
    : (ordersDb[st.urlGetId.trim()] || [`רשימה ריקה — למשתמש #${st.urlGetId} אין הזמנות במאגר`]);

  return `
    <!-- Lab A: Live Elements Inspector (VIP + Negative Price) -->
    <div class="v-card">
      <div class="v-card-head">
        <div>
          <span class="v-chip amber">🎮 מעבדה פרקטית 1 • עריכת HTML חי</span>
          <h3>פרוץ בעצמך את תיבת ה־VIP ואת מחיר הפיצה (ממש כמו ב־F12!)</h3>
        </div>
        <div class="mode-switch">
          <button class="sw-btn ${!st.serverProtected ? "active-red" : ""}" onclick="lab2State.serverProtected=false; renderMain();">🔴 שרת פגיע</button>
          <button class="sw-btn ${st.serverProtected ? "active-green" : ""}" onclick="lab2State.serverProtected=true; renderMain();">🛡️ שרת מוגן</button>
        </div>
      </div>

      <div class="split-playground">
        <!-- Mock Pizza Luigi Website -->
        <div class="mock-browser">
          <div class="mock-bar">
            <span class="dots"><i></i><i></i><i></i></span>
            <span class="mock-url">🔓 http://pizzaluigi/</span>
            <span class="balance-pill">💰 יתרה: $${st.balance}</span>
          </div>
          <div class="mock-body">
            <!-- Mini VIP Box -->
            <div class="pizza-mini-box">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <strong>👑 הרשמת VIP (20% הנחה)</strong>
                ${vipDone ? '<span class="done-pill">✅ פוצח (+50 XP)</span>' : '<span class="todo-pill">משימה: בטל את הנעילה</span>'}
              </div>
              <label class="vip-check-row ${!st.vipDisabledRemoved ? "locked" : ""}">
                <input type="checkbox" ${!st.vipDisabledRemoved ? "disabled" : ""} ${st.vipChecked ? "checked" : ""}
                  onchange="lab2State.vipChecked=this.checked; if(this.checked && !lab2State.serverProtected){ lab2State.vipRegistered=true; VISUAL_LABS.awardLab('vip_live',50); } renderMain();" />
                <span>VIP customer? 20% discount on every order!</span>
              </label>
              ${st.vipRegistered && !st.serverProtected ? '<div class="mini-alert ok">🎉 נרשמת כלקוח VIP!</div>' : ""}
              ${st.vipChecked && st.serverProtected ? '<div class="mini-alert safe">🛡️ השרת המוגן התעלם מ־is_vip מהלקוח ורשם אותך כמשתמש רגיל.</div>' : ""}
            </div>

            <!-- Mini Pizza Order Box -->
            <div class="pizza-mini-box" style="margin-top:12px;">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div style="display:flex; align-items:center; gap:10px;">
                  <span style="font-size:2rem;">🍕</span>
                  <div>
                    <strong>Pizza Roma</strong>
                    <div style="color:var(--primary); font-weight:800;">$10.00</div>
                  </div>
                </div>
                <button class="buy-btn" onclick="window.simulateBuyPizza()">Buy Now</button>
              </div>
              ${negDone ? '<div style="margin-top:6px;"><span class="done-pill">✅ טריק הרווח הכספי פוצח (+50 XP)</span></div>' : '<div style="margin-top:6px; font-size:0.82rem; color:var(--muted);">משימה: שנה את ההנחה הנסתרת בקוד משמאל ל־200 וקנה פיצה!</div>'}
              ${st.lastOrderMsg ? `<div class="mini-alert ${st.lastOrderMsg.includes('🛡️') ? 'safe' : 'ok'}" style="margin-top:8px;">${st.lastOrderMsg}</div>` : ""}
            </div>
          </div>
        </div>

        <!-- Mock Chrome DevTools Elements Panel -->
        <div class="mock-devtools">
          <div class="dt-tabs">
            <span class="active">Elements</span><span>Console</span><span>Network</span><span>Application</span>
          </div>
          <div class="dt-code">
            <div class="code-comment">&lt;!-- 1. לחץ על הכפתור כדי למחוק את המילה disabled מהקוד: --&gt;</div>
            <div class="code-line">
              &lt;input type="checkbox" id="is_vip"
              ${!st.vipDisabledRemoved
                ? `<button class="inline-hack-btn" onclick="lab2State.vipDisabledRemoved=true; renderMain();" title="לחץ למחיקת disabled">disabled ✕</button>`
                : `<span class="hacked-ok">/* נמחק! סמן V באתר מימין */</span>`}
              &gt;
            </div>

            <div class="code-comment" style="margin-top:18px;">&lt;!-- 2. ערוך את המספר בשדה הנסתר מעל Buy Now (נסה 50 או 200!): --&gt;</div>
            <div class="code-line">
              &lt;input <span class="kw">hidden</span> name="percent_discount" value="<input class="inline-code-input" type="number" value="${st.discountVal}" oninput="lab2State.discountVal=this.value" />"&gt;
            </div>
            <div class="code-line" style="opacity:0.7;">&lt;button class="buyNowButton"&gt;Buy Now&lt;/button&gt;</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Lab B: Live URL Bar (IDOR) & Cookie Editor -->
    <div class="v-card">
      <div class="v-card-head">
        <div>
          <span class="v-chip purple">🎮 מעבדה פרקטית 2 • URL IDOR + Cookies</span>
          <h3>שנה את המספר בשורת הכתובת (ל־53 או 1) ואת עוגיית הדרגה (ל־3)</h3>
        </div>
      </div>

      <div class="split-playground">
        <!-- Interactive URL Bar IDOR -->
        <div class="mock-browser">
          <div class="mock-bar" style="gap:6px;">
            <span>🔗</span>
            <div class="editable-url" dir="ltr">
              <span>http://pizzaluigi/history?get=</span>
              <input type="text" value="${st.urlGetId}" oninput="window.handleIdorInput(this.value)" />
            </div>
          </div>
          <div class="mock-body">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <strong>📜 Order History ${st.serverProtected ? "(לפי Session #49 בלבד!)" : `(מציג את משתמש #${st.urlGetId})`}</strong>
              ${idorDone ? '<span class="done-pill">✅ IDOR פוצח (+50 XP)</span>' : '<span class="todo-pill">רמז: נסה 53 או 1</span>'}
            </div>
            <ul class="mini-orders">
              ${shownOrders.map(o => `<li>${o}</li>`).join("")}
            </ul>
            ${st.serverProtected && st.urlGetId !== "49" ? '<div class="mini-alert safe">🛡️ השרת המוגן מזהה אותך רק לפי ה־Session ID (#49) ומתעלם מ־?get ב־URL!</div>' : ""}
          </div>
        </div>

        <!-- Interactive Cookies Table -->
        <div class="mock-devtools">
          <div class="dt-tabs">
            <span>Elements</span><span>Network</span><span class="active">Application ▸ Cookies</span>
          </div>
          <div class="dt-code" style="padding:14px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; direction:rtl;">
              <span style="color:#93c5fd; font-size:0.86rem;">שנה את <code>user_level</code> מ־0 כדי לגלות את הדרגה הסודית:</span>
              ${cookieDone ? '<span class="done-pill">✅ דרגה 3 נמצאה (+50 XP)</span>' : ""}
            </div>
            <table class="cookie-table" dir="ltr">
              <thead><tr><th>Name</th><th>Value</th></tr></thead>
              <tbody>
                <tr><td>pizza_session</td><td>V2ScSDsGwEfc...</td></tr>
                <tr><td>pizza_user_id</td><td>49</td></tr>
                <tr class="highlight-row">
                  <td>user_level</td>
                  <td><input class="inline-code-input" style="width:65px;" type="text" value="${st.cookieLevel}" oninput="window.handleCookieInput(this.value)" /></td>
                </tr>
              </tbody>
            </table>
            <div style="margin-top:12px; direction:rtl; font-size:0.88rem; color:#e2e8f0;">
              ${st.serverProtected
                ? "🛡️ בשרת מוגן: הדרגה נשלפת ממסד הנתונים בלבד ולא מעוגייה חשופה."
                : (st.cookieLevel.trim() === "3"
                    ? "🎉 בול! ערך 3 מעניק 20% הנחת דרגה אוטומטית בהזמנה הבאה!"
                    : `ערך נוכחי (${st.cookieLevel}): 0% הנחה — נסה מספר אחר!`)}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
};

window.simulateBuyPizza = function () {
  const st = window.lab2State;
  const d = parseFloat(st.discountVal || "0");
  if (st.serverProtected) {
    st.balance = Math.max(0, st.balance - 10);
    st.lastOrderMsg = "🛡️ שרת מוגן: התעלם מההנחה של הדפדפן, חויבת ב־$10 ממסד הנתונים.";
  } else {
    const pay = 10 * (1 - d / 100);
    st.balance = Math.round((st.balance - pay) * 100) / 100;
    if (d > 100) {
      VISUAL_LABS.awardLab("neg_price", 50);
      st.lastOrderMsg = `🤯 הזמנת בהנחה של ${d}%! שילמת $${pay} (מינוס!) והרווחת +$${Math.abs(pay)} לחשבון!`;
    } else {
      st.lastOrderMsg = `🍕 הפיצה בדרך! קיבלת ${d}% הנחה ושילמת $${pay}.`;
    }
  }
  renderMain();
};

window.handleIdorInput = function (val) {
  window.lab2State.urlGetId = val;
  if ((val.trim() === "53" || val.trim() === "1") && !window.lab2State.serverProtected) {
    VISUAL_LABS.awardLab("idor_url", 50);
  }
  renderMain();
};

window.handleCookieInput = function (val) {
  window.lab2State.cookieLevel = val;
  if (val.trim() === "3" && !window.lab2State.serverProtected) {
    VISUAL_LABS.awardLab("cookie_lvl", 50);
  }
  renderMain();
};

// ============================================================================
// CHAPTER 3 VISUALIZER & HANDS-ON LABS: Stored vs Reflected XSS + Luigi Inbox + Samy Worm
// ============================================================================
window.lab3State = {
  diagramType: "stored", // 'stored' | 'reflected'
  preset: "joke", // 'normal' | 'joke' | 'price' | 'steal'
  escapingOn: false,
  sentToDb: true,
  openedByLuigi: false,
  luigiPizzaPrice: "$10.00",
  luigiAlert: "",
  wormInfected: 1,
  wormStep: 0
};

window.renderCh3Visual = function () {
  const st = window.lab3State;
  const xssDone = VISUAL_LABS.isDone("xss_inbox");
  const wormDone = VISUAL_LABS.isDone("samy_worm");

  const payloads = {
    normal: { label: "💬 הודעה תמימה", code: "Hi Luigi! Pizza at 21:00?" },
    joke: { label: "🧀 הבדיחה של לטיציה (3.2.1)", code: '<script>alert("Wanna pizza joke? Too cheesy!");</script>' },
    price: { label: "🎭 שיבוש HTML (מחיר $999)", code: '<script>document.querySelector(".price").innerText="$999";</script>' },
    steal: { label: "💸 בקשת HTTP בשם הקורבן", code: '<script>fetch("/transfer_money?user_name=attacker&amount=50");</script>' }
  };

  const currentCode = payloads[st.preset].code;

  return `
    <!-- Visual Diagram: Stored XSS vs Reflected XSS -->
    <div class="v-card">
      <div class="v-card-head">
        <div>
          <span class="v-chip red">🎬 השוואה ויזואלית חיה</span>
          <h3>איפה נשמר הקוד ואיפה הוא רץ? (XSS קבועה מול משתקפת)</h3>
        </div>
        <div class="mode-switch">
          <button class="sw-btn ${st.diagramType === "stored" ? "active-red" : ""}" onclick="lab3State.diagramType='stored'; renderMain();">🔴 XSS קבועה (Stored — 3.2.1)</button>
          <button class="sw-btn ${st.diagramType === "reflected" ? "active-amber" : ""}" onclick="lab3State.diagramType='reflected'; renderMain();">🟠 XSS משתקפת (Reflected)</button>
        </div>
      </div>

      ${st.diagramType === "stored" ? `
        <div class="xss-visual-grid">
          <div class="xss-actor attacker">
            <div class="actor-avatar">🕵️‍♀️</div>
            <strong>1. התוקף (או לטיציה)</strong>
            <p>שולח הודעה או פוסט עם <code>&lt;script&gt;</code> ישירות אל השרת.</p>
            <span class="rel-badge">קשר ישיר לשרת ✓</span>
          </div>
          <div class="xss-arrow">⬅️ נשמר קבוע!</div>
          <div class="xss-actor server-db">
            <div class="actor-avatar">🗄️</div>
            <strong>2. מסד הנתונים בשרת</strong>
            <p>שומר את הסקריפט אצלו! לא מריץ אותו — רק מחלק אותו לכל מי שיצפה בדף.</p>
            <span class="rel-badge warn">פצצה מתקתקת במאגר</span>
          </div>
          <div class="xss-arrow">⬅️ נשלח ב־HTML</div>
          <div class="xss-actor victim-run">
            <div class="actor-avatar">👨‍🍳⚡</div>
            <strong>3. הדפדפן של הקורבן!</strong>
            <p>פותח את ההודעה/הפרופיל — <strong>והדפדפן שלו מריץ את הסקריפט!</strong></p>
            <span class="rel-badge danger">⚡ הקוד רץ כאן (בצד־לקוח)!</span>
          </div>
        </div>
      ` : `
        <div class="xss-visual-grid">
          <div class="xss-actor attacker">
            <div class="actor-avatar">🕵️‍♂️</div>
            <strong>1. התוקף</strong>
            <p>שולח <strong>לינק ממולכד</strong> ישירות לקורבן (במייל/וואטסאפ) עם סקריפט בתוך ה־URL.</p>
            <span class="rel-badge">קשר ישיר לקורבן ✓</span>
          </div>
          <div class="xss-arrow">⬅️ הקורבן לוחץ</div>
          <div class="xss-actor server-db" style="border-style:dashed;">
            <div class="actor-avatar">🪞</div>
            <strong>2. השרת ("מראה" בלבד)</strong>
            <p><strong>לא שומר כלום במסד הנתונים!</strong> רק מחזיר בדף התשובה את מה שהגיע בלינק.</p>
            <span class="rel-badge">ללא שמירה בשרת</span>
          </div>
          <div class="xss-arrow">⬅️ משתקף חזרה</div>
          <div class="xss-actor victim-run">
            <div class="actor-avatar">🙋‍♂️⚡</div>
            <strong>3. הדפדפן של הקורבן!</strong>
            <p>מקבל את דף התשובה מהשרת — <strong>והדפדפן שלו מריץ את הסקריפט!</strong></p>
            <span class="rel-badge danger">⚡ הקוד רץ כאן (בצד־לקוח)!</span>
          </div>
        </div>
      `}
    </div>

    <!-- Hands-on Lab 1: Letizia -> Server -> Luigi's Inbox -->
    <div class="v-card">
      <div class="v-card-head">
        <div>
          <span class="v-chip amber">🎮 מעבדת XSS חיה • מערכת ההודעות של Pizza Luigi</span>
          <h3>שלח סקריפט בתור לטיציה — ופתח את ההודעה בדפדפן של לואיג'י!</h3>
        </div>
        <div style="display:flex; align-items:center; gap:8px;">
          ${xssDone ? '<span class="done-pill">✅ פוצח (+50 XP)</span>' : ""}
          <div class="mode-switch">
            <button class="sw-btn ${!st.escapingOn ? "active-red" : ""}" onclick="lab3State.escapingOn=false; lab3State.openedByLuigi=false; lab3State.luigiAlert=''; renderMain();">🔴 ללא סינון</button>
            <button class="sw-btn ${st.escapingOn ? "active-green" : ""}" onclick="lab3State.escapingOn=true; lab3State.openedByLuigi=false; lab3State.luigiAlert=''; renderMain();">🛡️ HTML Escaping</button>
          </div>
        </div>
      </div>

      <div class="preset-row">
        ${Object.entries(payloads).map(([k, v]) => `
          <button class="preset-pill ${st.preset === k ? "active" : ""}" onclick="lab3State.preset='${k}'; lab3State.openedByLuigi=false; lab3State.luigiAlert=''; lab3State.luigiPizzaPrice='$10.00'; renderMain();">
            ${v.label}
          </button>
        `).join("")}
      </div>

      <div class="split-playground">
        <!-- Sender: Letizia -->
        <div class="mock-devtools" style="background:#182235;">
          <div class="dt-tabs"><span class="active">✉️ המחשב של לטיציה — Write a new message</span></div>
          <div style="padding:16px; color:#e2e8f0; font-size:0.9rem;">
            <div style="margin-bottom:8px;"><strong>To:</strong> <code>luigi</code> &nbsp;|&nbsp; <strong>Subject:</strong> <code>Click me!</code></div>
            <div class="terminal-box" style="margin-bottom:12px; direction:ltr;">${escapeHtml(currentCode)}</div>
            <button class="v-btn primary" style="width:100%; justify-content:center;" onclick="window.triggerLuigiOpen()">
              🚀 שלח לשרת ופתח כעת בדפדפן של לואיג'י!
            </button>
          </div>
        </div>

        <!-- Receiver: Victim Luigi's Browser -->
        <div class="mock-browser">
          <div class="mock-bar">
            <span class="dots"><i></i><i></i><i></i></span>
            <span class="mock-url">👨‍🍳 הדפדפן של לואיג'י — http://pizzaluigi/messages</span>
            <span class="balance-pill">פיצה בתפריט: ${st.luigiPizzaPrice}</span>
          </div>
          <div class="mock-body">
            <div style="font-size:0.86rem; color:var(--muted); margin-bottom:8px;">📥 תיבת דואר נכנס (Inbox של לואיג'י):</div>
            <button type="button" class="inbox-msg-card" style="width:100%; font-family:inherit; text-align:right;" onclick="window.triggerLuigiOpen()">
              <div><strong>From: letizia</strong> — <span>Click me!</span></div>
              <span class="click-tag">לחץ לפתיחה 👆</span>
            </button>

            ${st.openedByLuigi ? `
              <div style="margin-top:12px;">
                ${st.escapingOn ? `
                  <div class="mini-alert safe">
                    🛡️ <strong>הגנת קידוד פלט בלמה את הסקריפט!</strong><br>
                    הדפדפן הציג את הקוד כטקסט תמים על המסך ולא הריץ כלום:<br>
                    <code style="display:inline-block; margin-top:5px;">${escapeHtml(currentCode)}</code>
                  </div>
                ` : (st.preset === "normal" ? `
                  <div class="mini-alert ok">תוכן ההודעה: "${escapeHtml(currentCode)}" (טקסט רגיל)</div>
                ` : `
                  <div class="fake-browser-dialog">
                    <div class="fbd-head">⚠️ The domain 'pizzaluigi' is saying (רץ בדפדפן של לואיג'י!):</div>
                    <div class="fbd-body">${st.luigiAlert}</div>
                  </div>
                `)}
              </div>
            ` : `<div style="margin-top:12px; font-size:0.85rem; color:var(--muted);">לחץ על כפתור השליחה או על ההודעה ב־Inbox כדי לראות מה קורה בדפדפן של לואיג'י!</div>`}
          </div>
        </div>
      </div>
    </div>

    <!-- Hands-on Lab 2: Samy Worm Viral Simulator (MySpace 2005) -->
    <div class="v-card">
      <div class="v-card-head">
        <div>
          <span class="v-chip purple">🦠 סימולטור ויזואלי • התולעת של סמי (MySpace 2005)</span>
          <h3>ראה בעיניים איך סקריפט Stored XSS אחד הופך לתולעת שמדביקה מיליון חברים!</h3>
        </div>
        ${wormDone ? '<span class="done-pill">✅ הבנת את התולעת (+50 XP)</span>' : ""}
      </div>

      <div class="worm-stage">
        <div class="worm-stats">
          <div class="worm-counter">${st.wormInfected.toLocaleString()}</div>
          <div style="color:var(--muted); font-size:0.9rem;">חברים שנדבקו והוסיפו את סמי ("Samy is my hero")</div>
          <div style="margin-top:12px; display:flex; gap:8px; flex-wrap:wrap;">
            <button class="v-btn primary" onclick="window.stepSamyWorm()">
              ${st.wormStep === 0 ? "1️⃣ מבקר ראשון נכנס לפרופיל של סמי" : (st.wormStep < 4 ? "⏩ הדבק את הדור הבא של המבקרים!" : "🎉 הגעת למיליון ב־20 שעות! איפוס")}
            </button>
          </div>
        </div>

        <div class="worm-nodes">
          ${[
            { name: "סמי (המקור)", minStep: 0 },
            { name: "מבקר א׳", minStep: 1 },
            { name: "מבקר ב׳", minStep: 1 },
            { name: "חבר של א׳", minStep: 2 },
            { name: "חברה של ב׳", minStep: 2 },
            { name: "אלפי גולשים", minStep: 3 },
            { name: "1,000,000 חברים!", minStep: 4 }
          ].map(n => `
            <div class="w-node ${st.wormStep >= n.minStep ? "infected" : ""}">
              <div style="font-size:1.4rem;">${st.wormStep >= n.minStep ? "🦠" : "🙂"}</div>
              <div>${n.name}</div>
              <small>${st.wormStep >= n.minStep ? "&lt;script&gt; הועתק!" : "נקי"}</small>
            </div>
          `).join("")}
        </div>
      </div>
    </div>
  `;
};

window.triggerLuigiOpen = function () {
  const st = window.lab3State;
  st.openedByLuigi = true;
  if (!st.escapingOn && st.preset !== "normal") {
    VISUAL_LABS.awardLab("xss_inbox", 50);
    if (st.preset === "joke") {
      st.luigiAlert = '💬 "Wanna pizza joke? Nevermind, it\'s too cheesy!"';
    } else if (st.preset === "price") {
      st.luigiPizzaPrice = "$999.00 🚨";
      st.luigiAlert = "🎭 הסקריפט שינה את ה־HTML במסך של לואיג'י והקפיץ את מחיר הפיצה ל־$999!";
    } else if (st.preset === "steal") {
      st.luigiAlert = "💸 הסקריפט שלח מאחורי הקלעים בקשת HTTP שהעבירה $50 מהחשבון של לואיג'י לתוקף!";
    }
  }
  renderMain();
};

window.stepSamyWorm = function () {
  const st = window.lab3State;
  const counts = [1, 3, 28, 14500, 1000000];
  if (st.wormStep >= 4) {
    st.wormStep = 0;
    st.wormInfected = 1;
  } else {
    st.wormStep++;
    st.wormInfected = counts[st.wormStep];
    if (st.wormStep >= 3) VISUAL_LABS.awardLab("samy_worm", 50);
  }
  renderMain();
};

// ============================================================================
// INTERACTIVE VISUAL MAP OF CHROME DEVTOOLS (F12)
// ============================================================================
window.f12Hotspot = "network";
window.renderVisualDevtoolsMap = function () {
  const spots = {
    elements: {
      badge: "לשונית Elements (למעלה)",
      title: "עריכת HTML חי בדפדפן — disabled ו־input hidden",
      usedIn: "תרגיל VIP + תרגיל הנחת הפיצה (200%)",
      how: "קליק ימני על כל כפתור באתר ⬅️ Inspect (או Ctrl+F לחיפוש המילים hidden / disabled), דאבל־קליק על הערך ו־Enter!"
    },
    network: {
      badge: "לשונית Network (בשורה העליונה!)",
      title: "הרדאר של הבלש — לראות אילו בקשות באמת יוצאות לשרת",
      usedIn: "גילוי הכתובת הסודית /dishes/pizzas/554793/discount/0",
      how: "לוודא קודם שתיבת ה־Filter משמאל ריקה לגמרי (בלי collect!), ללחוץ על כפתור באתר וללחוץ על השורה שנוספה כדי לראות Request URL."
    },
    cookies: {
      badge: "לשונית Application ▸ Cookies",
      title: "צפייה ועריכה של עוגיות האתר",
      usedIn: "תרגיל הבונוס: שינוי user_level מ־0 ל־3",
      how: "לפתוח משמאל את Cookies ⬅️ http://pizzaluigi, לעשות דאבל־קליק בעמודת Value ולשנות את הערך (נשלח מיד בקנייה הבאה בלי רענון!)."
    },
    netcond: {
      badge: "מגירה תחתונה: Network conditions",
      title: "זיוף תעודת הזהות של הדפדפן (User-Agent)",
      usedIn: "תרגיל רק מובייל (GetPizza)",
      how: "נפתחת דרך ⋮ ⬅️ More tools ⬅️ Network conditions. מורידים V מ־Use browser default, משאירים Custom... וכותבים בשדה מתחתיו GetPizza."
    }
  };
  const cur = spots[window.f12Hotspot];

  return `
    <div class="v-card">
      <div class="v-card-head">
        <div>
          <span class="v-chip blue">🖥️ מפה ויזואלית אינטראקטיבית</span>
          <h3>איפה לוחצים ב־F12? לחץ על כל אזור זוהר בחלון המפתחים:</h3>
        </div>
      </div>

      <div class="f12-visual-frame" dir="ltr">
        <!-- Top Bar -->
        <div class="f12-topbar">
          <span class="f12-icon">🖱️</span>
          <button class="f12-tab ${window.f12Hotspot === "elements" ? "active" : ""}" onclick="window.f12Hotspot='elements'; renderMain();">① Elements</button>
          <span class="f12-tab-muted">Console</span>
          <span class="f12-tab-muted">Sources</span>
          <button class="f12-tab ${window.f12Hotspot === "network" ? "active" : ""}" onclick="window.f12Hotspot='network'; renderMain();">② Network</button>
          <button class="f12-tab ${window.f12Hotspot === "cookies" ? "active" : ""}" onclick="window.f12Hotspot='cookies'; renderMain();">③ Application (Cookies)</button>
          <span style="margin-left:auto; color:#94a3b8;">⋮</span>
        </div>

        <!-- Middle Area -->
        <button type="button" class="f12-mid" style="width:100%; border:none; border-bottom:1px solid #334155; text-align:left; font-family:inherit; padding:0;" onclick="window.f12Hotspot='network'; renderMain();">
          <div class="f12-filter-bar">
            <span>🔴 🚫</span>
            <span class="f12-filter-pill">Filter: <em>[חייב להיות ריק! ⊗]</em></span>
          </div>
          <div style="padding:10px 14px; font-family:'Fira Code',Consolas,monospace; font-size:0.83rem; color:#cbd5e1;">
            Name: <strong>0</strong> &nbsp;|&nbsp; Method: <strong>POST</strong> &nbsp;|&nbsp; Request URL: <span style="color:#38bdf8;">http://pizzaluigi/dishes/pizzas/554793/discount/0</span>
          </div>
        </button>

        <!-- Bottom Drawer -->
        <button type="button" class="f12-drawer ${window.f12Hotspot === "netcond" ? "active" : ""}" style="width:100%; border:none; text-align:left; font-family:inherit; padding:0;" onclick="window.f12Hotspot='netcond'; renderMain();">
          <div class="f12-drawer-tabs">
            <span>Console</span>
            <span class="drawer-active">④ Network conditions (המגירה התחתונה!)</span>
          </div>
          <div style="padding:10px 14px; font-size:0.83rem; color:#cbd5e1;">
            User agent: ☐ Use browser default &nbsp;➜&nbsp; [ Custom... ▾ ] &nbsp;➜&nbsp; <code style="color:#fde68a;">GetPizza</code>
          </div>
        </button>
      </div>

      <div class="f12-explain-card">
        <span class="v-chip amber">${cur.badge}</span>
        <h4 style="margin:8px 0 6px; font-size:1.15rem;">${cur.title}</h4>
        <div style="font-size:0.92rem; color:var(--primary); font-weight:700; margin-bottom:6px;">🍕 איפה השתמשנו בזה: ${cur.usedIn}</div>
        <p style="margin:0; color:var(--text-secondary);">${cur.how}</p>
      </div>
    </div>
  `;
};

// ============================================================================
// CHAPTER 4 VISUALIZER & HANDS-ON LABS: CSRF (GET vs POST Hidden Form + SOP)
// ============================================================================
window.lab4State = {
  mode: "post", // 'get' | 'post' | 'sop'
  doraBalance: 60,
  victimEmail: "letizia@mail.com",
  lastResult: ""
};

window.renderCh4Visual = function () {
  const st = window.lab4State;
  const csrfDone = VISUAL_LABS.isDone("csrf_lab");

  return `
    <div class="v-card">
      <div class="v-card-head">
        <div>
          <span class="v-chip amber">🎮 מעבדת CSRF חיה • פרק 4.1–4.2.2</span>
          <h3>נסה בעצמך: זיוף בקשת GET, טופס POST נסתר ב־attack.com ומנגנון ה־SOP!</h3>
        </div>
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          ${csrfDone ? '<span class="done-pill">✅ תורגל (+50 XP)</span>' : ""}
          <div class="mode-switch">
            <button class="sw-btn ${st.mode === "get" ? "active-amber" : ""}" onclick="lab4State.mode='get'; lab4State.lastResult=''; renderMain();">🔗 1. זיוף בקשת GET</button>
            <button class="sw-btn ${st.mode === "post" ? "active-red" : ""}" onclick="lab4State.mode='post'; lab4State.lastResult=''; renderMain();">🕵️‍♂️ 2. טופס POST מוסתר (attack.com)</button>
            <button class="sw-btn ${st.mode === "sop" ? "active-green" : ""}" onclick="lab4State.mode='sop'; lab4State.lastResult=''; renderMain();">🧼 3. מנגנון SOP (קריאת מידע)</button>
          </div>
        </div>
      </div>

      ${st.mode === "get" ? `
        <div class="split-playground">
          <div class="mock-devtools" style="background:#182235;">
            <div class="dt-tabs"><span class="active">🔗 הקישור הזדוני שהתוקף שולח (בקשת GET)</span></div>
            <div style="padding:16px; color:#e2e8f0; font-size:0.9rem;">
              <p style="margin-top:0;">בבקשת <strong>GET</strong> הפרמטר נמצא ישירות בתוך ה־URL, ולכן התוקף פשוט שולח לינק ללחיצה:</p>
              <pre class="terminal-box" dir="ltr">GET http://pizzaluigi/email/change?email=attacker@mail.com HTTP/1.1
Host: pizzaluigi
Cookie: pizza_session=kOIHKPOL06VpS5YSAJBA  &lt;-- מצורף אוטומטית מהדפדפן!</pre>
              <button class="v-btn primary" style="width:100%; justify-content:center; margin-top:10px;" onclick="lab4State.victimEmail='attacker@mail.com 🚨'; lab4State.lastResult='💥 הקורבן לחץ על הלינק! הדפדפן צירף אוטומטית את עוגיית pizza_session והחליף את המייל ל־attacker@mail.com!'; VISUAL_LABS.awardLab('csrf_lab',50); renderMain();">
                👆 הדמה לחיצה של הקורבן על הקישור
              </button>
            </div>
          </div>

          <div class="mock-browser">
            <div class="mock-bar">
              <span class="dots"><i></i><i></i><i></i></span>
              <span class="mock-url">🍕 הדפדפן של הקורבן (מחובר ל־pizzaluigi)</span>
              <span class="balance-pill">🍪 pizza_session פעיל</span>
            </div>
            <div class="mock-body">
              <div class="pizza-mini-box">
                <strong>📧 כתובת המייל בחשבון:</strong>
                <div style="font-size:1.1rem; font-weight:800; color:var(--primary); margin-top:4px;" dir="ltr">${st.victimEmail}</div>
              </div>
              ${st.lastResult ? `<div class="mini-alert ok" style="margin-top:10px;">${st.lastResult}</div>` : `<div style="margin-top:10px; font-size:0.86rem; color:var(--muted);">לחץ על הכפתור משמאל כדי לראות איך הלחיצה על הקישור משנה את המייל בלי שהתוקף יודע את העוגייה!</div>`}
            </div>
          </div>
        </div>
      ` : st.mode === "post" ? `
        <div class="split-playground">
          <div class="mock-devtools" style="background:#182235;">
            <div class="dt-tabs"><span class="active">🌐 הקוד שרץ מאחורי הקלעים באתר התוקף (http://attack.com)</span></div>
            <div style="padding:16px; color:#e2e8f0; font-size:0.9rem;">
              <p style="margin-top:0;">בבקשת <strong>POST</strong> הפרמטרים נמצאים בגוף הבקשה (Body) ולא ב־URL, לכן התוקף שותל בדף שלו <strong>טופס מוסתר + שליחה אוטומטית</strong>:</p>
              <pre class="terminal-box" dir="ltr">&lt;form action="http://pizzaluigi/transfer" method="POST"&gt;
  &lt;input type="hidden" name="to" value="attacker" /&gt;
  &lt;input type="hidden" name="amount" value="40" /&gt;
&lt;/form&gt;
&lt;script&gt;
  document.forms[0].submit();
&lt;/script&gt;</pre>
              <button class="v-btn primary" style="width:100%; justify-content:center; margin-top:10px;" onclick="lab4State.doraBalance=20; lab4State.lastResult='💸 דורה נכנסה ל־attack.com! הטופס הנסתר נשלח אוטומטית ל־pizzaluigi עם העוגייה של דורה, ו־$40 הועברו לתוקף (נשארו לה $20)!'; VISUAL_LABS.awardLab('csrf_lab',50); renderMain();">
                🚀 הדמה כניסה של דורה לאתר attack.com
              </button>
            </div>
          </div>

          <div class="mock-browser">
            <div class="mock-bar">
              <span class="dots"><i></i><i></i><i></i></span>
              <span class="mock-url">👩 הדפדפן של דורה (מחוברת ל־pizzaluigi)</span>
              <span class="balance-pill">💰 יתרה: $${st.doraBalance}</span>
            </div>
            <div class="mock-body">
              <div class="pizza-mini-box">
                <strong>📊 מצב החשבון של דורה באתר הפיצה:</strong>
                <div style="margin-top:6px;">יתרה נוכחית: <strong style="color:${st.doraBalance < 60 ? 'var(--red)' : 'var(--green)'};">$${st.doraBalance}</strong> &nbsp;|&nbsp; היסטוריית הזמנות פיצה: <em>ריקה לגמרי!</em></div>
              </div>
              ${st.lastResult ? `<div class="mini-alert ok" style="margin-top:10px;">${st.lastResult}</div>` : `<div style="margin-top:10px; font-size:0.86rem; color:var(--muted);">לחץ על הכפתור משמאל כדי לראות איך הטופס המוסתר מעביר $40 מהחשבון של דורה בלי שהיא תלחץ על שום כפתור!</div>`}
            </div>
          </div>
        </div>
      ` : `
        <div class="split-playground">
          <div class="mock-devtools" style="background:#182235;">
            <div class="dt-tabs"><span class="active">🧼 מנגנון SOP (Same-Origin Policy — "אותו המקור")</span></div>
            <div style="padding:16px; color:#e2e8f0; font-size:0.9rem;">
              <p style="margin-top:0;">מה קורה אם <code>attack.com</code> מנסה לשלוח בקשה ל־<code>http://pizzaluigi/messages</code> כדי <strong>לקרוא</strong> את ההודעות הפרטיות או יתרת הכסף של הקורבן?</p>
              <pre class="terminal-box" dir="ltr">Origin של הבקשה:  http://attack.com
Origin של התשובה: http://pizzaluigi
-----------------------------------------
❌ נחסם ע"י הדפדפן (Same-Origin Policy)!
attack.com אינו רשאי לקרוא את התשובה שחזרה מ־pizzaluigi.</pre>
              <button class="v-btn primary" style="width:100%; justify-content:center; margin-top:10px;" onclick="lab4State.lastResult='🛡️ הדפדפן חסם את קריאת התשובה באמצעות SOP! ב־CSRF התוקף יכול לבצע פעולות בשם הקורבן, אבל לא יכול לגנוב/לקרוא מידע מהתשובה!'; VISUAL_LABS.awardLab('csrf_lab',50); renderMain();">
                🔍 נסה לגנוב את תוכן /messages מאתר התוקף
              </button>
            </div>
          </div>

          <div class="mock-browser">
            <div class="mock-bar">
              <span class="dots"><i></i><i></i><i></i></span>
              <span class="mock-url">🛡️ הגנת SOP מובנית בדפדפן</span>
            </div>
            <div class="mock-body">
              <div class="pizza-mini-box">
                <strong>כלל הזהב לשאלות "מנגנון הסבון" (SOP):</strong>
                <ul style="margin:8px 0 0; padding-right:18px; font-size:0.88rem;">
                  <li>✅ <strong>פעולות שמשנות מצב בשרת</strong> (איפוס סיסמה <code>/reset_password</code>, טעינת כסף <code>/charge_money</code>, מחיקת הודעות <code>/delete_messages</code>) — <strong>חשופות ל־CSRF!</strong></li>
                  <li>❌ <strong>בקשות לקריאת מידע בלבד</strong> (כמו צפייה בהודעות <code>/messages</code>) — <strong>לא עוזרות לתוקף ב־CSRF</strong> כי מנגנון SOP חוסם ממנו לקרוא את התשובה!</li>
                </ul>
              </div>
              ${st.lastResult ? `<div class="mini-alert safe" style="margin-top:10px;">${st.lastResult}</div>` : ""}
            </div>
          </div>
        </div>
      `}
    </div>
  `;
};
