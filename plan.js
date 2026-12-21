// Plan für das Berufliche Gymnasium Wirtschaft. Jede Zeile ist eine editierbare Einheit.
// MMDD | Material | Minuten | Bereich | Lernziel | konkreter Arbeitsauftrag
const materials = {
  B:['BRC','brc-lernwelt','BRC Lernwelt'],
  L:['BRC','BRC','Beschaffung & Lager'],
  M:['Mathe','mathe-vorabi','Mathe Vorabi'],
  S:['Mathe','mathe','Statistik & Binomialverteilung'],
  N:['Mathe','mathe-klausur2','Normalverteilung & Intervalle'],
  I:['BIN','informatik-php','PHP Lernwerkstatt'],
  H:['BIN','Informatik','Web & Algorithmen'],
  V:['VWL','VWL','Inflation & EZB'],
  G:['VWL','vwl-geldpolitik','Geldpolitik']
}
const linksFor = s=>Object.keys(materials).filter(k=>materials[k][0]===s)
const subjectNames = {BRC:'Betriebswirtschaft mit Rechnungswesen und Controlling',Mathe:'Mathematik',BIN:'Berufliche Informatik',VWL:'Volkswirtschaft'}
const areas = {
 BRC:['Grundlagen & Klausurtechnik','Strategisches Marketing','Rationalisierung, Investition & Controlling','Beschaffung & Personal'],
 Mathe:['Prüfungstraining','Analysis','Matrizen & Vektoren','Stochastik'],
 BIN:['Prüfungstraining','Web & Formulare','Algorithmen & PHP'],
 VWL:['Prüfungsgespräch','Wohlstand sichern','Ökologie & Umweltpolitik','Staatsfinanzen','Geldpolitik','Außenhandel']
}
const blocks=`
1221|B|40|2|Bilanz lesen|Nimm eine Bilanz aus Band 3, S. 230 ff. Ordne Anlage- und Umlaufvermögen zu. Berechne Eigenkapitalquote und Anlagendeckung II und deute beide im Zeitvergleich.
1222|M|45|1|Analysis-Check|Löse ohne Hilfen eine Vorabi-Teilaufgabe zu Kosten und Gewinn. Notiere getrennt, was beim Ansatz, Ableiten und Interpretieren noch unsicher ist.
1223|V|30|5|Handel verstehen|Vergleiche die Handelsinteressen eines Exporteurs, eines Haushalts und eines heimischen Produzenten. Erkläre an einem Importprodukt zwei Folgen für die Nachhaltigkeit.
1228|I|35|1|Vom Browser zum Server|Zeichne den Weg einer Formulareingabe vom Browser zum Server und zurück. Erkläre, wo HTML und PHP verarbeitet werden und was der Browser als Antwort erhält.
1229|B|40|0|Deckungsbeitrag|Preis 48 €, variable Stückkosten 30 €, Fixkosten 9.000 €. Ermittle Stück-DB, Gewinnschwelle und Gewinn bei 650 Stück. Prüfe mit der Gesamtkostenfunktion.
1230|S|40|3|Bedingte Wahrscheinlichkeit|Von 200 Teilen stammen 80 aus Werk A. 4 Teile aus A und 6 aus B sind defekt. Fülle eine Vierfeldertafel, vergleiche P(A gegeben Defekt) mit P(A) und prüfe Unabhängigkeit.
0104|B|45|2|Bilanz und GuV|Vergleiche zwei Geschäftsjahre aus Band 3, S. 259 ff. Berechne Liquidität, Verschuldungsgrad sowie Eigenkapital-, Gesamtkapital- und Umsatzrentabilität. Notiere zwei Grenzen des Vergleichs.
0105|M|50|1|Grenzkosten & Gewinn|Modelliere K(x)=0,01x³−0,6x²+18x+200 bei p=24 und 0≤x≤80. Bestimme das Gewinnmaximum inklusive Randprüfung und erkläre die Bedeutung der Grenzkosten.
0106|I|45|2|EVA und Struktogramm|Entwirf eine Rabattberechnung mit 10 % ab 100 €. Kennzeichne Eingabe, Verarbeitung und Ausgabe. Zeichne einen PAP und ein Struktogramm. Teste 99,99 €, 100 € und 101 €.
0107|V|45|5|Kostenvorteile|Land A braucht für ein Rad 4 und ein Hemd 2 Stunden, B braucht 6 bzw. 6. Bestimme absolute und komparative Vorteile. Begründe ein für beide Seiten günstiges Tauschverhältnis.
0109|B|45|0|Die Aktiengesellschaft|Erstelle zu LS 6.1 eine Mindmap aus Sicht eines Aktionärs. Ordne Vorstand, Aufsichtsrat und Hauptversammlung je zwei Zuständigkeiten zu. Entwirf eine Tagesordnung.
0109|M|40|2|Materialverflechtung|Bearbeite die erste Aufgabe zur Materialverflechtung. Zeichne den Gozinto-Graphen, beschrifte Zeilen und Spalten und kontrolliere einen Eintrag des Matrixprodukts per Hand.
0111|B|35|0|Hauptversammlung|Spiele die Entscheidung über Gewinnverwendung durch. Trenne Vorschlag, Beschluss und Kontrolle und überprüfe deine Mindmap an LS 6.1.
0112|H|40|1|HTML-Formulare|Baue ein Bestellformular mit Pflichtfeld, Auswahl und Mengenfeld. Erkläre name, action und method. Ordne die Felder mit einem einfachen CSS Grid an.
0113|V|45|5|Zölle und Freihandel|Vergleiche Zoll, Quote und Freihandel in einer Matrix. Beurteile Gewinner und Verlierer aus Sicht von Verbrauchern, Unternehmen und Staat. Schließe mit einem Gesamturteil.
0114|B|45|2|Controlling|Unterscheide strategisches und operatives Controlling. Für Sollkosten 80.000 € und Istkosten 86.000 € berechne die absolute und relative Abweichung. Formuliere zwei Gegenmaßnahmen.
0115|M|45|1|Funktionssynthese|Bestimme eine kubische Funktion durch f(0)=2, f(2)=6, f′(2)=0 und f″(1)=0. Stelle das LGS auf, löse es mit Gauß und prüfe alle Bedingungen.
0116|V|40|5|WTO & Wechselkurse|Erläutere Meistbegünstigung und Inländerbehandlung an einem Handelskonflikt. Ein Euro steigt von 1,05 auf 1,15 Dollar. Rechne den Preis eines 230-Dollar-Imports vorher und nachher aus.
0116|I|40|1|GET oder POST?|Vergleiche Suche und Bestellung. Wähle je eine Methode und begründe Sichtbarkeit, Wiederholbarkeit und Zweck. Erkläre, weshalb POST allein keine Verschlüsselung ist.
0118|B|45|2|Balanced Scorecard|Entwirf für einen Onlinehändler je ein Ziel, eine Kennzahl, einen Zielwert und eine Maßnahme pro Perspektive. Verbinde die vier Perspektiven durch eine Ursache-Wirkungs-Kette.
0119|B|35|2|BSC prüfen|Prüfe deine Balanced Scorecard auf Messbarkeit und Zielkonflikte. Erkläre an einer Maßnahme den PDCA-Zyklus. Halte die überarbeitete Fassung auf einer Seite fest.
0120|V|45|5|Wechselkurssysteme|Zeichne den Devisenmarkt bei steigender Exportnachfrage. Erkläre flexible und feste Wechselkurse, Intervention und Folgen einer Aufwertung für Handel und Preise.
0121|B|50|2|EBIT und EBITDA|Leite aus einer vorstrukturierten GuV EBIT, EBITDA und EBIT-Marge ab. Erkläre an zwei Firmen mit unterschiedlichen Abschreibungen, warum die Kennzahlen verschiedene Aussagen erlauben.
0122|N|45|3|Normalverteilung|Skizziere die Dichte für μ=500 und σ=8. Ermittle P(490≤X≤510) und das 95%-Quantil mit deinem Rechner. Erkläre den Unterschied zwischen Dichte und Wahrscheinlichkeit.
0123|B|75|2|Probeklausur LG 6|Bearbeite einen Controllingfall aus LS 6 ohne Notizen. Plane 25 Minuten für Kennzahlen, 25 für die BSC und 15 für ein Gesamturteil ein. Korrigiere in den letzten 10 Minuten.
0123|I|35|2|PHP-Sequenzen|Lies Stückzahl und Nettopreis aus einem Formular ein. Prüfe die Eingaben, berechne den Bruttowert und gib ihn formatiert aus. Kommentiere jede Zuweisung.
0125|B|30|2|LG 6 wiederholen|Löse die zwei schwierigsten Teilaufgaben vom Samstag erneut. Sage die Kennzahlenformeln und die Aufgaben der AG-Organe frei auf. Keine neuen Inhalte vor der Klausur.
0127|V|60|5|Klausurtraining Handel|Löse einen Fall zu Zoll und Wechselkurs in 35 Minuten. Erstelle eine Kausalkette zur Exportnachfrage und ein kurzes Positionspapier. Prüfe anschließend Fachbegriffe und Rechenrichtung.
0128|V|25|5|Wechselkurs-Check|Erkläre die Wirkung einer Euro-Abwertung ohne Unterlagen. Löse je eine Umrechnung in beide Richtungen und wiederhole zwei WTO-Prinzipien.
0130|I|60|2|Verzweigungen|Programmiere drei Rabattstufen mit if, elseif und else. Nutze switch für eine Versandart. Teste Grenzfälle und schreibe aus dem Code ein Struktogramm.
0130|M|45|2|Leontief-Modell|Stelle aus der Vorabi-Aufgabe die Gleichung x=Ax+y auf. Berechne die Produktion zur Endnachfrage mit der inversen Matrix und prüfe durch Einsetzen.
0208|I|50|2|PAP in PHP übersetzen|Wähle einen verzweigten PAP aus der Lernwerkstatt. Schreibe ohne Vorlage PHP, vergleiche anschließend mit der Lösung und dokumentiere drei Testfälle.
0209|B|55|1|Markt & SWOT|Berechne Marktanteil und Marktsättigung. Vergleiche das Produktprogramm einer AG mit einem Wettbewerber per Benchmarking. Leite aus einer SWOT zwei messbare Ziele ab. Band 2, S. 27–33 und 73–76.
0210|I|45|0|Vorabi-Generalprobe|Bearbeite einen Formularfall unter Zeitdruck. Liefere EVA, Struktogramm und PHP mit zweifacher Auswahl. Prüfe Datentypen, Grenzwerte und Ausgaben.
0212|V|45|5|Zahlungsbilanz|Ordne Warenexport, Import einer Dienstleistung, Zinsen und einen Wertpapierkauf den Teilbilanzen zu. Erkläre, wie Leistungsbilanz und Kapitalbilanz zusammenhängen.
0213|B|45|1|Positionierung|Zeichne eine Positionierungskarte und beurteile das Sortiment. Leite aus Digitalisierung, Internationalisierung und Nachhaltigkeit je eine Chance und ein Risiko ab. Band 2, S. 21–26.
0213|M|55|1|Wachstumsmodelle|Vergleiche exponentielles, begrenztes und logistisches Wachstum für einen Produktabsatz. Überprüfe eine Lösungsfunktion in der Differentialgleichung und deute die Sättigungsgrenze.
0215|B|55|1|Ansoff und Segmente|Ordne vier Wachstumsoptionen in die Produkt-Markt-Matrix ein. Segmentiere einen Markt anhand dreier Kriterien und begründe die Zielgruppe für eine AG. Band 2, S. 65–72.
0215|V|30|5|Handelsungleichgewichte|Erkläre einen dauerhaften Leistungsbilanzüberschuss aus zwei Perspektiven. Formuliere eine Gegenmaßnahme und entkräfte einen Einwand.
0216|B|60|1|Produktpolitik|Vergleiche Innovation, Variation, Differenzierung und Elimination. Entwirf für ein smartes Produkt den Weg von der Idee zur Gestaltung. Begründe Markenstrategie, Garantie und Kundendienst. Band 2, S. 93–99, 318 f. und 407 ff.
0217|V|55|1|Wohlstand und BIP|Ordne Entstehungs-, Verwendungs- und Verteilungsrechnung. Unterscheide reales und nominales BIP anhand einer Preisänderung. Vergleiche das BIP mit zwei weiteren Wohlstandsindikatoren.
0218|I|45|0|Vorabi auswerten|Rekonstruiere zwei schwierige Aufgabenteile aus dem Gedächtnis. Vergleiche mit deinen Kursunterlagen und löse einen vergleichbaren Fall mit neuen Eingaben.
0219|V|45|1|Konjunktur erklären|Ordne Früh-, Präsenz- und Spätindikatoren einer Konjunkturphase zu. Erkläre die Wirkung einer wirtschaftspolitischen Maßnahme auf Beschäftigung, Wachstum und Verteilung.
0220|M|55|1|Integrale & Bestände|Rekonstruiere aus der Rate r(t)=6t−t² und Startbestand 12 die Bestandsfunktion auf [0,6]. Skizziere die Flächen und begründe den Hauptsatz am Beispiel.
0220|V|40|1|Verteilung & Wachstum|Zeichne aus Einkommensanteilen von 10, 20, 30 und 40 % für vier gleich große Gruppen die Lorenzkurve. Deute Gini-Koeffizient und Lohnquote. Diskutiere Wachstum und Umverteilung.
0222|B|50|2|Rationalisierung|Vergleiche Normung, Teilefamilienfertigung, Kanban und Lean Production. Entwickle einen Maßnahmenplan mit ERP-System. Berücksichtige Individualisierung, globale Lieferketten und Nachhaltigkeit. Band 2, S. 259 ff. und 294–303.
0223|B|60|2|Engpass & relativer DB|A erzielt 24 € DB in 6 Minuten, B 30 € in 10 Minuten. Je höchstens 80 Stück, 800 Minuten verfügbar. Berechne das optimale Programm und begründe, warum der absolute DB nicht genügt. Band 2, S. 327–332.
0224|V|50|2|Umwelt & Marktversagen|Erkläre ökologischen Fußabdruck, Earth Overshoot Day, Ressourcenknappheit und Klimawandel. Zeige an einem öffentlichen Gut das Trittbrettfahrerproblem und grenze es von negativen externen Effekten ab.
0225|B|65|2|Statische Investition|Vergleiche zwei Maschinen mit Kosten-, Gewinn-, Rentabilitäts- und Amortisationsrechnung. Begründe eine Entscheidung und erkläre den Unterschied zu dynamischen Verfahren. Band 2, S. 350–363.
0226|V|45|2|Umweltinstrumente|Vergleiche CO₂-Preis, Grenzwert, Zertifikate und Selbstverpflichtung. Ordne umweltpolitische Prinzipien zu und erkläre die Internalisierung externer Kosten.
0227|M|55|1|Marktgleichgewicht|Nutze pN(x)=80−2x und pA(x)=20+x. Bestimme Gleichgewicht, Konsumenten- und Produzentenrente. Kontrolliere die Integrale geometrisch.
0227|H|45|2|Schleifen & Tests|Zeichne eine Schleife zur Summe von Bestellpositionen. Erstelle eine Wertetabelle für null, eine und drei Positionen. Vergleiche kopf- und fußgesteuerte Wiederholung.
0301|V|45|3|Bundeshaushalt|Ordne Abgaben, Kredite, Gewinne und Privatisierungserlöse ein. Setze Prioritäten bei Ausgaben. Unterscheide Schuldenstand und Neuverschuldung und prüfe die Grenzen der Kreditaufnahme mit aktuellen Kursmaterialien.
0301|B|45|2|Kennzahlen im Vergleich|Erstelle aus Bilanz und GuV eine Tischvorlage mit vier nationalen Kennzahlen, EBIT, EBITDA und EBIT-Marge. Begründe zwei Handlungsempfehlungen.
0302|L|55|3|Optimale Bestellmenge|Erstelle eine Kostentabelle für mehrere Bestellmengen. Prüfe das Minimum mit der vorgegebenen Andler-Formel. Begründe eine Abweichung wegen Lieferzeiten oder Mengenrabatten. Band 3, S. 57 ff.
0303|V|50|3|Schock & Fiskalpolitik|Zeige die Wirkung eines Nachfrageeinbruchs auf Steuereinnahmen und Transfers. Vergleiche Austerität, antizyklische Finanzpolitik und angebotsorientierte Reaktionen in einer Übersichtsmatrix.
0304|B|55|3|Führung & Arbeitszeit|Entwirf ein zur Unternehmenskultur passendes Führungskonzept mit ein- und mehrdimensionalen Ansätzen und Führungsmethoden. Diskutiere Gleitzeit und Lebensarbeitszeitkonten. Band 3, S. 127 ff. und 136 ff.
0305|G|50|4|Inflation & EZB|Berechne aus zwei Preisindexständen die Inflationsrate. Unterscheide Ursachen und Folgen von Inflation und Deflation. Erkläre ESZB, Eurosystem und die Rolle der EZB.
0306|M|55|2|Kundenwanderung|Erstelle aus einem Übergangsgraphen die Matrix. Berechne zwei Perioden, bestimme einen Fixvektor und interpretiere die Grenzmatrix im Sachkontext.
0306|L|45|3|Lagerprinzipien|Vergleiche feste und freie Lagerplätze, FIFO, LIFO und Wegeoptimierung qualitativ. Rechne nur beim Vergleich von Eigen- und Fremdlagerung mit zwei Kostenfunktionen. Band 3, S. 48–50.
0309|B|90|0|Alte ZA-Aufgabe I|Bearbeite einen Marketingfall aus einer alten Klausur. Analysiere Marktgrößen, entwickle zwei Optionen und schreibe ein Positionspapier. Vergleiche mit dem Erwartungshorizont und markiere verlorene Punkte.
0310|G|40|4|Transmission|Stelle expansive und restriktive Geldpolitik mit je einer Kausalkette dar. Verbinde Instrumente, Kreditzins, Investitionen, Nachfrage und Preise. Nenne zwei Gründe für Wirkungsverzögerungen.
0311|B|90|0|Alte ZA-Aufgabe II|Löse einen Produktions- und Investitionsfall unter Zeitdruck. Begründe das Engpassprogramm, prüfe die Aussagekraft des statischen Verfahrens und korrigiere mit dem Erwartungshorizont.
0312|V|45|5|Handelskonflikt|Interpretiere eine Handelsstatistik und eine Karikatur. Erkläre Wechselkurs und WTO-Regeln, bewerte einen Schutzzoll und formuliere drei begründete Forderungen.
0313|I|50|2|PHP-Fehlersuche|Baue drei typische Fehler in eine Formularauswertung ein. Unterscheide Syntax- und Logikfehler. Dokumentiere für jeden Fehler Testeingabe, Sollwert und Korrektur.
0313|M|55|3|Binomialverteilung|Bei n=80 und p=0,08 bestimme Erwartungswert, Varianz und Standardabweichung. Berechne die Wahrscheinlichkeit für mindestens fünf Treffer und erkläre die Modellannahmen.
0315|B|60|0|Kalkulation & Make or Buy|Rechne eine Zuschlagskalkulation vom Material bis zu den Selbstkosten. Vergleiche K₁=12.000+8x und K₂=14x. Bestimme die kritische Menge und bewerte die Lieferabhängigkeit. Band 2, S. 163–171 und 313.
0316|B|50|0|Break-even-Analyse|Zeichne Erlöse und Kosten bei p=52 €, variablen Stückkosten 32 € und 18.000 € Fixkosten. Bestimme den Break-even-Point vor und nach einer Preissenkung von 5 %. Erkläre den Unterschied zur kritischen Menge zweier Alternativen.
0317|V|45|2|Klimakonferenz|Entwirf eine Verhandlungsposition für ein Industrieland und eine NGO. Beurteile eine technische Neuerung ökologisch und ökonomisch. Formuliere einen tragfähigen Kompromiss.
0319|B|55|3|Lernende Organisation|Entwirf einen Wissenstransfer bei Personalwechsel. Verknüpfe Coaching, Dokumentation und Feedback mit Unternehmenskultur und Arbeitszeit. Diskutiere Chancen und Grenzen als Erörterung.
0320|M|60|1|Produkt- und Kettenregel|Untersuche f(t)=12t·e^(−0,3t) für t≥0. Deute das Maximum und das Langzeitverhalten. Variiere den Parameter 0,3 und beschreibe den Effekt auf den Produktlebenszyklus.
0320|I|40|1|Formulare kombinieren|Erstelle ein Formular mit Auswahl und Stückzahl, verarbeite die Werte in PHP und teste auch leere oder ungültige Eingaben. Zeichne den Datenfluss.
0322|B|100|1|Marketing unter Zeitdruck|Bearbeite einen vollständigen Produktfall. Plane 20 Minuten für die Analyse, 30 für Ziel und Strategie, 30 für Produkt und Marke, 20 für Kontrolle. Belege jede Entscheidung mit Material.
0323|N|55|3|Prognoseintervall|Berechne ein 95%-Prognoseintervall für Treffer bei n=200 und p=0,35. Vergleiche die exakte Binomialrechnung mit der Normalapproximation. Bewerte 85 Treffer.
0323|V|35|1|Wohlstand im Gespräch|Halte einen fünfminütigen Vortrag über die Grenzen des BIP. Beantworte frei zwei Rückfragen zu realem Wachstum und Einkommensverteilung. Verbessere die schwächste Antwort.
0324|B|90|2|Investition im Fall|Kombiniere relative Deckungsbeiträge, Maschinenvergleich und EBIT-Marge. Formuliere ein Gesamturteil mit wirtschaftlicher, ökologischer und sozialer Perspektive.
0325|B|75|3|Beschaffung im Fall|Rechne Bestellmengen und Lageralternativen. Wähle Lagerprinzip und Führungsmaßnahmen für ein digitalisiertes Lager. Halte das Ergebnis als Maßnahmenplan fest.
0325|H|35|2|Algorithmen lesen|Verfolge einen verschachtelten Ablauf für drei Eingabefälle. Erstelle eine Variablentabelle und erkläre, welcher Zweig jeweils erreicht wird.
0327|B|150|0|Generalprobe BRC|Wähle aus einer alten ZA-Klausur einen zusammenhängenden Aufgabensatz für 130 Minuten. Arbeite ohne Tipps. Vergleiche danach 20 Minuten lang mit der Lösung und sortiere Fehler nach Schwerpunkt.
0330|B|60|0|Fehler der Generalprobe|Rechne die drei schwächsten Aufgaben ohne Musterlösung erneut. Erstelle je eine Karte zu Fehlerursache, richtigem Verfahren und Kontrollrechnung.
0330|M|45|2|Vektoren und Winkel|Für A(1,0,2), B(4,1,2) und C(0,3,2) bestimme Abstände, Skalarprodukt und Winkel bei A. Prüfe Kollinearität und Orthogonalität.
0331|B|55|0|Operatoren sicher nutzen|Erstelle zu einer Standortverlagerung eine Gliederung für die Erörterung und ein Positionspapier. Formuliere für „beurteilen“ ein Gesamturteil. Verknüpfe Nachhaltigkeit, Internationalisierung und Digitalisierung.
0401|B|70|2|Zahlen sicher deuten|Ziehe aus der Lernwelt eine Rechenaufgabe zu Kalkulation oder DB. Ergänze einen Engpass und vergleiche danach zwei Bilanzjahre aus dem Buch. Erkläre alle Ergebnisse mit Einheiten.
0401|I|35|1|Client und Server|Skizziere eine vollständige Anfrage mit GET und eine mit POST. Unterscheide Quelltext, übertragene Daten und serverseitige Verarbeitung am Beispiel einer Bestellung.
0402|B|55|1|Strategie verteidigen|Ziehe einen Produktfall aus dem Unterricht. Begründe Segment, Ansoff-Feld und Marke auf einer Tischvorlage. Widerlege eine naheliegende Alternative mit zwei Zahlen.
0403|B|90|0|Letzter BRC-Mix|Bearbeite drei 25-Minuten-Blöcke zu Marketing, Investition und Personal. Prüfe 15 Minuten lang Rechnungen, Einheiten, Operatoren und Handlungsergebnisse.
0405|B|50|3|Beschaffung & Personal|Erkläre die optimale Bestellmenge mit Kostenverlauf und stelle zwei Lagerstrategien gegenüber. Nenne ein passendes Führungs- und Arbeitszeitmodell mit jeweils einem Nachteil.
0406|B|40|0|Formeln aus dem Kopf|Schreibe die Formeln für Zuschläge, DB, Break-even, kritische Menge, Rentabilität und EBIT-Marge auf. Prüfe sie an je einem Mini-Beispiel und korrigiere nur Unsicherheiten.
0407|B|20|0|Ruhiger Abschluss|Gehe die drei Schwerpunkte mündlich durch. Prüfe Materialien und zulässige Hilfsmittel nach Schulvorgabe. Beende die Vorbereitung früh.
0409|V|45|3|Staatsfinanzen erklären|Bereite eine dreiminütige Antwort zum Zielkonflikt zwischen Stabilisierung und Verschuldung vor. Beziehe die aktuelle Rechtslage aus dem Unterricht ein. Formuliere eine kritische Rückfrage.
0410|I|65|2|EVA-Fall Bestellung|Schreibe eine PHP-Bestellung mit Rabatt- und Versandstaffel. Erstelle vorab den PAP. Prüfe Grenzfälle und formuliere zu jeder Variablen ihren Zweck.
0410|M|55|1|Scharen & Übergänge|Bestimme in einer Vorabi-Aufgabe die Parameter zweier Teilfunktionen so, dass der Übergang stetig und differenzierbar wird. Prüfe Wert und Steigung separat.
0412|V|45|2|Umweltpolitisches Urteil|Bewerte CO₂-Preis und Emissionsgrenze an einem gemeinsamen Beispiel. Nenne für beide die Verteilungswirkung und entwickle eine sozial verträgliche Ausgleichsmaßnahme.
0413|I|60|2|Struktogramm aus Code|Wandle ein PHP-Programm mit verschachtelter Auswahl in ein Struktogramm um. Decke den Code ab, programmiere zurück und prüfe Verhaltensgleichheit an vier Fällen.
0414|N|60|3|Konfidenzintervalle|Ermittle für 112 Treffer bei 200 Versuchen nach dem im Kurs verwendeten Verfahren ein 95%-Konfidenzintervall. Erkläre die Überdeckungswahrscheinlichkeit und grenze das Prognoseintervall ab.
0415|V|50|4|EZB im Gespräch|Erkläre eine Zinserhöhung an einem Inflationsszenario. Beziehe Erwartungen und Zeitverzug ein. Beantworte die Rückfrage, warum ein Angebotsschock besonders schwierig ist.
0416|I|60|0|BIN-Probeklausur|Nutze die Probeklausur der PHP-Werkstatt. Löse ohne Hilfen, bewerte auch die freien Antworten und notiere je einen Fehler zu Theorie, Ablaufdarstellung und Code.
0417|M|70|2|Matrizen im Wechsel|Bearbeite je einen Ausschnitt zu Materialverflechtung, Leontief und Kundenwanderung. Erkläre vor jeder Rechnung Dimension, Reihenfolge und Bedeutung des Ergebnisses.
0417|V|35|5|Außenhandel vortragen|Sprich fünf Minuten zu einem Leistungsbilanzüberschuss. Verbinde Wechselkurs, Kostenvorteile und Protektionismus. Formuliere ein Gegenargument zur eigenen Position.
0419|I|55|0|Fehler gezielt testen|Löse die beiden schwächsten Aufgaben der Probeklausur neu. Nutze Testfälle direkt unter, auf und über einer Bedingungsgrenze. Erkläre den Ablauf laut.
0420|V|40|0|Zwischenstand P5|Ziehe je eine Frage aus allen fünf Schwerpunkten. Antworte jeweils zwei Minuten ohne Notizen. Markiere zwei Themen für die mündliche Vertiefung im Mai.
0422|I|75|0|BIN-Generalprobe|Wähle einen Fall aus dem Vorabi. Plane 15 Minuten für Modell und EVA, 35 für Implementierung, 15 für Tests und 10 für die Korrektur. Prüfe gegen deine schulische Themenliste.
0423|M|55|3|Stochastik-Mix|Entscheide bei drei Aufgaben zwischen Vierfeldertafel, Binomial- und Normalverteilung. Löse mit dokumentiertem Ansatz. Simuliere einen der Versuche zur Plausibilitätskontrolle.
0424|I|45|0|Letzte BIN-Runde|Erkläre GET und POST, PHP und HTML sowie PAP und Struktogramm jeweils im Vergleich. Schreibe eine Fallunterscheidung ohne Vorlage und überprüfe die Syntax.
0427|M|70|1|Integralrechnung vertiefen|Bestimme Stammfunktionen zu e^(2x), 1/x für x>0 und sin(x). Prüfe durch Ableiten. Berechne das Rotationsvolumen für f(x)=x auf [0,2] um die x-Achse und das uneigentliche Integral von e^(−x) ab 0.
0428|M|65|0|Ohne Hilfsmittel|Löse drei kurze Teil-A-Aufgaben zu Analysis, Matrizen oder Vektoren und Stochastik ohne Rechner. Korrigiere, prüfe Rechenwege und benenne je eine Kontrollstrategie.
0429|M|45|1|Kosten und Preisgrenzen|Unterscheide Betriebsminimum und Betriebsoptimum an einer Vorabi-Aufgabe. Berechne kurz- und langfristige Preisuntergrenze und deute sie aus Sicht der Geschäftsführung.
0501|M|110|0|Teil-B-Generalprobe|Öffne die 110-Minuten-Probeklausur im Mathe-Vorabi. Bearbeite die vier Kontextaufgaben mit zugelassenen Hilfsmitteln. Markiere unsichere Stellen für die Korrektur am Montag.
0503|M|75|0|Generalprobe korrigieren|Bewerte die Lösungen nach Kriterien. Löse zwei verlorene Teilaufgaben ohne Hilfe erneut. Kontrolliere Rundung, Einheiten, Operatoren und die Interpretation von Intervallen.
0504|M|30|0|Letzter Mathe-Check|Notiere zu jedem Gebiet einen typischen Ansatz und einen häufigen Fehler. Prüfe den Rechner und die nach Schulvorgabe zugelassenen Hilfsmittel. Keine neuen Aufgaben.
0507|V|45|1|Wohlstand & Verteilung|Interpretiere eine Konjunkturgrafik frei. Nenne Datenquelle, Zeitraum und zwei Trends. Bewerte, ob reales Wachstum in diesem Fall höheren Wohlstand bedeutet.
0508|V|40|2|Klima & Handel|Verknüpfe externe Kosten mit internationalem Handel. Entwickle ein Positionspapier zu einer CO₂-Grenzabgabe und verteidige es in einem kurzen Vortrag gegen zwei Einwände.
0510|V|45|3|Haushalt im Abschwung|Erkläre automatische Stabilisatoren, Finanzierungsmöglichkeiten und Schuldenwirkungen. Vergleiche zwei Strategien und beurteile die langfristigen Folgen.
0511|G|45|4|Geld- und Fiskalpolitik|Skizziere zwei gegenläufige Maßnahmen von Regierung und Zentralbank. Erläutere das Zusammenspiel beider Wirkungsketten und die Zielkonflikte.
0512|V|45|5|Weltwirtschaft|Werte eine Außenhandelsstatistik aus. Begründe komparative Vorteile anhand eines Zahlenbeispiels. Beantworte Rückfragen zu WTO, Wechselkurs und Zahlungsbilanz.
0514|V|55|0|Mündliche Simulation I|Wähle eine unbekannte Grafik. Bereite 20 Minuten einen strukturierten Vortrag vor, sprich 10 Minuten und übe 15 Minuten Rückfragen aus einem zweiten Schwerpunkt. Notiere 10 Minuten lang Verbesserungen.
0515|V|35|0|Lücken schließen|Wiederhole die zwei schwächsten Antworten vom Vortag. Ergänze je einen Fachbegriff, einen Materialbeleg und ein abgewogenes Urteil. Sprich beide Antworten erneut ein.
0517|V|50|0|Mündliche Simulation II|Ziehe zwei andere Schwerpunkte. Erstelle eine Kausalkette, halte einen freien Kurzvortrag und wechsle dann in ein Prüfungsgespräch. Bewerte Struktur, Fachsprache und Gegenargumente.
0518|V|25|0|Bereit für P5|Gib zu jedem Schwerpunkt eine Definition, ein Beispiel und einen Zielkonflikt wieder. Prüfe deinen persönlichen Prüfungstermin. Bei einem späteren Termin wiederhole alle drei Tage ein kurzes Gespräch.
`.trim().split('\n')

function planDate(code){
  return (code.startsWith('12')?'2026':'2027')+'-'+code.slice(0,2)+'-'+code.slice(2)
}
const buffers = '1227 0102 0103 0110 0117 0124 0131 0207 0214 0221 0228 0307 0308 0314 0321 0328 0404 0411 0418 0425 0502 0509 0516'.split(' ').map(planDate)
function buildPlan(){
  const dates=new Set()
  return blocks.map(row=>{
    const [day,resource,duration,area,topic,notes]=row.split('|')
    const date=planDate(day)
    const free=new Date(date+'T12:00').getDay()===6 || date>='2027-03-19'
    const start=dates.has(date)?(free?'14:30':'18:00'):(free?'10:00':'16:30')
    dates.add(date)
    return {subject:materials[resource][0],date,resource,area:Number(area),topic,notes,start,minutes:Number(duration),done:false}
  })
}

// Nur Kapitel verlinken, die auf der jeweiligen Lernseite als eigene Route vorliegen.
const chapters={
 'Optimale Bestellmenge':'lernen/b2','Lagerprinzipien':'lernen/l3','Beschaffung im Fall':'lernen/b6',
 'Kalkulation & Make or Buy':'schemes','Formeln aus dem Kopf':'calc','Operatoren sicher nutzen':'methods',
 'Vom Browser zum Server':'kapitel/php','EVA und Struktogramm':'kapitel/diagramme',
 'GET oder POST?':'kapitel/formulare','PHP-Sequenzen':'kapitel/sequenzen','Verzweigungen':'kapitel/verzweigungen',
 'PAP in PHP übersetzen':'kapitel/diagramme','Vorabi-Generalprobe':'klausur',
 'PHP-Fehlersuche':'kapitel/umgebung','Formulare kombinieren':'kapitel/formulare','Client und Server':'kapitel/php',
 'EVA-Fall Bestellung':'kapitel/switch','Struktogramm aus Code':'kapitel/diagramme','BIN-Probeklausur':'klausur',
 'Letzte BIN-Runde':'spickzettel','Inflation & EZB':'lernen/organe','Transmission':'lernen/transmission',
 'EZB im Gespräch':'lernen/instrumente','Geld- und Fiskalpolitik':'lernen/ausrichtung',
 'Teil-B-Generalprobe':'klausur'
}
