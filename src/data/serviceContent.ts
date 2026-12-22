export type Lang = 'en' | 'de' | 'tr';

export interface ServicePageContent {
  metaTitle: string;
  metaDescription: string;
  overline: string;
  h1: string;
  /** Two to four self-contained sentences: what it is, for whom, what the
   *  client gets. Shown under the hero as "In short" and used as the
   *  Service description in JSON-LD, so a search engine or AI assistant can
   *  quote it without the rest of the page. Facts only. */
  summary: string;
  intro: string[];
  features: { title: string; desc: string }[];
  process: { title: string; desc: string }[];
  faq: { q: string; a: string }[];
  ctaTitle: string;
  ctaText: string;
  relatedWorkIds: string[];
}

/**
 * Long-form, per-service, per-language content for the dedicated
 * landing pages. Kept outside i18next (flat key/value store) because this
 * is structured content — arrays of features/process/FAQ — not simple UI
 * strings.
 */
export const serviceContent: Record<string, Record<Lang, ServicePageContent>> = {
  'web-saas-development': {
    en: {
      metaTitle: 'Web Design & Software Development Berlin | 1618 Digital',
      metaDescription:
        'Custom websites, web apps and SaaS platforms built in Berlin. Fast, high-converting, and engineered to grow your business.',
      overline: 'WEB & SOFTWARE',
      h1: 'Web Design & SaaS Development in Berlin',
      summary:
        '1618 Digital is a web and software studio in Berlin that builds websites, web apps, booking systems, customer portals and SaaS products for restaurants, event businesses and small to mid-sized companies. Everything is hand-coded with React instead of a page builder. A focused landing page typically takes 2–3 weeks, a business platform or SaaS MVP 6–10 weeks, and you receive a written quote with fixed scope and price before work begins.',
      intro: [
        'We design and build websites and web applications that are fast, easy to manage, and built to convert visitors into customers — from single-page landing sites to multi-page business platforms with booking, payments, and custom dashboards.',
        'For brands that need more than a website, we build bespoke SaaS products: booking engines, internal tools, customer portals and interactive product configurators — engineered with the same precision as our visual work, backed by the Golden Ratio philosophy that defines everything we make.',
      ],
      features: [
        { title: 'Custom Websites & Landing Pages', desc: 'Hand-built with React, optimized for speed, accessibility and search engines — no bloated page builders.' },
        { title: 'Web Applications & Dashboards', desc: 'Internal tools, client portals and booking systems tailored to your exact workflow.' },
        { title: '3D Product Configurators', desc: 'Interactive 3D experiences for e-commerce and product showcases that keep visitors engaged.' },
        { title: 'SaaS MVP Development', desc: 'From idea to working product — React & Firebase stacks built for real users, not just demos.' },
        { title: 'Multilingual & SEO-Ready', desc: 'Structured for German, English and Turkish audiences with technical SEO built in from day one.' },
        { title: 'Ongoing Support', desc: 'We stay involved after launch — updates, monitoring and iteration as your business grows.' },
      ],
      process: [
        { title: 'Discovery & Architecture', desc: 'We map your goals, users and content into a clear sitemap and technical plan before a single line of code is written.' },
        { title: 'Design & Build', desc: 'Interface design and development happen in parallel, with regular checkpoints so you always see real progress.' },
        { title: 'Launch & Iterate', desc: 'We deploy, monitor performance, and keep refining based on real visitor data after go-live.' },
      ],
      faq: [
        { q: 'How long does a website project take?', a: 'A focused landing page typically takes 2–3 weeks; a full business platform or SaaS MVP takes 6–10 weeks, depending on scope.' },
        { q: 'Do you build on a page builder like Wix or WordPress?', a: 'No — we hand-code with React for full control over performance, SEO and design, which page builders can\'t match.' },
        { q: 'Can you redesign my existing website?', a: 'Yes. We regularly rebuild underperforming sites, migrating content and improving speed, structure and conversion along the way.' },
      ],
      ctaTitle: 'Have a web or software project in mind?',
      ctaText: 'Tell us about your goals and we\'ll map out the fastest path to a live, working product.',
      relatedWorkIds: ['nuraluxe', 'masterkfz', 'esimurg', 'donerbros', 'sera'],
    },
    de: {
      metaTitle: 'Webdesign Berlin & Software entwickeln lassen | 1618 Digital',
      metaDescription:
        'Individuelle Websites, Web-Apps und SaaS-Plattformen aus Berlin. Schnell, conversion-stark und auf Wachstum ausgelegt.',
      overline: 'WEB & SOFTWARE',
      h1: 'Webdesign & SaaS-Entwicklung in Berlin',
      summary:
        '1618 Digital ist ein Web- und Softwarestudio in Berlin und entwickelt Websites, Web-Apps, Buchungssysteme, Kundenportale und SaaS-Produkte für Gastronomie, Eventbetriebe und kleine bis mittlere Unternehmen. Alles wird mit React von Hand programmiert, nicht mit einem Baukasten. Eine fokussierte Landingpage dauert in der Regel 2–3 Wochen, eine Business-Plattform oder ein SaaS-MVP 6–10 Wochen, und Sie erhalten vor Beginn der Arbeit ein schriftliches Angebot mit festem Umfang und Preis.',
      intro: [
        'Wir entwerfen und entwickeln Websites und Web-Anwendungen, die schnell laden, einfach zu pflegen sind und Besucher zu Kunden machen — von der Landingpage bis zur mehrseitigen Business-Plattform mit Buchung, Zahlung und individuellem Dashboard.',
        'Für Marken, die mehr als eine Website brauchen, entwickeln wir maßgeschneiderte SaaS-Produkte: Buchungssysteme, interne Tools, Kundenportale und interaktive Produktkonfiguratoren — mit derselben Präzision wie unsere visuelle Arbeit, geprägt von der Goldenen-Schnitt-Philosophie, die alles bei uns bestimmt.',
      ],
      features: [
        { title: 'Individuelle Websites & Landingpages', desc: 'Handgebaut mit React, optimiert für Geschwindigkeit, Barrierefreiheit und Suchmaschinen — keine überladenen Baukästen.' },
        { title: 'Web-Anwendungen & Dashboards', desc: 'Interne Tools, Kundenportale und Buchungssysteme, exakt auf Ihren Workflow zugeschnitten.' },
        { title: '3D-Produktkonfiguratoren', desc: 'Interaktive 3D-Erlebnisse für E-Commerce und Produktpräsentationen, die Besucher wirklich binden.' },
        { title: 'SaaS-MVP-Entwicklung', desc: 'Von der Idee zum funktionierenden Produkt — React- & Firebase-Stacks für echte Nutzer, nicht nur Demos.' },
        { title: 'Mehrsprachig & SEO-bereit', desc: 'Strukturiert für deutsches, englisches und türkisches Publikum, technisches SEO von Anfang an integriert.' },
        { title: 'Laufende Betreuung', desc: 'Wir bleiben nach dem Launch dran — Updates, Monitoring und Weiterentwicklung mit Ihrem Wachstum.' },
      ],
      process: [
        { title: 'Analyse & Architektur', desc: 'Wir übersetzen Ihre Ziele, Nutzer und Inhalte in eine klare Sitemap und einen technischen Plan, bevor eine Zeile Code geschrieben wird.' },
        { title: 'Design & Umsetzung', desc: 'Interface-Design und Entwicklung laufen parallel, mit regelmäßigen Abstimmungen, damit Sie stets echten Fortschritt sehen.' },
        { title: 'Launch & Optimierung', desc: 'Wir gehen live, überwachen die Performance und verfeinern kontinuierlich anhand echter Besucherdaten.' },
      ],
      faq: [
        { q: 'Wie lange dauert ein Website-Projekt?', a: 'Eine fokussierte Landingpage dauert in der Regel 2–3 Wochen; eine vollständige Business-Plattform oder ein SaaS-MVP 6–10 Wochen, je nach Umfang.' },
        { q: 'Arbeiten Sie mit Baukästen wie Wix oder WordPress?', a: 'Nein — wir programmieren mit React für volle Kontrolle über Performance, SEO und Design, was Baukästen nicht bieten können.' },
        { q: 'Können Sie meine bestehende Website neu gestalten?', a: 'Ja. Wir bauen regelmäßig unterperformende Websites neu auf, migrieren Inhalte und verbessern dabei Geschwindigkeit, Struktur und Conversion.' },
      ],
      ctaTitle: 'Haben Sie ein Web- oder Software-Projekt im Kopf?',
      ctaText: 'Erzählen Sie uns von Ihren Zielen — wir zeigen den schnellsten Weg zu einem funktionierenden, live geschalteten Produkt.',
      relatedWorkIds: ['nuraluxe', 'masterkfz', 'esimurg', 'donerbros', 'sera'],
    },
    tr: {
      metaTitle: 'Berlin Web Tasarım & Yazılım Geliştirme | 1618 Digital',
      metaDescription:
        'Berlin merkezli özel web siteleri, web uygulamaları ve SaaS platformları. Hızlı, dönüşüm odaklı ve büyümeye göre kurgulanmış.',
      overline: 'WEB & YAZILIM',
      h1: 'Berlin\'de Web Tasarım & SaaS Geliştirme',
      summary:
        '1618 Digital, Berlin\'de restoranlar, etkinlik firmaları ve küçük-orta ölçekli işletmeler için web siteleri, web uygulamaları, rezervasyon sistemleri, müşteri portalları ve SaaS ürünleri geliştiren bir web ve yazılım stüdyosudur. Her şey hazır site aracıyla değil, React ile elle kodlanır. Odaklı bir landing page genellikle 2–3 hafta, bir iş platformu veya SaaS MVP 6–10 hafta sürer; iş başlamadan önce kapsamı ve fiyatı belli yazılı bir teklif alırsınız.',
      intro: [
        'Hızlı yüklenen, yönetimi kolay ve ziyaretçileri müşteriye dönüştüren web siteleri ve web uygulamaları tasarlıyor ve geliştiriyoruz — tek sayfalık açılış sayfalarından, rezervasyon ve ödeme entegrasyonlu çok sayfalı işletme platformlarına kadar.',
        'Bir web sitesinden fazlasına ihtiyaç duyan markalar için özel SaaS ürünleri geliştiriyoruz: rezervasyon motorları, iç araçlar, müşteri portalları ve interaktif ürün konfigüratörleri — görsel işlerimizdeki aynı hassasiyetle, her işimizi şekillendiren Altın Oran felsefesine dayanarak.',
      ],
      features: [
        { title: 'Özel Web Siteleri & Açılış Sayfaları', desc: 'React ile elle kodlanmış, hız, erişilebilirlik ve arama motorları için optimize edilmiş — şişkin site oluşturuculara gerek yok.' },
        { title: 'Web Uygulamaları & Panolar', desc: 'İş akışınıza tam uyan iç araçlar, müşteri portalları ve rezervasyon sistemleri.' },
        { title: '3D Ürün Konfigüratörleri', desc: 'E-ticaret ve ürün sunumları için ziyaretçiyi gerçekten meşgul eden interaktif 3D deneyimler.' },
        { title: 'SaaS MVP Geliştirme', desc: 'Fikirden çalışan ürüne — sadece demo değil, gerçek kullanıcılar için React & Firebase altyapısı.' },
        { title: 'Çok Dilli & SEO Hazır', desc: 'Almanca, İngilizce ve Türkçe kitleler için yapılandırılmış, teknik SEO baştan entegre.' },
        { title: 'Sürekli Destek', desc: 'Lansmandan sonra da yanınızdayız — güncellemeler, izleme ve işiniz büyüdükçe geliştirme.' },
      ],
      process: [
        { title: 'Keşif & Mimari', desc: 'Tek satır kod yazılmadan önce hedeflerinizi, kullanıcılarınızı ve içeriğinizi net bir site haritası ve teknik plana dönüştürüyoruz.' },
        { title: 'Tasarım & Geliştirme', desc: 'Arayüz tasarımı ve geliştirme paralel ilerler; düzenli kontrol noktalarıyla gerçek ilerlemeyi her zaman görürsünüz.' },
        { title: 'Yayın & İyileştirme', desc: 'Canlıya alır, performansı izler ve gerçek ziyaretçi verilerine göre sürekli iyileştiririz.' },
      ],
      faq: [
        { q: 'Bir web sitesi projesi ne kadar sürer?', a: 'Odaklı bir açılış sayfası genelde 2-3 hafta sürer; kapsamına göre tam bir işletme platformu veya SaaS MVP\'si 6-10 hafta sürer.' },
        { q: 'Wix veya WordPress gibi site oluşturucular kullanıyor musunuz?', a: 'Hayır — performans, SEO ve tasarım üzerinde tam kontrol için React ile elle kodluyoruz; site oluşturucular bunu sağlayamaz.' },
        { q: 'Mevcut web sitemi yeniden tasarlayabilir misiniz?', a: 'Evet. Düşük performanslı siteleri düzenli olarak yeniden kuruyor, içeriği taşıyor, hızı, yapıyı ve dönüşümü iyileştiriyoruz.' },
      ],
      ctaTitle: 'Aklınızda bir web veya yazılım projesi mi var?',
      ctaText: 'Hedeflerinizi bize anlatın, canlıya alınmış çalışan bir ürüne en hızlı yolu birlikte planlayalım.',
      relatedWorkIds: ['nuraluxe', 'masterkfz', 'esimurg', 'donerbros', 'sera'],
    },
  },

  // Search demand behind the wording (Semrush, DE, Dec 2026, per month):
  // "KI-Agenten" 4,400, "KI-Telefonassistent" 2,400, "KI-Automatisierung"
  // 1,900. "KI-Agentur Berlin" is small but easy to rank for. No results or
  // figures are claimed here that the studio cannot back up.
  'ai-agents-automation': {
    en: {
      metaTitle: 'AI Agents & Automation Berlin | 1618 Digital',
      metaDescription:
        'AI agents, chatbots and phone assistants that answer enquiries, book appointments and handle routine work. Custom-built in Berlin, GDPR in mind, fixed quote.',
      overline: 'AI & AUTOMATION',
      h1: 'AI Agents & Automation for Businesses',
      summary:
        'An AI agent is software that understands a request in plain language and then completes the task itself: it answers, books an appointment, prepares a quote or updates your system. 1618 Digital in Berlin builds AI agents, chatbots, phone assistants and automations for small and mid-sized businesses in German, English and Turkish, connected to the tools they already use. You receive a written quote with fixed scope and price before any work begins.',
      intro: [
        'Most small businesses do not lose customers because of poor work, but because nobody had time to reply. An AI agent picks up at exactly that point: it answers questions day and night, books appointments, sorts enquiries and hands over to your team when a person is needed.',
        'We do not sell a finished bot with your logo on it. We look at where your hours go, build an agent for that one job, connect it to your calendar, inbox or shop system, and only then move on to the next one.',
      ],
      features: [
        { title: 'AI Chatbots & Website Assistants', desc: 'Answers from your own content: opening hours, prices, services, menu. In the visitor\'s language, and with a clear path to a person.' },
        { title: 'AI Phone Assistants', desc: 'Takes calls when nobody can: notes the request, books a table or an appointment and sends you the summary.' },
        { title: 'Email & WhatsApp Agents', desc: 'Reads incoming enquiries, sorts them, drafts the reply and puts it in front of you for approval.' },
        { title: 'Workflow Automation', desc: 'Quotes, invoices, reminders and data transfer between your tools run by themselves instead of by copy and paste.' },
        { title: 'Company Knowledge Search', desc: 'Your team asks a question and gets the answer from your own documents, including the source.' },
        { title: 'AI Inside Your Software', desc: 'We add AI functions to websites, portals and apps, existing ones or new ones we build for you.' },
      ],
      process: [
        { title: 'Find the Right Task', desc: 'In a free intro call we look for the one recurring task where an agent saves you the most time. If a simple automation is enough, we say so.' },
        { title: 'Build & Test', desc: 'We build the agent with your content and test it on real cases from your business, including the ones it should refuse or hand over.' },
        { title: 'Launch & Supervise', desc: 'It starts with your approval on every step. You extend its freedom as it proves itself, and we keep adjusting it.' },
      ],
      faq: [
        { q: 'What is the difference between a chatbot and an AI agent?', a: 'A chatbot answers, an AI agent acts. A chatbot tells a guest your opening hours; an agent checks the calendar, books the table and sends the confirmation. Technically both use a language model, but the agent also has access to tools such as calendar, email or your shop system.' },
        { q: 'What does an AI agent cost?', a: 'It depends on how many systems it has to connect to and how much it may decide on its own. There are two parts: the one-time build and the running costs for the AI model and hosting. Both are listed in the written quote you receive before work begins.' },
        { q: 'Is an AI agent GDPR-compliant?', a: 'It can be, if it is planned that way: only the data the task needs, a data processing agreement with every provider involved, and processing in the EU where possible. We settle these points before building, and your privacy policy is updated accordingly.' },
        { q: 'Do I have to tell customers that they are talking to an AI?', a: 'Yes. Since 2 August 2026 the EU AI Act (Article 50) requires that people are informed when they interact with an AI system, unless it is obvious. Our agents introduce themselves as AI from the first message or the first sentence of a call.' },
        { q: 'What happens when the AI does not know the answer?', a: 'It says so and hands over to a person, with the conversation so far. We define together which topics the agent never handles alone, for example complaints, refunds or legal questions.' },
      ],
      ctaTitle: 'Which task would you like to hand over?',
      ctaText: 'Describe one job that keeps coming back. We tell you honestly whether an AI agent, a simple automation or nothing at all is the right answer.',
      relatedWorkIds: ['medisade', 'esimurg', 'sera'],
    },
    de: {
      metaTitle: 'KI-Agenten & KI-Automatisierung Berlin | 1618 Digital',
      metaDescription:
        'KI-Agenten, Chatbots und KI-Telefonassistenten, die Anfragen beantworten, Termine buchen und Routine erledigen. Individuell aus Berlin, DSGVO mitgedacht.',
      overline: 'KI & AUTOMATISIERUNG',
      h1: 'KI-Agenten & Automatisierung für Unternehmen',
      summary:
        'Ein KI-Agent ist eine Software, die eine Anfrage in normaler Sprache versteht und die Aufgabe dann selbst erledigt: Sie antwortet, bucht einen Termin, bereitet ein Angebot vor oder pflegt Ihr System. 1618 Digital in Berlin entwickelt KI-Agenten, Chatbots, Telefonassistenten und Automatisierungen für kleine und mittlere Unternehmen auf Deutsch, Englisch und Türkisch, verbunden mit den Programmen, die Sie schon nutzen. Vor Beginn der Arbeit erhalten Sie ein schriftliches Angebot mit festem Umfang und Preis.',
      intro: [
        'Die meisten kleinen Unternehmen verlieren Kunden nicht wegen schlechter Arbeit, sondern weil niemand Zeit hatte zu antworten. Genau dort setzt ein KI-Agent an: Er beantwortet Fragen Tag und Nacht, bucht Termine, sortiert Anfragen und übergibt an Ihr Team, sobald ein Mensch gebraucht wird.',
        'Wir verkaufen keinen fertigen Bot mit Ihrem Logo. Wir schauen, wo Ihre Stunden bleiben, bauen einen Agenten für genau diese eine Aufgabe, verbinden ihn mit Kalender, Postfach oder Shopsystem und gehen erst danach die nächste an.',
      ],
      features: [
        { title: 'KI-Chatbots & Website-Assistenten', desc: 'Antworten aus Ihren eigenen Inhalten: Öffnungszeiten, Preise, Leistungen, Speisekarte. In der Sprache des Besuchers und mit klarem Weg zu einem Menschen.' },
        { title: 'KI-Telefonassistenten', desc: 'Nehmen Anrufe an, wenn niemand kann: notieren das Anliegen, buchen Tisch oder Termin und schicken Ihnen die Zusammenfassung.' },
        { title: 'E-Mail- & WhatsApp-Agenten', desc: 'Lesen eingehende Anfragen, sortieren sie, entwerfen die Antwort und legen sie Ihnen zur Freigabe vor.' },
        { title: 'Prozess-Automatisierung', desc: 'Angebote, Rechnungen, Erinnerungen und Datenübertragung zwischen Ihren Programmen laufen von selbst statt per Copy-and-paste.' },
        { title: 'Suche im Firmenwissen', desc: 'Ihr Team stellt eine Frage und bekommt die Antwort aus Ihren eigenen Dokumenten, mit Quellenangabe.' },
        { title: 'KI in Ihrer Software', desc: 'Wir ergänzen Websites, Portale und Apps um KI-Funktionen, bestehende ebenso wie neue, die wir für Sie bauen.' },
      ],
      process: [
        { title: 'Die richtige Aufgabe finden', desc: 'Im kostenlosen Erstgespräch suchen wir die eine wiederkehrende Aufgabe, bei der ein Agent Ihnen am meisten Zeit spart. Reicht eine einfache Automatisierung, sagen wir das.' },
        { title: 'Bauen & testen', desc: 'Wir bauen den Agenten mit Ihren Inhalten und testen ihn an echten Fällen aus Ihrem Betrieb, auch an denen, die er ablehnen oder übergeben soll.' },
        { title: 'Starten & begleiten', desc: 'Er startet mit Ihrer Freigabe bei jedem Schritt. Sie geben ihm mehr Freiraum, wenn er sich bewährt, und wir justieren nach.' },
      ],
      faq: [
        { q: 'Was ist der Unterschied zwischen Chatbot und KI-Agent?', a: 'Ein Chatbot antwortet, ein KI-Agent handelt. Der Chatbot nennt dem Gast die Öffnungszeiten; der Agent prüft den Kalender, reserviert den Tisch und schickt die Bestätigung. Technisch nutzen beide ein Sprachmodell, der Agent hat zusätzlich Zugriff auf Werkzeuge wie Kalender, E-Mail oder Shopsystem.' },
        { q: 'Was kostet ein KI-Agent?', a: 'Das hängt davon ab, mit wie vielen Systemen er verbunden wird und wie viel er allein entscheiden darf. Es gibt zwei Teile: die einmalige Entwicklung und die laufenden Kosten für KI-Modell und Hosting. Beides steht im schriftlichen Angebot, das Sie vor Beginn der Arbeit erhalten.' },
        { q: 'Ist ein KI-Agent DSGVO-konform?', a: 'Er kann es sein, wenn er so geplant wird: nur die Daten, die die Aufgabe braucht, ein Auftragsverarbeitungsvertrag mit jedem beteiligten Anbieter und Verarbeitung in der EU, wo immer möglich. Diese Punkte klären wir vor der Entwicklung, und Ihre Datenschutzerklärung wird entsprechend ergänzt.' },
        { q: 'Muss ich Kunden sagen, dass sie mit einer KI sprechen?', a: 'Ja. Seit dem 2. August 2026 verlangt die KI-Verordnung der EU (Artikel 50), dass Menschen informiert werden, wenn sie mit einem KI-System interagieren, sofern es nicht offensichtlich ist. Unsere Agenten stellen sich ab der ersten Nachricht oder dem ersten Satz am Telefon als KI vor.' },
        { q: 'Was passiert, wenn die KI eine Antwort nicht kennt?', a: 'Sie sagt das und übergibt an einen Menschen, mit dem bisherigen Gesprächsverlauf. Wir legen gemeinsam fest, welche Themen der Agent nie allein bearbeitet, zum Beispiel Beschwerden, Erstattungen oder Rechtsfragen.' },
      ],
      ctaTitle: 'Welche Aufgabe möchten Sie abgeben?',
      ctaText: 'Beschreiben Sie eine Arbeit, die immer wiederkommt. Wir sagen Ihnen ehrlich, ob ein KI-Agent, eine einfache Automatisierung oder gar nichts davon die richtige Antwort ist.',
      relatedWorkIds: ['medisade', 'esimurg', 'sera'],
    },
    tr: {
      metaTitle: 'Yapay Zekâ Ajanları & Otomasyon Berlin | 1618 Digital',
      metaDescription:
        'Soruları yanıtlayan, randevu alan ve rutin işleri üstlenen yapay zekâ ajanları, chatbotlar ve telefon asistanları. Berlin\'de işletmenize özel geliştirilir.',
      overline: 'YAPAY ZEKÂ & OTOMASYON',
      h1: 'İşletmeler için Yapay Zekâ Ajanları & Otomasyon',
      summary:
        'Yapay zekâ ajanı, günlük dille yazılan veya söylenen bir isteği anlayan ve işi kendisi tamamlayan bir yazılımdır: yanıt verir, randevu alır, teklif hazırlar veya sisteminizi günceller. Berlin merkezli 1618 Digital, küçük ve orta ölçekli işletmeler için Almanca, İngilizce ve Türkçe çalışan yapay zekâ ajanları, chatbotlar, telefon asistanları ve otomasyonlar geliştirir ve bunları zaten kullandığınız programlara bağlar. İş başlamadan önce kapsamı ve fiyatı belli yazılı bir teklif alırsınız.',
      intro: [
        'Küçük işletmelerin çoğu müşteriyi kötü iş yüzünden değil, kimsenin yanıt verecek vakti olmadığı için kaybeder. Yapay zekâ ajanı tam bu noktada devreye girer: soruları gece gündüz yanıtlar, randevu alır, talepleri ayırır ve bir insana ihtiyaç olduğunda ekibinize devreder.',
        'Üzerine logonuzu koyduğumuz hazır bir bot satmıyoruz. Saatlerinizin nereye gittiğine bakıyor, tek bir iş için bir ajan geliştiriyor, onu takviminize, e-postanıza veya mağaza sisteminize bağlıyor, sonraki işe ancak ondan sonra geçiyoruz.',
      ],
      features: [
        { title: 'Yapay Zekâ Chatbotları & Site Asistanları', desc: 'Kendi içeriğinizden yanıtlar: çalışma saatleri, fiyatlar, hizmetler, menü. Ziyaretçinin dilinde ve bir insana ulaşmanın net yoluyla.' },
        { title: 'Yapay Zekâ Telefon Asistanları', desc: 'Kimse açamadığında aramayı yanıtlar: isteği not eder, masa veya randevu ayırır ve özeti size gönderir.' },
        { title: 'E-posta & WhatsApp Ajanları', desc: 'Gelen talepleri okur, ayırır, yanıtı hazırlar ve onayınıza sunar.' },
        { title: 'Süreç Otomasyonu', desc: 'Teklifler, faturalar, hatırlatmalar ve programlar arası veri aktarımı kopyala-yapıştır yerine kendiliğinden yürür.' },
        { title: 'Şirket Bilgisinde Arama', desc: 'Ekibiniz soruyu sorar, yanıtı kendi belgelerinizden kaynağıyla birlikte alır.' },
        { title: 'Yazılımınızın İçinde Yapay Zekâ', desc: 'Web sitelerine, portallara ve uygulamalara yapay zekâ işlevleri ekliyoruz; mevcut olanlara da, sizin için geliştirdiklerimize de.' },
      ],
      process: [
        { title: 'Doğru İşi Bulmak', desc: 'Ücretsiz ön görüşmede bir ajanın size en çok zaman kazandıracağı tekrarlayan işi arıyoruz. Basit bir otomasyon yetiyorsa bunu söylüyoruz.' },
        { title: 'Geliştirme & Test', desc: 'Ajanı sizin içeriğinizle geliştiriyor ve işletmenizden gerçek örneklerle test ediyoruz; reddetmesi veya devretmesi gerekenler dahil.' },
        { title: 'Yayın & Takip', desc: 'Her adımda sizin onayınızla başlar. Kendini kanıtladıkça ona daha fazla alan açarsınız, biz de ayarlamaya devam ederiz.' },
      ],
      faq: [
        { q: 'Chatbot ile yapay zekâ ajanı arasındaki fark nedir?', a: 'Chatbot yanıtlar, yapay zekâ ajanı iş yapar. Chatbot misafire çalışma saatlerini söyler; ajan takvimi kontrol eder, masayı ayırır ve onayı gönderir. Teknik olarak ikisi de bir dil modeli kullanır, ajanın ayrıca takvim, e-posta veya mağaza sistemi gibi araçlara erişimi vardır.' },
        { q: 'Bir yapay zekâ ajanının maliyeti nedir?', a: 'Kaç sisteme bağlanacağına ve ne kadarına kendi başına karar vereceğine bağlıdır. İki kalem vardır: tek seferlik geliştirme ve yapay zekâ modeli ile barındırma için süregelen giderler. İkisi de iş başlamadan önce aldığınız yazılı teklifte yer alır.' },
        { q: 'Yapay zekâ ajanı DSGVO\'ya (GDPR) uygun mu?', a: 'Öyle planlanırsa olabilir: yalnızca işin gerektirdiği veriler, sürece dahil her sağlayıcıyla veri işleme sözleşmesi ve mümkün olan her yerde AB içinde işleme. Bu noktaları geliştirmeden önce netleştiriyoruz, gizlilik metniniz de buna göre güncelleniyor.' },
        { q: 'Müşterilere yapay zekâ ile konuştuklarını söylemem gerekir mi?', a: 'Evet. AB Yapay Zekâ Yasası (Madde 50), 2 Ağustos 2026\'dan beri açıkça belli olmadığı sürece insanların bir yapay zekâ sistemiyle iletişim kurduklarında bilgilendirilmesini zorunlu kılıyor. Ajanlarımız ilk mesajda veya telefondaki ilk cümlede kendilerini yapay zekâ olarak tanıtır.' },
        { q: 'Yapay zekâ yanıtı bilmediğinde ne olur?', a: 'Bunu söyler ve o ana kadarki görüşmeyle birlikte bir insana devreder. Ajanın hangi konuları asla tek başına ele almayacağını birlikte belirliyoruz; örneğin şikâyetler, iadeler veya hukuki sorular.' },
      ],
      ctaTitle: 'Hangi işi devretmek istersiniz?',
      ctaText: 'Sürekli tekrarlanan bir işi anlatın. Doğru yanıtın bir yapay zekâ ajanı mı, basit bir otomasyon mu, yoksa hiçbiri mi olduğunu size dürüstçe söyleyelim.',
      relatedWorkIds: ['medisade', 'esimurg', 'sera'],
    },
  },
  'digital-menus': {
    en: {
      metaTitle: 'QR Code Menus & Digital Menu Boards Berlin | 1618 Digital',
      metaDescription:
        'QR code menus and animated TV menu boards for cafés and restaurants in Berlin. Multilingual, with allergens, updated everywhere from one source.',
      overline: 'DIGITAL MENUS',
      h1: 'QR Code Menus & Digital Menu Boards in Berlin',
      summary:
        'A QR code menu is a menu that guests open in their phone\'s browser by scanning a code at the table, without an app or login. 1618 Digital builds QR code menus and animated TV menu boards for cafés, restaurants and bars in Berlin, both fed from the same data: a new price or a sold-out dish is changed once and appears on every table and every screen. Allergens and several languages are included, and the TV you already own is usually enough.',
      intro: [
        'A printed menu is out of date the day a price changes. We build digital menus for cafés, restaurants and bars: a QR code menu guests open on their own phone at the table, and animated menu boards that run on the TV screen above your counter.',
        'Both draw on the same menu data, so one change to a dish or a price shows up on every table and every screen at once — in German, English, Turkish or whichever languages your guests speak.',
      ],
      features: [
        { title: 'QR Code Menus', desc: 'Opens instantly in the phone\'s browser — no app, no login, no tracking cookies. Your design, your photos, your categories.' },
        { title: 'Animated TV Menu Boards', desc: 'Moving dishes, rotating specials and clear prices on any smart TV or a small HDMI player behind the screen.' },
        { title: 'One Source, Every Screen', desc: 'Table menu and screens share the same data — a new price or a sold-out dish is changed once, not on every sign.' },
        { title: 'Multilingual', desc: 'German, English, Turkish and more, switchable by the guest with one tap.' },
        { title: 'Allergens & Additives', desc: 'Labelling per dish, kept next to the dish it belongs to instead of on a separate sheet.' },
        { title: 'Table Tents & Stickers', desc: 'We design the printed QR codes for tables, windows and the counter to match your brand.' },
      ],
      process: [
        { title: 'Menu & Brand', desc: 'We take your current menu, photos and look, and agree on the categories, languages and screens you need.' },
        { title: 'Design & Animation', desc: 'We design the QR menu and the TV boards together, so the table and the wall look like one brand.' },
        { title: 'Set-up & Hand-over', desc: 'We put the menu live, set up the screens on site and print the QR codes — ready for the next service.' },
      ],
      faq: [
        { q: 'Do my guests need to install an app?', a: 'No. The QR code opens a normal web page in the phone\'s browser, which works on every current smartphone.' },
        { q: 'What hardware do I need for the TV menu boards?', a: 'Usually the TV you already have. A smart TV with a browser or a small, inexpensive HDMI player is enough — we advise on what fits your space.' },
        { q: 'How are prices and dishes changed?', a: 'Centrally, in one place: a change updates the QR menu and every screen at once. Whether you edit yourself or we do it for you is agreed per project.' },
      ],
      ctaTitle: 'Want a menu that is always up to date?',
      ctaText: 'Send us your current menu and tell us about your screens — we\'ll show you how it would look in your café or restaurant.',
      relatedWorkIds: ['taka'],
    },
    de: {
      metaTitle: 'Digitale Speisekarte & QR-Code-Speisekarte | 1618 Digital',
      metaDescription:
        'QR-Code-Speisekarten und animierte TV-Menüboards für Cafés und Restaurants in Berlin. Mehrsprachig, mit Allergenen, aus einer Quelle überall aktuell.',
      overline: 'DIGITALE MENÜS',
      h1: 'QR-Code-Speisekarten & digitale Menüboards in Berlin',
      summary:
        'Eine digitale Speisekarte per QR-Code öffnen Gäste am Tisch im Browser ihres Handys, ohne App und ohne Login. 1618 Digital baut QR-Code-Speisekarten und animierte TV-Menüboards für Cafés, Restaurants und Bars in Berlin, beide aus derselben Datenquelle: Ein neuer Preis oder ein ausverkauftes Gericht wird einmal geändert und erscheint an jedem Tisch und auf jedem Bildschirm. Allergene und mehrere Sprachen sind enthalten, und meist genügt der Fernseher, den Sie schon haben.',
      intro: [
        'Eine gedruckte Karte ist veraltet, sobald sich ein Preis ändert. Wir bauen digitale Menüs für Cafés, Restaurants und Bars: eine QR-Code-Speisekarte, die Gäste am Tisch auf dem eigenen Handy öffnen, und animierte Menüboards für den Bildschirm über Ihrer Theke.',
        'Beide greifen auf dieselben Menüdaten zu — eine Änderung an Gericht oder Preis erscheint sofort auf jedem Tisch und jedem Bildschirm, auf Deutsch, Englisch, Türkisch oder in den Sprachen Ihrer Gäste.',
      ],
      features: [
        { title: 'QR-Code-Speisekarten', desc: 'Öffnet sich sofort im Browser des Handys — keine App, kein Login, keine Tracking-Cookies. Ihr Design, Ihre Fotos, Ihre Kategorien.' },
        { title: 'Animierte TV-Menüboards', desc: 'Bewegte Gerichte, wechselnde Angebote und klare Preise auf jedem Smart-TV oder über einen kleinen HDMI-Player.' },
        { title: 'Eine Quelle, jeder Bildschirm', desc: 'Tischkarte und Bildschirme teilen dieselben Daten — ein neuer Preis oder ein ausverkauftes Gericht wird einmal geändert, nicht an jedem Schild.' },
        { title: 'Mehrsprachig', desc: 'Deutsch, Englisch, Türkisch und mehr — der Gast wechselt mit einem Tipp.' },
        { title: 'Allergene & Zusatzstoffe', desc: 'Kennzeichnung direkt am Gericht statt auf einem separaten Zettel.' },
        { title: 'Tischaufsteller & Sticker', desc: 'Wir gestalten die gedruckten QR-Codes für Tisch, Fenster und Theke passend zu Ihrer Marke.' },
      ],
      process: [
        { title: 'Karte & Marke', desc: 'Wir übernehmen Ihre aktuelle Karte, Fotos und Ihren Look und legen Kategorien, Sprachen und Bildschirme fest.' },
        { title: 'Design & Animation', desc: 'QR-Karte und TV-Boards entstehen gemeinsam, damit Tisch und Wand wie eine Marke aussehen.' },
        { title: 'Einrichtung & Übergabe', desc: 'Wir schalten die Karte live, richten die Bildschirme vor Ort ein und drucken die QR-Codes — bereit für den nächsten Service.' },
      ],
      faq: [
        { q: 'Müssen meine Gäste eine App installieren?', a: 'Nein. Der QR-Code öffnet eine normale Webseite im Browser des Handys — das funktioniert auf jedem aktuellen Smartphone.' },
        { q: 'Welche Hardware brauche ich für die TV-Menüboards?', a: 'Meist den Fernseher, den Sie schon haben. Ein Smart-TV mit Browser oder ein kleiner, günstiger HDMI-Player reicht — wir beraten, was zu Ihrem Raum passt.' },
        { q: 'Wie werden Preise und Gerichte geändert?', a: 'Zentral an einer Stelle: Eine Änderung aktualisiert QR-Karte und alle Bildschirme gleichzeitig. Ob Sie selbst pflegen oder wir das übernehmen, legen wir pro Projekt fest.' },
      ],
      ctaTitle: 'Eine Karte, die immer aktuell ist?',
      ctaText: 'Schicken Sie uns Ihre aktuelle Karte und erzählen Sie uns von Ihren Bildschirmen — wir zeigen Ihnen, wie es in Ihrem Café oder Restaurant aussehen würde.',
      relatedWorkIds: ['taka'],
    },
    tr: {
      metaTitle: 'QR Kod Menü & Dijital Menü Panosu Berlin | 1618 Digital',
      metaDescription:
        'Berlin\'deki kafe ve restoranlar için QR kod menüler ve animasyonlu TV menü panoları. Çok dilli, alerjen bilgili, tek kaynaktan her yerde güncel.',
      overline: 'DİJİTAL MENÜLER',
      h1: 'Berlin\'de QR Kod Menüler & Dijital Menü Panoları',
      summary:
        'QR kod menü, misafirlerin masadaki kodu okutarak telefonunun tarayıcısında açtığı, uygulama ve giriş gerektirmeyen menüdür. 1618 Digital, Berlin\'deki kafe, restoran ve barlar için aynı veriden beslenen QR kod menüler ve animasyonlu TV menü panoları hazırlar: yeni bir fiyat veya tükenen bir yemek bir kez değiştirilir, her masada ve her ekranda görünür. Alerjenler ve birden fazla dil dahildir; çoğu zaman elinizdeki televizyon yeterlidir.',
      intro: [
        'Basılı bir menü, bir fiyat değiştiği gün eskir. Kafe, restoran ve barlar için dijital menüler yapıyoruz: misafirlerin masada kendi telefonlarıyla açtığı bir QR kod menü ve tezgâhınızın üstündeki TV ekranında dönen animasyonlu menü panoları.',
        'İkisi de aynı menü verisini kullanır — bir yemekte veya fiyatta yapılan değişiklik aynı anda her masada ve her ekranda görünür; Almanca, İngilizce, Türkçe ya da misafirlerinizin konuştuğu dillerde.',
      ],
      features: [
        { title: 'QR Kod Menüler', desc: 'Telefonun tarayıcısında anında açılır — uygulama yok, giriş yok, takip çerezi yok. Sizin tasarımınız, fotoğraflarınız, kategorileriniz.' },
        { title: 'Animasyonlu TV Menü Panoları', desc: 'Hareketli yemek görselleri, dönen kampanyalar ve net fiyatlar; her akıllı TV\'de veya ekranın arkasındaki küçük bir HDMI oynatıcıyla.' },
        { title: 'Tek Kaynak, Her Ekran', desc: 'Masa menüsü ve ekranlar aynı veriyi paylaşır — yeni bir fiyat ya da tükenen bir yemek bir kez değiştirilir, her tabelada ayrı ayrı değil.' },
        { title: 'Çok Dilli', desc: 'Almanca, İngilizce, Türkçe ve daha fazlası — misafir tek dokunuşla dil değiştirir.' },
        { title: 'Alerjenler & Katkı Maddeleri', desc: 'Etiketleme ayrı bir kâğıtta değil, doğrudan ait olduğu yemeğin yanında.' },
        { title: 'Masa Standları & Etiketler', desc: 'Masa, cam ve tezgâh için basılı QR kodları markanıza uygun olarak tasarlıyoruz.' },
      ],
      process: [
        { title: 'Menü & Marka', desc: 'Mevcut menünüzü, fotoğraflarınızı ve görünümünüzü alıyor; ihtiyacınız olan kategorileri, dilleri ve ekranları birlikte belirliyoruz.' },
        { title: 'Tasarım & Animasyon', desc: 'QR menü ve TV panolarını birlikte tasarlıyoruz; böylece masa ve duvar tek bir marka gibi görünür.' },
        { title: 'Kurulum & Teslim', desc: 'Menüyü yayına alıyor, ekranları yerinde kuruyor ve QR kodları basıyoruz — bir sonraki servise hazır.' },
      ],
      faq: [
        { q: 'Misafirlerimin bir uygulama yüklemesi gerekiyor mu?', a: 'Hayır. QR kod, telefonun tarayıcısında normal bir web sayfası açar — güncel her akıllı telefonda çalışır.' },
        { q: 'TV menü panoları için hangi donanım gerekiyor?', a: 'Genellikle zaten sahip olduğunuz televizyon. Tarayıcılı bir akıllı TV veya küçük, uygun fiyatlı bir HDMI oynatıcı yeterlidir — mekânınıza neyin uyduğu konusunda size danışmanlık veriyoruz.' },
        { q: 'Fiyatlar ve yemekler nasıl değiştiriliyor?', a: 'Merkezi olarak, tek bir yerden: bir değişiklik QR menüyü ve tüm ekranları aynı anda günceller. Güncellemeyi sizin mi yoksa bizim mi yapacağımızı proje bazında belirliyoruz.' },
      ],
      ctaTitle: 'Her zaman güncel bir menü ister misiniz?',
      ctaText: 'Mevcut menünüzü gönderin ve ekranlarınızdan bahsedin — kafenizde veya restoranınızda nasıl görüneceğini size gösterelim.',
      relatedWorkIds: ['taka'],
    },
  },
  'video-drone-production': {
    en: {
      metaTitle: 'Video & Drone Production Berlin | 1618 Digital',
      metaDescription:
        'Video production, aerial drone footage and DaVinci Resolve color grading for brands and businesses in Berlin — trailers, ads and storytelling.',
      overline: 'PRODUCTION',
      h1: 'Video & Drone Production in Berlin',
      summary:
        '1618 Digital produces brand films, product videos, trailers, ads and licensed drone footage for companies in Berlin. Concept, shooting, editing, sound and colour grading in DaVinci Resolve all stay in one team. You receive the film in every format your channels need: 16:9 for web and YouTube, 9:16 for Reels and TikTok, broadcast masters on request.',
      intro: [
        'We produce high-end video content for brands that need more than a phone-shot reel: aerial drone footage, product and brand films, and trailers that make your business look as good as it performs.',
        'Every project goes through professional color grading in DaVinci Resolve, giving footage a consistent, professional look — whether it\'s an aerial shot of your facility, a product launch teaser, or a full brand story built for ads and social media.',
      ],
      features: [
        { title: 'Aerial Drone Filming', desc: 'Licensed drone operation for real estate, hospitality, events and corporate footage.' },
        { title: 'Brand & Product Films', desc: 'Storytelling that presents your product or business at its best.' },
        { title: 'DaVinci Resolve Color Grading', desc: 'Professional color work that gives every project a consistent, premium look.' },
        { title: 'Trailers & Ad Cuts', desc: 'Short-form, high-impact edits built specifically for paid ads and social platforms.' },
        { title: 'On-Location & Studio Shoots', desc: 'Full production support, from concept and shot list to final delivery.' },
        { title: 'Multi-Format Delivery', desc: 'Every project delivered in the aspect ratios and formats your channels actually need.' },
      ],
      process: [
        { title: 'Concept & Shot Planning', desc: 'We define the story, locations and shot list before a single frame is filmed.' },
        { title: 'Filming', desc: 'On-site production with drone and professional-grade equipment, directed for your brand.' },
        { title: 'Edit & Color Grade', desc: 'Full post-production, sound design and color grading in DaVinci Resolve.' },
      ],
      faq: [
        { q: 'Are your drone pilots licensed?', a: 'Yes, all aerial filming is carried out under the relevant drone licensing and airspace regulations.' },
        { q: 'What formats do you deliver in?', a: 'We deliver whatever your channels need — 16:9 for web and YouTube, 9:16 for Reels and TikTok, and broadcast-ready masters on request.' },
        { q: 'Can you handle both filming and editing?', a: 'Yes, we handle the full pipeline in-house — from concept and filming to editing, color grading and final delivery.' },
      ],
      ctaTitle: 'Ready to film something worth watching?',
      ctaText: 'Tell us about your project and location, and we\'ll put together a concept and shot plan.',
      relatedWorkIds: ['impulse'],
    },
    de: {
      metaTitle: 'Videoproduktion & Drohnenaufnahmen Berlin | 1618 Digital',
      metaDescription:
        'Videoproduktion, Drohnenaufnahmen und DaVinci Resolve Color Grading für Marken und Unternehmen in Berlin — Trailer, Werbespots und Storytelling.',
      overline: 'PRODUKTION',
      h1: 'Video- & Drohnenproduktion in Berlin',
      summary:
        '1618 Digital produziert Imagefilme, Produktvideos, Trailer, Werbespots und lizenzierte Drohnenaufnahmen für Unternehmen in Berlin. Konzept, Dreh, Schnitt, Ton und Color Grading in DaVinci Resolve bleiben in einem Team. Sie erhalten den Film in allen Formaten, die Ihre Kanäle brauchen: 16:9 für Website und YouTube, 9:16 für Reels und TikTok, sendefähige Master auf Anfrage.',
      intro: [
        'Wir produzieren hochwertigen Videocontent für Marken, die mehr brauchen als ein Handy-Reel: Drohnenaufnahmen, Produkt- und Markenfilme sowie Trailer, die Ihr Unternehmen so gut aussehen lassen, wie es performt.',
        'Jedes Projekt durchläuft professionelles Color Grading in DaVinci Resolve für einen konsistenten, professionellen Look — ob Luftaufnahme Ihres Standorts, Teaser für einen Produktlaunch oder komplette Markengeschichte für Ads und Social Media.',
      ],
      features: [
        { title: 'Drohnenaufnahmen', desc: 'Lizenzierter Drohnenbetrieb für Immobilien, Hospitality, Events und Unternehmensaufnahmen.' },
        { title: 'Marken- & Produktfilme', desc: 'Storytelling, das Ihr Produkt oder Unternehmen bestmöglich präsentiert.' },
        { title: 'DaVinci Resolve Color Grading', desc: 'Professionelle Farbkorrektur für einen konsistenten, hochwertigen Look bei jedem Projekt.' },
        { title: 'Trailer & Werbespots', desc: 'Kurzformatige, wirkungsvolle Schnitte, speziell für bezahlte Anzeigen und Social-Media-Plattformen.' },
        { title: 'Vor-Ort- & Studio-Drehs', desc: 'Vollständige Produktionsbegleitung von Konzept und Shot-Liste bis zur finalen Auslieferung.' },
        { title: 'Lieferung in allen Formaten', desc: 'Jedes Projekt in den Seitenverhältnissen und Formaten, die Ihre Kanäle wirklich brauchen.' },
      ],
      process: [
        { title: 'Konzept & Shot-Planung', desc: 'Wir definieren Story, Locations und Shot-Liste, bevor eine einzige Einstellung gedreht wird.' },
        { title: 'Dreh', desc: 'Produktion vor Ort mit Drohne und professionellem Equipment, inszeniert für Ihre Marke.' },
        { title: 'Schnitt & Color Grading', desc: 'Vollständige Postproduktion, Sounddesign und Color Grading in DaVinci Resolve.' },
      ],
      faq: [
        { q: 'Sind Ihre Drohnenpiloten lizenziert?', a: 'Ja, alle Luftaufnahmen erfolgen unter Einhaltung der geltenden Drohnenlizenzen und Luftraumvorschriften.' },
        { q: 'In welchen Formaten liefern Sie?', a: 'Wir liefern, was Ihre Kanäle brauchen — 16:9 für Web und YouTube, 9:16 für Reels und TikTok, sowie sendefähige Master auf Anfrage.' },
        { q: 'Übernehmen Sie Dreh und Schnitt?', a: 'Ja, wir decken die gesamte Pipeline intern ab — von Konzept und Dreh bis Schnitt, Color Grading und finaler Auslieferung.' },
      ],
      ctaTitle: 'Bereit, etwas Sehenswertes zu drehen?',
      ctaText: 'Erzählen Sie uns von Ihrem Projekt und der Location — wir erstellen Konzept und Shot-Plan.',
      relatedWorkIds: ['impulse'],
    },
    tr: {
      metaTitle: 'Berlin Video & Drone Çekimi | 1618 Digital',
      metaDescription:
        'Berlin\'de markalar ve işletmeler için video prodüksiyon, drone çekimi ve DaVinci Resolve renk düzenleme — fragman, reklam ve hikaye anlatımı.',
      overline: 'PRODÜKSİYON',
      h1: 'Berlin\'de Video & Drone Prodüksiyon',
      summary:
        '1618 Digital, Berlin\'deki şirketler için marka filmleri, ürün videoları, tanıtım ve reklam filmleri ile lisanslı drone çekimleri yapar. Konsept, çekim, kurgu, ses ve DaVinci Resolve ile renk düzenleme tek ekipte kalır. Filmi kanallarınızın ihtiyaç duyduğu her formatta alırsınız: web ve YouTube için 16:9, Reels ve TikTok için 9:16, istek üzerine yayın kalitesinde master.',
      intro: [
        'Telefonla çekilmiş bir videodan fazlasına ihtiyaç duyan markalar için üst düzey video içerikleri üretiyoruz: drone çekimleri, ürün ve marka filmleri ile işletmenizi performansı kadar iyi gösteren fragmanlar.',
        'Her proje, DaVinci Resolve\'de profesyonel renk düzenlemesinden geçer ve tutarlı, profesyonel bir görünüm kazanır — tesisinizin havadan görüntüsü, bir ürün lansmanı teaser\'ı ya da reklam ve sosyal medya için tam bir marka hikayesi olsun fark etmez.',
      ],
      features: [
        { title: 'Drone Çekimi', desc: 'Emlak, hizmet sektörü, etkinlikler ve kurumsal çekimler için lisanslı drone operasyonu.' },
        { title: 'Marka & Ürün Filmleri', desc: 'Ürününüzü veya işletmenizi en iyi şekilde sunan hikaye anlatımı.' },
        { title: 'DaVinci Resolve Renk Düzenleme', desc: 'Her projeye tutarlı, premium bir görünüm kazandıran profesyonel renk çalışması.' },
        { title: 'Fragman & Reklam Kurguları', desc: 'Ücretli reklamlar ve sosyal medya platformları için özel olarak kurgulanmış kısa ve etkili videolar.' },
        { title: 'Mekanda & Stüdyoda Çekim', desc: 'Konsept ve çekim listesinden nihai teslimata kadar tam prodüksiyon desteği.' },
        { title: 'Çoklu Format Teslimat', desc: 'Her proje, kanallarınızın gerçekten ihtiyaç duyduğu en boy oranı ve formatlarda teslim edilir.' },
      ],
      process: [
        { title: 'Konsept & Çekim Planlaması', desc: 'Tek bir kare çekilmeden önce hikayeyi, mekanları ve çekim listesini belirliyoruz.' },
        { title: 'Çekim', desc: 'Drone ve profesyonel ekipmanla, markanıza göre yönetilen mekanda prodüksiyon.' },
        { title: 'Kurgu & Renk Düzenleme', desc: 'DaVinci Resolve\'de tam post-prodüksiyon, ses tasarımı ve renk düzenleme.' },
      ],
      faq: [
        { q: 'Drone pilotlarınız lisanslı mı?', a: 'Evet, tüm havadan çekimler ilgili drone lisansları ve hava sahası kurallarına uygun şekilde yapılır.' },
        { q: 'Hangi formatlarda teslim ediyorsunuz?', a: 'Kanallarınızın ihtiyacına göre teslim ediyoruz — web ve YouTube için 16:9, Reels ve TikTok için 9:16, talep üzerine yayın kalitesinde master dosyalar.' },
        { q: 'Hem çekim hem kurguyu siz mi yapıyorsunuz?', a: 'Evet, tüm süreci kendi bünyemizde yönetiyoruz — konsept ve çekimden kurgu, renk düzenleme ve nihai teslimata kadar.' },
      ],
      ctaTitle: 'İzlenmeye değer bir şey çekmeye hazır mısınız?',
      ctaText: 'Projenizi ve mekanınızı anlatın, sizin için bir konsept ve çekim planı hazırlayalım.',
      relatedWorkIds: ['impulse'],
    },
  },

  'wedding-event-films': {
    en: {
      metaTitle: 'Wedding & Event Films Berlin | 1618 Digital',
      metaDescription:
        'Emotional wedding and event films in Berlin. Full-day coverage, drone shots and film-quality editing that captures every moment.',
      overline: 'WEDDINGS & EVENTS',
      h1: 'Wedding & Event Films in Berlin',
      summary:
        '1618 Digital films weddings and corporate events in Berlin, across Germany and abroad, with full-day coverage, several camera angles and drone shots of the venue. Highlight films are usually delivered within 4–6 weeks, with an earlier teaser on request. Photo and video can be booked together, and the team speaks German, English and Turkish.',
      intro: [
        'Your wedding day happens once — we film it like the story it deserves. From getting-ready shots to the last dance, we capture the real, emotional moments in high resolution and give them the color and pacing of a film, not a home video.',
        'The same care goes into corporate and private events: conferences, launches, and celebrations filmed with a documentary eye and delivered as a polished highlight film your team or family will actually rewatch.',
      ],
      features: [
        { title: 'Full-Day Wedding Coverage', desc: 'From preparation to the final send-off, filmed discreetly so the day feels natural, not staged.' },
        { title: 'Wedding Highlight Films', desc: 'An edit that captures the emotional arc of your day, set to music and paced like a film.' },
        { title: 'Aerial & Venue Shots', desc: 'Drone footage of your venue and location, woven into the story where it fits.' },
        { title: 'Corporate Event Filming', desc: 'Conferences, launches and celebrations captured and edited into a shareable recap.' },
        { title: 'Multi-Camera Coverage', desc: 'Multiple angles ensure no key moment — vows, speeches, reactions — is ever missed.' },
        { title: 'Fast, Professional Delivery', desc: 'A clear delivery timeline so you\'re never left waiting months for your film.' },
      ],
      process: [
        { title: 'Planning Call', desc: 'We walk through your schedule, venue and key moments so nothing is left to chance on the day.' },
        { title: 'Filming', desc: 'Discreet, multi-camera coverage throughout your event, led by an experienced director.' },
        { title: 'Edit & Delivery', desc: 'Color-graded, music-scored edit delivered in the format and length that fits your story.' },
      ],
      faq: [
        { q: 'Do you film weddings outside Berlin?', a: 'Yes, we travel for weddings and events across Germany and internationally — just let us know your location.' },
        { q: 'How long until we receive the final film?', a: 'Highlight films are typically delivered within 4–6 weeks, with a teaser available sooner on request.' },
        { q: 'Can you combine photography and video?', a: 'Yes, we coordinate photo and video coverage together so both teams capture the day in sync.' },
      ],
      ctaTitle: 'Let\'s talk about your date.',
      ctaText: 'Share your event date and venue, and we\'ll check availability and walk you through coverage options.',
      relatedWorkIds: [],
    },
    de: {
      metaTitle: 'Hochzeitsfilm & Hochzeitsvideo Berlin | 1618 Digital',
      metaDescription:
        'Emotionale Hochzeits- und Eventfilme in Berlin. Ganztägige Begleitung, Drohnenaufnahmen und Schnitt in Filmqualität, der jeden Moment einfängt.',
      overline: 'HOCHZEITEN & EVENTS',
      h1: 'Hochzeits- & Eventfilme in Berlin',
      summary:
        '1618 Digital filmt Hochzeiten und Firmenevents in Berlin, in ganz Deutschland und im Ausland, mit ganztägiger Begleitung, mehreren Kamerawinkeln und Drohnenaufnahmen der Location. Der Hochzeitsfilm als Höhepunktfilm ist in der Regel nach 4–6 Wochen fertig, ein Teaser auf Anfrage früher. Foto und Video lassen sich zusammen buchen, und das Team spricht Deutsch, Englisch und Türkisch.',
      intro: [
        'Ihr Hochzeitstag passiert einmal — wir filmen ihn wie die Geschichte, die er verdient. Vom Getting-Ready bis zum letzten Tanz halten wir die echten, emotionalen Momente in hoher Auflösung fest und geben ihnen die Farbgebung und den Rhythmus eines Films, kein Home-Video.',
        'Dieselbe Sorgfalt gilt für Firmen- und private Events: Konferenzen, Launches und Feiern, mit dokumentarischem Blick gefilmt und als polierter Höhepunktfilm geliefert, den Ihr Team oder Ihre Familie wirklich wieder ansieht.',
      ],
      features: [
        { title: 'Ganztägige Hochzeitsbegleitung', desc: 'Von der Vorbereitung bis zur letzten Verabschiedung, diskret gefilmt, damit sich der Tag natürlich anfühlt, nicht gestellt.' },
        { title: 'Hochzeits-Höhepunktfilme', desc: 'Ein Schnitt, der den emotionalen Bogen Ihres Tages einfängt, vertont und im Tempo eines Films.' },
        { title: 'Luft- & Location-Aufnahmen', desc: 'Drohnenaufnahmen Ihrer Location, dort in die Geschichte eingewoben, wo sie passen.' },
        { title: 'Firmenevent-Filmproduktion', desc: 'Konferenzen, Launches und Feiern, festgehalten und zu einem teilbaren Recap geschnitten.' },
        { title: 'Mehrkamera-Abdeckung', desc: 'Mehrere Kamerawinkel stellen sicher, dass kein wichtiger Moment — Gelübde, Reden, Reaktionen — verpasst wird.' },
        { title: 'Schnelle, professionelle Lieferung', desc: 'Ein klarer Lieferzeitplan, damit Sie nie monatelang auf Ihren Film warten müssen.' },
      ],
      process: [
        { title: 'Planungsgespräch', desc: 'Wir gehen Ablauf, Location und Schlüsselmomente durch, damit am Tag selbst nichts dem Zufall überlassen bleibt.' },
        { title: 'Dreh', desc: 'Diskrete Mehrkamera-Begleitung während Ihres Events, geleitet von einem erfahrenen Regisseur.' },
        { title: 'Schnitt & Lieferung', desc: 'Farblich abgestimmter, vertonter Schnitt in dem Format und der Länge, die zu Ihrer Geschichte passt.' },
      ],
      faq: [
        { q: 'Filmen Sie auch Hochzeiten außerhalb Berlins?', a: 'Ja, wir reisen für Hochzeiten und Events innerhalb Deutschlands und international — teilen Sie uns einfach Ihren Ort mit.' },
        { q: 'Wie lange dauert es bis zum fertigen Film?', a: 'Höhepunktfilme werden in der Regel innerhalb von 4–6 Wochen geliefert, ein Teaser ist auf Anfrage früher verfügbar.' },
        { q: 'Können Sie Foto und Video kombinieren?', a: 'Ja, wir koordinieren Foto- und Videoteam gemeinsam, damit beide den Tag synchron festhalten.' },
      ],
      ctaTitle: 'Lassen Sie uns über Ihr Datum sprechen.',
      ctaText: 'Teilen Sie uns Ihr Eventdatum und die Location mit — wir prüfen die Verfügbarkeit und erklären die Optionen.',
      relatedWorkIds: [],
    },
    tr: {
      metaTitle: 'Berlin Düğün Çekimi & Etkinlik Filmi | 1618 Digital',
      metaDescription:
        'Berlin\'de duygusal düğün ve etkinlik filmleri. Tüm gün çekim, drone görüntüleri ve her anı yakalayan film kalitesinde kurgu.',
      overline: 'DÜĞÜN & ETKİNLİK',
      h1: 'Berlin\'de Düğün & Etkinlik Filmleri',
      summary:
        '1618 Digital, Berlin\'de, tüm Almanya\'da ve yurt dışında düğünleri ve kurumsal etkinlikleri tam gün takip, birden fazla kamera açısı ve mekânın drone görüntüleriyle filme alır. Öne çıkanlar filmi genellikle 4–6 hafta içinde teslim edilir, istek üzerine daha erken bir teaser hazırlanır. Fotoğraf ve video birlikte alınabilir; ekip Almanca, İngilizce ve Türkçe konuşur.',
      intro: [
        'Düğün gününüz bir kez yaşanır — onu hak ettiği hikaye gibi çekiyoruz. Hazırlıktan son dansa kadar gerçek, duygusal anları yüksek çözünürlükte yakalıyor ve onlara ev videosu değil, bir filmin rengini ve temposunu veriyoruz.',
        'Aynı özeni kurumsal ve özel etkinliklere de gösteriyoruz: konferanslar, lansmanlar ve kutlamalar belgesel bakış açısıyla çekilip, ekibinizin veya ailenizin gerçekten tekrar izleyeceği cilalı bir özet filme dönüştürülüyor.',
      ],
      features: [
        { title: 'Tüm Gün Düğün Çekimi', desc: 'Hazırlıktan son uğurlamaya kadar, günün doğal hissettirmesi için sezdirmeden çekiliyor.' },
        { title: 'Düğün Özet Filmleri', desc: 'Gününüzün duygusal akışını yakalayan, müzikli ve bir film temposunda kurgu.' },
        { title: 'Havadan & Mekan Görüntüleri', desc: 'Mekanınızın drone görüntüleri, hikayeye uygun yerlerde işleniyor.' },
        { title: 'Kurumsal Etkinlik Çekimi', desc: 'Konferanslar, lansmanlar ve kutlamalar çekilip paylaşılabilir bir özet videoya dönüştürülüyor.' },
        { title: 'Çoklu Kamera Çekimi', desc: 'Birden fazla açı, yeminler, konuşmalar, tepkiler gibi kritik anların asla kaçırılmamasını sağlar.' },
        { title: 'Hızlı, Profesyonel Teslimat', desc: 'Filminiz için aylarca beklemenize gerek kalmayacak net bir teslimat takvimi.' },
      ],
      process: [
        { title: 'Planlama Görüşmesi', desc: 'Program, mekan ve kilit anları birlikte gözden geçiriyoruz, böylece gününüzde hiçbir şey şansa bırakılmıyor.' },
        { title: 'Çekim', desc: 'Deneyimli bir yönetmen eşliğinde etkinliğiniz boyunca sezdirmeden çoklu kamera çekimi.' },
        { title: 'Kurgu & Teslimat', desc: 'Hikayenize uygun format ve sürede, renk düzenlemesi yapılmış, müzikli kurgu teslimatı.' },
      ],
      faq: [
        { q: 'Berlin dışında düğün çekiyor musunuz?', a: 'Evet, Almanya genelinde ve uluslararası düğün ve etkinlikler için seyahat ediyoruz — sadece konumunuzu bize bildirin.' },
        { q: 'Nihai film ne zaman elimize ulaşır?', a: 'Özet filmler genellikle 4-6 hafta içinde teslim edilir, talep üzerine daha erken bir teaser da hazırlanabilir.' },
        { q: 'Fotoğraf ve videoyu birlikte yapabilir misiniz?', a: 'Evet, foto ve video ekiplerini birlikte koordine ediyoruz, böylece her iki ekip de günü senkronize şekilde yakalıyor.' },
      ],
      ctaTitle: 'Tarihiniz hakkında konuşalım.',
      ctaText: 'Etkinlik tarihinizi ve mekanınızı paylaşın, müsaitliği kontrol edip çekim seçeneklerini birlikte gözden geçirelim.',
      relatedWorkIds: [],
    },
  },

  'social-media-marketing': {
    en: {
      metaTitle: 'Social Media Marketing & Content Berlin | 1618 Digital',
      metaDescription:
        'Social media content strategy, short-form video and growth packages for Instagram and TikTok — planned and produced by 1618 Digital in Berlin.',
      overline: 'SOCIAL & CONTENT',
      h1: 'Social Media Marketing & Content Production',
      summary:
        '1618 Digital plans, films and edits short-form video for Instagram and TikTok for restaurants, brands and local businesses. Typical monthly plans include 4 to 12 videos, from content strategy to the finished, subtitled edit. Posting and community management can be added on request.',
      intro: [
        'Consistent, high-quality content is what turns a social profile into a real growth channel. We plan, film and edit short-form video and content packages for Instagram and TikTok that are built around what your specific audience actually engages with.',
        'From a single campaign to an ongoing monthly content package, we handle strategy, filming and editing so you get a steady stream of publish-ready content instead of a one-off video that goes quiet after a week.',
      ],
      features: [
        { title: 'Content Strategy', desc: 'A clear content plan built around your audience, goals and posting cadence.' },
        { title: 'Short-Form Video Production', desc: 'Reels, TikToks and Shorts filmed and edited for maximum watch-time and shares.' },
        { title: 'Monthly Content Packages', desc: 'A recurring batch of ready-to-post content so your channels never go quiet.' },
        { title: 'Brand-Consistent Editing', desc: 'Every video styled to match your brand — captions, pacing, color and sound.' },
        { title: 'Campaign Launch Content', desc: 'Dedicated content sets for product launches, promotions and events.' },
        { title: 'Performance Review', desc: 'We track what\'s working and adjust the content plan based on real engagement data.' },
      ],
      process: [
        { title: 'Strategy Session', desc: 'We define your audience, goals and content pillars before any filming begins.' },
        { title: 'Filming & Batching', desc: 'Content is filmed in efficient batches to keep a steady publishing rhythm.' },
        { title: 'Edit, Schedule & Review', desc: 'Edited content is delivered on schedule, with performance reviewed and refined monthly.' },
      ],
      faq: [
        { q: 'Do you also manage posting and community replies?', a: 'We focus on content strategy, filming and editing; posting and community management can be added on request.' },
        { q: 'How much content do we get per month?', a: 'Packages are tailored to your goals — typical plans range from 4 to 12 short-form videos per month.' },
        { q: 'Can you work with our existing brand guidelines?', a: 'Yes, we build every piece of content to match your existing visual identity and tone of voice.' },
      ],
      ctaTitle: 'Ready for content that actually performs?',
      ctaText: 'Tell us about your brand and audience, and we\'ll put together a content plan built for growth.',
      relatedWorkIds: [],
    },
    de: {
      metaTitle: 'Social Media Agentur Berlin: Content & Reels | 1618 Digital',
      metaDescription:
        'Social-Media-Content-Strategie, Kurzvideos und Wachstumspakete für Instagram und TikTok — geplant und produziert von 1618 Digital in Berlin.',
      overline: 'SOCIAL & CONTENT',
      h1: 'Social-Media-Marketing & Content-Produktion',
      summary:
        '1618 Digital plant, dreht und schneidet Kurzvideos für Instagram und TikTok, für Restaurants, Marken und lokale Unternehmen in Berlin. Typische Monatspakete umfassen 4 bis 12 Videos, von der Content-Strategie bis zum fertigen Schnitt mit Untertiteln. Posting und Community-Management kommen auf Wunsch dazu.',
      intro: [
        'Konsistenter, hochwertiger Content macht aus einem Social-Profil einen echten Wachstumskanal. Wir planen, drehen und schneiden Kurzvideos und Content-Pakete für Instagram und TikTok, die genau auf das ausgerichtet sind, womit Ihre Zielgruppe wirklich interagiert.',
        'Von einer einzelnen Kampagne bis zum laufenden Monatspaket übernehmen wir Strategie, Dreh und Schnitt — für einen stetigen Strom veröffentlichungsbereiten Contents statt eines einzelnen Videos, das nach einer Woche verstummt.',
      ],
      features: [
        { title: 'Content-Strategie', desc: 'Ein klarer Content-Plan, ausgerichtet auf Ihre Zielgruppe, Ziele und Posting-Frequenz.' },
        { title: 'Kurzvideo-Produktion', desc: 'Reels, TikToks und Shorts, gedreht und geschnitten für maximale Watchtime und Shares.' },
        { title: 'Monatliche Content-Pakete', desc: 'Ein wiederkehrendes Batch an postfertigem Content, damit Ihre Kanäle nie still werden.' },
        { title: 'Markenkonformer Schnitt', desc: 'Jedes Video passend zu Ihrer Marke gestaltet — Untertitel, Tempo, Farbe und Sound.' },
        { title: 'Kampagnen-Launch-Content', desc: 'Eigene Content-Sets für Produktlaunches, Aktionen und Events.' },
        { title: 'Performance-Review', desc: 'Wir verfolgen, was funktioniert, und passen den Content-Plan anhand echter Engagement-Daten an.' },
      ],
      process: [
        { title: 'Strategie-Session', desc: 'Wir definieren Zielgruppe, Ziele und Content-Säulen, bevor der erste Dreh beginnt.' },
        { title: 'Dreh & Batching', desc: 'Content wird in effizienten Batches gedreht, um einen gleichmäßigen Veröffentlichungsrhythmus zu halten.' },
        { title: 'Schnitt, Planung & Review', desc: 'Geschnittener Content wird termingerecht geliefert, Performance wird monatlich geprüft und optimiert.' },
      ],
      faq: [
        { q: 'Übernehmen Sie auch Posting und Community-Antworten?', a: 'Wir konzentrieren uns auf Content-Strategie, Dreh und Schnitt; Posting und Community-Management können auf Wunsch ergänzt werden.' },
        { q: 'Wie viel Content bekommen wir pro Monat?', a: 'Pakete werden auf Ihre Ziele zugeschnitten — typische Pläne reichen von 4 bis 12 Kurzvideos pro Monat.' },
        { q: 'Können Sie mit unseren bestehenden Brand-Guidelines arbeiten?', a: 'Ja, wir gestalten jeden Content passend zu Ihrer bestehenden visuellen Identität und Tonalität.' },
      ],
      ctaTitle: 'Bereit für Content, der wirklich performt?',
      ctaText: 'Erzählen Sie uns von Ihrer Marke und Zielgruppe — wir erstellen einen Content-Plan für echtes Wachstum.',
      relatedWorkIds: [],
    },
    tr: {
      metaTitle: 'Berlin Sosyal Medya Yönetimi & İçerik | 1618 Digital',
      metaDescription:
        'Instagram ve TikTok için sosyal medya içerik stratejisi, kısa video ve büyüme paketleri — Berlin\'de 1618 Digital tarafından planlanır ve üretilir.',
      overline: 'SOSYAL & İÇERİK',
      h1: 'Sosyal Medya Pazarlama & İçerik Prodüksiyonu',
      summary:
        '1618 Digital, restoranlar, markalar ve yerel işletmeler için Instagram ve TikTok videolarını planlar, çeker ve kurgular. Tipik aylık paketler, içerik stratejisinden altyazılı son kurguya kadar 4 ile 12 arasında video içerir. Paylaşım ve topluluk yönetimi istek üzerine eklenebilir.',
      intro: [
        'Tutarlı, kaliteli içerik, bir sosyal medya profilini gerçek bir büyüme kanalına dönüştüren şeydir. Hedef kitlenizin gerçekten etkileşime girdiği şeyler etrafında kurgulanmış, Instagram ve TikTok için kısa video ve içerik paketleri planlıyor, çekiyor ve kurguluyoruz.',
        'Tek bir kampanyadan devam eden aylık içerik paketine kadar strateji, çekim ve kurguyu biz üstleniyoruz; böylece bir hafta sonra sessizleşen tek bir video yerine, yayına hazır sürekli bir içerik akışına sahip oluyorsunuz.',
      ],
      features: [
        { title: 'İçerik Stratejisi', desc: 'Hedef kitleniz, hedefleriniz ve paylaşım sıklığınız etrafında kurgulanmış net bir içerik planı.' },
        { title: 'Kısa Video Prodüksiyonu', desc: 'Maksimum izlenme süresi ve paylaşım için çekilip kurgulanan Reels, TikTok ve Shorts videoları.' },
        { title: 'Aylık İçerik Paketleri', desc: 'Kanallarınızın hiç sessizleşmemesi için düzenli olarak hazırlanan, yayına hazır içerik grubu.' },
        { title: 'Markaya Uygun Kurgu', desc: 'Her video markanıza uygun şekilde tasarlanır — altyazı, tempo, renk ve ses.' },
        { title: 'Kampanya Lansman İçeriği', desc: 'Ürün lansmanları, promosyonlar ve etkinlikler için özel içerik setleri.' },
        { title: 'Performans İncelemesi', desc: 'Neyin işe yaradığını takip eder, içerik planını gerçek etkileşim verilerine göre ayarlarız.' },
      ],
      process: [
        { title: 'Strateji Görüşmesi', desc: 'Herhangi bir çekim başlamadan önce hedef kitlenizi, hedeflerinizi ve içerik ana temalarınızı belirliyoruz.' },
        { title: 'Çekim & Toplu Üretim', desc: 'Düzenli bir yayın ritmi tutmak için içerikler verimli gruplar halinde çekilir.' },
        { title: 'Kurgu, Planlama & İnceleme', desc: 'Kurgulanan içerik zamanında teslim edilir, performans aylık olarak incelenir ve iyileştirilir.' },
      ],
      faq: [
        { q: 'Paylaşım ve topluluk yanıtlarını da siz mi yönetiyorsunuz?', a: 'İçerik stratejisi, çekim ve kurguya odaklanıyoruz; talep üzerine paylaşım ve topluluk yönetimi de eklenebilir.' },
        { q: 'Ayda ne kadar içerik alıyoruz?', a: 'Paketler hedeflerinize göre uyarlanır — tipik planlar ayda 4 ila 12 kısa video arasında değişir.' },
        { q: 'Mevcut marka rehberimizle çalışabilir misiniz?', a: 'Evet, her içeriği mevcut görsel kimliğinize ve ton\'unuza uygun şekilde üretiyoruz.' },
      ],
      ctaTitle: 'Gerçekten performans gösteren içeriğe hazır mısınız?',
      ctaText: 'Markanızı ve hedef kitlenizi anlatın, büyüme odaklı bir içerik planı hazırlayalım.',
      relatedWorkIds: [],
    },
  },

  'travel-films-journals': {
    en: {
      metaTitle: 'Travel Films & Digital Travel Journals | 1618 Digital',
      metaDescription:
        'Cinematic travel films with drone footage, plus a QR-linked digital travel journal with route, map and highlights. For honeymoons, hotels and tour operators.',
      overline: 'TRAVEL FILMS & JOURNALS',
      h1: 'Travel Films & Digital Travel Journals',
      summary:
        'A travel film with a digital journal is a 2–4 minute film of your trip plus a web page with route, map, highlights and photos, opened through a printed QR card. 1618 Digital shoots in Germany, Europe and Turkey for couples on honeymoon, families, boutique hotels and tour operators. The journal page stays online for at least two years, and you keep all files.',
      intro: [
        'A trip deserves more than a camera roll nobody opens again. We film your journey with the same craft as a commercial — golden-hour light, drone shots, one consistent colour grade and real sound — and edit it into a short film with a beginning, a turn and an ending.',
        'Every film comes with a digital travel journal: an elegant page behind a QR code on a printed card, holding the route, the map, the best frames and the film itself. It is a keepsake you can hand to family, and a guide your guests or customers can actually follow.',
      ],
      features: [
        { title: 'Cinematic Travel Film', desc: 'A 2–4 minute film shot in log, colour-graded in DaVinci Resolve and paced like a story, not a slideshow.' },
        { title: 'Signature Visual Motif', desc: 'One recurring object or colour ties every scene together, so your films are recognisable as a series.' },
        { title: 'Local Voices', desc: 'On request, a local — a fisherman, a café owner, a guide — tells the place in their own words. Documentary depth instead of postcard clichés.' },
        { title: 'Drone & Aerial Reveals', desc: 'Aerial shots where the story needs scale, flown within local regulations.' },
        { title: 'QR Travel Journal', desc: 'Route, map, highlights and film on one fast, mobile page, opened from a printed card. No app, no account.' },
        { title: 'Social Cut-Downs', desc: 'Vertical 15–30 second edits for Instagram and TikTok, delivered with the main film.' },
      ],
      process: [
        { title: 'Story Plan', desc: 'We agree on route, motif and key moments, and write a shot list so the trip is not spent filming.' },
        { title: 'Shooting on Location', desc: 'Compact crew, golden-hour and blue-hour schedule, discreet enough that the trip still feels like a trip.' },
        { title: 'Film, Journal & Card', desc: 'Edit, colour and sound design, then the journal page and the printed QR card — all delivered together.' },
      ],
      faq: [
        { q: 'Do you travel with us abroad?', a: 'Yes. We film across Germany, Europe and Turkey; travel costs are quoted transparently up front.' },
        { q: 'Who is this for?', a: 'Honeymoon couples, families on a special trip, boutique hotels and tour operators who want to show a destination at its best.' },
        { q: 'How long does the journal stay online?', a: 'The journal page stays online for at least two years and can be extended. You also receive all files to keep.' },
      ],
      ctaTitle: 'Where are you going next?',
      ctaText: 'Tell us the destination and dates, and we will send you a story idea and a quote.',
      relatedWorkIds: [],
    },
    de: {
      metaTitle: 'Reisefilme & digitale Reisetagebücher | 1618 Digital',
      metaDescription:
        'Kinoreife Reisefilme mit Drohnenaufnahmen und ein digitales Reisetagebuch per QR-Code mit Route, Karte und Highlights. Für Flitterwochen, Hotels und Reiseveranstalter.',
      overline: 'REISEFILME & REISETAGEBÜCHER',
      h1: 'Reisefilme & digitale Reisetagebücher',
      summary:
        'Ein Reisefilm mit digitalem Reisetagebuch besteht aus einem 2–4-minütigen Film Ihrer Reise und einer Webseite mit Route, Karte, Highlights und Fotos, die sich über eine gedruckte QR-Karte öffnet. 1618 Digital dreht in Deutschland, Europa und der Türkei für Paare auf Hochzeitsreise, Familien, Boutique-Hotels und Reiseveranstalter. Die Tagebuch-Seite bleibt mindestens zwei Jahre online, alle Dateien gehören Ihnen.',
      intro: [
        'Eine Reise verdient mehr als eine Kamerarolle, die niemand mehr öffnet. Wir filmen Ihre Reise mit dem Handwerk eines Werbefilms — Licht der goldenen Stunde, Drohnenaufnahmen, ein durchgehendes Color Grading und echter Ton — und schneiden daraus einen kurzen Film mit Anfang, Wendung und Ende.',
        'Zu jedem Film gehört ein digitales Reisetagebuch: eine elegante Seite hinter einem QR-Code auf einer gedruckten Karte, mit Route, Karte, den besten Bildern und dem Film selbst. Ein Andenken für die Familie und ein Reiseführer, dem Ihre Gäste oder Kunden wirklich folgen können.',
      ],
      features: [
        { title: 'Kinoreifer Reisefilm', desc: 'Ein 2–4-minütiger Film, in Log gedreht, in DaVinci Resolve gegradet und erzählt wie eine Geschichte, nicht wie eine Diashow.' },
        { title: 'Visuelles Leitmotiv', desc: 'Ein wiederkehrendes Objekt oder eine Farbe verbindet alle Szenen, sodass Ihre Filme als Serie wiedererkennbar sind.' },
        { title: 'Lokale Stimmen', desc: 'Auf Wunsch erzählt ein Einheimischer — ein Fischer, eine Café-Besitzerin, ein Guide — den Ort in eigenen Worten. Dokumentarische Tiefe statt Postkarten-Klischees.' },
        { title: 'Drohnen- & Luftaufnahmen', desc: 'Luftbilder dort, wo die Geschichte Weite braucht, geflogen im Rahmen der lokalen Vorschriften.' },
        { title: 'QR-Reisetagebuch', desc: 'Route, Karte, Highlights und Film auf einer schnellen, mobilen Seite, geöffnet über eine gedruckte Karte. Keine App, kein Konto.' },
        { title: 'Social-Media-Schnitte', desc: 'Vertikale 15–30-Sekunden-Clips für Instagram und TikTok, zusammen mit dem Hauptfilm geliefert.' },
      ],
      process: [
        { title: 'Story-Plan', desc: 'Wir legen Route, Motiv und Schlüsselmomente fest und schreiben eine Shotlist, damit die Reise nicht zum Dreh wird.' },
        { title: 'Dreh vor Ort', desc: 'Kleines Team, Drehplan nach goldener und blauer Stunde, so diskret, dass sich die Reise noch wie eine Reise anfühlt.' },
        { title: 'Film, Tagebuch & Karte', desc: 'Schnitt, Farbe und Sounddesign, danach die Tagebuch-Seite und die gedruckte QR-Karte — alles zusammen geliefert.' },
      ],
      faq: [
        { q: 'Reisen Sie mit uns ins Ausland?', a: 'Ja. Wir drehen in Deutschland, Europa und der Türkei; Reisekosten nennen wir transparent im Voraus.' },
        { q: 'Für wen ist das gedacht?', a: 'Für Paare auf Hochzeitsreise, Familien auf einer besonderen Reise, Boutique-Hotels und Reiseveranstalter, die ein Ziel von seiner besten Seite zeigen wollen.' },
        { q: 'Wie lange bleibt das Reisetagebuch online?', a: 'Die Tagebuch-Seite bleibt mindestens zwei Jahre online und kann verlängert werden. Alle Dateien erhalten Sie zusätzlich zum Behalten.' },
      ],
      ctaTitle: 'Wohin geht Ihre nächste Reise?',
      ctaText: 'Nennen Sie uns Ziel und Reisedaten — wir schicken Ihnen eine Story-Idee und ein Angebot.',
      relatedWorkIds: [],
    },
    tr: {
      metaTitle: 'Seyahat Filmleri & Dijital Gezi Defterleri | 1618 Digital',
      metaDescription:
        'Drone çekimli sinematik seyahat filmleri ve rota, harita ve öne çıkan anları içeren QR kodlu dijital gezi defteri. Balayı, oteller ve tur operatörleri için.',
      overline: 'SEYAHAT FİLMLERİ & GEZİ DEFTERİ',
      h1: 'Seyahat Filmleri & Dijital Gezi Defterleri',
      summary:
        'Dijital gezi defterli seyahat filmi, seyahatinizin 2–4 dakikalık filminden ve basılı bir QR kartla açılan, rota, harita, öne çıkanlar ve fotoğrafların bulunduğu bir web sayfasından oluşur. 1618 Digital; balayı çiftleri, aileler, butik oteller ve tur operatörleri için Almanya\'da, Avrupa\'da ve Türkiye\'de çekim yapar. Defter sayfası en az iki yıl yayında kalır, tüm dosyalar size teslim edilir.',
      intro: [
        'Bir gezi, kimsenin tekrar açmadığı bir kamera rulosundan fazlasını hak ediyor. Yolculuğunuzu bir reklam filmi özeniyle çekiyoruz — altın saat ışığı, drone planları, tutarlı bir renk dili ve gerçek ses — ve başı, dönüşü ve sonu olan kısa bir filme dönüştürüyoruz.',
        'Her filmle birlikte dijital bir gezi defteri geliyor: basılı bir kartın üzerindeki QR kodun arkasında rota, harita, en iyi kareler ve filmin kendisini barındıran zarif bir sayfa. Ailenize hediye edebileceğiniz bir hatıra ve misafirlerinizin ya da müşterilerinizin gerçekten takip edebileceği bir rehber.',
      ],
      features: [
        { title: 'Sinematik Seyahat Filmi', desc: 'Log profilde çekilen, DaVinci Resolve\'da renklendirilen ve slayt gösterisi değil bir hikaye gibi kurgulanan 2-4 dakikalık film.' },
        { title: 'İmza Görsel Motif', desc: 'Tekrar eden tek bir nesne ya da renk tüm sahneleri birbirine bağlar; filmleriniz bir seri olarak tanınır.' },
        { title: 'Yerel Sesler', desc: 'İsteğe bağlı olarak bir yerel — bir balıkçı, bir kahveci, bir rehber — mekanı kendi sözleriyle anlatır. Kartpostal klişeleri yerine belgesel derinliği.' },
        { title: 'Drone & Havadan Çekim', desc: 'Hikayenin genişliğe ihtiyaç duyduğu yerlerde, yerel kurallara uygun uçuşla havadan planlar.' },
        { title: 'QR Gezi Defteri', desc: 'Rota, harita, öne çıkan anlar ve film tek bir hızlı mobil sayfada; basılı bir kartla açılır. Uygulama yok, hesap yok.' },
        { title: 'Sosyal Medya Kurguları', desc: 'Instagram ve TikTok için 15-30 saniyelik dikey kurgular, ana filmle birlikte teslim edilir.' },
      ],
      process: [
        { title: 'Hikaye Planı', desc: 'Rota, motif ve kilit anları birlikte belirliyor, bir çekim listesi hazırlıyoruz; böylece gezi bir çekim seansına dönüşmüyor.' },
        { title: 'Mekanda Çekim', desc: 'Küçük ekip, altın ve mavi saate göre çekim planı; gezinin hâlâ bir gezi gibi hissettirmesi için sezdirmeden.' },
        { title: 'Film, Defter & Kart', desc: 'Kurgu, renk ve ses tasarımı; ardından gezi defteri sayfası ve basılı QR kart — hepsi birlikte teslim edilir.' },
      ],
      faq: [
        { q: 'Yurt dışına bizimle seyahat ediyor musunuz?', a: 'Evet. Almanya, Avrupa ve Türkiye\'de çekim yapıyoruz; seyahat masraflarını önceden şeffaf şekilde teklif ediyoruz.' },
        { q: 'Bu hizmet kimler için?', a: 'Balayı çiftleri, özel bir geziye çıkan aileler, butik oteller ve bir destinasyonu en iyi haliyle göstermek isteyen tur operatörleri için.' },
        { q: 'Gezi defteri ne kadar süre yayında kalır?', a: 'Defter sayfası en az iki yıl yayında kalır ve uzatılabilir. Tüm dosyalar ayrıca size teslim edilir.' },
      ],
      ctaTitle: 'Bir sonraki durak neresi?',
      ctaText: 'Destinasyonu ve tarihleri paylaşın, size bir hikaye fikri ve teklif gönderelim.',
      relatedWorkIds: [],
    },
  },
};
