import urllib.request
import urllib.error
urls = [
    'http://localhost:3000/',
    'http://localhost:3000/tools',
    'http://localhost:3000/tool',
    'http://localhost:3000/invoke',
    'http://localhost:3000/run',
    'http://localhost:3000/health',
    'http://localhost:3000/api',
    'http://localhost:3000/api/tools'
]
for u in urls:
    print('URL', u)
    try:
        req = urllib.request.Request(u, method='GET')
        with urllib.request.urlopen(req, timeout=10) as r:
            print('STATUS', r.status)
            print(r.read(500).decode('utf-8', 'ignore'))
    except urllib.error.HTTPError as e:
        print('HTTP', e.code, e.reason)
        try:
            print(e.read(500).decode('utf-8', 'ignore'))
        except Exception as ex:
            print('ERROR reading body', ex)
    except Exception as e:
        print('ERROR', type(e).__name__, e)
    print('---')
