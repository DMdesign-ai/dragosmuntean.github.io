"""Make the Hybrid Explorer scene images with Nano Banana 3 (Gemini API).

Run from the repo root:  python3 assets-src/hybrid-explorer/gen.py NAME PROMPT.txt [--ref IMG] [--size 2K] [--aspect 16:9] [--bg TRANSPARENT|OPAQUE]
Reads GEMINI_API_KEY from .env (never committed). Writes NAME.png next to this file.
The site uses trimmed WebP copies in public/images/projects/hybrid-explorer/.
"""
import base64, json, pathlib, sys, urllib.request, urllib.error

here = pathlib.Path(__file__).parent
env = (here.parent.parent / '.env').read_text().splitlines()
key = next(l.split('=', 1)[1].strip() for l in env if l.startswith('GEMINI_API_KEY='))
name, prompt, *rest = sys.argv[1:]
opts = {'--size': '2K', '--aspect': '16:9', '--bg': 'TRANSPARENT'}
refs = [rest[i + 1] for i in range(0, len(rest), 2) if rest[i] == '--ref']
opts.update({rest[i]: rest[i + 1] for i in range(0, len(rest), 2) if rest[i] != '--ref'})

parts = [{'text': pathlib.Path(prompt).read_text()}]
parts += [{'inlineData': {'mimeType': 'image/png', 'data': base64.b64encode(pathlib.Path(r).read_bytes()).decode()}} for r in refs]
image = {'aspectRatio': opts['--aspect'], 'imageSize': opts['--size'], 'background': opts['--bg']}
body = {'contents': [{'role': 'user', 'parts': parts}], 'generationConfig': {'responseModalities': ['IMAGE'], 'imageConfig': image}}
req = urllib.request.Request(
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-nano-banana-3:generateContent',
    data=json.dumps(body).encode(), headers={'Content-Type': 'application/json', 'x-goog-api-key': key})
try:
    data = json.load(urllib.request.urlopen(req, timeout=170))
except urllib.error.HTTPError as e:
    sys.exit(f'HTTP {e.code}: {e.read().decode()[:800]}')
for part in data['candidates'][0]['content']['parts']:
    if 'inlineData' in part:
        (here / f'{name}.png').write_bytes(base64.b64decode(part['inlineData']['data']))
        print('saved', f'{name}.png')
