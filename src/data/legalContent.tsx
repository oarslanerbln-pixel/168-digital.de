export interface LegalSection {
  title: string;
  text: JSX.Element;
}

/**
 * Shared Impressum / Datenschutz content, used both by the quick-view
 * modal (LegalModal) and by the standalone, crawlable /impressum and
 * /datenschutz routes (LegalPage) — kept in one place so the two never
 * drift apart.
 */
export const legalContent: Record<'impressum' | 'datenschutz', LegalSection> = {
  impressum: {
    title: 'Impressum',
    text: (
      <>
        <p><strong>Angaben gemäß § 5 TMG</strong></p>
        <p>
          1618 Digital<br />
          Represented by: Ömer Arslaner<br />
          Wirmerzeile 4<br />
          13627 Berlin<br />
          Germany<br /><br />

          <strong>Contact:</strong><br />
          E-Mail: info.1618digital@gmail.com
        </p>
        <p>
          Gemäß § 19 UStG wird als Kleinunternehmer keine Umsatzsteuer berechnet und ausgewiesen.
        </p>
        <p><strong>Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</strong></p>
        <p>
          Ömer Faruk Arslaner<br />
          Wirmerzeile 4<br />
          13627 Berlin
        </p>
        <p><strong>EU-Streitschlichtung</strong></p>
        <p>
          Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{' '}
          <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer">
            https://ec.europa.eu/consumers/odr/
          </a>
        </p>
        <p><strong>Verbraucherstreitbeilegung / Universalschlichtungsstelle</strong></p>
        <p>
          Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
        </p>
        <p><strong>Haftung für Inhalte</strong></p>
        <p>
          Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
        </p>
        <p><strong>Haftung für Links</strong></p>
        <p>
          Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
        </p>
        <p><strong>Urheberrecht</strong></p>
        <p>
          Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
        </p>
      </>
    ),
  },
  datenschutz: {
    title: 'Datenschutzerklärung (DSGVO)',
    text: (
      <>
        <p><strong>1. Datenschutz auf einen Blick</strong></p>
        <p><strong>Allgemeine Hinweise</strong><br/>
        Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie unsere Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.</p>

        <p><strong>2. Verantwortlicher</strong></p>
        <p>
          Verantwortlicher im Sinne der DSGVO:<br/>
          <strong>Responsible for data processing:</strong><br/>
          1618 Digital<br/>
          Ömer Arslaner<br/>
          Wirmerzeile 4, 13627 Berlin<br/>
          E-Mail: info.1618digital@gmail.com<br/>
          Telefon: +49 178 7277867
        </p>

        <p><strong>3. Datenerfassung auf unserer Website</strong></p>
        <p>Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten können Sie dem Impressum dieser Website entnehmen.</p>
        <p>Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen (z.B. über das Kontaktformular). Andere Daten werden automatisch beim Besuch der Website durch unsere IT-Systeme erfasst. Das sind vor allem technische Daten (z.B. Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs).</p>

        <p><strong>4. Rechtsgrundlage (Art. 6 DSGVO)</strong></p>
        <p>Die Verarbeitung personenbezogener Daten erfolgt auf Basis folgender Rechtsgrundlagen:</p>
        <ul>
          <li>Art. 6 Abs. 1 lit. a DSGVO – Einwilligung (z.B. Cookie Consent, Kontaktformular)</li>
          <li>Art. 6 Abs. 1 lit. b DSGVO – Vertragserfüllung</li>
          <li>Art. 6 Abs. 1 lit. f DSGVO – Berechtigtes Interesse (z.B. Webanalyse)</li>
        </ul>

        <p><strong>5. Kontaktformular</strong></p>
        <p>Wenn Sie uns per Kontaktformular oder über den KI-Chat-Assistenten Anfragen zukommen lassen, werden Ihre Angaben aus dem Formular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen verarbeitet. Diese Daten geben wir nicht ohne Ihre Einwilligung an Dritte weiter, mit Ausnahme des in Abschnitt 6 genannten technischen Dienstleisters, der die Zustellung der Anfrage an uns übernimmt.</p>
        <p>Die von Ihnen eingegebenen Daten verbleiben gespeichert, bis Sie uns zur Löschung auffordern, Ihre Einwilligung zur Speicherung widerrufen oder der Zweck für die Datenspeicherung entfällt. Zwingende gesetzliche Bestimmungen – insbesondere Aufbewahrungsfristen – bleiben unberührt.</p>

        <p><strong>6. Formular- und Chat-Zustellung über Web3Forms</strong></p>
        <p>Zur Zustellung von Kontaktformular- und Chat-Anfragen per E-Mail nutzen wir den Dienst Web3Forms (Web3Forms, USA). Dabei werden die von Ihnen eingegebenen Daten (Name, E-Mail-Adresse, Nachrichtentext) an Web3Forms übermittelt und von dort per E-Mail an uns weitergeleitet. Web3Forms verarbeitet diese Daten in unserem Auftrag und ausschließlich zum Zweck der Zustellung; eine darüberhinausgehende Nutzung findet nach Angaben des Anbieters nicht statt. Rechtsgrundlage ist Art. 6 Abs. 1 lit. a bzw. lit. f DSGVO.</p>
        <p>Weitere Informationen entnehmen Sie der Datenschutzerklärung von Web3Forms:{' '}
          <a href="https://web3forms.com/privacy" target="_blank" rel="noopener noreferrer">
            https://web3forms.com/privacy
          </a>
        </p>

        <p><strong>7. KI-Chat-Assistent (Google Gemini API)</strong></p>
        <p>Unser KI-Chat-Assistent nutzt zur Beantwortung Ihrer Nachrichten die Google Gemini API (Google Ireland Limited bzw. Google LLC, USA). Ihre Chat-Nachricht wird nur dann an Google übermittelt, wenn Sie aktiv eine Nachricht im Chat senden – die Begrüßungsnachricht beim Öffnen des Chats erfolgt lokal ohne Datenübertragung. Für die Übermittlung in die USA stützen wir uns auf die EU-Standardvertragsklauseln von Google. Rechtsgrundlage ist Art. 6 Abs. 1 lit. a DSGVO (Ihre aktive Nutzung des Chats).</p>
        <p>Weitere Informationen entnehmen Sie der Datenschutzerklärung von Google:{' '}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
            https://policies.google.com/privacy
          </a>
        </p>

        <p><strong>8. WhatsApp-Kontakt</strong></p>
        <p>Wir bieten die Möglichkeit, uns über einen WhatsApp-Button zu kontaktieren. Bei Klick werden Sie zur WhatsApp-Anwendung bzw. zu wa.me weitergeleitet, ein Betreiber der Meta Platforms Ireland Limited. Es gilt die Datenschutzerklärung von WhatsApp/Meta:{' '}
          <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">
            https://www.whatsapp.com/legal/privacy-policy
          </a>. Diese Weiterleitung erfolgt nur, wenn Sie den Button aktiv anklicken.
        </p>

        <p><strong>9. Hosting und Content Delivery Networks (CDN)</strong></p>
        <p>Wir hosten die Inhalte unserer Website bei Vercel Inc. (340 S Lemon Ave #4133, Walnut, CA 91789, USA). Die personenbezogenen Daten, die auf dieser Website erfasst werden, werden auf den Servern des Hosters gespeichert. Hierbei kann es sich v.a. um IP-Adressen, Kontaktanfragen und Meta- und Kommunikationsdaten handeln.</p>
        <p>Weitere Informationen entnehmen Sie der Datenschutzerklärung von Vercel:{' '}
          <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">
            https://vercel.com/legal/privacy-policy
          </a>
        </p>

        <p><strong>10. Vercel Analytics</strong></p>
        <p>Wir verwenden Vercel Analytics, um anonymisierte Statistiken zur Website-Nutzung zu erfassen und die Performance zu verbessern. Vercel Analytics verwendet keine Cookies und erfasst keine personenbezogenen Daten. IP-Adressen werden nicht gespeichert. Die Nutzung erfolgt nur nach Ihrer Einwilligung über den Cookie-Consent-Banner.</p>

        <p><strong>11. Google Analytics 4</strong></p>
        <p>Sofern von uns aktiviert, verwenden wir Google Analytics 4, einen Webanalysedienst der Google Ireland Limited (Gordon House, Barrow Street, Dublin 4, Irland; Mutterunternehmen: Google LLC, USA). Google Analytics verwendet Cookies bzw. vergleichbare Technologien, die eine Analyse der Benutzung unserer Website ermöglichen (z. B. besuchte Seiten, Verweildauer, Herkunft der Zugriffe). Diese Informationen werden an Server von Google übertragen und dort verarbeitet. Für die Übermittlung in die USA stützen wir uns auf die EU-Standardvertragsklauseln von Google. Das Skript wird erst geladen, nachdem Sie im Cookie-Consent-Banner „Alle Akzeptieren" ausgewählt haben. Rechtsgrundlage ist Art. 6 Abs. 1 lit. a DSGVO (Einwilligung); Sie können Ihre Einwilligung jederzeit über die Cookie-Einstellungen im Footer widerrufen.</p>
        <p>Weitere Informationen entnehmen Sie der Datenschutzerklärung von Google:{' '}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
            https://policies.google.com/privacy
          </a>
        </p>

        <p><strong>12. Meta Pixel (Facebook/Instagram)</strong></p>
        <p>Sofern von uns aktiviert, verwenden wir den Meta Pixel der Meta Platforms Ireland Limited (4 Grand Canal Square, Dublin 2, Irland; Mutterunternehmen: Meta Platforms, Inc., USA), um die Wirksamkeit unserer Werbeanzeigen auf Facebook und Instagram zu messen und Besuchern relevantere Anzeigen zu zeigen (Retargeting). Dabei wird ein Cookie gesetzt und Ihr Browser über den Besuch dieser Website sowie Ihre Interaktionen informiert. Für die Übermittlung in die USA stützen wir uns auf die EU-Standardvertragsklauseln von Meta. Das Skript wird erst geladen, nachdem Sie im Cookie-Consent-Banner „Alle Akzeptieren" ausgewählt haben. Rechtsgrundlage ist Art. 6 Abs. 1 lit. a DSGVO (Einwilligung); Sie können Ihre Einwilligung jederzeit über die Cookie-Einstellungen im Footer widerrufen.</p>
        <p>Weitere Informationen sowie Widerspruchsmöglichkeiten entnehmen Sie der Datenschutzerklärung von Meta:{' '}
          <a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer">
            https://www.facebook.com/privacy/policy/
          </a>
        </p>

        <p><strong>13. SSL/TLS-Verschlüsselung</strong></p>
        <p>Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte, wie zum Beispiel Anfragen, die Sie an uns als Seitenbetreiber senden, eine SSL- bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie daran, dass die Adresszeile des Browsers von „http://" auf „https://" wechselt und an dem Schloss-Symbol in Ihrer Browserzeile.</p>

        <p><strong>14. Ihre Betroffenenrechte</strong></p>
        <p>Sie haben folgende Rechte hinsichtlich Ihrer personenbezogenen Daten:</p>
        <ul>
          <li>Recht auf Auskunft (Art. 15 DSGVO)</li>
          <li>Recht auf Berichtigung (Art. 16 DSGVO)</li>
          <li>Recht auf Löschung (Art. 17 DSGVO)</li>
          <li>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
          <li>Recht auf Datenübertragbarkeit (Art. 20 DSGVO)</li>
          <li>Recht auf Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
          <li>Recht auf Widerruf erteilter Einwilligungen (Art. 7 Abs. 3 DSGVO)</li>
          <li>Beschwerderecht bei einer Aufsichtsbehörde (Art. 77 DSGVO)</li>
        </ul>
        <p>Die zuständige Aufsichtsbehörde ist: Berliner Beauftragte für Datenschutz und Informationsfreiheit, Friedrichstr. 219, 10969 Berlin.</p>

        <p><strong>15. Aufbewahrungsdauer</strong></p>
        <p>Sofern innerhalb dieser Datenschutzerklärung keine speziellere Speicherdauer genannt wurde, verbleiben Ihre personenbezogenen Daten bei uns, bis der Zweck für die Datenverarbeitung entfällt. Gesetzliche Aufbewahrungspflichten bleiben unberührt.</p>

        <p><strong>16. Schriftarten (Self-Hosted)</strong></p>
        <p>Diese Website verwendet die Schriftarten „Special Gothic Expanded One" und „SUSE Mono" sowie auf der digitalen Visitenkarte „Manrope" und „Instrument Serif". Die Schriftarten sind lokal auf unserem Server gehostet. Es werden keine Verbindungen zu externen Servern (z.B. Google) hergestellt. Somit werden keine personenbezogenen Daten (z.B. Ihre IP-Adresse) an Dritte übertragen.</p>
      </>
    ),
  },
};
