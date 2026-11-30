#!/usr/bin/env python3
"""Kopiert Kopfbereich (Header/Navigation) und Fussbereich (Footer, mobile Leiste)
von index.html in alle Unterseiten.

So muss man Menü und Footer nur in index.html ändern und danach ausführen:

    python3 tools/seiten-aktualisieren.py

In den Unterseiten wird alles zwischen <!-- KOPF --> ... <!-- /KOPF --> und
<!-- FUSS --> ... <!-- /FUSS --> ersetzt. Links wie href="#kontakt" werden
dabei zu href="index.html#kontakt", damit sie von der Unterseite aus funktionieren.
"""
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
UNTERSEITEN = ["ueber-uns.html", "geschichte.html", "team.html", "rundgang.html"]


def ausschnitt(text, start, ende):
    i = text.index(start)
    j = text.index(ende, i) + len(ende)
    return text[i:j]


AKTIV = "px-3.5 py-2 text-sm font-bold text-black border-b-2 border-brand-yellow bg-neutral-50 rounded-t-md transition"
NORMAL = "px-3.5 py-2 text-sm font-semibold text-slate-700 hover:text-black hover:bg-slate-50 rounded-md transition"


def links_anpassen(html):
    html = html.replace(AKTIV, NORMAL)  # „Startseite“ auf Unterseiten nicht hervorheben
    return re.sub(r'href="#', 'href="index.html#', html)


index = (ROOT / "index.html").read_text(encoding="utf-8")
kopf = links_anpassen(ausschnitt(index, "<header", "</header>"))
# Footer bis und mit Script-Einbindung (ohne Referenz-Galerie)
fuss_start = index.index("  <!-- 7. FOOTER")
fuss_start = index.rindex("  <!-- ====", 0, fuss_start)
fuss_ende = index.index("</body>")
fuss = links_anpassen(index[fuss_start:fuss_ende].rstrip() + "\n")

for name in UNTERSEITEN:
    pfad = ROOT / name
    seite = pfad.read_text(encoding="utf-8")
    seite = re.sub(r"<!-- KOPF -->.*?<!-- /KOPF -->",
                   lambda m: "<!-- KOPF -->\n  " + kopf + "\n  <!-- /KOPF -->", seite, flags=re.S)
    seite = re.sub(r"<!-- FUSS -->.*?<!-- /FUSS -->",
                   lambda m: "<!-- FUSS -->\n" + fuss + "  <!-- /FUSS -->", seite, flags=re.S)
    pfad.write_text(seite, encoding="utf-8")
    print("aktualisiert:", name)
