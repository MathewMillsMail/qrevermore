import type { FaqContent } from './types.ts';

export const de: FaqContent = {
  ui: {
    title: 'QR-Code-FAQ: kurze Antworten',
    description:
      'Laufen QR-Codes ab? Wie groß drucken? Scans kostenlos zählen? Kurze Antworten zum Erstellen, Gestalten, Drucken und Prüfen von QR-Codes.',
    h1: 'Fragen zu QR-Codes',
    intro: 'Erst die kurze Antwort, dann ein Link, wenn es mehr zu sagen gibt.',
  },
  groups: {
    basics: {
      title: 'Grundlagen',
      items: {
        'what-is-it': [
          'Was ist ein QR-Code?',
          'Ein quadratischer Strichcode, den die Handykamera lesen kann. Er enthält einen kurzen Text: meist eine Webadresse, aber auch WLAN-Daten, eine Visitenkarte oder eine Zahlung. Das Handy erkennt die Art des Inhalts und bietet die passende Aktion an.',
        ],
        expire: [
          'Kann ein QR-Code ablaufen?',
          'Das Muster selbst nie. Enden kann ein Dienst dazwischen: Ein „dynamischer“ Code führt über den Server einer Firma und hört auf, wenn Testphase oder Abo enden. Ein statischer Code hat keinen Zwischenhändler.',
        ],
        free: [
          'Darf ich einen kostenlosen QR-Code geschäftlich nutzen?',
          'Ja. Der Standard ist frei nutzbar, und die hier erstellten Codes dürfen auf Produkte, Speisekarten und Anzeigen, ohne Gebühr und ohne Namensnennung. „QR Code“ ist eine eingetragene Marke des Erfinders Denso Wave.',
        ],
        'app-to-scan': [
          'Brauche ich eine App, um einen QR-Code zu scannen?',
          'Auf einem neueren Handy nicht: Kamera öffnen, auf den Code richten und auf den Hinweis tippen. Auf älteren Geräten hilft Google Lens oder ein QR-Scanner.',
        ],
        offline: [
          'Funktioniert ein QR-Code ohne Internet?',
          'Das Lesen schon: Der Inhalt steckt im Muster. Text, WLAN-Daten und Visitenkarten sind ganz offline nutzbar. Auch ein Link wird gelesen, aber die Seite dahinter braucht eine Verbindung.',
        ],
      },
    },
    creating: {
      title: 'Einen Code erstellen',
      items: {
        link: [
          'Wie erstelle ich einen QR-Code für einen Link?',
          'Adresse in den Generator einfügen und das Bild herunterladen: Der Code erscheint schon beim Tippen. Halten Sie die Adresse kurz, dann wird der Code einfacher und lässt sich aus größerer Entfernung scannen.',
        ],
        'wifi-code': [
          'Wie erstelle ich einen QR-Code für mein WLAN?',
          'Geben Sie Netzwerkname und Passwort genau so ein, wie sie sind, mit Groß- und Kleinschreibung, und wählen Sie die Sicherheit Ihres Routers (fast immer WPA). Gäste scannen und sind verbunden, ohne zu tippen.',
        ],
        pdf: [
          'Kann ein QR-Code eine PDF öffnen?',
          'Ja, über einen Link. Eine PDF ist viel zu groß für das Muster. Legen Sie die Datei online ab, auf Ihrer Website oder in der Cloud, und erstellen Sie einen Code für ihre Adresse.',
        ],
        'change-after-print': [
          'Kann ich das Ziel eines gedruckten Codes ändern?',
          'Den Code nicht, aber die Seite dahinter. Lassen Sie den Code auf eine Seite Ihrer eigenen Website zeigen und ändern oder leiten Sie diese Seite um, wann Sie wollen.',
        ],
        'many-codes': [
          'Wie erstelle ich viele QR-Codes auf einmal?',
          'Fügen Sie in der Massenerstellung eine Liste ein oder öffnen Sie eine CSV-Datei: Es entstehen bis zu 500 Codes in einem Stil, verpackt als ZIP. Jede Zeile kann einen eigenen Dateinamen und Text haben.',
        ],
        'count-scans': [
          'Kann ich Scans zählen, ohne zu bezahlen?',
          'Ja, wenn der Code Ihre eigene Website öffnet. Ergänzen Sie den Link um UTM-Tags, dann zeigt Ihre gewohnte Statistik die Besuche, die vom Code kommen.',
        ],
      },
    },
    design: {
      title: 'Gestaltung',
      items: {
        logo: [
          'Kann ich ein Logo in die Mitte setzen?',
          'Ja. Ein QR-Code enthält Reservedaten und bleibt lesbar, wenn ein kleiner Teil verdeckt ist. Das Logo sollte unter einem Drittel der Breite bleiben, und die drei Eckquadrate bleiben frei.',
        ],
        colors: [
          'Darf ein QR-Code farbig sein?',
          'Ja, solange die Punkte deutlich dunkler sind als der Hintergrund. Dunkelblau, Dunkelgrün oder Weinrot auf Weiß sind sicher. Gelbe oder pastellfarbene Punkte nicht.',
        ],
        round: [
          'Kann ein QR-Code rund sein?',
          'Der Code selbst bleibt quadratisch, kann aber in einer Scheibe mit Zierpunkten sitzen. Öffnen Sie im Generator „Anpassen“, dann „Rahmen“, und wählen Sie die runde Form. Planen Sie mehr Platz ein, denn in der Scheibe ist der Code kleiner.',
        ],
        'file-format': [
          'Welche Datei schicke ich an die Druckerei?',
          'Eine Vektordatei: PDF oder SVG, oder EPS, wenn die Druckerei danach fragt. Sie lässt sich bis zum Banner vergrößern, ohne unscharf zu werden. PNG ist gut für Bildschirme und Office-Dokumente.',
        ],
        'call-to-action': [
          'Sollte neben dem Code etwas stehen?',
          'Ja. Sagen Sie, was es gibt: „Zur Speisekarte“, „Mit dem WLAN verbinden“. Ein Code allein liefert keinen Grund zum Scannen, und ein paar Worte schaffen Vertrauen.',
        ],
      },
    },
    printing: {
      title: 'Drucken',
      items: {
        size: [
          'Wie groß muss ein gedruckter Code mindestens sein?',
          'Etwa 2 cm bei allem, was man in der Hand hält. Sonst gilt: Entfernung geteilt durch zehn. Ein Code, der aus 2 m gelesen wird, sollte 20 cm breit sein.',
        ],
        margin: [
          'Warum braucht ein QR-Code einen weißen Rand?',
          'Daran erkennt die Kamera, wo der Code beginnt. Der Standard verlangt auf jeder Seite einen leeren Rand von vier Punkten. Text oder Bilder direkt am Code sind ein häufiger Grund für misslungene Scans.',
        ],
        stickers: [
          'Wie drucke ich Sticker mit einem QR-Code?',
          'Code erstellen, „Druckvorlage“ öffnen und den Stickerbogen wählen: rund oder eckig, 3 bis 5 cm, mit Schnittlinien. Drucken Sie die PDF mit 100 % auf Klebepapier, ohne „An Seite anpassen“.',
        ],
        'test-before-print': [
          'Wie teste ich einen Code vor dem Druck?',
          'Drucken Sie ein Exemplar in der endgültigen Größe, bringen Sie es an seinen Platz und scannen Sie es mit zwei verschiedenen Handys bei echtem Licht. Öffnet sich die richtige Seite, drucken Sie den Rest.',
        ],
        'nfc-tag': [
          'QR-Code oder NFC-Tag: Was ist besser?',
          'Ein QR-Code kostet nichts und funktioniert mit jedem Handy, auch aus der Entfernung. Ein NFC-Tag ist schneller, muss aber gekauft und berührt werden. Auf Tisch oder Theke ergänzen sich beide gut.',
        ],
      },
    },
    safety: {
      title: 'Sicherheit und Datenschutz',
      items: {
        dangerous: [
          'Kann ein QR-Code gefährlich sein?',
          'Das Scannen zeigt nur einen Inhalt an: Das Risiko liegt in dem, was danach kommt. Betrüger überkleben echte Codes, etwa an Parkautomaten, oder verschicken falsche Briefe, um Sie auf eine Seite zu locken, die Kartennummer oder Passwort verlangt.',
        ],
        'check-a-code': [
          'Wie prüfe ich einen Code, bevor ich ihn öffne?',
          'Lesen Sie die Adresse, die das Handy anzeigt, bevor Sie tippen. Im Zweifel machen Sie ein Foto und öffnen es in unserem Scanner: Er zeigt den ganzen Inhalt und nennt die üblichen Anzeichen für Betrug.',
        ],
        'wifi-password': [
          'Kann man mein Passwort aus einem WLAN-Code lesen?',
          'Ja. Wer ihn scannt, kann das Passwort sehen, als stünde es an der Wand. Nutzen Sie ein Gastnetz, und ändern Sie das Passwort, wenn ein Foto des Codes die Runde macht.',
        ],
        'my-data': [
          'Was weiß diese Website über meine Codes?',
          'Nichts über ihren Inhalt. Die Codes zeichnet Ihr Browser: Sie können die Verbindung trennen und weiter welche erstellen. Besuchsstatistiken werden nur erhoben, wenn Sie zustimmen.',
        ],
        'who-sees-scans': [
          'Sieht der Ersteller, wer einen Code gescannt hat?',
          'Bei einem statischen Code sieht nur die geöffnete Website einen Besuch, wie jeden anderen auch. Bei einem dynamischen Code speichert der Dienst dazwischen auch Uhrzeit, ungefähren Ort und Handytyp.',
        ],
      },
    },
    payments: {
      title: 'Zahlungen und Produkte',
      items: {
        'bank-transfer': [
          'Kann ich mich per QR-Code bezahlen lassen?',
          'Ja, ohne Zahlungsdienst. Ein SEPA-Code füllt in der Banking-App eine Überweisung in Euro aus, mit Ihrer IBAN, Betrag und Verwendungszweck. Die zahlende Person prüft und bestätigt.',
        ],
        'swiss-bill': [
          'Wie füge ich einer Rechnung eine Schweizer QR-Rechnung hinzu?',
          'IBAN, Adresse und Betrag eingeben, den Zahlteil als PDF herunterladen und unten auf eine A4-Rechnung setzen. Es werden nur noch strukturierte Adressen akzeptiert.',
        ],
        'pix-upi': [
          'Nutzen Pix und UPI auch QR-Codes?',
          'Ja. In Brasilien enthält ein statischer Pix-Code Ihren Schlüssel, in Indien ein UPI-Code Ihre UPI-ID. Beide können einen festen Betrag enthalten oder ihn offen lassen.',
        ],
        barcode: [
          'Ersetzen QR-Codes die Strichcodes auf Produkten?',
          'Zunächst kommen sie dazu. Händler weltweit rüsten ihre Kassen, damit sie bis Ende 2027 2D-Codes lesen können. Solange das nicht alle Ihre Verkaufsstellen können, gehört auch der klassische Strichcode auf die Packung.',
        ],
      },
    },
  },
};
