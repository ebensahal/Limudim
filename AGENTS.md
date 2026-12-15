# Limudim — Workspace Context & Study Assistant Rules

This directory (`C:\Users\bensa\Documents\Antigravity\BENSAHAL\Limudim`) is Elan's (אילן בן סהל) dedicated workspace for **courses, homework, lab exercises, and study notes** ("לימודים ושיעורי בית").

## 1. Workspace Constraints & Preferences
- **Language & Formatting**: Always respond in **Hebrew** wrapped in `<div dir="rtl">...</div>` (per global user rules). Keep explanations **crystal-clear, friendly, and step-by-step**.
- **Pedagogical Style (Important!)**:
  - **Pace — Go Slowly, One Small Step at a Time**: Never rush ahead or dump multiple tasks at once. Give **one concrete step**, wait for Elan to try it and confirm ("בוצע"), and only then proceed to the next step.
  - Do **not** skip UI micro-steps or assume prior familiarity with hidden developer menus.
  - When guiding through **Chrome DevTools** or **Fiddler**, state clearly:
    1. *Why* we are doing the action (the concept in plain everyday Hebrew).
    2. *Exact* button/checkbox/dropdown names as they appear on screen (for example: in Chrome DevTools `Network conditions`, explain that the dropdown stays on `Custom...` and the text is typed in the input field **below** the dropdown after unchecking `Use browser default`, and distinguish clearly between the top `Network` tab and the bottom `Network conditions` drawer).
- **Git & Firebase Hosting**:
  - **GitHub Repository**: `https://github.com/ebensahal/Limudim.git` (Account: `ebensahal`)
  - **Firebase Project**: `limudim-bensahal` (`https://limudim-bensahal.web.app`, Account: `ben.sahal@gmail.com`)
  - Only run `git commit` / `git push` or `firebase deploy` after Elan explicitly asks for or approves it in the conversation (per global user rules).
- **Local Dashboard**: `Limudim` runs a local study dashboard via `python server.py 8096` at `http://localhost:8096` (connected to the **Capacitor Manager** widget).

---

## 2. Origin Conversation & Continuity
This project was created on **2026-11-01** during conversation `1526020c-57a4-437d-9286-05c0646d62bb`:
- **Transcript location**: `C:\Users\bensa\.gemini\antigravity\brain\1526020c-57a4-437d-9286-05c0646d62bb\.system_generated\logs\transcript.jsonl`
- **Human-readable session summary**: `courses/websec-campus-il/session-01-setup-and-chapter-2.3.md`

Whenever starting a new session in `Limudim`, check `courses/` and `homework.json` to see current progress before continuing homework.

---

## 3. Active Course: Campus IL — WebSec ("לזהות חולשות, לבנות הגנות")

### Course Structure
1. **פרק 1** — Web ו־Web Security על רגל אחת (HTTP Requests/Responses, Headers, Cookies, URLs).
2. **פרק 2** — `Parameter Tampering`: זיוף ערכי פרמטרים (URL parameters, Form fields, HTTP Headers such as `User-Agent`, Hidden inputs, Prices/Coupons).
3. **פרק 3** — `XSS (Cross-Site Scripting)`: הזרקת קוד שרץ בצד־לקוח.
4. **פרק 4** — `CSRF (Cross-Site Request Forgery)`: זיוף בקשות.
5. **פרק 5** — `Session Hijacking`: גניבת סשן.
6. **פרק 6** — סיכום: מה עשינו ולאן ממשיכים מכאן?

### Lab Environment: Pizza Luigi (`http://pizzaluigi/` & `http://localhost:8888`)
All hands-on exercises in the Campus IL WebSec course run against the vulnerable **Pizza Luigi** web application hosted inside a local Oracle VirtualBox VM:
- **VM Folder & Proxy**: `C:\VMS\PizzaLuigi`
- **Official Course Domain Connected on Windows**: `127.0.0.1 pizzaluigi` is registered in Windows `hosts`, and `C:\VMS\PizzaLuigi\server.py` listens on **both** port `80` (`http://pizzaluigi/`, identical to Campus IL videos AND captured natively by Fiddler without workarounds!) and port `8888` (`http://localhost:8888`). Capacitor Manager widget launches `http://pizzaluigi/`.
- **How it Starts & Stops (via Capacitor Manager Widget)**:
  - **Start (`💻 Dev` on `PizzaLuigi`)**: Runs `python server.py 8888` in `C:\VMS\PizzaLuigi`.
    - Automatically boots the `PizzaLuigi` VirtualBox VM (Ubuntu 19.10, `4 CPUs`, `4096 MB RAM`, `--type gui` so the Ubuntu desktop autostart launches the Python backend behind Nginx, and automatically minimizes the VirtualBox window via Win32 `SW_MINIMIZE`).
    - Uses VirtualBox **NAT Port Forwarding**: host `127.0.0.1:18880 -> guest :80` (HTTP) and `127.0.0.1:18822 -> guest :22` (SSH).
    - `server.py` listens on `http://localhost:8888` and reverse-proxies all traffic to `127.0.0.1:18880` with `Host: pizzaluigi` (showing a Hebrew loading screen until HTTP 200 is ready).
  - **Stop (`🛑 Stop` on `PizzaLuigi`)**: Runs `Stop-PizzaLuigi.bat --quiet`, powering off the VirtualBox VM and closing all VirtualBox/proxy processes cleanly.

### Tools Installed on Elan's Computer for WebSec Exercises
1. **Chrome DevTools (`F12`)**:
   - Inspecting DOM/forms (`Elements`), viewing requests (`Network`), editing cookies (`Application` -> `Cookies`), and overriding headers (`Network conditions`).
2. **Fiddler**:
   - Installed locally on Windows.
   - **Crucial Tip for Localhost in Fiddler**: Browsers bypass system proxies for `localhost` / `127.0.0.1`. To capture `PizzaLuigi` traffic in Fiddler, browse to **`http://ipv4.fiddler:8888`** (or `http://localhost.:8888` with a trailing dot). Because `C:\VMS\PizzaLuigi\server.py` injects `Host: pizzaluigi` upstream, `http://ipv4.fiddler:8888` works out of the box!

### Completed Exercises Log
- **2026-11-01 — פרק 2.3 ("תרגיל: רק מובייל")**:
  - **Challenge**: User `I<3P!zza` obtained a mobile-only coupon from a desktop browser without using the `GetPizza` mobile app. Clicking the mobile promotion banner (`GETPIZZA`) from a normal desktop browser returns an error.
  - **Vulnerability**: The server checks the `User-Agent` HTTP request header on `/mobile_promotion` and `/dishes/pizzas/mobile` to verify whether it contains `GetPizza`. Since HTTP headers come from the client, they can be tampered with (`Parameter Tampering`).
  - **Solution**: Override the `User-Agent` header so it contains `GetPizza` (either via Chrome DevTools `Network conditions` -> uncheck `Use browser default` -> keep `Custom...` -> enter `GetPizza` or append `GetPizza` to the UA string, OR via Fiddler Composer / Rules on `http://ipv4.fiddler:8888`). Refreshing/clicking the banner reveals the hidden **`App Coupon`** tab offering **Pizza America for $5.00**.
- **2026-11-01 — פרק 2.3 ("תרגיל: צ'קליסט של פרמטרים")**:
  1. **לקוח VIP**: Remove `disabled` attribute from `<input type="checkbox" id="is_vip" name="is_vip" disabled>` in Sign Up modal (`Elements`) to register as VIP (`20%` permanent discount).
  2. **טעינת סכום כסף**: Edit `<option value="20">` inside `<select id="charge_amount">` in `Charge Up Your Account` to charge any desired amount.
  3. **קבלת הנחה + רווח כספי**: Discover `/dishes/pizzas/<id>/discount/0` via `Network` tab -> edit `<input hidden id="pizza_discount_<id>" name="percent_discount" value="0">` above `Buy Now`. Setting `value="50"` gives 50% discount; setting `value > 100` (e.g., `200`) makes the order price negative and **adds money** to the user's account balance.
  4. **סיווג לקוחות (תרגיל בונוס)**: In `Application` -> `Cookies` -> `http://localhost:8888`, edit the `user_level` cookie (default `0`, e.g. changing to `3` grants a `20%` tier discount even to a non-VIP account).
- **2026-11-01 — פרק 2.3 ("תרגיל: היסטוריית הזמנות — Order History")**:
  - **Vulnerability**: Clicking `Order History` navigates to `/history?get=<user_id>`. The server fetches the order history using the `get` URL query parameter without verifying authorization against the currently logged-in user's session (classic IDOR via URL Parameter Tampering).
  - **Solution**: While logged in as one user (e.g., ID `49`), changing `?get=53` in the browser URL bar reveals user `53`'s private order history.
- **2026-11-15 — פרק 3 ("XSS — הזרקת קוד שרץ בצד־לקוח")**:
  - **3.1–3.2.2**: Stored XSS (`Type-I` + MySpace Samy Worm 2005), Reflected XSS (`Type-II` on `/results?search=...`), and DOM-Based XSS (`Type-0`).
  - **3.3 ("תרגיל: המקרה של אנדריאה — Stored XSS במערכת ההודעות")**:
    1. **סעיף 1 (הודעה שבה תמונה)**: Send message with `<img src="/static/images/appAdd.png" width="250">` so the image renders inside the recipient's `Inbox`.
    2. **סעיף 2 (בונוס — הורדה אוטומטית של `coupon.pdf`)**: Send message combining `<img>` with `<script>var a=document.createElement("a");a.href="/coupon.pdf";a.download="coupon.pdf";document.body.appendChild(a);a.click();</script>`.
  - **3.4 ("הגנה מפני סקריפט זדוני + מסמך מערך הסייבר הלאומי v1.71")**: Input Validation (`Whitelist` vs `Blacklist`), Output Encoding / `Escaping`, Web Developer in a Bar story, and `chapter-3.4-xss-recommendations-v1.71.pdf`.
- **2026-11-15 — פרק 4 ("CSRF — זיוף בקשות")**:
  - **4.1–4.2.2**: Automatic attachment of `Cookie: pizza_session=...` by the browser, the 3 conditions for CSRF, `GET` CSRF (Netflix 2006), `POST` CSRF (hidden `<form>` + `document.forms[0].submit()` on `attack.com` / `pizzahack`), and `SOP` (`Same-Origin Policy` — attacker can perform actions on behalf of the victim, but cannot read the HTTP response / steal data).
  - **4.3 ("תרגיל: בקשות מושלמות + המקרה של דורה")**:
    1. **סעיף א׳ ("ארבעים גנובים")**: `POST http://pizzaluigi/` + `transfer_money?user_name=attacker&amount=40`
    2. **סעיף ב׳ ("יאי!")**: `GET http://pizzaluigi/` + `messages?to_user=lidor123&subject=click&message_text=yay`
    3. **תרגיל מעשי ("המקרה של דורה 1")**: Create user `dora` and send her a message containing `<a href="http://pizzaluigi/transfer_money?user_name=bensahal&amount=40">...</a>`; clicking the link as `dora` transfers \$40 to `bensahal`.
    4. **תרגיל מעשי ("המקרה של דורה 2" — שילוב XSS + CSRF ללא לחיצה על קישור)**:
       - **סעיף א׳ (`GET`)**: Inject `<img src="/transfer_money?user_name=bensahal&amount=20" style="display:none;">` into a message to `dora`. Opening the message automatically sends a `GET` request transferring \$20 to `bensahal`.
       - **סעיף ב׳ (`POST`)**: Inject `<script>var xhr = new XMLHttpRequest(); xhr.open("POST", "/transfer_money?user_name=bensahal&amount=20", true); xhr.send();</script>` into a message to `dora`. Opening (and every subsequent refresh of) the message automatically sends a `POST` request transferring \$20 to `bensahal`.
  - **4.4 ("הגנה והתמודדות נגד מתקפת CSRF")**:
    - Blocking all cross-domain requests in the browser works against CSRF, but is problematic because it blocks essential cross-site connectivity (e.g., `takebite.com` loading pizza images from `pizzaluigi`).
    - Enrichment: `CORS (Cross-Origin Resource Sharing)` uses HTTP headers to let a server selectively permit specific external origins to access its resources.
    - `CSRF-token` (`<input type="hidden" name="csrf-token" value="...">`) is recommended for all state-changing actions, while User Interaction-based defense (`Re-authentication` / `OTP`) is added for critical actions (e.g. transferring money).
- **2026-11-22 — פרק 5 ("Session Hijacking — גניבת סשן")**:
  - **5.1–5.2.2**: Session Hijacking vs CSRF, Session ID Guessing (`Brute Force` vs `Predicting Session ID` + Twin Primes riddle `sessionID=60`), Session ID Stealing (`XSS` via `document.cookie`, `Session Sniffing` on coffee shop Wi-Fi, and `Session Fixation` via URL `?SID=`).
  - **5.3 ("תרגיל: המקרה של קרלו")**: Combined Stored XSS + CSRF (`GET /messages?to_user=bensahal&subject=stolen_cookie&message_text=` + `encodeURIComponent(document.cookie)`) to exfiltrate `carlo`'s session cookie to `bensahal`'s Inbox, then replaced the cookie in Chrome DevTools (`F12 -> Application -> Cookies`) to hijack `carlo`'s account.
  - **5.4 ("הגנה מפני Session Hijacking")**: `PRNG` random session IDs (at least 16 bytes), `IDS` (`Intrusion Detection System`) to detect and block Brute Force, `HttpOnly` cookie flag against XSS cookie theft, and `HTTPS` full-traffic encryption against Session Sniffing.
- **2026-11-22 — פרק 6 ("סיכום + אתגר הכספת — SQL Injection") & תעודת סיום רשמית**:
  - **אתגר הכספת (`SQL Injection`)**: Logged into `antonio7` without a password using `antonio7" -- ` in the Username field, opened message #13 from `mariano` (`robbery`) in `Inbox`, and uncovered the stolen amount: **`1555554`** (`\$1,555,554`).
  - **Official Campus IL Completion Certificate**: Earned on **2026-11-22** (Certificate ID: `4d5fdc9cfc8c4487a5c240d4ec60649b`, 24 study hours), saved at `courses/websec-campus-il/תעודת-סיום-אילן-בן-סהל-WebSec.jpg`.

---

## 4. Active Course #2: תקשורת נתונים ורשתות מחשבים (שאלון מה״ט 714913)

- **Course Folder**: `courses/רשתות תקשורת/`
- **Presentations**:
  - `פרק מספר 2 - רשתות תקשורת .pdf` (86 slides: Network components `Switch`/`Router`/`Modem`/`AP`, `MAC` vs `IP`, `PAN/LAN/WAN`, `VLAN`/`Trunk`, `Intranet/Extranet/Internet`, Cloud 5 traits, `IaaS`/`PaaS`/`SaaS`, Virtualization).
  - `פרק מספר 3 - רשתות תקשורת .pdf` (40 slides: Physical vs Logical topology, `Bus`, `Star`, `Extended Star`, `Ring`, `Star-Wired Ring`, `Partial/Full Mesh` $n(n-1)/2$, interface notation `Fa0/1`, `Gi0/0/0`, `Se0/2/1`).
  - `פרק מספר 4 - רשתות תקשורת .pdf` (33 slides: `Peer-to-Peer` vs `Client/Server`, `BitTorrent`, Python/C socket code identification `connect()` = client vs `bind()` = server).
  - `שיעור מספר 5 - רשתות תקשורת .pdf` (53 slides: `פרק 5 — מודל OSI ומודל השכבות`: Layer/Service/Interface `Socket`/Protocol, 7 OSI layers, Encapsulation & Decapsulation `PDU` `Data/Segment/Packet/Frame/Bits`, `UTF-8` encoding vs `TLS` encryption, `Simplex/Half-Duplex/Full-Duplex`, `MAC` sublayer & `CRC` error detection without correction, Bottom-Up troubleshooting, and Mahat 2024–2026 exam questions).
  - `סיכום-שיעור-5-מודל-OSI.md` (Full Hebrew summary & exam cheat-sheet for Lesson 5).
  - `שיעור מספר 6 - רשתות תקשורת .pdf` (57 slides: `פרק 6 — סוגי תווך ותקשורת פיזית / Transmission Media`: Physical layer & `NIC`, Analog vs Digital signals & noise tolerance, `Noise` / `Attenuation` / `Reflection & Multipath` / `Crosstalk`, Copper Twisted Pair `4 pairs = 8 wires`, `RJ-45` connector vs `PoE` `Power over Ethernet`, categories `Cat 5e / 6 / 6A` `MHz` frequency vs `Mbps` data rate, shielding `UTP / FTP / STP / S-FTP`, Optical Fiber `Core` & `Cladding` total internal reflection, electrical isolation between buildings, `Multi-Mode` modal dispersion short distance vs `Single-Mode` long distance Mahat 2026 Q27d, Wireless & wave physics `T = 1/f` (`2 MHz -> 0.5 μs`), wavelength `λ = v/f`, `WiMAX / Satellite / Bluetooth`, `WLAN / IEEE 802.11 / Wi-Fi / SSID` Mahat 2025, and `Infrastructure` vs `Ad Hoc` Mahat 2026).
  - `סיכום-שיעור-6-סוגי-תווך-ותקשורת-פיזית.md` (Full Hebrew summary & exam cheat-sheet for Lesson 6).
  - `שיעור מספר 7 - רשתות תקשורת .pdf` (41 slides: `פרק 7 — שיטות גישה לתווך: Ethernet · CSMA/CD · Token Ring`: `Ethernet / IEEE 802.3`, Layer 2 `Frame` vs Layer 3 `Packet`, `MAC` address `48-bit / 6 Bytes`, Ethernet frame fields & sizes `64–1518 Bytes` (`6+6+2+46..1500+4`, excluding `Preamble`/`SFD`), `CRC` calculation vs `FCS` field & Mahat 2026 question, shared medium & collisions due to `Propagation Delay`, `CSMA/CD` & `Binary Exponential Backoff`, modern switched `Full-Duplex` Ethernet without `CSMA/CD` Mahat 2026 question, controlled access in `Token Ring` (`3-Byte` token `SD|AC|ED`, data frame `SD|AC|FC|DA|SA|DATA|FCS|ED|FS`, fault recovery by monitor station), and counting `Collision Domains` vs `Broadcast Domains` Mahat 2024).
  - `סיכום-שיעור-7-שיטות-גישה-לתווך.md` (Full Hebrew summary & exam cheat-sheet for Lesson 7).
  - `שיעור מספר 8 - ציוד תקשורת.pdf` (71 slides: `פרק 8 — ציוד תקשורת / Network Devices`: `NIC` transmit/receive & `FCS` drop on corrupted frame, `Modem` vs `Router`, `Hub` Layer 1 repeater, `Switch` Layer 2 `MAC Address Table`, `Source Learning`, `Known Unicast`, `Unknown Unicast Flooding` inside VLAN only, `Broadcast FF:FF:FF:FF:FF:FF`, `ARP` vs `Flooding`, `VLAN` separate broadcast domain & Layer 3 routing between VLANs, `Access` vs `Trunk`, `IEEE 802.1Q` 4-byte tag between `Source MAC` and `Type/Length`, `DTP` `dynamic desirable` vs `dynamic auto`, Cisco IOS commands & `show vlan brief` / `show interfaces trunk`, Mahat 2025–2026 VLAN/Switch questions, `Router` & `Routing Table` `/24` & `Next Hop`, `ACL` `Standard` vs `Extended`, `First Match Wins`, `Implicit Deny`, `Wildcard Mask` `0`/`1`, interface+direction `in`/`out`, `FTP/TCP` vs `TFTP/UDP 69`, and Mahat 2025 SQL `1433`, HTTP `80`, TFTP `69` ACL questions).
  - `סיכום-שיעור-8-ציוד-תקשורת.md` (Full Hebrew summary & exam cheat-sheet for Lesson 8).
- **Homework Assignments**:
  - Original PDF (Ch 2–4): `courses/רשתות תקשורת/דף_עבודה_מסכם_פרקים_2-4.pdf` (100 points total) & `פתרון-דף-עבודה-מסכם-פרקים-2-4.md`.
  - Original PDF (Ch 8): `courses/רשתות תקשורת/דף_עבודה_פרק_8_ציוד_תקשורת.pdf` (28 high-difficulty MCQ questions; lecturer WhatsApp note: Q1 answer is `ב` not `ג`!) & `פתרון-דף-עבודה-פרק-8-ציוד-תקשורת.md`.
  - Interactive Portal Views (`networks-content.js` on `http://localhost:8096`): `net-osi-exam` (Fast Exam Prep Ch 5–8), `net-ch-2`..`net-ch-8` (lessons + simulators + quizzes + PDFs), `net-hw` (Ch 2–4 100-pt solver), `net-hw-8` (Ch 8 28-question interactive solver).

