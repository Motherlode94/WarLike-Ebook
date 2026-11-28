"""Harmonise les couvertures : illustration d'origine + gabarit typographique commun.
Usage (depuis la racine) : python3 tools/covers/harmonize.py
Les illustrations sans texte sont conservées dans tools/covers/art/ ; le script les régénère
à partir de assets/covers/ si elles n'existent pas encore."""
import os, re, xml.etree.ElementTree as ET
NS = 'http://www.w3.org/2000/svg'
ET.register_namespace('', NS)
BOOKS = {
 'abime': (['LES JARDINS', 'DE L’ABÎME'], 'DARK FANTASY · TOME I', '#e3c38c'),
 'archives': (['LES ARCHIVES', 'DU SILENCE'], 'POLICIER · MYSTÈRE', '#dcbb84'),
 'arodan': (['ARODAN'], 'LE SANG DES LIBRES · FANTASY', '#f5c885'),
 'brume': (['LES VEILLEURS', 'DE BRUME'], 'FANTASTIQUE · ENQUÊTE', '#f0d6a2'),
 'dieu': (['LE DIEU', 'OUBLIÉ'], 'DARK FANTASY', '#e3cfa4'),
 'extinction': (['EXTINCTION', '2091'], 'SCIENCE-FICTION · APOCALYPSE', '#cfe0b8'),
 'heures': (['LES HEURES', 'CREUSES'], 'HORREUR SURNATURELLE', '#d8c39a'),
 'jours': (['LES JOURS', 'INTERDITS'], 'ROMANCE ADULTE', '#f2d2b6'),
 'ligne': (['LA DERNIÈRE', 'LIGNE'], 'GUERRE · DRAME', '#f0d6a2'),
 'neon': (['LES FANTÔMES', 'DE NÉON'], 'CYBERPUNK · MYSTÈRE', '#7fe0ef'),
 'ombres': (['LA PROMESSE', 'DES OMBRES'], 'NINJA · FANTASY', '#e6d3a8'),
 'seven': (['SEVEN'], 'LES VOIX DERRIÈRE LA LUMIÈRE', '#e5b3ff'),
 'toi': (['JUSQU’À TOI'], 'SURVIVAL · DRAME', '#f0d6a2'),
 'valdorne': (['LES HÉRITIERS', 'DE VALDORNE'], 'THRILLER ADOLESCENT', '#f2c1a8'),
}
DECOR = {'M55 771 H545', 'M65 545H535'}

def strip(src):
    root = ET.fromstring(src)
    def walk(el):
        for ch in list(el):
            tag = ch.tag.split('}')[-1]
            if (tag == 'text' and float(ch.get('font-size', '0') or 0) < 120) or (tag == 'rect' and ch.get('fill') == 'none') or (tag == 'path' and ch.get('d') in DECOR):
                el.remove(ch)
            elif tag == 'g' and all(c.tag.split('}')[-1] == 'text' for c in ch) and len(ch):
                el.remove(ch)
            else:
                walk(ch)
    walk(root)
    return root

def esc(s): return s.replace('&', '&amp;').replace('<', '&lt;')

def build(key, art_root):
    lines, sub, acc = BOOKS[key]
    vb = art_root.get('viewBox', '0 0 600 840')
    inner = ''.join(ET.tostring(c, encoding='unicode') for c in art_root)
    # Préfixe les id pour éviter les collisions entre défs d'origine et gabarit
    inner = re.sub(r'id="([^"]+)"', lambda m: f'id="a-{m.group(1)}"', inner)
    inner = re.sub(r'url\(#([^)]+)\)', lambda m: f'url(#a-{m.group(1)})', inner)
    inner = inner.replace(f'xmlns="{NS}"', '').replace('ns0:', '')
    longest = max(len(l) for l in lines)
    size = min(64, int(500 / (longest * 0.68)))
    step = size * 1.06
    last_y = 712
    first_y = last_y - step * (len(lines) - 1)
    title = ''.join(f'<text x="300" y="{first_y + i*step:.0f}">{esc(l)}</text>' for i, l in enumerate(lines))
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 840" role="img" aria-label="Couverture : {esc(" ".join(lines).title())}">'
            f'<defs><linearGradient id="t-fade" x2="0" y2="1"><stop offset="0" stop-color="#05070d" stop-opacity="0"/><stop offset=".55" stop-color="#05070d" stop-opacity=".78"/><stop offset="1" stop-color="#05070d" stop-opacity=".92"/></linearGradient>'
            f'<linearGradient id="t-top" x2="0" y2="1"><stop stop-color="#05070d" stop-opacity=".55"/><stop offset="1" stop-color="#05070d" stop-opacity="0"/></linearGradient></defs>'
            f'<svg x="0" y="0" width="600" height="840" viewBox="{vb}" preserveAspectRatio="xMidYMid slice">{inner}</svg>'
            f'<rect y="0" width="600" height="130" fill="url(#t-top)"/><rect y="{int(first_y - size - 70)}" width="600" height="{840 - int(first_y - size - 70)}" fill="url(#t-fade)"/>'
            f'<rect x="22" y="22" width="556" height="796" fill="none" stroke="{acc}" stroke-opacity=".45"/>'
            f'<text x="300" y="72" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="16" letter-spacing="7" fill="{acc}">WARLIKE EBOOK</text>'
            f'<g text-anchor="middle" font-family="Georgia,\'Times New Roman\',serif" font-size="{size}" fill="#fff8ec">{title}</g>'
            f'<text x="300" y="760" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="15" letter-spacing="4" fill="{acc}">{esc(sub)}</text>'
            f'<path d="M60 782 H540" stroke="{acc}" stroke-opacity=".5"/>'
            f'<text x="300" y="808" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="13" letter-spacing="5" fill="{acc}">HARDIEBAY BOOKS</text></svg>')

if __name__ == '__main__':
    for key in BOOKS:
        art = f'tools/covers/art/{key}.svg'
        if not os.path.exists(art):
            src = f'tools/covers/src/{key}.svg' if os.path.exists(f'tools/covers/src/{key}.svg') else f'assets/covers/{key}.svg'
            root = strip(open(src, encoding='utf8').read())
            open(art, 'w', encoding='utf8').write(ET.tostring(root, encoding='unicode'))
        root = ET.fromstring(open(art, encoding='utf8').read())
        open(f'assets/covers/{key}.svg', 'w', encoding='utf8').write(build(key, root))
    print(len(BOOKS), 'couvertures harmonisées')
