"""Erzeugt Kreuzungspläne (MAPEM) zum Prüfen und die Beispielkreuzung für die Bilder.

tests/karten.txt: zufällige, normgerechte MAPEM mit dem erwarteten Ergebnis, für TelegrammTest.kt
android/app/src/androidTest/assets/kreuzung.txt: echte Kreuzung mit erfundenen Ampelphasen, für AnsichtenTest.kt
Aufruf aus dem Hauptordner: pip install pycrate; python3 tools/make_kreuzung.py
"""
import math, os, random
from pycrate_asn1dir import ITS_IS as I

MAP = I.MAPEM_PDU_Descriptions.MAPEM
SPAT = I.SPATEM_PDU_Descriptions.SPATEM
KOPF = bytes.fromhex(open('tests/cam.hex').read().strip())[:78]
ZU = ('_unk_004', b'\x12\x34\x56')
G = 111320.0


def rahmen(port, u, lat=None, lon=None):
    b = bytearray(KOPF)
    b[42:44] = (len(u) + 4).to_bytes(2, 'big')
    b[74:76] = port.to_bytes(2, 'big')
    if lat is not None:
        b[46] = 15 << 2  # Station am Straßenrand
        b[58:62] = round(lat * 1e7).to_bytes(4, 'big')
        b[62:66] = round(lon * 1e7).to_bytes(4, 'big')
        b[66:70] = bytes([0x80, 0, 0, 0])
    return (bytes(b) + u).hex()


def kopf(nr, s=1):
    return {'protocolVersion': 2, 'messageID': nr, 'stationID': s}


def knoten(x, y):
    for n, k in zip((10, 11, 12, 13, 14, 16), range(1, 7)):
        if all(-(1 << n - 1) <= v < 1 << n - 1 for v in (x, y)):
            return ('node-XY%d' % k, {'x': x, 'y': y})


def mapem(kreuzungen, **mehr):
    MAP.set_val({'header': kopf(5), 'map': {'msgIssueRevision': 1, 'intersections': kreuzungen, **mehr}})
    return MAP.to_uper()


# ---- Zufällige Pläne --------------------------------------------------------
R = random.Random(7)
J = lambda: R.random() < .5
ARTEN = [('vehicle', 8, 'FAHRZEUGE'), ('crosswalk', 16, 'FUSSGAENGER'), ('bikeLane', 16, 'RAD'), ('sidewalk', 16, 'FUSSGAENGER'),
         ('median', 16, 'SONSTIGE'), ('striping', 16, 'SONSTIGE'), ('trackedVehicle', 16, 'SCHIENE'), ('parking', 16, 'SONSTIGE')]
reg = lambda: [{'regionId': 77, 'regExtValue': ZU} for _ in range(R.randint(1, 3))]


def zusatz():
    a = {}
    if J(): a['localNode'] = ['stopLine', 'roundedCapStyleA'][:R.randint(1, 2)]
    if J(): a['disabled'] = ['doNotBlock']
    if J(): a['enabled'] = ['whiteLine', 'taperToLeft']
    if J(): a['data'] = [R.choice([('pathEndPointAngle', -20), ('laneCrownPointCenter', 3), ('laneAngle', 100),
                                   ('speedLimits', [{'type': 'vehicleMaxSpeed', 'speed': 694}])])]
    if J(): a['dWidth'] = -30
    if J(): a['dElevation'] = 12
    if J(): a['regional'] = reg()
    return a


def zufall():
    lat0, lon0 = R.uniform(47, 55), R.uniform(6, 15)
    la, lo = round(lat0 * 1e7), round(lon0 * 1e7)
    spuren, soll = [], []
    fertig = {}
    for nr in range(1, R.randint(2, 9)):
        t, laenge, art = R.choice(ARTEN)
        ein, aus = J(), J()
        s = {'laneID': nr, 'laneAttributes': {'directionalUse': (ein * 2 + aus, 2), 'sharedWith': (R.randrange(1024), 10),
                                              'laneType': (t, (R.randrange(1 << laenge), laenge))}}
        if J(): s['laneAttributes']['regional'] = {'regionId': 77, 'regExtValue': ZU}
        if J(): s['name'] = 'Spur %d' % nr
        if J(): s['ingressApproach'] = 3
        if J(): s['egressApproach'] = 4
        if J(): s['maneuvers'] = (R.randrange(4096), 12)
        if J(): s['overlays'] = [7, 8]
        if J(): s['regional'] = reg()
        if fertig and R.random() < .2:
            ref = R.choice(list(fertig))
            x, y = R.choice([(300, -350), (5000, -9000)])
            wahl = lambda v: ('small', v) if abs(v) <= 2047 else ('large', v)
            c = {'referenceLaneId': ref, 'offsetXaxis': wahl(x), 'offsetYaxis': wahl(y)}
            punkte = [(a + y / 100 / G, o + x / 100 / (G * math.cos(math.radians(a)))) for a, o in fertig[ref]]
            if R.random() < .3: c['rotateXY'] = 100; punkte = []
            s['nodeList'] = ('computed', c)
        else:
            a, o, liste, punkte = la / 1e7, lo / 1e7, [], []
            for _ in range(R.randint(2, 6)):
                if R.random() < .1:
                    a, o = round(a * 1e7 + 50) / 1e7, round(o * 1e7 - 50) / 1e7
                    k = {'delta': ('node-LatLon', {'lon': round(o * 1e7), 'lat': round(a * 1e7)})}
                else:
                    w = R.choice([500, 1000, 2000, 4000, 8000, 32000])
                    x, y = R.randint(-w, w), R.randint(-w, w)
                    k = {'delta': knoten(x, y)}
                    a, o = a + y / 100 / G, o + x / 100 / (G * math.cos(math.radians(a)))
                if J(): k['attributes'] = zusatz()
                liste.append(k); punkte.append((a, o))
            s['nodeList'] = ('nodes', liste)
            fertig[nr] = punkte
        ver = []
        if J():
            s['connectsTo'] = []
            for _ in range(R.randint(1, 4)):
                c = {'connectingLane': {'lane': R.randrange(256)}}
                if J(): c['connectingLane']['maneuver'] = (1, 12)
                if J(): c['remoteIntersection'] = {'id': 5, 'region': 9} if J() else {'id': 5}
                if J(): c['signalGroup'] = R.randrange(256)
                if J(): c['userClass'] = 1
                if J(): c['connectionID'] = 2
                s['connectsTo'].append(c)
                ver.append('%d>%s%s' % (c['connectingLane']['lane'], c.get('signalGroup', '-'), '!' if 'remoteIntersection' in c else ''))
        spuren.append(s)
        soll.append('%d:%s:%d%d:%d:%s:%s' % (nr, art, ein, aus, len(punkte),
                    '%.5f/%.5f' % punkte[-1] if punkte else '-', ','.join(ver)))
    k = {'id': {'id': R.randrange(65536)}, 'revision': 4, 'refPoint': {'lat': la, 'long': lo}, 'laneSet': spuren}
    region = 0
    if J(): region = k['id']['region'] = R.randrange(65536)
    if J(): k['name'] = 'Kreuzung'
    if J(): k['refPoint']['elevation'] = 5000
    if J(): k['refPoint']['regional'] = reg()
    if J(): k['laneWidth'] = 325
    if J(): k['speedLimits'] = [{'type': 'vehicleMaxSpeed', 'speed': 694}]
    if J(): k['regional'] = reg()
    return k, '%d;%s' % (region * 65536 + k['id']['id'], ';'.join(soll))


def pruefdaten():
    zeilen = []
    for _ in range(60):
        ks = [zufall() for _ in range(R.choice([1, 1, 1, 2]))]
        mehr = {}
        if J(): mehr['timeStamp'] = 5
        if J(): mehr['layerType'] = 'intersectionData'
        if J(): mehr['layerID'] = 12
        zeilen.append('|'.join(s for _, s in ks) + ' ' + rahmen(2003, mapem([k for k, _ in ks], **mehr)))
    open('tests/karten.txt', 'w').write('\n'.join(zeilen) + '\n')


# ---- Beispielkreuzung für die Bilder ---------------------------------------
# Denninger Straße / Vollmannstraße in München. Verlauf und Spuren stammen aus
# OpenStreetMap (© OpenStreetMap-Mitwirkende, ODbL), Ampelphasen und Nummern sind erfunden.
LAT, LON = 48.1474689, 11.6283176
BREITE = 3.0
# Je Arm im Uhrzeigersinn: Straßenmitte in Metern (Ost, Nord), Überweg und Haltelinie als
# Abstand von der Mitte, Spuren zur Kreuzung hin von links nach rechts gesehen.
ARME = [
    ([(1.2, 11.0), (2.6, 23.3), (7.2, 68.6)], 11.1, 14.5, ['L', 'GR']),          # Vollmannstraße, Norden
    ([(8.7, -2.3), (16.6, -4.4), (57.2, -16.4)], 9.0, 12.5, ['L', 'G', 'R']),    # Denninger Straße, Osten
    ([(-1.4, -11.6), (-2.6, -21.9), (-5.8, -51.5)], 11.6, 15.0, ['L', 'GR']),    # Weltenburger Straße, Süden
    ([(-7.4, 2.0), (-16.7, 4.4), (-40.0, 10.6), (-57.3, 15.7)], 7.7, 11.5, ['L', 'G', 'R']),  # Denninger Straße, Westen
]


def stelle(mitte, abstand):
    """Punkt der Straßenmitte in diesem Abstand und Richtung nach außen"""
    p, rest = (0.0, 0.0), abstand
    for q in mitte:
        l = math.dist(p, q)
        r = ((q[0] - p[0]) / l, (q[1] - p[1]) / l)
        if rest <= l or q is mitte[-1]:
            return (p[0] + r[0] * rest, p[1] + r[1] * rest), r
        p, rest = q, rest - l


def beispiel():
    spuren = []

    def spur(art, orte, ein, aus):
        cm = [(round(x * 100), round(y * 100)) for x, y in orte]
        k = [cm[0]] + [(b[0] - a[0], b[1] - a[1]) for a, b in zip(cm, cm[1:])]
        spuren.append({'laneID': len(spuren) + 1, 'laneAttributes': {'directionalUse': (ein * 2 + aus, 2), 'sharedWith': (0, 10),
                       'laneType': (art, (0, 8 if art == 'vehicle' else 16))},
                       'nodeList': ('nodes', [{'delta': knoten(*q)} for q in k])})
        return len(spuren)

    def quer(mitte, abstand, seitlich):
        (x, y), r = stelle(mitte, abstand)
        return x + r[1] * seitlich, y - r[0] * seitlich   # nach außen gesehen rechts

    ein, aus = [], []
    for mitte, weg, halt, plan in ARME:
        halb = (len(plan) + 1) * BREITE / 2
        entlang = [halt, 25, 40, 50]
        # Rechtsverkehr: nach außen gesehen kommt man links herein und fährt rechts hinaus
        innen = -halb + len(plan) * BREITE - BREITE / 2
        ein.append([spur('vehicle', [quer(mitte, a, innen - k * BREITE) for a in entlang], 1, 0) for k in range(len(plan))])
        aus.append(spur('vehicle', [quer(mitte, a, halb - BREITE / 2) for a in entlang], 0, 1))
    for n, (_, _, _, plan) in enumerate(ARME):
        g = 1 if n % 2 == 0 else 3      # Nord-Süd: 1, links 2. Ost-West: 3, links 4
        ziel = {'L': (aus[(n + 1) % 4], g + 1), 'G': (aus[(n + 2) % 4], g), 'R': (aus[(n + 3) % 4], g)}
        for nr, wohin in zip(ein[n], plan):
            spuren[nr - 1]['connectsTo'] = [{'connectingLane': {'lane': ziel[w][0]}, 'signalGroup': ziel[w][1]} for w in wohin]
    for n, (mitte, weg, _, plan) in enumerate(ARME):
        halb = (len(plan) + 1) * BREITE / 2
        k = spur('crosswalk', [quer(mitte, weg, -halb), quer(mitte, weg, halb)], 1, 1)
        spuren[k - 1]['connectsTo'] = [{'connectingLane': {'lane': k}, 'signalGroup': 5 if n % 2 == 0 else 6}]
    m = mapem([{'name': 'Denninger Str.', 'id': {'region': 49, 'id': 1234}, 'revision': 1,
                'refPoint': {'lat': round(LAT * 1e7), 'long': round(LON * 1e7)}, 'laneSet': spuren}])
    rot, gruen, gelb = 'stop-And-Remain', 'permissive-Movement-Allowed', 'permissive-clearance'
    zustand = {1: rot, 2: rot, 3: gruen, 4: rot, 5: gruen, 6: rot}
    SPAT.set_val({'header': kopf(4), 'spat': {'intersections': [{'id': {'region': 49, 'id': 1234}, 'revision': 1, 'status': (0, 16),
        'states': [{'signalGroup': g, 'state-time-speed': [{'eventState': z}]} for g, z in zustand.items()]}]}})
    s = SPAT.to_uper()
    d = 'android/app/src/androidTest/assets'
    os.makedirs(d, exist_ok=True)
    open(d + '/kreuzung.txt', 'w').write(rahmen(2003, m, LAT, LON) + '\n' + rahmen(2004, s, LAT, LON) + '\n')


pruefdaten()
beispiel()
