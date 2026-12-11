import type { CaseStudyCopyMap } from "../types";

export const de: CaseStudyCopyMap = {
  "auto-plac-vardar": {
    city: "Skopje",
    countryName: "Nordmazedonien",
    focus: "Gebrauchtwagenimporte aus Deutschland und Österreich",
    headline: "Zwei Autos in 48 Stunden gesichert. Der Unterschied: als Erster beim Verkäufer zu sein.",
    hook: "Zwei vielversprechende Käufe in den ersten zwei Tagen, einer aus Österreich und einer aus Deutschland.",
    stat: { value: "48 h", label: "bis zu zwei vereinbarten Käufen" },
    keyResult: "Zwei Fahrzeuge in den ersten zwei Tagen mit Car Bot gesichert.",
    metrics: [
      { value: "2", label: "Autos in den ersten zwei Tagen vereinbart" },
      { value: "~2 h", label: "von der Antwort des Verkäufers bis zur Besichtigung" },
      { value: "DE", label: "erste Nachricht auf Deutsch geschrieben" },
    ],
    challenge: {
      title: "Gute Autos waren weg, bevor das Autohaus reagieren konnte.",
      paragraphs: [
        "Auto Plac Vardar importiert seit Jahren Gebrauchtwagen aus Deutschland und Österreich. Der Plan ist einfach: gepflegte Autos von Privatverkäufern finden, einen fairen Preis verhandeln, importieren und vor Ort weiterverkaufen.",
        "Autos zu finden war nie das Problem. Vor den anderen Händlern dort zu sein schon. Der Inhaber verbrachte Stunden auf mobile.de und AutoScout24, aktualisierte Suchen, prüfte Benachrichtigungen und schrieb Verkäufer von Hand an.",
        "Selbst mit Benachrichtigungen war er immer zu spät. Ein guter BMW oder Volkswagen bekommt in der ersten Stunde Dutzende Nachrichten. Und wer ein Autohaus führt, kann nicht den ganzen Tag aufs Handy schauen.",
      ],
    },
    solution: {
      title: "Car Bot wurde der erste Kontakt des Autohauses.",
      paragraphs: [
        "Wir haben Car Bot mit ihren Marken, Kilometergrenzen, Budgets und Zielländern eingerichtet. Ab dann beobachtete er ihre Suchen selbstständig und schickte jedem passenden Verkäufer die erste persönliche Nachricht auf Deutsch.",
        "Der Inhaber musste nicht mehr erreichbar sein, wenn ein neues Inserat erschien. Er bekam erst dann eine WhatsApp-Nachricht, wenn ein Verkäufer antwortete, mit Auto, Inserat und Kontakt des Verkäufers.",
      ],
      steps: [
        "Ein neues Inserat passt zu ihren Suchen",
        "Der Bot schreibt dem Verkäufer auf Deutsch",
        "Der Verkäufer antwortet",
        "Der Inhaber bekommt Auto und Kontakt per WhatsApp",
      ],
    },
    results: {
      title: "Zwei Autos in zwei Tagen gesichert.",
      paragraphs: [
        "Der Inhaber trifft weiterhin jede Kaufentscheidung. Er verhandelt, prüft die Autos und organisiert den Transport. Neu ist, dass er nicht mehr mit Hunderten Käufern um eine Antwort konkurrieren muss.",
      ],
      timeline: [
        {
          when: "Tag 1",
          text: "Ein gepflegter Volkswagen Passat von einem Privatverkäufer in Österreich, zu einem attraktiven Preis. Der Bot schrieb dem Verkäufer fast sofort, und der Verkäufer antwortete.",
        },
        {
          when: "Tag 1, ~2 h später",
          text: "Der Inhaber hatte den Verkäufer angerufen, die nächsten Schritte vereinbart und eine Besichtigung gebucht.",
        },
        {
          when: "Tag 2",
          text: "Ein zweites Auto, diesmal aus Deutschland. Das Gespräch lief schon, bevor der Inhaber den Marktplatz geöffnet hatte.",
        },
        { when: "48 h", text: "Zwei vielversprechende Käufe vereinbart." },
      ],
    },
    quote:
      "Vor Car Bot habe ich ständig aufs Handy geschaut und versucht, schneller zu sein als alle anderen. Jetzt ist die erste Nachricht schon raus, während ich etwas anderes mache. Ich übernehme das Gespräch einfach, wenn der Verkäufer antwortet. Die ersten zwei Autos haben mir gezeigt, warum das wichtig ist.",
    takeaway:
      "Sie brauchen keine weiteren Marktplätze. Manchmal reicht es, auf denen, die Sie schon nutzen, der Erste zu sein.",
  },

  "mondo-automobili": {
    city: "Novi Sad",
    countryName: "Serbien",
    focus: "Privatverkäufer und unterbewertete Autos",
    headline: "Ein einziger Nissan brachte genug Marge, um fast ein ganzes Jahr Car Bot zu bezahlen.",
    hook: "Ein Nissan von einem Privatverkäufer, gefunden, während der Inhaber auf seinem eigenen Parkplatz stand.",
    stat: { value: "~2.500 €", label: "mögliche Bruttomarge an einem Auto" },
    keyResult: "Rund 2.500 € mögliche Bruttomarge an einem einzigen Nissan.",
    metrics: [
      { value: "~2.500 €", label: "mögliche Bruttomarge, ein Auto" },
      { value: "1", label: "Gespräch bis zum vereinbarten Kauf" },
      { value: "DE", label: "erste Nachricht in der Sprache des Verkäufers" },
    ],
    challenge: {
      title: "Gute Autos finden und gleichzeitig das Autohaus führen.",
      paragraphs: [
        "Mondo Automobili kauft günstige, zuverlässige Gebrauchtwagen von Privatverkäufern in Deutschland. Eine Einkaufsabteilung gibt es nicht: Der Inhaber trifft Kunden, prüft Autos, erledigt den Papierkram und sucht selbst den nächsten guten Kauf.",
        "Er wusste, dass einige der besten Angebote nicht von Händlern kommen, sondern von ganz normalen Leuten: eine Familie, die ins Ausland zieht, jemand, der ein neues Auto kauft, ein Besitzer, der einfach schnell verkaufen will. Schwierig war, sie vor den anderen Käufern zu erreichen.",
      ],
    },
    solution: {
      title: "Ein Einkaufsassistent, der den Marktplatz nie allein lässt.",
      paragraphs: [
        "Car Bot beobachtete ausgewählte Suchen auf Kleinanzeigen und mobile.de, eingerichtet für bestimmte Nissan-Modelle, Kilometerbereiche, Baujahre und einen Höchstpreis. Der Inhaber führte sein Autohaus weiter, statt Marktplatz-Apps zu prüfen.",
      ],
      steps: [
        "Beobachtet neue Inserate",
        "Prüft jedes Auto anhand seiner Kriterien",
        "Erkennt attraktive Preise",
        "Schickt die erste persönliche Nachricht auf Deutsch",
        "Meldet sich per WhatsApp, wenn der Verkäufer antwortet",
      ],
    },
    results: {
      title: "Eine 2.500-€-Chance, gefunden auf dem Parkplatz des Autohauses.",
      paragraphs: [
        "Eines Nachmittags stand der Inhaber draußen und half einem Kunden mit einem anderen Auto, als sein Handy vibrierte. Car Bot hatte einen Nissan von einem Privatverkäufer in einer deutschen Kleinstadt gefunden. Er passte zu seinen Filtern, und der Preis wirkte ungewöhnlich gut. Der Bot hatte dem Verkäufer schon auf Deutsch geschrieben, und der Verkäufer hatte geantwortet.",
        "Er rief den Verkäufer sofort an und vereinbarte eine Besichtigung. Nach dem Vergleich von Preis, erwartetem Wiederverkaufswert vor Ort und Kosten sah er rund 2.500 € mögliche Bruttomarge. Ein Auto, ein Gespräch, und das Abo wirkte plötzlich sehr klein.",
      ],
    },
    extra: {
      title: "Mehr als der Nissan: mehr Chancen, weniger Handarbeit.",
      paragraphs: [
        "Car Bot gehört jetzt zu seiner täglichen Einkaufsroutine. Er unterbricht keine Kundengespräche mehr, um Benachrichtigungen zu prüfen, und sucht mit mehr Selbstvertrauen bei Privatverkäufern in kleineren Orten, wo gute Angebote leicht untergehen.",
      ],
    },
    quote:
      "Ich weiß noch, wie ich auf dem Parkplatz stand, als die WhatsApp-Nachricht kam. Der Bot hatte den Verkäufer schon kontaktiert. Ich habe ihn sofort angerufen und alles vereinbart. Die mögliche Marge an dem Nissan lag bei etwa 2.500 €. Dieser eine Kauf hat das Jahresabo zu einer sehr leichten Entscheidung gemacht.",
    takeaway:
      "Ein einziges gut eingekauftes Auto kann die gesamte Investition in automatisierten Einkauf bezahlen.",
  },

  "autoselect-europe": {
    city: "Pristina",
    countryName: "Kosovo",
    focus: "Importe aus Deutschland, Belgien und den Niederlanden",
    headline: "Mehr als 10.000 € zusätzlicher Gewinn im ersten Testmonat.",
    hook: "Deutsche, niederländische und französische Verkäufer, jeder in seiner eigenen Sprache angeschrieben. Ohne Übersetzer.",
    stat: { value: "10.000+ €", label: "zusätzlicher Gewinn im ersten Monat gemeldet" },
    keyResult: "Mehr als 10.000 € zusätzlicher Gewinn im ersten Testmonat gemeldet.",
    metrics: [
      { value: "10.000+ €", label: "gemeldeter Zusatzgewinn, erster Monat" },
      { value: "3", label: "Sprachen: Deutsch, Niederländisch, Französisch" },
      { value: "3", label: "Märkte: Deutschland, Belgien, Niederlande" },
    ],
    challenge: {
      title: "Die Sprachbarriere kostete Geschäfte.",
      paragraphs: [
        "AutoSelect Europe importiert seit mehreren Jahren Gebrauchtwagen aus Westeuropa. Das Geschäft wuchs, aber ein Problem kam immer wieder: Der Inhaber spricht nicht gut genug Deutsch, Niederländisch oder Französisch, um Privatverkäufer entspannt anzuschreiben.",
        "Selbst bei einem tollen Auto bedeutete die Nachricht an den Verkäufer zusätzliche Zeit, Übersetzung und manchmal Hilfe von jemand anderem. Im Gebrauchtwagenmarkt ist Warten teuer. Er wusste, dass ihm Autos entgingen, nur weil er nicht schnell genug reagieren konnte.",
      ],
    },
    solution: {
      title: "Car Bot hat die Sprachbarriere beseitigt.",
      paragraphs: [
        "Während des Tests beobachtete Car Bot ausgewählte Marktplätze in Deutschland, Belgien und den Niederlanden, eingerichtet nach Modellen, Kilometerstand, Baujahren und Preisgrenzen des Autohauses. Für jedes passende Auto schrieb er eine persönliche Nachricht in der Sprache des Verkäufers.",
        "Niemand musste Inserate übersetzen oder Einleitungen von Hand schreiben. Wenn ein Verkäufer antwortete, bekam der Inhaber eine WhatsApp-Nachricht und übernahm.",
      ],
      steps: [
        "Deutsche Verkäufer bekamen Nachrichten auf Deutsch",
        "Niederländische Verkäufer bekamen Nachrichten auf Niederländisch",
        "Französischsprachige Verkäufer bekamen Nachrichten auf Französisch",
      ],
    },
    results: {
      title: "Mehr Chancen in drei Märkten.",
      paragraphs: [
        "Im ersten Monat meldete AutoSelect Europe mehr als 10.000 € zusätzlichen Gewinn aus Autos, die über Car Bot gefunden und angeschrieben wurden.",
        "Das Autohaus konnte jetzt Verkäufer in Märkten erreichen, die vorher viel Handarbeit kosteten. Außerdem erreichte es mehr Privatverkäufer statt nur Händler. Das öffnete einen neuen Einkaufskanal und gab mehr Spielraum beim Verhandeln.",
      ],
    },
    extra: {
      title: "Wachsen, ohne einen weiteren Einkäufer einzustellen.",
      paragraphs: [
        "Früher hieß die Expansion in weitere europäische Märkte: mehr suchen, mehr übersetzen und wahrscheinlich ein weiterer Mitarbeiter. Mit Car Bot hat das Autohaus mehr eingekauft, ohne das Team zu vergrößern. Der Inhaber konzentriert sich auf die Bewertung von Autos, Verhandlungen, Besichtigungen und den Ausbau des Importgeschäfts.",
      ],
    },
    quote:
      "Früher hatte ich immer das Gefühl, durch die Länder und Sprachen begrenzt zu sein, mit denen wir bequem arbeiten konnten. Jetzt läuft das erste Gespräch automatisch. Ich brauche kein perfektes Deutsch oder Niederländisch, um die Aufmerksamkeit des Verkäufers zu bekommen. Schon im ersten Monat lag der Zusatzgewinn deutlich über meinen Erwartungen.",
    takeaway:
      "Ihr nächstes profitables Auto steht vielleicht in einem Land, dessen Sprache Sie nicht sprechen. Das sollte Sie nicht davon abhalten, als erster Käufer zu schreiben.",
  },

  eurodrive: {
    city: "Tirana",
    countryName: "Albanien",
    focus: "Markenübergreifende Importe aus Deutschland, Italien und Österreich",
    headline: "Vom Warten auf Marktplatz-Benachrichtigungen zum Wettbewerb um die besten Angebote Europas.",
    hook: "Das Team fragt nicht mehr, wer ein Inserat gesehen hat, sondern welche Autos sich lohnen.",
    stat: { value: "3", label: "Länder abgedeckt, ohne mehr Personal" },
    keyResult: "Eine völlig andere Art, Autos einzukaufen.",
    metrics: [
      { value: "3", label: "Länder: Deutschland, Italien, Österreich" },
      { value: "0", label: "zusätzliche Leute für die Marktplatzbeobachtung" },
      { value: "2", label: "Sprachen: Deutsch, Italienisch" },
    ],
    shift: { before: "Hat jemand dieses Inserat gesehen?", after: "Lohnt sich dieses Auto?" },
    challenge: {
      title: "Zu viele Chancen, zu wenig Zeit.",
      paragraphs: [
        "EuroDrive ist ein gut ausgelastetes unabhängiges Autohaus, das aus mehreren europäischen Ländern importiert. Der Inhaber und seine Einkäufer suchen ein breites Spektrum: Volkswagen, Audi, BMW, Mercedes-Benz und ausgewählte italienische Modelle.",
        "Sie hatten Benachrichtigungen, Tabellen, gespeicherte Suchen und mehrere Leute, die Inserate von Hand prüften. Aber der Ablauf hatte eine große Schwäche: Sie reagierten immer nur. Ein Auto erschien, jemand bekam eine Benachrichtigung, ein anderer prüfte den Preis, und irgendwann schrieb jemand den Verkäufer an. Bis dahin war das Auto oft weg.",
      ],
    },
    solution: {
      title: "Der Einkauf wurde zu einem automatisierten Ablauf.",
      paragraphs: [
        "Das Team richtete getrennte Suchen für verschiedene Fahrzeugarten, Budgets und Länder ein. Car Bot beobachtete ihre Marktplätze rund um die Uhr und prüfte jedes neue Inserat anhand ihrer Vorgaben.",
        "Erschien ein gutes Auto, schickte Car Bot eine persönliche erste Nachricht in der Sprache des Verkäufers. Das Team bekam eine WhatsApp-Nachricht, sobald der Verkäufer antwortete, und übernahm das Gespräch sofort.",
      ],
    },
    results: {
      title: "Mehr Gespräche und bessere Kaufentscheidungen.",
      paragraphs: [
        "Der größte Unterschied war nicht die Zahl der gesendeten Nachrichten, sondern Qualität und Timing der Chancen, die beim Team ankamen. EuroDrive konnte mehr Inserate ansehen, ohne mehr Leute für die Marktplätze abzustellen.",
        "Die schnellen Preischecks halfen, sich auf Autos zu konzentrieren, die einen genaueren Blick wert waren. Vor dem Kauf verglichen sie Wiederverkaufswert, Transportkosten und erwartete Marge. Sie wurden wählerischer und erreichten gleichzeitig mehr Verkäufer. Und sie kauften entspannter über Grenzen hinweg, weil die Sprache den ersten Kontakt nicht mehr bremste.",
      ],
    },
    extra: {
      title: "Von Handarbeit zu einem wiederholbaren System.",
      paragraphs: [
        "Car Bot wurde Teil des Einkaufs bei EuroDrive. Der Inhaber legt fest, was das Autohaus kaufen will, und überlässt dem Bot den wiederkehrenden ersten Kontakt. Die wichtigen Entscheidungen bleiben beim Team: verhandeln, prüfen und kaufen.",
      ],
    },
    quote:
      "Ehrlich gesagt ist die größte Veränderung, dass wir uns nicht mehr fragen, ob wir schnell genug waren. Wir haben ein System, das im Hintergrund arbeitet, Verkäufer anschreibt und uns echte Gespräche bringt. Wir entscheiden, welche Chancen unsere Aufmerksamkeit verdienen, statt den ganzen Tag zu suchen.",
    takeaway:
      "Mehr Chancen müssen nicht mehr Arbeit bedeuten. Mit der richtigen Automatisierung bedeuten sie mehr Auswahl, bessere Margen und ein Autohaus, das wachsen kann.",
  },

  "braca-motors": {
    city: "Banja Luka",
    countryName: "Bosnien und Herzegowina",
    focus: "Importe aus Deutschland und Österreich",
    headline:
      "Eine Einkaufsstelle für 1.000 € im Monat, ersetzt durch einen Einkauf, der rund um die Uhr läuft.",
    hook: "Inserate, die nachts erscheinen, warten nicht mehr auf die nächste Schicht.",
    stat: { value: "24/7", label: "Marktplatzabdeckung, ohne zusätzliche Schicht" },
    keyResult: "Weniger manuelle Suche und keine Grenzen mehr durch eine einzige Arbeitsschicht.",
    metrics: [
      { value: "1.000 €", label: "monatliche Kosten der manuellen Suche vorher" },
      { value: "24/7", label: "Abdeckung, auch nachts und am Wochenende" },
      { value: "0", label: "zusätzliche Schichten" },
    ],
    challenge: {
      title: "Jemanden für eine Arbeit bezahlen, die nie wirklich endet.",
      paragraphs: [
        "Braća Motors hatte einen festen Einkaufsassistenten, dessen Hauptaufgabe es war, interessante Autos auf europäischen Marktplätzen zu finden: Inserate prüfen, Tabellen pflegen, Preise vergleichen, Verkäufer anschreiben und nachfassen. Die Stelle kostete rund 1.000 € im Monat.",
        "Er machte seine Arbeit gut, aber er war ein Mensch. Er hatte feste Arbeitszeiten, brauchte Pausen und konnte die Marktplätze nicht rund um die Uhr beobachten. Ein tolles Auto konnte spät abends oder früh morgens erscheinen, und bis er wieder bei der Arbeit war, hatten andere Käufer schon geschrieben. Das Autohaus bezahlte für manuelle Beobachtung und verpasste trotzdem Autos.",
      ],
    },
    solution: {
      title: "Car Bot hat den wiederkehrenden Teil des Einkaufs übernommen.",
      paragraphs: [
        "Nach dem Test beschloss der Inhaber, den ersten Schritt der Suche zu automatisieren. Wir haben die Suchen, Budgets und Verkäuferkriterien des Autohauses eingerichtet, und der Bot begann, ihre Marktplätze ohne Pause zu beobachten.",
        "Er findet passende Autos, prüft sie anhand der Vorgaben des Autohauses und schickt Privatverkäufern die erste persönliche Nachricht in ihrer Sprache. Antwortet ein Verkäufer, bekommt der Inhaber eine WhatsApp-Nachricht mit allem, was er zum Übernehmen braucht.",
      ],
    },
    results: {
      title: "Ein Einkauf, der keinen Feierabend kennt.",
      paragraphs: [
        "Den größten Unterschied gab es außerhalb der Geschäftszeiten. Nachts erschienene Inserate warteten früher auf die nächste Schicht. Jetzt findet Car Bot sie und schreibt dem Verkäufer, ohne auf den nächsten Arbeitstag zu warten.",
        "Auch der Einkauf wurde übersichtlicher. Statt Tabellen zu pflegen und nachzuhalten, wer schon angeschrieben wurde, konzentriert sich der Inhaber auf echte Gespräche und Kaufentscheidungen. Der Bot hat das menschliche Urteil nicht ersetzt. Er hat die Routinearbeit entfernt, die das Team davon abhielt, seine Zeit gut zu nutzen.",
      ],
    },
    extra: {
      title: "Eine andere Art, über Personal nachzudenken.",
      paragraphs: [
        "Für Braća Motors war der größte Vorteil nicht nur die eingesparten Monatskosten der manuellen Suche. Es war die Abdeckung der Marktplätze rund um die Uhr, ohne zusätzliche Schicht und ohne mehr Arbeit für das bestehende Team. Laut Inhaber spart ihm das jede Woche viel Zeit und das Autohaus kommt an Autos, die es früher verpasst hätte.",
      ],
    },
    quote:
      "Ich habe jeden Monat rund 1.000 € dafür bezahlt, dass jemand sucht, Tabellen pflegt und Verkäufer anschreibt. Trotzdem haben wir Autos verpasst, die nachts eingestellt wurden. Car Bot braucht keine Schicht, macht keine Pausen und vergisst niemanden. Mein Team verbringt seine Zeit jetzt damit, mit Verkäufern zu sprechen und Autos zu kaufen, statt sie zu suchen.",
    takeaway:
      "Bezahlen Sie niemanden dafür, den ganzen Tag Routinearbeit zu machen, die sich automatisieren lässt. Lassen Sie Ihr Team die Entscheidungen treffen, die Geld bringen.",
  },

  "auto-centar-petro": {
    city: "Niš",
    countryName: "Serbien",
    focus: "Unterbewertete Autos aus Deutschland von Privatverkäufern",
    headline: "Über 20 Marktplatz-Benachrichtigungen an einem Nachmittag. Keine einzige Chance mehr übrig.",
    hook: "Zwei unterbewertete Autos waren weg, bevor er die App geöffnet hatte. Das hat seinen Einkauf verändert.",
    stat: { value: "20+", label: "Benachrichtigungen an einem Nachmittag, null Autos" },
    keyResult: "Von Benachrichtigungen zum automatischen ersten Kontakt.",
    metrics: [
      { value: "20+", label: "Benachrichtigungen an einem vollen Nachmittag" },
      { value: "2", label: "unterbewertete Autos schon weg" },
      { value: "1.", label: "beim Verkäufer, jetzt automatisch" },
    ],
    shift: { before: "Informiert sein", after: "Der Erste sein" },
    challenge: {
      title: "Eine Benachrichtigung heißt nicht, dass Sie das Auto bekommen.",
      paragraphs: [
        "Auto Centar Petro nutzte mobile.de seit Jahren, mit mehreren gespeicherten Suchen und Handy-Benachrichtigungen für jedes passende Auto. Er hielt das für ein gutes System. Dann änderte ein Nachmittag seine Meinung.",
        "Mit seinem anderen Geschäft beschäftigt, kam er nicht ans Handy. Als er mobile.de endlich öffnete, warteten über 20 neue Benachrichtigungen. Zwei Autos fielen auf, deutlich günstiger als vergleichbare Autos sonst. Aber er war schon zu spät: Eines hatte Hunderte Aufrufe, das andere einen Stapel Anfragen. Er schrieb nicht einmal eine Nachricht. Zwei möglicherweise profitable Käufe waren weg, bevor er verhandeln konnte.",
      ],
    },
    solution: {
      title: "Die erste Nachricht geht jetzt von selbst raus.",
      paragraphs: [
        "Dieser Nachmittag ließ ihn seinen ganzen Einkauf hinterfragen. Er bekam Informationen über Autos, aber alle anderen auch. Eine Benachrichtigung 30 Minuten nach dem Inserat reichte nicht, wenn andere Käufer schon geschrieben hatten. Er brauchte etwas, das mehr kann als ihn zu alarmieren. So fand er Car Bot.",
      ],
      steps: [
        "Findet das neue Inserat",
        "Prüft es anhand der Filter des Autohauses",
        "Macht einen schnellen Preischeck",
        "Bereitet eine persönliche erste Nachricht vor",
        "Schreibt dem Verkäufer in seiner Sprache",
        "Meldet sich per WhatsApp beim Inhaber, wenn der Verkäufer antwortet",
      ],
    },
    results: {
      title: "Von passiven Benachrichtigungen zum aktiven Einkauf.",
      paragraphs: [
        "Der Unterschied war sofort da. Ob bei Kunden, im Auto oder beim Papierkram: Der erste Kontakt war schon erledigt. Car Bot wurde der erste Schritt seines Einkaufs. Er verfolgt mehr Chancen, ohne mehr Stunden auf Marktplätzen zu verbringen.",
        "Vor allem kämpft er nicht mehr um die Aufmerksamkeit eines Verkäufers, nachdem alle anderen schon geschrieben haben. Er bekommt echte Antworten, Kontakte der Verkäufer und Gespräche, die er übernehmen kann, solange sie noch zählen. Und er geht selbstbewusster auf Privatverkäufer in Deutschland und Österreich zu.",
      ],
    },
    quote:
      "Ich dachte früher, Marktplatz-Benachrichtigungen reichen. Nachdem ich diese zwei Autos verpasst hatte, wurde mir klar: Informiert sein ist nicht dasselbe wie der Erste sein. Ich brauche keine weitere Benachrichtigung, dass es ein gutes Auto gibt. Ich brauche jemanden, der den Verkäufer sofort anschreibt. Genau das hat sich mit Car Bot geändert.",
    takeaway:
      "Die besten Autoangebote warten nicht, bis Ihr Arbeitstag vorbei ist. Ihr Einkauf sollte es auch nicht.",
  },
};
