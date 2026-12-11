#!/usr/bin/env python3
"""H9 duels coverfix runner — one Crowllm vision call per duel, blind A/B.
Usage: run_duels.py [DUEL ...]  (default: all 20 from assignments)
Writes raw API responses to <evidence>/raw/<DUEL>.attempt<N>.json and a
one-line summary per duel to stdout; run summary to <evidence>/run-summary.json.
Key read from ~/.crowllm/api-key (never printed/logged).
Model: nemotron-3.5-super-vl-120b-a12b:free (Crowllm, free tier).
Coarena was unreachable from this VM (empty reply / http=000, 2 attempts).
"""
import base64, json, re, subprocess, sys, time, os

BASE = '/home/hatch/workspace/makefun/token-radar-v6/work'
EVID = '/home/hatch/workspace/makefun/token-radar-v6/work/rebuild-a2-v161-coverfix/evidence/duels-coverfix'
IMG = '/tmp/duels-v161/img'
OUT = EVID + '/raw'
MODEL = 'nemotron-3.5-super-vl-120b-a12b:free'
URL = 'https://crowllm.com/v1/chat/completions'
UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36'

PROMPT = """You are a blind judge comparing two dashboard cover screenshots (Cover A and Cover B) for a Token Radar bounty entry: a board ranking 198 pre-token protocols by implied launch value, with model validation evidence and farm guidance. Do NOT try to identify the authors. Pick exactly ONE winner.

Judge on these 4 criteria:
(1) clear readable ranking,
(2) honest model evidence on the cover (held-out validation numbers, not just claims),
(3) farm guidance (what to farm, net $ and $/hour per row),
(4) readability at a glance.

Your reply MUST begin with the VERDICT line. No thinking aloud, no deliberation, no preamble before it. Reply with ONLY the format below, no extra text, no markdown fences. Keep REASON to one sentence. Keep EVIDENCE to at most 3 short quotes per cover.
VERDICT: A
REASON: <one sentence>
EVIDENCE:
- Cover A: "<exact short quotes from cover A>"
- Cover B: "<exact short quotes from cover B>"

Quote exact numbers and text you actually read on each cover. The VERDICT letter must match the cover your REASON and EVIDENCE praise."""

OPP_FILE = {'teman-rehanja': 'teman-rehanja-0.jpg', 'kiencx': 'kiencx-0.jpg',
            'beni-1997': 'beni-1997-0.jpg', 'lead': 'lead.jpg'}

def b64(path):
    with open(path, 'rb') as f:
        return base64.b64encode(f.read()).decode()

def call(payload, key, tag):
    fn = f'/tmp/duels-v161/payload-{tag}.json'
    with open(fn, 'w') as f:
        json.dump(payload, f)
    p = subprocess.run(
        ['curl', '-s', '-m', '180', '-A', UA, URL,
         '-H', f'Authorization: Bearer {key}',
         '-H', 'Content-Type: application/json',
         '--data', '@' + fn],
        capture_output=True, text=True)
    return p.stdout

def one_duel(a, key):
    duel = a['duel']
    mine_img = f'{IMG}/mine-coverfix.jpg'
    opp_img = f'{IMG}/{OPP_FILE[a["opponent"]]}'
    imgA = mine_img if a['mine_is_A'] else opp_img
    imgB = opp_img if a['mine_is_A'] else mine_img
    content = [{'type': 'text', 'text': PROMPT},
               {'type': 'image_url', 'image_url': {'url': 'data:image/jpeg;base64,' + b64(imgA)}},
               {'type': 'image_url', 'image_url': {'url': 'data:image/jpeg;base64,' + b64(imgB)}}]
    payload = {'model': MODEL, 'messages': [{'role': 'user', 'content': content}],
               'temperature': 0.7, 'max_tokens': 8000}
    os.makedirs(OUT, exist_ok=True)
    for attempt in (1, 2, 3):
        raw = call(payload, key, duel)
        try:
            resp = json.loads(raw)
        except Exception:
            resp = {'_unparsed': raw[:500]}
        with open(f'{OUT}/{duel}.attempt{attempt}.json', 'w') as f:
            json.dump(resp, f)
        ch = (resp.get('choices') or [{}])[0]
        msg = ch.get('message') or {}
        text = msg.get('content') or ''
        m = re.search(r'VERDICT:\s*([AB])\b', text)
        complete = bool(m) and 'EVIDENCE:' in text and 'Cover A:' in text and 'Cover B:' in text
        if complete:
            usage = resp.get('usage') or {}
            print(f'{duel}: VERDICT {m.group(1)} attempt={attempt} '
                  f'finish={ch.get("finish_reason")} tokens={usage.get("total_tokens")}', flush=True)
            return {'duel': duel, 'verdict': m.group(1), 'attempt': attempt,
                    'finish_reason': ch.get('finish_reason'), 'usage': usage,
                    'content': text}
        print(f'{duel}: NO CLEAN VERDICT attempt={attempt} finish={ch.get("finish_reason")} '
              f'err={str(resp.get("error"))[:200]}', flush=True)
        time.sleep(5)
    return {'duel': duel, 'verdict': None, 'attempt': 3, 'content': ''}

def prep_images():
    """Regenerate judge JPEGs from workspace sources (survives /tmp wipes)."""
    from PIL import Image
    os.makedirs(IMG, exist_ok=True)
    im = Image.open(f'{BASE}/rebuild-a2-v161-coverfix/screenshots/board.png').convert('RGB')
    im.thumbnail((1152, 1152))
    im.save(f'{IMG}/mine-coverfix.jpg', quality=80)
    for name in ['teman-rehanja-0', 'kiencx-0', 'beni-1997-0']:
        im = Image.open(f'{BASE}/duels/{name}.webp').convert('RGB')
        im.thumbnail((1024, 1024))
        im.save(f'{IMG}/{name}.jpg', quality=80)
    im = Image.open(f'{BASE}/duels/lead-repo-1-board.jpg').convert('RGB')
    im.thumbnail((1152, 1152))
    im.save(f'{IMG}/lead.jpg', quality=80)

def main():
    prep_images()
    key = open('/home/hatch/.crowllm/api-key').read().strip()
    assigns = json.load(open(EVID + '/duels-coverfix-assignments.json'))
    wanted = sys.argv[1:] or [a['duel'] for a in assigns]
    results = {}
    if os.path.exists(EVID + '/run-summary.json'):
        results = json.load(open(EVID + '/run-summary.json'))
    for a in assigns:
        if a['duel'] not in wanted:
            continue
        results[a['duel']] = one_duel(a, key)
        with open(EVID + '/run-summary.json', 'w') as f:
            json.dump(results, f, indent=1)
        time.sleep(2)
    print('DONE', json.dumps({k: v.get('verdict') for k, v in results.items()}))

if __name__ == '__main__':
    main()
