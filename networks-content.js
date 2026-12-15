// ============================================================================
// NETWORKS COURSE & LESSON PLAYER (שאלון מה"ט 714913 — פרקים 2–8 + דפי עבודה)
// ============================================================================

window.NETWORKS_STATE = {
  activeChapter: "8", // "2" | "3" | "4" | "5" | "6" | "7" | "8"
  examPrepChapter: "8", // "5" | "6" | "7" | "8"
  lessonTab: "learn", // "learn" | "sim" | "quiz" | "pdf"
  hwSectionTab: "all", // "all" | "partA" | "partB" | "partC"
  hwMode: "solution", // "practice" | "solution"
  hw8Mode: "practice", // "practice" | "solution"
  hw8SectionTab: "all", // "all" | "a" | "b" | "c" | "d"
  hw8Picks: JSON.parse(localStorage.getItem("net_hw8_picks") || "{}"),
  studentName: localStorage.getItem("net_student_name") || "אילן בן סהל",
  studentClass: localStorage.getItem("net_student_class") || "הנדסאי תוכנה",
  studentDate: localStorage.getItem("net_student_date") || "14/12/2026",
  partAPicks: JSON.parse(localStorage.getItem("net_partA_picks") || "{}"),
  partBText: JSON.parse(localStorage.getItem("net_partB_text") || "{}"),
  partCText: JSON.parse(localStorage.getItem("net_partC_text") || "{}"),
  revealedB: {},
  revealedC: {},
  scenarioSim: "normal", // "normal" | "pch1_cut" | "s1_down" | "r1_r2_down"
  // Interactive Lab States per Chapter
  macIpTarget: "remote", // "local" | "remote"
  cloudServiceTab: "iaas", // "iaas" | "paas" | "saas"
  topoSelected: "star", // "bus" | "star" | "ext_star" | "ring" | "mesh"
  topoFault: false,
  meshNodes: 4,
  archCodeTab: "client", // "client" | "server"
  // Chapter 5 OSI Simulator States
  osiSelectedLayer: 7,
  osiDirection: "encap", // "encap" | "decap"
  osiTroubleshoot: "ping_ok_no_web", // "no_link" | "ping_ok_no_web" | "router_hop"
  // Chapter 6 Physical Media & Waves Simulator States
  mediaScenario: "buildings", // "office" | "factory" | "camera_poe" | "buildings" | "metro_wan" | "mobile_wifi"
  waveFreqPreset: "2mhz", // "1khz" | "2mhz" | "100mhz" | "2.4ghz" | "5ghz"
  fiberModeTab: "single", // "single" | "multi"
  // Chapter 7 Medium Access & Ethernet/Token Ring Simulator States
  macAccessEnv: "classic_hub", // "classic_hub" | "token_ring" | "modern_switch"
  ethPayloadPreset: "20", // "20" | "46" | "500" | "1500"
  crcCorruptBit: false,
  domainPreset: "exam2024", // "exam2024" | "all_hub" | "all_switch" | "router_split"
  // Chapter 8 Network Devices (Switch/VLAN/Trunk/DTP/Router/ACL) Simulator States
  swSimScenario: "unknown_vlan10", // "known_unicast" | "unknown_vlan10" | "broadcast_arp" | "nic_fcs_fail"
  dtpSideA: "desirable", // "desirable" | "auto" | "trunk"
  dtpSideB: "auto", // "desirable" | "auto" | "trunk"
  aclSimPreset: "student_to_teacher", // "student_to_teacher" | "student_to_server" | "first_match_trap" | "sql_1433" | "tftp_69"
  // Per-chapter quiz picks
  chQuizPicks: JSON.parse(localStorage.getItem("net_ch_quiz_picks") || "{}")
};

window.NETWORKS_DATA = {
  pdfs: [
    {
      ch: "hw8",
      title: "דף עבודה פרק 8 — ציוד תקשורת (28 שאלות רמת קושי גבוהה)",
      sub: "NIC, מודם, Hub, מתג/MAC/VLAN/Trunk/802.1Q/DTP, נתב ו־ACL (שאלון 714913)",
      path: "/courses/%D7%A8%D7%A9%D7%AA%D7%95%D7%AA%20%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA/%D7%93%D7%A3_%D7%A2%D7%91%D7%95%D7%93%D7%94_%D7%A4%D7%A8%D7%A7_8_%D7%A6%D7%99%D7%95%D7%93_%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA.pdf",
      badge: "דף עבודה 8 • חדש"
    },
    {
      ch: "hw",
      title: "דף עבודה מסכם — פרקים 2–4 (שאלון 714913)",
      sub: "חלק א׳ סגורות (24 נק׳) + חלק ב׳ פתוחות (36 נק׳) + חלק ג׳ תרחיש (40 נק׳)",
      path: "/courses/%D7%A8%D7%A9%D7%AA%D7%95%D7%AA%20%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA/%D7%93%D7%A3_%D7%A2%D7%91%D7%95%D7%93%D7%94_%D7%9E%D7%A1%D7%9B%D7%9D_%D7%A4%D7%A8%D7%A7%D7%99%D7%9D_2-4.pdf",
      badge: "מטלה 2–4"
    },
    {
      ch: "2",
      title: "מצגת פרק 2 — גדלים וסוגים של רשתות ומחשוב ענן",
      sub: "86 שקופיות • Switch/Router, MAC/IP, PAN/LAN/WAN, Intranet/Extranet, IaaS/PaaS/SaaS",
      path: "/courses/%D7%A8%D7%A9%D7%AA%D7%95%D7%AA%20%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA/%D7%A4%D7%A8%D7%A7%20%D7%9E%D7%A1%D7%A4%D7%A8%202%20-%20%D7%A8%D7%A9%D7%AA%D7%95%D7%AA%20%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA%20.pdf",
      badge: "פרק 2"
    },
    {
      ch: "3",
      title: "מצגת פרק 3 — טופולוגיות של רשתות",
      sub: "40 שקופיות • Bus, Star, Extended Star, Ring, Mesh וניתוח תרשים מבחן 2025",
      path: "/courses/%D7%A8%D7%A9%D7%AA%D7%95%D7%AA%20%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA/%D7%A4%D7%A8%D7%A7%20%D7%9E%D7%A1%D7%A4%D7%A8%203%20-%20%D7%A8%D7%A9%D7%AA%D7%95%D7%AA%20%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA%20.pdf",
      badge: "פרק 3"
    },
    {
      ch: "4",
      title: "מצגת פרק 4 — היררכיה בין מחשבים (P2P ו־Client/Server)",
      sub: "33 שקופיות • טופולוגיה מול ארכיטקטורה, BitTorrent, קוד Socket ב־Python ו־C",
      path: "/courses/%D7%A8%D7%A9%D7%AA%D7%95%D7%AA%20%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA/%D7%A4%D7%A8%D7%A7%20%D7%9E%D7%A1%D7%A4%D7%A8%204%20-%20%D7%A8%D7%A9%D7%AA%D7%95%D7%AA%20%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA%20.pdf",
      badge: "פרק 4"
    },
    {
      ch: "5",
      title: "מצגת שיעור 5 — מודל OSI ומודל השכבות",
      sub: "53 שקופיות • 7 שכבות ה־OSI, כימוס/קילוף (PDU), קידוד מול הצפנה, CRC, איתור תקלות ושאלות מה״ט 2024–2026",
      path: "/courses/%D7%A8%D7%A9%D7%AA%D7%95%D7%AA%20%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA/%D7%A9%D7%99%D7%A2%D7%95%D7%A8%20%D7%9E%D7%A1%D7%A4%D7%A8%205%20-%20%D7%A8%D7%A9%D7%AA%D7%95%D7%AA%20%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA%20.pdf",
      badge: "פרק 5"
    },
    {
      ch: "6",
      title: "מצגת שיעור 6 — סוגי תווך ותקשורת פיזית (Transmission Media)",
      sub: "57 שקופיות • נחושת (Twisted Pair, UTP/STP, RJ-45, PoE), סיב אופטי (Multi-Mode מול Single-Mode), אלחוט (SSID, Ad Hoc) ונוסחאות גלים (T=1/f, λ=v/f)",
      path: "/courses/%D7%A8%D7%A9%D7%AA%D7%95%D7%AA%20%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA/%D7%A9%D7%99%D7%A2%D7%95%D7%A8%20%D7%9E%D7%A1%D7%A4%D7%A8%206%20-%20%D7%A8%D7%A9%D7%AA%D7%95%D7%AA%20%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA%20.pdf",
      badge: "פרק 6"
    },
    {
      ch: "7",
      title: "מצגת שיעור 7 — שיטות גישה לתווך (Ethernet · CSMA/CD · Token Ring)",
      sub: "41 שקופיות • IEEE 802.3, מבנה מסגרת Ethernet (64–1518B) ו־CRC/FCS, התנגשויות ו־CSMA/CD, Full-Duplex במתג, Token Ring ותחומי התנגשות ושידור (מבחני מה״ט 2024–2026)",
      path: "/courses/%D7%A8%D7%A9%D7%AA%D7%95%D7%AA%20%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA/%D7%A9%D7%99%D7%A2%D7%95%D7%A8%20%D7%9E%D7%A1%D7%A4%D7%A8%207%20-%20%D7%A8%D7%A9%D7%AA%D7%95%D7%AA%20%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA%20.pdf",
      badge: "פרק 7"
    },
    {
      ch: "8",
      title: "מצגת שיעור 8 — ציוד תקשורת (Network Devices)",
      sub: "71 שקופיות • NIC, Modem, Hub, Switch (MAC Table/Flooding/ARP), VLAN/Access/Trunk/802.1Q/DTP, Router (Routing Table/Next Hop) ו־ACL (Standard/Extended/Wildcard • מבחני 2025–2026)",
      path: "/courses/%D7%A8%D7%A9%D7%AA%D7%95%D7%AA%20%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA/%D7%A9%D7%99%D7%A2%D7%95%D7%A8%20%D7%9E%D7%A1%D7%A4%D7%A8%208%20-%20%D7%A6%D7%99%D7%95%D7%93%20%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA.pdf",
      badge: "פרק 8 • חדש"
    }
  ],

  chapters: [
    {
      num: "2",
      shortTitle: "גדלים, סוגים ומחשוב ענן",
      title: "פרק 2 — גדלים, סוגים של רשתות ומחשוב ענן",
      slidesCount: 86,
      pdfPath: "/courses/%D7%A8%D7%A9%D7%AA%D7%95%D7%AA%20%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA/%D7%A4%D7%A8%D7%A7%20%D7%9E%D7%A1%D7%A4%D7%A8%202%20-%20%D7%A8%D7%A9%D7%AA%D7%95%D7%AA%20%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA%20.pdf",
      tagline: "רכיבי יסוד (Switch, Router, AP, Modem), הבחנה בין MAC ל־IP, סיווג PAN/LAN/WAN, Intranet/Extranet ומודלי ענן (IaaS, PaaS, SaaS).",
      goldenRule: "אותה רשת יכולה להיות בו־זמנית גם LAN (מבחינת שטח מקומי), גם Intranet (מבחינת הרשאות לעובדים בלבד) וגם מחוברת ב־WAN לסניפים אחרים — כי כל מושג בודק מאפיין אחר!",
      cards: [
        {
          step: "יחידה 1 מתוך 4",
          title: "ארבעת התקני התקשורת (שקופיות 5–22)",
          items: [
            "<strong>Switch (מתג)</strong>: מחבר התקנים בתוך אותה רשת מקומית (<code>LAN</code>) ומעביר מסגרות (<code>Frames</code>) לפי כתובת <code>MAC</code>.",
            "<strong>Router (נתב)</strong>: מחבר בין רשתות שונות (שכבה 3) ומעביר חבילות (<code>Packets</code>) לפי כתובת <code>IP</code>. משמש כ־<code>Default Gateway</code> ביציאה מהרשת המקומית.",
            "<strong>Access Point (נקודת גישה)</strong>: גשר המחבר התקנים אלחוטיים (<code>Wi-Fi</code>) אל ה־<code>LAN</code> הקווית. מפרסם <code>SSID</code> ומאפשר <code>Roaming</code> בין קומות.",
            "<strong>Modem (מודם)</strong>: מתאים וממיר את האותות הפיזיים/אופטיים בין ציוד הרשת הביתי לתשתית ספק האינטרנט."
          ]
        },
        {
          step: "יחידה 2 מתוך 4",
          title: "כתובת IP מול כתובת MAC (שקופיות 13–17)",
          items: [
            "<strong>כתובת IP</strong> = היעד הלוגי הסופי בעולם (נשארת קבועה בחבילת ה־IP לאורך המסלול).",
            "<strong>כתובת MAC</strong> = המסירה המקומית בקישור הנוכחי בתוך ה־LAN (כתובת חומרה בת 48 ביט הקסדצימלי).",
            "<strong>אם היעד באותו LAN</strong>: המחשב שואל ב־<code>ARP</code> וכותב ב־<code>Destination MAC</code> את ה־MAC של מחשב היעד.",
            "<strong>אם היעד ברשת אחרת (אינטרנט)</strong>: <code>Destination IP</code> הוא היעד הסופי, אך <code>Destination MAC</code> הוא ה־MAC של הנתב (<code>Default Gateway</code>)!"
          ]
        },
        {
          step: "יחידה 3 מתוך 4",
          title: "סיווג רשתות לפי היקף גאוגרפי ולפי זהות משתמשים (שקופיות 24–55)",
          items: [
            "<strong>לפי היקף גאוגרפי</strong>: <code>PAN</code> (אישי קצר־טווח כמו Bluetooth) ← <code>LAN</code> (מקומי: בית/משרד/בניין) ← <code>MAN/CAN</code> (עירוני/קמפוס) ← <code>WAN</code> (רחב־היקף בין סניפים/ערים).",
            "<strong>לפי גודל ארגוני</strong>: רשת ביתית (<code>Small Home</code>) ← <code>SOHO</code> (משרד קטן/ביתי עם דרישות זמינות וגיבוי עסקיות) ← רשת ארגונית גדולה (<code>VLANs</code>, <code>Trunk</code>, <code>DHCP Relay</code>, <code>OSPF/EIGRP</code>, <code>ACL</code>).",
            "<strong>לפי הרשאות וקהל יעד</strong>: <code>Internet</code> (ציבורי עולמי) | <code>Intranet</code> (פנימי לעובדי הארגון בלבד) | <code>Extranet</code> (גישה חיצונית מבוקרת ומוגבלת לספקים/שותפים מורשים)."
          ]
        },
        {
          step: "יחידה 4 מתוך 4",
          title: "מחשוב ענן: מאפיינים, פריסה ומודלי שירות (שקופיות 56–85)",
          items: [
            "<strong>5 מאפייני ענן</strong>: שירות עצמי לפי דרישה, גישה רחבה ברשת, איגום משאבים, גמישות מהירה, ושירות מדיד.",
            "<strong>מודלי פריסה</strong>: <code>Public Cloud</code> (ספק חיצוני לקהל רחב), <code>Private Cloud</code> (בלעדי לארגון אחד), <code>Hybrid Cloud</code> (שילוב תפעולי בין פרטי לציבורי), <code>Community Cloud</code> (כמה ארגונים בעלי תחום/רגולציה משותפים).",
            "<strong>מודלי שירות וחלוקת אחריות</strong>: <code>IaaS</code> (שוכרים תשתית/VM — הלקוח מנהל מערכת הפעלה ויישומים), <code>PaaS</code> (סביבת פיתוח והרצה — הלקוח מעלה קוד, הספק מנהל OS), <code>SaaS</code> (תוכנה מוכנה כמו דואר בענן — הספק מנהל הכל)."
          ]
        }
      ]
    },
    {
      num: "3",
      shortTitle: "טופולוגיות של רשתות",
      title: "פרק 3 — טופולוגיות של רשתות (Network Topologies)",
      slidesCount: 40,
      pdfPath: "/courses/%D7%A8%D7%A9%D7%AA%D7%95%D7%AA%20%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA/%D7%A4%D7%A8%D7%A7%20%D7%9E%D7%A1%D7%A4%D7%A8%203%20-%20%D7%A8%D7%A9%D7%AA%D7%95%D7%AA%20%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA%20.pdf",
      tagline: "טופולוגיה פיזית מול לוגית, השוואת Bus, Star, Extended Star, Ring, Star-Wired Ring ו־Mesh, וקריאת תרשימי מבחן מה״ט.",
      goldenRule: "בכל שאלת טופולוגיה שאל 3 שאלות: (1) מי מחובר למי? (2) איזה מסלול קיים בין מקור ליעד? (3) מה קורה אם כבל בודד או רכיב מרכזי נופל?",
      cards: [
        {
          step: "יחידה 1 מתוך 4",
          title: "טופולוגיה פיזית מול טופולוגיה לוגית (שקופיות 3–6, 20)",
          items: [
            "<strong>טופולוגיה פיזית</strong>: מבנה החיבורים והכבלים בפועל בין הרכיבים בשטח.",
            "<strong>טופולוגיה לוגית</strong>: האופן והמסלול שבהם המידע זורם ועובר ברשת בפועל.",
            "<strong>דוגמה קלאסית</strong>: <code>Star-Wired Ring</code> — מבחינה פיזית המחשבים מחוברים ככוכב למרכזת (<code>MAU</code>), אך לוגית המידע עובר בטבעת סגורה מתחנה לתחנה."
          ]
        },
        {
          step: "יחידה 2 מתוך 4",
          title: "אפיק (Bus) מול כוכב (Star) וכוכב מורחב (Extended Star)",
          items: [
            "<strong>אפיק (Bus)</strong>: כבל שדרה מרכזי משותף (<code>Backbone</code>) + נגדי סיום (<code>Terminators</code>). תווך משותף היוצר התנגשויות (<code>Collisions</code>). קריעת הכבל המרכזי משביתה/מפצלת את כל הרשת.",
            "<strong>כוכב (Star)</strong>: כל מחשב מחובר בכבל נפרד למתג מרכזי (<code>Switch</code>). תקלה בכבל של מחשב אחד פוגעת <strong>רק בו</strong>! חיסרון: המתג המרכזי הוא נקודת כשל יחידה (<code>SPOF</code>).",
            "<strong>כוכב מורחב (Extended Star)</strong>: מתג בכל קומה/מחלקה המחובר בקישור עולה (<code>Uplink</code>) למתג מרכזי. מאפשר הרחבה היררכית מסודרת של רשתות גדולות."
          ]
        },
        {
          step: "יחידה 3 מתוך 4",
          title: "טבעת (Ring) מול סריג (Mesh — חלקי ומלא)",
          items: [
            "<strong>טבעת (Ring)</strong>: כל תחנה מחוברת לשתי שכנות במסלול סגור (למשל <code>Token Ring</code> עם אסימון שידור). בטבעת יחידה קריעת קישור קוטעת את המסלול.",
            "<strong>סריג (Mesh)</strong>: מספר קישורים בין צמתים (נתבים) המעניקים <strong>יתירות (Redundancy)</strong> ומסלולים חלופיים במקרה של נפילת קו.",
            "<strong>נוסחת סריג מלא (Full Mesh)</strong>: <code>n(n-1)/2</code> קישורים (למשל 4 נתבים דורשים 6 קישורים). חיסרון: עלות הקמה גבוהה ומורכבות תחזוקה."
          ]
        },
        {
          step: "יחידה 4 מתוך 4",
          title: "קריאת שמות ממשקים בתרשים מבחן מה״ט (שקופיות 26–33)",
          items: [
            "<strong>Fa (FastEthernet)</strong>: ממשק LAN קווי בקצב <code>100Mbps</code> (לרוב חיבור מחשב או שרת למתג, כגון <code>Fa0/3</code>).",
            "<strong>Gi (GigabitEthernet)</strong>: ממשק מהיר בקצב <code>1Gbps</code> (חיבור נתב למתג או Uplink בין מתגים, כגון <code>Gi0/0/0</code>).",
            "<strong>Se (Serial)</strong>: ממשק טורי לקישורי <code>WAN</code> נקודה־לנקודה בין נתבים בתרשימי מבחן (כגון <code>Se0/2/0</code>)."
          ]
        }
      ]
    },
    {
      num: "4",
      shortTitle: "היררכיה: P2P ו־Client/Server",
      title: "פרק 4 — היררכיה בין מחשבים: P2P ו־Client/Server",
      slidesCount: 33,
      pdfPath: "/courses/%D7%A8%D7%A9%D7%AA%D7%95%D7%AA%20%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA/%D7%A4%D7%A8%D7%A7%20%D7%9E%D7%A1%D7%A4%D7%A8%204%20-%20%D7%A8%D7%A9%D7%AA%D7%95%D7%AA%20%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA%20.pdf",
      tagline: "ההבדל בין טופולוגיה לארכיטקטורה, רשת שוויונית (P2P / BitTorrent), מודל שרת־לקוח (Client/Server) וזיהוי קוד Socket במבחן.",
      goldenRule: "טופולוגיה = איך הכבלים מחוברים. ארכיטקטורה (היררכיה) = מי מבקש שירות ומי מספק שירות! לקוח ושרת הם תפקידי תוכנה (תהליכים) ולא סוגי מחשבים.",
      cards: [
        {
          step: "יחידה 1 מתוך 3",
          title: "רשת שוויונית — Peer-to-Peer (P2P) (שקופיות 6–16)",
          items: [
            "לכל המחשבים ('עמיתים' / <code>Peers</code>) מעמד לוגי דומה — כל עמית יכול גם לבקש שירות (לקוח) וגם לספק שירות (שרת).",
            "מתאימה במיוחד לקבוצה קטנה, שיתוף קבצים זמני או מבוזר (כגון <code>BitTorrent</code> שמוריד חלקים מכמה עמיתים במקביל), בעלות הקמה נמוכה וללא צורך בשרת ייעודי.",
            "<strong>חסרונות</strong>: ניהול, הרשאות וגיבוי מבוזרים; אם עמית כבוי — הקובץ שעליו אינו זמין."
          ]
        },
        {
          step: "יחידה 2 מתוך 3",
          title: "רשת שרת־לקוח — Client/Server (שקופיות 17–23)",
          items: [
            "חלוקת תפקידים ברורה: תהליך הלקוח (<code>Client</code>) יוזם בקשה (<code>Request</code>), ותהליך השרת (<code>Server</code>) ממתין, מעבד ומחזיר תגובה (<code>Response</code>).",
            "<strong>דוגמאות</strong>: דפדפן מול Web Server, מחשב מול DNS Server, מחשב חדש מול DHCP Server, עמדה מול File Server.",
            "<strong>יתרונות</strong>: ניהול משתמשים והרשאות מרכזי, גיבוי ואבטחה אחידים, התאמה לארגונים ולמשתמשים רבים.",
            "<strong>סיכונים</strong>: נקודת כשל יחידה (<code>Single Point of Failure</code> — תקלה בשרת משביתה את השירות) וצוואר בקבוק (<code>Bottleneck</code> בעומס פניות)."
          ]
        },
        {
          step: "יחידה 3 מתוך 3",
          title: "זיהוי קוד Socket במבחני מה״ט (שקופיות 26–30)",
          items: [
            "<strong>בצד הלקוח (Client)</strong>: הפקודה המזהה היא <code>connect(sockfd, ...)</code> — כי הלקוח יוזם התחברות אל השרת!",
            "<strong>בצד השרת (Server)</strong>: הפקודה המזהה היא <code>bind(sockfd, ...)</code> — כי השרת משייך את ה־Socket לכתובת IP ולפורט מקומיים כדי להאזין לבקשות נכנסות (ואחריה <code>listen/accept</code> ב־TCP או <code>recvfrom</code> ב־UDP).",
            "<strong>מערכת היברידית</strong>: שילוב של השניים — למשל רשת ארגונית עם <code>File Server</code> מרכזי שבה שתי תחנות משתפות גם קבצים ישירות ב־<code>P2P</code>."
          ]
        }
      ]
    },
    {
      num: "5",
      shortTitle: "מודל OSI ומודל השכבות",
      title: "פרק 5 — מודל OSI ומודל השכבות (7 שכבות, כימוס ואיתור תקלות)",
      slidesCount: 53,
      pdfPath: "/courses/%D7%A8%D7%A9%D7%AA%D7%95%D7%AA%20%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA/%D7%A9%D7%99%D7%A2%D7%95%D7%A8%20%D7%9E%D7%A1%D7%A4%D7%A8%205%20-%20%D7%A8%D7%A9%D7%AA%D7%95%D7%AA%20%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA%20.pdf",
      tagline: "למה מחלקים לשכבות, 4 מושגי יסוד (שכבה/שירות/ממשק Socket/פרוטוקול), 7 שכבות ה־OSI, כימוס וקילוף (PDU), קידוד מול הצפנה, כיווניות תקשורת, תת־שכבת MAC וגילוי שגיאות CRC, ואיתור תקלות מלמטה למעלה.",
      goldenRule: "5 שאלות שפותרות כמעט כל תרגיל ב־OSI: (1) מי היישום שמבקש שירות [שכבה 7]? (2) איזה Port מזהה את התהליך [שכבה 4]? (3) איזו כתובת IP מכוונת לרשת היעד [שכבה 3]? (4) איזו כתובת MAC נדרשת בקישור המקומי [שכבה 2]? (5) כיצד המידע הופך לביטים ולאותות פיזיים [שכבה 1]?",
      hasOsiTable: true,
      cards: [
        {
          step: "יחידה 1 מתוך 5",
          title: "למה צריך מודל שכבות ו־4 מושגי היסוד (שקופיות 2–13)",
          items: [
            "<strong>חלוקת אחריות</strong>: כל שכבה אחראית על תפקיד מוגדר, משתמשת בשירותי השכבה שמתחתיה, מספקת שירות לשכבה שמעליה ומסתירה את פרטי המימוש שלה.",
            "<strong>עצמאות מתשתית</strong>: אותו דפדפן ובקשת <code>HTTP</code> עובדים ללא שינוי מעל <code>Ethernet</code> קווי, <code>Wi-Fi</code> אלחוטי, חיבור סלולרי או סיב אופטי.",
            "<strong>4 מושגי חובה</strong>: <strong>שכבה (Layer)</strong> = תפקיד לוגי | <strong>שירות (Service)</strong> = מה ששכבה נותנת לשכבה שמעליה | <strong>ממשק (Interface)</strong> = הדרך להשתמש בשירות של שכבה סמוכה (למשל <code>Socket</code> שהוא <strong>ממשק תוכנתי בין התוכנית למערכת ההפעלה ולא פרוטוקול!</strong>) | <strong>פרוטוקול (Protocol)</strong> = כללי שיחה בין שתי ישויות עמיתות (<code>Peer Entities</code>) באותה שכבה."
          ]
        },
        {
          step: "יחידה 2 מתוך 5",
          title: "כימוס (Encapsulation), קילוף (Decapsulation) ויחידות PDU (שקופיות 14–21)",
          items: [
            "<strong>אצל השולח מתרחש כימוס (Encapsulation)</strong>: המידע יורד משכבה 7 לשכבה 1 וכל שכבה עוטפת ומוסיפה כותרת בקרה (ובשכבה 2 גם זנב <code>FCS/CRC</code>).",
            "<strong>אצל המקבל מתרחש קילוף (Decapsulation)</strong>: המידע עולה משכבה 1 לשכבה 7 וכל שכבה מסירה את המעטפה שלה.",
            "<strong>יחידות המידע (PDU = Protocol Data Unit)</strong>: שכבות 7–5 = <code>Data</code> | שכבה 4 = <code>Segment</code> (TCP) / <code>Datagram</code> (UDP) עם <code>Port</code> | שכבה 3 = <code>Packet</code> עם כתובות <code>IP</code> | שכבה 2 = <code>Frame</code> עם כתובות <code>MAC</code> ו־<code>CRC</code> | שכבה 1 = <code>Bits</code> (אותות).",
            "<strong>רכיבים בדרך</strong>: <code>Switch</code> קורא את שכבה 2 (<code>MAC</code>); <code>Router</code> מסיר את מסגרת שכבה 2, בודק כתובת <code>IP</code> בשכבה 3, ועוטף מחדש במסגרת שכבה 2 חדשה לקישור הבא!"
          ]
        },
        {
          step: "יחידה 3 מתוך 5",
          title: "השכבות העליונות 7–5: יישום, תצוגה ושיחה (שקופיות 23–31)",
          items: [
            "<strong>שכבה 7 — יישום (Application)</strong>: מספקת שירותי רשת לתוכנות. פרוטוקולים: <code>HTTP/HTTPS</code>, <code>DNS</code>, <code>FTP/TFTP</code>, ו־<strong><code>DHCP</code> (שאלת מבחן 2024: DHCP פועל בשכבה 7 ומשתמש ב־UDP של שכבה 4!)</strong>.",
            "<strong>שכבה 6 — תצוגה (Presentation)</strong>: ייצוג מידע, קידוד (<code>Encoding: UTF-8, JSON</code>), דחיסה (<code>ZIP, PNG, JPEG</code>) והצפנה (<code>Encryption: TLS / HTTPS</code>). <strong>הבחנה קריטית</strong>: <code>UTF-8</code> הוא קידוד בלבד להמרת תווים לבתים (אין סודיות!), בעוד <code>TLS</code> הוא הצפנה + אימות תעודה דיגיטלית.",
            "<strong>שכבה 5 — שיחה (Session)</strong>: הקמה, שמירת מצב, סיום וחידוש של שיחה לוגית. בסילבוס מה״ט משויכים אליה מצבי כיוון תקשורת (מבחן 2026): <code>Simplex</code> (חד־כיווני: רדיו, טלוויזיה, מקלדת למחשב), <code>Half-Duplex</code> (דו־כיווני לסירוגין: מכשיר קשר), <code>Full-Duplex</code> (דו־כיווני בו־זמנית: Ethernet מודרני, טלפון)."
          ]
        },
        {
          step: "יחידה 4 מתוך 5",
          title: "השכבות התחתונות 4–1: תובלה, רשת, קישור נתונים ופיזית (שקופיות 32–39)",
          items: [
            "<strong>שכבה 4 — תובלה (Transport)</strong>: תקשורת בין תהליכים לפי <code>Port</code> (<code>80/443 Web</code>, <code>53 DNS</code>, <code>22 SSH</code>). <strong>IP מזהה את המחשב — Port מזהה את השירות!</strong> <code>TCP</code> מספק אמינות עם אישורי קבלה (<code>ACK</code>) ושידור חוזר (מבחן 2026); <code>UDP</code> מהיר וללא הבטחת מסירה.",
            "<strong>שכבה 3 — רשת (Network)</strong>: ניתוב חבילות (<code>Packets</code>) בין רשתות שונות לפי כתובת <code>IP</code> לוגית ובחירת <code>Next Hop</code> בנתב (<code>Router</code>).",
            "<strong>שכבה 2 — קישור נתונים (Data Link)</strong>: מסירה מקומית של <code>Frames</code> לפי כתובת <code>MAC</code> (דרך <code>Switch</code>). כוללת את תת־שכבת <code>MAC</code> (<code>Medium Access Control</code> — שליטה בגישה לתווך המשותף, מבחן 2025) ובדיקת שגיאות <code>CRC/FCS</code> (<strong>שכבה 2 רק מגלה שהמסגרת נפגמה וזורקת אותה — היא לא מתקנת!</strong> שליחה מחדש נעשית ב־TCP בשכבה 4).",
            "<strong>שכבה 1 — פיזית (Physical)</strong>: העברת <code>Bits</code> כאותות פיזיים בתווך (נחושת = אות חשמלי, סיב אופטי = פולסי אור, אלחוט = גלי רדיו). רכיבים: <code>Hub</code> ו־<code>Repeater</code>."
          ]
        },
        {
          step: "יחידה 5 מתוך 5",
          title: "איתור תקלות לפי מודל OSI (Bottom-Up — שקופיות 40–42)",
          items: [
            "<strong>שיטת העבודה באיתור תקלות</strong>: מתחילים מלמטה ומתקדמים למעלה (שכבה 1 פיזי ← 2 מקומי/MAC ← 3 רשת/IP ← 4 פורטים/תעבורה ← 7 שירות היישום).",
            "<strong>תרחיש 1 — אין בכלל נורית Link בכרטיס הרשת</strong>: מתחילים מ<strong>שכבה 1 (השכבה הפיזית)</strong> — בודקים כבל רשת, מחברים, כרטיס רשת ופורט במתג.",
            "<strong>תרחיש 2 — פקודת ping לשרת מצליחה, אך האתר לא נפתח בדפדפן</strong>: מכיוון ש־ping עובד, <strong>שכבות 1–3 פועלות ותקינות!</strong> לכן בודקים את <strong>שכבה 4 או שכבה 7</strong> (Port פתוח, TCP, DNS, HTTP ושירות השרת)."
          ]
        }
      ]
    },
    {
      num: "6",
      shortTitle: "סוגי תווך ותקשורת פיזית",
      title: "פרק 6 — סוגי תווך ותקשורת פיזית (Transmission Media)",
      slidesCount: 57,
      pdfPath: "/courses/%D7%A8%D7%A9%D7%AA%D7%95%D7%AA%20%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA/%D7%A9%D7%99%D7%A2%D7%95%D7%A8%20%D7%9E%D7%A1%D7%A4%D7%A8%206%20-%20%D7%A8%D7%A9%D7%AA%D7%95%D7%AA%20%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA%20.pdf",
      tagline: "השכבה הפיזית וכרטיס הרשת (NIC), אות אנלוגי מול דיגיטלי, רעש/הנחתה/החזרה/Crosstalk, כבלי נחושת (Twisted Pair, RJ-45, PoE, UTP/STP/FTP), סיב אופטי (Multi-Mode מול Single-Mode), תקשורת אלחוטית (WLAN, SSID, Infrastructure מול Ad Hoc) ונוסחאות גלים (T=1/f, λ=v/f).",
      goldenRule: "3 שאלות לבחירת תווך במבחן: (1) כמה רחוק צריך להגיע? (מרחק גדול/בין בניינים = סיב אופטי, קישור ארוך במיוחד = Single-Mode) | (2) מה תנאי הסביבה והחשמל? (משרד רגיל = UTP, מפעל עם מנועים/EMI = כבל מסוכך STP/FTP, מצלמה/AP בתקרה = Ethernet עם PoE, ניידות = אלחוט) | (3) הבחנות חובה: MHz = תדירות בעוד Mbps = קצב נתונים; RJ-45 = המחבר בעוד PoE = העברת חשמל ונתונים; SSID = שם רשת ה־WLAN!",
      hasMediaTable: true,
      cards: [
        {
          step: "יחידה 1 מתוך 5",
          title: "תווך תקשורת, כרטיס הרשת (NIC) ואות אנלוגי מול דיגיטלי (שקופיות 1–10)",
          items: [
            "<strong>ביט מול תווך פיזי</strong>: ביט (<code>0</code> ו־<code>1</code>) הוא מידע לוגי במחשב — הספרות עצמן אינן עוברות בכבל! <strong>כרטיס הרשת (<code>NIC</code>)</strong> מקבל ביטים, ממיר אותם בשיטת קידוד מוגדרת לאות פיזי המתאים לתווך, ובצד המקבל מפענח את האות חזרה לביטים (ובשכבה 2 עובד עם כתובת <code>MAC</code>).",
            "<strong>3 סוגי התווך המרכזיים (שכבה 1 — Physical Layer)</strong>: <strong>כבל נחושת (<code>Copper</code>)</strong> = אות חשמלי (זול, נפוץ ב־LAN, מעביר גם חשמל ב־PoE, רגיש להפרעות) | <strong>סיב אופטי (<code>Optical Fiber</code>)</strong> = אות אור בליבה (<code>Core</code>) ומעטפת (<code>Cladding</code>) (מרחק גדול, קצב גבוה, חסין להפרעות חשמליות ומספק בידוד חשמלי בין בניינים!) | <strong>תקשורת אלחוטית (<code>Wireless</code>)</strong> = גל אלקטרומגנטי באוויר (ניידות גבוהה, מושפע ממרחק, קירות והפרעות).",
            "<strong>אות אנלוגי מול אות דיגיטלי</strong>: אות <strong>אנלוגי</strong> משתנה ברציפות (כמו קול במיקרופון) וכל רעש מתווסף ישירות לערך הנמדד. אות <strong>דיגיטלי</strong> מיוצג ע״י מצבים בדידים מוגדרים (למשל 2 רמות מתח ל־<code>0/1</code>, או 4 רמות מתח לזוגות ביטים <code>00, 01, 10, 11</code>).",
            "<strong>שאלת חשיבה מהמצגת — האם אות דיגיטלי חסין מרעש?</strong> אות דיגיטלי <strong>אינו חסין לחלוטין מרעש</strong>, אך הוא <strong>עמיד הרבה יותר לרעש קטן</strong> מאות אנלוגי! הסיבה: המקלט לא משחזר ערך מדויק אלא רק מחליט לאיזה מצב מוגדר האות שייך (למשל אם <code>5V</code> מייצג <code>1</code> והתקבל <code>4.8V</code>, המקלט עדיין יזהה <code>1</code>; רק רעש חזק מאוד ישבש את הביט)."
          ]
        },
        {
          step: "יחידה 2 מתוך 5",
          title: "4 שיבושי האות בתווך: רעש, הנחתה, החזרה וערב דיבור (שקופיות 11–15)",
          items: [
            "<strong>רעש (Noise)</strong>: אנרגיה בלתי רצויה המתווספת לאות (ממנועים, שנאים, כבלי חשמל, רשתות סמוכות או מחברים פגומים). המטרה היא לשמור על יחס אות לרעש (<code>SNR</code>) גבוה מספיק.",
            "<strong>הנחתה (Attenuation)</strong>: היחלשות עוצמת האות ככל שהוא מתקדם למרחק בתווך (עקב התנגדות והפסדי אנרגיה). <strong>לכן אי אפשר להאריך כבל נחושת ללא הגבלה!</strong> לשחזור האות נעזרים ב־<code>Repeater</code> (משחזר בשכבה 1).",
            "<strong>החזרה וריבוי נתיבים (Reflection & Multipath)</strong>: בכבל — חלק מהאות חוזר עקב מחבר לקוי או פגיעה פיזית. באלחוט (<code>Multipath</code>) — גלים מוחזרים מקירות ומגיעים למקלט בכמה מסלולים ובזמנים שונים. לעומת זאת, ב<strong>סיב אופטי</strong> משתמשים ב<strong>החזרה פנימית מלאה מבוקרת</strong> להובלת האור!",
            "<strong>ערב דיבור (Crosstalk)</strong>: השפעה אלקטרומגנטית לא רצויה בין מוליכים או זוגות חוטים סמוכים בתוך אותו כבל. מצמצמים באמצעות <strong>שזירה (Twisting)</strong>, בידוד, סיכוך והרחקה מכבלי חשמל."
          ]
        },
        {
          step: "יחידה 3 מתוך 5",
          title: "כבלי נחושת: זוגות שזורים, RJ-45 מול PoE, קטגוריות וסיכוך (שקופיות 16–25)",
          items: [
            "<strong>כבל זוגות שזורים (Twisted Pair) ולמה שוזרים?</strong> כבל Ethernet נפוץ מכיל <strong>4 זוגות = 8 מוליכי נחושת</strong>. שזירת שני החוטים בכל זוג גורמת לכך שהפרעה חיצונית משפיעה על שניהם באופן דומה, והמקלט שמודד את <strong>ההפרש ביניהם</strong> מדחיק את ההפרעה ומפחית <code>Crosstalk</code>. <strong>פתיחת השזירה ליד המחבר</strong> הופכת את החוטים למקבילים ומחלישה את ההגנה!",
            "<strong>ההבדל בין <code>RJ-45</code> לבין <code>PoE</code> (שקופית 20)</strong>: <code>RJ-45</code> הוא <strong>המחבר הפיזי</strong> בקצה כבל הרשת (8 מגעים). לעומתו, <code>PoE</code> (<code>Power over Ethernet</code>) היא <strong>טכנולוגיה המעבירה חשמל ונתונים על אותו כבל Ethernet</strong> (דורשת מתג תומך <code>PoE Switch</code>) — אידיאלית לנקודות גישה (<code>AP</code>), מצלמות <code>IP</code> בתקרה וטלפוני <code>IP</code>.",
            "<strong>קטגוריית כבל והבחנת <code>MHz</code> מול <code>Mbps</code> (שקופית 21)</strong>: קטגוריה אינה מהירות אלא דרגת ביצועים חשמליים (<code>Cat 5e = 100 MHz</code>, <code>Cat 6 = 250 MHz</code>, <code>Cat 6A = 500 MHz</code>). <strong>חובה לזכור למבחן: <code>MHz</code> מודד תדירות (תדר), ואילו <code>Mbps</code> מודד קצב העברת נתונים!</strong>",
            "<strong>סיכוך כבלי נחושת (<code>UTP / FTP / STP / S-FTP</code>)</strong>: <code>UTP</code> (ללא סיכוך מתכתי) מתאים למשרד רגיל; <code>FTP</code> (רדיד סיכוך), <code>STP</code> (סיכוך מתכתי) ו־<code>S/FTP</code> (סיכוך לכל זוג + סיכוך כללי) מתאימים ל<strong>מפעל או סביבה תעשייתית רועשת</strong> ליד מנועים וכבלי חשמל חזקים."
          ]
        },
        {
          step: "יחידה 4 מתוך 5",
          title: "סיב אופטי: החזרה פנימית מלאה ו־Multi-Mode מול Single-Mode (שקופיות 26–35, 49–52)",
          items: [
            "<strong>מבנה הסיב האופטי</strong>: מוליך אור מזכוכית/פלסטיק הכולל <strong>ליבה (<code>Core</code>)</strong> שבה מתקדם האור ו<strong>מעטפת אופטית (<code>Cladding</code>)</strong> סביבה. בזכות ההבדל בתכונות האופטיות נוצרת <strong>החזרה פנימית מלאה (Total Internal Reflection)</strong> שמנחה את האור לאורך הסיב.",
            "<strong>סיב רב־אופני (<code>Multi-Mode Fiber</code>)</strong>: בעל <strong>ליבה רחבה יחסית</strong> שבה מתקדמים <strong>כמה אופני/מסלולי אור בו־זמנית</strong>. מסלולים שונים מגיעים בזמנים שונים ויוצרים <strong>נפיצה אופנית גבוהה (<code>Modal / Intermodal Dispersion</code>)</strong> — ולכן מתאים ל<strong>מרחקים קצרים ובינוניים</strong> (בתוך בניינים וקמפוסים). (<code>Multi-Mode</code> אינו 'יותר מידע'!).",
            "<strong>סיב חד־אופני (<code>Single-Mode Fiber</code> — שאלת מבחן מה״ט 2026!)</strong>: בעל <strong>ליבה צרה מאוד</strong> שבה מתקדם <strong>אופן/מסלול אופטי עיקרי אחד</strong>. הנפיצה האופנית נמוכה מאוד, ולכן הוא מתאים ל<strong>מרחקים ארוכים וגדולים</strong> (קישורי ספקיות, מטרו ובין ערים כגון ת״א–הונג קונג).",
            "<strong>חיבור בין שני בניינים — למה סיב אופטי עדיף גם במרחק לא עצום?</strong> (1) אינו מושפע כלל מהפרעות אלקטרומגנטיות (<code>EMI</code>); (2) מספק <strong>בידוד חשמלי מלא</strong> בין הבניינים (אינו מוליך חשמל); (3) קצב גבוה והנחתה נמוכה. חיסרון: רגיש לכיפוף חד, יקר יותר לאיחוי ואינו מעביר חשמל (<code>PoE</code>)."
          ]
        },
        {
          step: "יחידה 5 מתוך 5",
          title: "תקשורת אלחוטית, נוסחאות גלים (T=1/f, λ=v/f), SSID ו־Ad Hoc (שקופיות 36–57)",
          items: [
            "<strong>נוסחאות גלים למבחן</strong>: <strong>זמן מחזור (<code>T</code>)</strong> = הזמן למחזור אחד; <strong>תדירות (<code>f</code>)</strong> = מספר מחזורים בשנייה ב־<code>Hz</code>. הקשר הפוך: <code>T = 1 / f</code> ו־<code>f = 1 / T</code>. דוגמה 1: <code>f = 1000 Hz</code> ← <code>T = 0.001 s = 1 ms</code>. דוגמה 2 (מהמצגת): <code>f = 2 MHz</code> ← <strong><code>T = 0.5 μs</code> (חצי מיקרו־שנייה)</strong>.",
            "<strong>אורך גל (<code>λ = v / f</code>) ורוחב פס (<code>Bandwidth</code>)</strong>: ככל שהתדירות גבוהה יותר — <strong>אורך הגל קצר יותר</strong> (ב־<code>2.4 GHz</code> אורך הגל באוויר כ־<code>12.5 ס״מ</code>). למונח <strong>רוחב פס</strong> שתי משמעויות: (1) רוחב תחום תדרים ב־<code>MHz</code> ($f_{\\max}-f_{\\min}$); (2) קצב העברת נתונים ב־<code>Mbps / Gbps</code>.",
            "<strong>טכנולוגיות ומושגי אלחוט (מבחן 2025!)</strong>: <code>WiMAX</code> (אלחוט רחב־פס בגלי מיקרו לטווח אזורי), <code>Satellite</code> (לוויין לאזורים מרוחקים/ספינות/מטוסים), <code>Bluetooth</code> (טווח קצר וצריכת אנרגיה נמוכה). <code>WLAN</code> = הרשת המקומית האלחוטית | <code>IEEE 802.11</code> = תקן ה־WLAN | <code>Wi-Fi</code> = שם מסחרי | <strong><code>SSID</code> = השם/המזהה של רשת ה־<code>WLAN</code> (שאלת מבחן 2025 סעיף ט׳!)</strong>.",
            "<strong><code>Infrastructure</code> מול <code>Ad Hoc</code> (שאלת מבחן מה״ט 2026!)</strong>: במצב <code>Infrastructure</code> כל התחנות מתחברות דרך <strong>נקודת גישה מרכזית (<code>Access Point — AP</code>)</strong>. במצב <code>Ad Hoc</code> אין נקודת גישה והמחשבים מתקשרים ישירות; <strong>לפי מודל הבחינה של מה״ט (מבחן 2026), ברשת <code>Ad Hoc</code> יש לסמן: 'כל מחשב מתפקד כנתב וכך הוא שולח נתונים'</strong> (תחנות מעבירות מידע זו עבור זו כמו ב־<code>MANET</code>)."
          ]
        }
      ]
    },
    {
      num: "7",
      shortTitle: "שיטות גישה לתווך (Ethernet · CSMA/CD · Token Ring)",
      title: "פרק 7 — שיטות גישה לתווך: Ethernet · CSMA/CD · Token Ring",
      slidesCount: 41,
      pdfPath: "/courses/%D7%A8%D7%A9%D7%AA%D7%95%D7%AA%20%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA/%D7%A9%D7%99%D7%A2%D7%95%D7%A8%20%D7%9E%D7%A1%D7%A4%D7%A8%207%20-%20%D7%A8%D7%A9%D7%AA%D7%95%D7%AA%20%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA%20.pdf",
      tagline: "טכנולוגיית Ethernet (IEEE 802.3), מסגרת שכבה 2 (Frame) מול חבילת שכבה 3 (Packet), כתובת MAC (48 ביט / 6 בתים), מבנה מסגרת Ethernet וגדלים (64–1518 בתים), בדיקת שגיאות CRC בשדה FCS, תווך משותף והתנגשויות (Collisions) עקב זמן התפשטות (Propagation Delay), מנגנון CSMA/CD ו־Binary Exponential Backoff, אתרנט מודרני ב־Full-Duplex ללא CSMA/CD, גישה מבוקרת בטבעת אסימון (Token Ring), וספירת תחומי התנגשות מול תחומי שידור.",
      goldenRule: "3 שאלות שפותרות כל שאלה בפרק 7: (1) מי רשאי לשדר ומתי? (ב־Ethernet קלאסי משותף: גישה תחרותית עם CSMA/CD; ב־Token Ring: גישה מבוקרת רק למחזיק האסימון; ב־Ethernet מודרני עם Switch ב־Full-Duplex: שידור וקליטה במקביל ללא התנגשויות וללא CSMA/CD!) | (2) מה גודל ומבנה מסגרת Ethernet? (6B Dest MAC + 6B Src MAC + 2B Type/Length + 46..1500B Data/Pad + 4B FCS = מ־64 ועד 1518 בתים, ללא Preamble/SFD; ו־CRC בשדה FCS בודק כל מסגרת בנפרד ופוסל שגיאות ללא תיקון!) | (3) איך סופרים תחומים? (Hub = תחום התנגשות אחד משותף; Switch = מפריד תחומי התנגשות אך לא תחום שידור; Router = מפריד תחומי שידור!).",
      hasMacAccessTable: true,
      cards: [
        {
          step: "יחידה 1 מתוך 5",
          title: "מיקום במודל השכבות, Ethernet (IEEE 802.3), מסגרת מול חבילה וכתובת MAC (שקופיות 1–8)",
          items: [
            "<strong>שאלת המפתח של פרק 7</strong>: מתי מותר לממשק רשת לשדר מסגרת (<code>Frame</code>) בשכבה 2, וכיצד מספר מחשבים יכולים לשדר על ערוץ תקשורת בלי לשבש זה את שידורו של זה? בשכבה 3 (רשת) כתובת <code>IP</code> מובילה חבילות (<code>Packets</code>) בין רשתות; ב<strong>שכבה 2 (קישור נתונים)</strong> המחשב יוצר מסגרת ומפעיל כללי גישה לתווך המקומי; ובשכבה 1 (פיזית) הביטים עוברים כאותות.",
            "<strong>מהי <code>Ethernet</code> (תקן <code>IEEE 802.3</code>)?</strong> טכנולוגיה נפוצה לתקשורת ברשתות קוויות (בעיקר ב־<code>LAN</code>). המידע מועבר במסגרות הכוללות כתובות <code>MAC</code> של המקור והיעד, ומשפחת התקנים <code>IEEE 802.3</code> מגדירה את מבנה המסגרת, כללי הגישה לתווך ומאפייני התקשורת הפיזית.",
            "<strong>מסגרת (<code>Frame</code>, שכבה 2) מול חבילה (<code>Packet</code>, שכבה 3)</strong>: מסגרת היא יחידת המידע של שכבה 2 (מכילה כתובות <code>MAC</code>, נתונים ובדיקת שגיאות <code>FCS</code> להעברה בקישור המקומי). חבילה היא יחידת המידע של שכבה 3 (מכילה כתובות <code>IP</code> להעברה בין רשתות). <strong>כלל זהב: כשנתב (<code>Router</code>) מעביר חבילת IP הלאה, הוא מסיר את המסגרת הקודמת ומכניס את החבילה למסגרת חדשה המתאימה לחיבור הבא!</strong>",
            "<strong>כתובת <code>MAC</code> (<code>Media Access Control Address</code>)</strong>: מזהה ממשק רשת (כגון כרטיס הרשת <code>NIC</code>). אורכה <strong>48 ביט = 6 בתים (<code>6 Bytes</code>)</strong>, המוצגים כ־6 זוגות של ספרות הקסדצימליות (למשל <code>A4:5E:60:12:AB:9F</code>)."
          ]
        },
        {
          step: "יחידה 2 מתוך 5",
          title: "מבנה מסגרת Ethernet, גדלים (64–1518 בתים) ובדיקת שגיאות CRC / FCS (שקופיות 9–14, 23)",
          items: [
            "<strong>5 השדות במסגרת <code>Ethernet</code> וגודלם בבייטים (<code>1 Byte = 8 Bits</code>)</strong>: (1) <strong><code>Destination MAC</code> (<code>6 B</code>)</strong> — כתובת היעד | (2) <strong><code>Source MAC</code> (<code>6 B</code>)</strong> — כתובת הממשק השולח | (3) <strong><code>Type / Length</code> (<code>2 B</code>)</strong> — זיהוי סוג הנתונים/פרוטוקול או אורכם | (4) <strong><code>Data + Pad</code> (<code>46–1500 B</code>)</strong> — הנתונים בתוספת ריפוד (<code>Pad</code>) אם הם קצרים מ־46 בתים | (5) <strong><code>FCS</code> (<code>4 B</code>)</strong> — ערך בדיקת השגיאות.",
            "<strong>חישוב גודל המסגרת (<code>64</code> עד <code>1518</code> בתים — חובה למבחן!)</strong>: גודל מינימלי: <code>6 + 6 + 2 + 46 + 4 = 64 Bytes</code> (<strong>64 הבתים נקבעו ב־Ethernet הקלאסי כדי לאפשר גילוי התנגשות במהלך השידור!</strong>). גודל מקסימלי: <code>6 + 6 + 2 + 1500 + 4 = 1518 Bytes</code>. <strong>שימו לב: רצפי הסנכרון <code>Preamble</code> ו־<code>SFD</code> משודרים לפני המסגרת ואינם נכללים בגודלה!</strong>",
            "<strong>איך מזהים שגיאה במסגרת? <code>CRC</code> מול <code>FCS</code> (שקופיות 11–12)</strong>: <strong><code>CRC</code></strong> היא <strong>שיטת חישוב הבדיקה</strong> המתמטית על ביטי המסגרת, ואילו <strong><code>FCS</code></strong> הוא <strong>השדה במסגרת (<code>4 B</code>)</strong> שמכיל את תוצאתה. השולח מחשב <code>CRC</code> ושומר ב־<code>FCS</code> ← אם ביט משתנה בדרך (למשל <code>10110010</code> הפך ל־<code>10100010</code>), המקבל מחשב מחדש, מגלה שהערכים שונים ו<strong>פוסל את המסגרת</strong>.",
            "<strong>שאלת מבחן מה״ט 2026 (אביב תשפ״ו, סעיף ט׳ — שקופיות 13–14)</strong>: 'למה משמש מנגנון <code>CRC</code> בשכבה 2?' ← <strong>התשובה הנכונה: 3. לבדוק את תקינותה של כל מסגרת בנפרד</strong>. (<code>CRC</code> נועד לגילוי שגיאות בלבד — הוא אינו מתקן את המידע בעצמו ואינו מוודא סדר הגעה!)."
          ]
        },
        {
          step: "יחידה 3 מתוך 5",
          title: "תווך משותף, התנגשות (Collision), זמן התפשטות ומנגנון CSMA/CD (שקופיות 15–22)",
          items: [
            "<strong>תווך משותף והתנגשות (<code>Collision</code>)</strong>: בערוץ משותף כמו טופולוגיית <code>Bus</code> או <strong>רכזת (<code>Hub</code>)</strong> המשכפלת את האות לכל היציאות ב־<code>Half-Duplex</code>, כל המחשבים חולקים את אותו ערוץ. אם שתי תחנות משדרות יחד, האותות חופפים ומשבשים זה את זה (<strong>התנגשות</strong>).",
            "<strong>מדוע האזנה לתווך אינה מונעת כל התנגשות? (<code>Propagation Delay</code> — שקופית 19)</strong>: בגלל <strong>זמן התפשטות האות</strong> (הזמן הדרוש לאות לעבור בתווך ממקום למקום)! תחנה <code>A</code> כבר התחילה לשדר, אך האות שלה טרם הגיע לתחנה <code>B</code>. תחנה <code>B</code> מאזינה לערוץ, מזהה שקט, ומתחילה לשדר גם היא ← התנגשות!",
            "<strong>מנגנון <code>CSMA/CD</code> (<code>Carrier Sense Multiple Access / Collision Detection</code>)</strong>: (1) <strong><code>CS</code> (האזנה)</strong> — בודקים אם הערוץ פנוי לפני שידור | (2) <strong><code>MA</code> (גישה משותפת)</strong> — כמה מחשבים רשאים לגשת ללא תור קבוע | (3) <strong><code>CD</code> (זיהוי התנגשות)</strong> — בדיקת התנגשות בזמן השידור. <strong>כאשר מתרחשת התנגשות: שני המחשבים מפסיקים לשדר, שולחים אות התרעה (<code>Jam</code>), ממתינים זמן אקראי ומנסים שוב כשהערוץ פנוי</strong>.",
            "<strong>מדוע זמן ההמתנה אקראי וגדל? (<code>Binary Exponential Backoff</code> — שקופית 22)</strong>: אם שני המחשבים ימתינו אותו זמן קבוע, הם ישדרו שוב יחד ויתנגשו מחדש! לכן כל מחשב בוחר זמן המתנה אקראי באופן עצמאי, וטווח ההמתנה גדל עם כל התנגשות נוספת (התנגשות 1: <code>0..1</code> יחידות זמן; התנגשות 2: <code>0..3</code>; התנגשות 3: <code>0..7</code>)."
          ]
        },
        {
          step: "יחידה 4 מתוך 5",
          title: "Ethernet מודרני (Switch ו־Full-Duplex) מול טבעת אסימון (Token Ring) (שקופיות 24–35)",
          items: [
            "<strong>מה השתנה ב־<code>Ethernet</code> מודרני? (שאלת מבחן מה״ט 2026 סעיף י״ב — שקופיות 24–27)</strong>: במתג (<code>Switch</code>) מודרני לכל מחשב קישור נפרד הפועל ב־<strong><code>Full-Duplex</code> (שידור וקליטה בו־זמנית)</strong>. במצב <code>Full-Duplex</code> שני הקצוות משדרים במקביל בלי להתנגש, ולכן <strong>אין התנגשויות ואין צורך ב־<code>CSMA/CD</code>!</strong> (מילת המפתח במבחן 2026: <strong>המתג מפריד מקטעים ומאפשר <code>Full-Duplex</code></strong>).",
            "<strong>טבעת אסימון (<code>Token Ring</code>) — גישה מבוקרת (שקופיות 28–29)</strong>: התחנות אינן מתחרות על הערוץ! בטבעת לוגית מסתובב <strong>אסימון (<code>Token</code>)</strong> לפי סדר מוסכם, ו<strong>רק התחנה שמחזיקה באסימון רשאית לשדר</strong>. תהליך השידור: <code>A</code> תופסת את האסימון ומשדרת מסגרת ל־<code>C</code> ← <code>C</code> מעתיקה את הנתונים ומסמנת במסגרת שהמידע התקבל ← המסגרת חוזרת ל־<code>A</code> שבודקת את הסימונים, <strong>מסירה את המסגרת מהטבעת ומשחררת אסימון פנוי</strong>.",
            "<strong>מבנה מסגרת האסימון (<code>3 Bytes</code>) מול מסגרת הנתונים (שקופיות 31–32)</strong>: מסגרת ה<strong>אסימון</strong> קצרה (<code>3 B</code>) וכוללת רק <strong><code>SD</code> (פתיחה) | <code>AC</code> (בקרת גישה) | <code>ED</code> (סיום)</strong> — אינה מכילה מידע משתמש! לעומתה, <strong>מסגרת הנתונים</strong> ב־<code>IBM Token Ring</code> כוללת: <code>SD | AC | FC (סוג מסגרת) | DA (כתובת יעד) | SA (כתובת מקור) | DATA | FCS (בדיקת שגיאות) | ED | FS (מצב המסגרת)</code>.",
            "<strong>התאוששות מתקלות ב־<code>Token Ring</code> (שקופית 30)</strong>: בטבעת אסימון <strong>אין התנגשויות</strong>, אך <strong>תחנת הפיקוח (<code>Active Monitor</code>)</strong> מטפלת ב־3 תקלות: (א) <strong>האסימון אבד</strong> ← תחנת הפיקוח מזהה ויוצרת אסימון חדש; (ב) <strong>מסגרת ממשיכה להסתובב בטבעת</strong> ← תחנת הפיקוח מזהה ומסירה אותה; (ג) <strong>תחנה או קישור מתקלקלים</strong> ← איתור ובידוד/עקיפת התחנה התקולה."
          ]
        },
        {
          step: "יחידה 5 מתוך 5",
          title: "תחומי התנגשות (Collision Domains) מול תחומי שידור (Broadcast Domains) — מבחן 2024 (שקופיות 36–41)",
          items: [
            "<strong>תחום התנגשות (<code>Collision Domain</code>)</strong>: קבוצת ממשקים החולקת תווך שבו אותות עלולים להתנגש. <strong>כל המחשבים המחוברים לרכזת (<code>Hub</code>) נמצאים באותו תחום התנגשות אחד משותף!</strong> לעומת זאת, <strong>מתג (<code>Switch</code>) ונתב (<code>Router</code>) מפרידים תחומי התנגשות</strong> — כל חיבור למתג הוא תחום התנגשות נפרד.",
            "<strong>תחום שידור (<code>Broadcast Domain</code>)</strong>: קבוצת ממשקים שמקבלת מסגרת <code>Broadcast</code> מקומית (שידור לכולם ב־LAN). <strong>מתג רגיל (<code>Switch</code>) ורכזת (<code>Hub</code>) אינם מפצלים תחום שידור!</strong> רק <strong>נתב (<code>Router</code>) מפריד בין תחומי שידור</strong> (או הגדרת <code>VLANs</code>).",
            "<strong>דוגמה פתורה בסגנון מבחן מה״ט 2024 (שקופיות 37–38)</strong>: בתרשים שבו מתג (<code>Switch</code>) מחובר ל־<code>PC1</code>, ל־<code>PC2</code>, ולרכזת (<code>Hub</code>) שאליה מחוברים <code>PC3</code> ו־<code>PC4</code> (ללא נתב): יש <strong><code>3 תחומי התנגשות</code></strong> ((1) <code>PC1↔Switch</code>, (2) <code>PC2↔Switch</code>, (3) כל מקטע הרכזת <code>Hub + PC3 + PC4 + הקישור למתג</code> כתחום אחד) ו־<strong><code>תחום שידור אחד (1)</code></strong> (כי אין נתב שמפריד ביניהם!)."
          ]
        }
      ]
    },
    {
      num: "8",
      shortTitle: "ציוד תקשורת (Switch/VLAN/Trunk · Router · ACL)",
      title: "פרק 8 — ציוד תקשורת: NIC, Modem, Hub, Switch/VLAN/Trunk/DTP, Router ו־ACL",
      slidesCount: 71,
      pdfPath: "/courses/%D7%A8%D7%A9%D7%AA%D7%95%D7%AA%20%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA/%D7%A9%D7%99%D7%A2%D7%95%D7%A8%20%D7%9E%D7%A1%D7%A4%D7%A8%208%20-%20%D7%A6%D7%99%D7%95%D7%93%20%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA.pdf",
      tagline: "כרטיס רשת (NIC) והשלכת מסגרת פגומה ב־FCS, מודם מול נתב, רכזת (Hub), מתג (Switch) וטבלת MAC (למידה מהמקור, Flooding בתוך VLAN, ARP מול Flooding), רשתות לוגיות (VLAN), יציאות Access מול Trunk ותג IEEE 802.1Q (4 בתים), פרוטוקול DTP, פקודות Cisco IOS, נתב וטבלת ניתוב (Next Hop), ורשימות בקרת גישה (Standard/Extended ACL, Wildcard Mask ושאלות מה״ט 2025–2026).",
      goldenRule: "4 כללי זהב לפרק 8: (1) כרטיס רשת משליך מסגרת שנכשלה ב־FCS גם אם ה־MAC תואם! | (2) מתג לומד מכתובת המקור ומעביר לפי היעד; ביעד לא מוכר מפיץ (Flooding) רק באותו VLAN חוץ מיציאת הכניסה | (3) כל VLAN הוא תחום שידור נפרד; Access = VLAN אחד לתחנה, Trunk = כמה VLANs בכבל אחד בין מתגים עם תג 802.1Q בן 4 בתים (בין Source MAC ל־Type/Length), וב־DTP שני צדדים ב־dynamic auto לא יוצרים Trunk! | (4) ב־ACL: בדיקה לפי סדר (First Match Wins) + חסימה משתמעת בסוף (Implicit Deny) + חובה לשייך לממשק וכיוון (in/out); ב־Wildcard: 0 = חייב להתאים, 1/255 = מותר להשתנות!",
      hasDevicesTable: true,
      cards: [
        {
          step: "יחידה 1 מתוך 5",
          title: "כרטיס רשת (NIC), מודם (Modem) ורכזת (Hub — שכבה 1) (שקופיות 3–10)",
          items: [
            "<strong>3 מושגי בסיס (שקופית 4)</strong>: <strong>תחנת קצה (<code>Host</code>)</strong> = מחשב/שרת/טלפון | <strong>ממשק רשת (<code>Network Interface</code>)</strong> = כרטיס הרשת המחבר לרשת | <strong>יציאה פיזית (<code>Physical Port</code>)</strong> = שקע לכבל רשת (בניגוד לפורט לוגי של <code>TCP/UDP</code> המזהה שירות!).",
            "<strong>כרטיס רשת (<code>NIC — Network Interface Controller</code>, שקופיות 5–7)</strong>: בשידור — עוטף במסגרת <code>Ethernet</code> עם <code>MAC</code> ו־<code>FCS</code> וממיר סיביות לאותות. <strong>בקליטה (קריטי לשאלה 1 בדף העבודה!)</strong>: קולט אותות ← ממיר לסיביות ← בודק תקינות ב־<code>FCS</code> ← בודק כתובת <code>MAC</code> יעד. <strong>אם בדיקת ה־<code>FCS</code> נכשלה — כרטיס הרשת משליך את המסגרת מיד, גם אם כתובת ה־<code>MAC</code> מתאימה למחשב!</strong>",
            "<strong>מודם (<code>Modem</code>, שקופית 8) מול נתב (<code>Router</code>)</strong>: <strong>מודם</strong> מבצע <strong>התאמת אותות</strong> בין ציוד הרשת הביתי לבין תשתית ספק האינטרנט בשליחה ובקליטה. <strong>נתב</strong> בוחר מסלול להעברת חבילות לפי כתובות <code>IP</code>.",
            "<strong>רכזת (<code>Hub</code> — התקן שכבה 1, שקופיות 9–10)</strong>: אינה קוראת כתובות <code>MAC</code> ואינה בוחרת יעד — היא מקבלת אות פיזי ו<strong>משחזרת אותו לכל שאר היציאות</strong>. כל המחשבים ברכזת חולקים תחום התנגשות אחד, ורק כרטיס היעד מקבל את המסגרת למערכת ההפעלה."
          ]
        },
        {
          step: "יחידה 2 מתוך 5",
          title: "מתג (Switch), טבלת MAC, Flooding, Broadcast ו־ARP לעומת Flooding (שקופיות 11–23)",
          items: [
            "<strong>טבלת כתובות <code>MAC</code> של המתג (<code>MAC Address Table</code>) וכלל הלמידה (שקופיות 12, 15, 17)</strong>: הטבלה שומרת 3 עמודות: <code>VLAN</code>, <code>MAC Address</code> ו־<code>Port</code>. <strong>כלל ברזל: המתג לומד לפי כתובת המקור (<code>Source MAC</code>) ביציאת הכניסה — לפני החלטת ההעברה — ומעביר לפי כתובת היעד (<code>Destination MAC</code>)!</strong>",
            "<strong>יעד מוכר (<code>Known Unicast</code>) מול יעד לא מוכר (<code>Unknown Unicast Flooding</code>) (שקופיות 18–19)</strong>: אם היעד מופיע בטבלה — המתג מעביר <strong>רק ליציאת היעד</strong>. אם אינו בטבלה — המתג מבצע <strong><code>Flooding</code></strong> ומפיץ עותק <strong>לכל היציאות הפעילות באותו <code>VLAN</code> בלבד, חוץ מיציאת הכניסה!</strong> (יציאות ב־<code>VLAN</code> אחר אינן מקבלות עותק).",
            "<strong>מסגרת שידור (<code>Broadcast Frame</code> — שקופית 20)</strong>: כתובת היעד היא <strong><code>FF:FF:FF:FF:FF:FF</code></strong> (מיועדת לכל התחנות בתחום השידור), והמתג מעביר לכל היציאות באותו <code>VLAN</code> מלבד יציאת הכניסה. ההבדל מ־<code>Unknown Unicast</code>: שם כתובת היעד היא <code>MAC</code> של מחשב מסוים שטרם נלמד בטבלה.",
            "<strong><code>ARP</code> לעומת <code>Flooding</code> (שקופית 21 — שאלה קלאסית!)</strong>: <strong><code>ARP</code></strong> מסייע <strong>למחשב</strong> לגלות כתובת <code>MAC</code> לפי כתובת <code>IP</code> באותה רשת (באמצעות בקשת <code>Broadcast</code>). <strong><code>Flooding</code></strong> הוא פעולת ההפצה של <strong>המתג</strong> כאשר המסגרת כבר כוללת כתובת <code>MAC</code> אך המתג לא יודע באיזו יציאה היעד נמצא!"
          ]
        },
        {
          step: "יחידה 3 מתוך 5",
          title: "רשתות לוגיות (VLAN), Access מול Trunk, תג IEEE 802.1Q, DTP ופקודות Cisco (שקופיות 13–16, 24–43)",
          items: [
            "<strong>רשת לוגית (<code>VLAN</code>, שקופיות 13–16, 24)</strong>: מחלקת מתג פיזי אחד למספר רשתות לוגיות נפרדות (למשל <code>VLAN 10</code> סטודנטים, <code>VLAN 20</code> מרצים). <strong>כל <code>VLAN</code> הוא תחום שידור (<code>Broadcast Domain</code>) נפרד!</strong> בתוך אותו <code>VLAN</code> המתג מעביר לפי <code>MAC</code>; <strong>בין <code>VLAN</code>ים שונים חובה ניתוב בשכבה 3 (נתב או מתג שכבה 3)</strong>.",
            "<strong><code>Access Port</code> מול <code>Trunk Port</code> ותג <code>IEEE 802.1Q</code> (מבחן 2025, שקופיות 25–30, 40–41)</strong>: <strong><code>Access</code></strong> = רשת לוגית אחת (לחיבור מחשב קצה). <strong><code>Trunk</code></strong> = כמה רשתות לוגיות על כבל אחד (בין מתגים) תוך שמירה על הפרדה. במעבר ב־<code>Trunk</code> מתווסף <strong>תג <code>IEEE 802.1Q</code> באורך <code>4 בתים</code> בין כתובת ה־<code>MAC</code> של המקור לבין שדה סוג המידע (<code>Type/Length</code>)</strong> — התג מזהה את ה־<code>VLAN</code> בלבד <strong>ואינה משנה את כתובת ה־<code>MAC</code> של היעד!</strong>",
            "<strong>פרוטוקול <code>DTP</code> (תיאום אוטומטי ב־Cisco — שקופיות 31–32)</strong>: <strong><code>dynamic desirable</code> (יוזם)</strong> מבקש להקים <code>Trunk</code>; <strong><code>dynamic auto</code> (ממתין)</strong> מסכים אך אינו יוזם. לכן: <code>desirable + auto</code> ← <strong>נוצר <code>Trunk</code></strong>; <strong><code>auto + auto</code> ← לא נוצר <code>Trunk</code> (אף צד אינו יוזם!)</strong>. תמיד ניתן להגדיר ידנית עם <code>switchport mode trunk</code>.",
            "<strong>פקודות Cisco IOS ואימות (מבחן 2026 שאלה 27, שקופיות 35–39, 42–43)</strong>: יצירת רשת: <code>vlan 620 / name Teachers</code> | יציאת גישה למחשב: <code>switchport mode access</code> + <code>switchport access vlan 620</code> | קישור בין מתגים: <code>switchport mode trunk</code> + <code>switchport trunk allowed vlan 10,20</code> | <strong>בדיקה</strong>: <strong><code>show vlan brief</code></strong> (שיוך יציאות <code>Access</code>) ו־<strong><code>show interfaces trunk</code></strong> (קישורי <code>Trunk</code> והרשתות המותרות)."
          ]
        },
        {
          step: "יחידה 4 מתוך 5",
          title: "נתב (Router), טבלת ניתוב (Routing Table), Next Hop והחלפת מסגרת (שקופיות 44–47, 70)",
          items: [
            "<strong>נתב (<code>Router</code> — התקן שכבה 3)</strong>: מעביר חבילות (<code>Packets</code>) בין רשתות שונות לפי <strong>רשת היעד</strong> של כתובת ה־<code>IP</code> (בסימון <code>/24</code> שלושת המספרים הראשונים מזהים את הרשת).",
            "<strong>שימוש בטבלת הניתוב (<code>Route Lookup</code>, שקופית 46)</strong>: חבילה ל־<code>192.168.20.35</code> ← הנתב מזהה רשת יעד <code>192.168.20.0/24</code> ← מוצא בטבלה יציאה <code>G0/1</code> ושולח לשם.",
            "<strong>נתב הבא (<code>Next Hop</code>, שקופית 47)</strong>: כאשר רשת היעד (למשל <code>192.168.30.0/24</code>) אינה מחוברת ישירות, טבלת הניתוב מפנה ליציאת שליחה (<code>G0/2</code>) ולכתובת הנתב הבא (<code>10.0.0.2</code>).",
            "<strong>מה משתנה ומה נשאר קבוע במעבר דרך נתב (שקופית 70)</strong>: הנתב מסיר את מסגרת שכבה 2 הקודמת ו<strong>יוצר מסגרת חדשה עם כתובות <code>MAC</code> חדשות לקישור הבא</strong>, בעוד <strong>כתובות ה־<code>IP</code> של המקור והיעד נשארות בדרך כלל זהות</strong>."
          ]
        },
        {
          step: "יחידה 5 מתוך 5",
          title: "רשימות בקרת גישה (ACL): Standard/Extended, Wildcard Mask ושאלות מבחן 2025 (שקופיות 48–70)",
          items: [
            "<strong>מהי <code>ACL</code> ו־3 כללי הברזל (שקופיות 48–56)</strong>: טבלת הניתוב קובעת <em>לאן</em> להעביר; <strong><code>ACL</code> קובעת <em>האם מותר</em> להעביר (<code>Permit</code> / <code>Deny</code>)</strong>. (1) <strong><code>First Match Wins</code></strong>: הנתב בודק מלמעלה למטה ועוצר בהתאמה הראשונה! (2) <strong><code>Implicit Deny</code></strong>: אם אף כלל לא התאים — החבילה נחסמת כברירת מחדל! (3) <strong>חובה לשייך לממשק ולכיוון</strong> (<code>ip access-group STUDENT_FILTER in</code> או <code>out</code>).",
            "<strong><code>Standard ACL</code> מול <code>Extended ACL</code> (שקופית 53)</strong>: <strong>רשימה רגילה (Standard)</strong> בודקת <strong>כתובת מקור בלבד</strong>. <strong>רשימה מורחבת (Extended, מספרים 100–199 או שם)</strong> בודקת <strong>מקור, יעד, פרוטוקול (<code>ip/tcp/udp</code>) ומספר פורט לוגי (<code>eq 80/1433/69</code>)</strong> — לכן היא נדרשת כדי לחסום סטודנטים למרצים ולאפשר להם לשרתים!",
            "<strong>מסכת התאמה (<code>Wildcard Mask</code>, שקופיות 57–59)</strong>: <strong><code>0</code> = חייב להתאים</strong>; <strong><code>1</code> (או <code>255</code>) = מותר להיות שונה</strong>. לכן <code>192.168.10.0 0.0.0.255</code> מתאים לכל כתובת ברשת <code>192.168.10.0/24</code> (למשל <code>192.168.10.245</code>), ו־<code>0.0.0.0</code> (או <code>host</code>) מתאים לכתובת יחידה בלבד!",
            "<strong>3 שאלות מבחן מה״ט 2025 מתוך המצגת (שקופיות 60–69)</strong>: (1) <strong>SQL</strong>: <code>permit tcp 172.16.4.0 0.0.0.255 host 172.16.3.5 eq 1433</code> + <code>deny ip any any</code> (מאפשר SQL ב־TCP 1433 רק מרשת <code>172.16.4.0/24</code>) | (2) <strong>HTTP</strong>: <code>access-list 110 deny tcp 172.16.1.0 0.0.0.255 172.16.3.3 0.0.0.0 eq 80</code> + <code>permit ip any any</code> + <code>ip access-group 110 in</code> | (3) <strong>TFTP (<code>UDP/69</code> — בשונה מ־<code>FTP</code> שהוא <code>TCP</code>!)</strong>: <code>access-list 100 deny udp host 192.168.10.1 host 172.16.8.1 eq 69</code>."
          ]
        }
      ]
    }
  ],

  // שאלות תרגול ומבחני מה"ט מחולקות לפי פרקים (לטאב "3. תרגול ושאלות מה״ט" בכל פרק)
  chapterQuestions: {
    "2": [
      {
        id: "c2_1",
        badge: "פרק 2 • סיווג רשתות",
        q: "איזה סיווג מתאים לחיבור בין טלפון נייד לאוזניות באמצעות Bluetooth?",
        options: ["א. רשת רחבה WAN", "ב. רשת אישית PAN", "ג. רשת מקומית LAN", "ד. רשת פנים־ארגונית Intranet"],
        correct: 1,
        explain: "PAN (Personal Area Network) היא רשת אישית לטווח קצר מאוד סביב אדם אחד, כגון חיבור Bluetooth."
      },
      {
        id: "c2_2",
        badge: "פרק 2 • כתובת MAC מול IP",
        q: "מחשב ברשת מקומית (LAN) שולח בקשה לשרת אינטרנט מרוחק (8.8.8.8). מה תהיה כתובת ה־Destination MAC במסגרת ה־Ethernet היוצאת מהמחשב?",
        options: [
          "א. כתובת ה־MAC של שרת 8.8.8.8",
          "ב. כתובת ה־MAC של הנתב המקומי (Default Gateway)",
          "ג. כתובת ה־IP של המחשב השולח",
          "ד. אין צורך בכתובת MAC ביציאה לאינטרנט"
        ],
        correct: 1,
        explain: "Destination IP נשאר היעד הסופי (8.8.8.8), אך Destination MAC משמש למסירה המקומית בתוך ה־LAN ולכן יכיל את כתובת ה־MAC של הנתב (Default Gateway)."
      },
      {
        id: "c2_3",
        badge: "פרק 2 • הרשאות גישה",
        q: "איזו מערכת מתארת Extranet?",
        options: [
          "א. פורטל מוגבל לספקים חיצוניים מורשים",
          "ב. רשת Bluetooth אישית",
          "ג. יישום פנימי לעובדי החברה בלבד",
          "ד. מכונה וירטואלית במחשב אישי"
        ],
        correct: 0,
        explain: "Extranet היא הרחבה מבוקרת ומאובטחת של שירותי הארגון לגורמים חיצוניים מורשים (כגון ספקים או שותפים עסקיים)."
      },
      {
        id: "c2_4",
        badge: "פרק 2 • מחשוב ענן",
        q: "ארגון שוכר מכונה וירטואלית בענן ומנהל בעצמו את מערכת ההפעלה שעליה. איזה מודל שירות מתאים?",
        options: ["א. SaaS", "ב. PaaS", "ג. Intranet", "ד. IaaS"],
        correct: 3,
        explain: "במודל IaaS (Infrastructure as a Service) הספק מספק מכונה וירטואלית ותשתית, והלקוח מתקין ומנהל בעצמו את מערכת ההפעלה והיישומים."
      }
    ],
    "3": [
      {
        id: "c3_1",
        badge: "פרק 3 • פיזית מול לוגית",
        q: "מה ההבדל בין טופולוגיה פיזית לטופולוגיה לוגית?",
        options: [
          "א. פיזית מתארת את מבנה החיבורים והכבלים בפועל; לוגית מתארת את דרך מעבר המידע ברשת.",
          "ב. פיזית מתארת הרשאות משתמשים; לוגית מתארת את מחיר הציוד.",
          "ג. אין הבדל — שני המושגים זהים תמיד.",
          "ד. לוגית קיימת רק בענן ציבורי."
        ],
        correct: 0,
        explain: "טופולוגיה פיזית היא פריסת הכבלים והרכיבים בשטח, ואילו טופולוגיה לוגית היא המסלול והאופן שבו המידע זורם בפועל (למשל Star-Wired Ring)."
      },
      {
        id: "c3_2",
        badge: "פרק 3 • טופולוגיית כוכב",
        q: "ברשת כוכב (Star) התנתק הכבל המחבר תחנה אחת אל המתג המרכזי. מה צפוי לקרות?",
        options: [
          "א. כל הרשת תפסיק לפעול.",
          "ב. רק התחנה שהתנתקה תיפגע, ושאר התחנות ימשיכו לפעול כרגיל.",
          "ג. הרשת תהפוך אוטומטית לטבעת.",
          "ד. המתג המרכזי יישרף."
        ],
        correct: 1,
        explain: "בטופולוגיית כוכב לכל תחנה כבל נפרד למתג המרכזי, ולכן קריעת כבל של תחנה אחת מבודדת רק אותה. (לעומת זאת, נפילת המתג המרכזי תשבית את כל הכוכב)."
      },
      {
        id: "c3_3",
        badge: "פרק 3 • טופולוגיית סריג (Mesh)",
        q: "כמה קישורים ישירים נדרשים כדי לחבר 5 נתבים בטופולוגיית סריג מלא (Full Mesh)?",
        options: [
          "א. 5 קישורים",
          "ב. 8 קישורים",
          "ג. 10 קישורים — לפי הנוסחה n(n-1)/2",
          "ד. 20 קישורים"
        ],
        correct: 2,
        explain: "לפי נוסחת Full Mesh: n(n-1)/2 = 5 × 4 / 2 = 10 קישורים."
      }
    ],
    "4": [
      {
        id: "c4_1",
        badge: "פרק 4 • שרת־לקוח מול P2P",
        q: "מה מאפיין רשת שוויונית (Peer-to-Peer / P2P)?",
        options: [
          "א. כל מחשב (עמית) יכול גם לבקש שירות וגם לשתף משאב עם אחרים.",
          "ב. יש תמיד שרת מרכזי יחיד שמנהל הרשאות.",
          "ג. אין אפשרות לשתף קבצים.",
          "ד. היא מחייבת רכישת שרת ייעודי יקר."
        ],
        correct: 0,
        explain: "ברשת P2P לכל העמיתים מעמד לוגי דומה וכל מחשב יכול לפעול גם כלקוח וגם כשרת."
      },
      {
        id: "c4_2",
        badge: "פרק 4 • זיהוי קוד Socket במבחן 2024/2026",
        q: "בקטע קוד בשפת C מופיעה הפקודה bind(sockfd, ...) ולאחריה recvfrom(...). איזה צד בתקשורת הקוד מממש?",
        options: [
          "א. צד לקוח (Client), כי הוא יוזם חיבור.",
          "ב. צד שרת (Server), כי bind משייכת את ה־Socket לכתובת ו־Port מקומיים כדי להמתין לבקשות.",
          "ג. נתב בשכבה 3.",
          "ד. כרטיס רשת בשכבה 1."
        ],
        correct: 1,
        explain: "הפקודה bind() משייכת שקע לפורט מקומי כדי להאזין לבקשות נכנסות ולכן מזהה תוכנת שרת (Server). לעומתה, connect() מזהה תוכנת לקוח (Client)."
      }
    ],
    "5": [
      {
        id: "osi_1",
        badge: "מבחן מה״ט 2024 • שאלה 6 סעיף ב׳ (שקופית 43)",
        q: "DHCP הוא פרוטוקול תקשורת להקצאה דינמית של כתובות IP. באיזו שכבה במודל OSI הוא פועל?",
        options: [
          "1. שכבה 7 — שכבת היישום (Application)",
          "2. שכבה 3 — שכבת הרשת (Network)",
          "3. שכבה 2 — שכבת קישור הנתונים (Data Link)",
          "4. שכבה 1 — השכבה הפיזית (Physical)"
        ],
        correct: 0,
        explain: "DHCP שייך לשכבה 7 (שכבת היישום) משום שהוא מספק שירות יישומי של הקצאת הגדרות רשת (IP, Subnet Mask, Default Gateway, DNS) בשיחה בין DHCP Client ל־DHCP Server. הוא רק משתמש ב־UDP של שכבה 4 כדי להעביר את ההודעות."
      },
      {
        id: "osi_2",
        badge: "מבחן מה״ט 2025 (שקופית 45)",
        q: "מה תפקידה העיקרי של תת־שכבת MAC בשכבת קישור הנתונים (Data Link)?",
        options: [
          "1. ניהול ניתוב הנתונים ברשת.",
          "2. קידוד אותות בינריים לאותות חשמליים.",
          "3. ניהול חיבורי TCP/IP בין תחנות קצה.",
          "4. שליטה בגישה לאמצעי התקשורת המשותפים (Medium Access Control)."
        ],
        correct: 3,
        explain: "ראשי התיבות של MAC הם Medium Access Control — תפקידה העיקרי של תת־שכבה זו בשכבה 2 הוא שליטה בגישה לתווך התקשורת המשותף."
      },
      {
        id: "osi_3",
        badge: "מבחן מה״ט 2026 • כיווניות תקשורת (שקופית 47)",
        q: "איזה מהמשפטים הבאים לגבי מצבי כיוון התקשורת (Simplex / Half-Duplex / Full-Duplex) הוא שגוי לפי מבחן 2026?",
        options: [
          "1. מכשיר קשר (Walkie-Talkie) פועל ב־Half-Duplex (דו־כיווני לסירוגין).",
          "2. שידור רדיו רגיל פועל ב־Half-Duplex.",
          "3. Ethernet מודרני פועל בדרך כלל ב־Full-Duplex (דו־כיווני בו־זמנית).",
          "4. מקלדת מתקשרת עם המחשב ב־Simplex (חד־כיווני לפי מודל הבחינה)."
        ],
        correct: 1,
        explain: "שידור רדיו (או טלוויזיה) הוא חד־כיווני בלבד (Simplex) — המשדר רק שולח והמקלט רק קולט, ולכן הטענה שהוא Half-Duplex אינה נכונה."
      },
      {
        id: "osi_4",
        badge: "מבחן מה״ט 2026 • גילוי שגיאות (שקופית 49)",
        q: "איזו שכבה במודל OSI משתמשת ב־CRC לגילוי שגיאות ב־Frame, ומה היא עושה כאשר מתגלה שגיאה?",
        options: [
          "1. שכבת התובלה (4) — מתקנת את השגיאה במקום.",
          "2. שכבת הרשת (3) — מחליפה כתובת IP.",
          "3. שכבת קישור הנתונים (2) — מזהה שהמסגרת פגומה וזורקת אותה (אינה מתקנת בעצמה).",
          "4. השכבה הפיזית (1) — מגבירה את האות החשמלי."
        ],
        correct: 2,
        explain: "שכבה 2 (קישור הנתונים) מחשבת ומשווה את שדה ה־FCS/CRC בסוף ה־Frame. אם ה־CRC שונה, שכבה 2 רק מזהה שהמסגרת נפגמה וזורקת אותה (ללא תיקון). אם נדרש שידור חוזר, TCP בשכבה 4 מטפל בכך."
      },
      {
        id: "osi_5",
        badge: "מבחן מה״ט 2026 • אמינות בתעבורה (שקופית 49)",
        q: "איזה פרוטוקול מספק אמינות באמצעות אישורי קבלה (ACK) ושידור חוזר?",
        options: ["1. IP", "2. UDP", "3. TCP", "4. ICMP"],
        correct: 2,
        explain: "פרוטוקול TCP בשכבה 4 (תובלה / תעבורה) הוא פרוטוקול אמין ומבוסס חיבור המשתמש במספרי רצף, אישורי קבלה (ACK) ושידור חוזר של סגמנטים שאבדו."
      },
      {
        id: "osi_6",
        badge: "שאלת חשיבה מהמצגת • קידוד מול הצפנה (שקופיות 9–11, 24–28)",
        q: "איזה צמד קביעות לגבי Socket ולגבי UTF-8 מול TLS הוא המדויק ביותר?",
        options: [
          "1. Socket הוא פרוטוקול רשת, ו־UTF-8 הוא אלגוריתם הצפנה סודי.",
          "2. Socket הוא ממשק (Interface) בין התוכנית למערכת ההפעלה, ו־UTF-8 הוא קידוד (Encoding) לייצוג תווים ללא סודיות בעוד TLS הוא הצפנה (Encryption).",
          "3. גם UTF-8 וגם TLS הם פרוטוקולי ניתוב בשכבה 3.",
          "4. Socket פועל בשכבה 1 וממיר ביטים לאור."
        ],
        correct: 1,
        explain: "Socket הוא ממשק תוכנתי (Interface) המאפשר ליישום לבקש שירותי תקשורת ממערכת ההפעלה. בשכבה 6, UTF-8 הוא קידוד (Encoding) פתוח ומוסכם להמרת תווים לבייטים (ללא סודיות), ואילו TLS מספק הצפנה (Encryption) להגנה על סודיות המידע."
      },
      {
        id: "osi_7",
        badge: "איתור תקלות לפי מודל OSI (שקופית 41)",
        q: "הכבל מחובר, פקודת ping לשרת מצליחה, אך הדפדפן אינו מציג את האתר. מה המסקנה הנכונה לאיתור התקלה?",
        options: [
          "1. שכבה 1 (פיזית) מושבתת ויש להחליף כבל רשת.",
          "2. שכבות 1–3 פועלות ותקינות — יש לבדוק את שכבה 4 או שכבה 7 (Port, TCP, DNS, HTTP ושירות השרת).",
          "3. כרטיס הרשת אינו יודע לחשב CRC בשכבה 2.",
          "4. הנתב אינו מחובר לחשמל."
        ],
        correct: 1,
        explain: "מאחר שפקודת ping פועלת בשכבה 3 (ICMP/IP) ומצליחה, משמעות הדבר ששכבות 1, 2 ו־3 תקינות לחלוטין! לכן מקור התקלה נמצא בשכבה 4 (Port חסום / TCP) או בשכבה 7 (DNS / שירות HTTP בשרת)."
      },
      {
        id: "osi_8",
        badge: "קילוף ברכיבי רשת בדרך (שקופית 16)",
        q: "כיצד פועלים מתג (Switch) ונתב (Router) כאשר מידע עובר דרכם ברשת?",
        options: [
          "1. שניהם מקלפים את המידע עד שכבה 7 (HTTP).",
          "2. Switch קורא בעיקר את שכבה 2 (כתובת MAC); Router מסיר את מסגרת שכבה 2, בודק כתובת IP בשכבה 3, ועוטף מחדש במסגרת שכבה 2 חדשה לקישור הבא.",
          "3. Switch בודק כתובות IP בשכבה 3, ו־Router בודק רק אותות חשמליים בשכבה 1.",
          "4. אף רכיב בדרך אינו פותח מעטפות של שכבות."
        ],
        correct: 1,
        explain: "כל רכיב בדרך פותח רק את המעטפה הרלוונטית לתפקידו: Switch פועל בשכבה 2 וקורא כתובות MAC; Router פועל בשכבה 3 — הוא מסיר את מסגרת שכבה 2 הנוכחית, קורא את ה־IP לבחירת Next Hop, ועוטף את ה־Packet ב־Frame חדש לקישור הבא."
      },
      {
        id: "osi_9",
        badge: "כתובות IP מול MAC ביציאה לאינטרנט (שקופית 35)",
        q: "מחשב ברשת מקומית שולח בקשה לשרת אינטרנט מרוחק שכתובתו 8.8.8.8. מה יהיו כתובות היעד במסגרת הראשונה היוצאת מהמחשב?",
        options: [
          "1. Destination IP = 8.8.8.8 | Destination MAC = כתובת ה־MAC של הנתב המקומי (Default Gateway).",
          "2. Destination IP = כתובת הנתב המקומי | Destination MAC = 8.8.8.8.",
          "3. שתי הכתובות יהיו של השרת המרוחק.",
          "4. במסגרת הראשונה אין כתובת MAC כלל."
        ],
        correct: 0,
        explain: "כתובת ה־IP מכוונת ליעד הסופי בעולם (8.8.8.8) ונשארת קבועה לאורך המסלול, ואילו כתובת ה־MAC מכוונת ליעד המקומי הבא בקישור הנוכחי — שהוא הנתב המקומי (Router / Default Gateway)."
      },
      {
        id: "osi_10",
        badge: "תרגול מסכם מהמצגת • התאמת פעולה לשכבה (שקופיות 51–52)",
        q: "איזו התאמה בין פעולה לשכבה במודל ה־OSI היא הנכונה ביותר?",
        options: [
          "1. בחירת מסלול בין רשתות = שכבה 3 | הצפנת מידע = שכבה 6 | זיהוי תוכנה באמצעות Port = שכבה 4 | המרת ביטים לפולסי אור = שכבה 1.",
          "2. בחירת מסלול בין רשתות = שכבה 2 | הצפנת מידע = שכבה 1 | זיהוי תוכנה ב־Port = שכבה 7.",
          "3. בקשת דף אינטרנט = שכבה 2 | כתובת MAC ו־Frame = שכבה 7.",
          "4. כל הפעולות מתבצעות בשכבה 4 בלבד."
        ],
        correct: 0,
        explain: "לפי שקופית 52 במצגת: (1) בחירת מסלול בין רשתות = שכבה 3 (Network); (2) הצפנת מידע = שכבה 6 (Presentation); (3) זיהוי תוכנה באמצעות Port = שכבה 4 (Transport); (4) המרת ביטים לפולסי אור = שכבה 1 (Physical); (5) בקשת דף אינטרנט = שכבה 7 (Application); (6) כתובת MAC ו־Frame = שכבה 2 (Data Link)."
      }
    ],
    "6": [
      {
        id: "c6_1",
        badge: "מבחן מה״ט 2025 • סעיף ט׳ (שקופית 35)",
        q: "למה מתייחסת התכונה הבאה: SSID?",
        options: [
          "1. לרשת מקומית אלחוטית (WLAN).",
          "2. לרשת מקומית וירטואלית (VLAN).",
          "3. למסכת תת־רשת (Subnet Mask).",
          "4. לפרוטוקול אימות של רשת אלחוטית."
        ],
        correct: 0,
        explain: "SSID (Service Set Identifier) הוא המזהה או השם של רשת מקומית אלחוטית — WLAN (Wireless Local Area Network) המופיע ברשימת הרשתות האלחוטיות. VLAN הוא חלוקה לוגית, ו־Subnet Mask מגדירה גבולות רשת IP."
      },
      {
        id: "c6_2",
        badge: "מבחן מה״ט 2026 • שאלה 27 סעיף ד׳ (שקופיות 36 ו־51)",
        q: "באוניברסיטה הגדירו את הסיב האופטי שבין ירושלים לתל אביב כ־multimode, ואת הסיב האופטי שבין תל אביב להונג קונג כ־singlemode בטכנולוגיית מטרו. מה ההבדל בין שני סוגי הסיבים?",
        options: [
          "1. ב־singlemode משתמשים להעברת כמות מידע קטנה, וב־multimode להעברת כמות מידע גדולה.",
          "2. ב־singlemode משתמשים להעברת מידע למרחקים גדולים, וב־multimode משתמשים להעברת מידע למרחקים קטנים.",
          "3. singlemode הוא סיב בטכנולוגיה ישנה, ו־multimode הוא סיב בטכנולוגיה חדשה.",
          "4. כל התשובות נכונות."
        ],
        correct: 1,
        explain: "בסיב Multi-Mode הליבה רחבה יותר וקיימים כמה מסלולי אור בו־זמנית שיוצרים נפיצה אופנית (Modal Dispersion), ולכן הוא מתאים למרחקים קצרים ובינוניים. בסיב Single-Mode הליבה צרה מאוד, מתקדם אופן עיקרי אחד בלבד וכמעט אין נפיצה אופנית — ולכן הוא מיועד למרחקים גדולים!"
      },
      {
        id: "c6_3",
        badge: "מבחן מה״ט 2026 • רשת אלחוטית (שקופית 37)",
        q: "בחרו במשפט הנכון ביותר לגבי רשת Ad Hoc (לפי מודל הבחינה של מה״ט):",
        options: [
          "1. המחשבים מחוברים זה לזה באמצעות כבלי Ethernet.",
          "2. מספר המחשבים מוגבל לפי מספר כרטיסי הרשת.",
          "3. כל מחשב מתפקד כנתב וכך הוא שולח נתונים.",
          "4. המחשבים עובדים רק בשכבות 1 ו־2."
        ],
        correct: 2,
        explain: "לפי מודל הבחינה של מה״ט (מבחן 2026), התשובה שיש לבחור היא 3 ('כל מחשב מתפקד כנתב וכך הוא שולח נתונים' — תחנות ברשת Ad Hoc / MANET מעבירות מידע זו עבור זו ללא נקודת גישה מרכזית AP, בניגוד למצב Infrastructure שבו התקשורת עוברת דרך Access Point)."
      },
      {
        id: "c6_4",
        badge: "חישוב גלים מהמצגת • זמן מחזור ותדירות (שקופית 26)",
        q: "מהו זמן המחזור (T) של גל המתפשט בתדירות f = 2 MHz?",
        options: [
          "1. 0.5 μs (חצי מיקרו־שנייה)",
          "2. 2 ms (שתי אלפיות שנייה)",
          "3. 0.001 s (אלפית שנייה)",
          "4. 500 s"
        ],
        correct: 0,
        explain: "לפי הנוסחה T = 1 / f: מאחר ש־2 MHz הם 2,000,000 Hz (2 × 10^6 Hz), נקבל T = 1 / (2 × 10^6) = 0.5 × 10^-6 שניות = 0.5 μs (חצי מיקרו־שנייה). (לשם השוואה: עבור 1000 Hz זמן המחזור הוא 1 ms)."
      },
      {
        id: "c6_5",
        badge: "שאלת חשיבה מהמצגת • חיבור בין שני בניינים (שקופיות 4–5, 23, 35)",
        q: "איזה תווך תקשורת עדיף בדרך כלל לחיבור בין שני בניינים (גם אם המרחק ביניהם אינו עצום), ומדוע?",
        options: [
          "1. כבל נחושת UTP רגיל, משום שהוא מוליך חשמל בין הבניינים.",
          "2. סיב אופטי — בזכות טווח המרחק, קצב הנתונים הגבוה, החסינות להפרעות אלקטרומגנטיות (EMI) והבידוד החשמלי המלא בין שני הבניינים.",
          "3. חיבור Bluetooth, משום שהוא אינו דורש כבלים.",
          "4. כבל קואקסיאלי ישן ללא סיכוך."
        ],
        correct: 1,
        explain: "לחיבור בין שני בניינים סיב אופטי הוא הבחירה המועדפת משום שהוא מעביר אור ולא זרם חשמלי: הוא מספק בידוד חשמלי מלא ובטוח בין הבניינים, אינו מושפע כלל מהפרעות אלקטרומגנטיות (EMI), ותומך במרחקים גדולים ובקצבים גבוהים."
      },
      {
        id: "c6_6",
        badge: "הבחנה קריטית במבחן • MHz מול Mbps וקטגוריות כבל (שקופיות 15, 28, 38)",
        q: "מה ההבדל המדויק בין היחידה MHz לבין היחידה Mbps, ומה מציינת קטגוריית כבל (Cat 5e / Cat 6 / Cat 6A)?",
        options: [
          "1. MHz ו־Mbps הן שתי יחידות זהות למדידת אורך כבל במטרים.",
          "2. MHz מודד תדירות (ורוחב תחום תדרים של הערוץ), ואילו Mbps מודד קצב העברת נתונים (ביטים בשנייה); קטגוריית הכבל מגדירה את דרגת הביצועים החשמליים ותחום התדרים שלו.",
          "3. MHz מודד כמות מחשבים ברשת, ו־Mbps מודד מתח חשמלי ב־PoE.",
          "4. קטגוריית הכבל מציינת את מספר הגידים בתוך הכבל (Cat 6 = 6 גידים)."
        ],
        correct: 1,
        explain: "MHz (מגה־הרץ) מודד תדירות או רוחב פס תדרי (למשל Cat 5e = 100 MHz, Cat 6 = 250 MHz, Cat 6A = 500 MHz), בעוד Mbps / Gbps מודד קצב העברת נתונים (כמה ביטים עוברים בשנייה). בכל כבלי ה־Ethernet הסטנדרטיים מקטגוריות אלו יש 4 זוגות = 8 גידים."
      },
      {
        id: "c6_7",
        badge: "כבלי נחושת • שזירה ו־Crosstalk (שקופיות 11–13, 38)",
        q: "מהו הגורם המרכזי לערב דיבור (Crosstalk) בכבל נחושת, ומדוע שוזרים את שני החוטים בכל זוג (Twisted Pair)?",
        options: [
          "1. Crosstalk נגרם מקרני אור בסיב; השזירה נועדה לקצר את אורך הכבל.",
          "2. Crosstalk נגרם מהשפעה אלקטרומגנטית בין מוליכים סמוכים; השזירה גורמת להפרעה להשפיע באופן דומה על שני המוליכים כך שהמקלט (שמודד את ההפרש ביניהם) מדחיק את ההפרעה.",
          "3. השזירה נועדה רק כדי שהכבל יהיה חזק יותר פיזית ואפשר לפתוח אותה לאורך מטר ליד המחבר בלי השפעה.",
          "4. Crosstalk קיים רק בתקשורת לוויינית."
        ],
        correct: 1,
        explain: "אות חשמלי יוצר שדה אלקטרומגנטי המשפיע על זוגות סמוכים (Crosstalk). שזירת הזוגות גורמת לשני המוליכים להחליף מיקום יחסי כך שהפרעה משפיעה על שניהם באופן דומה ומתבטלת במקלט. פתיחת השזירה לאורך גדול ליד המחבר מחלישה את ההגנה!"
      },
      {
        id: "c6_8",
        badge: "מחבר RJ-45 מול PoE ותרחישי בחירת כבל נחושת (שקופיות 14, 16–17, 20)",
        q: "מה ההבדל בין RJ-45 לבין PoE, ואיזה כבל נחושת מתאים ל־(1) משרד רגיל, (2) מפעל עם מנועים חשמליים, ו־(3) מצלמת IP בתקרה ללא שקע חשמל?",
        options: [
          "1. RJ-45 הוא המחבר הפיזי (8 מגעים) בעוד PoE היא טכנולוגיה להעברת חשמל ונתונים על אותו כבל Ethernet; משרד = UTP, מפעל רועש = כבל מסוכך (STP/FTP), מצלמה בתקרה = Ethernet עם PoE.",
          "2. RJ-45 מעביר חשמל בלבד ו־PoE הוא מחבר לסיב אופטי.",
          "3. במפעל עם מנועים עדיף כבל UTP ללא סיכוך כלל.",
          "4. PoE פועל על גבי סיב אופטי מזכוכית."
        ],
        correct: 0,
        explain: "RJ-45 הוא המחבר הפיזי בקצה הכבל (8 מגעים), ואילו PoE (Power over Ethernet) מעביר חשמל ונתונים יחד על כבל נחושת (סיב אופטי אינו מוליך חשמל!). במשרד רגיל מספיק UTP; במפעל עם EMI ומנועים נבחר כבל מסוכך (STP/FTP/S-FTP); ולמצלמת IP או AP בתקרה נשתמש ב־PoE."
      },
      {
        id: "c6_9",
        badge: "אות אנלוגי מול אות דיגיטלי ועמידות לרעש (שקופיות 5–7)",
        q: "האם אות דיגיטלי חסין לחלוטין מרעש, ומה יתרונו לעומת אות אנלוגי?",
        options: [
          "1. כן, באות דיגיטלי רעש לעולם לא יכול לגרום לשגיאה בשום עוצמה.",
          "2. אות דיגיטלי אינו חסין לחלוטין מרעש חזק, אך הוא עמיד הרבה יותר לרעש קטן משום שהמקלט מזהה מצבים מוגדרים ובדידים (כגון 0 או 1) ולא ערך רציף מדויק.",
          "3. אות אנלוגי עמיד יותר לרעש מאות דיגיטלי.",
          "4. אות דיגיטלי אינו יכול לעבור בכבל נחושת."
        ],
        correct: 1,
        explain: "באות אנלוגי כל שינוי קטן מעוות את הערך הנמדד. לעומת זאת, באות דיגיטלי המקלט רק מחליט לאיזה מצב מוגדר (למשל 0 או 1) האות שייך — אם 5V מייצג 1 והתקבל 4.8V עקב רעש קטן, המקלט עדיין יזהה 1 בצורה תקינה."
      },
      {
        id: "c6_10",
        badge: "אורך גל (λ = v/f) והנחתה בכבלים (שקופיות 9, 25–27)",
        q: "מה קורה לאורך הגל (λ) כאשר התדירות (f) עולה, ומדוע אי אפשר להאריך כבל נחושת ללא הגבלה?",
        options: [
          "1. ככל שהתדירות גבוהה יותר אורך הגל ארוך יותר; וכבל נחושת אינו מוגבל במרחק.",
          "2. ככל שהתדירות גבוהה יותר — אורך הגל (λ = v/f) קצר יותר; וכבל נחושת מוגבל באורכו עקב הנחתה (Attenuation — התנגדות והפסדי אנרגיה המחלישים את האות לאורך המרחק).",
          "3. אורך הגל אינו תלוי בתדירות כלל.",
          "4. הנחתה קיימת רק באלחוט ואינה קיימת בכבלי נחושת."
        ],
        correct: 1,
        explain: "לפי הקשר λ = v / f, התדירות נמצאת במכנה ולכן ככל שהתדירות גבוהה יותר — אורך הגל קצר יותר. בכבל נחושת, ככל שהכבל ארוך יותר ההתנגדות וההפסדים גדלים (הנחתה / Attenuation) עד שהמקלט אינו יכול לזהות את האות באמינות."
      }
    ],
    "7": [
      {
        id: "c7_1",
        badge: "מבחן מה״ט 2026 • אביב תשפ״ו סעיף ט׳ (שקופיות 13–14)",
        q: "למה משמש מנגנון CRC בשכבה 2?",
        options: [
          "1. לוודא שכל המסגרות מגיעות לפי הסדר.",
          "2. להבטיח גודל קבוע לכל המסגרות.",
          "3. לבדוק את תקינותה של כל מסגרת בנפרד.",
          "4. כל האפשרויות נכונות."
        ],
        correct: 2,
        explain: "מנגנון CRC (שערכו נשמר בשדה FCS בן 4 בתים בסוף המסגרת) בודק את תקינותה של כל מסגרת בנפרד כדי לגלות אם חל שיבוש בביטים בזמן ההעברה. אם הבדיקה נכשלת — המסגרת נפסלת (הוא אינו מתקן את המידע בעצמו ואינו אחראי על סדר המסגרות)."
      },
      {
        id: "c7_2",
        badge: "מבחן מה״ט 2026 • אביב תשפ״ו סעיף י״ב (שקופיות 26–27)",
        q: "מדוע מנגנון CSMA/CD פחות רלוונטי ברשת Ethernet מודרנית מבוססת מתג (Switch)?",
        options: [
          "1. מפני שהוא מיועד רק לרשתות אלחוטיות.",
          "2. מפני שמתג אינו מסוגל לשדר נתונים.",
          "3. מפני שהמתג מפריד מקטעים ומאפשר Full-Duplex.",
          "4. מפני שקיים פרוטוקול חלופי בשם Protocol Access Switching."
        ],
        correct: 2,
        explain: "במתג (Switch) מודרני כל מחשב מחובר בקישור נפרד (תחום התנגשות נפרד) ובמצב Full-Duplex (דו־כיווני מלא). במצב Full-Duplex שני הקצוות משדרים וקולטים במקביל בלי להתנגש, ולכן אין התנגשויות ואין צורך ב־CSMA/CD."
      },
      {
        id: "c7_3",
        badge: "מבחן מה״ט 2024 • תחומי התנגשות ותחומי שידור (שקופיות 36–38)",
        q: "למתג (Switch) מחוברים ישירות מחשב PC1, מחשב PC2, ורכזת (Hub) שאליה מחוברים PC3 ו־PC4 (ללא נתב ברשת). כמה תחומי התנגשות (Collision Domains) וכמה תחומי שידור (Broadcast Domains) קיימים בתרשים?",
        options: [
          "1. 3 תחומי התנגשות ו־1 תחום שידור.",
          "2. 4 תחומי התנגשות ו־2 תחומי שידור.",
          "3. 1 תחום התנגשות ו־1 תחום שידור.",
          "4. 1 תחום התנגשות ו־3 תחומי שידור."
        ],
        correct: 0,
        explain: "המתג מפריד תחומי התנגשות לכל חיבור שלו: (1) PC1 למתג, (2) PC2 למתג, (3) הרכזת יחד עם PC3, PC4 והקישור שלה למתג (כי רכזת Hub אינה מפרידה תחומי התנגשות!) = סה״כ 3 תחומי התנגשות. מאחר שאין נתב (Router) ברשת, כל 4 המחשבים נמצאים בתחום שידור אחד (1 Broadcast Domain)."
      },
      {
        id: "c7_4",
        badge: "מבנה וגודל מסגרת Ethernet (שקופיות 9–10, 23)",
        q: "מהו טווח הגדלים של מסגרת Ethernet רגילה (ללא Preamble ו־SFD), ממה הוא מורכב, ומדוע נקבע הגודל המינימלי?",
        options: [
          "1. מ־64 ועד 1518 בתים (6B Dest MAC + 6B Src MAC + 2B Type/Length + 46..1500B Data/Pad + 4B FCS); מינימום 64 בתים נקבע כדי לאפשר גילוי התנגשות במהלך השידור.",
          "2. מ־10 ועד 1000 בתים; כוללת כתובות IP בלבד.",
          "3. גודל קבוע של 128 בתים תמיד ללא תלות בכמות הנתונים.",
          "4. מ־48 ועד 1500 ביטים."
        ],
        correct: 0,
        explain: "כותרות המסגרת וזנב ה־FCS תופסים 6 + 6 + 2 + 4 = 18 בתים. יחד עם שדה הנתונים (46 עד 1500 בתים, עם ריפוד Pad אם הנתונים קצרים מ־46 בתים) מתקבל גודל מסגרת של 64 עד 1518 בתים. 64 הבתים נקבעו ב־Ethernet הקלאסי כדי שהשידור יימשך מספיק זמן לזיהוי התנגשות."
      },
      {
        id: "c7_5",
        badge: "גילוי שגיאות • CRC מול FCS (שקופיות 11–12)",
        q: "מה ההבדל המדויק בין CRC לבין FCS במסגרת Ethernet, ומה קורה כאשר ביט אחד משתנה בדרך (למשל 10110010 הופך ל־10100010)?",
        options: [
          "1. CRC ו־FCS מתקנים אוטומטית את הביט השגוי בשכבה 2.",
          "2. CRC היא שיטת חישוב הבדיקה המתמטית ו־FCS הוא השדה במסגרת (4 בתים) שבו נשמרת התוצאה; המקבל מחשב מחדש, מזהה אי־התאמה ופוסל את המסגרת.",
          "3. FCS היא כתובת ה־MAC של השולח ו־CRC היא כתובת ה־IP.",
          "4. המקבל מתעלם מהשגיאה ומעביר את המסגרת הפגומה לשכבה 7."
        ],
        correct: 1,
        explain: "CRC היא שיטת החישוב על ביטי המסגרת, ו־FCS הוא השדה בסוף המסגרת שמכיל את ערך הבדיקה. כאשר ביט משתבש בתקשורת, ערך הבדיקה שמחשב המקבל שונה מהערך בשדה FCS — ולכן המקבל מזהה שהמסגרת נפגעה ופוסל אותה (ללא תיקון בשכבה 2)."
      },
      {
        id: "c7_6",
        badge: "תווך משותף וזמן התפשטות • Propagation Delay (שקופית 19)",
        q: "מדוע האזנה לערוץ לפני שידור (Carrier Sense) אינה מונעת לחלוטין התנגשויות בתווך משותף?",
        options: [
          "1. משום שכרטיסי רשת אינם מסוגלים להאזין לכבל נחושת.",
          "2. בגלל זמן התפשטות (Propagation Delay): תחנה A כבר התחילה לשדר אך האות שלה טרם הגיע לתחנה B, ולכן תחנה B עדיין מזהה שקט ומתחילה לשדר גם היא.",
          "3. משום שהמתג חוסם את ההאזנה ב־Full-Duplex.",
          "4. משום שהאסימון (Token) משכפל את האותות."
        ],
        correct: 1,
        explain: "לאות פיזי לוקח זמן להתקדם לאורך הכבל ממקום למקום (זמן התפשטות / Propagation Delay). בחלון הזמן הקצר שבו תחנה A כבר משדרת אך האות טרם הגיע לתחנה B, תחנה B שומעת ערוץ פנוי ומתחילה לשדר — ונוצרת התנגשות."
      },
      {
        id: "c7_7",
        badge: "אלגוריתם CSMA/CD ו־Binary Exponential Backoff (שקופיות 20–22)",
        q: "מהם שלבי הפעולה של CSMA/CD מיד לאחר שמזוהת התנגשות, ומדוע זמן ההמתנה לפני ניסיון חוזר הוא אקראי?",
        options: [
          "1. שני המחשבים ממשיכים לשדר בעוצמה כפולה וממתינים תמיד 5 שניות קבועות.",
          "2. שני המחשבים מפסיקים לשדר, שולחים אות התרעה (Jam), וכל אחד ממתין זמן אקראי עצמאי (שגדל עם מספר ההתנגשויות) כדי שלא יתחילו לשדר שוב באותו רגע ויתנגשו מחדש.",
          "3. המחשבים מחכים לקבלת אסימון (Token) מתחנת הפיקוח.",
          "4. הנתב מוחק את כתובות ה־MAC של שני המחשבים."
        ],
        correct: 1,
        explain: "ב־CSMA/CD עם זיהוי התנגשות (CD): מפסיקים לשדר, שולחים אות התרעה, ומגרילים זמן המתנה אקראי (אחרי התנגשות 1: 0 או 1 יחידות זמן; אחרי התנגשות 2: 0..3; אחרי התנגשות 3: 0..7). הבחירה האקראית מונעת משני המחשבים לנסות שוב באותו רגע בדיוק."
      },
      {
        id: "c7_8",
        badge: "השוואת גישה תחרותית מול גישה מבוקרת (שקופיות 17, 28–29, 34–35)",
        q: "מה ההבדל העיקרי בין Ethernet קלאסי לבין Token Ring, וכיצד מתבצע שידור בטבעת אסימון מתחנה A לתחנה C?",
        options: [
          "1. בשתיהן כל תחנה משדרת מתי שהיא רוצה ומתרחשות התנגשויות.",
          "2. ב־Ethernet קלאסי הגישה תחרותית (תיתכן התנגשות ו־CSMA/CD); ב־Token Ring הגישה מבוקרת — רק תחנה A שמחזיקה באסימון משדרת ל־C, תחנה C מעתיקה ומסמנת קבלה, והמסגרת חוזרת ל־A שמסירה אותה מהטבעת ומשחררת אסימון פנוי.",
          "3. ב־Token Ring משתמשים ב־CSMA/CD וב־Ethernet קלאסי משתמשים באסימון בן 3 בתים.",
          "4. ב־Token Ring תחנה C מסירה את המסגרת ולא מחזירה אישור לתחנה A."
        ],
        correct: 1,
        explain: "ב־Ethernet קלאסי התחנות מתחרות על הערוץ כשהוא פנוי. ב־Token Ring הגישה מבוקרת באמצעות אסימון (Token) שעובר לפי תור: השולח A משדר מסגרת, המקבל C מעתיק ומסמן שהמידע התקבל, והמסגרת משלימה הקפה חזרה ל־A שמסיר אותה מהטבעת ומשחרר אסימון פנוי."
      },
      {
        id: "c7_9",
        badge: "מבנה מסגרת האסימון מול מסגרת נתונים ב־Token Ring (שקופיות 31–32)",
        q: "מה מכילה מסגרת האסימון (Token Frame — 3 Bytes) לעומת מסגרת נתונים ב־Token Ring?",
        options: [
          "1. האסימון מכיל 3 שדות בקרה בלבד (SD פתיחה | AC בקרת גישה | ED סיום) ללא מידע משתמש וכתובות; מסגרת הנתונים מוסיפה FC, כתובות DA ו־SA, שדה DATA, בדיקת FCS ומצב מסגרת FS.",
          "2. האסימון מכיל 1500 בתים של נתוני משתמש.",
          "3. מסגרת האסימון ומסגרת הנתונים זהות לחלוטין בגודלן.",
          "4. במסגרת נתונים של Token Ring אין כתובות מקור ויעד ואין FCS."
        ],
        correct: 0,
        explain: "אסימון (Token) הוא מסגרת בקרה קצרה בת 3 בתים (SD = Start Delimiter, AC = Access Control, ED = End Delimiter) שמטרתה רק להעניק רשות שידור. מסגרת נתונים כוללת בנוסף את סוג המסגרת (FC), כתובות יעד ומקור (DA, SA), נתונים (DATA), בדיקת שגיאות (FCS) ומצב מסגרת (FS)."
      },
      {
        id: "c7_10",
        badge: "התאוששות מתקלות בטבעת אסימון ומעבר דרך נתב (שקופיות 6, 30)",
        q: "אילו תקלות מטופלות בטבעת אסימון ע״י תחנת הפיקוח, ומה עושה נתב (Router) למסגרת שכבה 2 כאשר הוא מעביר חבילת IP הלאה?",
        options: [
          "1. תחנת הפיקוח מטפלת בהתנגשויות ב־CSMA/CD, והנתב שומר על אותה מסגרת שכבה 2 לכל אורך האינטרנט.",
          "2. תחנת הפיקוח מטפלת באובדן אסימון (יוצרת אסימון חדש), במסגרת שממשיכה להסתובב בטבעת (מסירה אותה) ובבידוד תחנה תקולה; ונתב המעביר חבילת IP מסיר את המסגרת הקודמת ומכניס את החבילה למסגרת חדשה המתאימה לחיבור הבא.",
          "3. בטבעת אסימון אי אפשר להתאושש מאובדן אסימון לעולם.",
          "4. נתב מוחק את חבילת ה־IP ומשאיר רק את כתובת ה־MAC."
        ],
        correct: 1,
        explain: "בטבעת אסימון אין התנגשויות, ולכן ההתאוששות (באמצעות תחנת הפיקוח) מטפלת באסימון שאבד, במסגרות תקועות שמסתובבות בטבעת ובתחנות תקולות. במעבר בין רשתות, הנתב מסיר את מסגרת שכבה 2 הקודמת ועוטף את חבילת ה־IP במסגרת שכבה 2 חדשה לקישור הבא."
      }
    ],
    "8": [
      {
        id: "c8_1",
        badge: "כרטיס רשת (NIC) ו־FCS • שקופית 7 (הערת המרצה!)",
        q: "כרטיס רשת קולט מסגרת שכתובת היעד שלה היא כתובת ה־MAC של המחשב, אך בדיקת התקינות (FCS) שלה נכשלת. מה יעשה כרטיס הרשת?",
        options: [
          "1. יעביר את המסגרת למערכת ההפעלה כי כתובת ה־MAC מתאימה.",
          "2. ישליך את המסגרת מיד, משום שבדיקת התקינות (FCS) נכשלה.",
          "3. ישלח בקשת ARP כדי לברר שוב את כתובת היעד.",
          "4. יעביר את המסגרת לכל המחשבים ברשת."
        ],
        correct: 1,
        explain: "בקליטה בכרטיס הרשת (שקופית 7), שלב בדיקת התקינות (FCS) מזהה שגיאות במסגרת. מסגרת פגומה מושלכת תמיד ולא מועברת למערכת ההפעלה — גם אם כתובת ה־MAC שלה תואמת למחשב (והמרצה אף הזכיר בקבוצה שהתשובה לשאלה 1 אינה ג!)."
      },
      {
        id: "c8_2",
        badge: "מבחן מה״ט 2025 • אביב תשפ״ה (שקופיות 40–41)",
        q: "מה ההבדל בין שני מצבי העבודה ביציאת המתג (Access Port לעומת Trunk Port)?",
        options: [
          "1. קישור מרכזי (Trunk) מוגדר לרשת לוגית אחת בלבד, ויציאת גישה (Access) יכולה לשאת כמה רשתות.",
          "2. יציאת גישה (Access) מוגדרת לרשת לוגית אחת בלבד, וקישור מרכזי (Trunk) יכול לשאת כמה רשתות לוגיות.",
          "3. יציאת גישה מיועדת רק לקישור בין מתגים, וקישור מרכזי מיועד למחשב.",
          "4. יציאת גישה מעבירה את כל הרשתות הלוגיות, וקישור מרכזי מעביר רק אחת."
        ],
        correct: 1,
        explain: "יציאת גישה (Access = one VLAN) משמשת בדרך כלל תחנת קצה ומשויכת לרשת לוגית אחת בלבד. קישור מרכזי (Trunk = multiple VLANs) משמש בין מתגים ורכיבי תשתית להעברת כמה רשתות לוגיות על כבל אחד."
      },
      {
        id: "c8_3",
        badge: "מבחן מה״ט 2026 • אביב תשפ״ו שאלה 27 (שקופיות 42–43)",
        q: "למתג מחוברים שני מחשבים ב־VLAN 620 דרך יציאות Fa0/2 ו־Fa0/3, ומתג נוסף מחובר דרך Fa0/1. איזו הגדרת Cisco IOS נכונה למתג?",
        options: [
          "1. יצירת vlan 620, הגדרת Fa0/2 ו־Fa0/3 במצב switchport mode access + switchport access vlan 620, והגדרת Fa0/1 במצב switchport mode trunk.",
          "2. הגדרת Fa0/2 ו־Fa0/3 במצב switchport mode trunk, והגדרת Fa0/1 במצב access.",
          "3. יצירת vlan 610 ושיוך כל היציאות ל־vlan 610.",
          "4. הגדרת כל 3 היציאות במצב switchport mode access."
        ],
        correct: 0,
        explain: "יציאות 2 ו־3 מחוברות למחשבי קצה ב־VLAN 620 ולכן מוגדרות כ־Access של VLAN 620; יציאה 1 מחברת בין שני מתגים ולכן מוגדרת כקישור מרכזי Trunk (switchport mode trunk)."
      },
      {
        id: "c8_4",
        badge: "תקן IEEE 802.1Q ותג ה־VLAN (שקופיות 29–30)",
        q: "מה מוסיף תקן IEEE 802.1Q למסגרת העוברת בקישור Trunk, באיזה מקום, ומה תפקיד התג?",
        options: [
          "1. מחליף את כתובת ה־MAC של היעד בכתובת הנתב.",
          "2. מוסיף תג בן 4 בתים בין כתובת ה־MAC של המקור לבין שדה סוג המידע (Type/Length) כדי לזהות את מספר ה־VLAN, בלי לשנות את כתובת ה־MAC של היעד.",
          "3. מוסיף תג רק אחרי שדה בדיקת השגיאות (FCS).",
          "4. משנה את כתובת ה־IP של היעד."
        ],
        correct: 1,
        explain: "בקישור Trunk מתווסף תג 802.1Q באורך 4 בתים בין כתובת המקור (Source MAC) לשדה סוג המידע. התג מסמן את ה־VLAN ID עבור המתג המקבל (שמסיר את התג לפני יציאת ה־Access) ואינו משנה את כתובת היעד."
      },
      {
        id: "c8_5",
        badge: "פרוטוקול DTP לתיאום אוטומטי (שקופיות 31–32)",
        q: "שני מתגי Cisco מחוברים בכבל רשת. מה יקרה אם שני הצדדים מוגדרים במצב dynamic auto, לעומת מצב שבו צד אחד ב־dynamic desirable והשני ב־dynamic auto?",
        options: [
          "1. ב־auto + auto נוצר Trunk תמיד; ב־desirable + auto לא נוצר Trunk.",
          "2. ב־auto + auto לא נוצר Trunk כי אף צד אינו יוזם; ב־desirable + auto נוצר Trunk באמצעות התיאום של DTP.",
          "3. בשני המקרים המתגים מפסיקים להעביר מידע לחלוטין.",
          "4. DTP מנתב תעבורה בין VLAN 10 ל־VLAN 20 בלי נתב."
        ],
        correct: 1,
        explain: "dynamic auto הוא מצב ממתין (מסכים לבקשה אך אינו יוזם), ואילו dynamic desirable הוא מצב יוזם. לכן auto+auto אינו יוצר Trunk, ואילו desirable+auto יוצר Trunk."
      },
      {
        id: "c8_6",
        badge: "מתג, VLAN, Flooding ו־ARP (שקופיות 17–21)",
        q: "יציאות 1–4 במתג משויכות ל־VLAN 10 ויציאה 5 משויכת ל־VLAN 20. מסגרת נכנסת ביציאה 2 וכתובת ה־MAC של היעד אינה בטבלה. לאילו יציאות יפיץ המתג, ומה ההבדל בין Flooding ל־ARP?",
        options: [
          "1. ליציאות 1, 3, 4 ו־5; ARP מפיץ מסגרות במתג.",
          "2. ליציאות 1, 3 ו־4 בלבד (באותו VLAN חוץ מיציאת הכניסה); ARP עוזר למחשב לגלות MAC לפי IP, בעוד Flooding היא פעולת ההפצה של המתג כשיציאת היעד לא ידועה.",
          "3. ליציאות 1–5 כולל יציאה 2.",
          "4. רק ליציאה 5."
        ],
        correct: 1,
        explain: "כל VLAN הוא תחום שידור נפרד ולכן Flooding מופץ רק לשאר היציאות באותו VLAN (1, 3, 4 — לא יציאת הכניסה 2 ולא יציאה 5 של VLAN 20). ARP = המחשב מחפש כתובת MAC; Flooding = המתג מחפש יציאה."
      },
      {
        id: "c8_7",
        badge: "מבחן מה״ט 2025 • שאלה 17 סעיף ז׳ (שקופיות 61–62)",
        q: "נתון שרת SQL בכתובת 172.16.3.5 (פורט 1433) והפקודות: permit tcp 172.16.4.0 0.0.0.255 host 172.16.3.5 eq 1433 ולאחריה deny ip any any. מה מבצעת הרשימה?",
        options: [
          "1. מאפשרת גישה לשירות SQL (TCP/1433) בשרת 172.16.3.5 רק למשתמשי רשת 172.16.4.0/24, וחוסמת כל תעבורה אחרת.",
          "2. מאפשרת גישה לכל הפורטים בשרת מכל מקור.",
          "3. חוסמת גישה לשירות SQL מרשת 172.16.4.0/24 ומאפשרת לשאר.",
          "4. חוסמת גישה לשרת הקבצים מרשת 172.16.3.0/24."
        ],
        correct: 0,
        explain: "שורת ה־permit מאשרת TCP מרשת המקור 172.16.4.0/24 (מסכת התאמה 0.0.0.255) אל השרת היחיד 172.16.3.5 בפורט 1433 (SQL). השורה השנייה deny ip any any חוסמת את כל שאר התעבורה."
      },
      {
        id: "c8_8",
        badge: "מבחן מה״ט 2025 • שאלה 18 סעיף ב׳ (שקופיות 63–64)",
        q: "מה מבצעות הפקודות: access-list 110 deny tcp 172.16.1.0 0.0.0.255 172.16.3.3 0.0.0.0 eq 80 ולאחריה access-list 110 permit ip any any (מופעלת ב־Serial0/2/0 בכיוון in)?",
        options: [
          "1. חוסמות את כל התעבורה מכל הרשתות אל 172.16.3.0/24.",
          "2. חוסמות תעבורת TCP (HTTP) לפורט 80 בשרת 172.16.3.3 עבור מקורות מרשת 172.16.1.0/24, ומתירות את שאר התעבורה.",
          "3. מאשרות גלישה מרשת 172.16.1.0/24 וחוסמות את שאר הרשתות.",
          "4. חוסמות שירות TFTP בפורט 69."
        ],
        correct: 1,
        explain: "172.16.1.0 0.0.0.255 = רשת המקור /24; 172.16.3.3 0.0.0.0 = שרת יעד יחיד (שקול ל־host); eq 80 = HTTP על TCP. השורה השנייה permit ip any any מאשרת את שאר המשתמשים והשירותים."
      },
      {
        id: "c8_9",
        badge: "מבחן מה״ט 2025 • חסימת TFTP (שקופיות 65–69)",
        q: "איזו פקודת ACL נכונה לחסימת בקשות חדשות להעברת קובץ ב־TFTP (UDP/69) ממחשב 192.168.10.1 אל שרת 172.16.8.1?",
        options: [
          "1. access-list 100 deny tcp host 192.168.10.1 host 172.16.8.1 eq 69",
          "2. access-list 100 deny udp host 172.16.8.1 host 192.168.10.1 eq 69",
          "3. access-list 100 deny udp host 192.168.10.1 host 172.16.8.1 eq 69",
          "4. access-list 110 permit ip host 192.168.10.1 host 172.16.8.1 eq 69"
        ],
        correct: 2,
        explain: "TFTP פועל מעל UDP בפורט 69 (בניגוד ל־FTP הפועל מעל TCP). נדרש Extended ACL (100), פעולת deny, פרוטוקול udp, כתובת המקור (192.168.10.1) ראשונה וכתובת היעד (172.16.8.1) שנייה עם eq 69."
      },
      {
        id: "c8_10",
        badge: "כללי ברזל ב־ACL: First Match, Implicit Deny ושיוך לממשק (שקופיות 50–56)",
        q: "ברשימת ACL כלל 1 מאשר כל תעבורת IP וכלל 2 חוסם סטודנטים למרצים; וברשימה אחרת יש רק כלל חסימה אחד בלי כלל permit. מה יקרה בשני המקרים?",
        options: [
          "1. במקרה הראשון הכלל השני מנצח כי הוא מדויק יותר; במקרה השני שאר התעבורה עוברת אוטומטית.",
          "2. במקרה הראשון התעבורה מאושרת לפי כלל 1 (First Match Wins) והנתב לא מגיע לכלל 2; במקרה השני כל יתר התעבורה תיחסם בגלל כלל החסימה המשתמע (Implicit Deny) בסוף הרשימה.",
          "3. בשני המקרים הרשימה פועלת מיד גם בלי לשייך אותה לממשק.",
          "4. הנתב בודק כללים מלמטה למעלה."
        ],
        correct: 1,
        explain: "ACL נבדקת מלמעלה למטה ועוצרת בהתאמה הראשונה (First Match Wins), בסוף כל רשימה קיימת חסימה משתמעת (Implicit Deny), והרשימה משפיעה רק לאחר שיוכה לממשק וכיוון (in/out)."
      }
    ]
  },

  // ==========================================================================
  // דף עבודה פרק 8 — ציוד תקשורת (28 שאלות רב־ברירה ברמת קושי גבוהה)
  // ==========================================================================
  worksheetCh8: {
    title: "דף עבודה: ציוד תקשורת – פרק 8",
    subtitle: "28 שאלות רב־ברירה ברמת קושי גבוהה | יישום, ניתוח והסקת מסקנות (שאלון 714913)",
    pdfPath: "/courses/%D7%A8%D7%A9%D7%AA%D7%95%D7%AA%20%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA/%D7%93%D7%A3_%D7%A2%D7%91%D7%95%D7%93%D7%94_%D7%A4%D7%A8%D7%A7_8_%D7%A6%D7%99%D7%95%D7%93_%D7%AA%D7%A7%D7%A9%D7%95%D7%A8%D7%AA.pdf",
    sections: [
      { id: "a", title: "א. כרטיסי רשת, רכזות ומתגים", range: "שאלות 1–7" },
      { id: "b", title: "ב. רשתות לוגיות (VLAN) וקישורים בין מתגים", range: "שאלות 8–16" },
      { id: "c", title: "ג. ניתוב בין רשתות", range: "שאלות 17–19" },
      { id: "d", title: "ד. רשימות בקרת גישה (ACL)", range: "שאלות 20–28" }
    ],
    questions: [
      {
        num: 1, sec: "a", slide: "שקופית 7 • הערת המרצה דורון: שימו לב שהתשובה אינה ג!",
        q: "כרטיס רשת קולט מסגרת שכתובת היעד שלה היא כתובת ה־MAC של המחשב, אך בדיקת התקינות שלה נכשלת. מה יעשה כרטיס הרשת?",
        options: [
          "א. יעביר את המסגרת למערכת ההפעלה, משום שכתובת היעד מתאימה.",
          "ב. ישליך את המסגרת, משום שבדיקת התקינות נכשלה.",
          "ג. ישלח בקשת ARP כדי לברר שוב את כתובת היעד.",
          "ד. יעביר את המסגרת לכל המחשבים ברשת."
        ],
        correct: 1, letter: "ב",
        explain: "בזמן קליטה בכרטיס הרשת (שקופית 7), הכרטיס בודק שגיאות באמצעות שדה FCS. אם הבדיקה נכשלת — המסגרת פגומה וכרטיס הרשת משליך אותה מיד ואינו מעביר אותה למערכת ההפעלה (ואיננו שולחים ARP, כפי שהמרצה דורון הדגיש בהודעה בקבוצה!)."
      },
      {
        num: 2, sec: "a", slide: "שקופית 8",
        q: "בחיבור לאינטרנט נדרשות שתי פעולות: התאמת האותות לתשתית של הספק, ובחירת מסלול להעברת חבילות לפי כתובת יעד. איזה צמד רכיבים מבצע את הפעולות בהתאמה?",
        options: [
          "א. מתג להתאמת אותות, רכזת לבחירת מסלול.",
          "ב. נתב להתאמת אותות, כרטיס רשת לבחירת מסלול.",
          "ג. מודם להתאמת אותות, נתב לבחירת מסלול.",
          "ד. רכזת להתאמת אותות, מתג לבחירת מסלול לפי כתובת IP."
        ],
        correct: 2, letter: "ג",
        explain: "לפי שקופית 8: 'מודם מתאים אותות לתשתית הספק; נתב בוחר מסלול להעברת חבילות לפי כתובות IP'."
      },
      {
        num: 3, sec: "a", slide: "שקופיות 9, 11, 18",
        q: "מחשב שולח מסגרת לכתובת פיזית שהמתג מכיר. כיצד יפעלו רכזת ומתג, בהנחה שכל היציאות תקינות?",
        options: [
          "א. שניהם יקראו את כתובת היעד ויעבירו ליציאה אחת.",
          "ב. הרכזת תעביר ליציאה אחת והמתג יפיץ לכולם.",
          "ג. שניהם יפיצו תמיד לכל היציאות.",
          "ד. הרכזת תשחזר את האות לכל שאר היציאות, והמתג יעביר ליציאת היעד."
        ],
        correct: 3, letter: "ד",
        explain: "רכזת (Hub, שכבה 1) אינה קוראת כתובות MAC ופשוט משחזרת את האות לכל שאר היציאות. מתג (Switch, שכבה 2) מוצא את כתובת היעד המוכרת בטבלת ה־MAC ומעביר ישירות ליציאת היעד בלבד."
      },
      {
        num: 4, sec: "a", slide: "שקופיות 15, 17, 18",
        q: "מסגרת נכנסת למתג ביציאה 5. כתובת המקור שלה אינה מופיעה בטבלה, וכתובת היעד מופיעה בטבלה ביציאה 7. מה יקרה?",
        options: [
          "א. המתג ילמד את כתובת המקור ביציאה 5 ויעביר את המסגרת ליציאה 7.",
          "ב. המתג ילמד את כתובת היעד ביציאה 5 ויפיץ את המסגרת לכולם.",
          "ג. המתג יעביר ליציאה 5, משום שדרכה התקבלה המסגרת.",
          "ד. המתג לא יוכל להעביר עד שתישלח בקשת ARP."
        ],
        correct: 0, letter: "א",
        explain: "כלל הברזל של המתג: לומד מכתובת המקור (ביציאת הכניסה 5) לפני החלטת ההעברה, ומעביר לפי כתובת היעד (ליציאה 7 המוכרת בטבלה)."
      },
      {
        num: 5, sec: "a", slide: "שקופיות 14, 19",
        q: "יציאות 1–4 משויכות לרשת לוגית מספר 10, ויציאה 5 משויכת לרשת לוגית מספר 20, הנפרדת ממנה. מסגרת נכנסת למתג דרך יציאה מספר 2, וכתובת ה־MAC של היעד אינה מופיעה בטבלה. לאילו יציאות יפיץ המתג עותק מהמסגרת?",
        options: [
          "א. ליציאות 1–5, כולל יציאת הכניסה.",
          "ב. רק ליציאה 5, משום שהיא רשת אחרת.",
          "ג. ליציאות 1, 3 ו־4 בלבד.",
          "ד. ליציאות 1, 3, 4 ו־5."
        ],
        correct: 2, letter: "ג",
        explain: "ביעד לא מוכר המתג מבצע Flooding לכל היציאות הפעילות באותה רשת לוגית (VLAN 10 = יציאות 1–4) מלבד יציאת הכניסה (2) — כלומר 1, 3 ו־4 בלבד! יציאה 5 שייכת ל־VLAN 20 (תחום שידור נפרד) ולכן לא תקבל עותק."
      },
      {
        num: 6, sec: "a", slide: "שקופית 21",
        q: "מחשב א׳ יודע את כתובת ה־IP של מחשב ב׳ באותה רשת, אך אינו יודע את כתובת ה־MAC שלו. המתג גם אינו יודע באיזו יציאה נמצא מחשב ב׳. איזו קביעה מדויקת?",
        options: [
          "א. ARP משמש את המתג כדי לשאול מהי יציאת היעד, ו־Flooding משמש את המחשב כדי לגלות IP.",
          "ב. ARP מסייע למחשב לגלות כתובת MAC, ו־Flooding הוא פעולת הפצה של המתג כאשר יציאת היעד אינה ידועה.",
          "ג. שני המנגנונים מתבצעים רק בנתב, משום שהם מבוססים על כתובת IP.",
          "ד. Flooding משנה את כתובת היעד לכתובת Broadcast וכך מלמד את המתג."
        ],
        correct: 1, letter: "ב",
        explain: "לפי שקופית 21: ב־ARP המחשב מחפש כתובת MAC לפי IP; ב־Flooding המתג מחפש יציאה כאשר כתובת ה־MAC של היעד אינה מופיעה בטבלת המתג."
      },
      {
        num: 7, sec: "a", slide: "שקופיות 19–20",
        q: "מה ההבדל המדויק בין מסגרת Broadcast לבין מסגרת Unicast שהמתג מפיץ בגלל יעד לא מוכר?",
        options: [
          "א. בשתיהן כתובת היעד היא תמיד FF:FF:FF:FF:FF:FF.",
          "ב. רק מסגרת Broadcast מועברת אי פעם למספר יציאות.",
          "ג. מסגרת ליעד לא מוכר מיועדת לכל המחשבים, ומסגרת Broadcast מיועדת רק למחשב אחד.",
          "ד. Broadcast מיועדת לכל התחנות בתחום השידור, ואילו המסגרת השנייה מיועדת לכתובת MAC מסוימת שלא נמצאה בטבלת המתג."
        ],
        correct: 3, letter: "ד",
        explain: "Broadcast (כתובת FF:FF:FF:FF:FF:FF) מיועדת לכל התחנות ב־VLAN; Unknown Unicast מיועדת לכתובת MAC ייחודית של מחשב אחד, והמתג מפיץ אותה רק משום שטרם למד את יציאת היעד."
      },
      {
        num: 8, sec: "b", slide: "שקופיות 13–14, 16",
        q: "שני מחשבים מחוברים לאותו מתג שכבה 2. הראשון משויך לרשת לוגית 10 והשני לרשת לוגית 20. מה נדרש כדי לאפשר ביניהם תקשורת?",
        options: [
          "א. ניתוב בשכבה 3 באמצעות נתב או מתג שכבה 3.",
          "ב. הגדרת שתי היציאות כיציאות Access בלבד.",
          "ג. שינוי כתובות ה־MAC שלהן כך שתהיינה דומות.",
          "ד. הפעלת Broadcast כדי שיגיע אוטומטית לרשת האחרת."
        ],
        correct: 0, letter: "א",
        explain: "כל VLAN הוא תחום שידור נפרד ומתג שכבה 2 אינו מנתב בין VLANים. כדי לתקשר בין VLAN 10 ל־VLAN 20 חובה ניתוב בשכבה 3 (נתב או מתג שכבה 3)."
      },
      {
        num: 9, sec: "b", slide: "שקופיות 26–28, 33",
        q: "בשתי כיתות יש מתג בכל כיתה, ובכל מתג מחשב סטודנט ברשת לוגית 10 ומחשב מרצה ברשת לוגית 20. רוצים להעביר תעבורה של שתי הרשתות בין המתגים בכבל אחד. מהי ההגדרה המתאימה לקישור?",
        options: [
          "א. קישור Access המשויך רק לרשת 10.",
          "ב. קישור Trunk המאפשר העברה של רשתות 10 ו־20.",
          "ג. שני חיבורי Broadcast ליציאה אחת.",
          "ד. ממשק נתב המוגדר במקום כל יציאות המחשבים."
        ],
        correct: 1, letter: "ב",
        explain: "קישור Trunk בין מתגים מעביר תעבורה של כמה רשתות לוגיות (VLAN 10 ו־20) על גבי כבל פיזי אחד תוך שמירה על ההפרדה ביניהן."
      },
      {
        num: 10, sec: "b", slide: "שקופיות 29, 33, 38",
        q: "מחשב סטודנט בכיתה א׳ רוצה לתקשר עם מחשב סטודנט בכיתה ב׳. בשתי הכיתות הרשת הלוגית היא מספר 10, והמתגים מחוברים בקישור Trunk שמעביר את רשת 10. איזה משפט נכון?",
        options: [
          "א. אין אפשרות לתקשר, מפני שכל מתג יוצר תמיד VLAN שונה.",
          "ב. יש חובה להעביר את התעבורה קודם לרשת המרצים מספר 20.",
          "ג. המסגרות יכולות לעבור בין שני המתגים באותה רשת לוגית, בלי מעבר לרשת מספר 20.",
          "ד. ה־Trunk משנה את מספר הרשת ל־20 כדי לחצות את הכבל."
        ],
        correct: 2, letter: "ג",
        explain: "מחשבים השייכים לאותו VLAN 10 בשני מתגים שונים יכולים לתקשר דרך קישור ה־Trunk באותה רשת לוגית (10), תוך שמירה מלאה על ההפרדה מרשת 20."
      },
      {
        num: 11, sec: "b", slide: "שקופיות 36–38",
        q: "במתג מחוברים מחשב סטודנט ביציאה 2, מחשב מרצה ביציאה 3 ומתג נוסף ביציאה 1. הרשתות הלוגיות הן 10 לסטודנטים ו־20 למרצים. איזה שיוך נכון?",
        options: [
          "א. יציאות 2 ו־3 הן Trunk, ויציאה 1 היא Access.",
          "ב. שלוש היציאות חייבות להיות Access של רשת 10.",
          "ג. יציאה 2 היא Access של רשת 20, ויציאה 3 היא Access של רשת 10.",
          "ד. יציאה 2 היא Access של רשת 10, יציאה 3 היא Access של רשת 20, ויציאה 1 היא Trunk."
        ],
        correct: 3, letter: "ד",
        explain: "יציאות המחוברות למחשבי קצה מוגדרות כ־Access (Fa0/2 ← VLAN 10, Fa0/3 ← VLAN 20), והיציאה המחברת למתג הנוסף (Fa0/1) מוגדרת כ־Trunk."
      },
      {
        num: 12, sec: "b", slide: "שקופיות 29–30",
        q: "מסגרת של רשת לוגית 10 נכנסת לקישור Trunk עם תג לפי התקן IEEE 802.1Q. מה תפקיד התג?",
        options: [
          "א. לזהות את הרשת הלוגית שאליה שייכת המסגרת, בלי להחליף את כתובת MAC של היעד.",
          "ב. להחליף את כתובת המקור בכתובת הנתב.",
          "ג. לשנות את כתובת ה־IP של היעד לפני ההעברה.",
          "ד. לסמן שכל מחשב בשתי הרשתות צריך לקבל את המסגרת."
        ],
        correct: 0, letter: "א",
        explain: "תג 802.1Q מכיל את מספר ה־VLAN כדי שהמתג המקבל יזהה לאיזו רשת לוגית המסגרת שייכת — הוא אינו משנה את כתובת ה־MAC של היעד."
      },
      {
        num: 13, sec: "b", slide: "שקופית 30",
        q: "באיזה מקום מתווסף תג הרשת הלוגית במסגרת בתהליך IEEE 802.1Q, לפי התרשים במצגת?",
        options: [
          "א. במקום כתובת ה־MAC של היעד.",
          "ב. בין כתובת ה־MAC של המקור לבין שדה סוג המידע.",
          "ג. במקום המידע שנשלח בתוך המסגרת.",
          "ד. רק אחרי שדה בדיקת השגיאות."
        ],
        correct: 1, letter: "ב",
        explain: "לפי שקופית 30: 'התווספו 4 בתים בין כתובת המקור לשדה סוג המידע' (Dest MAC | Src MAC | [4B 802.1Q Tag] | Type/Length | Data | FCS)."
      },
      {
        num: 14, sec: "b", slide: "שקופית 32 (דוגמה ב׳)",
        q: "שני מתגי Cisco מחוברים. שתי היציאות בקצות הקישור מוגדרות במצב המתנה (dynamic auto). מה תהיה תוצאת התיאום האוטומטי?",
        options: [
          "א. תמיד נוצר Trunk, משום ששני הצדדים יכולים להסכים.",
          "ב. המתגים מפסיקים לתקשר לחלוטין בכל סוג של מסגרת.",
          "ג. לא נוצר Trunk באמצעות DTP, משום שאף צד אינו יוזם.",
          "ד. מוחלף אוטומטית מספר VLAN של אחד המתגים."
        ],
        correct: 2, letter: "ג",
        explain: "במצב dynamic auto היציאה ממתינה ואינה יוזמת. כששני הצדדים ממתינים, אף צד לא שולח יוזמה להקמת Trunk ולכן לא נוצר Trunk."
      },
      {
        num: 15, sec: "b", slide: "שקופית 32 (דוגמה א׳)",
        q: "במתג הראשון היציאה הוגדרה ליזום הקמת Trunk, ובמתג השני היא במצב המתנה. איזו קביעה נכונה?",
        options: [
          "א. Trunk אינו יכול להיווצר אלא אם שני הצדדים ממתינים.",
          "ב. קישור יחיד יכול לשאת רק רשת לוגית אחת ללא קשר להגדרות.",
          "ג. DTP עצמו מנתב בין שתי הרשתות הלוגיות.",
          "ד. בהגדרות מתאימות יכול להיווצר Trunk באמצעות התיאום של DTP."
        ],
        correct: 3, letter: "ד",
        explain: "כאשר צד אחד במצב יוזם (dynamic desirable) והצד השני במצב ממתין (dynamic auto), התיאום האוטומטי של DTP מצליח ונוצר קישור Trunk."
      },
      {
        num: 16, sec: "b", slide: "שקופית 38",
        q: "אחרי הגדרת שתי רשתות לוגיות ויציאת Trunk בין שני מתגים, באילו שתי פקודות יש להשתמש כדי לבדוק את שיוך יציאות הגישה ואת מצב הקישור המרכזי? (show vlan brief / show interfaces trunk)",
        options: [
          "א. הפקודה הראשונה מציגה שיוך יציאות גישה לרשתות, והשנייה מציגה את קישורי ה־Trunk והרשתות המותרות.",
          "ב. הפקודה הראשונה בודקת כתובות IP של נתבים, והשנייה בודקת ARP של מחשבים.",
          "ג. שתי הפקודות מציגות אך ורק את טבלת ה־MAC.",
          "ד. הפקודה הראשונה יוצרת VLAN והשנייה מגדירה יציאת Access."
        ],
        correct: 0, letter: "א",
        explain: "show vlan brief מציגה את הרשתות הלוגיות ואת יציאות ה־Access המשויכות להן; show interfaces trunk מציגה את קישורי ה־Trunk הפעילים ואת ה־VLANים המותרים בהם."
      },
      {
        num: 17, sec: "c", slide: "שקופית 46",
        q: "בטבלת הנתב רשומות רשת 192.168.10.0/24 ביציאה G0/0 ורשת 192.168.20.0/24 ביציאה G0/1. חבילה מיועדת לכתובת 192.168.20.35. איזו פעולה מתאימה?",
        options: [
          "א. הנתב שולח ל־G0/0 משום שמחשב המקור נמצא ברשת 10.",
          "ב. הנתב מזהה את רשת היעד 192.168.20.0/24 ושולח ל־G0/1.",
          "ג. הנתב מבצע Flooding לכל היציאות משום שאין בטבלה כתובת של מחשב מסוים.",
          "ד. הנתב יוצר VLAN חדש שמספרו 35."
        ],
        correct: 1, letter: "ב",
        explain: "הנתב קורא את כתובת היעד 192.168.20.35, מזהה לפי /24 שהיא שייכת לרשת היעד 192.168.20.0/24, ושולח את החבילה דרך היציאה המתאימה בטבלה — G0/1."
      },
      {
        num: 18, sec: "c", slide: "שקופית 47",
        q: "בטבלת הניתוב של נתב ראשון מופיעה רשומה: רשת יעד 192.168.30.0/24, הנתב הבא 10.0.0.2, יציאת שליחה G0/2. היעד הוא 192.168.30.25. מה יעשה הנתב הראשון?",
        options: [
          "א. ישלח את החבילה אל כתובת ה־IP של מחשב המקור.",
          "ב. יחפש כתובת MAC של כל מחשב ברשת היעד ויפיץ אליהם.",
          "ג. ישלח את החבילה דרך G0/2 לכיוון הנתב הבא 10.0.0.2.",
          "ד. ישלח את החבילה ישירות ביציאה G0/0 כי המספר האחרון הוא 25."
        ],
        correct: 2, letter: "ג",
        explain: "הכתובת 192.168.30.25 שייכת לרשת 192.168.30.0/24 שאינה מחוברת ישירות — לכן הנתב הראשון מעביר אותה דרך יציאה G0/2 אל הנתב הבא (Next Hop) שכתובתו 10.0.0.2."
      },
      {
        num: 19, sec: "c", slide: "שקופיות 3, 70",
        q: "מחשב שולח מידע לשרת ברשת אחרת דרך מתג ונתב. מה צפוי לקרות לכתובות כאשר הנתב מעביר את החבילה לקישור הבא?",
        options: [
          "א. הנתב יוצר מסגרת חדשה לקישור הבא, בעוד כתובות IP של המקור והיעד בדרך כלל נשארות זהות.",
          "ב. הנתב מעתיק בהכרח את כל כתובות ה־MAC ללא שינוי לאורך כל המסלול.",
          "ג. הנתב משנה תמיד את כתובת ה־IP של השרת לכתובת הרשת המקומית.",
          "ד. המתג מחליט על מסלול לפי כתובת IP והנתב לפי כתובת MAC."
        ],
        correct: 0, letter: "א",
        explain: "לפי שקופית 70: כתובות ה־MAC משתנות בין הקישורים (הנתב מסיר את המסגרת הישנה ויוצר מסגרת חדשה לקישור הבא), בעוד כתובות ה־IP של המקור והיעד נשארות זהות."
      },
      {
        num: 20, sec: "d", slide: "שקופית 53",
        q: "מנהל הרשת רוצה לחסום תעבורה מרשת הסטודנטים לרשת המרצים, אך לאפשר לסטודנטים גישה לרשת השרתים. מדוע מתאימה רשימת בקרת גישה מורחבת ולא רגילה?",
        options: [
          "א. רשימה רגילה יודעת לבחור מספר פורט בלבד.",
          "ב. רשימה מורחבת חייבת לאפשר תמיד את כל התעבורה.",
          "ג. רשימה מורחבת יכולה לבדוק גם מקור וגם יעד, בעוד רשימה רגילה בודקת את כתובת המקור בלבד.",
          "ד. רשימה רגילה פועלת רק בין שני מתגים, לא בנתב."
        ],
        correct: 2, letter: "ג",
        explain: "Standard ACL בודקת כתובת מקור בלבד (ולכן אינה יכולה להבחין בין יעד המרצים ליעד השרתים). Extended ACL בודקת גם מקור, גם יעד, גם פרוטוקול וגם מספר פורט."
      },
      {
        num: 21, sec: "d", slide: "שקופית 51 (First Match Wins)",
        q: "ברשימת בקרת גישה הוגדרו שני כללים, לפי הסדר: כלל 1 מאשר כל תעבורת IP, וכלל 2 חוסם תעבורה מרשת הסטודנטים לרשת המרצים. מה יקרה לחבילה מהסטודנטים למרצים?",
        options: [
          "א. תיחסם, משום שכלל 2 מדויק יותר מכלל 1.",
          "ב. תאושר לפי כלל 1, והנתב לא יגיע לבדוק את כלל 2.",
          "ג. תיחסם רק לאחר בדיקת שני הכללים.",
          "ד. הנתב יבחר את הכלל האחרון ברשימה."
        ],
        correct: 1, letter: "ב",
        explain: "לפי עיקרון First Match Wins (שקופית 51), הנתב בודק כללים מלמעלה למטה ועוצר בהתאמה הראשונה! מאחר שכלל 1 מאשר כל תעבורת IP, החבילה מאושרת מיד וכלל 2 כלל אינו נבדק."
      },
      {
        num: 22, sec: "d", slide: "שקופיות 50–51 (Implicit Deny)",
        q: "רשימה כוללת רק כלל אחד שחוסם תעבורה מרשת הסטודנטים לרשת המרצים. אין אחריו כלל שמאשר תעבורה אחרת. הרשימה הופעלה על ממשק מתאים. מה צפוי לחבילה מהסטודנטים לרשת השרתים?",
        options: [
          "א. תאושר תמיד, מפני שאינה מיועדת למרצים.",
          "ב. תועבר ישירות בלי בדיקת ACL משום שיש טבלת ניתוב.",
          "ג. תועבר רק אם כתובת ה־MAC שלה כבר נלמדה.",
          "ד. תיחסם בגלל כלל החסימה המשתמע בסוף הרשימה, אם לא נמצא כלל אישור מתאים."
        ],
        correct: 3, letter: "ד",
        explain: "בסוף כל רשימת ACL קיימת חסימה משתמעת כברירת מחדל (Implicit Deny). מאחר שאין כלל permit שמאשר תעבורה לשרתים, החבילה תיחסם!"
      },
      {
        num: 23, sec: "d", slide: "שקופיות 57–58 (Wildcard Mask)",
        q: "כלל בקרת גישה מכיל את הכתובת 192.168.10.0 ומסכת ההתאמה 0.0.0.255. איזו כתובת מתאימה לכלל?",
        options: [
          "א. 192.168.10.245",
          "ב. 192.168.20.245",
          "ג. 192.169.10.245",
          "ד. 192.168.11.0"
        ],
        correct: 0, letter: "א",
        explain: "במסכת ההתאמה 0.0.0.255, ה־0 קובע ששלושת המספרים הראשונים חייבים להתאים בדיוק ל־192.168.10, וה־255 מאפשר למספר הרביעי להשתנות בין 0 ל־255. רק 192.168.10.245 מתאימה!"
      },
      {
        num: 24, sec: "d", slide: "שקופיות 49, 54, 56",
        q: "מנהל רשת יצר רשימת בקרת גישה מורחבת בנתב, אך לא שייך אותה לשום ממשק. מה חסר כדי שהנתב יתחיל לבדוק באמצעותה חבילות שעוברות בממשק מסוים?",
        options: [
          "א. לשנות את שם הרשימה למספר VLAN.",
          "ב. למחוק את טבלת הניתוב של הנתב.",
          "ג. לשייך את הרשימה לממשק ולקבוע כיוון בדיקה, כניסה או יציאה.",
          "ד. לחבר את הנתב לרכזת במקום למתג."
        ],
        correct: 2, letter: "ג",
        explain: "יצירת ACL לבדה אינה משפיעה על התעבורה. חייבים להיכנס לממשק המתאים ולהפעיל אותה עם כיוון כניסה (in) או יציאה (out) באמצעות ip access-group."
      },
      {
        num: 25, sec: "d", slide: "שקופיות 52, 55, 59",
        q: "נתונה רשימת בקרת הגישה הבאה (הופעלה על התעבורה המתאימה): ip access-list extended STUDENT_FILTER | deny ip 192.168.10.0 0.0.0.255 192.168.20.0 0.0.0.255 | permit ip any any. איזו תקשורת תיחסם?",
        options: [
          "א. מחשב 192.168.10.15 אל שרת 192.168.30.10.",
          "ב. מחשב 192.168.10.15 אל מחשב 192.168.20.8.",
          "ג. מחשב 192.168.20.8 אל מחשב 192.168.10.15.",
          "ד. מחשב 192.168.30.10 אל מחשב 192.168.20.8."
        ],
        correct: 1, letter: "ב",
        explain: "כלל ה־deny חוסם תעבורה ממקור ברשת 192.168.10.0/24 אל יעד ברשת 192.168.20.0/24 — כלומר בדיוק 192.168.10.15 ← 192.168.20.8! (אפשרות ג׳ היא בכיוון ההפוך ולכן מאושרת ע״י permit ip any any)."
      },
      {
        num: 26, sec: "d", slide: "שקופיות 61–62 (מבחן 2025 שאלה 17 ז׳)",
        q: "ברשימה מורחבת מופיעות הפקודות: permit tcp 172.16.4.0 0.0.0.255 host 172.16.3.5 eq 1433 | deny ip any any (השרת 172.16.3.5 מספק שירות מסד נתונים בפורט 1433). מה יתאפשר?",
        options: [
          "א. גישה בפרוטוקול TCP לפורט 1433 של השרת, רק ממקורות ברשת 172.16.4.0/24.",
          "ב. כל סוגי הגישה לכל השרתים, מכל מקור.",
          "ג. גישה לכל הפורטים בשרת, רק מרשת 172.16.4.0/24.",
          "ד. חסימת הפורט 1433 ואישור כל יתר השירותים."
        ],
        correct: 0, letter: "א",
        explain: "שורת ה־permit מאשרת אך ורק TCP מרשת 172.16.4.0/24 אל host 172.16.3.5 בפורט eq 1433, וכל שאר התעבורה נחסמת בשורה deny ip any any."
      },
      {
        num: 27, sec: "d", slide: "שקופיות 63–64 (מבחן 2025 שאלה 18 ב׳)",
        q: "נתונה פקודת חסימה לשירות HTTP בשרת מסוים: access-list 110 deny tcp 172.16.1.0 0.0.0.255 172.16.3.3 0.0.0.0 eq 80. מה היא מבצעת?",
        options: [
          "א. היא חוסמת את כל פרוטוקולי התעבורה לכל השרתים ברשת 172.16.3.0/24.",
          "ב. היא מאשרת גלישה מכתובת אחת בלבד אל כל השרתים.",
          "ג. היא חוסמת רק שירות TFTP בפורט 69.",
          "ד. היא חוסמת תעבורת TCP המיועדת לפורט 80 בשרת 172.16.3.3, כאשר המקור ברשת 172.16.1.0/24."
        ],
        correct: 3, letter: "ד",
        explain: "deny tcp חוסם TCP; 172.16.1.0 0.0.0.255 מציין מקור ברשת /24; 172.16.3.3 0.0.0.0 מציין את השרת הספציפי בלבד; eq 80 מציין את פורט HTTP (80)."
      },
      {
        num: 28, sec: "d", slide: "שקופיות 65–69 (מבחן 2025 — TFTP)",
        q: "כדי לחסום בקשות חדשות להעברת קובץ באמצעות TFTP (UDP / 69) ממחשב 192.168.10.1 לשרת 172.16.8.1, איזו פקודת ACL מתאימה מתוך הבאות?",
        options: [
          "א. access-list 100 permit ip host 192.168.10.1 host 172.16.8.1 eq 69",
          "ב. access-list 100 deny tcp host 192.168.10.1 host 172.16.8.1 eq 69",
          "ג. access-list 100 deny udp host 192.168.10.1 host 172.16.8.1 eq 69",
          "ד. access-list 100 deny udp host 172.16.8.1 host 192.168.10.1 eq 69"
        ],
        correct: 2, letter: "ג",
        explain: "TFTP משתמש ב־UDP ובפורט 69 (ללא חיבור, בשונה מ־FTP שהוא TCP). נדרשים: deny (חסימה), udp, מקור host 192.168.10.1 ואחריו יעד host 172.16.8.1 ופורט eq 69. (אפשרות ד׳ הופכת בין המקור ליעד!)."
      }
    ]
  },

  // ==========================================================================
  // דף עבודה מסכם — פרקים 2–4 (שאלון 714913) — 100 נקודות
  // ==========================================================================
  homework: {
    partA: [
      {
        num: 1,
        q: "איזה סיווג מתאים לחיבור בין טלפון נייד לאוזניות באמצעות Bluetooth? (2 נקודות)",
        options: [
          "א. רשת רחבה WAN.",
          "ב. רשת אישית PAN.",
          "ג. רשת מקומית LAN.",
          "ד. רשת פנים־ארגונית Intranet."
        ],
        correct: 1,
        answerLetter: "ב",
        answerText: "ב. רשת אישית PAN.",
        explain: "PAN (Personal Area Network) היא רשת אישית לטווח קצר מאוד סביב אדם אחד, כגון חיבור Bluetooth בין טלפון לאוזניות או לשעון חכם (פרק 2, שקופיות 24, 45–46)."
      },
      {
        num: 2,
        q: "חברה מחברת סניפים הנמצאים בערים שונות. כיצד מסווגים את החיבור ביניהם? (2 נקודות)",
        options: [
          "א. PAN.",
          "ב. רשת שוויונית.",
          "ג. WAN.",
          "ד. SaaS."
        ],
        correct: 2,
        answerLetter: "ג",
        answerText: "ג. WAN.",
        explain: "WAN (Wide Area Network) היא רשת רחבת־היקף המחברת בין רשתות מקומיות (LAN) של סניפים באזורים גאוגרפיים מרוחקים כמו ערים או מדינות שונות (פרק 2, שקופיות 51–53)."
      },
      {
        num: 3,
        q: "איזו מערכת מתארת Extranet? (2 נקודות)",
        options: [
          "א. פורטל מוגבל לספקים חיצוניים מורשים.",
          "ב. רשת Bluetooth אישית.",
          "ג. יישום פנימי לעובדים בלבד.",
          "ד. מכונה וירטואלית במחשב אישי."
        ],
        correct: 0,
        answerLetter: "א",
        answerText: "א. פורטל מוגבל לספקים חיצוניים מורשים.",
        explain: "Extranet היא הרחבה מבוקרת ומאובטחת של שירותי הארגון לגורמים חיצוניים מורשים (כגון ספקים, קבלנים או שותפים עסקיים) לצורך גישה מוגבלת (פרק 2, שקופיות 40–42)."
      },
      {
        num: 4,
        q: "ארגון שוכר מכונה וירטואלית ומנהל בעצמו את מערכת ההפעלה שעליה. איזה מודל שירות מתאים? (2 נקודות)",
        options: [
          "א. SaaS.",
          "ב. PaaS.",
          "ג. Intranet.",
          "ד. IaaS."
        ],
        correct: 3,
        answerLetter: "ד",
        answerText: "ד. IaaS.",
        explain: "במודל IaaS (Infrastructure as a Service — תשתית כשירות) הספק מספק מכונה וירטואלית ותשתית, והלקוח מתקין ומנהל בעצמו את מערכת ההפעלה והיישומים (פרק 2, שקופיות 67–68, 73)."
      },
      {
        num: 5,
        q: "מה מתארת טופולוגיה פיזית של רשת? (2 נקודות)",
        options: [
          "א. את אופן ניהול ההרשאות.",
          "ב. את מבנה החיבורים בפועל בין הרכיבים.",
          "ג. את סוג השירות שמספק הענן.",
          "ד. את מחיר החיבור לאינטרנט."
        ],
        correct: 1,
        answerLetter: "ב",
        answerText: "ב. את מבנה החיבורים בפועל בין הרכיבים.",
        explain: "טופולוגיה פיזית מתארת כיצד הרכיבים והכבלים מחוברים ומסודרים בפועל בשטח (פרק 3, שקופית 3; פרק 4, שקופית 3)."
      },
      {
        num: 6,
        q: "מה מתארת טופולוגיה לוגית? (2 נקודות)",
        options: [
          "א. את דרך מעבר המידע ברשת.",
          "ב. רק את מיקום הכבלים.",
          "ג. את רמת הרשאות המשתמשים.",
          "ד. את המרחק בין הסניפים."
        ],
        correct: 0,
        answerLetter: "א",
        answerText: "א. את דרך מעבר המידע ברשת.",
        explain: "טופולוגיה לוגית מתארת את המסלול והאופן שבו המידע עובר וזורם ברשת בפועל בין התחנות, גם אם החיווט הפיזי נראה אחרת (פרק 3, שקופיות 20, 26)."
      },
      {
        num: 7,
        q: "ברשת כוכב התנתק הכבל המחבר תחנה אחת להתקן המרכזי. מה צפוי לקרות? (2 נקודות)",
        options: [
          "א. כל הרשת תפסיק לפעול.",
          "ב. התחנה שהתנתקה תיפגע, ושאר התחנות ימשיכו לפעול.",
          "ג. הרשת תהפוך לטבעת.",
          "ד. כל המידע יעבור דרך הענן."
        ],
        correct: 1,
        answerLetter: "ב",
        answerText: "ב. התחנה שהתנתקה תיפגע, ושאר התחנות ימשיכו לפעול.",
        explain: "בטופולוגיית כוכב (Star) כל תחנה מחוברת בכבל נפרד למתג המרכזי. לכן קריעת כבל של תחנה אחת מבודדת רק אותה ואינה פוגעת בשאר התחנות (פרק 3, שקופיות 10, 12)."
      },
      {
        num: 8,
        q: "מהו היתרון המרכזי של טופולוגיית סריג מבחינת שרידות? (2 נקודות)",
        options: [
          "א. קו משותף יחיד לכולם.",
          "ב. אין צורך בחיבורים בין התחנות.",
          "ג. קיימים מסלולים חלופיים בין צמתים.",
          "ד. בכל מקרה נדרש שרת מרכזי."
        ],
        correct: 2,
        answerLetter: "ג",
        answerText: "ג. קיימים מסלולים חלופיים בין צמתים.",
        explain: "בטופולוגיית סריג (Mesh) קיימים מספר קישורים בין הצמתים (יתירות / Redundancy), כך שאם קישור אחד נופל קיים מסלול חלופי להעברת המידע (פרק 3, שקופיות 18–19)."
      },
      {
        num: 9,
        q: "מה מאפיין רשת שרת־לקוח? (2 נקודות)",
        options: [
          "א. אין מחשב שמספק שירות לאחרים.",
          "ב. כל התחנות שוות תפקיד לחלוטין.",
          "ג. השרת רק מבקש שירות מהלקוחות.",
          "ד. שרת מרכזי מספק שירותים ללקוחות."
        ],
        correct: 3,
        answerLetter: "ד",
        answerText: "ד. שרת מרכזי מספק שירותים ללקוחות.",
        explain: "במודל שרת־לקוח (Client/Server) קיימת חלוקת תפקידים ברורה: הלקוחות יוזמים בקשות והשרת המרכזי ממתין לבקשות, מעבד אותן ומספק שירות (פרק 4, שקופית 17)."
      },
      {
        num: 10,
        q: "מה מאפיין רשת שוויונית? (2 נקודות)",
        options: [
          "א. כל מחשב יכול גם לבקש וגם לשתף משאב.",
          "ב. יש תמיד שרת מרכזי יחיד.",
          "ג. אין אפשרות לשתף קבצים.",
          "ד. הרשת חייבת להיות מסוג WAN."
        ],
        correct: 0,
        answerLetter: "א",
        answerText: "א. כל מחשב יכול גם לבקש וגם לשתף משאב.",
        explain: "ברשת שוויונית (Peer-to-Peer / P2P) לכל עמית מעמד לוגי דומה וכל מחשב יכול לפעול גם כלקוח המבקש משאב וגם כשרת המשתף משאב (פרק 4, שקופית 6)."
      },
      {
        num: 11,
        q: "מהו יתרון אופייני של רשת שרת־לקוח? (2 נקודות)",
        options: [
          "א. היעדר צורך בניהול משתמשים.",
          "ב. ניהול מרכזי של משתמשים והרשאות.",
          "ג. אין עומס על השרת.",
          "ד. כל מחשב פועל כשרת עצמאי בלבד."
        ],
        correct: 1,
        answerLetter: "ב",
        answerText: "ב. ניהול מרכזי של משתמשים והרשאות.",
        explain: "יתרון מרכזי של ארכיטקטורת Client/Server בארגון הוא היכולת לנהל משתמשים, הרשאות, מדיניות אבטחה וגיבויים במקום מרכזי אחד (פרק 4, שקופיות 21–22)."
      },
      {
        num: 12,
        q: "איזה פתרון מתאים במיוחד לקבוצה קטנה המעוניינת לשתף קבצים ישירות, בלי שרת ייעודי? (2 נקודות)",
        options: [
          "א. שרת־לקוח עם שרת מרכזי.",
          "ב. WAN בהכרח.",
          "ג. רשת שוויונית.",
          "ד. ענן ציבורי בהכרח."
        ],
        correct: 2,
        answerLetter: "ג",
        answerText: "ג. רשת שוויונית.",
        explain: "רשת שוויונית (P2P) מתאימה במיוחד לקבוצה קטנה שרוצה שיתוף קבצים פשוט וזול ישירות בין העמדות ללא הקמת ותחזוקת שרת מרכזי ייעודי (פרק 4, שקופיות 9, 24–25)."
      }
    ],

    partB: [
      {
        num: 13,
        pts: 6,
        q: "13. הסבירו כיצד רשת של חברה יכולה להיות גם LAN וגם Intranet. ציינו מה מתאר כל אחד מהמושגים ותנו דוגמה. (6 נקודות)",
        keyTerms: ["מאפיינים שונים (לא סותרים)", "LAN = היקף גאוגרפי מקומי", "Intranet = זהות משתמשים והרשאות לעובדים", "דוגמה: משרד + פורטל פנימי"],
        modelAnswer: "רשת של חברה יכולה להיות גם LAN וגם Intranet בו־זמנית משום שכל מושג מסווג את הרשת לפי מאפיין אחר, והם אינם סותרים זה את זה:\n• LAN (Local Area Network) מתאר את ההיקף הגאוגרפי והתשתית המקומית — רשת המחברת מחשבים, מתג (Switch), מדפסות ושרתים בשטח מוגבל כגון משרד או בניין אחד.\n• Intranet מתאר את זהות המשתמשים, מטרת השירות והרשאות הגישה — מערכת שירותים פנים־ארגונית פרטית הפתוחה לעובדי הארגון המורשים בלבד.\n• דוגמה: מחשבי העובדים במשרד החברה מחוברים למתג מקומי בקומה (ולכן פיזית זו רשת LAN), ודרכה העובדים נכנסים לפורטל נהלים פנימי או למערכת נוכחות שרק עובדי החברה מורשים לגשת אליה (ולכן מבחינת השירות וההרשאות זהו Intranet)."
      },
      {
        num: 14,
        pts: 6,
        q: "14. השוו בין ענן ציבורי, ענן פרטי וענן משולב. הסבירו למי מיועד כל מודל ותנו דוגמה למצב שבו מתאים לבחור בו. (6 נקודות)",
        keyTerms: ["Public Cloud (ספק חיצוני לקהל רחב)", "Private Cloud (בלעדי לארגון אחד)", "Hybrid Cloud (שילוב תפעולי פרטי + ציבורי)", "דוגמה לכל מודל"],
        modelAnswer: "• ענן ציבורי (Public Cloud): תשתית ענן המופעלת בידי ספק חיצוני (כגון AWS או Azure) ומוצעת לקהל לקוחות רחב החולקים תשתית פיזית עם בידוד לוגי ותשלום לפי שימוש. מיועד לעסקים וסטארט־אפים שרוצים הקמה מהירה וגמישות בלי לרכוש חומרה (למשל השקת אפליקציה חדשה).\n• ענן פרטי (Private Cloud): סביבת ענן המיועדת לשימוש בלעדי של ארגון אחד בלבד (בחדר השרתים של הארגון או אצל ספק ייעודי). מיועד לארגונים בעלי דרישות סודיות, אבטחה ורגולציה מחמירות (למשל בנק, בית חולים או גוף ביטחוני).\n• ענן משולב (Hybrid Cloud): חיבור תפעולי בין ענן פרטי לענן ציבורי המאפשר תיאום ותנועת מידע ויישומים ביניהם. מתאים לחברה ששומרת מידע רגיש בענן פרטי, אך מפעילה את אתר ה־Web החיצוני בענן ציבורי או מרחיבה אליו כוח עיבוד בזמני עומס."
      },
      {
        num: 15,
        pts: 6,
        q: "15. השוו בין טופולוגיית אפיק לטופולוגיית כוכב מבחינת מבנה החיבורים, השפעת תקלה בקישור וקלות הרחבת הרשת. (6 נקודות)",
        keyTerms: ["Bus = כבל שדרה משותף (Backbone)", "Star = כבל נפרד למתג מרכזי", "בידוד תקלת כבל בכוכב לעומת השבתת שדרה באפיק", "הרחבה קלה בכוכב (Ports / Extended Star)"],
        modelAnswer: "• מבנה החיבורים: בטופולוגיית אפיק (Bus) כל התחנות מחוברות לכבל שדרה מרכזי משותף אחד (Backbone) וחולקות את אותו תווך שידור. בטופולוגיית כוכב (Star) כל תחנה מחוברת בכבל נפרד וייעודי אל התקן מרכזי (מתג — Switch).\n• השפעת תקלה בקישור: באפיק (Bus), קריעה בכבל השדרה המרכזי משביתה או מפצלת את הרשת כולה וקשה לאתר את מיקום התקלה. בכוכב (Star), קריעת כבל של תחנה אחת פוגעת אך ורק באותה תחנה ושאר הרשת ממשיכה לפעול כרגיל (אך תקלה במתג המרכזי תשבית את כל התחנות המחוברות אליו).\n• קלות הרחבת הרשת: באפיק ההרחבה קשה ופוגעת בביצועים (מגבירה התנגשויות — Collisions). בכוכב ההרחבה קלה ופשוטה מאוד — מחברים כבל חדש לפורט פנוי במתג או מוסיפים מתג נוסף (Extended Star)."
      },
      {
        num: 16,
        pts: 6,
        q: "16. השוו בין טופולוגיית כוכב לטופולוגיית סריג מבחינת מסלולים חלופיים, עלות ומורכבות. הסבירו מתי כדאי לבחור בכל אחת. (6 נקודות)",
        keyTerms: ["כוכב = מסלול יחיד למתג", "סריג (Mesh) = יתירות ומסלולים חלופיים", "עלות ומורכבות גבוהה בסריג n(n-1)/2", "כוכב ל־LAN מקומי / סריג ל־WAN וליבה קריטית"],
        modelAnswer: "• מסלולים חלופיים (שרידות): בטופולוגיית כוכב (Star) אין מסלולים חלופיים — לכל תחנה קישור יחיד למתג המרכזי. בטופולוגיית סריג (Mesh) קיימים מספר קישורים בין הצמתים (יתירות — Redundancy), כך שבעת נפילת קישור קיים מסלול חלופי והתקשורת נמשכת.\n• עלות ומורכבות: טופולוגיית כוכב היא זולה, פשוטה להתקנה וקלה לתחזוקה. טופולוגיית סריג היא יקרה ומורכבת הרבה יותר לתכנון ולניהול משום שהיא דורשת קישורים וממשקים רבים (בסריג מלא: n(n-1)/2 קישורים).\n• מתי כדאי לבחור בכל אחת: בכוכב (Star) נבחר עבור רשתות מקומיות (LAN) בתוך משרד, כיתה או קומה. בסריג (Mesh) נבחר עבור קישורי WAN וליבה בין נתבים או סניפים קריטיים שבהם זמינות רציפה ושרידות מפני תקלות הן קריטיות."
      },
      {
        num: 17,
        pts: 6,
        q: "17. השוו בין רשת שוויונית לרשת שרת־לקוח מבחינת חלוקת התפקידים, ניהול המשתמשים, יתרונות וחסרונות. (6 נקודות)",
        keyTerms: ["P2P = עמיתים שווים (גם לקוח וגם שרת)", "Client/Server = שרת מספק ולקוח מבקש", "ניהול מבוזר מול ניהול מרכזי", "SPOF / Bottleneck מול זמינות עמית"],
        modelAnswer: "• חלוקת התפקידים: ברשת שוויונית (Peer-to-Peer / P2P) אין שרת מרכזי מחייב — כל עמית (Peer) יכול לפעול גם כלקוח המבקש משאב וגם כשרת המשתף משאב. ברשת שרת־לקוח (Client/Server) קיימת הפרדה ברורה: הלקוחות יוזמים בקשות והשרת המרכזי מעבד ומספק שירותים.\n• ניהול המשתמשים: ב־P2P הניהול, ההרשאות והגיבוי הם מבוזרים ובאחריות כל עמית בנפרד. ב־Client/Server הניהול הוא מרכזי — משתמשים, הרשאות, אבטחה וגיבויים מנוהלים במקום אחד.\n• יתרונות וחסרונות: ב־P2P היתרון הוא עלות נמוכה, הקמה פשוטה בקבוצה קטנה וחלוקת עומס ללא תלות בשרת יחיד; החיסרון הוא אבטחה וגיבוי לא אחידים וחוסר זמינות אם העמית המחזיק בקובץ כבוי. ב־Client/Server היתרון הוא ניהול הרשאות, אבטחה וגיבוי מרכזיים והתאמה לארגונים גדולים; החיסרון הוא עלות גבוהה ותלות בשרת המרכזי (נקודת כשל יחידה — Single Point of Failure וצוואר בקבוק — Bottleneck)."
      },
      {
        num: 18,
        pts: 6,
        q: "18. הסבירו את מחזור הבקשה והתגובה ברשת שרת־לקוח: מה עושה הלקוח, מה עושה השרת, וכיצד חוזרת התשובה? (6 נקודות)",
        keyTerms: ["שרת מאזין ב־IP+Port (bind/listen)", "לקוח יוזם חיבור ושולח Request", "שרת מעבד את הבקשה", "שרת מחזיר Response ללקוח"],
        modelAnswer: "מחזור הבקשה והתגובה (Request/Response) ברשת שרת־לקוח פועל כך:\n1. צד השרת (המתנה): תהליך השרת פועל ברקע, משייך את השקע (Socket) שלו לכתובת IP ולמספר Port מוגדרים (bind), וממתין לבקשות נכנסות.\n2. צד הלקוח (ייזום ושליחת Request): תהליך הלקוח (כגון דפדפן) יוזם חיבור (connect) אל כתובת ה־IP וה־Port של השרת, ושולח הודעת בקשה (Request) לקבלת מידע או שירות.\n3. עיבוד בשרת: השרת מקבל את הבקשה, בודק הרשאות, מפעיל את הלוגיקה או שולף את המידע הנדרש ממסד הנתונים / מערכת הקבצים.\n4. החזרת התגובה (Response): השרת בונה הודעת תגובה (Response) ושולח אותה חזרה דרך הרשת אל כתובת ה־IP וה־Port של הלקוח שביקש אותה, והלקוח מציג את התוצאה למשתמש."
      }
    ],

    partC: [
      {
        letter: "א",
        pts: 5,
        q: "א. סווגו את הרשת שבתוך המשרד הראשי ואת הקישורים שבין האתרים. הסבירו על סמך איזה מאפיין ביצעתם את הסיווג. (5 נקודות)",
        modelAnswer: "• הרשת בתוך המשרד הראשי (HQ - Main Site): רשת מקומית — LAN (Local Area Network), משום שהיא מחברת את תחנות הקצה (PC-H1, PC-H2, PC-H3) ושרת הקבצים (File Server) באמצעות מתג מקומי (S1) בתוך אתר פיזי מצומצם אחד.\n• הקישורים בין שלושת האתרים (בין הנתבים R1, R2, R3): רשת רחבת־היקף — WAN (Wide Area Network), משום שהם מחברים בין רשתות מקומיות של סניפים מרוחקים גאוגרפית.\n• המאפיין שלפיו בוצע הסיווג: היקף גאוגרפי ותפעולי (תקשורת פנימית בתוך אתר אחד לעומת קישור בין אתרים מרוחקים; ובנוסף קיים חיבור PAN אישי ב־Bluetooth בין הטלפון לאוזנייה של העובד)."
      },
      {
        letter: "ב",
        pts: 5,
        q: "ב. זהו את הטופולוגיה הפיזית בכל אחד משלושת האתרים. מה משותף למבנה החיבורים שלהם? (5 נקודות)",
        modelAnswer: "• הטופולוגיה הפיזית בכל אחד משלושת האתרים (HQ, North Branch, South Branch) היא טופולוגיית כוכב (Star Topology).\n• המשותף למבנה החיבורים שלהם: בכל אתר קיים התקן מרכזי אחד — מתג (S1 במשרד הראשי, S2 בסניף הצפוני, ו־S3 בסניף הדרומי) — וכל המחשבים, השרת והנתב באותו אתר מחוברים אליו בקישור (כבל) פיזי נפרד וישיר."
      },
      {
        letter: "ג",
        pts: 5,
        q: "ג. במשרד הראשי נקרע הכבל של PC-H1. בהמשך מתקלקל ההתקן המרכזי S1. הסבירו את ההבדל בהשפעת שני הכשלים. (5 נקודות)",
        modelAnswer: "• קריעת הכבל של PC-H1: מאחר שהמשרד הראשי בנוי בטופולוגיית כוכב (Star), לכל מחשב כבל נפרד למתג S1. לכן רק מחשב PC-H1 יתנתק מהרשת, ואילו שאר המחשבים (PC-H2, PC-H3), שרת הקבצים (File Server) והנתב (R1) ימשיכו לפעול כרגיל (בידוד תקלות).\n• התקלקלות ההתקן המרכזי S1: המתג S1 הוא נקודת כשל מרכזית (Single Point of Failure) של רשת הכוכב במשרד הראשי. כאשר S1 מתקלקל, כל הרשת המקומית במשרד הראשי מושבתת — כל התחנות מאבדות את היכולת לתקשר זו עם זו, עם שרת הקבצים ועם הנתב R1."
      },
      {
        letter: "ד",
        pts: 5,
        q: "ד. הקישור הישיר בין R1 ל־R2 נפל. האם קיים מסלול חלופי בין המשרד הראשי לסניף הצפוני? ציינו את המסלול והסבירו איזו תכונה של הטופולוגיה מאפשרת זאת. (5 נקודות)",
        modelAnswer: "• כן, קיים מסלול חלופי פעיל בין המשרד הראשי לסניף הצפוני.\n• המסלול החלופי הוא: מנתב המשרד הראשי R1 ← דרך קישור ה־WAN אל נתב הסניף הדרומי R3 ← וממנו דרך קישור ה־WAN אל נתב הסניף הצפוני R2 (כלומר: R1 → R3 → R2).\n• התכונה המאפשרת זאת: שלושת הנתבים (R1, R2, R3) מחוברים ביניהם בטופולוגיית סריג (Mesh), המעניקה יתירות (Redundancy) ושרידות גבוהה באמצעות קיום מסלולים חלופיים בין הצמתים."
      },
      {
        letter: "ה",
        pts: 5,
        q: "ה. איזה שירות בתרחיש מתאים ל־Intranet ואיזה מתאים ל־Extranet? הסבירו מי רשאי להשתמש בכל אחד. (5 נקודות)",
        modelAnswer: "• שירות המתאים ל־Intranet: שרת הקבצים הפנימי (File Server) במשרד הראשי — מערכת פנימית של הארגון שרשאים להשתמש בה עובדי החברה ומשתמשים פנימיים מורשים בלבד.\n• שירות המתאים ל־Extranet: פורטל הספקים הייעודי (Extranet Portal) — הרחבה מבוקרת ומאובטחת של שירותי הארגון שרשאי להשתמש בה גורם חיצוני מורשה בלבד (הספק המורשה — Authorized Supplier), שמקבל גישה מוגבלת רק לפורטל זה ללא גישה לשרת הקבצים הפנימי."
      },
      {
        letter: "ו",
        pts: 5,
        q: "ו. הבחינו בין שירות הדואר לבין המכונה הווירטואלית השכורה מבחינת SaaS ו־IaaS. מי אחראי בדרך כלל לניהול מערכת ההפעלה בכל שירות? (5 נקודות)",
        modelAnswer: "• שירות הדואר בענן הציבורי (Mail Service) הוא SaaS (Software as a Service — תוכנה כשירות): הלקוח משתמש ביישום דואר מוכן, וספק הענן הוא האחראי לניהול כל השכבות כולל מערכת ההפעלה, השרתים והיישום.\n• המכונה הווירטואלית השכורה (Virtual Machine) היא IaaS (Infrastructure as a Service — תשתית כשירות): ספק הענן מספק את משאבי התשתית הווירטואליים (מעבד, זיכרון, אחסון ורשת), ואילו הלקוח (החברה השוכרת) הוא האחראי להתקנה, לעדכון ולניהול של מערכת ההפעלה והיישומים שעליה."
      },
      {
        letter: "ז",
        pts: 5,
        q: "ז. עובדי החברה משתמשים בשרת הקבצים, ובמקביל PC-H1 ו־PC-H2 משתפים קבצים ישירות. אילו שתי ארכיטקטורות פועלות כאן? הסבירו כיצד הן מתקיימות יחד. (5 נקודות)",
        modelAnswer: "• שתי הארכיטקטורות הפועלות כאן הן: (1) ארכיטקטורת שרת־לקוח (Client/Server) מול שרת הקבצים המרכזי (File Server), ו־(2) ארכיטקטורת עמית־לעמית / רשת שוויונית (Peer-to-Peer / P2P) בשיתוף הקבצים הישיר בין PC-H1 ל־PC-H2 (ביחד זוהי סביבה היברידית).\n• כיצד הן מתקיימות יחד: 'לקוח' ו'שרת' הם תפקידים של תהליכי תוכנה ולא סוג קבוע של חומרה, וארכיטקטורה (חלוקת תפקידים) נפרדת מהטופולוגיה הפיזית. לכן על גבי אותה רשת LAN פיזית, PC-H1 ו־PC-H2 מריצים במקביל תהליך לקוח הפונה לשרת הקבצים המרכזי, ותהליך עמית (P2P) המשתף קבצים ישירות ביניהם."
      },
      {
        letter: "ח",
        pts: 5,
        q: "ח. החברה רוצה להרחיב שירות חדש למשתמשים רבים, עם הרשאות וניהול מרכזי. באיזו ארכיטקטורה תבחרו, ומדוע? ציינו יתרון אחד וחיסרון אחד של הבחירה. (5 נקודות)",
        modelAnswer: "• הארכיטקטורה שנבחר: ארכיטקטורת שרת־לקוח (Client/Server).\n• מדוע: משום שהשירות מיועד למשתמשים רבים ודורש ניהול מרכזי, אכיפת הרשאות אחידה, אבטחת מידע וגיבוי מסודר — דרישות שניתן ליישם ביעילות רק מול שרת מרכזי.\n• יתרון אחד: ניהול מרכזי ואחיד של משתמשים, הרשאות וגיבויים במקום אחד.\n• חיסרון אחד: תלות בשרת המרכזי שעלול להוות נקודת כשל יחידה (Single Point of Failure) או צוואר בקבוק (Bottleneck) בעומס גבוה, לצד עלות הקמה ותחזוקה גבוהה יותר."
      }
    ]
  }
};

// ============================================================================
// PERSISTENCE HELPERS
// ============================================================================
window.saveNetworksHwState = function () {
  localStorage.setItem("net_student_name", NETWORKS_STATE.studentName);
  localStorage.setItem("net_student_class", NETWORKS_STATE.studentClass);
  localStorage.setItem("net_student_date", NETWORKS_STATE.studentDate);
  localStorage.setItem("net_partA_picks", JSON.stringify(NETWORKS_STATE.partAPicks));
  localStorage.setItem("net_partB_text", JSON.stringify(NETWORKS_STATE.partBText));
  localStorage.setItem("net_partC_text", JSON.stringify(NETWORKS_STATE.partCText));

  fetch("/api/networks/homework", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      networks_hw: {
        studentName: NETWORKS_STATE.studentName,
        studentClass: NETWORKS_STATE.studentClass,
        studentDate: NETWORKS_STATE.studentDate,
        partAPicks: NETWORKS_STATE.partAPicks,
        partBText: NETWORKS_STATE.partBText,
        partCText: NETWORKS_STATE.partCText
      }
    })
  }).catch(() => {});
};

window.pickNetChapterQ = function (qId, optIdx, correctIdx) {
  NETWORKS_STATE.chQuizPicks[qId] = optIdx;
  localStorage.setItem("net_ch_quiz_picks", JSON.stringify(NETWORKS_STATE.chQuizPicks));
  if (optIdx === correctIdx && window.VISUAL_LABS) {
    VISUAL_LABS.awardLab("net_q_" + qId, 20);
  }
  renderMain();
};

// ============================================================================
// 0. FAST EXAM PREP — LESSONS 8, 7, 6 & 5 (שאלון 714913)
// ============================================================================
window.NETWORKS_STATE.osiMatchRevealed = window.NETWORKS_STATE.osiMatchRevealed || {};
window.NETWORKS_STATE.mediaMatchRevealed = window.NETWORKS_STATE.mediaMatchRevealed || {};
window.NETWORKS_STATE.macAccessMatchRevealed = window.NETWORKS_STATE.macAccessMatchRevealed || {};
window.NETWORKS_STATE.devicesMatchRevealed = window.NETWORKS_STATE.devicesMatchRevealed || {};

window.toggleOsiMatchReveal = function (idx) {
  window.NETWORKS_STATE.osiMatchRevealed[idx] = !window.NETWORKS_STATE.osiMatchRevealed[idx];
  renderMain();
};

window.revealAllOsiMatch = function (val) {
  [0, 1, 2, 3, 4, 5].forEach(i => { window.NETWORKS_STATE.osiMatchRevealed[i] = val; });
  renderMain();
};

window.toggleMediaMatchReveal = function (idx) {
  window.NETWORKS_STATE.mediaMatchRevealed[idx] = !window.NETWORKS_STATE.mediaMatchRevealed[idx];
  renderMain();
};

window.revealAllMediaMatch = function (val) {
  [0, 1, 2, 3, 4, 5].forEach(i => { window.NETWORKS_STATE.mediaMatchRevealed[i] = val; });
  renderMain();
};

window.toggleMacAccessMatchReveal = function (idx) {
  window.NETWORKS_STATE.macAccessMatchRevealed[idx] = !window.NETWORKS_STATE.macAccessMatchRevealed[idx];
  renderMain();
};

window.revealAllMacAccessMatch = function (val) {
  [0, 1, 2, 3, 4, 5].forEach(i => { window.NETWORKS_STATE.macAccessMatchRevealed[i] = val; });
  renderMain();
};

window.toggleDevicesMatchReveal = function (idx) {
  window.NETWORKS_STATE.devicesMatchRevealed[idx] = !window.NETWORKS_STATE.devicesMatchRevealed[idx];
  renderMain();
};

window.revealAllDevicesMatch = function (val) {
  [0, 1, 2, 3, 4, 5].forEach(i => { window.NETWORKS_STATE.devicesMatchRevealed[i] = val; });
  renderMain();
};

window.renderOsiQuickExamPrep = function (root) {
  const prepCh = window.NETWORKS_STATE.examPrepChapter || "8";
  const switcherBarHtml = `
    <div class="hero-tabs-bar no-print" role="tablist" style="margin-top:16px;">
      <button type="button" class="hero-tab-btn ${prepCh === '8' ? 'active' : ''}" onclick="NETWORKS_STATE.examPrepChapter='8'; renderMain();">
        ⚡ פרק 8: ציוד תקשורת (Switch/VLAN/Trunk/DTP • Router • ACL • 71 שקופיות • חדש!)
      </button>
      <button type="button" class="hero-tab-btn ${prepCh === '7' ? 'active' : ''}" onclick="NETWORKS_STATE.examPrepChapter='7'; renderMain();">
        ⚡ פרק 7: שיטות גישה לתווך (Ethernet · CSMA/CD · Token Ring • 41 שקופיות)
      </button>
      <button type="button" class="hero-tab-btn ${prepCh === '6' ? 'active' : ''}" onclick="NETWORKS_STATE.examPrepChapter='6'; renderMain();">
        ⚡ פרק 6: סוגי תווך ותקשורת פיזית (57 שקופיות)
      </button>
      <button type="button" class="hero-tab-btn ${prepCh === '5' ? 'active' : ''}" onclick="NETWORKS_STATE.examPrepChapter='5'; renderMain();">
        ⚡ פרק 5: מודל ה־OSI ומודל השכבות (53 שקופיות)
      </button>
    </div>
  `;

  if (prepCh === "8") {
    const qs8 = window.NETWORKS_DATA.chapterQuestions["8"] || [];
    const picks = NETWORKS_STATE.chQuizPicks || {};
    const ch8 = window.NETWORKS_DATA.chapters.find(c => c.num === "8");

    const devicesSpeedMatches = [
      { action: "1. כרטיס רשת (NIC) קולט מסגרת ל־MAC שלו אך בדיקת FCS נכשלה (שאלה 1 בדף עבודה!)", layer: "משליך את המסגרת מיד (לא שולח ARP!)", badge: "שקופית 7 • הערת המרצה", color: "#e11d48" },
      { action: "2. מה ההבדל בין Access Port לבין Trunk Port? (שאלת מבחן 2025!)", layer: "Access = VLAN אחד (למחשב) • Trunk = כמה VLANs (בין מתגים)", badge: "תג 802.1Q בן 4 בתים", color: "#0284c7" },
      { action: "3. שני מתגי Cisco מוגדרים ב־dynamic auto משני הצדדים (DTP)", layer: "לא נוצר Trunk — כי אף צד אינו יוזם!", badge: "desirable + auto = Trunk", color: "#d97706" },
      { action: "4. היכן מתווסף תג IEEE 802.1Q במסגרת ומה הוא משנה?", layer: "4 בתים בין Source MAC לשדה סוג המידע (לא משנה Dest MAC!)", badge: "שקופית 30", color: "#0d9488" },
      { action: "5. מסכת התאמה (Wildcard Mask) 0.0.0.255 מול 0.0.0.0 (host)", layer: "0 = חייב להתאים • 255/1 = מותר להיות שונה", badge: "0.0.0.255 = רשת /24", color: "#7c3aed" },
      { action: "6. חסימת TFTP (מבחן 2025!) מ־192.168.10.1 אל 172.16.8.1", layer: "access-list 100 deny udp host 192.168.10.1 host 172.16.8.1 eq 69", badge: "TFTP = UDP / 69", color: "#0284c7" }
    ];

    const devicesGoldenTraps = [
      "<strong>מלכודת דף העבודה (שאלה 1 — הערת המרצה דורון!) — מסגרת פגומה בכרטיס הרשת (<code>NIC</code>, שקופית 7):</strong><br/>גם אם כתובת ה־<code>MAC</code> של היעד מתאימה בדיוק למחשב, אם בדיקת התקינות (<code>FCS</code>) נכשלה — <strong>כרטיס הרשת משליך את המסגרת מיד</strong> (לא מעביר למערכת ההפעלה ולא שולח <code>ARP</code>!).",
      "<strong><code>ARP</code> לעומת <code>Flooding</code> (שקופית 21 — שאלה 6 בדף העבודה):</strong><br/><strong><code>ARP</code></strong> = <strong>המחשב</strong> מחפש כתובת <code>MAC</code> לפי <code>IP</code> באותה רשת (באמצעות <code>Broadcast</code>). <strong><code>Flooding</code></strong> = <strong>המתג</strong> מפיץ מסגרת לכל היציאות הפעילות <strong>באותו <code>VLAN</code> בלבד (חוץ מיציאת הכניסה)</strong> כשיציאת היעד לא נמצאת בטבלת ה־<code>MAC</code>!",
      "<strong>מתג לומד מהמקור ומעביר לפי היעד + הפרדת <code>VLAN</code> (שקופיות 14–19):</strong><br/>כל <code>VLAN</code> הוא תחום שידור נפרד! מסגרת שנכנסת ביציאה 2 של <code>VLAN 10</code> ליעד לא מוכר תופץ רק לשאר יציאות <code>VLAN 10</code> (ולא ל־<code>VLAN 20</code>!). כדי לתקשר בין <code>VLAN 10</code> ל־<code>VLAN 20</code> חובה <strong>נתב או מתג שכבה 3</strong>.",
      "<strong>תג <code>IEEE 802.1Q</code> ו־<code>DTP</code> בין מתגים (שקופיות 29–32, מבחנים 2025–2026):</strong><br/>בקישור <code>Trunk</code> מתווסף <strong>תג בן 4 בתים בין כתובת ה־<code>MAC</code> של המקור לבין שדה סוג המידע</strong> — התג מזהה את ה־<code>VLAN</code> בלבד ו<strong>אינו משנה את כתובת היעד</strong>! ב־<code>DTP</code>: <code>dynamic auto + dynamic auto</code> = <strong>לא נוצר <code>Trunk</code></strong> (אף צד לא יוזם); <code>dynamic desirable + dynamic auto</code> = <strong>נוצר <code>Trunk</code></strong>.",
      "<strong>פקודות <code>Cisco IOS</code> ובדיקת מתג (שקופיות 35–43, מבחן 2026 שאלה 27!):</strong><br/>למחשב קצה מגדירים <code>switchport mode access</code> + <code>switchport access vlan 620</code>; בין מתגים מגדירים <code>switchport mode trunk</code>. <strong>שתי פקודות הבדיקה</strong>: <code>show vlan brief</code> (שיוך יציאות <code>Access</code>) ו־<code>show interfaces trunk</code> (קישורי <code>Trunk</code> ורשתות מותרות).",
      "<strong><code>ACL</code>: עיקרון <code>First Match Wins</code> + <code>Implicit Deny</code> + שיוך לממשק (שקופיות 49–56):</strong><br/>הנתב בודק כללים <strong>מלמעלה למטה ועוצר בהתאמה הראשונה</strong> (אם כלל 1 הוא <code>permit ip any any</code> וכלל 2 הוא <code>deny</code> — הכל מאושר!). בסוף כל רשימה יש <strong>חסימה משתמעת (<code>Implicit Deny</code>)</strong>. ויצירת רשימה אינה פועלת עד שמשייכים לממשק ולכיוון (<code>ip access-group NAME in/out</code>)!",
      "<strong><code>Standard ACL</code> מול <code>Extended ACL</code> ומסכת התאמה (<code>Wildcard Mask</code>, שקופיות 53, 57–59):</strong><br/><code>Standard ACL</code> בודקת <strong>מקור בלבד</strong>; <code>Extended ACL</code> בודקת <strong>מקור, יעד, פרוטוקול ופורט</strong>. במסכת ההתאמה: <strong><code>0</code> = חייב להתאים</strong>, <strong><code>1 / 255</code> = מותר להיות שונה</strong> (<code>192.168.10.0 0.0.0.255</code> = כל רשת <code>192.168.10.0/24</code>; <code>0.0.0.0</code> = <code>host</code> יחיד).",
      "<strong>3 פקודות <code>ACL</code> ממבחן מה״ט 2025 (שקופיות 61–69):</strong><br/>(1) <strong>SQL</strong>: <code>permit tcp 172.16.4.0 0.0.0.255 host 172.16.3.5 eq 1433</code> + <code>deny ip any any</code> | (2) <strong>HTTP</strong>: <code>access-list 110 deny tcp 172.16.1.0 0.0.0.255 172.16.3.3 0.0.0.0 eq 80</code> + <code>permit ip any any</code> | (3) <strong><code>TFTP</code> (<code>UDP/69</code> — בשונה מ־<code>FTP</code> שהוא <code>TCP</code>!)</strong>: <code>access-list 100 deny udp host 192.168.10.1 host 172.16.8.1 eq 69</code> (שימו לב לסדר: מקור ראשון, יעד שני!)."
    ];

    root.innerHTML = `
      <div class="deck-stage-block">
        <div class="stage-hero-banner">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px;">
            <div>
              <span class="stage-kicker">שלב 01 • הכנה מהירה לבחינה • מצגת שיעור 8 של דורון קימיה (71 שקופיות • חדש!)</span>
              <h1 class="stage-main-title">ציוד תקשורת: NIC · Hub · Switch/VLAN/Trunk · Router · ACL</h1>
              <p class="stage-main-lead">שליף מלא של כל 71 השקופיות בשיעור 8 + חיבור ישיר לדף העבודה החדש (28 שאלות ברמת קושי גבוהה): כרטיס רשת ו־FCS, מודם מול נתב, מתג וטבלת MAC, ARP מול Flooding, VLAN/Access/Trunk/802.1Q/DTP, ניתוב ו־ACL (שאלות מבחני מה״ט 2025–2026).</p>
            </div>
            <div class="no-print" style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="hdr-btn" style="background:#0d9488; border-color:#2dd4bf;" onclick="go('net-hw-8')">📝 לדף העבודה של פרק 8 (28 שאלות)</button>
              <button type="button" class="hdr-btn" style="background:#0284c7; border-color:#38bdf8;" onclick="window.print()">🖨️ הדפס שליף</button>
              <a href="${ch8.pdfPath}" target="_blank" rel="noopener noreferrer" class="hdr-btn">📊 מצגת שיעור 8 (PDF) ↗</a>
            </div>
          </div>

          <div class="hero-metrics-grid">
            <div>
              <div style="font-size:1.35rem; font-weight:800; color:#38bdf8;">NIC • Hub • Switch</div>
              <div style="font-size:0.8rem; color:#cbd5e1;">FCS משליך פגומה • לומד ממקור • Flooding ב־VLAN</div>
            </div>
            <div>
              <div style="font-size:1.35rem; font-weight:800; color:#2dd4bf;">VLAN • 802.1Q • DTP</div>
              <div style="font-size:0.8rem; color:#cbd5e1;">תג 4B בין Src MAC לסוג • auto+auto ≠ Trunk</div>
            </div>
            <div>
              <div style="font-size:1.35rem; font-weight:800; color:#fbbf24;">Router & Next Hop</div>
              <div style="font-size:0.8rem; color:#cbd5e1;">מסיר מסגרת MAC ויוצר חדשה • IP נשאר קבוע</div>
            </div>
            <div>
              <div style="font-size:1.35rem; font-weight:800; color:#f472b6;">Extended ACL & Wildcard</div>
              <div style="font-size:0.8rem; color:#cbd5e1;">First Match • Implicit Deny • TFTP = UDP/69</div>
            </div>
          </div>

          ${switcherBarHtml}
        </div>

        <h3 style="font-size:1.15rem; color:var(--navy-900); margin-bottom:12px;">אינפוגרפיקת 4 עמודי התווך של פרק 8 בבחינה:</h3>
        <div class="pipeline-grid">
          <div class="pipeline-node" style="border-top-color:#0284c7;">
            <span class="pipeline-step-num">מוקד 01 • NIC, מודם, Hub ומתג</span>
            <div class="pipeline-title">FCS, MAC Table, Flooding ו־ARP</div>
            <p class="pipeline-desc"><strong>NIC</strong> משליך מסגרת שנכשלה ב־<strong>FCS</strong>. <strong>מודם</strong> מתאים אותות לספק. <strong>מתג</strong> לומד מ־<strong>Source MAC</strong> ומעביר לפי <strong>Dest MAC</strong>; יעד לא מוכר מופץ (<strong>Flooding</strong>) רק בתוך אותו <strong>VLAN</strong> חוץ מיציאת הכניסה.</p>
          </div>
          <div class="pipeline-node" style="border-top-color:#0d9488;">
            <span class="pipeline-step-num" style="color:#0d9488; background:#ccfbf1;">מוקד 02 • VLAN, Trunk ו־DTP</span>
            <div class="pipeline-title">Access מול Trunk ותג 802.1Q</div>
            <p class="pipeline-desc">כל <strong>VLAN</strong> = תחום שידור נפרד (בין VLANים נדרש נתב/שכבה 3). <strong>Access</strong> = VLAN אחד; <strong>Trunk</strong> = כמה VLANים עם <strong>תג 802.1Q בן 4B</strong> בין Source MAC ל־Type. ב־<strong>DTP</strong>: <code>desirable+auto</code> = Trunk; <code>auto+auto</code> = לא נוצר!</p>
          </div>
          <div class="pipeline-node" style="border-top-color:#d97706;">
            <span class="pipeline-step-num" style="color:#b45309; background:#fef3c7;">מוקד 03 • נתב וטבלת ניתוב</span>
            <div class="pipeline-title">רשת יעד (/24) ו־Next Hop</div>
            <p class="pipeline-desc"><strong>נתב (שכבה 3)</strong> מזהה את רשת היעד (למשל <code>192.168.20.0/24</code>), שולח ליציאה או ל־<strong>Next Hop</strong> (<code>10.0.0.2</code>), ויוצר <strong>מסגרת MAC חדשה</strong> לקישור הבא בעוד כתובות ה־<strong>IP</strong> נשארות זהות.</p>
          </div>
          <div class="pipeline-node" style="border-top-color:#e11d48;">
            <span class="pipeline-step-num" style="color:#be123c; background:#ffe4e6;">מוקד 04 • רשימות בקרת גישה ACL</span>
            <div class="pipeline-title">First Match, Wildcard ופורטים</div>
            <p class="pipeline-desc"><strong>Extended ACL</strong> בודקת מקור, יעד, פרוטוקול ופורט. נבדקת לפי סדר (<strong>First Match</strong>) עם <strong>Implicit Deny</strong> וחובה לשייך לממשק וכיוון (<code>in/out</code>). <strong>Wildcard</strong>: <code>0</code>=זהה, <code>255</code>=משתנה. <strong>SQL=TCP/1433, HTTP=TCP/80, TFTP=UDP/69</strong>!</p>
          </div>
        </div>

        ${renderDevicesSummaryTableHtml()}

        <div class="info-card" style="margin-bottom:20px;">
          <div class="info-card-head">
            <h3 style="font-size:1.08rem; color:var(--navy-900);">📌 8 שאלות החשיבה ומלכודות המבחן מתוך מצגת שיעור 8 (71 שקופיות)</h3>
            <span class="auth-badge" style="margin:0;">כולל שאלות מה״ט 2025–2026 והערת המרצה</span>
          </div>
          <div class="info-grid-2" style="margin-bottom:0;">
            ${devicesGoldenTraps.map(pt => `
              <div class="diamond-point-box">
                <span style="color:var(--primary); font-weight:900; font-size:1.05rem; margin-top:2px;">◆</span>
                <div style="font-size:0.9rem; line-height:1.65;">${pt}</div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="info-card" style="margin-bottom:20px;">
          <div class="info-card-head">
            <div>
              <h3 style="font-size:1.08rem; color:var(--navy-900);">⚡ אימון בזק לפרק 8: שלוף את התשובה המדויקת למבחן</h3>
              <p style="margin:3px 0 0; font-size:0.84rem; color:var(--muted);">לחץ על כל כרטיסייה כדי לחשוף את התשובה והנימוק למבחן</p>
            </div>
            <div class="no-print" style="display:flex; gap:6px;">
              <button type="button" class="v-btn primary" style="padding:5px 11px; font-size:0.8rem;" onclick="revealAllDevicesMatch(true)">חשוף הכל</button>
              <button type="button" class="v-btn" style="padding:5px 11px; font-size:0.8rem;" onclick="revealAllDevicesMatch(false)">הסתר לתרגול עצמי</button>
            </div>
          </div>
          <div class="info-grid-3" style="margin-bottom:0;">
            ${devicesSpeedMatches.map((m, idx) => {
              const rev = !!window.NETWORKS_STATE.devicesMatchRevealed[idx];
              return `
                <button
                  type="button"
                  onclick="toggleDevicesMatchReveal(${idx})"
                  style="cursor:pointer; width:100%; text-align:right; font-family:inherit; background:var(--card); border:1px solid ${rev ? m.color : 'var(--border)'}; border-top:4px solid ${m.color}; border-radius:8px; padding:14px 16px; transition:all 0.15s ease;"
                >
                  <div style="font-size:0.75rem; font-weight:800; color:var(--muted); margin-bottom:4px;">שאלת מפתח במבחן (לחץ להיפוך):</div>
                  <div style="font-weight:800; font-size:0.96rem; color:var(--text); margin-bottom:10px;">${m.action}</div>
                  ${rev ? `
                    <div style="padding:8px 10px; border-radius:6px; background:var(--green-soft); color:var(--green); font-weight:800; font-size:0.9rem; display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap;">
                      <span>✓ ${m.layer}</span>
                      <code style="font-size:0.75rem;">${m.badge}</code>
                    </div>
                  ` : `
                    <div style="padding:8px 10px; border-radius:6px; background:var(--subtle); color:var(--primary); font-weight:700; font-size:0.84rem; text-align:center;">
                      👁️ לחץ לחשיפת הפתרון
                    </div>
                  `}
                </button>
              `;
            }).join("")}
          </div>
        </div>

        <div class="info-card">
          <div class="info-card-head">
            <div>
              <h3 style="font-size:1.08rem; color:var(--navy-900);">🎯 מבחן דמה מהיר לפרק 8 — שאלות מה״ט 2025–2026 ושאלות המצגת (${qs8.length} שאלות)</h3>
              <p style="margin:3px 0 0; font-size:0.84rem; color:var(--muted);">בחר תשובה בכל שאלה — או עבור לדף העבודה המלא של המרצה (28 שאלות ברמת קושי גבוהה)</p>
            </div>
            <div class="no-print" style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="v-btn primary" onclick="go('net-hw-8')">📝 עבור לדף עבודה פרק 8 (28 שאלות)</button>
              <button type="button" class="v-btn" onclick="resetChapterQuiz('8')">איפוס תשובות</button>
            </div>
          </div>

          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(420px, 1fr)); gap:14px;">
            ${qs8.map((item, qIndex) => {
              const picked = picks[item.id];
              const hasPicked = picked !== undefined && picked !== null;
              return `
                <div class="tk-card" style="background:var(--card); border:1px solid var(--border);">
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                    <span class="lesson-step-badge">${escapeHtml(item.badge)}</span>
                    <span style="font-size:0.78rem; color:var(--muted); font-weight:700;">שאלה ${qIndex + 1}/${qs8.length}</span>
                  </div>
                  <div style="font-weight:700; font-size:0.96rem; margin-bottom:10px; color:var(--text);">${escapeHtml(item.q)}</div>
                  <div>
                    ${item.options.map((opt, idx) => {
                      let cls = "q-opt";
                      if (hasPicked) {
                        if (idx === item.correct) cls += " correct";
                        else if (idx === picked) cls += " wrong";
                      }
                      return `<button type="button" class="${cls}" style="padding:9px 12px; margin-bottom:6px; font-size:0.88rem;" onclick="pickNetChapterQ('${item.id}', ${idx}, ${item.correct})">${escapeHtml(opt)}</button>`;
                    }).join("")}
                  </div>
                  ${hasPicked ? `
                    <div class="quiz-explain-box">
                      <strong>הסבר למבחן:</strong> ${escapeHtml(item.explain)}
                    </div>
                  ` : ""}
                </div>
              `;
            }).join("")}
          </div>
        </div>

        <div class="stage-footer-nav no-print">
          <button type="button" class="stage-step-btn" onclick="NETWORKS_STATE.lessonTab='sim'; go('net-ch-8')">
            🧪 לסימולטורים של Switch/VLAN/DTP ו־ACL בפרק 8
          </button>
          <button type="button" class="stage-step-btn primary" onclick="go('net-hw-8')">
            📝 לדף העבודה המלא של פרק 8 (28 שאלות) ⬅
          </button>
        </div>
      </div>
    `;
    return;
  }

  if (prepCh === "7") {
    const qs7 = window.NETWORKS_DATA.chapterQuestions["7"] || [];
    const picks = NETWORKS_STATE.chQuizPicks || {};
    const ch7 = window.NETWORKS_DATA.chapters.find(c => c.num === "7");

    const macAccessSpeedMatches = [
      { action: "1. גודל מסגרת Ethernet רגילה (6B+6B+2B + 46..1500B + 4B FCS)", layer: "64 עד 1518 בתים (Bytes)", badge: "ללא Preamble ו־SFD", color: "#0284c7" },
      { action: "2. תפקיד מנגנון CRC בשכבה 2 (שאלת מבחן מה״ט 2026 סעיף ט׳!)", layer: "לבדוק תקינות כל מסגרת בנפרד (ללא תיקון)", badge: "תוצאה נשמרת ב־FCS (4B)", color: "#0d9488" },
      { action: "3. למה האזנה לתווך אינה מונעת כל התנגשות בתווך משותף?", layer: "זמן התפשטות האות (Propagation Delay)", badge: "האות טרם הגיע לקצה השני", color: "#d97706" },
      { action: "4. מדוע CSMA/CD אינו רלוונטי ב־Ethernet מודרני עם מתג (מבחן 2026!)", layer: "המתג מפריד מקטעים ומאפשר Full-Duplex", badge: "שידור וקליטה במקביל ללא התנגשות", color: "#e11d48" },
      { action: "5. מבנה מסגרת האסימון הקצרה ב־Token Ring (גישה מבוקרת)", layer: "3 בתים: SD (פתיחה) | AC (בקרה) | ED (סיום)", badge: "ללא מידע משתמש • רק זכות שידור", color: "#0284c7" },
      { action: "6. מתג עם PC1, PC2 ורכזת (Hub) עם PC3, PC4 ללא נתב (מבחן 2024!)", layer: "3 תחומי התנגשות • 1 תחום שידור", badge: "Switch מפריד התנגשות • Router מפריד שידור", color: "#7c3aed" }
    ];

    const macAccessGoldenTraps = [
      "<strong>מלכודת מבחן מה״ט 2026 (אביב תשפ״ו סעיף ט׳, שקופיות 11–14) — למה משמש <code>CRC</code> בשכבה 2 ומה ההבדל בינו לבין <code>FCS</code>?</strong><br/><strong><code>CRC</code></strong> היא שיטת החישוב המתמטית, ו־<strong><code>FCS</code> (<code>4 Bytes</code>)</strong> הוא השדה במסגרת שבו נשמרת התוצאה. במבחן 2026 התשובה הנכונה היא: <strong>'לבדוק את תקינותה של כל מסגרת בנפרד'</strong>. ה־<code>CRC</code> מזהה שהמידע השתבש ופוסל את המסגרת — הוא <strong>אינו מתקן</strong> את המידע בעצמו ואינו אחראי על סדר המסגרות!",
      "<strong>מלכודת מבחן מה״ט 2026 (אביב תשפ״ו סעיף י״ב, שקופיות 24–27) — מדוע <code>CSMA/CD</code> פחות רלוונטי ברשת <code>Ethernet</code> מודרנית מבוססת מתג (<code>Switch</code>)?</strong><br/>התשובה הנכונה במבחן: <strong>'מפני שהמתג מפריד מקטעים ומאפשר <code>Full-Duplex</code>'</strong>. מילת המפתח היא <strong><code>Full-Duplex</code></strong> — שני הקצוות משדרים וקולטים בו־זמנית בקישור נפרד בלי להתנגש, ולכן אין צורך ב־<code>CSMA/CD</code>!",
      "<strong>חישוב גודל מסגרת <code>Ethernet</code> (<code>IEEE 802.3</code> — שקופיות 9–10, 23):</strong><br/><code>Destination MAC (6B) + Source MAC (6B) + Type/Length (2B) + Data/Pad (46–1500B) + FCS (4B)</code> = גודל מסגרת רגילה <strong>מ־<code>64</code> ועד <code>1518</code> בתים (<code>Bytes</code>)</strong>! אם הנתונים קצרים מ־46 בתים מוסיפים ריפוד (<code>Pad</code>). <strong>מינימום 64 בתים נקבע כדי לאפשר גילוי התנגשות בזמן השידור</strong>. רצפי הסנכרון <code>Preamble</code> ו־<code>SFD</code> משודרים לפני המסגרת ואינם נכללים בגודלה!",
      "<strong>שאלת חשיבה מהמצגת (שקופית 19) — מדוע האזנה לערוץ (<code>Carrier Sense</code>) אינה מונעת כל התנגשות?</strong><br/>בגלל <strong>זמן התפשטות (<code>Propagation Delay</code>)</strong> — הזמן הדרוש לאות לעבור בתווך ממקום למקום! תחנה <code>A</code> כבר התחילה לשדר אך האות שלה טרם הגיע לתחנה <code>B</code>; תחנה <code>B</code> מאזינה לערוץ, מזהה שקט מדומה ומתחילה לשדר גם היא ← התנגשות!",
      "<strong>שלבי <code>CSMA/CD</code> ומדוע זמן ההמתנה אקראי (<code>Binary Exponential Backoff</code> — שקופיות 20–22):</strong><br/>כאשר מזוהת התנגשות: (1) שני המחשבים מפסיקים לשדר, (2) שולחים אות התרעה (<code>Jam</code>), (3) ממתינים <strong>זמן אקראי עצמאי</strong> ומנסים שוב כשהערוץ פנוי. אם היו ממתינים זמן קבוע זהה — היו משדרים שוב באותו רגע ומתנגשים מחדש! עם כל התנגשות נוספת טווח ההמתנה גדל (<code>0..1</code> ← <code>0..3</code> ← <code>0..7</code>).",
      "<strong>גישה מבוקרת בטבעת אסימון (<code>Token Ring</code>) ומבנה המסגרות (שקופיות 28–33):</strong><br/>ב־<code>Token Ring</code> אין תחרות ואין התנגשויות — משדרת רק התחנה שמחזיקה ב<strong>אסימון (<code>Token</code>)</strong>. מסגרת האסימון קצרה (<strong><code>3 Bytes: SD | AC | ED</code></strong>) ואינה מכילה מידע משתמש. בשידור מ־<code>A</code> ל־<code>C</code>: <code>C</code> מעתיקה את הנתונים ומסמנת קבלה, והמסגרת חוזרת ל־<code>A</code> שמסירה אותה מהטבעת ומשחררת אסימון פנוי!",
      "<strong>התאוששות מ־3 תקלות בטבעת אסימון (שקופית 30):</strong><br/>בטבעת אסימון ההתאוששות (ע״י <strong>תחנת הפיקוח</strong>) אינה מטפלת בהתנגשויות אלא ב־3 תקלות: (א) <strong>האסימון אבד</strong> ← תחנת הפיקוח יוצרת אסימון חדש; (ב) <strong>מסגרת ממשיכה להסתובב בטבעת ללא הסרה</strong> ← תחנת הפיקוח מסירה אותה; (ג) <strong>תחנה או קישור מתקלקלים</strong> ← איתור ובידוד/עקיפת התחנה.",
      "<strong>ספירת תחומי התנגשות (<code>Collision Domains</code>) ותחומי שידור (<code>Broadcast Domains</code>) — מבחן 2024 (שקופיות 36–38):</strong><br/><strong><code>Hub</code> (רכזת)</strong> אינה מפרידה דבר — כל מה שמחובר אליה הוא תחום התנגשות אחד משותף. <strong><code>Switch</code> (מתג)</strong> מפריד תחומי התנגשות (כל חיבור למתג = תחום התנגשות נפרד), אך אינו מפצל תחום שידור. <strong><code>Router</code> (נתב)</strong> מפריד תחומי שידור! בתרגיל המצגת (<code>Switch</code> + <code>PC1</code> + <code>PC2</code> + <code>Hub(PC3,PC4)</code>): <strong><code>3 תחומי התנגשות</code> ו־<code>1 תחום שידור</code></strong>."
    ];

    root.innerHTML = `
      <div class="deck-stage-block">
        <div class="stage-hero-banner">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px;">
            <div>
              <span class="stage-kicker">שלב 01 • הכנה מהירה לבחינה • מצגת שיעור 7 של דורון קימיה (41 שקופיות • חדש!)</span>
              <h1 class="stage-main-title">שיטות גישה לתווך: Ethernet · CSMA/CD · Token Ring — מיקוד לבחינה</h1>
              <p class="stage-main-lead">שליף מלא של כל 41 השקופיות בשיעור 7: תקן IEEE 802.3, מבנה וגודל מסגרת Ethernet (64–1518 בתים), בדיקת שגיאות CRC בשדה FCS, תווך משותף ו־CSMA/CD, אתרנט מודרני ב־Full-Duplex, טבעת אסימון (Token Ring) וספירת תחומי התנגשות מול תחומי שידור (מבחני מה״ט 2024–2026).</p>
            </div>
            <div class="no-print" style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="hdr-btn" style="background:#0284c7; border-color:#38bdf8;" onclick="window.print()">🖨️ הדפס שליף לבחינה</button>
              <a href="${ch7.pdfPath}" target="_blank" rel="noopener noreferrer" class="hdr-btn">📊 מצגת שיעור 7 (PDF) ↗</a>
            </div>
          </div>

          <div class="hero-metrics-grid">
            <div>
              <div style="font-size:1.35rem; font-weight:800; color:#38bdf8;">64–1518 Bytes</div>
              <div style="font-size:0.8rem; color:#cbd5e1;">6+6+2 + 46..1500 (Data/Pad) + 4 (FCS)</div>
            </div>
            <div>
              <div style="font-size:1.35rem; font-weight:800; color:#2dd4bf;">CSMA/CD ◁ Token</div>
              <div style="font-size:0.8rem; color:#cbd5e1;">גישה תחרותית (האזנה/Backoff) מול מבוקרת (3B)</div>
            </div>
            <div>
              <div style="font-size:1.35rem; font-weight:800; color:#fbbf24;">Full-Duplex Switch</div>
              <div style="font-size:0.8rem; color:#cbd5e1;">ללא התנגשויות וללא CSMA/CD (מבחן 2026!)</div>
            </div>
            <div>
              <div style="font-size:1.35rem; font-weight:800; color:#f472b6;">Collision ◁ Broadcast</div>
              <div style="font-size:0.8rem; color:#cbd5e1;">Switch מפריד התנגשות • Router מפריד שידור</div>
            </div>
          </div>

          ${switcherBarHtml}
        </div>

        <h3 style="font-size:1.15rem; color:var(--navy-900); margin-bottom:12px;">אינפוגרפיקת 4 עמודי התווך של פרק 7 בבחינה:</h3>
        <div class="pipeline-grid">
          <div class="pipeline-node" style="border-top-color:#0284c7;">
            <span class="pipeline-step-num">מוקד 01 • מסגרת Ethernet ו־CRC</span>
            <div class="pipeline-title">IEEE 802.3, 64–1518B ו־FCS</div>
            <p class="pipeline-desc">מסגרת שכבה 2 כוללת <strong>Dest MAC (6B) + Src MAC (6B) + Type/Len (2B) + Data/Pad (46–1500B) + FCS (4B) = 64 עד 1518 בתים</strong> (ללא Preamble/SFD). <strong>CRC</strong> מחושב ונשמר ב־<strong>FCS</strong> לבדיקת תקינות כל מסגרת בנפרד (ללא תיקון!).</p>
          </div>
          <div class="pipeline-node" style="border-top-color:#0d9488;">
            <span class="pipeline-step-num" style="color:#0d9488; background:#ccfbf1;">מוקד 02 • תווך משותף ו־CSMA/CD</span>
            <div class="pipeline-title">התנגשות, Propagation Delay ו־Backoff</div>
            <p class="pipeline-desc">ב־Hub/Bus (Half-Duplex) האזנה אינה מונעת התנגשות עקב <strong>זמן התפשטות (Propagation Delay)</strong>. ב־<strong>CSMA/CD</strong>: מאזינים (CS) ← משדרים (MA) ← מזהים התנגשות (CD) ← עוצרים ושולחים התרעה ← ממתינים <strong>זמן אקראי (Backoff)</strong>.</p>
          </div>
          <div class="pipeline-node" style="border-top-color:#d97706;">
            <span class="pipeline-step-num" style="color:#b45309; background:#fef3c7;">מוקד 03 • Token Ring ו־Full-Duplex</span>
            <div class="pipeline-title">טבעת אסימון מול מתג מודרני</div>
            <p class="pipeline-desc">ב־<strong>Token Ring</strong> הגישה מבוקרת ע״י אסימון בן <strong>3 בתים (SD|AC|ED)</strong> ותחנת הפיקוח מטפלת באסימון שאבד או מסגרת תקועה. ב־<strong>Ethernet מודרני עם Switch</strong> הקישור הוא <strong>Full-Duplex</strong> ולכן אין התנגשויות ואין צורך ב־CSMA/CD!</p>
          </div>
          <div class="pipeline-node" style="border-top-color:#e11d48;">
            <span class="pipeline-step-num" style="color:#be123c; background:#ffe4e6;">מוקד 04 • תחומי התנגשות ושידור</span>
            <div class="pipeline-title">Collision מול Broadcast (מבחן 2024)</div>
            <p class="pipeline-desc"><strong>Hub</strong> = תחום התנגשות אחד משותף. <strong>Switch</strong> = מפריד תחומי התנגשות (כל פורט תחום נפרד) אך מעביר Broadcast לכולם. <strong>Router</strong> = מפריד תחומי שידור (Broadcast Domains) ומחליף מסגרת שכבה 2 בכל מעבר!</p>
          </div>
        </div>

        ${renderMacAccessSummaryTableHtml()}

        <div class="info-card" style="margin-bottom:20px;">
          <div class="info-card-head">
            <h3 style="font-size:1.08rem; color:var(--navy-900);">📌 8 שאלות החשיבה ומלכודות המבחן מתוך מצגת שיעור 7 של דורון קימיה</h3>
            <span class="auth-badge" style="margin:0;">שקופיות 1–41 במצגת</span>
          </div>
          <div class="info-grid-2" style="margin-bottom:0;">
            ${macAccessGoldenTraps.map(pt => `
              <div class="diamond-point-box">
                <span style="color:var(--primary); font-weight:900; font-size:1.05rem; margin-top:2px;">◆</span>
                <div style="font-size:0.9rem; line-height:1.65;">${pt}</div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="info-card" style="margin-bottom:20px;">
          <div class="info-card-head">
            <div>
              <h3 style="font-size:1.08rem; color:var(--navy-900);">⚡ אימון בזק לפרק 7: שלוף את התשובה המדויקת למבחן</h3>
              <p style="margin:3px 0 0; font-size:0.84rem; color:var(--muted);">לחץ על כל כרטיסייה כדי לחשוף את התשובה והנימוק למבחן</p>
            </div>
            <div class="no-print" style="display:flex; gap:6px;">
              <button type="button" class="v-btn primary" style="padding:5px 11px; font-size:0.8rem;" onclick="revealAllMacAccessMatch(true)">חשוף הכל</button>
              <button type="button" class="v-btn" style="padding:5px 11px; font-size:0.8rem;" onclick="revealAllMacAccessMatch(false)">הסתר לתרגול עצמי</button>
            </div>
          </div>
          <div class="info-grid-3" style="margin-bottom:0;">
            ${macAccessSpeedMatches.map((m, idx) => {
              const rev = !!window.NETWORKS_STATE.macAccessMatchRevealed[idx];
              return `
                <button
                  type="button"
                  onclick="toggleMacAccessMatchReveal(${idx})"
                  style="cursor:pointer; width:100%; text-align:right; font-family:inherit; background:var(--card); border:1px solid ${rev ? m.color : 'var(--border)'}; border-top:4px solid ${m.color}; border-radius:8px; padding:14px 16px; transition:all 0.15s ease;"
                >
                  <div style="font-size:0.75rem; font-weight:800; color:var(--muted); margin-bottom:4px;">שאלת מפתח במבחן (לחץ להיפוך):</div>
                  <div style="font-weight:800; font-size:0.96rem; color:var(--text); margin-bottom:10px;">${m.action}</div>
                  ${rev ? `
                    <div style="padding:8px 10px; border-radius:6px; background:var(--green-soft); color:var(--green); font-weight:800; font-size:0.9rem; display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap;">
                      <span>✓ ${m.layer}</span>
                      <code style="font-size:0.75rem;">${m.badge}</code>
                    </div>
                  ` : `
                    <div style="padding:8px 10px; border-radius:6px; background:var(--subtle); color:var(--primary); font-weight:700; font-size:0.84rem; text-align:center;">
                      👁️ לחץ לחשיפת הפתרון
                    </div>
                  `}
                </button>
              `;
            }).join("")}
          </div>
        </div>

        <div class="info-card">
          <div class="info-card-head">
            <div>
              <h3 style="font-size:1.08rem; color:var(--navy-900);">🎯 מבחן דמה מהיר לפרק 7 — כל שאלות מה״ט 2024–2026 ושאלות המצגת (${qs7.length} שאלות)</h3>
              <p style="margin:3px 0 0; font-size:0.84rem; color:var(--muted);">בחר תשובה בכל שאלה כדי לקבל משוב מיידי והסבר מלא למבחן</p>
            </div>
            <button type="button" class="v-btn no-print" onclick="resetChapterQuiz('7')">איפוס תשובות</button>
          </div>

          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(420px, 1fr)); gap:14px;">
            ${qs7.map((item, qIndex) => {
              const picked = picks[item.id];
              const hasPicked = picked !== undefined && picked !== null;
              return `
                <div class="tk-card" style="background:var(--card); border:1px solid var(--border);">
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                    <span class="lesson-step-badge">${escapeHtml(item.badge)}</span>
                    <span style="font-size:0.78rem; color:var(--muted); font-weight:700;">שאלה ${qIndex + 1}/${qs7.length}</span>
                  </div>
                  <div style="font-weight:700; font-size:0.96rem; margin-bottom:10px; color:var(--text);">${escapeHtml(item.q)}</div>
                  <div>
                    ${item.options.map((opt, idx) => {
                      let cls = "q-opt";
                      if (hasPicked) {
                        if (idx === item.correct) cls += " correct";
                        else if (idx === picked) cls += " wrong";
                      }
                      return `<button type="button" class="${cls}" style="padding:9px 12px; margin-bottom:6px; font-size:0.88rem;" onclick="pickNetChapterQ('${item.id}', ${idx}, ${item.correct})">${escapeHtml(opt)}</button>`;
                    }).join("")}
                  </div>
                  ${hasPicked ? `
                    <div class="quiz-explain-box">
                      <strong>הסבר למבחן:</strong> ${escapeHtml(item.explain)}
                    </div>
                  ` : ""}
                </div>
              `;
            }).join("")}
          </div>
        </div>

        <div class="stage-footer-nav no-print">
          <button type="button" class="stage-step-btn" onclick="NETWORKS_STATE.lessonTab='sim'; go('net-ch-7')">
            🧪 למעבדת CSMA/CD, מסגרת Ethernet ותחומי התנגשות של פרק 7
          </button>
          <div style="font-size:0.84rem; font-weight:700; color:var(--muted);">הכנה מהירה לבחינה • פרק 7</div>
          <button type="button" class="stage-step-btn primary" onclick="NETWORKS_STATE.lessonTab='learn'; go('net-ch-7')">
            למערך השיעור המלא של פרק 7 ⬅
          </button>
        </div>
      </div>
    `;
    return;
  }

  if (prepCh === "6") {
    const qs6 = window.NETWORKS_DATA.chapterQuestions["6"] || [];
    const picks = NETWORKS_STATE.chQuizPicks || {};
    const ch6 = window.NETWORKS_DATA.chapters.find(c => c.num === "6");

    const mediaSpeedMatches = [
      { action: "1. חיבור בין שני בניינים בקמפוס (בידוד חשמלי + חסינות ל־EMI)", layer: "סיב אופטי (Optical Fiber)", badge: "אור • ללא זרם חשמלי", color: "#0284c7" },
      { action: "2. קישור מטרו ארוך בין תל אביב להונג קונג (מבחן 2026!)", layer: "סיב חד־אופני (Single-Mode)", badge: "ליבה צרה • נפיצה נמוכה", color: "#0d9488" },
      { action: "3. כבל רשת במפעל ליד מנועים וכבלי חשמל חזקים", layer: "כבל נחושת מסוכך (STP / FTP / S-FTP)", badge: "הגנה מפני EMI ו־Crosstalk", color: "#d97706" },
      { action: "4. הפעלת מצלמת IP או נקודת גישה (AP) בתקרה ללא שקע חשמל", layer: "כבל Ethernet נחושת עם PoE", badge: "Power over Ethernet", color: "#e11d48" },
      { action: "5. שם / מזהה הרשת האלחוטית המופיע ברשימת הרשתות (מבחן 2025!)", layer: "SSID של רשת WLAN", badge: "IEEE 802.11 / Wi-Fi", color: "#0284c7" },
      { action: "6. זמן המחזור (T = 1/f) של גל בתדירות f = 2 MHz", layer: "T = 0.5 μs (חצי מיקרו־שנייה)", badge: "1 / 2,000,000 שנייה", color: "#7c3aed" }
    ];

    const mediaGoldenTraps = [
      "<strong>מלכודת מבחן מה״ט 2026 (שאלה 27 סעיף ד׳, שקופיות 30, 49–52) — <code>Single-Mode</code> מול <code>Multi-Mode</code>:</strong><br/><code>Multi-Mode</code> <strong>אינו</strong> 'לכמות מידע גדולה'! בסיב <code>Multi-Mode</code> הליבה רחבה ומתקדמים כמה אופני אור שיוצרים <strong>נפיצה אופנית (Modal Dispersion)</strong> ← לכן הוא מיועד ל<strong>מרחקים קצרים</strong>. בסיב <code>Single-Mode</code> הליבה צרה מאוד ואופן אחד מתקדם ללא נפיצה ← מיועד ל<strong>מרחקים גדולים</strong> (כגון ת״א–הונג קונג)!",
      "<strong>מלכודת מבחן מה״ט 2025 (סעיף ט׳, שקופיות 44, 47–48) — למה מתייחס <code>SSID</code>?</strong><br/><code>SSID</code> הוא השם / המזהה של <strong>רשת מקומית אלחוטית (<code>WLAN</code>)</strong>! (לא <code>VLAN</code>, לא <code>Subnet Mask</code> ולא פרוטוקול אימות).",
      "<strong>מלכודת מבחן מה״ט 2026 (שקופיות 45, 53–54) — רשת <code>Ad Hoc</code> מול <code>Infrastructure</code>:</strong><br/>ב־<code>Infrastructure</code> התקשורת עוברת דרך נקודת גישה מרכזית (<code>Access Point</code>). ב־<code>Ad Hoc</code> התקשורת ישירה ללא AP, ו<strong>לפי מודל הבחינה של מה״ט יש לסמן: 'כל מחשב מתפקד כנתב וכך הוא שולח נתונים'</strong> (תחנות מעבירות מידע זו עבור זו).",
      "<strong>שאלת חשיבה מהמצגת (שקופיות 4–5, 31–35) — למה סיב אופטי עדיף בחיבור בין שני בניינים גם אם המרחק לא עצום?</strong><br/>כי בסיב אופטי עובר אור ולא זרם חשמלי: הוא מספק <strong>בידוד חשמלי מלא ובטוח בין שני הבניינים</strong>, אינו מושפע כלל מהפרעות אלקטרומגנטיות (<code>EMI</code>), ומאפשר קצב גבוה.",
      "<strong>הבחנה קריטית במבחן (שקופיות 21, 41, 56) — <code>MHz</code> מול <code>Mbps</code> וקטגוריית כבל:</strong><br/><strong><code>MHz</code> מודד תדירות</strong> (ורוחב תחום תדרים של הערוץ, למשל <code>Cat 5e = 100 MHz</code>, <code>Cat 6 = 250 MHz</code>, <code>Cat 6A = 500 MHz</code>), ואילו <strong><code>Mbps / Gbps</code> מודד קצב העברת נתונים</strong> (ביטים בשנייה)! קטגוריה היא דרגת ביצועים חשמליים ולא 'מהירות'.",
      "<strong>הבחנה קריטית (שקופיות 19–20) — <code>RJ-45</code> מול <code>PoE</code>:</strong><br/><code>RJ-45</code> הוא <strong>המחבר הפיזי</strong> בקצה כבל הרשת (8 מגעים). <code>PoE</code> (<code>Power over Ethernet</code>) היא <strong>הטכנולוגיה שמעבירה חשמל ונתונים על אותו כבל נחושת</strong> (להפעלת AP, מצלמת IP או טלפון IP בלי שקע חשמל). סיב אופטי אינו מעביר חשמל ולכן אינו תומך ב־PoE!",
      "<strong>כבלי נחושת, שזירה ו־<code>Crosstalk</code> (שקופיות 15–18, 22–25):</strong><br/>כבל Ethernet מכיל <strong>4 זוגות שזורים = 8 מוליכים</strong>. השזירה גורמת להפרעה להשפיע באופן דומה על שני המוליכים בזוג כך שהמקלט מבטל אותה לפי ההפרש ומפחית <strong>ערב דיבור (<code>Crosstalk</code>)</strong>. פתיחת השזירה ליד המחבר מחלישה את ההגנה! למשרד רגיל = <code>UTP</code>; למפעל עם מנועים = כבל מסוכך (<code>STP / FTP / S-FTP</code>).",
      "<strong>נוסחאות גלים ואות דיגיטלי (שקופיות 6–13, 37–40):</strong><br/>זמן מחזור ותדירות: <strong><code>T = 1 / f</code></strong> (עבור <code>1000 Hz</code> ← <code>T = 1 ms</code>; עבור <code>2 MHz</code> ← <strong><code>T = 0.5 μs</code></strong>). אורך גל: <strong><code>λ = v / f</code></strong> — ככל שהתדירות גבוהה יותר, <strong>אורך הגל קצר יותר</strong>! ואות דיגיטלי אינו חסין לחלוטין מרעש חזק, אך עמיד לרעש קטן כי המקלט מזהה מצבים מוגדרים (<code>0/1</code>)."
    ];

    root.innerHTML = `
      <div class="deck-stage-block">
        <div class="stage-hero-banner">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px;">
            <div>
              <span class="stage-kicker">שלב 01 • הכנה מהירה לבחינה • מצגת שיעור 6 של דורון קימיה (57 שקופיות • חדש!)</span>
              <h1 class="stage-main-title">סוגי תווך ותקשורת פיזית (Transmission Media) — מיקוד לבחינה</h1>
              <p class="stage-main-lead">שליף מלא של כל 57 השקופיות בשיעור 6: נחושת (Twisted Pair, RJ-45, PoE, UTP/STP), סיב אופטי (Multi-Mode מול Single-Mode), תקשורת אלחוטית (WLAN, SSID, Ad Hoc), נוסחאות גלים (T=1/f, λ=v/f) ופתרון שאלות מה״ט 2025–2026.</p>
            </div>
            <div class="no-print" style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="hdr-btn" style="background:#0284c7; border-color:#38bdf8;" onclick="window.print()">🖨️ הדפס שליף לבחינה</button>
              <a href="${ch6.pdfPath}" target="_blank" rel="noopener noreferrer" class="hdr-btn">📊 מצגת שיעור 6 (PDF) ↗</a>
            </div>
          </div>

          <div class="hero-metrics-grid">
            <div>
              <div style="font-size:1.35rem; font-weight:800; color:#38bdf8;">נחושת • סיב • אלחוט</div>
              <div style="font-size:0.8rem; color:#cbd5e1;">אות חשמלי • פולסי אור • גל אלקטרומגנטי</div>
            </div>
            <div>
              <div style="font-size:1.35rem; font-weight:800; color:#2dd4bf;">Single ◁ Multi-Mode</div>
              <div style="font-size:0.8rem; color:#cbd5e1;">חד־אופני למרחק גדול • רב־אופני למרחק קצר</div>
            </div>
            <div>
              <div style="font-size:1.35rem; font-weight:800; color:#fbbf24;">T = 1/f • λ = v/f</div>
              <div style="font-size:0.8rem; color:#cbd5e1;">2MHz → 0.5μs • תדר עולה ← אורך גל מתקצר</div>
            </div>
            <div>
              <div style="font-size:1.35rem; font-weight:800; color:#f472b6;">MHz ◁ Mbps</div>
              <div style="font-size:0.8rem; color:#cbd5e1;">MHz = תדירות (Cat 6) • Mbps = קצב נתונים</div>
            </div>
          </div>

          ${switcherBarHtml}
        </div>

        <h3 style="font-size:1.15rem; color:var(--navy-900); margin-bottom:12px;">אינפוגרפיקת 4 עמודי התווך של פרק 6 בבחינה:</h3>
        <div class="pipeline-grid">
          <div class="pipeline-node" style="border-top-color:#0284c7;">
            <span class="pipeline-step-num">מוקד 01 • אותות ושיבושים</span>
            <div class="pipeline-title">אנלוגי מול דיגיטלי ו־4 ההפרעות</div>
            <p class="pipeline-desc"><strong>NIC</strong> ממיר ביטים לאות פיזי. אות <strong>דיגיטלי</strong> עמיד יותר לרעש קטן כי המקלט מזהה מצבים מוגדרים (0/1). 4 שיבושים: <strong>רעש (Noise)</strong>, <strong>הנחתה (Attenuation)</strong> במרחק, <strong>החזרה/Multipath</strong> ו<strong>ערב דיבור (Crosstalk)</strong>.</p>
          </div>
          <div class="pipeline-node" style="border-top-color:#0d9488;">
            <span class="pipeline-step-num" style="color:#0d9488; background:#ccfbf1;">מוקד 02 • כבלי נחושת</span>
            <div class="pipeline-title">Twisted Pair, RJ-45, PoE וסיכוך</div>
            <p class="pipeline-desc"><strong>4 זוגות שזורים = 8 מוליכים</strong> (השזירה מבטלת הפרעות ו־Crosstalk). <strong>RJ-45</strong> = המחבר; <strong>PoE</strong> = חשמל+נתונים למצלמה/AP. משרד רגיל = <strong>UTP</strong>; מפעל עם מנועים = <strong>STP/FTP</strong>. <strong>MHz = תדר</strong> מול <strong>Mbps = קצב</strong>.</p>
          </div>
          <div class="pipeline-node" style="border-top-color:#d97706;">
            <span class="pipeline-step-num" style="color:#b45309; background:#fef3c7;">מוקד 03 • סיב אופטי</span>
            <div class="pipeline-title">Multi-Mode מול Single-Mode</div>
            <p class="pipeline-desc">ליבה (Core) + מעטפת (Cladding) עם <strong>החזרה פנימית מלאה</strong>, חסין ל־EMI ומספק <strong>בידוד חשמלי בין בניינים</strong>. <strong>Multi-Mode</strong> = ליבה רחבה, נפיצה אופנית גבוהה, מרחק קצר. <strong>Single-Mode</strong> = ליבה צרה, מרחקים גדולים!</p>
          </div>
          <div class="pipeline-node" style="border-top-color:#e11d48;">
            <span class="pipeline-step-num" style="color:#be123c; background:#ffe4e6;">מוקד 04 • אלחוט וגלים</span>
            <div class="pipeline-title">T=1/f, λ=v/f, SSID ו־Ad Hoc</div>
            <p class="pipeline-desc"><strong>T = 1/f</strong> (עבור 2MHz זמן המחזור הוא <strong>0.5μs</strong>). ככל שהתדר גבוה יותר <strong>אורך הגל λ קצר יותר</strong>. <strong>SSID</strong> = שם רשת ה־<strong>WLAN</strong> (מבחן 2025). <strong>Ad Hoc</strong> במבחן 2026 = כל מחשב מתפקד כנתב ושולח נתונים.</p>
          </div>
        </div>

        ${renderMediaSummaryTableHtml()}

        <div class="info-card" style="margin-bottom:20px;">
          <div class="info-card-head">
            <h3 style="font-size:1.08rem; color:var(--navy-900);">📌 8 שאלות החשיבה ומלכודות המבחן מתוך מצגת שיעור 6 של דורון קימיה</h3>
            <span class="auth-badge" style="margin:0;">שקופיות 4–57 במצגת</span>
          </div>
          <div class="info-grid-2" style="margin-bottom:0;">
            ${mediaGoldenTraps.map(pt => `
              <div class="diamond-point-box">
                <span style="color:var(--primary); font-weight:900; font-size:1.05rem; margin-top:2px;">◆</span>
                <div style="font-size:0.9rem; line-height:1.65;">${pt}</div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="info-card" style="margin-bottom:20px;">
          <div class="info-card-head">
            <div>
              <h3 style="font-size:1.08rem; color:var(--navy-900);">⚡ אימון בזק לפרק 6: התאימו תרחיש או חישוב לפתרון הנכון במבחן</h3>
              <p style="margin:3px 0 0; font-size:0.84rem; color:var(--muted);">לחץ על כל כרטיסייה כדי לחשוף את התשובה המדויקת</p>
            </div>
            <div class="no-print" style="display:flex; gap:6px;">
              <button type="button" class="v-btn primary" style="padding:5px 11px; font-size:0.8rem;" onclick="revealAllMediaMatch(true)">חשוף הכל</button>
              <button type="button" class="v-btn" style="padding:5px 11px; font-size:0.8rem;" onclick="revealAllMediaMatch(false)">הסתר לתרגול עצמי</button>
            </div>
          </div>
          <div class="info-grid-3" style="margin-bottom:0;">
            ${mediaSpeedMatches.map((m, idx) => {
              const rev = !!window.NETWORKS_STATE.mediaMatchRevealed[idx];
              return `
                <button
                  type="button"
                  onclick="toggleMediaMatchReveal(${idx})"
                  style="cursor:pointer; width:100%; text-align:right; font-family:inherit; background:var(--card); border:1px solid ${rev ? m.color : 'var(--border)'}; border-top:4px solid ${m.color}; border-radius:8px; padding:14px 16px; transition:all 0.15s ease;"
                >
                  <div style="font-size:0.75rem; font-weight:800; color:var(--muted); margin-bottom:4px;">תרחיש במבחן (לחץ להיפוך):</div>
                  <div style="font-weight:800; font-size:0.96rem; color:var(--text); margin-bottom:10px;">${m.action}</div>
                  ${rev ? `
                    <div style="padding:8px 10px; border-radius:6px; background:var(--green-soft); color:var(--green); font-weight:800; font-size:0.9rem; display:flex; justify-content:space-between; align-items:center;">
                      <span>✓ ${m.layer}</span>
                      <code style="font-size:0.75rem;">${m.badge}</code>
                    </div>
                  ` : `
                    <div style="padding:8px 10px; border-radius:6px; background:var(--subtle); color:var(--primary); font-weight:700; font-size:0.84rem; text-align:center;">
                      👁️ לחץ לחשיפת הפתרון
                    </div>
                  `}
                </button>
              `;
            }).join("")}
          </div>
        </div>

        <div class="info-card">
          <div class="info-card-head">
            <div>
              <h3 style="font-size:1.08rem; color:var(--navy-900);">🎯 מבחן דמה מהיר לפרק 6 — כל שאלות מה״ט 2025–2026 ושאלות המצגת (${qs6.length} שאלות)</h3>
              <p style="margin:3px 0 0; font-size:0.84rem; color:var(--muted);">בחר תשובה בכל שאלה כדי לקבל משוב מיידי והסבר מלא למבחן</p>
            </div>
            <button type="button" class="v-btn no-print" onclick="resetChapterQuiz('6')">איפוס תשובות</button>
          </div>

          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(420px, 1fr)); gap:14px;">
            ${qs6.map((item, qIndex) => {
              const picked = picks[item.id];
              const hasPicked = picked !== undefined && picked !== null;
              return `
                <div class="tk-card" style="background:var(--card); border:1px solid var(--border);">
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                    <span class="lesson-step-badge">${escapeHtml(item.badge)}</span>
                    <span style="font-size:0.78rem; color:var(--muted); font-weight:700;">שאלה ${qIndex + 1}/${qs6.length}</span>
                  </div>
                  <div style="font-weight:700; font-size:0.96rem; margin-bottom:10px; color:var(--text);">${escapeHtml(item.q)}</div>
                  <div>
                    ${item.options.map((opt, idx) => {
                      let cls = "q-opt";
                      if (hasPicked) {
                        if (idx === item.correct) cls += " correct";
                        else if (idx === picked) cls += " wrong";
                      }
                      return `<button type="button" class="${cls}" style="padding:9px 12px; margin-bottom:6px; font-size:0.88rem;" onclick="pickNetChapterQ('${item.id}', ${idx}, ${item.correct})">${escapeHtml(opt)}</button>`;
                    }).join("")}
                  </div>
                  ${hasPicked ? `
                    <div class="quiz-explain-box">
                      <strong>הסבר למבחן:</strong> ${escapeHtml(item.explain)}
                    </div>
                  ` : ""}
                </div>
              `;
            }).join("")}
          </div>
        </div>

        <div class="stage-footer-nav no-print">
          <button type="button" class="stage-step-btn" onclick="NETWORKS_STATE.lessonTab='sim'; go('net-ch-6')">
            🧪 לסימולטור התווך ומחשבון הגלים של פרק 6
          </button>
          <div style="font-size:0.84rem; font-weight:700; color:var(--muted);">הכנה מהירה לבחינה • פרק 6</div>
          <button type="button" class="stage-step-btn primary" onclick="NETWORKS_STATE.lessonTab='learn'; go('net-ch-6')">
            למערך השיעור המלא של פרק 6 ⬅
          </button>
        </div>
      </div>
    `;
    return;
  }

  const qs = window.NETWORKS_DATA.chapterQuestions["5"] || [];
  const picks = NETWORKS_STATE.chQuizPicks || {};
  const ch5 = window.NETWORKS_DATA.chapters.find(c => c.num === "5");

  const slide51Matches = [
    { action: "1. בחירת מסלול בין רשתות (Next Hop)", layer: "שכבה 3 — רשת (Network)", badge: "IP + Router", color: "#0284c7" },
    { action: "2. הצפנת מידע (או קידוד ודחיסה)", layer: "שכבה 6 — תצוגה (Presentation)", badge: "TLS / UTF-8 / ZIP", color: "#0d9488" },
    { action: "3. זיהוי תוכנה / שירות באמצעות Port", layer: "שכבה 4 — תובלה (Transport)", badge: "TCP / UDP / Port", color: "#d97706" },
    { action: "4. המרת ביטים לפולסי אור (או אות חשמלי/רדיו)", layer: "שכבה 1 — פיזית (Physical)", badge: "Bits / סיב אופטי", color: "#e11d48" },
    { action: "5. בקשת דף אינטרנט (או הקצאת IP ב־DHCP)", layer: "שכבה 7 — יישום (Application)", badge: "HTTP / DNS / DHCP", color: "#0284c7" },
    { action: "6. כתובת MAC, יצירת Frame ובדיקת CRC", layer: "שכבה 2 — קישור נתונים (Data Link)", badge: "Ethernet / Switch / CRC", color: "#0d9488" }
  ];

  const goldenTraps = [
    "<strong>שאלת חשיבה 1 (שקופיות 10–11) — האם <code>Socket</code> הוא פרוטוקול או ממשק?</strong><br/><code>Socket</code> הוא <strong>ממשק תוכנתי (Interface)</strong> בין התוכנית לבין שירותי הרשת של מערכת ההפעלה (<code>תוכנית ↔ Socket ↔ מערכת ההפעלה ↔ הרשת</code>) — <strong>הוא אינו פרוטוקול!</strong>",
    "<strong>שאלת חשיבה 2 (שקופיות 20–21) — כימוס מול קילוף:</strong><br/>אצל ה<strong>שולח</strong> מתרחש <strong>כימוס (Encapsulation)</strong> בירידה משכבה 7 ל־1 (כל שכבה מוסיפה כותרת). אצל ה<strong>מקבל</strong> מתרחש <strong>קילוף (Decapsulation)</strong> בעלייה משכבה 1 ל־7.",
    "<strong>שאלת חשיבה 3 (שקופיות 24–28) — קידוד (<code>UTF-8</code>) מול הצפנה (<code>TLS</code>):</strong><br/><code>UTF-8</code> הוא <strong>קידוד (Encoding)</strong> בלבד שממיר תווים לבייטים לפי כללים ידועים ו<strong>אין בו סודיות!</strong> לעומת זאת, <code>TLS</code> (ב־<code>HTTPS</code>) מבצע <strong>הצפנה (Encryption)</strong> עם מפתחות ותעודה דיגיטלית.",
    "<strong>שאלת חשיבה 4 (שקופיות 36–37, מבחן 2026) — מה עושה <code>CRC</code> בשכבה 2 כשמתגלה שגיאה?</strong><br/>שכבה 2 (קישור הנתונים) <strong>רק מזהה (מגלה)</strong> שה־<code>Frame</code> נפגם ו<strong>זורקת אותו — היא לא מתקנת את הנתונים!</strong> אם נדרש שידור חוזר, <code>TCP</code> בשכבה 4 מטפל בכך.",
    "<strong>מלכודת מבחן מה״ט 2024 (שקופיות 43–44) — באיזו שכבה פועל <code>DHCP</code>?</strong><br/>פרוטוקול <code>DHCP</code> פועל ב<strong>שכבה 7 — שכבת היישום (Application)</strong> כי הוא מספק שירות יישומי להקצאת הגדרות רשת (והוא רק נעזר ב־<code>UDP</code> של שכבה 4).",
    "<strong>מלכודת מבחן מה״ט 2025 (שקופיות 45–46) — תפקיד תת־שכבת <code>MAC</code>:</strong><br/>בשכבה 2 קיימת תת־שכבת <code>MAC</code> (<code>Medium Access Control</code>) שתפקידה העיקרי הוא <strong>שליטה בגישה לאמצעי התקשורת המשותפים</strong>.",
    "<strong>מלכודת מבחן מה״ט 2026 (שקופיות 30–31, 47–48) — מצבי כיוון תקשורת (שכבה 5 בסילבוס):</strong><br/><code>Simplex</code> (חד־כיווני) = <strong>רדיו, טלוויזיה, מקלדת למחשב</strong> | <code>Half-Duplex</code> (דו־כיווני לסירוגין) = <strong>מכשיר קשר</strong> | <code>Full-Duplex</code> (דו־כיווני בו־זמנית) = <strong><code>Ethernet</code> מודרני, שיחת טלפון</strong>.",
    "<strong>קילוף בדרך ואיתור תקלות (שקופיות 16, 35, 40–42):</strong><br/><code>Switch</code> קורא שכבה 2 (<code>MAC</code>); <code>Router</code> מסיר מסגרת שכבה 2, בודק <code>IP</code> בשכבה 3 ועוטף מחדש בשכבה 2. באיתור תקלות עובדים מלמטה למעלה: אין נורית <code>Link</code> ← <strong>שכבה 1</strong>; יש <code>ping</code> אבל האתר לא נפתח ← שכבות 1–3 תקינות, בודקים <strong>שכבה 4 או 7</strong>!"
  ];

  root.innerHTML = `
    <div class="deck-stage-block">
      <!-- 1. GMAR-STYLE EXECUTIVE HERO BANNER -->
      <div class="stage-hero-banner">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px;">
          <div>
            <span class="stage-kicker">שלב 01 • הכנה מהירה לבחינה • מצגת שיעור 5 של דורון קימיה (53 שקופיות)</span>
            <h1 class="stage-main-title">מודל ה־OSI ומודל השכבות — מיקוד לבחינה</h1>
            <p class="stage-main-lead">כל מה שחייבים לזכור לפני הבחינה: 7 השכבות, יחידות המידע (PDU), כימוס וקילוף, הבחנות קריטיות ופתרון כל שאלות החשיבה ומבחני מה״ט 2024–2026.</p>
          </div>
          <div class="no-print" style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="hdr-btn" style="background:#0284c7; border-color:#38bdf8;" onclick="window.print()">🖨️ הדפס שליף לבחינה</button>
            <a href="${ch5.pdfPath}" target="_blank" rel="noopener noreferrer" class="hdr-btn">📊 מצגת שיעור 5 (PDF) ↗</a>
          </div>
        </div>

        <!-- 4 Key Metrics Bar Inside Hero (Exact Gmar Style) -->
        <div class="hero-metrics-grid">
          <div>
            <div style="font-size:1.45rem; font-weight:800; color:#38bdf8;">7 שכבות OSI</div>
            <div style="font-size:0.8rem; color:#cbd5e1;">משכבה 7 (יישום) ◁ שכבה 1 (פיזית)</div>
          </div>
          <div>
            <div style="font-size:1.45rem; font-weight:800; color:#2dd4bf;">5 יחידות PDU</div>
            <div style="font-size:0.8rem; color:#cbd5e1;">Data • Segment • Packet • Frame • Bits</div>
          </div>
          <div>
            <div style="font-size:1.45rem; font-weight:800; color:#fbbf24;">Encap ◁ Decap</div>
            <div style="font-size:0.8rem; color:#cbd5e1;">שולח עוטף (7→1) • מקבל מקלף (1→7)</div>
          </div>
          <div>
            <div style="font-size:1.45rem; font-weight:800; color:#f472b6;">Bottom-Up 1→7</div>
            <div style="font-size:0.8rem; color:#cbd5e1;">איתור תקלות מלמטה למעלה (פיזי עד יישום)</div>
          </div>
        </div>

        ${switcherBarHtml}
      </div>

      <!-- 2. 4-STEP COLORED TOP INFOGRAPHIC PIPELINE (Exact Gmar Style) -->
      <h3 style="font-size:1.15rem; color:var(--navy-900); margin-bottom:12px;">אינפוגרפיקת 4 עמודי התווך של פרק 5 בבחינה:</h3>
      <div class="pipeline-grid">
        <div class="pipeline-node" style="border-top-color:#0284c7;">
          <span class="pipeline-step-num">מוקד 01 • מושגי יסוד</span>
          <div class="pipeline-title">שכבה, שירות, ממשק ו־Socket</div>
          <p class="pipeline-desc"><strong>שירות</strong> ניתן לשכבה שמעליה; <strong>פרוטוקול</strong> הוא כללים בין ישויות עמיתות באותה שכבה; ו־<strong>Socket הוא ממשק תוכנתי (Interface)</strong> בין התוכנית למערכת ההפעלה — ולא פרוטוקול!</p>
        </div>
        <div class="pipeline-node" style="border-top-color:#0d9488;">
          <span class="pipeline-step-num" style="color:#0d9488; background:#ccfbf1;">מוקד 02 • כימוס וקילוף</span>
          <div class="pipeline-title">Encapsulation & Decapsulation</div>
          <p class="pipeline-desc">השולח יורד מ־7 ל־1 ומוסיף מעטפות (Port ← IP ← MAC+CRC ← Bits). בדרך: <strong>Switch</strong> קורא שכבה 2 (MAC); <strong>Router</strong> מקלף עד שכבה 3 (IP) ועוטף מחדש בשכבה 2!</p>
        </div>
        <div class="pipeline-node" style="border-top-color:#d97706;">
          <span class="pipeline-step-num" style="color:#b45309; background:#fef3c7;">מוקד 03 • שכבות 6 ו־5</span>
          <div class="pipeline-title">קידוד מול הצפנה + כיווניות</div>
          <p class="pipeline-desc">בשכבה 6: <strong>UTF-8 הוא קידוד (Encoding) ללא סודיות</strong>, ואילו <strong>TLS הוא הצפנה (Encryption)</strong>. בשכבה 5: <strong>Simplex</strong> (רדיו/מקלדת), <strong>Half-Duplex</strong> (מכשיר קשר), <strong>Full-Duplex</strong> (Ethernet/טלפון).</p>
        </div>
        <div class="pipeline-node" style="border-top-color:#e11d48;">
          <span class="pipeline-step-num" style="color:#be123c; background:#ffe4e6;">מוקד 04 • מלכודות מבחן</span>
          <div class="pipeline-title">DHCP, תת־שכבת MAC ו־CRC</div>
          <p class="pipeline-desc"><strong>DHCP פועל בשכבה 7 (יישום)!</strong> תת־שכבת <strong>MAC</strong> = שליטה בגישה לתווך המשותף. בדיקת <strong>CRC בשכבה 2 רק מגלה שגיאה וזורקת מסגרת</strong> (אינה מתקנת!). אמינות ו־ACK הם ב־<strong>TCP בשכבה 4</strong>.</p>
        </div>
      </div>

      <!-- 3. COMPLETE 7-LAYER CHEAT SHEET TABLE -->
      <div class="info-card" style="margin-bottom:20px;">
        <div class="info-card-head">
          <h3 style="font-size:1.08rem; color:var(--navy-900);">📋 טבלת שליף 7 שכבות ה־OSI ב־60 שניות (שקופיות 6, 15, 19, 39)</h3>
          <span class="auth-badge" style="margin:0;">חובה לזכור בעל־פה</span>
        </div>
        <div class="clean-table-wrap">
          <table class="clean-study-table">
            <thead>
              <tr>
                <th>#</th>
                <th>שם השכבה (עברית / אנגלית)</th>
                <th>יחידת מידע (PDU)</th>
                <th>מי מממש בפועל?</th>
                <th>תפקיד מרכזי ומידע שמתווסף בכימוס</th>
                <th>פרוטוקולים, רכיבים ודוגמאות למבחן</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><span class="stage-num-box" style="background:#0284c7; color:#fff;">07</span></td>
                <td><strong>יישום (Application)</strong></td>
                <td><code>Data</code></td>
                <td>דפדפן / תוכנת המשתמש</td>
                <td>מספקת שירותי רשת לתוכנות (יצירת בקשת <code>HTTP</code>)</td>
                <td><code>HTTP/HTTPS</code>, <code>DNS</code>, <strong><code>DHCP</code> (מבחן 2024!)</strong>, <code>FTP/TFTP</code></td>
              </tr>
              <tr>
                <td><span class="stage-num-box" style="background:#0369a1; color:#fff;">06</span></td>
                <td><strong>תצוגה (Presentation)</strong></td>
                <td><code>Data</code></td>
                <td>ספריות / מערכת הפעלה</td>
                <td>ייצוג מידע: <strong>קידוד</strong> (ללא סודיות), <strong>דחיסה</strong> ו<strong>הצפנה</strong> (סודיות)</td>
                <td>קידוד: <code>UTF-8, JSON</code> | דחיסה: <code>ZIP, JPEG, PNG</code> | הצפנה: <code>TLS</code></td>
              </tr>
              <tr>
                <td><span class="stage-num-box" style="background:#0d9488; color:#fff;">05</span></td>
                <td><strong>שיחה (Session)</strong></td>
                <td><code>Data</code></td>
                <td>יישום / מערכת הפעלה</td>
                <td>הקמה, שמירת מצב וסיום של שיחה לוגית + כיווניות תקשורת בסילבוס</td>
                <td><code>Simplex</code> (רדיו/מקלדת), <code>Half-Duplex</code> (מכשיר קשר), <code>Full-Duplex</code> (Ethernet/טלפון)</td>
              </tr>
              <tr>
                <td><span class="stage-num-box" style="background:#d97706; color:#fff;">04</span></td>
                <td><strong>תובלה (Transport)</strong></td>
                <td><code>Segment</code> / <code>Datagram</code></td>
                <td>מערכת ההפעלה (OS)</td>
                <td>תקשורת בין תהליכים לפי <strong><code>Port</code></strong> + אמינות ו־<code>ACK</code> ב־TCP</td>
                <td><strong><code>TCP</code> (אמין + ACK ושידור חוזר)</strong>, <code>UDP</code> | פורטים: <code>80/443 Web</code>, <code>53 DNS</code>, <code>22 SSH</code></td>
              </tr>
              <tr>
                <td><span class="stage-num-box" style="background:#7c3aed; color:#fff;">03</span></td>
                <td><strong>רשת (Network)</strong></td>
                <td><code>Packet</code></td>
                <td>מערכת הפעלה + <strong>נתבים</strong></td>
                <td>כתובות לוגיות (<strong><code>IP</code></strong> של יעד סופי) ובחירת מסלול (<code>Next Hop</code>)</td>
                <td><code>IP</code>, <code>ICMP (ping)</code>, <strong><code>Router (נתב)</code></strong></td>
              </tr>
              <tr>
                <td><span class="stage-num-box" style="background:#e11d48; color:#fff;">02</span></td>
                <td><strong>קישור נתונים (Data Link)</strong></td>
                <td><code>Frame</code></td>
                <td>כרטיס רשת (NIC) + <strong>מתגים</strong></td>
                <td>מסירה מקומית לפי <strong><code>MAC</code></strong> + גישה לתווך + גילוי שגיאות <strong><code>CRC/FCS</code></strong></td>
                <td><code>Ethernet</code>, תת־שכבות <strong><code>MAC</code> ו־<code>LLC</code></strong>, <strong><code>Switch (מתג)</code></strong>, <code>CRC</code> (מזהה וזורק בלבד!)</td>
              </tr>
              <tr>
                <td><span class="stage-num-box" style="background:#0f172a; color:#fff;">01</span></td>
                <td><strong>פיזית (Physical)</strong></td>
                <td><code>Bits</code> (0/1)</td>
                <td>כרטיס רשת ותשתית פיזית</td>
                <td>העברת הביטים כאותות פיזיים בתווך התקשורת</td>
                <td>כבל נחושת (אות חשמלי), סיב אופטי (פולסי אור), אלחוט (גלי רדיו), <code>Hub</code>, <code>Repeater</code></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- 4. 8 GOLDEN EXAM TRAPS & THINKING QUESTIONS (Diamond Bullet Grid — Exact Gmar Style) -->
      <div class="info-card" style="margin-bottom:20px;">
        <div class="info-card-head">
          <h3 style="font-size:1.08rem; color:var(--navy-900);">📌 8 שאלות החשיבה ומלכודות המבחן מתוך המצגת של דורון קימיה</h3>
          <span class="auth-badge" style="margin:0;">שקופיות 10–50 במצגת</span>
        </div>
        <div class="info-grid-2" style="margin-bottom:0;">
          ${goldenTraps.map(pt => `
            <div class="diamond-point-box">
              <span style="color:var(--primary); font-weight:900; font-size:1.05rem; margin-top:2px;">◆</span>
              <div style="font-size:0.9rem; line-height:1.65;">${pt}</div>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- 5. SLIDE 51-52 INTERACTIVE SPEED DRILL: MATCH ACTION TO LAYER -->
      <div class="info-card" style="margin-bottom:20px;">
        <div class="info-card-head">
          <div>
            <h3 style="font-size:1.08rem; color:var(--navy-900);">⚡ תרגול מסכם מהמצגת (שקופיות 51–52): התאימו פעולה לשכבה</h3>
            <p style="margin:3px 0 0; font-size:0.84rem; color:var(--muted);">נסה לענות בראש לחימום מהיר, ולחץ על כל כרטיסייה כדי לחשוף את השכבה הנכונה</p>
          </div>
          <div class="no-print" style="display:flex; gap:6px;">
            <button type="button" class="v-btn primary" style="padding:5px 11px; font-size:0.8rem;" onclick="revealAllOsiMatch(true)">חשוף הכל</button>
            <button type="button" class="v-btn" style="padding:5px 11px; font-size:0.8rem;" onclick="revealAllOsiMatch(false)">הסתר לתרגול עצמי</button>
          </div>
        </div>
        <div class="info-grid-3" style="margin-bottom:0;">
          ${slide51Matches.map((m, idx) => {
            const rev = !!window.NETWORKS_STATE.osiMatchRevealed[idx];
            return `
              <button
                type="button"
                onclick="toggleOsiMatchReveal(${idx})"
                style="cursor:pointer; width:100%; text-align:right; font-family:inherit; background:var(--card); border:1px solid ${rev ? m.color : 'var(--border)'}; border-top:4px solid ${m.color}; border-radius:8px; padding:14px 16px; transition:all 0.15s ease;"
              >
                <div style="font-size:0.75rem; font-weight:800; color:var(--muted); margin-bottom:4px;">פעולה בתקשורת (לחץ להיפוך):</div>
                <div style="font-weight:800; font-size:0.96rem; color:var(--text); margin-bottom:10px;">${m.action}</div>
                ${rev ? `
                  <div style="padding:8px 10px; border-radius:6px; background:var(--green-soft); color:var(--green); font-weight:800; font-size:0.9rem; display:flex; justify-content:space-between; align-items:center;">
                    <span>✓ ${m.layer}</span>
                    <code style="font-size:0.75rem;">${m.badge}</code>
                  </div>
                ` : `
                  <div style="padding:8px 10px; border-radius:6px; background:var(--subtle); color:var(--primary); font-weight:700; font-size:0.84rem; text-align:center;">
                    👁️ לחץ לחשיפת השכבה
                  </div>
                `}
              </button>
            `;
          }).join("")}
        </div>
      </div>

      <!-- 6. ALL 10 EXAM QUESTIONS FOR CHAPTER 5 (INTERACTIVE SELF-TEST) -->
      <div class="info-card">
        <div class="info-card-head">
          <div>
            <h3 style="font-size:1.08rem; color:var(--navy-900);">🎯 מבחן דמה מהיר לפרק 5 — כל שאלות מה״ט 2024–2026 ושאלות המצגת (${qs.length} שאלות)</h3>
            <p style="margin:3px 0 0; font-size:0.84rem; color:var(--muted);">בחר תשובה בכל שאלה כדי לקבל משוב מיידי והסבר מלא למבחן</p>
          </div>
          <button type="button" class="v-btn no-print" onclick="resetChapterQuiz('5')">איפוס תשובות</button>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(420px, 1fr)); gap:14px;">
          ${qs.map((item, qIndex) => {
            const picked = picks[item.id];
            const hasPicked = picked !== undefined && picked !== null;
            return `
              <div class="tk-card" style="background:var(--card); border:1px solid var(--border);">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                  <span class="lesson-step-badge">${escapeHtml(item.badge)}</span>
                  <span style="font-size:0.78rem; color:var(--muted); font-weight:700;">שאלה ${qIndex + 1}/${qs.length}</span>
                </div>
                <div style="font-weight:700; font-size:0.96rem; margin-bottom:10px; color:var(--text);">${escapeHtml(item.q)}</div>
                <div>
                  ${item.options.map((opt, idx) => {
                    let cls = "q-opt";
                    if (hasPicked) {
                      if (idx === item.correct) cls += " correct";
                      else if (idx === picked) cls += " wrong";
                    }
                    return `<button type="button" class="${cls}" style="padding:9px 12px; margin-bottom:6px; font-size:0.88rem;" onclick="pickNetChapterQ('${item.id}', ${idx}, ${item.correct})">${escapeHtml(opt)}</button>`;
                  }).join("")}
                </div>
                ${hasPicked ? `
                  <div class="quiz-explain-box">
                    <strong>הסבר למבחן:</strong> ${escapeHtml(item.explain)}
                  </div>
                ` : ""}
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <!-- FOOTER NAVIGATION -->
      <div class="stage-footer-nav no-print">
        <button type="button" class="stage-step-btn" onclick="NETWORKS_STATE.lessonTab='sim'; go('net-ch-5')">
          🧪 לסימולטור האינטראקטיבי של 7 שכבות ה־OSI
        </button>
        <div style="font-size:0.84rem; font-weight:700; color:var(--muted);">הכנה מהירה לבחינה • פרק 5</div>
        <button type="button" class="stage-step-btn primary" onclick="NETWORKS_STATE.lessonTab='learn'; go('net-ch-5')">
          למערך השיעור המלא של פרק 5 ⬅
        </button>
      </div>
    </div>
  `;
};

// ============================================================================
// 1. STRUCTURED SINGLE-CHAPTER LESSON PLAYER (GMAR EXECUTIVE DECK STYLE)
// ============================================================================
window.renderNetworksChapterLesson = function (root, chNum) {
  const chs = window.NETWORKS_DATA.chapters;
  const ch = chs.find(c => String(c.num) === String(chNum)) || chs[chs.length - 1];
  NETWORKS_STATE.activeChapter = ch.num;
  const tab = NETWORKS_STATE.lessonTab || "learn";
  const qs = window.NETWORKS_DATA.chapterQuestions[ch.num] || [];
  const picks = NETWORKS_STATE.chQuizPicks || {};

  const idx = chs.findIndex(c => c.num === ch.num);
  const prevCh = idx > 0 ? chs[idx - 1] : null;
  const nextCh = idx < chs.length - 1 ? chs[idx + 1] : null;

  const heroMetricsByCh = {
    "2": [
      { val: "Switch ◁ Router", sub: "מתג ב־LAN (MAC) • נתב בין רשתות (IP)", color: "#38bdf8" },
      { val: "PAN • LAN • WAN", sub: "סיווג לפי היקף גאוגרפי מרחק", color: "#2dd4bf" },
      { val: "Intra / Extranet", sub: "פנימי לעובדים מול ספקים חיצוניים מורשים", color: "#fbbf24" },
      { val: "IaaS • PaaS • SaaS", sub: "מודלי שירות בענן וחלוקת אחריות על ה־OS", color: "#f472b6" }
    ],
    "3": [
      { val: "פיזית ◁ לוגית", sub: "חיבור הכבלים מול מסלול זרימת המידע", color: "#38bdf8" },
      { val: "Star & Bus", sub: "בידוד תקלת כבל בכוכב מול השבתת שדרה באפיק", color: "#2dd4bf" },
      { val: "n(n-1) / 2", sub: "נוסחת קישורים בסריג מלא (Full Mesh)", color: "#fbbf24" },
      { val: "Fa • Gi • Se", sub: "קריאת ממשקי LAN ו־WAN בתרשימי מה״ט", color: "#f472b6" }
    ],
    "4": [
      { val: "Client / Server", sub: "לקוח יוזם בקשה • שרת מרכזי מספק שירות", color: "#38bdf8" },
      { val: "Peer-to-Peer", sub: "עמיתים שווים (גם לקוח וגם שרת • BitTorrent)", color: "#2dd4bf" },
      { val: "connect()", sub: "הפקודה המזהה קוד צד־לקוח (Client) במבחן", color: "#fbbf24" },
      { val: "bind()", sub: "הפקודה המזהה קוד צד־שרת (Server) במבחן", color: "#f472b6" }
    ],
    "5": [
      { val: "7 שכבות OSI", sub: "יישום (7) • תצוגה (6) • שיחה (5) • תובלה (4) • רשת (3) • קישור (2) • פיזית (1)", color: "#38bdf8" },
      { val: "5 יחידות PDU", sub: "Data • Segment/Datagram • Packet • Frame • Bits", color: "#2dd4bf" },
      { val: "UTF-8 ◁ TLS", sub: "קידוד תווים ללא סודיות מול הצפנה מאובטחת", color: "#fbbf24" },
      { val: "MAC & CRC", sub: "גישה לתווך המשותף + גילוי שגיאות ללא תיקון", color: "#f472b6" }
    ],
    "6": [
      { val: "נחושת • סיב • אלחוט", sub: "אות חשמלי (UTP/STP) • אור (Fiber) • רדיו (WLAN)", color: "#38bdf8" },
      { val: "Single ◁ Multi-Mode", sub: "חד־אופני למרחק גדול • רב־אופני למרחק קצר", color: "#2dd4bf" },
      { val: "T = 1/f • λ = v/f", sub: "2MHz → 0.5μs • תדירות גבוהה ← אורך גל קצר", color: "#fbbf24" },
      { val: "MHz ◁ Mbps", sub: "MHz = תדירות (Cat 6) • Mbps = קצב נתונים", color: "#f472b6" }
    ],
    "7": [
      { val: "64–1518 Bytes", sub: "מסגרת Ethernet (6+6+2 + 46..1500 + 4B FCS)", color: "#38bdf8" },
      { val: "CSMA/CD ◁ Token", sub: "גישה תחרותית (Backoff) מול מבוקרת (אסימון 3B)", color: "#2dd4bf" },
      { val: "Full-Duplex Switch", sub: "ללא התנגשויות וללא CSMA/CD (מבחן 2026!)", color: "#fbbf24" },
      { val: "Collision ◁ Broadcast", sub: "Switch מפריד התנגשות • Router מפריד שידור", color: "#f472b6" }
    ],
    "8": [
      { val: "NIC • Hub • Switch", sub: "FCS משליך פגומה • לומד ממקור • Flooding ב־VLAN", color: "#38bdf8" },
      { val: "VLAN • 802.1Q • DTP", sub: "תג 4B בין Src MAC לסוג • auto+auto ≠ Trunk", color: "#2dd4bf" },
      { val: "Router & Next Hop", sub: "יוצר מסגרת MAC חדשה • IP נשאר קבוע", color: "#fbbf24" },
      { val: "ACL & Wildcard", sub: "First Match • Implicit Deny • TFTP = UDP/69", color: "#f472b6" }
    ]
  };
  const metrics = heroMetricsByCh[ch.num] || heroMetricsByCh["8"];
  const topColors = ["#0284c7", "#0d9488", "#d97706", "#e11d48", "#7c3aed"];
  const stepBadgeStyles = [
    "color:#0284c7; background:#e0f2fe;",
    "color:#0d9488; background:#ccfbf1;",
    "color:#b45309; background:#fef3c7;",
    "color:#be123c; background:#ffe4e6;",
    "color:#6d28d9; background:#ede9fe;"
  ];

  let tabBodyHtml = "";

  if (tab === "learn") {
    tabBodyHtml = `
      <!-- 4-COLUMN PIPELINE OVERVIEW CARDS (Exact Gmar Style) -->
      <h3 style="font-size:1.12rem; color:var(--navy-900); margin-bottom:12px;">אינפוגרפיקת יחידות הלימוד בפרק ${ch.num} (${ch.cards.length} יחידות ליבה):</h3>
      <div class="pipeline-grid" style="grid-template-columns:repeat(${Math.min(ch.cards.length, 4)}, 1fr);">
        ${ch.cards.slice(0, 4).map((c, i) => `
          <div class="pipeline-node" style="border-top-color:${topColors[i % topColors.length]};">
            <span class="pipeline-step-num" style="${stepBadgeStyles[i % stepBadgeStyles.length]}">${c.step || ("שלב 0" + (i + 1))}</span>
            <div class="pipeline-title">${c.title}</div>
            <p class="pipeline-desc">${c.items[0].replace(/<[^>]+>/g, "")}</p>
          </div>
        `).join("")}
      </div>

      <!-- GOLDEN RULE BOX -->
      <div class="lesson-callout">
        <div class="lesson-callout-title">💡 כלל הזהב למבחן בפרק ${ch.num}:</div>
        <div>${ch.goldenRule}</div>
      </div>

      <!-- DETAILED UNITS IN GMAR INFO-CARD + DIAMOND BULLETS FORMAT -->
      <div class="lesson-units-stack">
        ${ch.cards.map((c, i) => `
          <section class="info-card" style="border-top:4px solid ${topColors[i % topColors.length]};">
            <div class="info-card-head">
              <h3 style="font-size:1.08rem; color:var(--navy-900);">📌 ${c.title}</h3>
              <span class="auth-badge" style="margin:0; ${stepBadgeStyles[i % stepBadgeStyles.length]}">${c.step || ""}</span>
            </div>
            <div class="info-grid-2" style="margin-bottom:0;">
              ${c.items.map(it => `
                <div class="diamond-point-box">
                  <span style="color:${topColors[i % topColors.length]}; font-weight:900; margin-top:2px;">◆</span>
                  <span style="font-size:0.92rem; line-height:1.68;">${it}</span>
                </div>
              `).join("")}
            </div>
          </section>
        `).join("")}
      </div>

      ${ch.hasOsiTable ? renderOsiSummaryTableHtml() : ""}
      ${ch.hasMediaTable ? renderMediaSummaryTableHtml() : ""}
      ${ch.hasMacAccessTable ? renderMacAccessSummaryTableHtml() : ""}
      ${ch.hasDevicesTable ? renderDevicesSummaryTableHtml() : ""}

      <div class="lesson-bottom-nav">
        <button type="button" class="stage-step-btn primary" onclick="NETWORKS_STATE.lessonTab='sim'; renderMain(); window.scrollTo({top:0,behavior:'smooth'});">
          המשך לשלב 2: הדמיה אינטראקטיבית לפרק ${ch.num} ⬅
        </button>
        <button type="button" class="stage-step-btn" onclick="NETWORKS_STATE.lessonTab='quiz'; renderMain(); window.scrollTo({top:0,behavior:'smooth'});">
          מעבר לשאלות תרגול מה״ט (${qs.length} שאלות)
        </button>
      </div>
    `;
  } else if (tab === "sim") {
    tabBodyHtml = `
      ${renderChapterSpecificSimulator(ch.num)}
      <div class="lesson-bottom-nav">
        <button type="button" class="stage-step-btn" onclick="NETWORKS_STATE.lessonTab='learn'; renderMain(); window.scrollTo({top:0,behavior:'smooth'});">
          ➡ חזרה לסיכום השיעור
        </button>
        <button type="button" class="stage-step-btn primary" onclick="NETWORKS_STATE.lessonTab='quiz'; renderMain(); window.scrollTo({top:0,behavior:'smooth'});">
          המשך לשלב 3: תרגול שאלות מה״ט לפרק ${ch.num} ⬅
        </button>
      </div>
    `;
  } else if (tab === "quiz") {
    tabBodyHtml = `
      <div class="info-card">
        <div class="info-card-head">
          <div>
            <span class="v-chip blue">תרגול ממוקד • פרק ${ch.num}</span>
            <h3 style="margin-top:4px;">שאלות חזרה ומבחני מה״ט — ${ch.shortTitle}</h3>
          </div>
          <button type="button" class="v-btn" onclick="resetChapterQuiz('${ch.num}')">איפוס תשובות בפרק זה</button>
        </div>

        <div style="display:flex; flex-direction:column; gap:14px;">
          ${qs.map((item, qIndex) => {
            const picked = picks[item.id];
            const hasPicked = picked !== undefined && picked !== null;
            return `
              <div class="lesson-unit-card" style="margin:0;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                  <span class="lesson-step-badge">${escapeHtml(item.badge)}</span>
                  <span style="font-size:0.8rem; color:var(--muted);">שאלה ${qIndex + 1} מתוך ${qs.length}</span>
                </div>
                <div style="font-weight:700; font-size:1.02rem; margin-bottom:12px; color:var(--text);">${escapeHtml(item.q)}</div>
                <div>
                  ${item.options.map((opt, idx) => {
                    let cls = "q-opt";
                    if (hasPicked) {
                      if (idx === item.correct) cls += " correct";
                      else if (idx === picked) cls += " wrong";
                    }
                    return `<button type="button" class="${cls}" onclick="pickNetChapterQ('${item.id}', ${idx}, ${item.correct})">${escapeHtml(opt)}</button>`;
                  }).join("")}
                </div>
                ${hasPicked ? `
                  <div class="quiz-explain-box">
                    <strong>הסבר מלא:</strong> ${escapeHtml(item.explain)}
                  </div>
                ` : ""}
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <div class="lesson-bottom-nav">
        <button type="button" class="stage-step-btn" onclick="NETWORKS_STATE.lessonTab='sim'; renderMain(); window.scrollTo({top:0,behavior:'smooth'});">
          ➡ חזרה להדמיה האינטראקטיבית
        </button>
        <button type="button" class="stage-step-btn primary" onclick="NETWORKS_STATE.lessonTab='pdf'; renderMain(); window.scrollTo({top:0,behavior:'smooth'});">
          המשך לשלב 4: צפייה במצגת המקורית (${ch.slidesCount} שקופיות) ⬅
        </button>
      </div>
    `;
  } else if (tab === "pdf") {
    tabBodyHtml = `
      <div class="info-card">
        <div class="info-card-head">
          <div>
            <span class="v-chip blue">מצגת המרצה המקורית • ${ch.slidesCount} שקופיות</span>
            <h3 style="margin-top:4px;">${ch.title}</h3>
          </div>
          <a class="v-btn primary" href="${ch.pdfPath}" target="_blank" rel="noopener noreferrer">פתח PDF במסך מלא בחלון חדש ↗</a>
        </div>
        <div style="border:1px solid var(--border); border-radius:8px; overflow:hidden; background:#0f172a;">
          <iframe src="${ch.pdfPath}" title="${escapeHtml(ch.title)}" style="width:100%; height:720px; border:none; display:block;"></iframe>
        </div>
      </div>
    `;
  }

  root.innerHTML = `
    <div class="deck-stage-block">
      <!-- GMAR-STYLE EXECUTIVE HERO BANNER -->
      <div class="stage-hero-banner">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px;">
          <div>
            <span class="stage-kicker">שאלון מה״ט 714913 • פרק 0${ch.num} • ${ch.slidesCount} שקופיות במצגת</span>
            <h1 class="stage-main-title">${ch.title}</h1>
            <p class="stage-main-lead">${ch.tagline}</p>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            ${(ch.num === "5" || ch.num === "6" || ch.num === "7" || ch.num === "8") ? `<button type="button" class="hdr-btn" style="background:#0d9488; border-color:#2dd4bf;" onclick="NETWORKS_STATE.examPrepChapter='${ch.num}'; go('net-osi-exam')">⚡ שליף הכנה מהירה לבחינה (פרק ${ch.num})</button>` : ""}
            ${ch.num === "8" ? `<button type="button" class="hdr-btn" style="background:#0284c7; border-color:#38bdf8;" onclick="go('net-hw-8')">📝 דף עבודה פרק 8 (28 שאלות)</button>` : ""}
            <a class="hdr-btn" href="${ch.pdfPath}" target="_blank" rel="noopener noreferrer">📊 פתח מצגת PDF ↗</a>
          </div>
        </div>

        <!-- 4 Key Metrics Inside Hero -->
        <div class="hero-metrics-grid">
          ${metrics.map(m => `
            <div>
              <div style="font-size:1.38rem; font-weight:800; color:${m.color};">${m.val}</div>
              <div style="font-size:0.8rem; color:#cbd5e1;">${m.sub}</div>
            </div>
          `).join("")}
        </div>

        <!-- 4 STRUCTURED LESSON TABS INSIDE HERO -->
        <div class="hero-tabs-bar" role="tablist">
          <button type="button" class="hero-tab-btn ${tab === 'learn' ? 'active' : ''}" onclick="NETWORKS_STATE.lessonTab='learn'; renderMain();">
            1. מערך השיעור וסיכום (${ch.cards.length} יחידות)
          </button>
          <button type="button" class="hero-tab-btn ${tab === 'sim' ? 'active' : ''}" onclick="NETWORKS_STATE.lessonTab='sim'; renderMain();">
            2. הדמיה אינטראקטיבית
          </button>
          <button type="button" class="hero-tab-btn ${tab === 'quiz' ? 'active' : ''}" onclick="NETWORKS_STATE.lessonTab='quiz'; renderMain();">
            3. תרגול ושאלות מה״ט (${qs.length})
          </button>
          <button type="button" class="hero-tab-btn ${tab === 'pdf' ? 'active' : ''}" onclick="NETWORKS_STATE.lessonTab='pdf'; renderMain();">
            4. המצגת המקורית (PDF)
          </button>
        </div>
      </div>

      ${tabBodyHtml}

      <!-- CHAPTER-TO-CHAPTER FOOTER NAVIGATION -->
      <div class="stage-footer-nav">
        ${prevCh
          ? `<button type="button" class="stage-step-btn" onclick="NETWORKS_STATE.lessonTab='learn'; go('net-ch-${prevCh.num}')">➡ לפרק הקודם: פרק ${prevCh.num} (${prevCh.shortTitle})</button>`
          : `<button type="button" class="stage-step-btn" onclick="go('net-osi-exam')">➡ להכנה מהירה לבחינה (פרק 5 OSI)</button>`}
        <div style="font-size:0.84rem; font-weight:700; color:var(--muted);">פרק ${ch.num} • שאלון 714913</div>
        ${nextCh
          ? `<button type="button" class="stage-step-btn primary" onclick="NETWORKS_STATE.lessonTab='learn'; go('net-ch-${nextCh.num}')">לפרק הבא: פרק ${nextCh.num} (${nextCh.shortTitle}) ⬅</button>`
          : `<button type="button" class="stage-step-btn primary" onclick="go('net-hw')">לדף העבודה המסכם (100 נק׳) ⬅</button>`}
      </div>
    </div>
  `;
};

window.resetChapterQuiz = function (chNum) {
  const qs = window.NETWORKS_DATA.chapterQuestions[chNum] || [];
  qs.forEach(q => { delete NETWORKS_STATE.chQuizPicks[q.id]; });
  localStorage.setItem("net_ch_quiz_picks", JSON.stringify(NETWORKS_STATE.chQuizPicks));
  renderMain();
};

function renderOsiSummaryTableHtml() {
  return `
    <div class="lesson-unit-card">
      <div class="lesson-unit-head">
        <span class="lesson-step-badge">טבלת סיכום למבחן (שקופית 25)</span>
        <h3>טבלת 7 שכבות מודל ה־OSI ויחידות המידע (PDU)</h3>
      </div>
      <div style="overflow-x:auto;">
        <table class="clean-study-table">
          <thead>
            <tr>
              <th>#</th>
              <th>שם השכבה</th>
              <th>תפקיד מרכזי</th>
              <th>פרוטוקולים / רכיבים</th>
              <th>יחידת מידע (PDU)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>7</strong></td>
              <td><strong>יישום (Application)</strong></td>
              <td>שירותי רשת לתוכנות המשתמש</td>
              <td><code>HTTP/HTTPS</code>, <code>DNS</code>, <code>DHCP</code>, <code>FTP</code></td>
              <td><code>Data</code></td>
            </tr>
            <tr>
              <td><strong>6</strong></td>
              <td><strong>תצוגה (Presentation)</strong></td>
              <td>ייצוג, קידוד (Encoding), דחיסה והצפנה (Encryption)</td>
              <td><code>UTF-8</code>, <code>JSON</code>, <code>TLS</code>, <code>JPEG/ZIP</code></td>
              <td><code>Data</code></td>
            </tr>
            <tr>
              <td><strong>5</strong></td>
              <td><strong>שיחה (Session)</strong></td>
              <td>ניהול שיחה לוגית + כיווניות תקשורת בסילבוס</td>
              <td><code>Session</code>, <code>Simplex / Half / Full-Duplex</code></td>
              <td><code>Data</code></td>
            </tr>
            <tr>
              <td><strong>4</strong></td>
              <td><strong>תובלה (Transport)</strong></td>
              <td>תקשורת בין תהליכים לפי <code>Port</code>, אמינות ו־<code>ACK</code></td>
              <td><code>TCP</code> (אמין + ACK), <code>UDP</code>, <code>Ports 80/443/53/22</code></td>
              <td><code>Segment / Datagram</code></td>
            </tr>
            <tr>
              <td><strong>3</strong></td>
              <td><strong>רשת (Network)</strong></td>
              <td>כתובות לוגיות (<code>IP</code>) וניתוב בין רשתות (<code>Next Hop</code>)</td>
              <td><code>IP</code>, <code>ICMP</code>, <code>Router (נתב)</code></td>
              <td><code>Packet</code></td>
            </tr>
            <tr>
              <td><strong>2</strong></td>
              <td><strong>קישור נתונים (Data Link)</strong></td>
              <td>מסירה מקומית, גישה לתווך (<code>MAC</code>) וגילוי שגיאות (<code>CRC</code>)</td>
              <td><code>Ethernet</code>, <code>MAC</code>, <code>LLC</code>, <code>CRC/FCS</code>, <code>Switch</code></td>
              <td><code>Frame</code></td>
            </tr>
            <tr>
              <td><strong>1</strong></td>
              <td><strong>פיזית (Physical)</strong></td>
              <td>העברת ביטים כאותות חשמליים, אופטיים או רדיו בתווך</td>
              <td>כבל נחושת, סיב אופטי, גלי רדיו, <code>Hub</code>, <code>Repeater</code></td>
              <td><code>Bits</code></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderMediaSummaryTableHtml() {
  return `
    <div class="info-card" style="margin-bottom:20px;">
      <div class="info-card-head">
        <div>
          <h3 style="font-size:1.08rem; color:var(--navy-900);">📋 טבלת שליף מסכמת לפרק 6 — השוואת סוגי התווך וסיבים אופטיים (שקופיות 4, 22, 30, 57)</h3>
          <p style="margin:2px 0 0; font-size:0.84rem; color:var(--muted);">השוואה מלאה בין כבלי נחושת (UTP/STP), סיב רב־אופני (Multi-Mode), סיב חד־אופני (Single-Mode) ותקשורת אלחוטית (WLAN)</p>
        </div>
        <span class="auth-badge" style="margin:0;">חובה למבחן מה״ט</span>
      </div>
      <div class="clean-table-wrap">
        <table class="clean-study-table">
          <thead>
            <tr>
              <th>סוג התווך</th>
              <th>האות הפיזי שעובר בתווך</th>
              <th>מבנה, מחבר ומושגי מפתח</th>
              <th>יתרונות ומרחק אופייני</th>
              <th>רגישות להפרעות ושימוש במבחן</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>כבל נחושת UTP</strong><br/><span style="font-size:0.78rem; color:var(--muted);">Unshielded Twisted Pair</span></td>
              <td><strong>אות חשמלי</strong></td>
              <td>4 זוגות שזורים (8 מוליכים), מחבר <code>RJ-45</code>, ללא סיכוך מתכתי, קטגוריות <code>Cat 5e / 6 / 6A</code> (נמדדות ב־<code>MHz</code>)</td>
              <td>זול, גמיש, קל להתקנה ותומך ב־<strong><code>PoE</code> (חשמל + נתונים)</strong> למרחק עד כ־100 מטר ב־LAN</td>
              <td>השזירה מפחיתה <code>Crosstalk</code>, אך רגיש ל־<code>EMI</code> חזק; מתאים ל<strong>משרד רגיל, כיתה ובית</strong></td>
            </tr>
            <tr>
              <td><strong>כבל נחושת STP / FTP / S-FTP</strong><br/><span style="font-size:0.78rem; color:var(--muted);">Shielded / Foiled Twisted Pair</span></td>
              <td><strong>אות חשמלי</strong></td>
              <td>4 זוגות שזורים + רדיד אלומיניום ו/או מעטפת סיכוך מתכתית סביב הזוגות והכבל</td>
              <td>הגנה גבוהה מפני הפרעות אלקטרומגנטיות ותמיכה ב־<code>PoE</code></td>
              <td>יקר וכבד יותר מ־UTP; מתאים ל<strong>מפעל או סביבה תעשייתית רועשת ליד מנועים וכבלי חשמל</strong></td>
            </tr>
            <tr>
              <td><strong>סיב אופטי רב־אופני (Multi-Mode)</strong><br/><span style="font-size:0.78rem; color:var(--muted);">MMF • שקופיות 28, 30</span></td>
              <td><strong>אות אור (פולסי אור / LED / לייזר)</strong></td>
              <td><strong>ליבה רחבה יחסית (<code>Core</code>)</strong> + מעטפת (<code>Cladding</code>) עם החזרה פנימית מלאה; <strong>כמה אופני/מסלולי אור בו־זמנית</strong></td>
              <td>קצב גבוה, <strong>בידוד חשמלי מלא</strong>; מיועד ל<strong>מרחקים קצרים עד בינוניים</strong> (עקב <strong>נפיצה אופנית גבוהה — <code>Modal Dispersion</code></strong>)</td>
              <td><strong>חסין ב־100% להפרעות חשמליות (<code>EMI</code>)</strong> ואינו מעביר חשמל; מתאים ל<strong>חיבור בתוך בניינים ובין בניינים בקמפוס</strong></td>
            </tr>
            <tr>
              <td><strong>סיב אופטי חד־אופני (Single-Mode)</strong><br/><span style="font-size:0.78rem; color:var(--muted);">SMF • מבחן מה״ט 2026!</span></td>
              <td><strong>אות אור (לייזר ממוקד)</strong></td>
              <td><strong>ליבה צרה מאוד (<code>Core</code>)</strong> + מעטפת (<code>Cladding</code>); <strong>אופן/מסלול אופטי עיקרי אחד בלבד</strong></td>
              <td><strong>נפיצה אופנית נמוכה מאוד</strong> והנחתה נמוכה ← מיועד ל<strong>מרחקים ארוכים וגדולים מאוד</strong> ובקצבים גבוהים</td>
              <td><strong>חסין ב־100% ל־<code>EMI</code></strong> ומבודד חשמלית; מתאים ל<strong>קישורי ספקיות, ליבה ומטרו בין ערים (למשל ת״א–הונג קונג)</strong></td>
            </tr>
            <tr>
              <td><strong>תקשורת אלחוטית (Wireless)</strong><br/><span style="font-size:0.78rem; color:var(--muted);">WLAN / Wi-Fi / Bluetooth / WiMAX</span></td>
              <td><strong>גל אלקטרומגנטי (רדיו / מיקרוגל)</strong></td>
              <td>אנטנות, תדירות <code>f</code> (<code>T = 1/f</code>), אורך גל <code>λ = v/f</code>, תקן <code>IEEE 802.11</code>, שם רשת <strong><code>SSID</code> (מבחן 2025!)</strong></td>
              <td>ניידות מלאה ללא כבל לכל משתמש; מצב <code>Infrastructure</code> (דרך <code>AP</code>) או <code>Ad Hoc</code> (ישיר / כל מחשב כנתב במבחן 2026)</td>
              <td>תווך משותף הרגיש למרחק, קירות, החזרות (<code>Multipath</code>) והפרעות תדר סמוכות</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderMacAccessSummaryTableHtml() {
  return `
    <div class="info-card" style="margin-bottom:20px;">
      <div class="info-card-head">
        <div>
          <h3 style="font-size:1.08rem; color:var(--navy-900);">📋 טבלת שליף מסכמת לפרק 7 — השוואת 3 סביבות גישה לתווך ורכיבי רשת (שקופיות 17, 34–36)</h3>
          <p style="margin:2px 0 0; font-size:0.84rem; color:var(--muted);">השוואה מלאה בין Ethernet קלאסי משותף (CSMA/CD), טבעת אסימון (Token Ring) ו־Ethernet מודרני ממותג (Full-Duplex) + הפרדת תחומי התנגשות ושידור</p>
        </div>
        <span class="auth-badge" style="margin:0;">חובה למבחן מה״ט</span>
      </div>
      <div class="clean-table-wrap">
        <table class="clean-study-table">
          <thead>
            <tr>
              <th>סביבה / שיטת גישה</th>
              <th>סוג הגישה ומתי מותר לשדר?</th>
              <th>האם יש התנגשויות (Collisions)?</th>
              <th>מנגנון בקרה והתאוששות מתקלות</th>
              <th>מבנה מסגרת וכלל זהב למבחן</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Ethernet קלאסי משותף</strong><br/><span style="font-size:0.78rem; color:var(--muted);">Bus / Hub • Half-Duplex (IEEE 802.3)</span></td>
              <td><strong>גישה תחרותית</strong>: כל תחנה מאזינה לערוץ ומשדרת כשהוא פנוי (ללא תור קבוע)</td>
              <td><strong>כן!</strong> עקב <strong>זמן התפשטות האות (<code>Propagation Delay</code>)</strong> שתי תחנות עלולות לשמוע שקט ולשדר יחד</td>
              <td><strong><code>CSMA/CD</code></strong>: האזנה (CS) ← גישה משותפת (MA) ← זיהוי התנגשות בזמן שידור (CD) ← עצירה ואות התרעה (Jam) ← המתנה אקראית (<code>Binary Exponential Backoff</code>: 0..1, 0..3, 0..7)</td>
              <td>מסגרת <code>64–1518 Bytes</code> (<code>6B Dest + 6B Src + 2B Type + 46..1500B Data/Pad + 4B FCS</code>). <strong>מינימום 64B נועד לזיהוי התנגשות בזמן שידור!</strong> ב־Hub כולם ב<strong>תחום התנגשות אחד</strong></td>
            </tr>
            <tr>
              <td><strong>טבעת אסימון (Token Ring)</strong><br/><span style="font-size:0.78rem; color:var(--muted);">טבעת לוגית • גישה מבוקרת</span></td>
              <td><strong>גישה מבוקרת (לפי תור)</strong>: רק התחנה שמחזיקה ב<strong>אסימון (<code>Token</code>)</strong> רשאית להתחיל לשדר</td>
              <td><strong>לא!</strong> אין התנגשויות גישה רגילות משום שרק מחזיק האסימון משדר בכל רגע (אין <code>CSMA/CD</code>)</td>
              <td><strong>תחנת הפיקוח (<code>Active Monitor</code>)</strong> מטפלת ב־3 תקלות: (א) אסימון שאבד ← יצירת אסימון חדש; (ב) מסגרת שממשיכה להסתובב בטבעת ← הסרתה; (ג) בידוד/עקיפת תחנה תקולה</td>
              <td><strong>מסגרת אסימון קצרה = <code>3 Bytes</code> (<code>SD | AC | ED</code>)</strong> ללא מידע משתמש. מסגרת נתונים = <code>SD|AC|FC|DA|SA|DATA|FCS|ED|FS</code>. היעד <code>C</code> מעתיק ומסמן קבלה, והשולח <code>A</code> מסיר את המסגרת מהטבעת!</td>
            </tr>
            <tr>
              <td><strong>Ethernet מודרני ממותג</strong><br/><span style="font-size:0.78rem; color:var(--muted);">Switch • Full-Duplex (מבחן 2026!)</span></td>
              <td><strong>דו־כיווני מלא (<code>Full-Duplex</code>)</strong>: לכל מחשב קישור נפרד למתג עם ערוץ שידור וקליטה בו־זמנית</td>
              <td><strong>לא!</strong> שני הקצוות משדרים וקולטים במקביל בלי להתנגש כלל</td>
              <td><strong>אין צורך ב־<code>CSMA/CD</code>!</strong> (שאלת מבחן מה״ט 2026 סעיף י״ב: המתג מפריד מקטעים ומאפשר <code>Full-Duplex</code>)</td>
              <td><strong>מתג (<code>Switch</code>) מפריד תחומי התנגשות</strong> (כל פורט = תחום התנגשות נפרד), אך <strong>אינו מפריד תחום שידור (<code>Broadcast</code>)</strong> — רק <strong>נתב (<code>Router</code>)</strong> מפריד תחומי שידור!</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderDevicesSummaryTableHtml() {
  return `
    <div class="info-card" style="margin-bottom:20px;">
      <div class="info-card-head">
        <div>
          <h3 style="font-size:1.08rem; color:var(--navy-900);">📋 טבלת שליף מסכמת לפרק 8 — ציוד תקשורת, VLAN/Trunk ו־ACL (שקופיות 3, 8, 28, 38, 53, 71)</h3>
          <p style="margin:2px 0 0; font-size:0.84rem; color:var(--muted);">השוואה מלאה בין NIC, מודם, רכזת (Hub), מתג (Switch / VLAN / Trunk / DTP), נתב (Router) ורשימת בקרת גישה (ACL)</p>
        </div>
        <span class="auth-badge" style="margin:0;">חובה למבחן מה״ט</span>
      </div>
      <div class="clean-table-wrap">
        <table class="clean-study-table">
          <thead>
            <tr>
              <th>רכיב / מנגנון</th>
              <th>שכבה</th>
              <th>לפי מה מקבל החלטה?</th>
              <th>אופן פעולה ופקודות מפתח</th>
              <th>מלכודת מבחן שחובה לזכור</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>כרטיס רשת (NIC)</strong><br/><span style="font-size:0.78rem; color:var(--muted);">שקופיות 5–7</span></td>
              <td><strong>1–2</strong></td>
              <td>תקינות <code>FCS</code> + כתובת <code>MAC</code></td>
              <td>ממיר סיביות לאותות ולהפך; בודק <code>FCS</code> וכתובת יעד (שלו או <code>Broadcast</code>) לפני מסירה ל־OS</td>
              <td><strong>מסגרת פגומה ב־<code>FCS</code> מושלכת מיד</strong> גם אם ה־<code>MAC</code> מתאים למחשב (שאלה 1 בדף עבודה — לא <code>ARP</code>!)</td>
            </tr>
            <tr>
              <td><strong>מודם (Modem)</strong><br/><span style="font-size:0.78rem; color:var(--muted);">שקופית 8</span></td>
              <td><strong>1</strong></td>
              <td>התאמת אותות</td>
              <td>מתאים אותות בשליחה ובקליטה בין הציוד הביתי לתשתית ספק האינטרנט</td>
              <td><strong>מודם</strong> = התאמת אותות לתשתית; <strong>נתב</strong> = בחירת מסלול לפי כתובות <code>IP</code>!</td>
            </tr>
            <tr>
              <td><strong>רכזת (Hub)</strong><br/><span style="font-size:0.78rem; color:var(--muted);">שקופיות 9–10</span></td>
              <td><strong>1</strong></td>
              <td>אין החלטה</td>
              <td>משחזרת את האות הפיזי לכל שאר היציאות בלי לקרוא כתובות <code>MAC</code></td>
              <td>כל המחשבים ברכזת חולקים <strong>תחום התנגשות אחד</strong>; רכזת אינה יוצרת מסגרת <code>Broadcast</code></td>
            </tr>
            <tr>
              <td><strong>מתג (Switch) + VLAN / Trunk</strong><br/><span style="font-size:0.78rem; color:var(--muted);">שקופיות 11–43</span></td>
              <td><strong>2</strong></td>
              <td>כתובת פיזית <code>MAC</code> + שיוך <code>VLAN</code></td>
              <td>לומד מ־<strong><code>Source MAC</code></strong>, מעביר לפי <strong><code>Dest MAC</code></strong>. יעד לא מוכר = <code>Flooding</code> ב־<code>VLAN</code> בלבד (חוץ מהכניסה). <code>show vlan brief</code> / <code>show interfaces trunk</code></td>
              <td>כל <code>VLAN</code> = תחום שידור נפרד! בין <code>VLAN</code>ים חובה <strong>נתב/שכבה 3</strong>. תג <code>802.1Q</code> = <strong>4B בין <code>Src MAC</code> ל־<code>Type</code></strong>. ב־<code>DTP</code>: <code>auto+auto</code> = לא נוצר <code>Trunk</code>!</td>
            </tr>
            <tr>
              <td><strong>נתב (Router)</strong><br/><span style="font-size:0.78rem; color:var(--muted);">שקופיות 44–47, 70</span></td>
              <td><strong>3</strong></td>
              <td>כתובת לוגית <code>IP</code> וטבלת ניתוב</td>
              <td>מזהה רשת יעד (<code>/24</code>), בוחר יציאה או <code>Next Hop</code> (<code>10.0.0.2</code>), ויוצר מסגרת <code>MAC</code> חדשה</td>
              <td>כתובות ה־<code>MAC</code> משתנות בין קישורים; כתובות ה־<code>IP</code> של המקור והיעד נשארות זהות!</td>
            </tr>
            <tr>
              <td><strong>רשימת בקרת גישה (ACL)</strong><br/><span style="font-size:0.78rem; color:var(--muted);">שקופיות 48–70</span></td>
              <td><strong>3–4</strong></td>
              <td>חוקי סינון (מקור, יעד, פרוטוקול, פורט)</td>
              <td><code>Standard</code> = מקור בלבד | <code>Extended</code> = מקור+יעד+פרוטוקול+פורט. שיוך חובה: <code>ip access-group NAME in/out</code></td>
              <td><strong><code>First Match Wins</code></strong> + <strong><code>Implicit Deny</code></strong> בסוף! <code>Wildcard</code>: <code>0</code>=זהה, <code>255</code>=משתנה. <strong>SQL=TCP/1433, HTTP=TCP/80, TFTP=UDP/69</strong></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// ============================================================================
// 2. CHAPTER-SPECIFIC INTERACTIVE SIMULATOR (ONLY THE ACTIVE CHAPTER'S LAB!)
// ============================================================================
function renderChapterSpecificSimulator(chNum) {
  const st = window.NETWORKS_STATE;

  if (String(chNum) === "8") {
    const swScenarios = {
      known_unicast: {
        title: "תרחיש 1: יעד מוכר (Known Unicast) + למידה מכתובת המקור (שאלה 4 בדף העבודה, שקופיות 17–18)",
        incoming: "מסגרת נכנסת ביציאה 5 (VLAN 10) • Source MAC: CC:CC:CC:CC:CC:CC (לא בטבלה) • Dest MAC: BB:BB:BB:BB:BB:BB (מופיעה בטבלה ביציאה 7)",
        actionTitle: "1. המתג לומד CC:CC ביציאה 5 ← 2. מעביר ישירות ליציאה 7 בלבד!",
        outputs: ["יציאה 7 בלבד (Unicast ישיר)"],
        blocked: ["אין Flooding לשאר היציאות"],
        why: "המתג תמיד לומד קודם את כתובת המקור (Source MAC) ביציאת הכניסה (5), ואז מחפש את כתובת היעד בטבלת ה־MAC. מאחר שהיעד מוכר ביציאה 7 — המסגרת עוברת רק לשם!"
      },
      unknown_vlan10: {
        title: "תרחיש 2: יעד לא מוכר עם VLANים נפרדים (שאלה 5 בדף העבודה, שקופיות 14, 19)",
        incoming: "יציאות 1–4 משויכות ל־VLAN 10 • יציאה 5 משויכת ל־VLAN 20 • מסגרת נכנסת ביציאה 2 אל Dest MAC לא מוכר",
        actionTitle: "Unknown Unicast Flooding רק בתוך VLAN 10 (חוץ מיציאת הכניסה 2)!",
        outputs: ["יציאה 1 (VLAN 10)", "יציאה 3 (VLAN 10)", "יציאה 4 (VLAN 10)"],
        blocked: ["יציאה 2 (יציאת הכניסה — לא חוזר!)", "יציאה 5 (VLAN 20 — תחום שידור נפרד!)"],
        why: "כל VLAN הוא תחום שידור נפרד! לכן הפצת Flooding מוגבלת אך ורק לשאר היציאות הפעילות באותו VLAN 10 (יציאות 1, 3 ו־4 בלבד) ולעולם אינה חוצה אל VLAN 20!"
      },
      broadcast_arp: {
        title: "תרחיש 3: בקשת ARP (Broadcast FF:FF:FF:FF:FF:FF) לעומת Flooding (שאלות 6–7, שקופיות 20–21)",
        incoming: "מחשב א׳ יודע IP של מחשב ב׳ אך לא יודע את ה־MAC שלו ← שולח ARP Request לכתובת FF:FF:FF:FF:FF:FF",
        actionTitle: "ARP מגלה MAC עבור המחשב • המתג מפיץ את ה־Broadcast לכל יציאות ה־VLAN!",
        outputs: ["כל שאר היציאות באותו VLAN (חוץ מיציאת הכניסה)"],
        blocked: ["יציאות ב־VLAN אחר + יציאת הכניסה"],
        why: "הבחנה קריטית למבחן: ARP עוזר למחשב לגלות כתובת MAC לפי IP. Flooding היא פעולת ההפצה של המתג כשכתובת ה־MAC כבר קיימת במסגרת אבל המתג לא יודע באיזו יציאה היעד נמצא."
      },
      nic_fcs_fail: {
        title: "תרחיש 4 (הערת המרצה לשאלה 1!): מסגרת פגומה ב־FCS בכרטיס הרשת (NIC, שקופית 7)",
        incoming: "כרטיס הרשת קולט מסגרת שכתובת היעד שלה היא בדיוק ה־MAC של המחשב — אך בדיקת התקינות (FCS) נכשלת!",
        actionTitle: "❌ המסגרת מושלכת מיד ע״י כרטיס הרשת (אינה עוברת ל־OS ואינה שולחת ARP!)",
        outputs: ["0 — המסגרת נזרקת בשכבה 2"],
        blocked: ["לא מועברת למערכת ההפעלה", "לא נשלחת בקשת ARP"],
        why: "לפי שקופית 7 ('מה קורה בזמן קליטה?'): כרטיס הרשת בודק תקינות באמצעות FCS; מסגרת פגומה מושלכת תמיד גם אם כתובת ה־MAC תואמת למחשב!"
      }
    };
    const swInfo = swScenarios[st.swSimScenario] || swScenarios.unknown_vlan10;

    const sideA = st.dtpSideA || "desirable";
    const sideB = st.dtpSideB || "auto";
    const trunkFormed = !(sideA === "auto" && sideB === "auto");
    const dtpModeLabels = {
      desirable: "dynamic desirable (יוזם)",
      auto: "dynamic auto (ממתין)",
      trunk: "switchport mode trunk (ידני קבוע)"
    };
    const dtpExplain = (sideA === "auto" && sideB === "auto")
      ? "❌ לא נוצר Trunk! שני הצדדים במצב המתנה (dynamic auto) — אף צד אינו יוזם הקמת Trunk (שקופית 32 דוגמה ב׳, שאלה 14 בדף העבודה!). הקישור נשאר Access."
      : (sideA === "trunk" || sideB === "trunk")
        ? "✅ נוצר קישור Trunk! צד אחד לפחות מוגדר ידנית כ־Trunk (switchport mode trunk), או ששניהם הוגדרו ידנית ללא תלות ב־DTP (שקופית 37)."
        : "✅ נוצר קישור Trunk באמצעות DTP! צד אחד לפחות במצב יוזם (dynamic desirable) שולח בקשה והצד השני מסכים (שקופית 32 דוגמה א׳, שאלה 15 בדף העבודה!).";

    const aclPresets = {
      student_to_teacher: {
        label: "1. STUDENT_FILTER: סטודנט 192.168.10.15 ← מרצה 192.168.20.8 (שאלה 25)",
        rules: [
          "ip access-list extended STUDENT_FILTER",
          "10: deny ip 192.168.10.0 0.0.0.255 192.168.20.0 0.0.0.255",
          "20: permit ip any any"
        ],
        packet: "מקור: 192.168.10.15 | יעד: 192.168.20.8 | פרוטוקול: IP",
        verdict: "DENY (נחסם בכלל 10!)",
        ok: false,
        explain: "מסכת ההתאמה 0.0.0.255 דורשת התאמה של 3 המספרים הראשונים: המקור מתאים ל־192.168.10.0/24 והיעד מתאים ל־192.168.20.0/24 ← התאמה ראשונה בכלל 10 (deny) והנתב משליך את החבילה!"
      },
      student_to_server: {
        label: "2. STUDENT_FILTER: סטודנט 192.168.10.15 ← שרת 192.168.30.10 (שקופית 52)",
        rules: [
          "ip access-list extended STUDENT_FILTER",
          "10: deny ip 192.168.10.0 0.0.0.255 192.168.20.0 0.0.0.255",
          "20: permit ip any any"
        ],
        packet: "מקור: 192.168.10.15 | יעד: 192.168.30.10 | פרוטוקול: IP",
        verdict: "PERMIT (מאושר בכלל 20!)",
        ok: true,
        explain: "כלל 10 אינו מתאים (יעד 192.168.30.10 ≠ 192.168.20.x), ולכן הנתב ממשיך לכלל 20 (permit ip any any) ומאשר את העברת החבילה לשרת. (שימו לב: ללא כלל 20, החבילה הייתה נחסמת ע״י Implicit Deny — שאלה 22!)."
      },
      first_match_trap: {
        label: "3. מלכודת First Match Wins: permit לפני deny! (שאלה 21, שקופית 51)",
        rules: [
          "10: permit ip any any",
          "20: deny ip 192.168.10.0 0.0.0.255 192.168.20.0 0.0.0.255"
        ],
        packet: "מקור: 192.168.10.15 (סטודנט) | יעד: 192.168.20.8 (מרצה)",
        verdict: "PERMIT (מאושר בכלל 10 — כלל 20 לא נבדק כלל!)",
        ok: true,
        explain: "עיקרון First Match Wins: הנתב בודק מלמעלה למטה ועוצר בהתאמה הראשונה! מאחר שכלל 10 (permit ip any any) מתאים לכל חבילה, החבילה מאושרת מיד והנתב לעולם לא מגיע לכלל 20!"
      },
      sql_1433: {
        label: "4. מבחן 2025 (שקופיות 61–62): שרת SQL 172.16.3.5 בפורט 1433 (שאלה 26)",
        rules: [
          "ip access-list extended G1",
          "10: permit tcp 172.16.4.0 0.0.0.255 host 172.16.3.5 eq 1433",
          "20: deny ip any any"
        ],
        packet: "מקור: 172.16.4.12 | יעד: 172.16.3.5 | פרוטוקול: TCP | פורט: 1433 (SQL)",
        verdict: "PERMIT (גישה לשירות SQL בלבד מרשת 172.16.4.0/24!)",
        ok: true,
        explain: "מאפשר גישה אך ורק בפרוטוקול TCP לפורט 1433 (SQL) של השרת היחיד 172.16.3.5, ורק ממקורות ברשת 172.16.4.0/24. כל פורט אחר או רשת מקור אחרת נחסמים בכלל 20!"
      },
      tftp_69: {
        label: "5. מבחן 2025 (שקופיות 65–69): חסימת TFTP (UDP/69) ממחשב לשרת (שאלה 28)",
        rules: [
          "access-list 100 deny udp host 192.168.10.1 host 172.16.8.1 eq 69",
          "access-list 100 permit ip any any"
        ],
        packet: "מקור: 192.168.10.1 | יעד: 172.16.8.1 | פרוטוקול: UDP | פורט: 69 (TFTP)",
        verdict: "DENY (חסימת TFTP — שימו לב: UDP 69 ומקור לפני יעד!)",
        ok: false,
        explain: "TFTP פועל מעל UDP בפורט 69 (ללא חיבור, בשונה מ־FTP שהוא TCP). בפקודת ה־ACL: מספר 100 (Extended), פעולת deny, פרוטוקול udp, כתובת המקור host 192.168.10.1 ראשונה, וכתובת היעד host 172.16.8.1 שנייה עם eq 69."
      }
    };
    const aclInfo = aclPresets[st.aclSimPreset] || aclPresets.student_to_teacher;

    return `
      <div class="v-card">
        <div class="v-card-head">
          <div>
            <span class="v-chip blue">הדמיה 1 לפרק 8 • מעבדת כרטיס רשת (NIC/FCS), מתג (MAC Table), VLAN Flooding ו־ARP</span>
            <h3>בחר תרחיש ממצגת שיעור 8 ודף העבודה (שאלות 1–7) כדי לראות בדיוק מה עושה הרכיב</h3>
          </div>
        </div>

        <div class="preset-row">
          ${[
            ["known_unicast", "1. יעד מוכר + למידה ממקור (שאלה 4)"],
            ["unknown_vlan10", "2. Flooding ב־VLAN 10 בלבד (שאלה 5)"],
            ["broadcast_arp", "3. ARP לעומת Flooding (שאלות 6–7)"],
            ["nic_fcs_fail", "4. כישלון FCS ב־NIC (שאלה 1 • הערת המרצה!)"]
          ].map(([k, lbl]) => `
            <button type="button" class="preset-pill ${st.swSimScenario === k ? 'active' : ''}" onclick="NETWORKS_STATE.swSimScenario='${k}'; renderMain();">${lbl}</button>
          `).join("")}
        </div>

        <div class="split-playground">
          <div class="tk-card" style="border:2px solid var(--primary); background:var(--card);">
            <span class="v-chip green" style="margin-bottom:8px;">קלט שנכנס לרכיב</span>
            <h4 style="font-size:1.02rem; margin-bottom:8px;">${swInfo.title}</h4>
            <div style="padding:10px 12px; border-radius:6px; background:var(--subtle); border:1px solid var(--border); font-size:0.86rem; font-weight:700; margin-bottom:10px;">
              📥 ${swInfo.incoming}
            </div>
            <div style="padding:10px 12px; border-radius:6px; background:var(--primary-soft); color:var(--primary-dark); font-weight:800; font-size:0.9rem;">
              ⚡ פעולה: ${swInfo.actionTitle}
            </div>
          </div>

          <div class="tk-card" style="background:var(--card);">
            <h4>יציאות שמקבלות עותק מול יציאות חסומות:</h4>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:10px;">
              <div style="padding:9px; border-radius:6px; background:var(--green-soft); color:var(--green); font-size:0.84rem; font-weight:700;">
                <div>✓ יועבר אל:</div>
                ${swInfo.outputs.map(o => `<div>• ${o}</div>`).join("")}
              </div>
              <div style="padding:9px; border-radius:6px; background:rgba(225,29,72,0.1); color:#e11d48; font-size:0.84rem; font-weight:700;">
                <div>✕ לא יועבר אל:</div>
                ${swInfo.blocked.map(b => `<div>• ${b}</div>`).join("")}
              </div>
            </div>
            <p style="font-size:0.88rem; line-height:1.68; margin:0;"><strong>נימוק למבחן:</strong> ${swInfo.why}</p>
          </div>
        </div>
      </div>

      <div class="v-card">
        <div class="v-card-head">
          <div>
            <span class="v-chip purple">הדמיה 2 לפרק 8 • תג IEEE 802.1Q (4 בתים) וסימולטור תיאום DTP בין שני מתגים (שקופיות 29–32)</span>
            <h3>בדוק מתי נוצר קישור Trunk באמצעות DTP וראה היכן בדיוק נכנס תג 802.1Q במסגרת</h3>
          </div>
        </div>

        <div class="split-playground">
          <div class="tk-card" style="background:var(--card); border:2px solid ${trunkFormed ? 'var(--green)' : '#e11d48'};">
            <h4>סימולטור DTP — בחר מצב לכל צד של הקישור (שאלות 14–15):</h4>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin:10px 0;">
              <div>
                <div style="font-size:0.8rem; font-weight:800; color:var(--muted); margin-bottom:6px;">מתג א׳ (צד 1):</div>
                ${["desirable", "auto", "trunk"].map(m => `
                  <button type="button" class="q-opt ${sideA === m ? 'correct' : ''}" style="padding:7px 10px; margin-bottom:5px; font-size:0.82rem;" onclick="NETWORKS_STATE.dtpSideA='${m}'; renderMain();">${dtpModeLabels[m]}</button>
                `).join("")}
              </div>
              <div>
                <div style="font-size:0.8rem; font-weight:800; color:var(--muted); margin-bottom:6px;">מתג ב׳ (צד 2):</div>
                ${["desirable", "auto", "trunk"].map(m => `
                  <button type="button" class="q-opt ${sideB === m ? 'correct' : ''}" style="padding:7px 10px; margin-bottom:5px; font-size:0.82rem;" onclick="NETWORKS_STATE.dtpSideB='${m}'; renderMain();">${dtpModeLabels[m]}</button>
                `).join("")}
              </div>
            </div>
            <div style="padding:10px 12px; border-radius:6px; background:${trunkFormed ? 'var(--green-soft)' : 'rgba(225,29,72,0.12)'}; color:${trunkFormed ? 'var(--green)' : '#e11d48'}; font-weight:800; font-size:0.88rem; line-height:1.6;">
              ${dtpExplain}
            </div>
          </div>

          <div class="tk-card" style="background:var(--card);">
            <h4>מיקום מדויק של תג IEEE 802.1Q (4 בתים) במסגרת Trunk (שקופית 30, שאלות 12–13):</h4>
            <div style="margin:10px 0; display:grid; grid-template-columns:1fr 1fr 1.15fr 0.85fr 1.1fr 0.75fr; gap:5px; text-align:center; font-size:0.76rem;" dir="ltr">
              <div style="padding:9px 4px; border-radius:6px; background:#0284c7; color:#fff; font-weight:800;">Dest MAC<br/>6 B</div>
              <div style="padding:9px 4px; border-radius:6px; background:#0369a1; color:#fff; font-weight:800;">Src MAC<br/>6 B</div>
              <div style="padding:9px 4px; border-radius:6px; background:#d97706; color:#fff; font-weight:900; border:2px solid #fbbf24;">802.1Q Tag<br/>4 B (VLAN 10)</div>
              <div style="padding:9px 4px; border-radius:6px; background:#0d9488; color:#fff; font-weight:800;">Type<br/>2 B</div>
              <div style="padding:9px 4px; border-radius:6px; background:#475569; color:#fff; font-weight:800;">Data<br/>46–1500 B</div>
              <div style="padding:9px 4px; border-radius:6px; background:#e11d48; color:#fff; font-weight:800;">FCS<br/>4 B</div>
            </div>
            <ul style="margin:8px 0 0; padding-right:18px; line-height:1.7; font-size:0.86rem;">
              <li>התג (<strong>4 בתים</strong>) מתווסף <strong>בין כתובת ה־MAC של המקור לבין שדה סוג המידע (Type/Length)</strong>.</li>
              <li>תפקיד התג: לזהות את מספר ה־<code>VLAN</code> בלבד — <strong>הוא אינו מחליף את כתובת ה־MAC של היעד!</strong></li>
              <li>בדיקת הגדרות ב־Cisco IOS: <code>show vlan brief</code> (יציאות <code>Access</code>) ו־<code>show interfaces trunk</code> (קישורי <code>Trunk</code>).</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="v-card">
        <div class="v-card-head">
          <div>
            <span class="v-chip green">הדמיה 3 לפרק 8 • סימולטור Extended ACL, Wildcard Mask ו־First Match Wins (שקופיות 48–69)</span>
            <h3>בדוק חבילות בזמן אמת מול כללי ה־ACL משאלות המבחן (2025) ודף העבודה (שאלות 20–28)</h3>
          </div>
        </div>

        <div class="preset-row">
          ${Object.entries(aclPresets).map(([k, obj]) => `
            <button type="button" class="preset-pill ${st.aclSimPreset === k ? 'active' : ''}" onclick="NETWORKS_STATE.aclSimPreset='${k}'; renderMain();">${obj.label}</button>
          `).join("")}
        </div>

        <div class="split-playground">
          <div class="tk-card" style="background:var(--card); border:2px solid ${aclInfo.ok ? 'var(--green)' : '#e11d48'};">
            <h4>רשימת ה־ACL בנתב (נבדקת מלמעלה למטה):</h4>
            <pre style="background:#0f172a; color:#e2e8f0; padding:12px; border-radius:6px; font-size:0.82rem; overflow-x:auto; margin:8px 0;" dir="ltr">${aclInfo.rules.join("\n")}</pre>
            <div style="padding:8px 10px; border-radius:6px; background:var(--subtle); border:1px solid var(--border); font-size:0.85rem; font-weight:700; margin-bottom:8px;">
              📦 חבילה נבדקת: ${aclInfo.packet}
            </div>
            <div style="padding:10px 12px; border-radius:6px; background:${aclInfo.ok ? 'var(--green-soft)' : 'rgba(225,29,72,0.12)'}; color:${aclInfo.ok ? 'var(--green)' : '#e11d48'}; font-weight:900; font-size:0.94rem;">
              ${aclInfo.ok ? "✅" : "🛑"} תוצאת הנתב: ${aclInfo.verdict}
            </div>
          </div>

          <div class="tk-card" style="background:var(--card);">
            <h4>ניתוח הכלל ומסכת ההתאמה (Wildcard Mask):</h4>
            <p style="font-size:0.9rem; line-height:1.7; margin-bottom:10px;">${aclInfo.explain}</p>
            <div style="padding:10px 12px; border-radius:6px; background:var(--amber-soft); color:var(--amber); font-size:0.84rem; font-weight:700; line-height:1.65;">
              💡 תזכורת <code>Wildcard Mask</code>: <strong><code>0</code> = חייב להתאים</strong> | <strong><code>1 / 255</code> = מותר להשתנות</strong>.<br/>
              • <code>192.168.10.0 0.0.0.255</code> = כל רשת <code>192.168.10.0/24</code> (למשל <code>.245</code>).<br/>
              • <code>172.16.3.3 0.0.0.0</code> = זהה ל־<code>host 172.16.3.3</code> (מחשב יחיד!).<br/>
              • אל תשכח: חייבים לשייך לממשק עם <code>ip access-group NAME in/out</code>!
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (String(chNum) === "7") {
    const envMap = {
      classic_hub: {
        title: "סביבה 1: Ethernet קלאסי משותף (Bus / Hub במצב Half-Duplex — שקופיות 15–22)",
        accessType: "גישה תחרותית עם מנגנון CSMA/CD",
        whoCanTransmit: "כל תחנה שמאזינה לערוץ (Carrier Sense) ומזהה שהערוץ פנוי (ללא תור קבוע — Multiple Access).",
        collisionWhy: "מתרחשות התנגשויות! בגלל זמן התפשטות האות (Propagation Delay), תחנה A כבר התחילה לשדר אך האות טרם הגיע לתחנה B — תחנה B שומעת שקט ומשדרת גם היא.",
        recoveryFlow: "זיהוי התנגשות בזמן השידור (CD) ← שני המחשבים מפסיקים מיד לשדר ← שולחים אות התרעה (Jam) ← כל מחשב מגריל זמן המתנה אקראי עצמאי (Binary Exponential Backoff: אחרי התנגשות 1: 0..1; התנגשות 2: 0..3; התנגשות 3: 0..7) ומנסה שוב.",
        examKey: "כל המחשבים המחוברים לאותה רכזת (Hub) נמצאים בתחום התנגשות אחד משותף (1 Collision Domain). גודל מסגרת מינימלי 64 Bytes נקבע כדי לאפשר גילוי התנגשות בזמן השידור!"
      },
      token_ring: {
        title: "סביבה 2: טבעת אסימון (Token Ring — גישה מבוקרת לפי תור — שקופיות 28–33)",
        accessType: "גישה מבוקרת באמצעות אסימון (Token Frame בן 3 בתים: SD | AC | ED)",
        whoCanTransmit: "אך ורק התחנה שמחזיקה כרגע באסימון הפנוי! תחנה שאין לה מה לשדר מעבירה את האסימון לתחנה הבאה בטבעת הלוגית.",
        collisionWhy: "אין התנגשויות גישה רגילות ואין צורך ב־CSMA/CD! כי בכל רגע נתון קיים רק אסימון אחד שמעניק רשות שידור לתחנה אחת בלבד.",
        recoveryFlow: "שידור והתאוששות: תחנה A משדרת מסגרת נתונים (SD|AC|FC|DA|SA|DATA|FCS|ED|FS) ל־C ← תחנה C מעתיקה את הנתונים ומסמנת במסגרת שהתקבלו ← המסגרת חוזרת ל־A שמסירה אותה מהטבעת ומשחררת אסימון פנוי. תחנת הפיקוח מטפלת באסימון שאבד (יוצרת חדש) ובמסגרת תקועה שמסתובבת בטבעת (מסירה אותה).",
        examKey: "האסימון (3 בתים: SD פתיחה, AC בקרת גישה, ED סיום) אינו מכיל מידע משתמש! התחנה השולחת (A) היא זו שמסירה את מסגרת הנתונים מהטבעת לאחר שהשלימה הקפה."
      },
      modern_switch: {
        title: "סביבה 3: Ethernet מודרני מבוסס מתג (Switch במצב Full-Duplex — שקופיות 24–27, מבחן 2026!)",
        accessType: "קישור נקודה־לנקודה נפרד לכל מחשב במצב דו־כיווני מלא (Full-Duplex)",
        whoCanTransmit: "כל מחשב והמתג יכולים לשדר ולקלוט בו־זמנית (Full-Duplex) על זוגות מוליכים נפרדים, בלי להמתין לשקט ובלי אסימון.",
        collisionWhy: "אין התנגשויות כלל! המתג מפריד כל פורט למקטע (תחום התנגשות) נפרד, וב־Full-Duplex שידור וקליטה אינם מתנגשים.",
        recoveryFlow: "ב־Full-Duplex אין צורך במנגנון CSMA/CD! בדיקת תקינות המסגרת מתבצעת בשדה FCS (4 בתים) באמצעות חישוב CRC — אם ביט השתבש, המסגרת נפסלת (ללא תיקון בשכבה 2).",
        examKey: "שאלת מבחן מה״ט 2026 (סעיף י״ב): מדוע CSMA/CD פחות רלוונטי ברשת Ethernet מודרנית מבוססת מתג? תשובה: מפני שהמתג מפריד מקטעים ומאפשר Full-Duplex!"
      }
    };
    const envInfo = envMap[st.macAccessEnv] || envMap.classic_hub;

    const payloadPresets = {
      "20": { dataBytes: 20, padBytes: 26, dataPlusPad: 46, totalFrame: 64, note: "הנתונים קצרים מ־46 בתים (20B בלבד) ← מתווסף ריפוד אוטומטי (Pad = 26B) כדי להשלים ל־46B ולהגיע לגודל המסגרת המינימלי (64 Bytes) הנדרש לזיהוי התנגשות!" },
      "46": { dataBytes: 46, padBytes: 0, dataPlusPad: 46, totalFrame: 64, note: "שדה הנתונים בדיוק בגודל המינימלי (46B, ללא צורך בריפוד Pad) ← גודל מסגרת מינימלי: 6 + 6 + 2 + 46 + 4 = 64 Bytes." },
      "500": { dataBytes: 500, padBytes: 0, dataPlusPad: 500, totalFrame: 518, note: "שדה נתונים רגיל של 500B (ללא ריפוד) ← גודל המסגרת הכולל: 6 + 6 + 2 + 500 + 4 = 518 Bytes." },
      "1500": { dataBytes: 1500, padBytes: 0, dataPlusPad: 1500, totalFrame: 1518, note: "שדה הנתונים בגודל המרבי (MTU = 1500 Bytes) ← גודל מסגרת Ethernet רגילה מקסימלי: 6 + 6 + 2 + 1500 + 4 = 1518 Bytes!" }
    };
    const fInfo = payloadPresets[st.ethPayloadPreset] || payloadPresets["20"];
    const isCorrupted = !!st.crcCorruptBit;

    const domainPresets = {
      exam2024: {
        label: "1. תרגיל המצגת ומבחן 2024 (Switch + PC1, PC2 + Hub עם PC3, PC4)",
        collisionCount: 3,
        broadcastCount: 1,
        collisionExplain: "3 תחומי התנגשות: (1) החיבור הישיר PC1 ↔ Switch | (2) החיבור הישיר PC2 ↔ Switch | (3) כל מקטע הרכזת יחד (Hub + PC3 + PC4 + הקישור מה־Hub ל־Switch) מהווה תחום התנגשות אחד משותף כי רכזת אינה מפרידה תחומי התנגשות!",
        broadcastExplain: "תחום שידור אחד (1 Broadcast Domain): כל 4 המחשבים נמצאים באותו תחום שידור, משום שמתג רגיל (Switch) ורכזת (Hub) מעבירים מסגרות Broadcast לכולם ואין נתב (Router) שמפריד ביניהם."
      },
      all_hub: {
        label: "2. 4 מחשבים מחוברים לרכזת אחת בלבד (Hub)",
        collisionCount: 1,
        broadcastCount: 1,
        collisionExplain: "תחום התנגשות אחד (1 Collision Domain): הרכזת משכפלת כל אות חשמלי לכל שאר היציאות, ולכן כל 4 המחשבים חולקים ערוץ אחד ועלולים להתנגש זה בזה.",
        broadcastExplain: "תחום שידור אחד (1 Broadcast Domain): כל שידור Broadcast מגיע לכל המחשבים ברכזת."
      },
      all_switch: {
        label: "3. 4 מחשבים מחוברים ישירות למתג אחד (Switch, ללא Hub וללא Router)",
        collisionCount: 4,
        broadcastCount: 1,
        collisionExplain: "4 תחומי התנגשות: המתג מפריד כל אחד מ־4 הפורטים שלו למקטע נפרד (וכל חיבור פועל ב־Full-Duplex ללא התנגשויות בפועל).",
        broadcastExplain: "תחום שידור אחד (1 Broadcast Domain): מתג רגיל (ללא VLANs) אינו מפצל תחום שידור — הודעת Broadcast מועברת לכל הפורטים במתג."
      },
      router_split: {
        label: "4. שני מתגים (Switch A ו־Switch B) המחוברים ביניהם דרך נתב (Router)",
        collisionCount: "לפי מספר החיבורים למתגים ולנתב",
        broadcastCount: 2,
        collisionExplain: "כל חיבור ישיר למתג או לפורט של נתב הוא תחום התנגשות נפרד.",
        broadcastExplain: "2 תחומי שידור נפרדים (2 Broadcast Domains)! נתב (Router בשכבה 3) עוצר מסגרות Broadcast מקומיות ומפריד בין תחומי שידור (וכל רשת LAN משני צידי הנתב היא תחום שידור נפרד)."
      }
    };
    const dInfo = domainPresets[st.domainPreset] || domainPresets.exam2024;

    return `
      <div class="v-card">
        <div class="v-card-head">
          <div>
            <span class="v-chip blue">הדמיה 1 לפרק 7 • מעבדת 3 סביבות גישה לתווך (שקופיות 17–35)</span>
            <h3>השווה בין Ethernet קלאסי (CSMA/CD), טבעת אסימון (Token Ring) ו־Ethernet מודרני (Full-Duplex)</h3>
          </div>
        </div>

        <div class="preset-row">
          ${[
            ["classic_hub", "1. Ethernet קלאסי משותף (Hub/Bus • CSMA/CD)"],
            ["token_ring", "2. טבעת אסימון (Token Ring • גישה מבוקרת)"],
            ["modern_switch", "3. Ethernet מודרני עם מתג (Switch • Full-Duplex)"]
          ].map(([k, lbl]) => `
            <button type="button" class="preset-pill ${st.macAccessEnv === k ? 'active' : ''}" onclick="NETWORKS_STATE.macAccessEnv='${k}'; renderMain();">${lbl}</button>
          `).join("")}
        </div>

        <div class="split-playground">
          <div class="tk-card" style="border:2px solid var(--primary); background:var(--card);">
            <span class="v-chip green" style="margin-bottom:8px;">${envInfo.accessType}</span>
            <h4 style="font-size:1.05rem; margin-bottom:10px;">${envInfo.title}</h4>
            <div style="font-size:0.9rem; line-height:1.7; margin-bottom:10px;">
              <strong>מי רשאי לשדר ומתי?</strong><br/>${envInfo.whoCanTransmit}
            </div>
            <div style="padding:10px 12px; border-radius:6px; background:var(--subtle); border:1px solid var(--border); font-size:0.88rem; line-height:1.65;">
              <strong>האם נוצרות התנגשויות (Collisions)?</strong><br/>${envInfo.collisionWhy}
            </div>
          </div>

          <div class="tk-card" style="background:var(--card);">
            <h4>תהליך השידור וההתאוששות מתקלות:</h4>
            <p style="line-height:1.7; font-size:0.9rem; margin-bottom:12px;">${envInfo.recoveryFlow}</p>
            <div style="padding:10px 12px; border-radius:6px; background:var(--amber-soft); color:var(--amber); font-size:0.86rem; font-weight:700; line-height:1.6;">
              💡 כלל מפתח למבחן מה״ט: ${envInfo.examKey}
            </div>
          </div>
        </div>
      </div>

      <div class="v-card">
        <div class="v-card-head">
          <div>
            <span class="v-chip purple">הדמיה 2 לפרק 7 • מחשבון גודל מסגרת Ethernet (64–1518B) וגילוי שגיאות CRC / FCS (שקופיות 9–14, 23)</span>
            <h3>בחר גודל נתונים כדי לראות את מבנה המסגרת, הוספת הריפוד (Pad) ובדיקת ה־CRC בשדה ה־FCS</h3>
          </div>
        </div>

        <div class="preset-row">
          ${[
            ["20", "נתונים קצרים: 20 Bytes (+26B Pad → 64B)"],
            ["46", "מינימום ללא ריפוד: 46 Bytes (→ 64B)"],
            ["500", "נתונים רגילים: 500 Bytes (→ 518B)"],
            ["1500", "מקסימום MTU: 1500 Bytes (→ 1518B)"]
          ].map(([k, lbl]) => `
            <button type="button" class="preset-pill ${st.ethPayloadPreset === k ? 'active' : ''}" onclick="NETWORKS_STATE.ethPayloadPreset='${k}'; renderMain();">${lbl}</button>
          `).join("")}
        </div>

        <div style="margin:14px 0; padding:14px; border-radius:8px; background:var(--subtle); border:1px solid var(--border);">
          <div style="font-size:0.82rem; font-weight:800; color:var(--muted); margin-bottom:8px;">
            מבנה מסגרת Ethernet בשכבה 2 (סה״כ גודל המסגרת: <strong style="color:var(--primary); font-size:1rem;">${fInfo.totalFrame} Bytes</strong> • רצפי הסנכרון Preamble ו־SFD משודרים לפני המסגרת ואינם נכללים בגודלה):
          </div>
          <div style="display:grid; grid-template-columns: 1.1fr 1.1fr 0.9fr 2.2fr 1fr; gap:8px; text-align:center;" dir="ltr">
            <div style="padding:10px 8px; border-radius:6px; background:#0284c7; color:#fff; font-weight:800;">
              <div>Destination MAC</div>
              <div style="font-size:1.05rem; margin-top:2px;">6 B</div>
              <div style="font-size:0.72rem; opacity:0.9;">48 bits (כתובת יעד)</div>
            </div>
            <div style="padding:10px 8px; border-radius:6px; background:#0369a1; color:#fff; font-weight:800;">
              <div>Source MAC</div>
              <div style="font-size:1.05rem; margin-top:2px;">6 B</div>
              <div style="font-size:0.72rem; opacity:0.9;">48 bits (כתובת מקור)</div>
            </div>
            <div style="padding:10px 8px; border-radius:6px; background:#0d9488; color:#fff; font-weight:800;">
              <div>Type / Length</div>
              <div style="font-size:1.05rem; margin-top:2px;">2 B</div>
              <div style="font-size:0.72rem; opacity:0.9;">סוג / אורך</div>
            </div>
            <div style="padding:10px 8px; border-radius:6px; background:#d97706; color:#fff; font-weight:800;">
              <div>Data + Pad (46–1500 B)</div>
              <div style="font-size:1.05rem; margin-top:2px;">${fInfo.dataPlusPad} B</div>
              <div style="font-size:0.72rem; opacity:0.95;">Data: ${fInfo.dataBytes}B ${fInfo.padBytes > 0 ? `+ Pad: ${fInfo.padBytes}B` : "(ללא Pad)"}</div>
            </div>
            <div style="padding:10px 8px; border-radius:6px; background:#e11d48; color:#fff; font-weight:800;">
              <div>FCS (CRC)</div>
              <div style="font-size:1.05rem; margin-top:2px;">4 B</div>
              <div style="font-size:0.72rem; opacity:0.9;">בדיקת שגיאות</div>
            </div>
          </div>
          <div style="margin-top:10px; font-size:0.9rem; font-weight:700; color:var(--text);">
            📌 חישוב: <code dir="ltr">6 B + 6 B + 2 B + ${fInfo.dataPlusPad} B + 4 B = ${fInfo.totalFrame} Bytes</code> — ${fInfo.note}
          </div>
        </div>

        <div class="split-playground">
          <div class="tk-card" style="background:var(--card); border:2px solid ${isCorrupted ? '#e11d48' : 'var(--green)'};">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
              <h4>ניסוי גילוי שגיאות CRC בשדה FCS (שקופיות 11–14, מבחן 2026):</h4>
              <button type="button" class="v-btn ${isCorrupted ? 'primary' : ''}" onclick="NETWORKS_STATE.crcCorruptBit=!NETWORKS_STATE.crcCorruptBit; renderMain();">
                ${isCorrupted ? "🔄 החזר שידור תקין (ללא הפרעה)" : "⚡ דמה שיבוש ביט אחד בדרך!"}
              </button>
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:10px;">
              <div style="padding:10px; border-radius:6px; background:var(--subtle); border:1px solid var(--border);">
                <div style="font-size:0.78rem; color:var(--muted);">1. נשלח ע״י מחשב א׳ (+ FCS):</div>
                <div style="font-family:'Fira Code',monospace; font-size:1.05rem; font-weight:800; color:var(--primary); margin-top:4px;" dir="ltr">10110010 (CRC: 0x9A4F)</div>
              </div>
              <div style="padding:10px; border-radius:6px; background:var(--subtle); border:1px solid var(--border);">
                <div style="font-size:0.78rem; color:var(--muted);">2. התקבל במחשב ב׳:</div>
                <div style="font-family:'Fira Code',monospace; font-size:1.05rem; font-weight:800; color:${isCorrupted ? '#e11d48' : 'var(--green)'}; margin-top:4px;" dir="ltr">
                  ${isCorrupted ? "10100010 (CRC: 0x3C12 ≠ FCS!)" : "10110010 (CRC: 0x9A4F == FCS)"}
                </div>
              </div>
            </div>
            <div style="padding:9px 12px; border-radius:6px; background:${isCorrupted ? 'rgba(225,29,72,0.12)' : 'var(--green-soft)'}; color:${isCorrupted ? '#e11d48' : 'var(--green)'}; font-weight:800; font-size:0.88rem;">
              ${isCorrupted
                ? "❌ שגיאת CRC זוהתה! הערך שחישב מחשב ב׳ שונה מהערך בשדה ה־FCS ← המסגרת נפסלת ונזרקת! (שכבה 2 רק מגלה שגיאה ואינה מתקנת אותה בעצמה)."
                : "✓ בדיקת ה־CRC תקינה! הערך המחושב זהה לשדה ה־FCS ← המסגרת מתקבלת ומועברת הלאה."}
            </div>
          </div>

          <div class="tk-card" style="background:var(--card);">
            <h4>הבחנות חובה למבחן מה״ט (שקופיות 6, 11–14):</h4>
            <ul style="margin:0; padding-right:18px; line-height:1.75; font-size:0.9rem;">
              <li><strong><code>CRC</code> מול <code>FCS</code></strong>: <code>CRC</code> היא <strong>שיטת חישוב הבדיקה</strong> המתמטית, ואילו <code>FCS</code> (<code>4 Bytes</code>) הוא <strong>השדה במסגרת</strong> שבו נשמרת התוצאה.</li>
              <li><strong>שאלת מבחן 2026 (סעיף ט׳)</strong>: מנגנון <code>CRC</code> בשכבה 2 משמש <strong>לבדוק את תקינותה של כל מסגרת בנפרד</strong> (הוא אינו מוודא סדר הגעה ואינו מתקן את המידע!).</li>
              <li><strong>מסגרת מול חבילה במעבר דרך נתב</strong>: כאשר נתב מעביר חבילת <code>IP</code> הלאה, הוא <strong>מסיר את מסגרת שכבה 2 הקודמת ומכניס את החבילה למסגרת חדשה</strong> המתאימה לחיבור הבא.</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="v-card">
        <div class="v-card-head">
          <div>
            <span class="v-chip green">הדמיה 3 לפרק 7 • מחשבון תחומי התנגשות (Collision Domains) ותחומי שידור (Broadcast Domains) — מבחן 2024 (שקופיות 36–38)</span>
            <h3>בחר תרשים רשת כדי לראות כמה תחומי התנגשות וכמה תחומי שידור יש בו ואיך לנמק במבחן</h3>
          </div>
        </div>

        <div class="preset-row">
          ${Object.entries(domainPresets).map(([k, obj]) => `
            <button type="button" class="preset-pill ${st.domainPreset === k ? 'active' : ''}" onclick="NETWORKS_STATE.domainPreset='${k}'; renderMain();">${obj.label}</button>
          `).join("")}
        </div>

        <div class="split-playground">
          <div class="tk-card" style="border:2px solid var(--primary); background:var(--card);">
            <h4>תוצאת הספירה עבור: ${dInfo.label}</h4>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin:12px 0;">
              <div style="padding:12px; border-radius:6px; background:var(--subtle); border:1px solid var(--border); text-align:center;">
                <div style="font-size:0.8rem; font-weight:700; color:var(--muted);">תחומי התנגשות (Collision Domains):</div>
                <div style="font-size:1.55rem; font-weight:900; color:#0284c7; margin-top:4px;">${dInfo.collisionCount}</div>
              </div>
              <div style="padding:12px; border-radius:6px; background:var(--subtle); border:1px solid var(--border); text-align:center;">
                <div style="font-size:0.8rem; font-weight:700; color:var(--muted);">תחומי שידור (Broadcast Domains):</div>
                <div style="font-size:1.55rem; font-weight:900; color:#0d9488; margin-top:4px;">${dInfo.broadcastCount}</div>
              </div>
            </div>
            <div style="font-size:0.88rem; line-height:1.65; color:var(--text-secondary);">
              <strong>כלל אצבע מהיר:</strong><br/>
              • <strong><code>Hub</code> (רכזת)</strong> = אינה מפרידה לא התנגשות ולא שידור (הכל תחום אחד).<br/>
              • <strong><code>Switch</code> (מתג)</strong> = מפריד <strong>תחומי התנגשות</strong> (כל פורט = תחום נפרד), אך <strong>אינו מפריד תחום שידור</strong>.<br/>
              • <strong><code>Router</code> (נתב)</strong> = מפריד גם תחומי התנגשות וגם <strong>תחומי שידור (Broadcast)</strong>!
            </div>
          </div>

          <div class="tk-card" style="background:var(--card);">
            <h4>נימוק מפורט לבחינה (שקופיות 36–38):</h4>
            <p style="font-size:0.9rem; line-height:1.7; margin-bottom:10px;">
              <strong>פירוט תחומי ההתנגשות:</strong><br/>${dInfo.collisionExplain}
            </p>
            <p style="font-size:0.9rem; line-height:1.7; margin:0;">
              <strong>פירוט תחומי השידור:</strong><br/>${dInfo.broadcastExplain}
            </p>
          </div>
        </div>
      </div>
    `;
  }

  if (String(chNum) === "6") {
    const scenariosMap = {
      office: {
        title: "תרחיש 1: משרד רגיל — מחשבים ומתג במרחק 30 מטר ללא ציוד תעשייתי (שקופיות 24–25)",
        recommended: "כבל נחושת זוגות שזורים ללא סיכוך — UTP (Cat 5e / Cat 6) עם מחבר RJ-45",
        signalType: "אות חשמלי (4 זוגות שזורים = 8 מוליכי נחושת)",
        why: "המרחק קצר (30 מטר < 100 מטר), אין מנועים או הפרעות EMI חריגות, ושזירת הזוגות מספיקה כדי לבטל Crosstalk בעלות נמוכה והתקנה פשוטה."
      },
      factory: {
        title: "תרחיש 2: מפעל תעשייתי — הכבל עובר ליד מנועים חשמליים וכבלי מתח חזקים (שקופיות 22–25)",
        recommended: "כבל נחושת מסוכך (STP / FTP / S-FTP) או סיב אופטי",
        signalType: "אות חשמלי מוגן בסיכוך מתכתי / רדיד אלומיניום",
        why: "מנועים וכבלי חשמל מייצרים שדות אלקטרומגנטיים חזקים (EMI / Noise). כבל מסוכך (STP/FTP) עוטף את הזוגות השזורים במעטפת מגן מתכתית שמונעת שיבוש של האות."
      },
      camera_poe: {
        title: "תרחיש 3: מצלמת IP או נקודת גישה (Access Point) בתקרה ללא שקע חשמל צמוד (שקופיות 19–20, 24–25)",
        recommended: "כבל נחושת Ethernet (RJ-45) עם טכנולוגיית PoE (Power over Ethernet)",
        signalType: "אות חשמלי לנתונים + מתח חשמלי על אותו כבל נחושת",
        why: "RJ-45 הוא המחבר הפיזי, ו־PoE מאפשר להעביר ממתג תומך (PoE Switch) גם תקשורת נתונים וגם חשמל על כבל Ethernet אחד! (סיב אופטי אינו מוליך חשמל ולכן אינו יכול לספק PoE)."
      },
      buildings: {
        title: "תרחיש 4: חיבור בין שני בניינים בקמפוס — גם אם המרחק אינו עצום (שקופיות 4–5, 31, 35)",
        recommended: "סיב אופטי (Optical Fiber — לרוב Multi-Mode לקמפוס או Single-Mode)",
        signalType: "אות אור (פולסי אור בליבה Core ומעטפת Cladding עם החזרה פנימית מלאה)",
        why: "בסיב אופטי אין זרם חשמלי ולכן הוא מספק בידוד חשמלי מלא ובטוח בין שני הבניינים, אינו מושפע כלל מהפרעות אלקטרומגנטיות (EMI), ומספק קצב גבוה והנחתה נמוכה."
      },
      metro_wan: {
        title: "תרחיש 5 (שאלת מבחן מה״ט 2026!): קישור מטרו ארוך בין תל אביב להונג קונג מול קישור קצר",
        recommended: "סיב אופטי חד־אופני (Single-Mode Fiber) למרחק הגדול!",
        signalType: "אופן/מסלול אופטי עיקרי אחד בליבה צרה מאוד (ללא נפיצה אופנית Modal Dispersion)",
        why: "בסיב Multi-Mode הליבה רחבה ומתקדמים כמה מסלולי אור שיוצרים נפיצה אופנית (Modal Dispersion) המגבילה אותו למרחקים קצרים. בסיב Single-Mode הליבה צרה מאוד וכמעט אין נפיצה אופנית — ולכן הוא מיועד למרחקים גדולים!"
      },
      mobile_wifi: {
        title: "תרחיש 6 (מבחני מה״ט 2025–2026): רשת אלחוטית עם SSID ומצב Infrastructure מול Ad Hoc",
        recommended: "תקשורת אלחוטית (WLAN / IEEE 802.11 / Wi-Fi)",
        signalType: "גלים אלקטרומגנטיים באוויר (משודרים ונקלטים ע״י אנטנה)",
        why: "SSID הוא השם/המזהה של רשת ה־WLAN (מבחן 2025). במצב Infrastructure כל התחנות מתקשרות דרך נקודת גישה (AP); במצב Ad Hoc אין AP והתקשורת ישירה (ובמבחן 2026 מסמנים: 'כל מחשב מתפקד כנתב וכך הוא שולח נתונים')."
      }
    };
    const scInfo = scenariosMap[st.mediaScenario] || scenariosMap.buildings;

    const wavePresets = {
      "1khz": { label: "1,000 Hz (דוגמה משקופית 26)", fText: "1,000 Hz (1 kHz)", tText: "0.001 s = 1 ms (אלפית שנייה)", lambdaText: "300 ק״מ", note: "T = 1 / 1000 = 0.001 שניות" },
      "2mhz": { label: "2 MHz (תרגיל משקופית 26!)", fText: "2 MHz (2,000,000 Hz)", tText: "0.5 μs (חצי מיקרו־שנייה!)", lambdaText: "150 מטר", note: "T = 1 / (2 × 10⁶) = 0.5 × 10⁻⁶ s = 0.5 μs" },
      "100mhz": { label: "100 MHz (תחום תדר Cat 5e)", fText: "100 MHz (10⁸ Hz)", tText: "10 ns (10 ננו־שניות)", lambdaText: "3 מטר", note: "Cat 5e = 100 MHz, Cat 6 = 250 MHz, Cat 6A = 500 MHz" },
      "2.4ghz": { label: "2.4 GHz (Wi-Fi משקופית 27!)", fText: "2.4 GHz (2.4 × 10⁹ Hz)", tText: "0.416 ns", lambdaText: "≈ 12.5 ס״מ באוויר", note: "דוגמה רשמית מהמצגת: ב־2.4 GHz אורך הגל באוויר הוא כ־12.5 ס״מ!" },
      "5ghz": { label: "5 GHz (Wi-Fi תדר גבוה יותר)", fText: "5 GHz (5 × 10⁹ Hz)", tText: "0.2 ns", lambdaText: "≈ 6 ס״מ באוויר (קצר יותר!)", note: "כלל ברזל: ככל שהתדירות (f) גבוהה יותר — אורך הגל (λ = v/f) קצר יותר!" }
    };
    const wInfo = wavePresets[st.waveFreqPreset] || wavePresets["2mhz"];

    return `
      <div class="v-card">
        <div class="v-card-head">
          <div>
            <span class="v-chip blue">הדמיה 1 לפרק 6 • בורר תווך חכם לפי תרחישי המצגת ומבחני מה״ט</span>
            <h3>בחר תרחיש רשת כדי לראות איזה תווך לבחור ואיך לנמק במבחן</h3>
          </div>
        </div>

        <div class="preset-row">
          ${[
            ["office", "1. משרד רגיל (30 מ׳)"],
            ["factory", "2. מפעל עם מנועים (EMI)"],
            ["camera_poe", "3. מצלמת IP בתקרה (PoE)"],
            ["buildings", "4. חיבור בין שני בניינים"],
            ["metro_wan", "5. ת״א–הונג קונג (מבחן 2026)"],
            ["mobile_wifi", "6. אלחוט SSID ו־Ad Hoc"]
          ].map(([k, lbl]) => `
            <button type="button" class="preset-pill ${st.mediaScenario === k ? 'active' : ''}" onclick="NETWORKS_STATE.mediaScenario='${k}'; renderMain();">${lbl}</button>
          `).join("")}
        </div>

        <div class="split-playground">
          <div class="tk-card" style="border:2px solid var(--primary); background:var(--card);">
            <span class="v-chip green" style="margin-bottom:8px;">הבחירה המומלצת למבחן</span>
            <h4 style="font-size:1.05rem; margin-bottom:8px;">${scInfo.title}</h4>
            <div style="padding:10px 12px; border-radius:6px; background:var(--primary-soft); color:var(--primary-dark); font-weight:800; margin-bottom:8px;">
              ✓ תווך נבחר: ${scInfo.recommended}
            </div>
            <div style="font-size:0.88rem; color:var(--text-secondary);">
              <strong>סוג האות בשכבה 1:</strong> ${scInfo.signalType}
            </div>
          </div>

          <div class="tk-card" style="background:var(--card);">
            <h4>נימוק מלא למבחן מה״ט (לפי מרחק, סביבה, הפרעות וחשמל):</h4>
            <p style="line-height:1.7; margin-bottom:10px;">${scInfo.why}</p>
            <div style="padding:9px 12px; border-radius:6px; background:var(--amber-soft); color:var(--amber); font-size:0.84rem; font-weight:700;">
              💡 תזכורת: RJ-45 הוא המחבר הפיזי (8 מגעים), PoE מעביר חשמל+נתונים בנחושת, וסיב אופטי מעביר אור ומספק בידוד חשמלי מלא!
            </div>
          </div>
        </div>
      </div>

      <div class="v-card">
        <div class="v-card-head">
          <div>
            <span class="v-chip purple">הדמיה 2 לפרק 6 • מחשבון גלים אינטראקטיבי למבחן (T = 1/f ו־λ = v/f)</span>
            <h3>בחר תדירות מתוך דוגמאות המצגת (שקופיות 25–28)</h3>
          </div>
        </div>

        <div class="preset-row">
          ${Object.entries(wavePresets).map(([k, obj]) => `
            <button type="button" class="preset-pill ${st.waveFreqPreset === k ? 'active' : ''}" onclick="NETWORKS_STATE.waveFreqPreset='${k}'; renderMain();">${obj.label}</button>
          `).join("")}
        </div>

        <div class="split-playground">
          <div class="tk-card" style="border:2px solid var(--green); background:var(--card);">
            <h4>תוצאות החישוב עבור ${wInfo.fText}:</h4>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin:10px 0;">
              <div style="padding:10px; border-radius:6px; background:var(--subtle); border:1px solid var(--border);">
                <div style="font-size:0.78rem; color:var(--muted);">זמן מחזור (<code>T = 1 / f</code>):</div>
                <div style="font-size:1.1rem; font-weight:800; color:var(--primary); margin-top:4px;" dir="ltr">${wInfo.tText}</div>
              </div>
              <div style="padding:10px; border-radius:6px; background:var(--subtle); border:1px solid var(--border);">
                <div style="font-size:0.78rem; color:var(--muted);">אורך גל באוויר (<code>λ = v / f</code>):</div>
                <div style="font-size:1.1rem; font-weight:800; color:var(--green); margin-top:4px;">${wInfo.lambdaText}</div>
              </div>
            </div>
            <div style="font-size:0.86rem; font-weight:700; color:var(--text-secondary);">${wInfo.note}</div>
          </div>

          <div class="tk-card" style="background:var(--card);">
            <h4>שתי המשמעויות של רוחב פס (Bandwidth — שקופית 28):</h4>
            <ul style="margin:0; padding-right:18px; line-height:1.75; font-size:0.9rem;">
              <li><strong>רוחב תחום תדרים (Frequency Bandwidth)</strong>: ההפרש בין התדר הגבוה לתדר הנמוך בערוץ — נמדד ב־<strong><code>MHz</code></strong> (כמו בקטגוריות <code>Cat 6 = 250 MHz</code>).</li>
              <li><strong>קצב העברת נתונים (Data Rate)</strong>: כמה ביטים מועברים בשנייה בקישור — נמדד ב־<strong><code>Mbps / Gbps</code></strong>.</li>
            </ul>
          </div>
        </div>
      </div>
    `;
  }

  if (String(chNum) === "2") {
    const isRemote = st.macIpTarget === "remote";
    const cloudMap = {
      iaas: {
        name: "IaaS — Infrastructure as a Service (תשתית כשירות)",
        example: "שכירת מכונה וירטואלית (Virtual Machine) ב־AWS / Azure והתקנת Linux בעצמך.",
        customer: ["מערכת הפעלה (OS) — הלקוח מתקין ומנהל!", "ספריות וסביבת הרצה", "קוד היישום ונתוני הארגון"],
        provider: ["שכבת הווירטואליזציה (Hypervisor)", "שרתים פיזיים, מעבד, זיכרון ואחסון"]
      },
      paas: {
        name: "PaaS — Platform as a Service (פלטפורמה כשירות)",
        example: "העלאת קוד האפליקציה לסביבת הרצה ומסד נתונים מנוהל.",
        customer: ["קוד היישום ונתוני היישום בלבד"],
        provider: ["סביבת הרצה וכלי פיתוח", "מערכת הפעלה (OS) — הספק מנהל!", "מכונות וירטואליות ושרתים"]
      },
      saas: {
        name: "SaaS — Software as a Service (תוכנה כשירות)",
        example: "שימוש במערכת דואר אלקטרוני מקוונת מוכנה (Gmail / Microsoft 365).",
        customer: ["שימוש בתוכנה וניהול משתמשים בלבד"],
        provider: ["היישום המוכן במלואו", "מערכת הפעלה (OS) — הספק מנהל!", "כל התשתית והחומרה"]
      }
    };
    const cInfo = cloudMap[st.cloudServiceTab] || cloudMap.iaas;

    return `
      <div class="v-card">
        <div class="v-card-head">
          <div>
            <span class="v-chip blue">הדמיה 1 לפרק 2 • מעטפת Ethernet Frame מול IP Packet</span>
            <h3>מדוע צריך גם כתובת IP וגם כתובת MAC? (שקופיות 13–17)</h3>
          </div>
          <div class="mode-switch">
            <button type="button" class="sw-btn ${!isRemote ? 'active-green' : ''}" onclick="NETWORKS_STATE.macIpTarget='local'; renderMain();">יעד באותה רשת LAN (מחשב B)</button>
            <button type="button" class="sw-btn ${isRemote ? 'active-amber' : ''}" onclick="NETWORKS_STATE.macIpTarget='remote'; renderMain();">יעד ברשת מרוחקת (8.8.8.8)</button>
          </div>
        </div>

        <div class="split-playground">
          <div class="tk-card" style="border:2px solid var(--primary); background:var(--card);">
            <div style="font-weight:800; color:var(--primary); margin-bottom:8px;">מסגרת Ethernet Frame (המעטפה המקומית בקישור הנוכחי)</div>
            <div style="padding:10px; border-radius:6px; background:var(--subtle); margin-bottom:10px; font-family:'Fira Code',monospace; font-size:0.86rem;" dir="ltr">
              <div>Source MAC: <strong>AA:AA:AA:11:11:11</strong> (Computer A)</div>
              <div style="color:${isRemote ? 'var(--amber)' : 'var(--green)'}; font-weight:800; margin-top:4px;">
                Destination MAC: ${isRemote ? 'FF:FF:ROUTER:MAC (Default Gateway!)' : 'BB:BB:BB:22:22:22 (Computer B)'}
              </div>
            </div>

            <div style="padding:12px; border-radius:6px; border:2px dashed var(--green); background:var(--green-soft);">
              <div style="font-weight:800; color:var(--green); margin-bottom:6px;">חבילת IP Packet בתוך המסגרת (היעד הסופי בעולם)</div>
              <div style="font-family:'Fira Code',monospace; font-size:0.86rem;" dir="ltr">
                <div>Source IP: <strong>192.168.1.10</strong> (Computer A)</div>
                <div>Destination IP: <strong>${isRemote ? '8.8.8.8 (Remote Server)' : '192.168.1.20 (Computer B)'}</strong></div>
              </div>
            </div>
          </div>

          <div class="tk-card">
            <h4>הסבר למבחן:</h4>
            <p style="line-height:1.7;">
              ${isRemote
                ? "כאשר מחשב A שולח מידע לשרת מרוחק מחוץ ל־LAN (כגון <code>8.8.8.8</code>), <strong>כתובת ה־IP של היעד נשארת 8.8.8.8</strong>, אבל בגלל שהמסירה המקומית הראשונה חייבת לצאת דרך הנתב, <strong>כתובת ה־Destination MAC במסגרת ה־Ethernet היא כתובת ה־MAC של ה־Default Gateway (הנתב)!</strong>"
                : "כאשר מחשב A שולח מידע למחשב B שנמצא באותה רשת מקומית (<code>LAN</code>), הוא מברר באמצעות <code>ARP</code> את כתובת ה־MAC של B ושולח את המסגרת עם <strong>Destination MAC של מחשב B</strong> ישירות דרך ה־Switch."}
            </p>
          </div>
        </div>
      </div>

      <div class="v-card">
        <div class="v-card-head">
          <div>
            <span class="v-chip purple">הדמיה 2 לפרק 2 • חלוקת אחריות בענן (שקופיות 67–81)</span>
            <h3>מי מנהל את מערכת ההפעלה ב־IaaS, ב־PaaS וב־SaaS?</h3>
          </div>
          <div class="mode-switch">
            <button type="button" class="sw-btn ${st.cloudServiceTab === 'iaas' ? 'active-amber' : ''}" onclick="NETWORKS_STATE.cloudServiceTab='iaas'; renderMain();">IaaS (תשתית)</button>
            <button type="button" class="sw-btn ${st.cloudServiceTab === 'paas' ? 'active-green' : ''}" onclick="NETWORKS_STATE.cloudServiceTab='paas'; renderMain();">PaaS (פלטפורמה)</button>
            <button type="button" class="sw-btn ${st.cloudServiceTab === 'saas' ? 'active-red' : ''}" onclick="NETWORKS_STATE.cloudServiceTab='saas'; renderMain();">SaaS (תוכנה מוכנה)</button>
          </div>
        </div>

        <p style="margin:0 0 12px; font-weight:700; color:var(--primary);">${cInfo.name} — דוגמה: ${cInfo.example}</p>
        <div class="split-playground">
          <div class="tk-card" style="border:2px solid var(--green);">
            <h4>באחריות הלקוח (הארגון)</h4>
            <ul style="margin:0; padding-right:18px; line-height:1.7;">
              ${cInfo.customer.map(x => `<li><strong>${x}</strong></li>`).join("")}
            </ul>
          </div>
          <div class="tk-card" style="border:2px solid var(--primary);">
            <h4>באחריות ספק הענן (AWS / Azure / Google)</h4>
            <ul style="margin:0; padding-right:18px; line-height:1.7;">
              ${cInfo.provider.map(x => `<li>${x}</li>`).join("")}
            </ul>
          </div>
        </div>
      </div>
    `;
  }

  if (String(chNum) === "3") {
    const topoInfoMap = {
      bus: {
        title: "אפיק (Bus Topology)",
        structure: "כל התחנות מחוברות לכבל שדרה מרכזי משותף אחד (Backbone) עם נגדי סיום (Terminators).",
        normalMsg: "האות מתקדם לאורך הכבל המשותף ומגיע לכל התחנות (Shared Medium). שידור בו־זמני עלול ליצור התנגשות (Collision).",
        faultMsg: "כבל השדרה המרכזי נקרע! הרשת מתפצלת ומושבתת — נקודת כשל קריטית וקשה לאיתור."
      },
      star: {
        title: "כוכב (Star Topology)",
        structure: "כל תחנה מחוברת בכבל נפרד וייעודי אל מתג מרכזי (Switch).",
        normalMsg: "המתג קורא את כתובת ה־MAC של היעד ומעביר את המסגרת רק ל־Port המתאים.",
        faultMsg: "כבל של תחנה אחת נקרע ← רק אותה תחנה מתנתקת ושאר התחנות פועלות כרגיל! (אך אם המתג המרכזי נופל — כל הכוכב מושבת)."
      },
      ext_star: {
        title: "כוכב מורחב (Extended Star)",
        structure: "מתג מקומי בכל קומה/מחלקה המחובר בקישור עולה (Uplink) אל מתג מרכזי.",
        normalMsg: "מאפשר הרחבה מסודרת והיררכית של רשתות גדולות (כגון מכללה בת 3 קומות).",
        faultMsg: "תקלה במתג של קומה פוגעת רק באותה קומה; תקלה במתג המרכזי פוגעת בתקשורת בין כל הקומות."
      },
      ring: {
        title: "טבעת (Ring Topology)",
        structure: "כל תחנה מחוברת לשתי תחנות שכנות במסלול סגור (כגון Token Ring).",
        normalMsg: "המידע (או האסימון — Token) עובר בסדר קבוע מתחנה לתחנה ללא התנגשויות רגילות.",
        faultMsg: "קישור אחד בטבעת יחידה נקרע ← המסלול הסגור נקטע והתקשורת בטבעת מושבתת!"
      },
      mesh: {
        title: "סריג (Mesh Topology)",
        structure: "מספר קישורים בין צמתים (נתבים) ליצירת יתירות (Redundancy) ומסלולים חלופיים.",
        normalMsg: "קיימים מספר נתיבים אפשריים בין המקור ליעד.",
        faultMsg: "קישור ישיר נפל ← המערכת עוברת אוטומטית למסלול חלופי דרך צומת אחר והתקשורת ממשיכה לעבוד ללא הפרעה!"
      }
    };
    const tInfo = topoInfoMap[st.topoSelected] || topoInfoMap.star;
    const n = st.meshNodes;
    const meshLinks = (n * (n - 1)) / 2;

    return `
      <div class="v-card">
        <div class="v-card-head">
          <div>
            <span class="v-chip amber">הדמיה לפרק 3 • סימולטור טופולוגיות ותקלות + מחשבון סריג מלא</span>
            <h3>בחר טופולוגיה והדמה תקלה בכבל או ברכיב</h3>
          </div>
          <button type="button" class="v-btn ${st.topoFault ? 'primary' : ''}" onclick="NETWORKS_STATE.topoFault=!NETWORKS_STATE.topoFault; renderMain();">
            ${st.topoFault ? 'החזר למצב תקין' : 'הדמה תקלה ברשת!'}
          </button>
        </div>

        <div class="preset-row">
          ${[
            ["bus", "אפיק (Bus)"],
            ["star", "כוכב (Star)"],
            ["ext_star", "כוכב מורחב (Extended Star)"],
            ["ring", "טבעת (Ring)"],
            ["mesh", "סריג (Mesh)"]
          ].map(([k, lbl]) => `
            <button type="button" class="preset-pill ${st.topoSelected === k ? 'active' : ''}" onclick="NETWORKS_STATE.topoSelected='${k}'; renderMain();">${lbl}</button>
          `).join("")}
        </div>

        <div class="split-playground">
          <div class="tk-card">
            <h4>${tInfo.title}</h4>
            <p><strong>מבנה החיבורים:</strong> ${tInfo.structure}</p>
            <div style="padding:12px; border-radius:6px; background:${st.topoFault ? 'var(--red-soft)' : 'var(--green-soft)'}; color:${st.topoFault ? 'var(--red)' : 'var(--green)'}; font-weight:700;">
              ${st.topoFault ? tInfo.faultMsg : 'פעולה תקינה: ' + tInfo.normalMsg}
            </div>
          </div>

          <div class="tk-card">
            <h4>מחשבון קישורים בסריג מלא (Full Mesh): <code>n(n-1) / 2</code></h4>
            <p style="margin-bottom:8px;">מספר צמתים (נתבים) ברשת: <strong>${n} צמתים</strong></p>
            <input type="range" min="2" max="10" value="${n}" style="width:100%; cursor:pointer;" oninput="NETWORKS_STATE.meshNodes=parseInt(this.value,10); renderMain();" />
            <div style="margin-top:10px; font-size:1.1rem; font-weight:800; color:var(--primary);">
              עבור ${n} צמתים נדרשים <code>${n} × (${n}-1) / 2 = ${meshLinks}</code> קישורים ישירים!
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (String(chNum) === "4") {
    return `
      <div class="v-card">
        <div class="v-card-head">
          <div>
            <span class="v-chip green">הדמיה לפרק 4 • זיהוי קוד Socket במבחני מה״ט (2024 ו־2026)</span>
            <h3>איך מזהים בשנייה אם קוד C במבחן הוא Client או Server?</h3>
          </div>
          <div class="mode-switch">
            <button type="button" class="sw-btn ${st.archCodeTab === 'client' ? 'active-green' : ''}" onclick="NETWORKS_STATE.archCodeTab='client'; renderMain();">קוד צד לקוח (connect)</button>
            <button type="button" class="sw-btn ${st.archCodeTab === 'server' ? 'active-amber' : ''}" onclick="NETWORKS_STATE.archCodeTab='server'; renderMain();">קוד צד שרת (bind)</button>
          </div>
        </div>

        ${st.archCodeTab === "client" ? `
          <div class="split-playground">
            <div class="devtools-frame" style="padding:16px; background:#0f172a; border-radius:8px;" dir="ltr">
              <div style="color:#38bdf8; font-weight:700; margin-bottom:8px;">// Exam 2024 - Question 4 (Client Process)</div>
              <pre style="margin:0; font-family:'Fira Code',Consolas,monospace; font-size:0.88rem; line-height:1.7; color:#e2e8f0;">int sockfd = socket(AF_INET, SOCK_STREAM, 0);
<span style="background:rgba(52,211,153,0.25); color:#6ee7b7; padding:2px 6px; border-radius:4px; font-weight:800;">connect(sockfd, (struct sockaddr*)&serv_addr, sizeof(serv_addr));</span>
send(sockfd, msg, strlen(msg), 0);
recv(sockfd, buffer, sizeof(buffer), 0);</pre>
            </div>
            <div class="tk-card">
              <h4>הרמז המזהה במבחן: <code>connect()</code></h4>
              <p>הפעולה <code>connect()</code> מעידה שהתוכנית <strong>יוזמת חיבור</strong> אל כתובת ופורט של שרת מרוחק — ולכן זוהי תוכנת <strong>לקוח (Client)</strong>!</p>
            </div>
          </div>
        ` : `
          <div class="split-playground">
            <div class="devtools-frame" style="padding:16px; background:#0f172a; border-radius:8px;" dir="ltr">
              <div style="color:#fbbf24; font-weight:700; margin-bottom:8px;">// Exam 2026 - Question 26 (Server Process)</div>
              <pre style="margin:0; font-family:'Fira Code',Consolas,monospace; font-size:0.88rem; line-height:1.7; color:#e2e8f0;">int sockfd = socket(AF_INET, SOCK_DGRAM, 0);
<span style="background:rgba(251,191,36,0.25); color:#fde68a; padding:2px 6px; border-radius:4px; font-weight:800;">if (bind(sockfd, (struct sockaddr*)&server_addr, sizeof(server_addr)) &lt; 0)</span> {
    perror("bind failed");
    close(sockfd);
    return 1;
}
recvfrom(sockfd, ...);</pre>
            </div>
            <div class="tk-card">
              <h4>הרמז המזהה במבחן: <code>bind()</code></h4>
              <p>הפעולה <code>bind()</code> <strong>משייכת את השקע (Socket) לכתובת IP ולמספר Port מקומיים</strong> כדי שהתוכנית תוכל להמתין ולקבל בקשות המיועדות לשירות — ולכן זוהי תוכנת <strong>שרת (Server)</strong>!</p>
            </div>
          </div>
        `}
      </div>
    `;
  }

  // Default / Chapter 5: 7-Layer OSI Simulator
  const osiLayers = [
    {
      num: 7,
      name: "שכבה 7 — יישום (Application)",
      pdu: "Data",
      added: "HTTP Request (GET /index.html)",
      who: "דפדפן / תוכנת המשתמש",
      protocols: "HTTP, HTTPS, DNS, DHCP, FTP/TFTP",
      encapDesc: "הדפדפן יוצר בקשת HTTP בפורמט מוסכם (Data) ופונה דרך ממשק ה־Socket לשירותי הרשת של מערכת ההפעלה.",
      decapDesc: "שכבת היישום בשרת (או בדפדפן המקבל) מקבלת את ה־Data הנקי לאחר שכל הכותרות הוסרו ומפרשת את התוכן.",
      examTip: "שאלת מה״ט 2024: פרוטוקול DHCP פועל בשכבה 7 (יישום)! ו־Socket הוא ממשק (Interface) ולא פרוטוקול."
    },
    {
      num: 6,
      name: "שכבה 6 — תצוגה (Presentation)",
      pdu: "Data",
      added: "קידוד UTF-8 + הצפנת TLS + דחיסה",
      who: "ספריות תוכנה / מערכת הפעלה",
      protocols: "UTF-8, JSON, TLS, JPEG, PNG, ZIP",
      encapDesc: "המידע מקודד בתקן מוסכם (כגון UTF-8), נדחס במידת הצורך, ומוצפן באמצעות TLS ליצירת ערוץ מאובטח (HTTPS).",
      decapDesc: "הצד המקבל מפענח את ההצפנה (TLS), פותח את הדחיסה וממיר את הקידוד (UTF-8) חזרה לטקסט קריא.",
      examTip: "הבחנה קריטית במבחן: UTF-8 הוא קידוד (Encoding) לייצוג תווים בבייטים — אין בו סודיות והוא אינו הצפנה! לעומת זאת TLS הוא הצפנה (Encryption)."
    },
    {
      num: 5,
      name: "שכבה 5 — שיחה (Session)",
      pdu: "Data",
      added: "ניהול שיחה לוגית ומצב (Session State)",
      who: "יישום / מערכת הפעלה",
      protocols: "Session Management, Simplex / Half-Duplex / Full-Duplex",
      encapDesc: "אחראית להקמת השיחה הלוגית בין היישומים, שמירת מצב וסיוע בחידוש שיחה שנקטעה.",
      decapDesc: "מוודאת שהנתונים שייכים לשיחה הלוגית הפעילה ומנהלת סנכרון או סיום שיחה.",
      examTip: "שאלת מה״ט 2026: רדיו ומקלדת = Simplex (חד־כיווני); מכשיר קשר = Half-Duplex (לסירוגין); Ethernet מודרני וטלפון = Full-Duplex (בו־זמנית)."
    },
    {
      num: 4,
      name: "שכבה 4 — תובלה / תעבורה (Transport)",
      pdu: "Segment (ב־TCP) / Datagram (ב־UDP)",
      added: "פתיח TCP/UDP + Source Port & Destination Port (למשל 443)",
      who: "מערכת ההפעלה (OS Kernel)",
      protocols: "TCP (אמין + ACK), UDP (מהיר ללא ACK), Ports 80/443/53/22",
      encapDesc: "מערכת ההפעלה מחלקת את הנתונים ל־Segments ומוסיפה מספרי Port כדי לזהות את התהליך/השירות המדויק בשרת.",
      decapDesc: "מערכת ההפעלה קוראת את מספר ה־Port, שולחת אישור קבלה (ACK ב־TCP), ומעבירה את הנתונים לתהליך המתאים.",
      examTip: "שאלת מה״ט 2026: IP מזהה את המחשב, ואילו Port מזהה את התוכנה/התהליך! TCP מספק אמינות באמצעות ACK ושידור חוזר."
    },
    {
      num: 3,
      name: "שכבה 3 — רשת (Network)",
      pdu: "Packet (חבילה)",
      added: "פתיח IP + Source IP & Destination IP (היעד הסופי)",
      who: "מערכת ההפעלה + נתבים (Routers)",
      protocols: "IP (IPv4/IPv6), ICMP (ping), Routers",
      encapDesc: "שכבה 3 אורזת את ה־Segment בתוך Packet ומוסיפה כתובות IP לוגיות (מקור ויעד סופי) ובחירת מסלול (Next Hop).",
      decapDesc: "הנתב (או מחשב היעד) בודק את כתובת ה־IP בראש ה־Packet ומחליט לאן לנתב אותו או להעבירו לשכבה 4.",
      examTip: "כלל ברזל: כתובת ה־IP של היעד נשארת בדרך כלל כתובת היעד הסופי לאורך כל המסלול בין הרשתות!"
    },
    {
      num: 2,
      name: "שכבה 2 — קישור נתונים (Data Link)",
      pdu: "Frame (מסגרת)",
      added: "כותרת MAC (Source/Dest MAC) + זנב FCS / CRC לבדיקת שגיאות",
      who: "כרטיס הרשת (NIC) + מתגים (Switches)",
      protocols: "Ethernet (IEEE 802.3), Wi-Fi (802.11), תת־שכבות MAC ו־LLC, CRC",
      encapDesc: "עוטפת את ה־Packet בתוך Frame מקומי: מוסיפה את ה־MAC של היעד המקומי הבא (או של ה־Router) וחותמת ב־CRC בסוף המסגרת.",
      decapDesc: "כרטיס הרשת מחשב מחדש את ה־CRC ומשווה: אם תקין — מסיר את מעטפת ה־Frame ומעביר לשכבה 3; אם שונה — המסגרת נזרקת!",
      examTip: "שאלות מה״ט 2025–2026: תת־שכבת MAC שולטת בגישה לתווך המשותף; ו־CRC בשכבה 2 רק מגלה שגיאה וזורק את המסגרת (לא מתקן אותה!)."
    },
    {
      num: 1,
      name: "שכבה 1 — פיזית (Physical)",
      pdu: "Bits (ביטים: 0 ו־1)",
      added: "המרת הביטים לאותות חשמליים, אופטיים או גלי רדיו",
      who: "כרטיס רשת, כבלים, סיב אופטי, Hub, Repeater",
      protocols: "נחושת (אות חשמלי), סיב אופטי (פולסי אור), אלחוט (גלי רדיו)",
      encapDesc: "כרטיס הרשת ממיר את רצף הביטים של ה־Frame לאותות פיזיים המשודרים בתווך התקשורת.",
      decapDesc: "כרטיס הרשת בצד המקבל קולט את האותות הפיזיים מהכבל/האוויר ומתרגם אותם חזרה לביטים עבור שכבה 2.",
      examTip: "Hub ו־Repeater משויכים לשכבה 1 כי הם מטפלים באותות פיזיים בלבד ואינם קוראים כתובות MAC או IP."
    }
  ];
  const selLayer = osiLayers.find(l => l.num === st.osiSelectedLayer) || osiLayers[0];
  const isEncap = st.osiDirection !== "decap";

  const tsScenarios = {
    no_link: {
      title: "תרחיש א׳: אין נורית Link בכרטיס הרשת (שקופיות 41–42)",
      layersStatus: "שכבה 1 מושבתת",
      answer: "מתחילים משכבה 1 (השכבה הפיזית)! בודקים כבל רשת, מחברים (RJ-45), כרטיס רשת, פורט במתג והאם הציוד דלוק. רק אחרי שיש Link עוברים לבדוק שכבות גבוהות יותר."
    },
    ping_ok_no_web: {
      title: "תרחיש ב׳: פקודת ping לשרת עובדת, אבל האתר לא נפתח בדפדפן (שקופית 41)",
      layersStatus: "שכבות 1–3 תקינות | בודקים שכבות 4 ו־7",
      answer: "מכיוון שיש חיבור פיזי ו־ping (שפועל בשכבה 3) מצליח, שכבות 1, 2 ו־3 פועלות! לכן התקלה נמצאת בשכבה 4 או בשכבה 7 — בודקים אם הפורט פתוח (Port 80/443), TCP, תרגום DNS, או ששירות ה־HTTP בשרת כבוי."
    },
    router_hop: {
      title: "תרחיש ג׳: מה מקלף Switch לעומת מה מקלף Router בדרך? (שקופית 16)",
      layersStatus: "Switch = שכבה 2 | Router = שכבות 1–3",
      answer: "כל רכיב 'פותח' רק את המעטפה הרלוונטית לתפקידו: מתג (Switch) קורא את שכבה 2 (כתובת MAC). נתב (Router) מסיר את מסגרת שכבה 2, בודק את כתובת ה־IP בשכבה 3, ואז עוטף שוב את ה־Packet במסגרת שכבה 2 חדשה עם כתובת MAC של הקישור הבא!"
    }
  };
  const tsInfo = tsScenarios[st.osiTroubleshoot] || tsScenarios.ping_ok_no_web;

  return `
    <div class="v-card">
      <div class="v-card-head">
        <div>
          <span class="v-chip green">הדמיה לפרק 5 • 7 שכבות מודל ה־OSI (כימוס, קילוף ואיתור תקלות)</span>
          <h3>לחץ על כל שכבה (7 עד 1) כדי לראות את ה־PDU והמעטפת</h3>
        </div>
        <div class="mode-switch">
          <button type="button" class="sw-btn ${isEncap ? 'active-green' : ''}" onclick="NETWORKS_STATE.osiDirection='encap'; renderMain();">שולח: כימוס (Encapsulation 7→1)</button>
          <button type="button" class="sw-btn ${!isEncap ? 'active-amber' : ''}" onclick="NETWORKS_STATE.osiDirection='decap'; renderMain();">מקבל: קילוף (Decapsulation 1→7)</button>
        </div>
      </div>

      <div class="split-playground">
        <div class="tk-card" style="background:var(--card);">
          <div style="font-weight:800; margin-bottom:10px; color:var(--text);">
            ${isEncap ? "סדר הירידה אצל השולח (כל שכבה מוסיפה כותרת):" : "סדר העלייה אצל המקבל (כל שכבה מסירה כותרת):"}
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            ${osiLayers.map(l => {
              const active = l.num === selLayer.num;
              return `
                <button
                  type="button"
                  onclick="NETWORKS_STATE.osiSelectedLayer=${l.num}; renderMain();"
                  style="display:flex; justify-content:space-between; align-items:center; width:100%; padding:9px 12px; border-radius:6px; border:2px solid ${active ? 'var(--primary)' : 'var(--border)'}; background:${active ? 'var(--primary-soft)' : 'var(--subtle)'}; color:var(--text); font-family:inherit; cursor:pointer; text-align:right; transition:all 0.15s ease;"
                >
                  <span style="font-weight:${active ? '800' : '600'}; font-size:0.9rem;">${l.name}</span>
                  <span class="v-chip ${active ? 'blue' : 'purple'}" style="font-family:'Fira Code',monospace; font-size:0.74rem;">PDU: ${l.pdu.split(" ")[0]}</span>
                </button>
              `;
            }).join("")}
          </div>
        </div>

        <div class="tk-card" style="border:2px solid var(--primary); background:var(--card); display:flex; flex-direction:column; justify-content:space-between;">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
              <span class="v-chip blue">שכבה ${selLayer.num} מתוך 7</span>
              <span class="done-pill" dir="ltr">PDU = ${selLayer.pdu}</span>
            </div>
            <h4 style="font-size:1.15rem; margin-bottom:8px; color:var(--text);">${selLayer.name}</h4>
            <p style="margin:0 0 10px; line-height:1.65;">
              <strong>${isEncap ? "מה קורה בכימוס (אצל השולח):" : "מה קורה בקילוף (אצל המקבל):"}</strong><br/>
              ${isEncap ? selLayer.encapDesc : selLayer.decapDesc}
            </p>
            <div style="padding:10px 12px; border-radius:6px; background:var(--subtle); border:1px solid var(--border); font-size:0.86rem; margin-bottom:10px;">
              <div><strong>מידע בקרה בשכבה זו:</strong> <code>${selLayer.added}</code></div>
              <div style="margin-top:4px;"><strong>ממומש על ידי:</strong> ${selLayer.who}</div>
              <div style="margin-top:4px;"><strong>פרוטוקולים / מושגים:</strong> <code>${selLayer.protocols}</code></div>
            </div>
          </div>

          <div>
            <div style="padding:10px 12px; border-radius:6px; background:var(--amber-soft); color:var(--amber); font-size:0.86rem; font-weight:700;">
              דגש למבחן מה״ט: ${selLayer.examTip}
            </div>

            <div style="margin-top:10px; padding:10px; border-radius:6px; background:#0f172a; color:#f8fafc; font-family:'Fira Code',monospace; font-size:0.79rem; text-align:center;" dir="ltr">
              ${selLayer.num <= 2 ? '<span style="color:#f59e0b;">[MAC Header]</span> ' : ''}
              ${selLayer.num <= 3 ? '<span style="color:#34d399;">[IP Header]</span> ' : ''}
              ${selLayer.num <= 4 ? '<span style="color:#38bdf8;">[TCP Port]</span> ' : ''}
              <span style="color:#e2e8f0; font-weight:700;">[Application Data (HTTP/TLS/UTF-8)]</span>
              ${selLayer.num <= 2 ? ' <span style="color:#f87171;">[FCS/CRC]</span>' : ''}
              ${selLayer.num === 1 ? '<div style="margin-top:4px; color:#a78bfa;">01101001 10110010 (Physical Signals)</div>' : ''}
            </div>
          </div>
        </div>
      </div>

      <div style="margin-top:16px; padding-top:14px; border-top:1px solid var(--border);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <strong style="font-size:0.95rem;">סימולטור איתור תקלות לפי מודל ה־OSI (מתחילים מלמטה למעלה: 1 ← 2 ← 3 ← 4 ← 7):</strong>
          <div style="display:flex; flex-wrap:wrap; gap:6px;">
            <button type="button" class="v-btn ${st.osiTroubleshoot === 'no_link' ? 'primary' : ''}" style="padding:5px 10px; font-size:0.8rem;" onclick="NETWORKS_STATE.osiTroubleshoot='no_link'; renderMain();">אין נורית Link</button>
            <button type="button" class="v-btn ${st.osiTroubleshoot === 'ping_ok_no_web' ? 'primary' : ''}" style="padding:5px 10px; font-size:0.8rem;" onclick="NETWORKS_STATE.osiTroubleshoot='ping_ok_no_web'; renderMain();">Ping עובד אך האתר לא נפתח</button>
            <button type="button" class="v-btn ${st.osiTroubleshoot === 'router_hop' ? 'primary' : ''}" style="padding:5px 10px; font-size:0.8rem;" onclick="NETWORKS_STATE.osiTroubleshoot='router_hop'; renderMain();">Switch מול Router בדרך</button>
          </div>
        </div>
        <div style="padding:12px 14px; border-radius:6px; background:var(--subtle); border:1px solid var(--border); font-size:0.89rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:4px;">
            <strong>${tsInfo.title}</strong>
            <span class="v-chip purple">${tsInfo.layersStatus}</span>
          </div>
          <p style="margin:0; color:var(--text-secondary); line-height:1.6;">${tsInfo.answer}</p>
        </div>
      </div>
    </div>
  `;
}

// ============================================================================
// 3. RENDER INTERACTIVE SUMMARY WORKSHEET (net-hw — 100 POINTS WITH FILTER TABS)
// ============================================================================
window.renderNetworksHomework = function (root) {
  const hw = window.NETWORKS_DATA.homework;
  const st = window.NETWORKS_STATE;
  const isSol = st.hwMode === "solution";
  const sec = st.hwSectionTab || "all";

  let partAScore = 0;
  hw.partA.forEach(q => {
    const picked = isSol ? q.correct : st.partAPicks[q.num];
    if (picked === q.correct) partAScore += 2;
  });

  const showA = sec === "all" || sec === "partA";
  const showB = sec === "all" || sec === "partB";
  const showC = sec === "all" || sec === "partC";

  root.innerHTML = `
    <div class="stage-hero-banner no-print">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px;">
        <div>
          <span class="stage-kicker">מטלת הגשה מסכמת • פרקים 2–4 • שאלון מה״ט 714913</span>
          <h1 class="stage-main-title">דף עבודה מסכם — תקשורת נתונים ורשתות (100 נקודות)</h1>
          <p class="stage-main-lead">
            חלק א׳: 12 שאלות סגורות (24 נק׳) • חלק ב׳: 6 שאלות פתוחות (36 נק׳) • חלק ג׳: ניתוח תרחיש משולב (40 נק׳)
          </p>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="hdr-btn" style="background:#0284c7; border-color:#38bdf8;" onclick="NETWORKS_STATE.hwSectionTab='all'; renderMain(); window.print();">🖨️ הדפס / שמור PDF</button>
          <button type="button" class="hdr-btn" onclick="copyAllHomeworkText()">📋 העתק פתרון ל־Word</button>
          <a class="hdr-btn" href="${window.NETWORKS_DATA.pdfs[0].path}" target="_blank" rel="noopener noreferrer">📄 מטלה מקורית (PDF) ↗</a>
        </div>
      </div>

      <div class="hero-metrics-grid">
        <div>
          <div style="font-size:1.4rem; font-weight:800; color:#38bdf8;">24 נק׳ • חלק א׳</div>
          <div style="font-size:0.8rem; color:#cbd5e1;">12 שאלות סגורות (2 נק׳ כל אחת)</div>
        </div>
        <div>
          <div style="font-size:1.4rem; font-weight:800; color:#2dd4bf;">36 נק׳ • חלק ב׳</div>
          <div style="font-size:0.8rem; color:#cbd5e1;">6 שאלות פתוחות מנומקות (6 נק׳)</div>
        </div>
        <div>
          <div style="font-size:1.4rem; font-weight:800; color:#fbbf24;">40 נק׳ • חלק ג׳</div>
          <div style="font-size:0.8rem; color:#cbd5e1;">תרחיש משולב + סימולטור חי (א׳–ח׳)</div>
        </div>
        <div>
          <div style="font-size:1.4rem; font-weight:800; color:#f472b6;">100 / 100</div>
          <div style="font-size:0.8rem; color:#cbd5e1;" id="copyFeedbackMsg">פתרון מופת מלא מוכן להגשה</div>
        </div>
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-top:16px;">
        <div class="hero-tabs-bar" style="margin-top:0; padding-top:0; border-top:none;">
          <button type="button" class="hero-tab-btn ${sec === 'all' ? 'active' : ''}" onclick="NETWORKS_STATE.hwSectionTab='all'; renderMain();">הצג את כל העבודה (100 נק׳)</button>
          <button type="button" class="hero-tab-btn ${sec === 'partA' ? 'active' : ''}" onclick="NETWORKS_STATE.hwSectionTab='partA'; renderMain();">חלק א׳: 12 סגורות (24 נק׳)</button>
          <button type="button" class="hero-tab-btn ${sec === 'partB' ? 'active' : ''}" onclick="NETWORKS_STATE.hwSectionTab='partB'; renderMain();">חלק ב׳: 6 פתוחות (36 נק׳)</button>
          <button type="button" class="hero-tab-btn ${sec === 'partC' ? 'active' : ''}" onclick="NETWORKS_STATE.hwSectionTab='partC'; renderMain();">חלק ג׳: תרחיש רשת (40 נק׳)</button>
        </div>
        <div style="display:flex; gap:6px;">
          <button type="button" class="hdr-btn" style="${isSol ? 'background:#0d9488; border-color:#2dd4bf;' : ''}" onclick="NETWORKS_STATE.hwMode='solution'; renderMain();">✓ מצב פתרון מלא</button>
          <button type="button" class="hdr-btn" style="${!isSol ? 'background:#d97706; border-color:#fbbf24;' : ''}" onclick="NETWORKS_STATE.hwMode='practice'; renderMain();">✎ מצב תרגול עצמי</button>
        </div>
      </div>
    </div>

    <!-- STUDENT DETAILS HEADER -->
    <div class="v-card print-header-card">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px; border-bottom:1px solid var(--border); padding-bottom:10px;">
        <h3 style="margin:0; font-size:1.15rem;">דף עבודה מסכם – פרקים 2–4 | תקשורת נתונים ורשתות מחשבים (שאלון 714913)</h3>
        <span class="done-pill">סה״כ: 100 נקודות</span>
      </div>
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:12px;">
        <div>
          <label style="font-size:0.8rem; font-weight:700; color:var(--muted);">שם הסטודנט/ית:</label>
          <input class="input-ui" value="${escapeHtml(st.studentName)}" oninput="NETWORKS_STATE.studentName=this.value; saveNetworksHwState();" />
        </div>
        <div>
          <label style="font-size:0.8rem; font-weight:700; color:var(--muted);">כיתה / מסלול:</label>
          <input class="input-ui" value="${escapeHtml(st.studentClass)}" oninput="NETWORKS_STATE.studentClass=this.value; saveNetworksHwState();" />
        </div>
        <div>
          <label style="font-size:0.8rem; font-weight:700; color:var(--muted);">תאריך:</label>
          <input class="input-ui" value="${escapeHtml(st.studentDate)}" oninput="NETWORKS_STATE.studentDate=this.value; saveNetworksHwState();" />
        </div>
      </div>
    </div>

    ${showA ? `
      <div class="v-card">
        <div class="v-card-head">
          <div>
            <span class="v-chip blue">חלק א׳ • 12 × 2 = 24 נקודות</span>
            <h3>שאלות סגורות – זיהוי והבנה (24 נקודות)</h3>
          </div>
          <span class="done-pill">${isSol ? "מוצגות כל 12 התשובות הנכונות (24/24 נק׳)" : `ניקוד בחלק א׳: ${partAScore} / 24 נק׳`}</span>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(400px, 1fr)); gap:14px;">
          ${hw.partA.map(item => {
            const picked = isSol ? item.correct : st.partAPicks[item.num];
            const hasPicked = picked !== undefined && picked !== null;
            return `
              <div class="tk-card" style="background:var(--card); border:1px solid var(--border);">
                <div style="font-weight:700; font-size:0.95rem; margin-bottom:10px; color:var(--text);">${escapeHtml(item.q)}</div>
                <div>
                  ${item.options.map((opt, idx) => {
                    let cls = "q-opt";
                    if (hasPicked) {
                      if (idx === item.correct) cls += " correct";
                      else if (idx === picked) cls += " wrong";
                    }
                    return `<button type="button" class="${cls}" style="padding:9px 12px; margin-bottom:6px; font-size:0.88rem;" onclick="pickNetPartA(${item.num}, ${idx})">${escapeHtml(opt)}</button>`;
                  }).join("")}
                </div>
                ${hasPicked ? `
                  <div class="quiz-explain-box">
                    <strong>תשובה: ${item.answerLetter}</strong> — ${escapeHtml(item.explain)}
                  </div>
                ` : ""}
              </div>
            `;
          }).join("")}
        </div>
      </div>
    ` : ""}

    ${showB ? `
      <div class="v-card">
        <div class="v-card-head">
          <div>
            <span class="v-chip purple">חלק ב׳ • 6 × 6 = 36 נקודות</span>
            <h3>שאלות פתוחות – הסבר, השוואה ונימוק (36 נקודות)</h3>
          </div>
        </div>

        ${hw.partB.map(item => {
          const val = st.partBText[item.num] !== undefined
            ? st.partBText[item.num]
            : (isSol || st.revealedB[item.num] ? item.modelAnswer : "");
          return `
            <div class="tk-card" style="background:var(--card); border:1px solid var(--border); margin-bottom:14px;">
              <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap; margin-bottom:8px;">
                <h4 style="margin:0; color:var(--text); font-size:0.98rem;">${escapeHtml(item.q)}</h4>
                <button type="button" class="v-btn no-print" style="padding:4px 10px; font-size:0.78rem;" onclick="fillModelAnswerB(${item.num})">מילוי תשובת מופת</button>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:10px;">
                ${item.keyTerms.map(kt => `<span class="v-chip blue" style="font-size:0.74rem;">✓ ${escapeHtml(kt)}</span>`).join("")}
              </div>
              <textarea
                class="input-ui hw-textarea"
                rows="5"
                placeholder="כתוב כאן את התשובה המנומקת או לחץ על 'מילוי תשובת מופת'..."
                oninput="NETWORKS_STATE.partBText[${item.num}]=this.value; saveNetworksHwState();"
              >${escapeHtml(val)}</textarea>
            </div>
          `;
        }).join("")}
      </div>
    ` : ""}

    ${showC ? `
      <div class="v-card">
        <div class="v-card-head">
          <div>
            <span class="v-chip amber">חלק ג׳ • 8 × 5 = 40 נקודות</span>
            <h3>ניתוח תרחיש משולב – פרקים 2–4 (40 נקודות)</h3>
          </div>
        </div>

        ${renderScenarioInteractiveDiagram()}

        <div style="margin-top:18px;">
          ${hw.partC.map(item => {
            const val = st.partCText[item.letter] !== undefined
              ? st.partCText[item.letter]
              : (isSol || st.revealedC[item.letter] ? item.modelAnswer : "");
            return `
              <div class="tk-card" style="background:var(--card); border:1px solid var(--border); margin-bottom:14px;">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap; margin-bottom:8px;">
                  <h4 style="margin:0; color:var(--text); font-size:0.98rem;">${escapeHtml(item.q)}</h4>
                  <button type="button" class="v-btn no-print" style="padding:4px 10px; font-size:0.78rem;" onclick="fillModelAnswerC('${item.letter}')">מילוי תשובת מופת</button>
                </div>
                <textarea
                  class="input-ui hw-textarea"
                  rows="4"
                  placeholder="כתוב כאן את תשובתך לסעיף ${item.letter}..."
                  oninput="NETWORKS_STATE.partCText['${item.letter}']=this.value; saveNetworksHwState();"
                >${escapeHtml(val)}</textarea>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    ` : ""}
  `;
};

window.pickNetPartA = function (qNum, optIdx) {
  NETWORKS_STATE.hwMode = "practice";
  NETWORKS_STATE.partAPicks[qNum] = optIdx;
  saveNetworksHwState();
  const qObj = NETWORKS_DATA.homework.partA.find(x => x.num === qNum);
  if (qObj && optIdx === qObj.correct && window.VISUAL_LABS) {
    VISUAL_LABS.awardLab("net_hw_a_" + qNum, 15);
  }
  renderMain();
};

window.fillModelAnswerB = function (num) {
  const item = NETWORKS_DATA.homework.partB.find(x => x.num === num);
  if (!item) return;
  NETWORKS_STATE.partBText[num] = item.modelAnswer;
  NETWORKS_STATE.revealedB[num] = true;
  saveNetworksHwState();
  if (window.VISUAL_LABS) VISUAL_LABS.awardLab("net_hw_b_" + num, 25);
  renderMain();
};

window.fillModelAnswerC = function (letter) {
  const item = NETWORKS_DATA.homework.partC.find(x => x.letter === letter);
  if (!item) return;
  NETWORKS_STATE.partCText[letter] = item.modelAnswer;
  NETWORKS_STATE.revealedC[letter] = true;
  saveNetworksHwState();
  if (window.VISUAL_LABS) VISUAL_LABS.awardLab("net_hw_c_" + letter, 25);
  renderMain();
};

window.copyAllHomeworkText = function () {
  const hw = NETWORKS_DATA.homework;
  const st = NETWORKS_STATE;
  const lines = [];
  lines.push("דף עבודה מסכם – פרקים 2–4 | תקשורת נתונים ורשתות מחשבים (שאלון 714913)");
  lines.push(`שם הסטודנט/ית: ${st.studentName} | כיתה: ${st.studentClass} | תאריך: ${st.studentDate}`);
  lines.push("====================================================================\n");
  lines.push("חלק א. שאלות סגורות – זיהוי והבנה (24 נקודות)");
  hw.partA.forEach(item => {
    lines.push(`${item.num}. ${item.q}`);
    lines.push(`תשובה: ${item.answerText}\n`);
  });
  lines.push("====================================================================\n");
  lines.push("חלק ב. שאלות פתוחות – הסבר, השוואה ונימוק (36 נקודות)");
  hw.partB.forEach(item => {
    const ans = st.partBText[item.num] || item.modelAnswer;
    lines.push(`${item.q}`);
    lines.push(`${ans}\n`);
  });
  lines.push("====================================================================\n");
  lines.push("חלק ג. ניתוח תרחיש משולב – פרקים 2–4 (40 נקודות)");
  hw.partC.forEach(item => {
    const ans = st.partCText[item.letter] || item.modelAnswer;
    lines.push(`${item.q}`);
    lines.push(`${ans}\n`);
  });

  navigator.clipboard.writeText(lines.join("\n")).then(() => {
    const msg = document.getElementById("copyFeedbackMsg");
    if (msg) {
      msg.innerHTML = "כל הפתרון הועתק ללוח (Clipboard)! תוכל להדביק אותו ישירות ל־Word או Google Docs.";
    }
  });
};

// ============================================================================
// INTERACTIVE SVG SCENARIO DIAGRAM FOR PART C
// ============================================================================
window.renderScenarioInteractiveDiagram = function () {
  const sim = NETWORKS_STATE.scenarioSim;
  const isPch1Cut = sim === "pch1_cut";
  const isS1Down = sim === "s1_down";
  const isR1R2Down = sim === "r1_r2_down";

  let statusBanner = "<strong>מצב תקין:</strong> במשרד הראשי ובשני הסניפים פועלות רשתות <code>LAN</code> בטופולוגיית כוכב (<code>Star</code>), ובין הנתבים <code>R1, R2, R3</code> קיימת רשת <code>WAN</code> בטופולוגיית סריג (<code>Mesh</code>).";
  if (isPch1Cut) {
    statusBanner = "<strong>סעיף ג׳ (כשל 1 — קריעת כבל PC-H1):</strong> בגלל טופולוגיית הכוכב, <strong>רק PC-H1 מתנתק</strong>! שאר המשרד הראשי (<code>PC-H2</code>, <code>PC-H3</code>, <code>File Server</code> ו־<code>R1</code>) ממשיכים לעבוד כרגיל.";
  } else if (isS1Down) {
    statusBanner = "<strong>סעיף ג׳ (כשל 2 — התקלקלות המתג המרכזי S1):</strong> המתג <code>S1</code> הוא <strong>נקודת כשל יחידה (SPOF)</strong> במשרד הראשי — כל התחנות ושרת הקבצים ב־HQ מאבדים תקשורת!";
  } else if (isR1R2Down) {
    statusBanner = "<strong>סעיף ד׳ (נפילת קישור WAN בין R1 ל־R2):</strong> בזכות טופולוגיית הסריג (<code>Mesh</code>) והיתירות (<code>Redundancy</code>), התעבורה עוברת ב<strong>מסלול החלופי הירוק: <code>R1 → R3 → R2</code></strong>!";
  }

  return `
    <div style="background:var(--subtle); border:1px solid var(--border); border-radius:8px; padding:16px;">
      <div class="no-print" style="display:flex; flex-wrap:wrap; gap:8px; justify-content:space-between; align-items:center; margin-bottom:12px;">
        <span style="font-weight:700; font-size:0.9rem;">סימולטור חי של תרשים התרחיש (חלק ג׳):</span>
        <div style="display:flex; flex-wrap:wrap; gap:6px;">
          <button type="button" class="v-btn ${sim === 'normal' ? 'primary' : ''}" style="padding:5px 11px; font-size:0.8rem;" onclick="NETWORKS_STATE.scenarioSim='normal'; renderMain();">מצב תקין</button>
          <button type="button" class="v-btn ${isPch1Cut ? 'primary' : ''}" style="padding:5px 11px; font-size:0.8rem;" onclick="NETWORKS_STATE.scenarioSim='pch1_cut'; renderMain();">סעיף ג׳: נתק כבל PC-H1</button>
          <button type="button" class="v-btn ${isS1Down ? 'primary' : ''}" style="padding:5px 11px; font-size:0.8rem;" onclick="NETWORKS_STATE.scenarioSim='s1_down'; renderMain();">סעיף ג׳: השבת מתג S1</button>
          <button type="button" class="v-btn ${isR1R2Down ? 'primary' : ''}" style="padding:5px 11px; font-size:0.8rem;" onclick="NETWORKS_STATE.scenarioSim='r1_r2_down'; renderMain();">סעיף ד׳: הפל קישור R1–R2</button>
        </div>
      </div>

      <div style="background:var(--card); border-radius:8px; padding:10px; border:1px solid var(--border); overflow-x:auto;" dir="ltr">
        <svg viewBox="0 0 880 390" style="width:100%; min-width:680px; height:auto; display:block; font-family:'Segoe UI', sans-serif;">
          <rect x="16" y="16" width="285" height="295" rx="8" fill="${isS1Down ? '#fef2f2' : '#f0f9ff'}" stroke="${isS1Down ? '#ef4444' : '#60a5fa'}" stroke-width="2"/>
          <text x="158" y="38" text-anchor="middle" font-weight="bold" font-size="14" fill="#1e3a8a">HQ - Main Site (LAN • Star)</text>

          <line x1="85" y1="88" x2="175" y2="88" stroke="#16a34a" stroke-width="2" stroke-dasharray="5,4"/>
          <text x="130" y="78" text-anchor="middle" font-size="10" font-weight="bold" fill="#15803d">P2P file sharing</text>

          <line x1="65" y1="106" x2="140" y2="165" stroke="${isPch1Cut || isS1Down ? '#ef4444' : '#2563eb'}" stroke-width="2.5" stroke-dasharray="${isPch1Cut ? '4,4' : 'none'}"/>
          ${isPch1Cut ? `<text x="95" y="135" font-size="16" font-weight="bold" fill="#dc2626">✖</text>` : ""}
          <line x1="190" y1="106" x2="155" y2="165" stroke="${isS1Down ? '#ef4444' : '#2563eb'}" stroke-width="2.5"/>
          <line x1="150" y1="195" x2="145" y2="245" stroke="${isS1Down ? '#ef4444' : '#2563eb'}" stroke-width="2.5"/>
          <line x1="170" y1="195" x2="240" y2="245" stroke="${isS1Down ? '#ef4444' : '#2563eb'}" stroke-width="2.5"/>
          <line x1="185" y1="178" x2="262" y2="105" stroke="${isS1Down ? '#ef4444' : '#2563eb'}" stroke-width="2.5"/>

          <rect x="30" y="80" width="68" height="28" rx="4" fill="${isPch1Cut || isS1Down ? '#fee2e2' : '#ffffff'}" stroke="${isPch1Cut || isS1Down ? '#dc2626' : '#475569'}" stroke-width="1.5"/>
          <text x="64" y="98" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f172a">PC-H1</text>

          <rect x="160" y="80" width="68" height="28" rx="4" fill="${isS1Down ? '#fee2e2' : '#ffffff'}" stroke="#475569" stroke-width="1.5"/>
          <text x="194" y="98" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f172a">PC-H2</text>

          <rect x="108" y="165" width="90" height="32" rx="5" fill="${isS1Down ? '#dc2626' : '#bae6fd'}" stroke="#0284c7" stroke-width="2"/>
          <text x="153" y="185" text-anchor="middle" font-size="12" font-weight="bold" fill="${isS1Down ? '#ffffff' : '#0f172a'}">${isS1Down ? '✖ S1 DOWN' : 'S1 - Center'}</text>

          <rect x="98" y="245" width="84" height="30" rx="4" fill="#ffffff" stroke="#475569" stroke-width="1.5"/>
          <text x="140" y="264" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f172a">File Server</text>

          <rect x="208" y="245" width="68" height="28" rx="4" fill="#ffffff" stroke="#475569" stroke-width="1.5"/>
          <text x="242" y="263" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f172a">PC-H3</text>

          <circle cx="272" cy="92" r="18" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
          <text x="272" y="96" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e3a8a">R1</text>

          <rect x="345" y="16" width="225" height="135" rx="8" fill="#f0f9ff" stroke="#60a5fa" stroke-width="2"/>
          <text x="455" y="36" text-anchor="middle" font-weight="bold" font-size="13" fill="#1e3a8a">North Branch (LAN • Star)</text>
          <circle cx="538" cy="70" r="17" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
          <text x="538" y="74" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e3a8a">R2</text>
          <rect x="415" y="78" width="82" height="26" rx="5" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>
          <text x="456" y="95" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f172a">S2 Center</text>
          <rect x="362" y="116" width="62" height="24" rx="4" fill="#ffffff" stroke="#475569"/>
          <text x="393" y="132" text-anchor="middle" font-size="10" font-weight="bold">PC-N1</text>
          <rect x="492" y="116" width="62" height="24" rx="4" fill="#ffffff" stroke="#475569"/>
          <text x="523" y="132" text-anchor="middle" font-size="10" font-weight="bold">PC-N2</text>
          <line x1="497" y1="88" x2="522" y2="75" stroke="#2563eb" stroke-width="2"/>
          <line x1="435" y1="104" x2="395" y2="116" stroke="#2563eb" stroke-width="2"/>
          <line x1="475" y1="104" x2="520" y2="116" stroke="#2563eb" stroke-width="2"/>

          <rect x="345" y="182" width="225" height="135" rx="8" fill="#f0f9ff" stroke="#60a5fa" stroke-width="2"/>
          <text x="455" y="202" text-anchor="middle" font-weight="bold" font-size="13" fill="#1e3a8a">South Branch (LAN • Star)</text>
          <circle cx="538" cy="235" r="17" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
          <text x="538" y="239" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e3a8a">R3</text>
          <rect x="415" y="246" width="82" height="26" rx="5" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>
          <text x="456" y="263" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f172a">S3 Center</text>
          <rect x="362" y="282" width="62" height="24" rx="4" fill="#ffffff" stroke="#475569"/>
          <text x="393" y="298" text-anchor="middle" font-size="10" font-weight="bold">PC-S1</text>
          <rect x="492" y="282" width="62" height="24" rx="4" fill="#ffffff" stroke="#475569"/>
          <text x="523" y="298" text-anchor="middle" font-size="10" font-weight="bold">PC-S2</text>
          <line x1="497" y1="256" x2="522" y2="241" stroke="#2563eb" stroke-width="2"/>
          <line x1="435" y1="272" x2="395" y2="282" stroke="#2563eb" stroke-width="2"/>
          <line x1="475" y1="272" x2="520" y2="282" stroke="#2563eb" stroke-width="2"/>

          <line x1="290" y1="88" x2="521" y2="70" stroke="${isR1R2Down ? '#94a3b8' : '#dc2626'}" stroke-width="2.5" stroke-dasharray="7,5"/>
          <text x="405" y="72" text-anchor="middle" font-size="11" font-weight="bold" fill="#dc2626">${isR1R2Down ? '✖ WAN R1-R2 DOWN' : 'WAN'}</text>
          <line x1="288" y1="100" x2="522" y2="228" stroke="${isR1R2Down ? '#16a34a' : '#dc2626'}" stroke-width="${isR1R2Down ? '4' : '2.5'}" stroke-dasharray="7,5"/>
          <line x1="538" y1="218" x2="538" y2="87" stroke="${isR1R2Down ? '#16a34a' : '#dc2626'}" stroke-width="${isR1R2Down ? '4' : '2.5'}" stroke-dasharray="7,5"/>

          <rect x="615" y="16" width="245" height="135" rx="8" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="2"/>
          <text x="737" y="38" text-anchor="middle" font-weight="bold" font-size="13" fill="#5b21b6">Public Cloud</text>
          <rect x="642" y="50" width="190" height="32" rx="5" fill="#ffffff" stroke="#7c3aed" stroke-width="1.5"/>
          <text x="737" y="70" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f172a">Mail Service - SaaS (ספק מנהל OS)</text>
          <rect x="642" y="96" width="190" height="32" rx="5" fill="#ffffff" stroke="#7c3aed" stroke-width="1.5"/>
          <text x="737" y="116" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f172a">Virtual Machine - IaaS (לקוח מנהל OS)</text>
          <line x1="555" y1="70" x2="615" y2="85" stroke="#64748b" stroke-width="2" stroke-dasharray="3,4"/>

          <rect x="615" y="182" width="245" height="115" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>
          <text x="737" y="206" text-anchor="middle" font-weight="bold" font-size="13" fill="#065f46">Extranet Portal</text>
          <rect x="652" y="226" width="170" height="34" rx="5" fill="#ffffff" stroke="#059669" stroke-width="1.5"/>
          <text x="737" y="247" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f172a">Authorized Supplier (ספק מורשה)</text>
          <line x1="555" y1="235" x2="615" y2="235" stroke="#64748b" stroke-width="2" stroke-dasharray="3,4"/>

          <rect x="16" y="328" width="215" height="44" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
          <text x="123" y="354" text-anchor="middle" font-size="11" font-weight="bold" fill="#92400e">Phone + Bluetooth Headset (PAN)</text>

          <text x="560" y="355" text-anchor="middle" font-size="11" fill="#475569">Solid: LAN (Star)  |  Dashed Red: WAN (Mesh)  |  Dotted: Logical / Service Link</text>
        </svg>
      </div>

      <div style="margin-top:10px; padding:10px 14px; border-radius:6px; background:var(--card); border:1px solid var(--border); font-size:0.88rem;">
        ${statusBanner}
      </div>
    </div>
  `;
};

// ============================================================================
// 4. INTERACTIVE WORKSHEET — CHAPTER 8 (ציוד תקשורת • 28 שאלות רמת קושי גבוהה)
// ============================================================================
window.pickHw8Q = function (qNum, optIdx) {
  NETWORKS_STATE.hw8Picks = NETWORKS_STATE.hw8Picks || {};
  NETWORKS_STATE.hw8Picks[qNum] = optIdx;
  localStorage.setItem("net_hw8_picks", JSON.stringify(NETWORKS_STATE.hw8Picks));
  const qObj = NETWORKS_DATA.worksheetCh8.questions.find(x => x.num === qNum);
  if (qObj && optIdx === qObj.correct && window.VISUAL_LABS) {
    VISUAL_LABS.awardLab("net_hw8_q_" + qNum, 15);
  }
  renderMain();
};

window.resetHw8Picks = function () {
  NETWORKS_STATE.hw8Picks = {};
  localStorage.setItem("net_hw8_picks", "{}");
  renderMain();
};

window.copyAllHw8Text = function () {
  const ws = window.NETWORKS_DATA.worksheetCh8;
  const st = window.NETWORKS_STATE;
  const lines = [
    ws.title,
    `שם הסטודנט: ${st.studentName} | כיתה: ${st.studentClass} | תאריך: ${st.studentDate}`,
    "================================================================"
  ];
  ws.questions.forEach(q => {
    lines.push(`שאלה ${q.num}: תשובה ${q.letter} — ${q.options[q.correct]}`);
    lines.push(`   נימוק (${q.slide}): ${q.explain}`);
  });
  const text = lines.join("\n");
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      const msg = document.getElementById("hw8CopyFeedback");
      if (msg) {
        msg.textContent = "✓ כל 28 התשובות והנימוקים הועתקו ללוח!";
        setTimeout(() => { msg.textContent = ""; }, 4000);
      }
    }).catch(() => {});
  }
};

window.renderNetworksHomeworkCh8 = function (root) {
  const ws = window.NETWORKS_DATA.worksheetCh8;
  const st = window.NETWORKS_STATE;
  const isSol = st.hw8Mode === "solution";
  const secFilter = st.hw8SectionTab || "all";
  const picks = st.hw8Picks || {};

  let correctCount = 0;
  let answeredCount = 0;
  ws.questions.forEach(q => {
    const p = isSol ? q.correct : picks[q.num];
    if (p !== undefined && p !== null) {
      answeredCount++;
      if (p === q.correct) correctCount++;
    }
  });

  const filteredSections = secFilter === "all"
    ? ws.sections
    : ws.sections.filter(s => s.id === secFilter);

  root.innerHTML = `
    <div class="deck-stage-block">
      <div class="stage-hero-banner">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px;">
          <div>
            <span class="stage-kicker">שאלון מה״ט 714913 • דף עבודה חדש מהמרצה • 28 שאלות רמת קושי גבוהה</span>
            <h1 class="stage-main-title">📝 ${ws.title}</h1>
            <p class="stage-main-lead">${ws.subtitle}</p>
          </div>
          <div class="no-print" style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="hdr-btn" style="background:${isSol ? '#0d9488' : '#0284c7'}; border-color:#38bdf8;" onclick="NETWORKS_STATE.hw8Mode='${isSol ? 'practice' : 'solution'}'; renderMain();">
              ${isSol ? "✏️ עבור למצב תרגול עצמי" : "✅ הצג את כל 28 הפתרונות והנימוקים"}
            </button>
            <button type="button" class="hdr-btn" onclick="copyAllHw8Text()">📋 העתק את כל התשובות</button>
            <button type="button" class="hdr-btn" onclick="window.print()">🖨️ הדפס דף עבודה</button>
            <a class="hdr-btn" href="${ws.pdfPath}" target="_blank" rel="noopener noreferrer">📄 PDF מקורי ↗</a>
          </div>
        </div>

        <div class="hero-metrics-grid">
          <div>
            <div style="font-size:1.35rem; font-weight:800; color:#38bdf8;">${correctCount} / ${ws.questions.length}</div>
            <div style="font-size:0.8rem; color:#cbd5e1;">תשובות נכונות (${isSol ? "מצב פתרון מלא" : `${answeredCount} נענו`})</div>
          </div>
          <div>
            <div style="font-size:1.35rem; font-weight:800; color:#2dd4bf;">4 חלקים (א׳–ד׳)</div>
            <div style="font-size:0.8rem; color:#cbd5e1;">NIC/Switch • VLAN/Trunk/DTP • ניתוב • ACL</div>
          </div>
          <div>
            <div style="font-size:1.35rem; font-weight:800; color:#fbbf24;">הערת המרצה לשאלה 1</div>
            <div style="font-size:0.8rem; color:#cbd5e1;">תשובה 1 אינה ג — היא ב (השלכת מסגרת פגומה ב־FCS)</div>
          </div>
          <div>
            <div style="font-size:1.35rem; font-weight:800; color:#f472b6;">מבוסס מצגת 8 (71 שק׳)</div>
            <div style="font-size:0.8rem; color:#cbd5e1;">כל שאלה כוללת מראה־מקום ונימוק מלא</div>
          </div>
        </div>

        <div class="hero-tabs-bar no-print" role="tablist">
          <button type="button" class="hero-tab-btn ${secFilter === 'all' ? 'active' : ''}" onclick="NETWORKS_STATE.hw8SectionTab='all'; renderMain();">
            הצג הכל (28 שאלות)
          </button>
          ${ws.sections.map(s => `
            <button type="button" class="hero-tab-btn ${secFilter === s.id ? 'active' : ''}" onclick="NETWORKS_STATE.hw8SectionTab='${s.id}'; renderMain();">
              ${s.title} (${s.range})
            </button>
          `).join("")}
        </div>
      </div>

      <div id="hw8CopyFeedback" style="color:var(--green); font-weight:800; font-size:0.9rem; margin-bottom:10px;"></div>

      <div class="lesson-callout" style="margin-bottom:18px; border-right:4px solid #d97706;">
        <div class="lesson-callout-title">💬 הערת המרצה דורון מקבוצת הוואטסאפ:</div>
        <div>"רק שימו לב שתשובה לשאלה 1 זה לא ג 🙂" — אכן, בשאלה 1 כאשר בדיקת התקינות (<code>FCS</code>) נכשלת, כרטיס הרשת <strong>משליך את המסגרת (תשובה ב)</strong> ואינו שולח בקשת <code>ARP</code>!</div>
      </div>

      ${isSol ? `
        <div class="info-card" style="margin-bottom:20px;">
          <div class="info-card-head">
            <h3 style="font-size:1.05rem; color:var(--navy-900);">⚡ מפתח תשובות מהיר — כל 28 השאלות (דף עבודה פרק 8)</h3>
            <span class="auth-badge" style="margin:0;">לבדיקה עצמית זריזה</span>
          </div>
          <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(92px, 1fr)); gap:8px;">
            ${ws.questions.map(q => `
              <div style="padding:7px 8px; border-radius:6px; background:var(--subtle); border:1px solid var(--border); text-align:center; font-size:0.86rem; font-weight:800;">
                <span style="color:var(--muted);">${q.num}:</span> <span style="color:var(--primary);">${q.letter}</span>
              </div>
            `).join("")}
          </div>
        </div>
      ` : `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:14px;" class="no-print">
          <div style="font-size:0.9rem; font-weight:700; color:var(--text-secondary);">במצב תרגול עצמי: לחץ על תשובה בכל שאלה כדי לקבל משוב מיידי והסבר מלא מתוך המצגת.</div>
          <button type="button" class="v-btn" onclick="resetHw8Picks()">🔄 איפוס כל התשובות שלי</button>
        </div>
      `}

      ${filteredSections.map(sec => {
        const secQs = ws.questions.filter(q => q.sec === sec.id);
        return `
          <div class="info-card" style="margin-bottom:20px;">
            <div class="info-card-head">
              <div>
                <h3 style="font-size:1.1rem; color:var(--navy-900);">${sec.title}</h3>
                <p style="margin:2px 0 0; font-size:0.84rem; color:var(--muted);">${sec.range} • ${secQs.length} שאלות</p>
              </div>
              <span class="auth-badge" style="margin:0;">חלק ${sec.id === 'a' ? 'א׳' : sec.id === 'b' ? 'ב׳' : sec.id === 'c' ? 'ג׳' : 'ד׳'}</span>
            </div>

            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(430px, 1fr)); gap:14px;">
              ${secQs.map(item => {
                const picked = isSol ? item.correct : picks[item.num];
                const hasPicked = picked !== undefined && picked !== null;
                return `
                  <div class="tk-card" style="background:var(--card); border:1px solid var(--border);">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap; margin-bottom:8px;">
                      <span class="lesson-step-badge">שאלה ${item.num} מתוך 28</span>
                      <span style="font-size:0.76rem; color:var(--muted); font-weight:700;">${escapeHtml(item.slide)}</span>
                    </div>
                    <div style="font-weight:700; font-size:0.96rem; line-height:1.55; margin-bottom:10px; color:var(--text);">${escapeHtml(item.q)}</div>
                    <div>
                      ${item.options.map((opt, idx) => {
                        let cls = "q-opt";
                        if (hasPicked) {
                          if (idx === item.correct) cls += " correct";
                          else if (idx === picked) cls += " wrong";
                        }
                        return `<button type="button" class="${cls}" style="padding:9px 12px; margin-bottom:6px; font-size:0.88rem;" onclick="pickHw8Q(${item.num}, ${idx})">${escapeHtml(opt)}</button>`;
                      }).join("")}
                    </div>
                    ${hasPicked ? `
                      <div class="quiz-explain-box">
                        <strong>תשובה נכונה (${item.letter}) — נימוק:</strong> ${escapeHtml(item.explain)}
                      </div>
                    ` : ""}
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        `;
      }).join("")}

      <div class="stage-footer-nav no-print">
        <button type="button" class="stage-step-btn" onclick="NETWORKS_STATE.lessonTab='learn'; go('net-ch-8')">
          ➡ חזרה למערך השיעור של פרק 8 (71 שקופיות)
        </button>
        <div style="font-size:0.84rem; font-weight:700; color:var(--muted);">דף עבודה פרק 8 • ציוד תקשורת</div>
        <button type="button" class="stage-step-btn primary" onclick="NETWORKS_STATE.examPrepChapter='8'; go('net-osi-exam')">
          ⚡ לשליף ההכנה המהירה לבחינה (פרק 8) ⬅
        </button>
      </div>
    </div>
  `;
};
