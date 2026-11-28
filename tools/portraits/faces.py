"""Générateur de portraits illustrés originaux (SVG) pour WarLike Ebook."""
import json, os, sys

SKIN = {  # base, shadow
    'd1': ('#4a2f24', '#3a241c'), 'd2': ('#5e3b2c', '#4a2d22'), 'd3': ('#704d38', '#5a3c2b'),
    'm1': ('#8a5d42', '#734b34'), 'm2': ('#a5714f', '#8b5c40'), 'm3': ('#b98462', '#9e6d4f'),
    'l1': ('#d1a080', '#b88768'), 'l2': ('#e2b898', '#c99d7e'), 'l3': ('#edc9ad', '#d4ad91'),
}
HAIR = {'black': '#17141a', 'dark': '#2a1f1c', 'brown': '#4b3022', 'auburn': '#7a3a22',
        'blond': '#c59a55', 'grey': '#8d8d93', 'white': '#d9d6d2', 'blue': '#2b4f8f', 'violet': '#5b2e7a'}


def esc(s):
    return s.replace('&', '&amp;').replace('<', '&lt;')


def hair_back(style, c):
    return {
        'long': f'<path d="M118 150 Q110 60 200 52 Q292 60 282 150 L296 330 Q250 350 200 345 Q150 350 104 330Z" fill="{c}"/>',
        'wavy': f'<path d="M114 150 Q104 56 200 50 Q298 56 286 150 Q300 220 290 300 Q276 330 250 318 Q230 340 200 330 Q170 340 150 318 Q124 330 110 300 Q100 220 114 150Z" fill="{c}"/>',
        'bob': f'<path d="M120 150 Q112 62 200 54 Q290 62 280 150 L284 245 Q262 262 240 250 L160 250 Q138 262 116 245Z" fill="{c}"/>',
        'ponytail': f'<path d="M270 120 Q330 150 312 250 Q300 300 280 320 Q296 250 270 175Z" fill="{c}"/>',
        'braid': f'<path d="M262 170 q30 40 22 80 q-4 20 8 40 q-14 18 -6 40 q-12 16 -4 34" stroke="{c}" stroke-width="26" fill="none" stroke-linecap="round"/>',
        'curly_long': ''.join(f'<circle cx="{x}" cy="{y}" r="34" fill="{c}"/>' for x, y in [(118,120),(140,80),(180,62),(222,62),(262,80),(284,120),(292,165),(296,210),(290,255),(108,165),(104,210),(110,255),(135,290),(265,290)]),
        'bun': f'<circle cx="200" cy="52" r="34" fill="{c}"/>',
        'locs': ''.join(f'<path d="M{x} 110 q{(x-200)*0.12:.0f} 110 {(x-200)*0.18:.0f} 210" stroke="{c}" stroke-width="15" stroke-linecap="round" fill="none"/>' for x in range(124, 290, 18)),
    }.get(style, '')


def hair_front(style, c):
    return {
        'short': f'<path d="M128 142 Q120 62 196 56 Q276 52 274 140 Q250 112 230 104 Q186 128 128 142Z" fill="{c}"/>',
        'buzz': f'<path d="M134 128 Q138 66 200 62 Q262 66 266 128 Q240 100 200 98 Q160 100 134 128Z" fill="{c}"/>',
        'messy': f'<path d="M124 146 Q112 60 192 52 Q284 48 278 142 L264 118 L252 134 L238 106 L222 126 L206 100 L190 124 L172 104 L160 128 L142 112Z" fill="{c}"/>',
        'side': f'<path d="M128 150 Q118 58 200 54 Q280 56 274 128 Q230 92 168 120 Q146 132 128 150Z" fill="{c}"/>',
        'long': f'<path d="M126 170 Q118 64 200 56 Q282 64 274 170 Q262 112 228 96 Q196 130 146 128 Q132 140 126 170Z" fill="{c}"/>',
        'wavy': f'<path d="M124 168 Q114 62 200 54 Q286 62 276 168 Q266 120 236 100 Q210 126 176 118 Q144 124 124 168Z" fill="{c}"/>',
        'bob': f'<path d="M124 168 Q114 62 200 56 Q286 62 276 168 Q270 118 200 112 Q130 118 124 168Z" fill="{c}"/>',
        'curly': ''.join(f'<circle cx="{x}" cy="{y}" r="22" fill="{c}"/>' for x, y in [(136,118),(150,86),(176,68),(204,62),(232,68),(256,86),(268,116),(128,146),(274,146)]),
        'curly_long': ''.join(f'<circle cx="{x}" cy="{y}" r="22" fill="{c}"/>' for x, y in [(136,118),(150,86),(176,68),(204,62),(232,68),(256,86),(268,116),(128,146),(274,146)]),
        'slick': f'<path d="M130 132 Q130 62 200 58 Q270 62 270 132 Q246 92 200 88 Q154 92 130 132Z" fill="{c}"/><path d="M150 100 Q200 80 252 104" stroke="#fff" stroke-opacity=".12" stroke-width="3" fill="none"/>',
        'undercut': f'<path d="M140 120 Q150 56 214 54 Q282 58 276 150 Q256 98 214 92 Q176 96 140 120Z" fill="{c}"/><path d="M128 150 Q128 120 140 116" stroke="{c}" stroke-opacity=".5" stroke-width="10"/>',
        'bald': '',
        'receding': f'<path d="M128 150 Q126 120 138 104 M262 104 Q274 120 272 150" stroke="{c}" stroke-width="16" fill="none" stroke-linecap="round"/>',
        'locs': f'<path d="M128 140 Q124 64 200 58 Q276 64 272 140 Q236 104 200 102 Q164 104 128 140Z" fill="{c}"/>',
        'ponytail': f'<path d="M128 150 Q118 60 200 54 Q282 60 272 150 Q256 104 200 100 Q144 104 128 150Z" fill="{c}"/>',
        'braid': f'<path d="M128 150 Q118 60 200 54 Q282 60 272 150 Q256 104 200 100 Q144 104 128 150Z" fill="{c}"/>',
        'bun': f'<path d="M130 146 Q122 66 200 60 Q278 66 270 146 Q252 104 200 100 Q148 104 130 146Z" fill="{c}"/>',
    }.get(style, '')


def clothes(kind, col, acc):
    base = f'<path d="M40 520 Q52 350 146 326 L174 306 H226 L254 326 Q348 350 360 520Z" fill="{col}"/>'
    extra = {
        'tee': f'<path d="M170 308 Q200 336 230 308" fill="none" stroke="{acc}" stroke-width="4"/>',
        'jacket': f'<path d="M174 306 L200 372 L226 306" fill="#0b0f18" opacity=".55"/><path d="M146 326 L188 420 M254 326 L212 420" stroke="{acc}" stroke-width="5" opacity=".7"/>',
        'hoodie': f'<path d="M120 340 Q200 300 280 340 Q250 370 200 372 Q150 370 120 340Z" fill="{acc}" opacity=".85"/><path d="M186 372 v50 M214 372 v50" stroke="#e8e2d8" stroke-width="3"/>',
        'shirt': f'<path d="M174 306 L200 352 L226 306 L218 330 L200 360 L182 330Z" fill="#ece6da"/>',
        'scarf': f'<path d="M150 318 Q200 360 250 318 L262 346 Q200 392 138 346Z" fill="{acc}"/><path d="M228 360 l12 70 l-22 4z" fill="{acc}"/>',
        'uniform': f'<path d="M174 306 L200 340 L226 306" fill="#0b0f18" opacity=".6"/><rect x="108" y="338" width="44" height="12" rx="3" fill="{acc}"/><rect x="248" y="338" width="44" height="12" rx="3" fill="{acc}"/><circle cx="200" cy="400" r="5" fill="{acc}"/><circle cx="200" cy="440" r="5" fill="{acc}"/>',
        'armor': f'<path d="M70 420 Q90 340 160 330 L200 350 L240 330 Q310 340 330 420 Q300 400 270 404 L200 380 L130 404 Q100 400 70 420Z" fill="{acc}"/><path d="M130 404 L200 380 L270 404" stroke="#000" stroke-opacity=".35" stroke-width="3" fill="none"/>',
        'cloak': f'<path d="M40 520 Q60 330 200 318 Q340 330 360 520Z" fill="{col}"/><path d="M150 330 Q200 360 250 330" stroke="{acc}" stroke-width="6" fill="none"/><circle cx="200" cy="352" r="9" fill="{acc}"/>',
        'robe': f'<path d="M174 306 L200 520 L226 306" fill="{acc}" opacity=".55"/><path d="M146 326 Q200 400 254 326" stroke="{acc}" stroke-width="4" fill="none"/>',
        'overalls': f'<path d="M150 380 H250 V520 H150Z" fill="{acc}"/><path d="M150 380 L136 330 M250 380 L264 330" stroke="{acc}" stroke-width="12"/><circle cx="160" cy="392" r="5" fill="#ccc"/><circle cx="240" cy="392" r="5" fill="#ccc"/>',
        'labcoat': f'<path d="M146 326 L186 520 H40 Q52 350 146 326Z M254 326 L214 520 H360 Q348 350 254 326Z" fill="#e8ebee"/><path d="M174 306 L200 352 L226 306" fill="#2b3440"/>',
        'collar_gold': f'<path d="M140 330 Q200 382 260 330 L268 350 Q200 404 132 350Z" fill="{acc}"/>',
        'vest': f'<path d="M146 326 L186 520 H120 Q110 400 146 326Z M254 326 L214 520 H280 Q290 400 254 326Z" fill="{acc}"/>',
    }.get(kind, '')
    if kind == 'cloak':
        return extra
    return base + extra


def build(p, tone, book_label):
    skin, shade = SKIN[p.get('skin', 'm2')]
    hc = HAIR.get(p.get('hair_color', 'dark'), p.get('hair_color', '#2a1f1c'))
    hs = p.get('hair', 'short')
    age = p.get('age', 'adult')
    child = age == 'child'
    face_t = 'translate(200 200) scale(.9) translate(-200 -200) translate(0 24)' if child else ''
    eye_r = 6.5 if child else 5
    parts = []
    parts.append('<g transform="translate(200 272) scale(1.36) translate(-200 -200)">')
    parts.append(f'<path d="M0 410 Q120 380 200 400 T400 390 V520 H0Z" fill="#000" opacity=".22"/>')
    if p.get('hood'):
        parts.append(f'<path d="M96 300 Q84 70 200 40 Q316 70 304 300 Q260 230 200 226 Q140 230 96 300Z" fill="{p["hood"]}"/>')
    parts.append(hair_back(hs, hc))
    parts.append('<g transform="translate(0 -24)">' + clothes(p.get('clothes', 'tee'), p.get('col', '#3d5149'), p.get('acc', '#c9a76a')) + '</g>')
    g = []
    g.append(f'<path d="M176 200 H224 V296 Q200 310 176 296Z" fill="{shade}"/>')
    g.append(f'<ellipse cx="129" cy="168" rx="11" ry="18" fill="{shade}"/><ellipse cx="271" cy="168" rx="11" ry="18" fill="{shade}"/>')
    jaw = p.get('jaw', 'oval')
    if jaw == 'square':
        g.append(f'<path d="M132 150 Q132 70 200 66 Q268 70 268 150 Q268 226 236 250 Q200 270 164 250 Q132 226 132 150Z" fill="url(#sk)"/>')
    elif jaw == 'round':
        g.append(f'<ellipse cx="200" cy="160" rx="72" ry="86" fill="url(#sk)"/>')
    else:
        g.append(f'<ellipse cx="200" cy="158" rx="68" ry="92" fill="url(#sk)"/>')
    g.append('<ellipse cx="188" cy="112" rx="34" ry="18" fill="#fff" opacity=".05"/><path d="M196 172 L194 190" stroke="#fff" stroke-opacity=".18" stroke-width="3" stroke-linecap="round"/>')
    g.append(f'<ellipse cx="168" cy="196" rx="14" ry="8" fill="#c0504a" opacity=".12"/><ellipse cx="232" cy="196" rx="14" ry="8" fill="#c0504a" opacity=".12"/>')
    if p.get('earrings'):
        g.append(f'<circle cx="129" cy="190" r="5" fill="{p["earrings"]}"/><circle cx="271" cy="190" r="5" fill="{p["earrings"]}"/>')
    # eyes
    ec = p.get('eye', '#2a1d18')
    tilt = p.get('brow', 0)
    for x in (172, 228):
        g.append(f'<ellipse cx="{x}" cy="160" rx="11" ry="7" fill="#f4efe8"/><circle cx="{x}" cy="160" r="{eye_r}" fill="{ec}"/><circle cx="{x}" cy="160" r="{eye_r*0.5:.1f}" fill="#0d0b0c"/><circle cx="{x+2}" cy="158" r="1.6" fill="#fff"/>')
        g.append(f'<path d="M{x-12} 160 Q{x} 150 {x+12} 160" stroke="#1d1515" stroke-width="2.4" fill="none"/>')
    bc = HAIR['dark'] if hc in (HAIR['white'], HAIR['grey'], HAIR['blond']) and age != 'elder' else hc
    if age == 'elder':
        bc = HAIR['grey']
    g.append(f'<path d="M156 {144+tilt} Q172 {136-tilt} 188 142 M212 142 Q228 {136-tilt} 244 {144+tilt}" stroke="{bc}" stroke-width="{5 if p.get("thick_brow") else 4}" fill="none" stroke-linecap="round"/>')
    g.append(f'<path d="M198 170 L192 196 Q200 201 208 196" stroke="{shade}" stroke-width="3" fill="none" stroke-linecap="round"/>')
    mouth = p.get('mouth', 'neutral')
    lip = p.get('lip', '#7a3f3a')
    if mouth == 'smile':
        g.append(f'<path d="M178 218 Q200 236 222 218" stroke="{lip}" stroke-width="4" fill="none" stroke-linecap="round"/>')
    elif mouth == 'stern':
        g.append(f'<path d="M180 222 Q200 218 220 222" stroke="{lip}" stroke-width="4" fill="none" stroke-linecap="round"/>')
    else:
        g.append(f'<path d="M181 220 Q200 228 219 220" stroke="{lip}" stroke-width="4" fill="none" stroke-linecap="round"/>')
    if age in ('elder', 'mature'):
        o = '.45' if age == 'elder' else '.25'
        g.append(f'<path d="M150 176 q8 6 16 4 M250 176 q-8 6 -16 4 M176 128 q24 -6 48 0" stroke="{shade}" stroke-width="2" fill="none" opacity="{o}"/>')
        g.append(f'<path d="M170 206 q-6 14 0 24 M230 206 q6 14 0 24" stroke="{shade}" stroke-width="2.4" fill="none" opacity="{o}"/>')
    if p.get('beard'):
        bcol = HAIR.get(p.get('beard_color', p.get('hair_color', 'dark')), hc)
        if p['beard'] == 'full':
            g.append(f'<path d="M134 168 Q136 240 172 262 Q200 280 228 262 Q264 240 266 168 Q252 214 230 212 Q200 204 170 212 Q148 214 134 168Z" fill="{bcol}"/><path d="M181 220 Q200 228 219 220" stroke="{lip}" stroke-width="4" fill="none"/>')
        elif p['beard'] == 'stubble':
            g.append(f'<path d="M140 190 Q146 246 200 262 Q254 246 260 190 Q246 236 200 244 Q154 236 140 190Z" fill="{bcol}" opacity=".35"/>')
        elif p['beard'] == 'goatee':
            g.append(f'<path d="M184 232 Q200 260 216 232 Q200 240 184 232Z" fill="{bcol}"/><path d="M180 212 Q200 206 220 212" stroke="{bcol}" stroke-width="5" fill="none"/>')
    if p.get('scar'):
        g.append('<path d="M236 128 L252 176" stroke="#d8b0a0" stroke-width="3" opacity=".8"/>')
    if p.get('glasses'):
        gc = p['glasses']
        g.append(f'<rect x="152" y="146" width="40" height="28" rx="8" fill="#fff" fill-opacity=".08" stroke="{gc}" stroke-width="3.5"/><rect x="208" y="146" width="40" height="28" rx="8" fill="#fff" fill-opacity=".08" stroke="{gc}" stroke-width="3.5"/><path d="M192 158 h16 M152 156 l-20 -4 M248 156 l20 -4" stroke="{gc}" stroke-width="3"/>')
    if p.get('freckles'):
        g.append(''.join(f'<circle cx="{x}" cy="{y}" r="1.6" fill="{shade}"/>' for x, y in [(160,186),(168,190),(176,186),(224,186),(232,190),(240,186),(196,182),(204,182)]))
    if p.get('paint'):
        g.append(f'<path d="M150 180 l20 6 M150 190 l18 6" stroke="{p["paint"]}" stroke-width="4" stroke-linecap="round"/>')
    parts.append(f'<g transform="{face_t}">' + ''.join(g))
    parts.append(hair_front(hs, hc))
    if p.get('headscarf'):
        parts.append(f'<path d="M120 170 Q108 50 200 44 Q292 50 280 170 Q276 110 200 100 Q124 110 120 170Z" fill="{p["headscarf"]}"/><path d="M120 170 Q120 250 150 290 L138 300 Q100 250 112 160Z M280 170 Q280 250 250 290 L262 300 Q300 250 288 160Z" fill="{p["headscarf"]}"/>')
    if p.get('turban'):
        parts.append(f'<path d="M124 132 Q116 44 200 40 Q284 44 276 132 Q240 100 200 104 Q160 100 124 132Z" fill="{p["turban"]}"/><path d="M140 80 Q200 60 262 100" stroke="#000" stroke-opacity=".2" stroke-width="4" fill="none"/>')
    if p.get('cap'):
        parts.append(f'<path d="M128 124 Q130 58 200 56 Q270 58 272 124Z" fill="{p["cap"]}"/><path d="M128 122 Q200 110 300 128 Q260 140 200 132 Q160 132 128 122Z" fill="{p["cap"]}"/><path d="M128 122 Q200 110 300 128" stroke="#000" stroke-opacity=".25" stroke-width="3" fill="none"/>')
    if p.get('headband'):
        parts.append(f'<path d="M128 118 Q200 92 272 118" stroke="{p["headband"]}" stroke-width="9" fill="none"/>')
    if p.get('crown'):
        c = p['crown']
        parts.append(f'<path d="M136 92 L150 46 L170 80 L186 34 L200 70 L214 34 L230 80 L250 46 L264 92 Q200 76 136 92Z" fill="{c}" opacity=".95"/><circle cx="200" cy="66" r="5" fill="#e9f4f2"/>')
    if p.get('laurel'):
        parts.append(''.join(f'<ellipse cx="{x}" cy="{y}" rx="9" ry="4" fill="{p["laurel"]}" transform="rotate({r} {x} {y})"/>' for x, y, r in [(140,112,-50),(152,96,-35),(168,84,-20),(232,84,20),(248,96,35),(260,112,50)]))
    parts.append('</g>')
    if p.get('necklace'):
        parts.append(f'<path d="M168 294 Q200 326 232 294" stroke="{p["necklace"]}" stroke-width="2.5" fill="none"/><circle cx="200" cy="320" r="7" fill="{p["necklace"]}"/>')
    if p.get('camera'):
        parts.append('<path d="M150 330 L170 420 M250 330 L230 420" stroke="#1a1a1a" stroke-width="5"/><rect x="164" y="412" width="72" height="46" rx="6" fill="#1e2126"/><circle cx="200" cy="435" r="15" fill="#3a4250" stroke="#9aa3ad" stroke-width="3"/>')
    parts.append('</g>')
    name = p['name']
    import hashlib, random
    rnd = random.Random(int(hashlib.md5(name.encode()).hexdigest()[:8], 16))
    bokeh = ''.join(f'<circle cx="{rnd.randint(0,400)}" cy="{rnd.randint(0,330)}" r="{rnd.randint(10,42)}" fill="{tone[2] if rnd.random()<.6 else "#ffffff"}" opacity="{rnd.uniform(.05,.2):.2f}"/>' for _ in range(16))
    back = f'<rect width="400" height="500" fill="url(#bg)"/><g filter="url(#blur)">{bokeh}</g><circle cx="{p.get("glow_x",290)}" cy="140" r="190" fill="url(#gl)"/>'
    front = '<rect width="400" height="500" fill="url(#vig)"/>'
    parts.insert(0, back)
    parts.append(front)
    defs = f'<defs><linearGradient id="bg" x2=".8" y2="1"><stop stop-color="{tone[0]}"/><stop offset="1" stop-color="{tone[1]}"/></linearGradient><radialGradient id="gl"><stop stop-color="{tone[2]}" stop-opacity=".28"/><stop offset="1" stop-color="{tone[2]}" stop-opacity="0"/></radialGradient><radialGradient id="vig" cx=".5" cy=".42" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient><linearGradient id="sk" x1="0" x2="1"><stop offset=".3" stop-color="{skin}"/><stop offset="1" stop-color="{shade}"/></linearGradient><filter id="blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7"/></filter></defs>'
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" role="img" aria-label="Portrait illustré de {esc(name)} — {esc(book_label)}">{defs}{"".join(parts)}</svg>'


if __name__ == '__main__':
    spec = json.load(open(sys.argv[1], encoding='utf8'))
    out = sys.argv[2]
    os.makedirs(out, exist_ok=True)
    for book, info in spec.items():
        for p in info['people']:
            fn = f"{book}-{p['id']}.svg"
            open(os.path.join(out, fn), 'w', encoding='utf8').write(build(p, info['tone'], info['label']))
    print('ok')
