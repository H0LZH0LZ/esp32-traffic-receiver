"""Erzeugt tests/nachrichten.txt: normgerechte DENM und SPATEM für TelegrammTest.kt.

Aufruf aus dem Hauptordner: pip install pycrate; python3 tools/make_nachrichten.py
Jede Zeile: Typ, erwartetes Ergebnis, Funkpaket. Alle Nachrichten sind erfunden,
die zweite Hälfte steckt in einem nachgebauten Unterschriftsumschlag.
"""
from pycrate_asn1dir import ITS_DENM_3 as D, ITS_IS as I
X=[getattr(D,m) for m in dir(D) if m.startswith('DENM')][0].DENM
S=[getattr(I,m) for m in dir(I) if 'SPATEM' in m][0].SPATEM
K=open('tests/cam.hex').read().strip()
def rahmen(port,u):
    b=bytearray(bytes.fromhex(K)[:78]); b[42:44]=(len(u)+4).to_bytes(2,'big'); b[74:76]=port.to_bytes(2,'big'); return (bytes(b)+u).hex()
def denm(cause,sub,sit=True,loc=True,linked=False,term=None,rel=False,val=None,ti=None):
    m={'actionID':{'originatingStationID':1,'sequenceNumber':7},'detectionTime':700000000000,'referenceTime':700000000100,
       'eventPosition':{'latitude':481370000,'longitude':115750000,'positionConfidenceEllipse':{'semiMajorConfidence':4095,'semiMinorConfidence':4095,'semiMajorOrientation':3601},'altitude':{'altitudeValue':800001,'altitudeConfidence':'unavailable'}},'stationType':15}
    if term: m['termination']=term
    if rel: m['relevanceDistance']='lessThan1000m'; m['relevanceTrafficDirection']='upstreamTraffic'
    if val is not None: m['validityDuration']=val
    if ti: m['transmissionInterval']=ti
    d={'management':m}
    if sit:
        d['situation']={'informationQuality':5,'eventType':{'causeCode':cause,'subCauseCode':sub}}
        if linked: d['situation']['linkedCause']={'causeCode':6,'subCauseCode':0}
    if loc: d['location']={'traces':[[{'pathPosition':{'deltaLatitude':10,'deltaLongitude':10,'deltaAltitude':0}}]]}
    X.set_val({'header':{'protocolVersion':2,'messageID':1,'stationID':1},'denm':d}); return X.to_uper()
def spat(state,name=None,iname=None,mname=None,ts=False,moy=False,region=False,lanes=False,timing=False,sg=3):
    i={'id':{'id':1234},'revision':1,'status':(0,16),'states':[]}
    if region: i['id']['region']=49
    if iname: i['name']=iname
    if moy: i['moy']=1000; i['timeStamp']=2000
    if lanes: i['enabledLanes']=[1,2]
    ev={'eventState':state}
    if timing: ev['timing']={'minEndTime':1200,'maxEndTime':1300}
    ms={'signalGroup':sg,'state-time-speed':[ev]}
    if mname: ms['movementName']=mname
    i['states']=[ms]; sp={'intersections':[i]}
    if name: sp['name']=name
    if ts: sp['timeStamp']=1000
    S.set_val({'header':{'protocolVersion':2,'messageID':4,'stationID':1},'spat':sp}); return S.to_uper()
v=[]
for a in [dict(cause=3,sub=4),dict(cause=94,sub=2,linked=True),dict(cause=27,sub=0,loc=False),dict(cause=95,sub=1,rel=True,val=120,ti=1000),dict(cause=10,sub=0,term='isCancellation'),dict(cause=0,sub=0,sit=False)]:
    v.append(('DENM',f"{a['cause']}/{a['sub']}" if a.get('sit',True) else 'null',rahmen(2002,denm(**a))))
for st,e in [('stop-And-Remain','RED'),('pre-Movement','RED_YELLOW'),('permissive-Movement-Allowed','GREEN'),('protected-Movement-Allowed','GREEN'),('permissive-clearance','YELLOW'),('protected-clearance','YELLOW'),('dark','UNKNOWN')]:
    v.append(('SPATEM',e,rahmen(2004,spat(st))))
v.append(('SPATEM','GREEN',rahmen(2004,spat('protected-Movement-Allowed',name='Kreuzung',iname='Marienplatz',mname='Nord',ts=True,moy=True,region=True,lanes=True,timing=True))))
v.append(('SPATEM','RED',rahmen(2004,spat('stop-And-Remain',iname='K12',moy=True,timing=True))))

import random; random.seed(5)
NAM=['unavailable','dark','stop-Then-Proceed','stop-And-Remain','pre-Movement','permissive-Movement-Allowed','protected-Movement-Allowed','permissive-clearance','protected-clearance','caution-Conflicting-Traffic']
FAR=['UNKNOWN']*3+['RED','RED_YELLOW','GREEN','GREEN','YELLOW','YELLOW','UNKNOWN']
J=lambda: random.random()<.5
def ev(z):
    e={'eventState':NAM[z]}
    if J():
        t={'minEndTime':random.randrange(36002)}
        for k in('startTime','maxEndTime','likelyTime','nextTime'):
            if J(): t[k]=random.randrange(36002)
        if J(): t['confidence']=random.randrange(16)
        e['timing']=t
    if J():
        e['speeds']=[]
        for _ in range(random.randint(1,3)):
            a={'type':random.choice(['none','greenwave','ecoDrive','transit'])}
            if J(): a['speed']=random.randrange(501)
            if J(): a['confidence']='prec1ms'
            if J(): a['distance']=random.randrange(10001)
            if J(): a['class']=random.randrange(256)
            e['speeds'].append(a)
    return e
def zufall(zz):
    st=[]
    for n,z in enumerate(zz):
        m={'signalGroup':n+1,'state-time-speed':[ev(z)]+[ev(random.randrange(10)) for _ in range(random.randrange(3))]}
        if J(): m['movementName']='Spur %d'%n
        if J():
            c={'connectionID':n}
            if J(): c['queueLength']=5
            if J(): c['availableStorageLength']=9
            if J(): c['waitOnStop']=True
            if J(): c['pedBicycleDetect']=False
            m['maneuverAssistList']=[c]
        st.append(m)
    i={'id':{'id':9},'revision':3,'status':(5,16),'states':st}
    if J(): i['moy']=5
    if J(): i['timeStamp']=5
    if J(): i['name']='Kreuzung'
    S.set_val({'header':{'protocolVersion':2,'messageID':4,'stationID':1},'spat':{'intersections':[i]}}); return S.to_uper()
for k in range(40):
    n=random.randint(1,8); zz=[random.choice([3,3,5,6,4,7])]*n if k%2 else [random.choice([3,4,5,6,7,8]) for _ in range(n)]
    if k%10==9: zz[-1]=0
    f={FAR[z] for z in zz}; soll='UNKNOWN' if 'UNKNOWN' in f else f.pop() if len(f)==1 else 'MIXED'
    v.append(('SPATEM',soll,rahmen(2004,zufall(zz))))
# dieselben noch einmal mit Unterschriftsumschlag
def um(x):
    b=bytes.fromhex(x); g=b[38:]; L=len(g); l=bytes([L]) if L<128 else bytes([0x81,L]) if L<256 else bytes([0x82,L>>8,L&255])
    return (b[:34]+b'\x12'+b[35:38]+bytes.fromhex('038100400380')+l+g+bytes(range(1,90))).hex()
v+=[(a,s_,um(x)) for a,s_,x in v if len(x)<800]
open('tests/nachrichten.txt','w').write('\n'.join(' '.join(x) for x in v)+'\n'); print(len(v))
