# 📚 Limudim — לימודים ושיעורי בית

תיקייה זו היא סביבת הלימודים האישית להכנת שיעורי בית, תרגילי מעבדה וסיכומי קורסים ביחד עם Antigravity.

## מה קיים בפרויקט?
- **[`AGENTS.md`](./AGENTS.md)** — קובץ הזיכרון האוטומטי של Antigravity בתיקייה זו (נטען אוטומטית בכל שיחה חדשה שתפתח בתוך `Limudim` ומכיל את כל ההקשר מהשיחה הראשונה שלנו, הגדרות המכונה הווירטואלית `PizzaLuigi`, והכלים `Fiddler` ו־`Chrome DevTools`).
- **[`courses/websec-campus-il/session-01-setup-and-chapter-2.3.md`](./courses/websec-campus-il/session-01-setup-and-chapter-2.3.md)** — תיעוד מלא וברור בעברית של השיחה מתאריך `01/11/2026`:
  1. חיבור ותיקון אתר התרגול **Pizza Luigi** (`http://localhost:8888`) להפעלה וכיבוי בלחיצה אחת מהווידג'ט.
  2. הסבר פשוט צעד־אחר־צעד לפתרון **פרק 2.3 — תרגיל: רק מובייל (`GetPizza`)** באמצעות **Chrome DevTools** ובאמצעות **Fiddler**.
- **[`index.html`](./index.html) + [`server.py`](./server.py)** — לוח בקרה מקומי בעברית (`http://localhost:8096`) המחובר לווידג'ט **Capacitor Manager**, מציג בזמן אמת אם שרת **Pizza Luigi** באוויר, ומרכז את הסיכומים ושיעורי הבית.

## הפעלה מהווידג'ט (Capacitor Manager)
1. **לוח הלימודים (`Limudim`)**: לחץ על `💻 Dev` בשורת **Limudim** ואז על `▶` (נפתח בכתובת `http://localhost:8096`).
2. **אתר התרגול (`PizzaLuigi`)**: כשפותרים תרגילים בקורס **WebSec**, לחץ על `💻 Dev` בשורת **PizzaLuigi** (`http://localhost:8888`), ובסיום הלימודים לחץ על `🛑 Stop` כדי לכבות גם את האתר וגם את Oracle VirtualBox ברקע.
