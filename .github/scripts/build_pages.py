"""Build a GitHub Pages copy of the site into _site/.

The repository is written for Vercel (root-relative links, clean URLs, headers in
vercel.json). GitHub Pages serves a project site under /<repo>/ and has no clean-URL
or header support, so this script rewrites a copy at deploy time:
  - /garden.html -> garden/index.html, links /garden -> /<repo>/garden/
  - every root-relative href/src/poster/data-img gets the /<repo> prefix
  - site.js paths get the same prefix
  - a CSP and referrer policy are added as <meta> tags
The source files are not changed. Canonical, Open Graph and sitemap URLs are left alone.
"""
import json, os, re, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, '_site')
repo = os.environ.get('GITHUB_REPOSITORY', 'choolwec/Bright-Light').split('/')[1]
BASE = os.environ.get('PAGES_BASE', '/' + repo)
PAGES = ['garden', 'decoration', 'packages', 'gallery', 'reviews', 'contact']

shutil.rmtree(OUT, ignore_errors=True)
os.makedirs(OUT)
for name in ('img', 'assets'):
    shutil.copytree(os.path.join(ROOT, name), os.path.join(OUT, name))
for name in ('robots.txt', 'sitemap.xml', 'llms.txt'):
    shutil.copy(os.path.join(ROOT, name), OUT)
open(os.path.join(OUT, '.nojekyll'), 'w').close()

vj = json.load(open(os.path.join(ROOT, 'vercel.json')))
csp = next(h['value'] for g in vj['headers'] for h in g['headers'] if h['key'] == 'Content-Security-Policy')
# frame-ancestors is ignored in a meta tag
csp = '; '.join(p for p in csp.split('; ') if not p.startswith('frame-ancestors'))
meta = ('<meta http-equiv="Content-Security-Policy" content="%s">'
        '<meta name="referrer" content="strict-origin-when-cross-origin">') % csp

def pagepath(m):
    p = m.group(2)
    if p == '/':
        return '%s="%s/"' % (m.group(1), BASE)
    if p.lstrip('/') in PAGES:
        return '%s="%s%s/"' % (m.group(1), BASE, p)
    return '%s="%s%s"' % (m.group(1), BASE, p)

def fix_html(s):
    s = re.sub(r'\b(href|src|poster|data-img)="(/(?!/)[^"]*)"', pagepath, s)
    return s.replace('<meta charset="utf-8">', '<meta charset="utf-8">' + meta, 1)

for f in ['index.html', '404.html'] + [p + '.html' for p in PAGES]:
    s = fix_html(open(os.path.join(ROOT, f)).read())
    if f in ('index.html', '404.html'):
        dest = os.path.join(OUT, f)
    else:
        os.makedirs(os.path.join(OUT, f[:-5]))
        dest = os.path.join(OUT, f[:-5], 'index.html')
    open(dest, 'w').write(s)

js = open(os.path.join(ROOT, 'assets/site.js')).read()
n = js.count('/img/')
js = js.replace('/img/', BASE + '/img/')
js, k = re.subn(r"(\w+):'/(garden|decoration|packages|gallery|reviews|contact)'", lambda m: "%s:'%s/%s/'" % (m.group(1), BASE, m.group(2)), js)
assert k == 6, k
assert "replace(/\\/$/,'')===''" in js
js = js.replace("replace(/\\/$/,'')===''", "replace(/\\/$/,'')==='%s'" % BASE)
assert n >= 3
open(os.path.join(OUT, 'assets/site.js'), 'w').write(js)
print('built', OUT, 'base', BASE)
