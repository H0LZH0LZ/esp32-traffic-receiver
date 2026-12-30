"""Erzeugt Kreuzungspläne (MAPEM) zum Prüfen und eine Beispielkreuzung für die Bilder.

tests/karten.txt: zufällige, normgerechte MAPEM mit dem erwarteten Ergebnis, für TelegrammTest.kt
android/app/src/androidTest/assets/kreuzung.txt: erfundene Kreuzung mit Ampelphasen, für AnsichtenTest.kt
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
LAT, LON, DREH = 48.13150, 11.54950, 0.0  # Theresienwiese in München, dort ist Platz


def beispiel():
    spuren, nr = [], 0
    arme = [0, 90, 180, 270]            # Nord, Ost, Süd, West
    ein, aus = {}, {}

    def punkte(arm, seitlich, laenge=60, start=11):
        w = math.radians(arm + DREH)
        # nach außen: (sin, cos), rechts davon: (cos, -sin)
        p = [(start * math.sin(w) + seitlich * math.cos(w), start * math.cos(w) - seitlich * math.sin(w)),
             (laenge * math.sin(w) + seitlich * math.cos(w), laenge * math.cos(w) - seitlich * math.sin(w))]
        cm = [(round(x * 100), round(y * 100)) for x, y in p]
        return [cm[0], (cm[1][0] - cm[0][0], cm[1][1] - cm[0][1])]

    def spur(art, p, e, a):
        nonlocal nr
        nr += 1
        spuren.append({'laneID': nr, 'laneAttributes': {'directionalUse': (e * 2 + a, 2), 'sharedWith': (0, 10),
                       'laneType': (art, (0, 8 if art == 'vehicle' else 16))},
                       'nodeList': ('nodes', [{'delta': knoten(*q)} for q in p])})
        return nr

    for n, arm in enumerate(arme):
        # von außen gesehen fährt man auf der rechten Seite hinein, das ist nach außen blickend links
        ein[n] = [spur('vehicle', punkte(arm, -1.75), 1, 0), spur('vehicle', punkte(arm, -5.25), 1, 0)]
        aus[n] = [spur('vehicle', punkte(arm, 1.75), 0, 1), spur('vehicle', punkte(arm, 5.25), 0, 1)]
    for n in range(4):
        gerade, links, rechts = aus[(n + 2) % 4][1], aus[(n + 1) % 4][0], aus[(n + 3) % 4][1]
        g = 1 if n % 2 == 0 else 3      # Nord-Süd: Gruppe 1, links 2; Ost-West: 3 und 4
        spuren[ein[n][0] - 1]['connectsTo'] = [{'connectingLane': {'lane': links}, 'signalGroup': g + 1}]
        spuren[ein[n][1] - 1]['connectsTo'] = [{'connectingLane': {'lane': gerade}, 'signalGroup': g},
                                              {'connectingLane': {'lane': rechts}, 'signalGroup': g}]
    for n, arm in enumerate(arme):      # Fußgängerüberwege
        w = math.radians(arm + DREH)
        q = lambda s: (round(100 * (8.5 * math.sin(w) + s * math.cos(w))), round(100 * (8.5 * math.cos(w) - s * math.sin(w))))
        a, b = q(-7.5), q(7.5)
        k = spur('crosswalk', [a, (b[0] - a[0], b[1] - a[1])], 1, 1)
        spuren[k - 1]['connectsTo'] = [{'connectingLane': {'lane': k}, 'signalGroup': 5 if n % 2 == 0 else 6}]
    m = mapem([{'name': 'Beispielkreuzung', 'id': {'region': 49, 'id': 1234}, 'revision': 1,
                'refPoint': {'lat': round(LAT * 1e7), 'long': round(LON * 1e7)}, 'laneSet': spuren}])
    rot, gruen, gelb = 'stop-And-Remain', 'permissive-Movement-Allowed', 'permissive-clearance'
    zustand = {1: gruen, 2: rot, 3: rot, 4: rot, 5: rot, 6: gruen}
    SPAT.set_val({'header': kopf(4), 'spat': {'intersections': [{'id': {'region': 49, 'id': 1234}, 'revision': 1, 'status': (0, 16),
        'states': [{'signalGroup': g, 'state-time-speed': [{'eventState': z}]} for g, z in zustand.items()]}]}})
    s = SPAT.to_uper()
    d = 'android/app/src/androidTest/assets'
    os.makedirs(d, exist_ok=True)
    open(d + '/kreuzung.txt', 'w').write(rahmen(2003, m, LAT, LON) + '\n' + rahmen(2004, s, LAT, LON) + '\n')


pruefdaten()
beispiel()
