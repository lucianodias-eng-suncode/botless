"""Mobile check: Android (Chromium engine) and iPhone (WebKit engine), portrait and landscape.

Expects the site to be served on 127.0.0.1:8080.
"""
import subprocess
import sys
import time

from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:8080/"
TARGETS = (("chromium", "Pixel 7"), ("chromium", "Galaxy S9+"), ("webkit", "iPhone 13"), ("webkit", "iPhone SE"))


def check(page, offline_capable):
    assert page.url.startswith(BASE), "the guard redirected a local preview"
    assert page.locator("h1").is_visible()


def main(engines):
    server = subprocess.Popen(["node", "serve.mjs"])
    failures = []
    try:
        time.sleep(1.5)
        with sync_playwright() as pw:
            for engine, device in TARGETS:
                if engine not in engines:
                    continue
                browser = getattr(pw, engine).launch()
                for suffix in ("", " landscape"):
                    for locale in ("en-US", "fr-FR"):
                        name = f"{engine} {device}{suffix} {locale}"
                        for attempt in (1, 2):
                            context = browser.new_context(**pw.devices[device + suffix], locale=locale)
                            page = context.new_page()
                            errors = []
                            page.on("pageerror", lambda e, errors=errors: errors.append(str(e)))
                            page.on("console", lambda m, errors=errors: m.type == "error" and errors.append(m.text))
                            try:
                                page.goto(BASE)
                                page.wait_for_load_state("networkidle")
                                assert page.evaluate("document.documentElement.lang") == locale[:2], "wrong language"
                                wide = page.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
                                assert wide <= 0, f"horizontal scroll of {wide}px"
                                assert not errors, f"page errors: {errors}"
                                check(page, engine == "chromium")
                                print("ok  ", name)
                                break
                            except Exception as error:  # one retry for runner hiccups; a real bug fails twice
                                if attempt == 2:
                                    failures.append(name)
                                print("FAIL" if attempt == 2 else "retry", name, error)
                            finally:
                                context.close()
                browser.close()
    finally:
        server.terminate()
    print(f"failures: {len(failures)}")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:] or ["chromium", "webkit"]))
