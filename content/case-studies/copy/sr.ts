import type { CaseStudyCopyMap } from "../types";

export const sr: CaseStudyCopyMap = {
  "auto-plac-vardar": {
    city: "Skoplje",
    countryName: "Severna Makedonija",
    focus: "Uvoz polovnih vozila iz Nemačke i Austrije",
    headline: "Dva vozila obezbeđena za 48 sati. Razlika: biti prvi koji piše prodavcu.",
    hook: "Dve obećavajuće kupovine dogovorene u prva dva dana, jedna iz Austrije i jedna iz Nemačke.",
    stat: { value: "48 h", label: "do dve dogovorene kupovine" },
    keyResult: "Dva vozila obezbeđena u prva dva dana sa Car Botom.",
    metrics: [
      { value: "2", label: "vozila dogovorena u prva dva dana" },
      { value: "~2 h", label: "od odgovora prodavca do zakazanog pregleda" },
      { value: "DE", label: "prva poruka napisana na nemačkom" },
    ],
    challenge: {
      title: "Dobra vozila su nestajala pre nego što bi auto-kuća reagovala.",
      paragraphs: [
        "Auto Plac Vardar godinama uvozi polovna vozila iz Nemačke i Austrije. Plan je jednostavan: naći dobro održavana vozila od privatnih prodavaca, dogovoriti fer cenu, uvesti ih i prodati ovde.",
        "Pronalaženje vozila nikada nije bio problem. Problem je bio stići do njih pre drugih auto-kuća. Vlasnik je provodio sate na mobile.de i AutoScout24, osvežavao pretrage, proveravao obaveštenja i ručno pisao prodavcima.",
        "Čak i sa uključenim obaveštenjima, uvek je kasnio. Dobar BMW ili Volkswagen dobije desetine poruka u prvom satu. A kada vodite auto-kuću, ne možete ceo dan da gledate u telefon.",
      ],
    },
    solution: {
      title: "Car Bot je postao prvi kontakt auto-kuće.",
      paragraphs: [
        "Podesili smo Car Bot sa njihovim markama, granicama kilometraže, budžetima i zemljama. Od tada je sam pratio njihove pretrage i svakom odgovarajućem prodavcu slao prvu ličnu poruku, na nemačkom.",
        "Vlasnik više nije morao da bude dostupan kada se pojavi novi oglas. Poruku na WhatsApp-u je dobijao tek kada prodavac odgovori, sa vozilom, oglasom i kontaktom prodavca.",
      ],
      steps: [
        "Novi oglas odgovara njihovim pretragama",
        "Bot piše prodavcu na nemačkom",
        "Prodavac odgovara",
        "Vlasnik dobija vozilo i kontakt na WhatsApp-u",
      ],
    },
    results: {
      title: "Dva vozila obezbeđena za dva dana.",
      paragraphs: [
        "Vlasnik i dalje donosi svaku odluku o kupovini. On pregovara, proverava vozila i organizuje prevoz. Novo je to što se više ne takmiči sa stotinama kupaca samo da bi dobio odgovor.",
      ],
      timeline: [
        {
          when: "Dan 1",
          text: "Dobro održavan Volkswagen Passat od privatnog prodavca u Austriji, po privlačnoj ceni. Bot je skoro odmah pisao prodavcu, a prodavac je odgovorio.",
        },
        {
          when: "Dan 1, ~2 h kasnije",
          text: "Vlasnik je već pozvao prodavca, dogovorio sledeće korake i zakazao pregled.",
        },
        {
          when: "Dan 2",
          text: "Drugo vozilo, ovog puta iz Nemačke. Razgovor je već tekao pre nego što je vlasnik otvorio oglasnik.",
        },
        { when: "48 h", text: "Dve obećavajuće kupovine dogovorene." },
      ],
    },
    quote:
      "Pre Car Bota stalno sam proveravao telefon i pokušavao da budem brži od svih. Sada je prva poruka već poslata dok ja radim nešto drugo. Samo preuzmem razgovor kada prodavac odgovori. Ta prva dva vozila su mi pokazala zašto je to važno.",
    takeaway: "Ne treba Vam više oglasnika. Ponekad je dovoljno da budete prvi na onima koje već koristite.",
  },

  "mondo-automobili": {
    city: "Novi Sad",
    countryName: "Srbija",
    focus: "Privatni prodavci i potcenjena vozila",
    headline: "Jedan Nissan je doneo dovoljno marže za skoro celu godinu Car Bota.",
    hook: "Nissan od privatnog prodavca, pronađen dok je vlasnik stajao na sopstvenom parkingu.",
    stat: { value: "~2.500 €", label: "moguća bruto marža na jednom vozilu" },
    keyResult: "Oko 2.500 € moguće bruto marže na jednom Nissan-u.",
    metrics: [
      { value: "~2.500 €", label: "moguća bruto marža, jedno vozilo" },
      { value: "1", label: "razgovor do dogovorene kupovine" },
      { value: "DE", label: "prva poruka na jeziku prodavca" },
    ],
    challenge: {
      title: "Nalaziti dobra vozila dok vodite auto-kuću.",
      paragraphs: [
        "Mondo Automobili kupuje pristupačna, pouzdana polovna vozila od privatnih prodavaca u Nemačkoj. Nema odeljenja za nabavku: vlasnik sam dočekuje kupce, pregleda vozila, sređuje papire i traži sledeću dobru kupovinu.",
        "Znao je da neke od najboljih ponuda ne dolaze od auto-kuća, nego od običnih ljudi: porodica koja se seli u inostranstvo, neko ko kupuje novo vozilo, vlasnik koji jednostavno želi brzo da proda. Teško je bilo stići do njih pre drugih kupaca.",
      ],
    },
    solution: {
      title: "Asistent za kupovinu koji nikada ne ostavlja oglasnik bez nadzora.",
      paragraphs: [
        "Car Bot je pratio izabrane pretrage na Kleinanzeigen i mobile.de, podešene za određene modele Nissan-a, kilometražu, godišta i maksimalnu cenu. Vlasnik je nastavio da vodi auto-kuću umesto da proverava aplikacije.",
      ],
      steps: [
        "Prati nove oglase",
        "Proverava svako vozilo prema njegovim kriterijumima",
        "Prepoznaje privlačne cene",
        "Šalje prvu ličnu poruku na nemačkom",
        "Javlja mu se na WhatsApp-u kada prodavac odgovori",
      ],
    },
    results: {
      title: "Prilika od 2.500 €, pronađena na parkingu auto-kuće.",
      paragraphs: [
        "Jednog popodneva vlasnik je bio napolju i pomagao kupcu oko drugog vozila kada mu je zazvonio telefon. Car Bot je pronašao Nissan od privatnog prodavca u malom nemačkom gradu. Odgovarao je njegovim filterima, a cena je delovala neobično dobro. Bot je već pisao prodavcu na nemačkom, a prodavac je odgovorio.",
        "Odmah je pozvao prodavca i zakazao pregled. Kada je uporedio cenu sa očekivanom prodajnom cenom ovde i troškovima, video je oko 2.500 € moguće bruto marže. Jedno vozilo, jedan razgovor, i pretplata je odjednom izgledala veoma mala.",
      ],
    },
    extra: {
      title: "Više od Nissan-a: više prilika, manje ručnog rada.",
      paragraphs: [
        "Car Bot je sada deo njegove svakodnevne rutine kupovine. Više ne prekida sastanke sa kupcima da bi proveravao obaveštenja i sa više samopouzdanja traži kod privatnih prodavaca u manjim mestima, gde se dobre ponude lako propuste.",
      ],
    },
    quote:
      "Sećam se da sam stajao na parkingu kada je stigla poruka na WhatsApp-u. Bot je već kontaktirao prodavca. Odmah sam ga pozvao i sve dogovorio. Moguća marža na tom Nissan-u bila je oko 2.500 €. Ta jedna kupovina je godišnju pretplatu učinila veoma lakom odlukom.",
    takeaway: "Jedno dobro nabavljeno vozilo može da isplati celu investiciju u automatsku kupovinu.",
  },

  "autoselect-europe": {
    city: "Priština",
    countryName: "Kosovo",
    focus: "Uvoz iz Nemačke, Belgije i Holandije",
    headline: "Više od 10.000 € dodatne zarade u prvom mesecu testiranja.",
    hook: "Prodavci iz Nemačke i Holandije i prodavci koji govore francuski, svako kontaktiran na svom jeziku. Bez prevodioca.",
    stat: { value: "10.000+ €", label: "dodatne zarade prijavljeno u prvom mesecu" },
    keyResult: "Više od 10.000 € dodatne zarade prijavljeno u prvom mesecu testiranja.",
    metrics: [
      { value: "10.000+ €", label: "prijavljena dodatna zarada, prvi mesec" },
      { value: "3", label: "jezika: nemački, holandski, francuski" },
      { value: "3", label: "tržišta: Nemačka, Belgija, Holandija" },
    ],
    challenge: {
      title: "Jezička barijera je koštala poslova.",
      paragraphs: [
        "AutoSelect Europe već nekoliko godina uvozi polovna vozila iz Zapadne Evrope. Posao je rastao, ali jedan problem se stalno vraćao: vlasnik ne govori dovoljno dobro nemački, holandski ili francuski da bi opušteno pisao privatnim prodavcima.",
        "Čak i kada bi našao odlično vozilo, poruka prodavcu značila je dodatno vreme, prevod, a ponekad i pomoć druge osobe. Na tržištu polovnih vozila čekanje je skupo. Znao je da gubi vozila samo zato što ne reaguje dovoljno brzo.",
      ],
    },
    solution: {
      title: "Car Bot je uklonio jezičku barijeru.",
      paragraphs: [
        "Tokom testiranja Car Bot je pratio izabrane oglasnike u Nemačkoj, Belgiji i Holandiji, podešene prema modelima, kilometraži, godištima i cenovnim granicama auto-kuće. Za svako odgovarajuće vozilo pisao je ličnu poruku na jeziku prodavca.",
        "Niko nije morao da prevodi oglase ili ručno piše uvodne poruke. Kada bi prodavac odgovorio, vlasnik je dobijao poruku na WhatsApp-u i preuzimao razgovor.",
      ],
      steps: [
        "Nemački prodavci su dobijali poruke na nemačkom",
        "Holandski prodavci su dobijali poruke na holandskom",
        "Prodavci koji govore francuski dobijali su poruke na francuskom",
      ],
    },
    results: {
      title: "Više prilika na tri tržišta.",
      paragraphs: [
        "U prvom mesecu AutoSelect Europe je prijavio više od 10.000 € dodatne zarade od vozila pronađenih i kontaktiranih preko Car Bota.",
        "Auto-kuća je sada mogla da dopre do prodavaca na tržištima koja su ranije tražila mnogo ručnog rada. Počela je da stiže i do više privatnih prodavaca, a ne samo do auto-kuća. To je otvorilo novi kanal nabavke i dalo više prostora za pregovore.",
      ],
    },
    extra: {
      title: "Rast bez zapošljavanja još jednog nabavljača.",
      paragraphs: [
        "Ranije je širenje na više evropskih tržišta značilo više traženja, više prevođenja i verovatno još jednog zaposlenog. Sa Car Botom auto-kuća kupuje više bez povećanja tima. Vlasnik vreme troši na procenu vozila, pregovore, preglede i razvoj uvoza.",
      ],
    },
    quote:
      "Ranije sam uvek imao osećaj da nas ograničavaju zemlje i jezici sa kojima možemo lako da radimo. Sada se prvi razgovor dešava automatski. Ne treba mi savršen nemački ili holandski da bih privukao pažnju prodavca. Već u prvom mesecu dodatna zarada je bila daleko iznad mojih očekivanja.",
    takeaway:
      "Vaše sledeće profitabilno vozilo možda je oglašeno u zemlji čiji jezik ne govorite. To ne treba da Vas spreči da budete prvi kupac koji piše.",
  },

  eurodrive: {
    city: "Tirana",
    countryName: "Albanija",
    focus: "Uvoz više marki iz Nemačke, Italije i Austrije",
    headline: "Od čekanja obaveštenja do borbe za najbolje ponude u Evropi.",
    hook: "Tim je prestao da pita ko je video oglas i počeo da pita koja vozila se isplate.",
    stat: { value: "3", label: "zemlje pokrivene bez više ljudi" },
    keyResult: "Potpuno drugačiji način nabavke vozila.",
    metrics: [
      { value: "3", label: "zemlje: Nemačka, Italija, Austrija" },
      { value: "0", label: "dodatnih ljudi za praćenje oglasnika" },
      { value: "2", label: "jezika: nemački, italijanski" },
    ],
    shift: { before: "Da li je neko video ovaj oglas?", after: "Da li se ovo vozilo isplati?" },
    challenge: {
      title: "Previše prilika, premalo vremena.",
      paragraphs: [
        "EuroDrive je zauzeta nezavisna auto-kuća koja uvozi iz nekoliko evropskih zemalja. Vlasnik i njegovi nabavljači traže širok izbor: Volkswagen, Audi, BMW, Mercedes-Benz i izabrane italijanske modele.",
        "Imali su obaveštenja, tabele, sačuvane pretrage i nekoliko ljudi koji su ručno proveravali oglase. Ali proces je imao jednu veliku slabost: uvek su samo reagovali. Pojavilo bi se vozilo, neko bi dobio obaveštenje, drugi bi proverio cenu, i na kraju bi neko pisao prodavcu. Do tada vozila često više nije bilo.",
      ],
    },
    solution: {
      title: "Nabavka je postala automatizovan proces.",
      paragraphs: [
        "Tim je podesio posebne pretrage za različite vrste vozila, budžete i zemlje. Car Bot je bez pauze pratio njihove oglasnike i proveravao svaki novi oglas prema njihovim zahtevima.",
        "Kada bi se pojavilo dobro vozilo, Car Bot je slao ličnu prvu poruku na jeziku prodavca. Tim je dobijao poruku na WhatsApp-u kada prodavac odgovori i odmah preuzimao razgovor.",
      ],
    },
    results: {
      title: "Više razgovora i bolje odluke o kupovini.",
      paragraphs: [
        "Najveća razlika nije bio broj poslatih poruka, nego kvalitet i trenutak prilika koje su stizale do tima. EuroDrive je mogao da pregleda više oglasa bez više ljudi koji prate oglasnike.",
        "Brze provere cene pomogle su im da se fokusiraju na vozila koja zaslužuju detaljniji pogled. Pre kupovine upoređivali su prodajnu vrednost, troškove prevoza i očekivanu maržu. Postali su izbirljiviji, a istovremeno su stizali do više prodavaca. I kupovali su opuštenije iz drugih zemalja, jer jezik više nije usporavao prvi kontakt.",
      ],
    },
    extra: {
      title: "Od ručne nabavke do sistema koji se ponavlja.",
      paragraphs: [
        "Car Bot je postao deo nabavke u EuroDrive-u. Vlasnik određuje šta auto-kuća želi da kupi i botu prepušta ponavljajući prvi kontakt. Važne odluke ostaju timu: pregovori, pregledi i kupovina.",
      ],
    },
    quote:
      "Iskreno, najveća promena je što se više ne pitamo da li smo bili dovoljno brzi. Imamo sistem koji radi u pozadini, piše prodavcima i donosi nam prave razgovore. Mi biramo koje prilike zaslužuju našu pažnju, umesto da ceo dan tražimo.",
    takeaway:
      "Više prilika ne mora da znači više posla. Uz pravu automatizaciju znači više izbora, bolje marže i auto-kuću koja može da raste.",
  },

  "braca-motors": {
    city: "Banjaluka",
    countryName: "Bosna i Hercegovina",
    focus: "Uvoz iz Nemačke i Austrije",
    headline: "Ručna nabavka od 1.000 € mesečno, zamenjena kupovinom koja radi 24/7.",
    hook: "Oglasi objavljeni noću više ne čekaju sledeću smenu.",
    stat: { value: "24/7", label: "praćenje oglasnika, bez dodatne smene" },
    keyResult: "Manje ručnog traženja i kraj ograničenja jedne radne smene.",
    metrics: [
      { value: "1.000 €", label: "mesečni trošak ručne nabavke ranije" },
      { value: "24/7", label: "pokrivenost, i noću i vikendom" },
      { value: "0", label: "dodatnih smena" },
    ],
    challenge: {
      title: "Plaćati nekoga za posao koji se nikada ne završava.",
      paragraphs: [
        "Braća Motors je imao stalnog asistenta za nabavku čiji je glavni zadatak bio da pronalazi zanimljiva vozila na evropskim oglasnicima: da proverava oglase, vodi tabele, upoređuje cene, piše prodavcima i prati odgovore. To radno mesto koštalo je oko 1.000 € mesečno.",
        "Posao je radio dobro, ali bio je čovek. Imao je radno vreme, trebale su mu pauze i nije mogao da prati oglasnike danonoćno. Odlično vozilo moglo je da se pojavi kasno uveče ili rano ujutru, a dok se on vrati na posao, drugi kupci su već pisali. Auto-kuća je plaćala ručno praćenje i ipak propuštala vozila.",
      ],
    },
    solution: {
      title: "Car Bot je preuzeo ponavljajući deo kupovine.",
      paragraphs: [
        "Posle testiranja vlasnik je odlučio da automatizuje prvi korak nabavke. Podesili smo pretrage, budžete i kriterijume za prodavce auto-kuće, a bot je počeo bez pauze da prati njihove oglasnike.",
        "Pronalazi odgovarajuća vozila, proverava ih prema zahtevima auto-kuće i privatnim prodavcima šalje prvu ličnu poruku na njihovom jeziku. Kada prodavac odgovori, vlasnik dobija poruku na WhatsApp-u sa svime što mu treba da preuzme razgovor.",
      ],
    },
    results: {
      title: "Kupovina koja ne zna za kraj radnog vremena.",
      paragraphs: [
        "Najveća razlika videla se van radnog vremena. Oglasi objavljeni noću ranije su čekali sledeću smenu. Sada ih Car Bot pronalazi i piše prodavcu bez čekanja sledećeg radnog dana.",
        "I nabavka je postala organizovanija. Umesto tabela i praćenja ko je već kontaktiran, vlasnik se fokusira na prave razgovore i odluke o kupovini. Bot nije zamenio ljudsku procenu. Uklonio je rutinski posao koji je timu smetao da dobro koristi svoje vreme.",
      ],
    },
    extra: {
      title: "Drugačiji način razmišljanja o zapošljavanju.",
      paragraphs: [
        "Za Braća Motors najveća korist nije bila samo ušteda mesečnog troška ručne nabavke. Bilo je to danonoćno praćenje oglasnika bez dodatne smene i bez više posla za postojeći tim. Prema rečima vlasnika, to mu svake nedelje štedi mnogo vremena, a auto-kuća stiže do vozila koja je ranije propuštala.",
      ],
    },
    quote:
      "Plaćao sam oko 1.000 € svakog meseca da neko traži, ažurira tabele i piše prodavcima. I opet smo propuštali vozila objavljena noću. Car Botu ne treba smena, ne pravi pauze i ne zaboravlja da kontaktira nikoga. Moj tim sada vreme provodi u razgovoru sa prodavcima i kupovini vozila, umesto da ih traži.",
    takeaway:
      "Ne plaćajte ljude da ceo dan rade rutinski posao koji može da se automatizuje. Pustite tim da donosi odluke koje donose novac.",
  },

  "auto-centar-petro": {
    city: "Niš",
    countryName: "Srbija",
    focus: "Potcenjena vozila iz Nemačke od privatnih prodavaca",
    headline: "Više od 20 obaveštenja sa oglasnika za jedno popodne. Nijedna prilika koja vredi.",
    hook: "Dva potcenjena vozila nestala su pre nego što je otvorio aplikaciju. To je promenilo način na koji kupuje.",
    stat: { value: "20+", label: "obaveštenja za jedno popodne, nula vozila" },
    keyResult: "Od obaveštenja do automatskog prvog kontakta.",
    metrics: [
      { value: "20+", label: "obaveštenja za jedno zauzeto popodne" },
      { value: "2", label: "potcenjena vozila već prodata" },
      { value: "1.", label: "kod prodavca, sada automatski" },
    ],
    shift: { before: "Biti obavešten", after: "Biti prvi" },
    challenge: {
      title: "Obaveštenje ne znači da ćete dobiti vozilo.",
      paragraphs: [
        "Auto Centar Petro godinama koristi mobile.de, sa nekoliko sačuvanih pretraga i obaveštenjima na telefonu za svako odgovarajuće vozilo. Mislio je da je to dobar sistem. Onda mu je jedno popodne promenilo mišljenje.",
        "Zauzet drugim poslom, nije mogao da pogleda telefon. Kada je konačno otvorio mobile.de, čekalo ga je više od 20 novih obaveštenja. Dva vozila su se izdvajala, mnogo jeftinija od sličnih vozila. Ali već je bilo kasno: jedno je imalo stotine pregleda, drugo gomilu upita. Nije poslao ni poruku. Dve potencijalno profitabilne kupovine nestale su pre nego što je počeo da pregovara.",
      ],
    },
    solution: {
      title: "Prva poruka sada odlazi sama.",
      paragraphs: [
        "To popodne ga je nateralo da preispita ceo proces kupovine. Dobijao je informacije o vozilima, ali su ih dobijali i svi drugi. Obaveštenje 30 minuta posle objave nije bilo dovoljno kada su drugi kupci već pisali. Trebalo mu je nešto što radi više od toga da ga obavesti. Tako je pronašao Car Bot.",
      ],
      steps: [
        "Pronalazi novi oglas",
        "Proverava ga prema filterima auto-kuće",
        "Radi brzu proveru cene",
        "Priprema ličnu prvu poruku",
        "Piše prodavcu na njegovom jeziku",
        "Javlja se vlasniku na WhatsApp-u kada prodavac odgovori",
      ],
    },
    results: {
      title: "Od pasivnih obaveštenja do aktivne kupovine.",
      paragraphs: [
        "Razlika se videla odmah. Bilo da je sa kupcima, u vožnji ili sa papirima, prvi kontakt je već bio obavljen. Car Bot je postao prvi korak njegove kupovine: prati više prilika bez više sati provedenih na oglasnicima.",
        "Najvažnije, više se ne bori za pažnju prodavca nakon što su svi drugi već pisali. Dobija prave odgovore, kontakte prodavaca i razgovore koje može da preuzme dok su još važni. I sa više samopouzdanja prilazi privatnim prodavcima u Nemačkoj i Austriji.",
      ],
    },
    quote:
      "Mislio sam da su obaveštenja sa oglasnika dovoljna. Kada sam propustio ta dva vozila, shvatio sam da biti obavešten nije isto što i biti prvi. Ne treba mi još jedno obaveštenje da postoji dobro vozilo. Treba mi neko ko će odmah pisati prodavcu. Upravo to se promenilo sa Car Botom.",
    takeaway:
      "Najbolje ponude za vozila ne čekaju da Vam se završi radni dan. Ni Vaša kupovina ne bi trebalo da čeka.",
  },
};
