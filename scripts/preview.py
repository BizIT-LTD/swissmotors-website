"""Local static preview with custom 404 and production-equivalent response headers.
This does not execute Apache .htaccess; validate that file on Hostinger after approval.
"""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from urllib.parse import urlsplit
import os

ROOT=Path(__file__).resolve().parents[1]
os.chdir(ROOT)
class Handler(SimpleHTTPRequestHandler):
 def end_headers(self):
  self.send_header('X-Content-Type-Options','nosniff')
  self.send_header('X-Frame-Options','DENY')
  self.send_header('Referrer-Policy','strict-origin-when-cross-origin')
  self.send_header('Permissions-Policy','camera=(), microphone=(), geolocation=()')
  self.send_header('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; frame-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'")
  super().end_headers()
 def do_GET(self):
  path=urlsplit(self.path).path
  if path in ['/sitemap_index.xml','/page-sitemap.xml','/wp-sitemap.xml']:
   self.send_response(301);self.send_header('Location','/sitemap.xml');self.end_headers();return
  if path.endswith('/index.html'):
   self.send_response(301);self.send_header('Location',path[:-10]);self.end_headers();return
  if path.split('/')[1] in ['docs','scripts','tests','node_modules','.git']:
   self.send_error(403);return
  super().do_GET()
 def send_error(self,code,message=None,explain=None):
  if code==404:
   body=(ROOT/'404.html').read_bytes()
   self.send_response(404);self.send_header('Content-Type','text/html; charset=utf-8');self.send_header('Content-Length',str(len(body)));self.end_headers()
   if self.command!='HEAD':self.wfile.write(body)
  else:super().send_error(code,message,explain)
 def log_message(self,*args):pass

if __name__=='__main__':
 print('Swiss Motors preview: http://127.0.0.1:8000 (Ctrl+C to stop)',flush=True)
 ThreadingHTTPServer(('127.0.0.1',8000),Handler).serve_forever()
