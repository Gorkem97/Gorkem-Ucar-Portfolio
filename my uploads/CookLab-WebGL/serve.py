import http.server, socketserver, webbrowser, os, sys
os.chdir(os.path.dirname(os.path.abspath(sys.argv[1])))
class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args): pass
with socketserver.TCPServer(('127.0.0.1', 0), Handler) as httpd:
    url = 'http://127.0.0.1:%d/' % httpd.server_address[1]
    print('CookLab is running at ' + url + '  (close this window to stop)', flush=True)
    webbrowser.open(url)
    httpd.serve_forever()
