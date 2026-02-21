#!/usr/bin/env python3
"""HTTP server with no-cache headers for local development."""
import http.server
import socketserver

PORT = 3001

class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

    def log_message(self, format, *args):
        pass  # suppress logs

with socketserver.TCPServer(('', PORT), NoCacheHandler) as httpd:
    print(f'Serving at http://localhost:{PORT}')
    httpd.serve_forever()
