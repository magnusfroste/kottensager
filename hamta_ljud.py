import json, os, urllib.request

D = "/opt/data/projects/skolappar-next/kottensager/public/ljud"
os.makedirs(D, exist_ok=True)

FILES = {
 "w-red":"baed4f70f251d73b42fdabacbfefb685","w-blue":"0e5dce2e08b852b5704ac60248efae7e",
 "w-green":"df4fddd51a55dc888b525ded6af63f0a","w-yellow":"4bf12561fc3552bd2863a59ca3b5c5ab",
 "w-black":"2938ab6daf8d002325152e8c158b2399","w-apple":"7c98877f57e05dbb3fe1e31378cb015c",
 "w-banana":"0adc5331d81314645f0ccd83baaa60e1","w-egg":"bbf95d9fe0bcd6db2ba0cdfb70642895",
 "w-bread":"b8dc7eeabc90fe420adbd870b40a8ca7","w-milk":"aa5447c8ab62e63293a42f3825ac6f53",
 "w-two":"114b2d918d598ee305898fdadf392c58","w-three":"21f43e6413d450ad768b31f08e27bf88",
 "w-five":"2a7503fd9775fb12b64f2ee2ecf7dde1","w-seven":"3686e86dc49feed5569ca22a19c7e3d1",
 "w-nine":"f8b00e45d629fe29289042bab236c5b9",
 "l1":"8b5dcd0552db336c4aa997becc2d1608","l2":"08b09b4cb5ddcec3b41e8340d435aef7",
 "l3":"25299936e8e1a6274debeb133429c54a",
 "k1":"8a63c46aaa7764a08a1d0e1bc491b85e","k2":"4db7ffe8917fad9b590c4ce2301a7e58",
 "k3":"133842d1876dc9bc68695107833f687f","slut":"8ae17e0a1fc86333010970e6142d9074",
 "fel1":"8c0e789edd52db7b1838a5ace0317298",
 "s-red":"517363a3da3c8b44ae562d7de498b75e","s-blue":"b497931761bc59ff42b92465705858d4",
 "s-green":"3151eeddfeb7b06a86f9cfbb667e24c3","s-yellow":"d970a0c48e017e205887c0a867310b5a",
 "s-black":"dedea6284fe900b3c4e16c8bc6e55030","s-apple":"067939e56530cccfdc710f75252550e5",
 "s-banana":"38f55dde18a7599cda25dd266f8a8a04","s-egg":"51f2c58db4cf8c1557c367cddf3464f0",
 "s-bread":"c5dc8bbf596e81b36c4a27030a72d04e","s-milk":"6a3d60eef24e09f579e5a3be068b12cc",
 "s-two":"b79f81515d80e6f1dd08b9de38e9c1e1","s-three":"40c5ef512b39676dfcf9311fc8162958",
 "s-five":"9c3e25246adf09bd43a1f5b9c98c7eda","s-seven":"2a2f5027ccabf1d6695486c754499ddf",
 "s-nine":"4b73dfcd3bf49a46c9c41e6af1a2f1cc",
}

for k, h in FILES.items():
    p = os.path.join(D, k + ".mp3")
    urllib.request.urlretrieve("https://api.shipholm.com/voice/%s.mp3" % h, p)
    assert os.path.getsize(p) > 4000, k

ORD = {"red":"röd","blue":"blå","green":"grön","yellow":"gul","black":"svart",
       "apple":"äpple","banana":"banan","egg":"ägg","bread":"bröd","milk":"mjölk",
       "two":"två","three":"tre","five":"fem","seven":"sju","nine":"nio"}
lines = {}
for w, sv in ORD.items():
    lines[w] = "w-" + w
    lines["Ja! %s betyder %s." % (w, sv)] = "s-" + w
lines["Nivå ett. Färger. Lyssna på ordet och tryck på rätt färg."] = "l1"
lines["Nivå två. Mat. Lyssna på ordet och tryck på rätt bild."] = "l2"
lines["Nivå tre. Tal. Räkna prickarna och tryck på rätt bild."] = "l3"
lines["Nivå ett är klar!"] = "k1"
lines["Nivå två är klar!"] = "k2"
lines["Nivå tre är klar!"] = "k3"
lines["Alla nivåer är klara! Du kan engelska ord."] = "slut"
lines["Inte den. Lyssna igen."] = "fel1"

with open(os.path.join(D, "lines.js"), "w", encoding="utf-8") as f:
    f.write("window.__ROST = " + json.dumps(lines, ensure_ascii=False, indent=1) + ";\n")
print("filer:", len(FILES), "nycklar:", len(lines))
