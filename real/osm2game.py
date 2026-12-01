#!/usr/bin/env python3
"""OpenStreetMap (Overpass JSON «out geom») → данные игры «Настоящий Волгоград».
Координаты: метры от дома Героев Тулы, 13 (x — восток, z — юг; север = −z, как в игре).
Выход: real/data.json — тайлы по 200 м: здания (контур, высота, тип, адрес), дороги, зоны (дачи, ЖК, лес, вода), рельсы.
Данные © OpenStreetMap contributors, лицензия ODbL — указывать в игре."""
import json, math, sys, os, hashlib

LAT0, LON0 = 48.8411321, 44.6460662          # ул. Героев Тулы, 13
KX = 111320 * math.cos(math.radians(LAT0)); KZ = 110540
TILE = 200

def xy(p): return [round((p['lon'] - LON0) * KX, 1), round(-(p['lat'] - LAT0) * KZ, 1)]
def flat(g): out = []; [out.extend(xy(p)) for p in g]; return out
def h01(s): return int(hashlib.md5(s.encode()).hexdigest()[:8], 16) / 0xffffffff

def levels(t, bid):
    for k in ('building:levels', 'levels'):
        v = t.get(k)
        if v:
            try: return max(1, min(40, int(float(v.split(';')[0].replace(',', '.')))))
            except ValueError: pass
    b = t.get('building', 'yes')
    if b in ('apartments', 'residential'): return 9 if h01(bid) < 0.6 else 5
    if b in ('house', 'detached', 'cabin', 'hut', 'shed', 'garage', 'garages', 'roof', 'kiosk'): return 1
    if b in ('school', 'kindergarten', 'hospital', 'college', 'office', 'hotel'): return 3 if b != 'kindergarten' else 2
    if b in ('industrial', 'factory', 'warehouse', 'service'): return 2
    return 1

KIND = {'apartments': 'apt', 'residential': 'apt', 'house': 'house', 'detached': 'house', 'cabin': 'house', 'hut': 'house', 'shed': 'shed',
        'garages': 'gar', 'garage': 'gar', 'school': 'school', 'kindergarten': 'sad', 'college': 'school', 'retail': 'shop', 'commercial': 'shop',
        'industrial': 'ind', 'factory': 'ind', 'warehouse': 'ind', 'service': 'ind', 'hospital': 'hosp', 'roof': 'roof'}
ROADW = {'motorway': 16, 'trunk': 15, 'primary': 14, 'secondary': 12, 'tertiary': 10, 'unclassified': 7, 'residential': 7, 'living_street': 6,
         'service': 4.5, 'track': 3.5, 'pedestrian': 5, 'footway': 2.2, 'path': 1.6, 'cycleway': 2, 'steps': 2, 'primary_link': 8, 'secondary_link': 7, 'tertiary_link': 7}
AREA = {('landuse', 'allotments'): 'dacha', ('landuse', 'residential'): 'res', ('landuse', 'grass'): 'grass', ('landuse', 'meadow'): 'grass',
        ('landuse', 'forest'): 'wood', ('natural', 'wood'): 'wood', ('natural', 'scrub'): 'scrub', ('landuse', 'garages'): 'garzone',
        ('landuse', 'industrial'): 'indzone', ('landuse', 'farmland'): 'field', ('landuse', 'cemetery'): 'cem', ('leisure', 'park'): 'park',
        ('leisure', 'garden'): 'park', ('leisure', 'pitch'): 'pitch', ('leisure', 'playground'): 'play', ('amenity', 'parking'): 'park_lot',
        ('amenity', 'school'): 'schoolzone', ('amenity', 'kindergarten'): 'sadzone', ('natural', 'water'): 'water', ('landuse', 'reservoir'): 'water',
        ('landuse', 'construction'): 'build', ('landuse', 'brownfield'): 'waste'}

def addr(t):
    s, n = t.get('addr:street'), t.get('addr:housenumber')
    if not n: return None
    if s:
        s = s.replace('улица ', 'ул. ').replace('проспект ', 'пр. ').replace('переулок ', 'пер. ').replace('площадь ', 'пл. ')
        if not s.startswith(('ул.', 'пр.', 'пер.', 'пл.')) and ' улица' in s: s = 'ул. ' + s.replace(' улица', '')
        return f'{s}, {n}'
    return n

def main(inp, out):
    els = []
    for f in inp:
        try: els += json.load(open(f))['elements']
        except Exception as e: print('пропуск', f, e)
    tiles = {}
    def put(kind, obj, pts):
        xs, zs = pts[0::2], pts[1::2]; cx, cz = (min(xs) + max(xs)) / 2, (min(zs) + max(zs)) / 2
        key = f'{math.floor(cx / TILE)},{math.floor(cz / TILE)}'; tiles.setdefault(key, {}).setdefault(kind, []).append(obj)
    seen = set(); nb = nr = na = 0
    for e in els:
        if e['id'] in seen and e['type'] == 'way': continue
        seen.add(e['id']); t = e.get('tags', {})
        geoms = []
        if e['type'] == 'way' and 'geometry' in e: geoms = [e['geometry']]
        elif e['type'] == 'relation': geoms = [m['geometry'] for m in e.get('members', []) if m.get('role') == 'outer' and 'geometry' in m]
        for g in geoms:
            if len(g) < 2: continue
            p = flat(g)
            if 'building' in t and e['type'] == 'way':
                if len(g) < 4: continue
                b = {'p': p[:-2] if p[:2] == p[-2:] else p, 'l': levels(t, str(e['id'])), 'k': KIND.get(t.get('building'), 'yes')}
                a = addr(t); nm = t.get('name')
                if a: b['a'] = a
                if nm: b['n'] = nm
                if t.get('shop') or t.get('amenity'): b['k'] = 'shop' if t.get('shop') else b['k']
                put('b', b, b['p']); nb += 1
            elif 'highway' in t and e['type'] == 'way' and t['highway'] in ROADW:
                r = {'p': p, 'w': ROADW[t['highway']], 'k': t['highway']}
                if t.get('name'): r['n'] = t['name']
                if t.get('surface') in ('unpaved', 'dirt', 'ground', 'gravel', 'sand', 'grass') or t['highway'] == 'track': r['d'] = 1
                put('r', r, p); nr += 1
            elif 'railway' in t and t['railway'] in ('rail', 'tram', 'light_rail') and e['type'] == 'way':
                put('rail', {'p': p, 'k': t['railway']}, p)
            elif 'waterway' in t and e['type'] == 'way':
                put('r', {'p': p, 'w': 6 if t['waterway'] == 'river' else 2, 'k': 'water'}, p)
            else:
                for (k, v), kind in AREA.items():
                    if t.get(k) == v and len(g) >= 4:
                        a = {'p': p[:-2] if p[:2] == p[-2:] else p, 'k': kind}
                        if t.get('name'): a['n'] = t['name']
                        put('a', a, a['p']); na += 1; break
    data = {'origin': [LAT0, LON0], 'tile': TILE, 'credit': 'Данные © участники OpenStreetMap, ODbL', 'tiles': tiles}
    json.dump(data, open(out, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(f'зданий {nb}, дорог {nr}, зон {na}, тайлов {len(tiles)}, {os.path.getsize(out) // 1024} КБ')

if __name__ == '__main__':
    main(sys.argv[2:], sys.argv[1])
