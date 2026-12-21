import type { Article } from './index.ts'

export const de: Article = {
  breadcrumb: 'Aktuelle Seite',
  home: {
    metaTitle: 'Numerik-Rechner – Gleichungen bis Grad 4 mit Graph lösen',
    metaDescription:
      'Kostenloser Rechner zur Numerik: alle reellen Lösungen einer Gleichung bis Grad 4 im Graphen, mit Newton-Raphson, Sekante, Bisektion und Regula falsi im Vergleich.',
    usage: {
      title: 'So gibst du eine Gleichung ein',
      paragraphs: ['Gib die Gleichung so ein, wie du sie von Hand schreiben würdest. Graph und Lösungen ändern sich schon beim Tippen, einen Rechnen-Knopf gibt es nicht.'],
      list: [
        'Schreibe Potenzen als x^4. Dezimalzahlen mit Punkt und Brüche wie 1/2 sind ebenfalls möglich.',
        'Ausdrücke mit Klammern wie (x − 1)²(x + 2) = 0 werden automatisch ausmultipliziert.',
        'Auf beiden Seiten dürfen Terme stehen, zum Beispiel x³ = 2x + 1. Ohne Gleichheitszeichen wird = 0 angenommen.',
      ],
    },
  },
  methods: {
    menu: 'Verfahren',
    title: 'So werden Gleichungen gelöst',
    metaTitle: 'Numerische Mathematik – Newton, Sekante, Bisektion, Regula falsi',
    metaDescription:
      'So findet die numerische Mathematik alle reellen Lösungen einer Gleichung: Prinzip, Formel und Grenzen von Newton-Raphson, Sekantenverfahren, Bisektion und Regula falsi.',
    intro: {
      title: 'Was ist numerische Mathematik?',
      paragraphs: [
        'Die numerische Mathematik (Numerik) untersucht Verfahren, die durch wiederholtes Rechnen einen ausreichend genauen Näherungswert liefern, statt eine Formel bis zur exakten Antwort umzustellen. Man löst damit Gleichungen, berechnet aber auch Integrale und Differentialgleichungen.',
        'Zum Beispiel lässt sich √2, eine Lösung von x² = 2, nicht vollständig als Dezimalzahl schreiben. Vom Startwert 1 aus liefern vier Schritte des Newton-Raphson-Verfahrens aber einen Wert, der auf sieben Nachkommastellen stimmt. Dieser Rechner löst Gleichungen auf dieselbe Weise.',
      ],
    },
    sections: [
      {
        title: 'So werden alle reellen Lösungen gefunden',
        paragraphs: [
          'Die reellen Lösungen einer Gleichung sind die x-Koordinaten der Punkte, an denen der Graph von f(x) die x-Achse trifft. Der Rechner sucht zuerst die Stellen, an denen die Ableitung f′(x) null ist, und findet so alle Stellen, an denen der Graph die Richtung wechseln kann.',
          'Zwischen zwei benachbarten Stellen dieser Art steigt der Graph nur oder er fällt nur. Jedes Intervall enthält daher höchstens eine Lösung, und die Prüfung aller Intervalle liefert alle reellen Lösungen, unabhängig vom Startwert.',
        ],
      },
      {
        title: 'Das Newton-Raphson-Verfahren',
        paragraphs: [
          'Man legt am aktuellen Punkt die Tangente an den Graphen und nimmt ihren Schnittpunkt mit der x-Achse als nächsten Wert. Das wiederholt man, bis sich der Wert kaum noch ändert.',
          'In der Nähe einer einfachen Lösung konvergiert es sehr schnell. Ist die Tangente fast waagerecht, kann der Wert weit wegspringen, und je nach Startwert erreicht man eine andere oder gar keine Lösung. Klicke im Numerik-Rechner in den Graphen, um den Startwert zu ändern und den Unterschied zu sehen.',
        ],
        formula: 'newton',
      },
      {
        title: 'Das Sekantenverfahren',
        paragraphs: [
          'Man legt eine Gerade durch zwei Punkte des Graphen und nimmt ihren Schnittpunkt mit der x-Achse als nächsten Wert. Das wiederholt man mit den beiden jüngsten Punkten.',
          'Es ersetzt die Tangente des Newton-Raphson-Verfahrens durch eine Gerade durch zwei Punkte und braucht daher keine Ableitung. Meist sind etwas mehr Schritte nötig als bei Newton-Raphson und weniger als bei der Bisektion. Die Lösung wird aber nicht in einem Intervall eingeschlossen, deshalb konvergiert es nicht bei allen Startwerten.',
        ],
        formula: 'secant',
      },
      {
        title: 'Das Bisektionsverfahren',
        paragraphs: [
          'Man beginnt mit einem Intervall, in dem f(a) und f(b) verschiedene Vorzeichen haben, und halbiert es immer wieder. Am Mittelpunkt prüft man das Vorzeichen und behält die Hälfte mit der Lösung.',
          'Es ist langsamer als Newton-Raphson, nähert sich aber bei einer stetigen Funktion mit verschiedenen Vorzeichen an den Enden immer einer Lösung. Wo der Graph die x-Achse nur berührt und nicht schneidet, ist es nicht anwendbar.',
        ],
        formula: 'bisection',
      },
      {
        title: 'Regula falsi',
        paragraphs: [
          'Wie die Bisektion beginnt das Verfahren mit einem Intervall, in dem f(a) und f(b) verschiedene Vorzeichen haben. Statt in der Mitte teilt es das Intervall dort, wo die Gerade durch die beiden Endpunkte die x-Achse schneidet, und behält den Teil mit der Lösung.',
          'Die Lösung bleibt immer im Intervall, und oft ist es schneller als die Bisektion. Ist der Graph aber stark zu einer Seite gekrümmt, bewegt sich ein Ende kaum, und das Verfahren kann langsamer werden als die Bisektion.',
        ],
        formula: 'falsePosition',
      },
    ],
  },
  faq: {
    menu: 'FAQ',
    title: 'Häufige Fragen (FAQ)',
    metaTitle: 'Häufige Fragen (FAQ) – Numerik-Rechner',
    metaDescription:
      'Antworten zur Eingabe von Gleichungen, zu doppelten Nullstellen, komplexen Lösungen, zur Genauigkeit und zu den Unterschieden der vier Verfahren.',
    all: 'Alle',
    categories: { input: 'Eingabe', results: 'Lösungen und Graph', methods: 'Verfahren' },
    items: [
      {
        id: 'powers',
        category: 'input',
        question: 'Wie gebe ich Potenzen und Brüche ein?',
        answer: 'Schreibe den Exponenten nach ^, zum Beispiel x^4, oder drücke die Taste x⁴. Brüche schreibst du als 1/2, Dezimalzahlen mit Punkt, zum Beispiel 0.5.',
      },
      {
        id: 'degree',
        category: 'input',
        question: 'Sind Gleichungen ab Grad 5 lösbar?',
        answer: 'Lösbar sind nur Gleichungen, die vereinfacht höchstens Grad 4 haben. Dazu gehören auch lineare, quadratische und kubische Gleichungen.',
      },
      {
        id: 'complex',
        category: 'results',
        question: 'Werden auch komplexe Lösungen berechnet?',
        answer: 'Es werden nur reelle Lösungen angezeigt. Trifft der Graph die x-Achse nicht, meldet der Rechner, dass es keine reelle Lösung gibt.',
      },
      {
        id: 'double-root',
        category: 'results',
        question: 'Was ist eine doppelte Nullstelle?',
        answer: 'Das ist dieselbe Lösung, die zweimal vorkommt. In (x − 1)² = 0 ist zum Beispiel x = 1 eine doppelte Nullstelle: Der Graph berührt dort die x-Achse und kehrt um.',
      },
      {
        id: 'accuracy',
        category: 'results',
        question: 'Sind die Ergebnisse exakt?',
        answer: 'Es sind numerische Näherungswerte mit sechs Nachkommastellen. √2 erscheint zum Beispiel als 1.414214.',
      },
      {
        id: 'which-method',
        category: 'methods',
        question: 'Welches Verfahren soll ich wählen?',
        answer: 'Die Liste der reellen Lösungen ist immer gleich. Das Verfahren bestimmt nur, welche Rechenschritte gezeigt werden. Newton-Raphson und Sekante nähern sich meist in wenigen Schritten, Bisektion und Regula falsi verkleinern ein Intervall, das die Lösung enthält. Die Vergleichstabelle zeigt die Schrittzahlen aller vier.',
      },
      {
        id: 'no-convergence',
        category: 'methods',
        question: 'Warum heißt es, das Verfahren konvergiert nicht?',
        answer: 'Newton-Raphson scheitert, wenn die Tangente waagerecht wird, das Sekantenverfahren, wenn die Gerade durch seine beiden Punkte waagerecht wird. Die Werte können auch immer hin und her springen. Versuche einen Startwert, der näher an einer Lösung liegt. Hat die Gleichung keine reelle Lösung, konvergiert kein Startwert.',
      },
      {
        id: 'start-value',
        category: 'methods',
        question: 'Wie ändere ich den Startwert?',
        answer: 'Bei Newton-Raphson und Sekante klickst du in den Graphen oder gibst im Startwertfeld eine Zahl ein. Das Sekantenverfahren hat zwei Startwerte. Bei Bisektion und Regula falsi gibst du die beiden Intervallgrenzen a und b ein.',
      },
    ],
  },
  privacy: {
    title: 'Datenschutzerklärung',
    metaTitle: 'Datenschutzerklärung – Numerik-Rechner',
    metaDescription:
      'Welche Informationen die App und die Website Numerik-Rechner verarbeiten, was für Werbung genutzt wird und welche Wahlmöglichkeiten Sie haben.',
    effective: 'Gültig ab: 21. Dezember 2026',
    sections: [
      {
        title: 'Kurzfassung',
        paragraphs: [
          'Diese Erklärung gilt für die App Numerik-Rechner (iOS und Android) und die Website von Jedaeroweb.',
        ],
        list: [
          'Es gibt keine Benutzerkonten, und wir fragen nicht nach Name, E-Mail-Adresse oder Telefonnummer.',
          'Eingegebene Gleichungen und Einstellungen werden nur auf Ihrem Gerät gespeichert.',
          'Für Anzeigen nutzen wir Werbedienste von Google. Dabei verarbeitet Google einige Informationen.',
        ],
      },
      {
        title: 'Auf Ihrem Gerät gespeicherte Informationen',
        paragraphs: [
          'Die Liste Ihrer Gleichungen sowie die gewählte Sprache und das Design werden auf Ihrem Gerät gespeichert (im App- oder Browserspeicher), damit sie beim nächsten Mal wieder da sind. Diese Informationen werden nicht an uns übertragen.',
          'Gleichungen können Sie aus der Liste löschen. Wenn Sie die App löschen oder die Websitedaten im Browser entfernen, wird alles Gespeicherte gelöscht.',
        ],
      },
      {
        title: 'Werbung und von Google verarbeitete Informationen',
        paragraphs: [
          'Die App zeigt Anzeigen über Google AdMob, die Website über Google AdSense. Google und seine Werbepartner können die folgenden Informationen erheben und verarbeiten, um Anzeigen auszuliefern und zu personalisieren, ihre Leistung zu messen und betrügerische Klicks zu verhindern.',
          'Diese Informationen können auf Servern außerhalb Ihres Landes verarbeitet werden. Wie lange sie gespeichert werden, richtet sich nach den Richtlinien von Google. Wir nutzen sie nicht, um Sie zu identifizieren.',
        ],
        list: [
          'IP-Adresse und ein daraus geschätzter ungefährer Standort',
          'Werbe-IDs (sofern verfügbar), Cookies und ähnliche Technologien',
          'Informationen zu Gerät, Betriebssystem und Browser',
          'Nutzungsdaten wie Anzeigenaufrufe und Klicks sowie Fehler- und Leistungsdaten',
        ],
        link: { to: 'google', label: 'Wie Google Informationen von Websites oder Apps verwendet, die Google-Dienste nutzen' },
      },
      {
        title: 'Ihre Werbeeinstellungen',
        paragraphs: [
          'Wenn Sie keine personalisierte Werbung möchten, können Sie sie wie folgt einschränken. Der Rechner funktioniert weiterhin, und Sie sehen möglicherweise nicht personalisierte Anzeigen.',
        ],
        list: [
          'iOS: Einstellungen > Datenschutz & Sicherheit > Tracking',
          'Android: Werbe-ID in den Einstellungen unter Werbung löschen (je nach Gerät an anderer Stelle)',
          'Web: Cookies in den Browsereinstellungen blockieren oder löschen',
        ],
        link: { to: 'ads', label: 'Google Mein Anzeigencenter' },
      },
      {
        title: 'Zugriffsprotokolle der Website',
        paragraphs: [
          'Beim Besuch der Website kann der Server automatisch IP-Adresse, Zugriffszeit, aufgerufene Adresse und Browsertyp protokollieren. Wir nutzen diese Protokolle nur für Sicherheit und Fehlersuche und löschen sie, sobald sie nicht mehr benötigt werden. Wir geben sie nur weiter, wenn wir gesetzlich dazu verpflichtet sind.',
        ],
      },
      {
        title: 'Datenschutz bei Kindern',
        paragraphs: [
          'Wir erheben wissentlich keine personenbezogenen Daten direkt von Kindern. Eltern oder Erziehungsberechtigte mit Fragen zu den Daten eines Kindes erreichen uns über den unten genannten Kontakt.',
        ],
      },
      {
        title: 'Ihre Rechte und Kontakt',
        paragraphs: [
          'Je nach Wohnort haben Sie das Recht auf Auskunft, Berichtigung oder Löschung Ihrer personenbezogenen Daten oder auf Widerspruch gegen die Verarbeitung. Da wir keine Kontodaten haben, können wir möglicherweise keine Einträge zu Ihrer Person finden. Bei Informationen, die Google verarbeitet, können Sie sich direkt an Google wenden.',
          'Ansprechpartner für Datenschutz: Jedaeroweb. Bitte kontaktieren Sie uns über die folgende Website.',
        ],
        link: { to: 'contact', label: 'Website von Jedaeroweb' },
      },
      {
        title: 'Änderungen dieser Erklärung',
        paragraphs: [
          'Bei Änderungen veröffentlichen wir die neue Fassung und das Datum ihres Inkrafttretens auf dieser Seite.',
        ],
      },
    ],
  },
}
