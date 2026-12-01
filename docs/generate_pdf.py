"""
AgriPulse AI - PDF Documentation Generator
Renders publication-grade technical report using Chrome/Edge headless vector printing.
"""

import os
import subprocess
import sys

DOCS_DIR = os.path.dirname(os.path.abspath(__file__))
HTML_PATH = os.path.join(DOCS_DIR, 'AgriPulse_AI_Technical_Report.html')
PDF_PATH = os.path.join(DOCS_DIR, 'AgriPulse_AI_Technical_Report.pdf')

def generate_pdf():
    chrome_path = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
    edge_path = r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'

    browser_bin = chrome_path if os.path.exists(chrome_path) else edge_path

    if not os.path.exists(browser_bin):
        print(f"Error: Neither Chrome nor Edge executable was found.")
        return False

    print(f"Rendering PDF with: {browser_bin}")
    cmd = [
        browser_bin,
        '--headless',
        '--disable-gpu',
        '--no-sandbox',
        f'--print-to-pdf={PDF_PATH}',
        f'file:///{HTML_PATH.replace(os.sep, "/")}'
    ]

    res = subprocess.run(cmd, capture_output=True, text=True)
    if os.path.exists(PDF_PATH):
        print(f"PDF successfully generated: {PDF_PATH} ({os.path.getsize(PDF_PATH)} bytes)")
        return True
    else:
        print(f"Failed to generate PDF. Exit code: {res.returncode}")
        return False

if __name__ == '__main__':
    generate_pdf()

