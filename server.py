import os
import sys
import json
import time
import base64
import subprocess
import urllib.request
import urllib.error
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from urllib.parse import urlparse, parse_qs, quote

try:
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")
except Exception:
    pass

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
HOMEWORK_PATH = os.path.join(BASE_DIR, "homework.json")
COURSES_DIR = os.path.join(BASE_DIR, "courses")
os.makedirs(COURSES_DIR, exist_ok=True)

DEFAULT_LABEL_MAP = {
    "chapter-3.1.pdf": "פרק 3.1 — היכרות עם מתקפת XSS (PDF)",
    "chapter-3.2.1.pdf": "פרק 3.2.1 — מתקפת XSS קבועה / Stored XSS (PDF)",
    "chapter-3.2.2.pdf": "פרק 3.2.2 — מתקפת XSS משתקפת / Reflected XSS ו־DOM XSS (PDF)",
    "chapter-3.4-xss-recommendations-v1.71.pdf": "פרק 3.4 — מסמך מערך הסייבר הלאומי: המלצות ליישום נגד תקיפות XSS v1.71 (PDF)",
    "chapter-4.1.pdf": "פרק 4.1 — היכרות עם מתקפת CSRF ו־3 התנאים למתקפה (PDF)",
    "chapter-4.2.1.pdf": "פרק 4.2.1 — פירוט על מתקפת CSRF חלק א׳: בקשת GET ונטפליקס (PDF)",
    "chapter-4.2.2.pdf": "פרק 4.2.2 — פירוט על מתקפת CSRF חלק ב׳: בקשת POST ומנגנון SOP (PDF)",
    "chapter-5.1.pdf": "פרק 5.1 — היכרות עם מתקפת Session Hijacking (גניבת סשן) (PDF)",
    "chapter-5.2.1.pdf": "פרק 5.2.1 — פירוט על המתקפה חלק א׳: ניחוש מזהה סשן (Brute Force וניחוש מושכל) (PDF)",
    "chapter-5.2.2.pdf": "פרק 5.2.2 — פירוט על המתקפה חלק ב׳: גניבת מזהה סשן (XSS, Session Sniffing ו־Session Fixation) (PDF)",
    "תעודת-סיום-אילן-בן-סהל-WebSec.jpg": "🏆 תעודת סיום רשמית (תמונה) — אילן בן סהל • WebSec קמפוס IL (24 שעות לימוד • 22/11/2026)",
    "CS GOV_CS_WebSec תעודה Campus IL - אילן בן סהל - תעודה - המרכז לחינוך סייבר - קמפוס IL.pdf": "🏆 תעודת סיום רשמית (PDF) — אילן בן סהל • WebSec: לזהות חולשות. לבנות הגנות. (24 שעות לימוד • קמפוס IL ומערך הסייבר הלאומי)",
    "CS GOV_CS_WebSec תעודה Campus IL.pdf": "🏆 תעודת סיום רשמית (PDF מקור) — WebSec קמפוס IL • אילן בן סהל",
    "דף_עבודה_מסכם_פרקים_2-4.pdf": "רשתות תקשורת — דף עבודה מסכם פרקים 2–4 (שאלון 714913)",
    "פרק מספר 2 - רשתות תקשורת .pdf": "רשתות תקשורת — מצגת פרק 2: גדלים, סוגים ומחשוב ענן (86 שקופיות)",
    "פרק מספר 3 - רשתות תקשורת .pdf": "רשתות תקשורת — מצגת פרק 3: טופולוגיות רשת (Bus, Star, Ring, Mesh)",
    "פרק מספר 4 - רשתות תקשורת .pdf": "רשתות תקשורת — מצגת פרק 4: היררכיה (P2P מול Client/Server)",
    "שיעור מספר 5 - רשתות תקשורת .pdf": "רשתות תקשורת — מצגת פרק 5: מודל OSI ומודל השכבות (53 שקופיות)",
    "שיעור מספר 6 - רשתות תקשורת .pdf": "רשתות תקשורת — מצגת פרק 6: סוגי תווך ותקשורת פיזית (נחושת, סיב אופטי ואלחוט • 57 שקופיות)",
    "שיעור מספר 7 - רשתות תקשורת .pdf": "רשתות תקשורת — מצגת פרק 7: שיטות גישה לתווך (Ethernet · CSMA/CD · Token Ring • 41 שקופיות)",
    "שיעור מספר 8 - ציוד תקשורת.pdf": "רשתות תקשורת — מצגת פרק 8: ציוד תקשורת (NIC, Hub, Switch, VLAN/Trunk/DTP, Router ו־ACL • 71 שקופיות)",
    "דף_עבודה_פרק_8_ציוד_תקשורת.pdf": "רשתות תקשורת — דף עבודה פרק 8: ציוד תקשורת (28 שאלות רב־ברירה ברמת קושי גבוהה)",
    "סיכום-שיעור-5-מודל-OSI.md": "סיכום מלא ושליף למבחן — שיעור 5: מודל OSI ומודל השכבות",
    "סיכום-שיעור-6-סוגי-תווך-ותקשורת-פיזית.md": "סיכום מלא ושליף למבחן — שיעור 6: סוגי תווך ותקשורת פיזית (Transmission Media)",
    "סיכום-שיעור-7-שיטות-גישה-לתווך.md": "סיכום מלא ושליף למבחן — שיעור 7: שיטות גישה לתווך (Ethernet · CSMA/CD · Token Ring)",
    "סיכום-שיעור-8-ציוד-תקשורת.md": "סיכום מלא ושליף למבחן — שיעור 8: ציוד תקשורת (NIC, Switch/VLAN/Trunk/DTP, Router ו־ACL)",
    "פתרון-דף-עבודה-פרק-8-ציוד-תקשורת.md": "פתרון מופת מנומק — דף עבודה פרק 8: ציוד תקשורת (28 שאלות)",
    "פתרון-דף-עבודה-מסכם-פרקים-2-4.md": "פתרון מופת מלא — דף עבודה מסכם פרקים 2–4 (100 נקודות)",
    "session-01-setup-and-chapter-2.3.md": "תיעוד מפגש 1 — הקמת מעבדת Pizza Luigi ופתרון פרק 2.3 (GetPizza)",
    "session-02-parameter-tampering-and-chapter-3.1.md": "תיעוד מפגש 2 — זיוף פרמטרים (VIP, הנחה נסתרת, IDOR) ומבוא ל־XSS",
    "session-03-xss-defense-and-csrf-chapter-4.md": "תיעוד מפגש 3 — תרגיל אנדריאה (XSS), הגנות Escaping ומתקפת CSRF (פרק 4)",
    "המלצות ליישום בעת התמודדות כנגד תקיפת XSS v1.71.pdf": "מערך הסייבר הלאומי — המלצות ליישום נגד תקיפת XSS v1.71 (עותק שורש)",
    "התקדמות _ WebSec – לזהות חולשות, לבנות הגנות _ Campus IL.pdf": "קמפוס IL — דוח התקדמות בקורס WebSec",
}

ALLOWED_FILE_EXTS = {
    ".pdf", ".pptx", ".ppt", ".docx", ".doc", ".xlsx", ".xls",
    ".md", ".txt", ".png", ".jpg", ".jpeg", ".webp", ".zip"
}


def load_homework():
    if os.path.exists(HOMEWORK_PATH):
        try:
            with open(HOMEWORK_PATH, "r", encoding="utf-8") as f:
                data = json.load(f)
                data.setdefault("courses", [])
                data.setdefault("tasks", [])
                data.setdefault("personal_notes", "")
                data.setdefault("file_labels", {})
                data.setdefault("custom_subjects", [])
                return data
        except Exception:
            pass
    return {"courses": [], "tasks": [], "personal_notes": "", "file_labels": {}, "custom_subjects": []}


def save_homework(data):
    with open(HOMEWORK_PATH, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)


def check_pizza_luigi():
    url = "http://127.0.0.1:8888/"
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "LimudimDashboard/2.0"})
        with urllib.request.urlopen(req, timeout=1.5) as resp:
            body = resp.read(2048).decode("utf-8", errors="ignore")
            is_ready = resp.status == 200 and ("pizzaSite" in body or "Pizza" in body)
            return {
                "online": True,
                "ready": is_ready,
                "status_code": resp.status,
                "url": "http://pizzaluigi/",
            }
    except Exception:
        return {
            "online": False,
            "ready": False,
            "status_code": 0,
            "url": "http://pizzaluigi/",
        }


def infer_course_key(rel_path: str, fname: str, folder_name: str) -> str:
    if folder_name == "תעודות והסמכות" or "תעודה" in fname or "תעודת-סיום" in fname:
        return "certificates"
    if folder_name == "רשתות תקשורת" or "רשתות" in rel_path or "פרק מספר" in fname or "שיעור מספר" in fname or "דף_עבודה" in fname:
        return "networks"
    if folder_name == "websec-campus-il" or "websec" in rel_path.lower() or "xss" in fname.lower() or "chapter-" in fname.lower():
        return "websec"
    return folder_name or "general"


def classify_file_kind(fname: str) -> str:
    low = fname.lower()
    ext = os.path.splitext(low)[1]
    if "תעודה" in fname or "תעודת-סיום" in fname or "certificate" in low:
        return "certificate"
    if ext in (".pptx", ".ppt") or "מצגת" in fname or "פרק מספר" in fname or "שיעור מספר" in fname or "chapter-" in low:
        return "presentation"
    if "דף_עבודה" in fname or "מטלה" in fname or "פתרון" in fname:
        return "worksheet"
    if ext == ".md":
        return "summary"
    if ext == ".pdf":
        return "pdf"
    return "document"


def list_markdown_notes():
    notes = []
    if not os.path.isdir(COURSES_DIR):
        return notes
    for root, _, files in os.walk(COURSES_DIR):
        for fname in sorted(files):
            if fname.lower().endswith(".md"):
                full_path = os.path.join(root, fname)
                rel_path = os.path.relpath(full_path, BASE_DIR).replace("\\", "/")
                folder_rel = os.path.relpath(root, COURSES_DIR).replace("\\", "/")
                folder_name = "" if folder_rel == "." else folder_rel.split("/")[0]
                try:
                    with open(full_path, "r", encoding="utf-8") as f:
                        content = f.read()
                except Exception:
                    content = ""
                title = DEFAULT_LABEL_MAP.get(fname, fname)
                for line in content.splitlines():
                    if line.startswith("# "):
                        title = line[2:].strip()
                        break
                notes.append({
                    "name": fname,
                    "path": rel_path,
                    "folder": folder_name,
                    "course": infer_course_key(rel_path, fname, folder_name),
                    "title": title,
                    "content": content,
                })
    return notes


def list_course_folders_and_files():
    hw = load_homework()
    custom_labels = hw.get("file_labels") or {}
    folders_map = {}

    # Always ensure built-in folders exist
    builtin_folders = [
        {
            "folder": "רשתות תקשורת",
            "course": "networks",
            "title": "רשתות תקשורת (שאלון 714913)",
            "subtitle": "מצגות דורון קימיה (פרקים 2–8), דפי עבודה וסיכומי OSI, תווך פיזי, גישה לתווך וציוד תקשורת (VLAN/ACL)",
        },
        {
            "folder": "websec-campus-il",
            "course": "websec",
            "title": "אבטחת מידע — WebSec (קמפוס IL)",
            "subtitle": "דפי פרקים 1–6, מסמך מערך הסייבר XSS ותיעוד מעבדות Pizza Luigi",
        },
        {
            "folder": "תעודות והסמכות",
            "course": "certificates",
            "title": "🏅 תעודות והסמכות — אילן בן סהל",
            "subtitle": "תעודות סיום רשמיות, הסמכות מקצועיות ומסמכי קמפוס IL / מערך הסייבר הלאומי",
        },
    ]

    # Auto-sync any certificate PDFs placed in the legacy BENSAHAL\Limudim folder
    legacy_dir = r"C:\Users\bensa\Documents\Antigravity\BENSAHAL\Limudim"
    cert_target_dir = os.path.join(COURSES_DIR, "תעודות והסמכות")
    os.makedirs(cert_target_dir, exist_ok=True)
    if os.path.isdir(legacy_dir):
        try:
            import shutil
            for lf in os.listdir(legacy_dir):
                low_lf = lf.lower()
                if os.path.splitext(low_lf)[1] in ALLOWED_FILE_EXTS and not lf.startswith("."):
                    src_f = os.path.join(legacy_dir, lf)
                    dst_f = os.path.join(cert_target_dir, lf)
                    if os.path.isfile(src_f) and not os.path.exists(dst_f):
                        shutil.copy2(src_f, dst_f)
        except Exception:
            pass
    for bf in builtin_folders:
        f_full = os.path.join(COURSES_DIR, bf["folder"])
        os.makedirs(f_full, exist_ok=True)
        folders_map[bf["folder"]] = {
            "folder": bf["folder"],
            "course": bf["course"],
            "title": bf["title"],
            "subtitle": bf["subtitle"],
            "rel_path": f"courses/{bf['folder']}",
            "abs_path": f_full,
            "files_count": 0,
        }

    # Include any custom subjects from homework.json or disk subdirectories in courses/
    for subj in hw.get("custom_subjects") or []:
        f_name = subj.get("folder") or subj.get("id")
        if f_name and f_name not in folders_map:
            f_full = os.path.join(COURSES_DIR, f_name)
            os.makedirs(f_full, exist_ok=True)
            folders_map[f_name] = {
                "folder": f_name,
                "course": subj.get("id") or f_name,
                "title": subj.get("title") or f_name,
                "subtitle": subj.get("platform") or "תיקיית קורס ומצגות",
                "rel_path": f"courses/{f_name}",
                "abs_path": f_full,
                "files_count": 0,
            }

    if os.path.isdir(COURSES_DIR):
        for entry in sorted(os.listdir(COURSES_DIR)):
            full_e = os.path.join(COURSES_DIR, entry)
            if os.path.isdir(full_e) and not entry.startswith(".") and entry not in folders_map:
                folders_map[entry] = {
                    "folder": entry,
                    "course": entry,
                    "title": entry,
                    "subtitle": "תיקיית קורס ומצגות במחשב",
                    "rel_path": f"courses/{entry}",
                    "abs_path": full_e,
                    "files_count": 0,
                }

    all_files = []

    # 1. Scan all files inside courses/
    if os.path.isdir(COURSES_DIR):
        for root, _, files in os.walk(COURSES_DIR):
            for fname in sorted(files):
                ext = os.path.splitext(fname)[1].lower()
                if ext not in ALLOWED_FILE_EXTS:
                    continue
                full_path = os.path.join(root, fname)
                rel_path = os.path.relpath(full_path, BASE_DIR).replace("\\", "/")
                folder_rel = os.path.relpath(root, COURSES_DIR).replace("\\", "/")
                folder_name = "" if folder_rel == "." else folder_rel.split("/")[0]
                encoded_path = "/" + "/".join(quote(seg) for seg in rel_path.split("/"))
                size_kb = max(1, round(os.path.getsize(full_path) / 1024))
                mtime_str = time.strftime("%d/%m/%Y", time.localtime(os.path.getmtime(full_path)))
                course_tag = infer_course_key(rel_path, fname, folder_name)
                title = custom_labels.get(rel_path) or custom_labels.get(fname) or DEFAULT_LABEL_MAP.get(fname, fname)
                kind = classify_file_kind(fname)

                if folder_name in folders_map:
                    folders_map[folder_name]["files_count"] += 1

                all_files.append({
                    "name": fname,
                    "title": title,
                    "path": encoded_path,
                    "raw_path": "/" + rel_path,
                    "rel_path": rel_path,
                    "folder": folder_name or "כללי",
                    "course": course_tag,
                    "ext": ext.lstrip(".").upper(),
                    "kind": kind,
                    "size_kb": size_kb,
                    "modified": mtime_str,
                })

    # 2. Also include PDFs sitting in BASE_DIR root
    for fname in sorted(os.listdir(BASE_DIR)):
        full_path = os.path.join(BASE_DIR, fname)
        if not os.path.isfile(full_path):
            continue
        ext = os.path.splitext(fname)[1].lower()
        if ext in (".pdf", ".pptx", ".ppt", ".docx"):
            rel_path = fname
            encoded_path = "/" + quote(fname)
            size_kb = max(1, round(os.path.getsize(full_path) / 1024))
            mtime_str = time.strftime("%d/%m/%Y", time.localtime(os.path.getmtime(full_path)))
            course_tag = infer_course_key(rel_path, fname, "")
            title = custom_labels.get(rel_path) or DEFAULT_LABEL_MAP.get(fname, fname)
            all_files.append({
                "name": fname,
                "title": title,
                "path": encoded_path,
                "raw_path": "/" + rel_path,
                "rel_path": rel_path,
                "folder": "תיקיית שורש (Limudim)",
                "course": course_tag,
                "ext": ext.lstrip(".").upper(),
                "kind": classify_file_kind(fname),
                "size_kb": size_kb,
                "modified": mtime_str,
            })

    pdfs_only = [f for f in all_files if f["ext"] == "PDF"]
    return list(folders_map.values()), all_files, pdfs_only


def safe_resolve_local_path(rel_target: str) -> str:
    rel_clean = (rel_target or "").strip().lstrip("/\\")
    if not rel_clean:
        return BASE_DIR
    candidate = os.path.abspath(os.path.join(BASE_DIR, rel_clean))
    if not candidate.lower().startswith(BASE_DIR.lower()):
        return BASE_DIR
    return candidate


class LimudimHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def log_message(self, fmt, *args):
        pass

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache, no-store, must-revalidate")
        super().end_headers()

    def _send_json(self, payload, status=200):
        raw = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def _build_full_data_payload(self):
        folders, all_files, pdfs_only = list_course_folders_and_files()
        payload = {
            "ok": True,
            "base_dir": BASE_DIR,
            "courses_dir": COURSES_DIR,
            "homework": load_homework(),
            "notes": list_markdown_notes(),
            "folders": folders,
            "files": all_files,
            "pdfs": pdfs_only,
            "pizza_luigi": check_pizza_luigi(),
        }
        try:
            with open(os.path.join(BASE_DIR, "api-data.json"), "w", encoding="utf-8") as af:
                json.dump(payload, af, ensure_ascii=False, indent=2)
        except Exception:
            pass
        return payload

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/status":
            self._send_json({
                "ok": True,
                "project": "Limudim",
                "pizza_luigi": check_pizza_luigi(),
                "timestamp": int(time.time()),
            })
            return
        if parsed.path == "/api/data":
            self._send_json(self._build_full_data_payload())
            return
        if parsed.path == "/api/open-folder":
            qs = parse_qs(parsed.query)
            rel_target = (qs.get("path", [""])[0] or "").strip()
            target_abs = safe_resolve_local_path(rel_target)
            if os.path.exists(target_abs):
                try:
                    if os.path.isfile(target_abs):
                        subprocess.Popen(["explorer.exe", f"/select,{os.path.normpath(target_abs)}"])
                    else:
                        subprocess.Popen(["explorer.exe", os.path.normpath(target_abs)])
                    self._send_json({"ok": True, "opened": target_abs})
                    return
                except Exception as e:
                    self._send_json({"ok": False, "error": str(e)}, status=500)
                    return
            self._send_json({"ok": False, "error": "הנתיב לא נמצא במחשב"}, status=404)
            return
        return super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        length = int(self.headers.get("Content-Length", "0") or "0")
        raw_body = self.rfile.read(length) if length > 0 else b"{}"
        try:
            body = json.loads(raw_body.decode("utf-8"))
        except Exception:
            self._send_json({"ok": False, "error": "Invalid JSON"}, status=400)
            return

        if parsed.path == "/api/tasks/toggle":
            task_id = body.get("id")
            data = load_homework()
            for t in data.get("tasks", []):
                if t.get("id") == task_id:
                    t["done"] = not bool(t.get("done"))
                    break
            save_homework(data)
            self._send_json({"ok": True, "homework": data})
            return

        if parsed.path == "/api/tasks/add":
            title = (body.get("title") or "").strip()
            course = (body.get("course") or "רשתות תקשורת — שאלון 714913").strip()
            if not title:
                self._send_json({"ok": False, "error": "Missing title"}, status=400)
                return
            data = load_homework()
            data.setdefault("tasks", []).insert(0, {
                "id": f"t_{int(time.time() * 1000)}",
                "course": course,
                "title": title,
                "done": False,
                "created_at": time.strftime("%Y-%m-%d"),
            })
            save_homework(data)
            self._send_json({"ok": True, "homework": data})
            return

        if parsed.path == "/api/tasks/delete":
            task_id = body.get("id")
            data = load_homework()
            data["tasks"] = [t for t in data.get("tasks", []) if t.get("id") != task_id]
            save_homework(data)
            self._send_json({"ok": True, "homework": data})
            return

        if parsed.path == "/api/chapters/status":
            num = str(body.get("num") or "")
            new_status = str(body.get("status") or "todo")
            if new_status not in ("done", "in_progress", "todo"):
                self._send_json({"ok": False, "error": "Invalid status"}, status=400)
                return
            data = load_homework()
            for course in data.get("courses", []):
                for ch in course.get("chapters", []):
                    if str(ch.get("num")) == num:
                        ch["status"] = new_status
            save_homework(data)
            self._send_json({"ok": True, "homework": data})
            return

        if parsed.path == "/api/notes/personal":
            text = str(body.get("text") or "")
            data = load_homework()
            data["personal_notes"] = text
            save_homework(data)
            self._send_json({"ok": True, "homework": data})
            return

        if parsed.path == "/api/networks/homework":
            hw_state = body.get("networks_hw") or {}
            data = load_homework()
            data["networks_hw"] = hw_state
            save_homework(data)
            self._send_json({"ok": True, "homework": data})
            return

        if parsed.path == "/api/folders/create":
            folder_name = (body.get("folderName") or "").strip()
            course_title = (body.get("courseTitle") or folder_name).strip()
            platform = (body.get("platform") or "הנדסאי תוכנה / מה״ט").strip()
            safe_folder = "".join(c for c in folder_name if c not in '<>:"/\\|?*').strip()
            if not safe_folder:
                self._send_json({"ok": False, "error": "שם תיקייה/מקצוע לא תקין"}, status=400)
                return
            target_dir = os.path.join(COURSES_DIR, safe_folder)
            os.makedirs(target_dir, exist_ok=True)
            data = load_homework()
            custom_list = data.setdefault("custom_subjects", [])
            if not any(s.get("folder") == safe_folder for s in custom_list):
                custom_list.append({
                    "id": safe_folder,
                    "folder": safe_folder,
                    "title": course_title or safe_folder,
                    "platform": platform,
                    "created_at": time.strftime("%Y-%m-%d"),
                })
            save_homework(data)
            self._send_json(self._build_full_data_payload())
            return

        if parsed.path == "/api/files/upload":
            folder = (body.get("folder") or "רשתות תקשורת").strip()
            orig_name = os.path.basename((body.get("filename") or "").strip())
            custom_title = (body.get("title") or "").strip()
            b64 = body.get("contentBase64") or ""
            safe_folder = "".join(c for c in folder if c not in '<>:"/\\|?*').strip() or "רשתות תקשורת"
            safe_name = "".join(c for c in orig_name if c not in '<>:"/\\|?*').strip()
            if not safe_name:
                self._send_json({"ok": False, "error": "שם קובץ חסר"}, status=400)
                return
            target_dir = os.path.join(COURSES_DIR, safe_folder)
            os.makedirs(target_dir, exist_ok=True)
            target_file = os.path.join(target_dir, safe_name)

            if "," in b64:
                b64 = b64.split(",", 1)[1]
            try:
                raw_bytes = base64.b64decode(b64) if b64 else b""
            except Exception:
                self._send_json({"ok": False, "error": "שגיאה בפענוח הקובץ"}, status=400)
                return

            with open(target_file, "wb") as f:
                f.write(raw_bytes)

            rel_path = os.path.relpath(target_file, BASE_DIR).replace("\\", "/")
            if custom_title:
                data = load_homework()
                data.setdefault("file_labels", {})[rel_path] = custom_title
                save_homework(data)

            self._send_json(self._build_full_data_payload())
            return

        if parsed.path == "/api/files/delete":
            rel_path = (body.get("rel_path") or "").strip()
            target_abs = safe_resolve_local_path(rel_path)
            if os.path.isfile(target_abs) and target_abs != HOMEWORK_PATH and not target_abs.endswith((".py", ".js", ".html")):
                try:
                    os.remove(target_abs)
                    data = load_homework()
                    if "file_labels" in data and rel_path in data["file_labels"]:
                        del data["file_labels"][rel_path]
                        save_homework(data)
                    self._send_json(self._build_full_data_payload())
                    return
                except Exception as e:
                    self._send_json({"ok": False, "error": str(e)}, status=500)
                    return
            self._send_json({"ok": False, "error": "לא ניתן למחוק קובץ זה"}, status=400)
            return

        self._send_json({"ok": False, "error": "Not found"}, status=404)


import socket


class ThreadingHTTPServerV6(ThreadingHTTPServer):
    address_family = socket.AF_INET6


def main():
    import threading
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8096
    server_v4 = ThreadingHTTPServer(("0.0.0.0", port), LimudimHandler)
    try:
        server_v6 = ThreadingHTTPServerV6(("::1", port), LimudimHandler)
        threading.Thread(target=server_v6.serve_forever, daemon=True).start()
    except Exception:
        server_v6 = None
    if sys.stdout is not None:
        print(f"[Limudim] Study & Homework dashboard running at http://localhost:{port}", flush=True)
    try:
        server_v4.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server_v4.server_close()
        if server_v6:
            server_v6.server_close()


if __name__ == "__main__":
    main()
