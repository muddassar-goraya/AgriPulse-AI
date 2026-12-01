"""
AgriPulse AI - Desktop & Local Server Runner
Starts the local server, waits until HTTP health check responds, and opens the browser.
"""

import os
import sys
import webbrowser
import threading
import time
import urllib.request

ROOT_DIR = os.path.dirname(os.path.abspath(__file__))


def load_env_file():
    """Load key=value pairs from .env at project root into os.environ."""
    env_path = os.path.join(ROOT_DIR, '.env')
    if not os.path.exists(env_path):
        return
    try:
        with open(env_path, 'r', encoding='utf-8') as f:
            for line in f:
                line = line.strip()
                if not line or line.startswith('#') or '=' not in line:
                    continue
                key, val = line.split('=', 1)
                key = key.strip()
                val = val.strip().strip('"').strip("'")
                if key and key not in os.environ:
                    os.environ[key] = val
    except Exception as e:
        print(f"[Env] Could not parse .env: {e}")


def open_browser(port):
    """Wait until server /api/health returns 200 OK before opening the browser."""
    url = f"http://localhost:{port}"
    health_url = f"http://127.0.0.1:{port}/api/health"
    deadline = time.time() + 60.0
    while time.time() < deadline:
        try:
            with urllib.request.urlopen(health_url, timeout=1.5) as resp:
                if resp.status == 200:
                    break
        except Exception:
            time.sleep(0.35)

    print(f"Opening AgriPulse AI portal in default browser: {url}")
    try:
        webbrowser.open(url)
    except Exception as e:
        print(f"Could not open browser automatically: {e}")


if __name__ == '__main__':
    load_env_file()

    port = int(os.environ.get('AGRIPULSE_PORT', '8080'))
    if len(sys.argv) > 1:
        try:
            port = int(sys.argv[1])
        except ValueError:
            pass

    print("==========================================================================")
    print("      AgriPulse AI: National Smart Agriculture & Subsidy Ecosystem        ")
    print("      Loading Edge AI Models & Google Gemini Vision Verifier...           ")
    print("==========================================================================")

    app_dir = os.path.join(ROOT_DIR, 'app')
    if app_dir not in sys.path:
        sys.path.insert(0, app_dir)

    from server import run_server

    no_browser = os.environ.get('AGRIPULSE_NO_BROWSER', '').lower() in ('1', 'true', 'yes')
    if not no_browser:
        threading.Thread(target=open_browser, args=(port,), daemon=True).start()

    print(f"      Running locally on: http://localhost:{port}")
    print("      Google Gemini Vision + Edge AI • OpenStreetMap GIS • Urdu Voice UI")
    print("==========================================================================")
    print("Press Ctrl+C to terminate the server.\n")

    run_server(port)
