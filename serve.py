# Serve the course locally: python3 serve.py  → http://localhost:8777
# It tells the browser not to cache files, so your edits always show.
import http.server, socketserver, sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8777

class NoCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        if not self.path.startswith("/vendor/"):
            self.send_header("Cache-Control", "no-store")
        super().end_headers()
    def log_message(self, *a):
        pass

socketserver.ThreadingTCPServer.allow_reuse_address = True
socketserver.ThreadingTCPServer.daemon_threads = True
with socketserver.ThreadingTCPServer(("", PORT), NoCache) as httpd:
    print(f"Course running at http://localhost:{PORT}")
    httpd.serve_forever()
