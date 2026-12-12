
import http.server,os,re,sys
class H(http.server.SimpleHTTPRequestHandler):
  """SimpleHTTPRequestHandler + single-range support (GitHub Pages and Safari both rely on Range for video)."""
  def log_message(self,*a):pass
  def send_head(self):
    rng=self.headers.get('Range');path=self.translate_path(self.path)
    if not rng or not os.path.isfile(path):return super().send_head()
    m=re.match(r'bytes=(\d*)-(\d*)',rng)
    if not m:return super().send_head()
    size=os.path.getsize(path);a,b=m.groups()
    if a=='':start=max(0,size-int(b));end=size-1
    else:start=int(a);end=int(b) if b else size-1
    end=min(end,size-1)
    if start>end:
      self.send_response(416);self.send_header('Content-Range','bytes */%d'%size);self.end_headers();return None
    f=open(path,'rb');f.seek(start);self.send_response(206)
    self.send_header('Content-Type',self.guess_type(path));self.send_header('Accept-Ranges','bytes')
    self.send_header('Content-Range','bytes %d-%d/%d'%(start,end,size));self.send_header('Content-Length',str(end-start+1));self.end_headers()
    self._left=end-start+1;return f
  def copyfile(self,src,dst):
    left=getattr(self,'_left',None)
    try:
      if left is None:return super().copyfile(src,dst)
      while left>0:
        d=src.read(min(65536,left))
        if not d:break
        dst.write(d);left-=len(d)
    except (BrokenPipeError,ConnectionResetError):pass
    finally:self._left=None
if __name__=='__main__':
  http.server.ThreadingHTTPServer(('127.0.0.1',int(sys.argv[1])),H).serve_forever()
