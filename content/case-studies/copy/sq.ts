import type { CaseStudyCopyMap } from "../types";

export const sq: CaseStudyCopyMap = {
  "auto-plac-vardar": {
    city: "Shkup",
    countryName: "Maqedonia e Veriut",
    focus: "Import makinash të përdorura nga Gjermania dhe Austria",
    headline: "Dy makina të siguruara për 48 orë. Ndryshimi: të jesh i pari që i shkruan shitësit.",
    hook: "Dy blerje premtuese të rëna dakord në dy ditët e para, një nga Austria dhe një nga Gjermania.",
    stat: { value: "48 orë", label: "deri te dy blerje të rëna dakord" },
    keyResult: "Dy makina të siguruara në dy ditët e para me Car Bot.",
    metrics: [
      { value: "2", label: "makina të rëna dakord në dy ditët e para" },
      { value: "~2 orë", label: "nga përgjigjja e shitësit te një shikim i caktuar" },
      { value: "DE", label: "mesazhi i parë i shkruar në gjermanisht" },
    ],
    challenge: {
      title: "Makinat e mira zhdukeshin para se autosalloni të reagonte.",
      paragraphs: [
        "Auto Plac Vardar importon prej vitesh makina të përdorura nga Gjermania dhe Austria. Plani është i thjeshtë: gjen makina të mirëmbajtura nga shitës privatë, negocion një çmim të drejtë, i importon dhe i rishet këtu.",
        "Gjetja e makinave nuk ishte kurrë problemi. Problemi ishte të arrinte te to para tregtarëve të tjerë. Pronari kalonte orë të tëra në mobile.de dhe AutoScout24, duke rifreskuar kërkimet, duke kontrolluar njoftimet dhe duke u shkruar shitësve me dorë.",
        "Edhe me njoftimet e ndezura, ishte gjithmonë mbrapa. Një BMW apo Volkswagen i mirë merr dhjetëra mesazhe në orën e parë. Dhe kur drejton një autosallon, nuk mund ta shohësh telefonin gjithë ditën.",
      ],
    },
    solution: {
      title: "Car Bot u bë kontakti i parë i autosallonit.",
      paragraphs: [
        "E konfiguruam Car Bot me markat, kufijtë e kilometrazhit, buxhetet dhe vendet e tyre. Që atëherë ai i ndiqte kërkimet vetë dhe i dërgonte çdo shitësi të përshtatshëm mesazhin e parë personal, në gjermanisht.",
        "Pronari nuk kishte më nevojë të ishte i disponueshëm kur shfaqej një shpallje e re. Merrte një mesazh në WhatsApp vetëm kur shitësi përgjigjej, me makinën, shpalljen dhe kontaktin e shitësit.",
      ],
      steps: [
        "Një shpallje e re përputhet me kërkimet e tyre",
        "Boti i shkruan shitësit në gjermanisht",
        "Shitësi përgjigjet",
        "Pronari merr makinën dhe kontaktin në WhatsApp",
      ],
    },
    results: {
      title: "Dy makina të siguruara për dy ditë.",
      paragraphs: [
        "Pronari vazhdon të marrë çdo vendim blerjeje. Ai negocion, i kontrollon makinat dhe organizon transportin. Ndryshimi është se nuk konkurron më me qindra blerës vetëm për të marrë një përgjigje.",
      ],
      timeline: [
        {
          when: "Dita 1",
          text: "Një Volkswagen Passat i mirëmbajtur nga një shitës privat në Austri, me çmim tërheqës. Boti i shkroi shitësit pothuajse menjëherë dhe shitësi u përgjigj.",
        },
        {
          when: "Dita 1, ~2 orë më vonë",
          text: "Pronari e kishte telefonuar shitësin, ra dakord për hapat e radhës dhe caktoi një shikim.",
        },
        {
          when: "Dita 2",
          text: "Një makinë e dytë, këtë herë nga Gjermania. Biseda kishte nisur para se pronari të hapte platformën.",
        },
        { when: "48 orë", text: "Dy blerje premtuese të rëna dakord." },
      ],
    },
    quote:
      "Para Car Bot e kontrolloja telefonin vazhdimisht dhe përpiqesha të isha më i shpejtë se të gjithë. Tani mesazhi i parë është dërguar ndërsa unë bëj diçka tjetër. Thjesht e marr bisedën kur shitësi përgjigjet. Ato dy makinat e para më bënë të kuptoj pse kjo ka rëndësi.",
    takeaway:
      "Nuk ju duhen më shumë platforma. Ndonjëherë mjafton të jeni të parët në ato që i përdorni tashmë.",
  },

  "mondo-automobili": {
    city: "Novi Sad",
    countryName: "Serbia",
    focus: "Shitës privatë dhe makina të nënvlerësuara",
    headline: "Një Nissan solli marzh të mjaftueshëm për të paguar pothuajse një vit të tërë Car Bot.",
    hook: "Një Nissan nga një shitës privat, i gjetur ndërsa pronari qëndronte në parkingun e vet.",
    stat: { value: "~2.500 €", label: "marzh bruto i mundshëm nga një makinë" },
    keyResult: "Rreth 2.500 € marzh bruto i mundshëm nga një Nissan i vetëm.",
    metrics: [
      { value: "~2.500 €", label: "marzh bruto i mundshëm, një makinë" },
      { value: "1", label: "bisedë deri te blerja e rënë dakord" },
      { value: "DE", label: "mesazhi i parë në gjuhën e shitësit" },
    ],
    challenge: {
      title: "Të gjesh makina të mira ndërsa drejton autosallonin.",
      paragraphs: [
        "Mondo Automobili blen makina të përdorura, të përballueshme dhe të besueshme nga shitës privatë në Gjermani. Nuk ka departament blerjesh: pronari takon klientët, kontrollon makinat, merret me dokumentet dhe kërkon vetë blerjen e radhës.",
        "E dinte se disa nga ofertat më të mira nuk vijnë nga tregtarët, por nga njerëz të zakonshëm: një familje që shpërngulet jashtë, dikush që blen makinë të re, një pronar që thjesht do të shesë shpejt. E vështira ishte t'i arrinte para blerësve të tjerë.",
      ],
    },
    solution: {
      title: "Një asistent blerjesh që nuk e lë kurrë platformën vetëm.",
      paragraphs: [
        "Car Bot ndiqte kërkime të zgjedhura në Kleinanzeigen dhe mobile.de, të konfiguruara për modele të caktuara Nissan, kilometrazh, vite dhe një çmim maksimal. Pronari vazhdoi të drejtonte autosallonin në vend që të kontrollonte aplikacionet.",
      ],
      steps: [
        "Ndjek shpalljet e reja",
        "Kontrollon çdo makinë sipas kritereve të tij",
        "Dallon çmimet tërheqëse",
        "Dërgon mesazhin e parë personal në gjermanisht",
        "I shkruan në WhatsApp kur shitësi përgjigjet",
      ],
    },
    results: {
      title: "Një mundësi prej 2.500 €, e gjetur në parkingun e autosallonit.",
      paragraphs: [
        "Një pasdite pronari ishte jashtë duke ndihmuar një klient me një makinë tjetër, kur i ra telefoni. Car Bot kishte gjetur një Nissan nga një shitës privat në një qytet të vogël gjerman. Përputhej me filtrat e tij dhe çmimi dukej jashtëzakonisht i mirë. Boti i kishte shkruar tashmë shitësit në gjermanisht dhe shitësi ishte përgjigjur.",
        "E telefonoi shitësin menjëherë dhe caktoi një shikim. Pasi krahasoi çmimin me vlerën e pritshme të rishitjes këtu dhe kostot, pa rreth 2.500 € marzh bruto të mundshëm. Një makinë, një bisedë, dhe abonimi papritur dukej shumë i vogël.",
      ],
    },
    extra: {
      title: "Përtej Nissan-it: më shumë mundësi, më pak punë me dorë.",
      paragraphs: [
        "Car Bot tani është pjesë e rutinës së tij të përditshme të blerjeve. Nuk i ndërpret më takimet me klientët për të kontrolluar njoftimet dhe kërkon me më shumë siguri te shitës privatë në qytete më të vogla, ku ofertat e mira humbasin lehtë.",
      ],
    },
    quote:
      "Më kujtohet që isha në parking kur erdhi mesazhi në WhatsApp. Boti e kishte kontaktuar tashmë shitësin. E telefonova menjëherë dhe rregullova gjithçka. Marzhi i mundshëm nga ai Nissan ishte rreth 2.500 €. Ajo blerje e vetme e bëri abonimin vjetor një vendim shumë të lehtë.",
    takeaway: "Një makinë e vetme e blerë mirë mund ta paguajë gjithë investimin në blerje të automatizuar.",
  },

  "autoselect-europe": {
    city: "Prishtinë",
    countryName: "Kosova",
    focus: "Import nga Gjermania, Belgjika dhe Holanda",
    headline: "Mbi 10.000 € fitim shtesë në muajin e parë të testimit.",
    hook: "Shitës gjermanë, holandezë dhe frankofonë, secili i kontaktuar në gjuhën e vet. Pa përkthyes.",
    stat: { value: "10.000+ €", label: "fitim shtesë i raportuar në muajin e parë" },
    keyResult: "Mbi 10.000 € fitim shtesë i raportuar në muajin e parë të testimit.",
    metrics: [
      { value: "10.000+ €", label: "fitim shtesë i raportuar, muaji i parë" },
      { value: "3", label: "gjuhë: gjermanisht, holandisht, frëngjisht" },
      { value: "3", label: "tregje: Gjermani, Belgjikë, Holandë" },
    ],
    challenge: {
      title: "Barriera gjuhësore po kushtonte marrëveshje.",
      paragraphs: [
        "AutoSelect Europe importon prej disa vitesh makina të përdorura nga Evropa Perëndimore. Biznesi po rritej, por një problem kthehej vazhdimisht: pronari nuk flet mjaftueshëm mirë gjermanisht, holandisht apo frëngjisht për t'u shkruar shitësve privatë pa vështirësi.",
        "Edhe kur gjente një makinë të shkëlqyer, mesazhi për shitësin kërkonte kohë shtesë, përkthim dhe ndonjëherë ndihmë nga dikush tjetër. Në tregun e makinave të përdorura, pritja kushton shtrenjtë. E dinte që po humbiste makina vetëm sepse nuk reagonte mjaft shpejt.",
      ],
    },
    solution: {
      title: "Car Bot e hoqi barrierën gjuhësore.",
      paragraphs: [
        "Gjatë testimit, Car Bot ndoqi platforma të zgjedhura në Gjermani, Belgjikë dhe Holandë, të konfiguruara sipas modeleve, kilometrazhit, viteve dhe kufijve të çmimit të autosallonit. Për çdo makinë të përshtatshme shkruante një mesazh personal në gjuhën e shitësit.",
        "Askush nuk kishte nevojë të përkthente shpallje ose të shkruante prezantime me dorë. Kur shitësi përgjigjej, pronari merrte një mesazh në WhatsApp dhe e merrte bisedën në dorë.",
      ],
      steps: [
        "Shitësit gjermanë morën mesazhe në gjermanisht",
        "Shitësit holandezë morën mesazhe në holandisht",
        "Shitësit frankofonë morën mesazhe në frëngjisht",
      ],
    },
    results: {
      title: "Më shumë mundësi në tre tregje.",
      paragraphs: [
        "Në muajin e parë, AutoSelect Europe raportoi mbi 10.000 € fitim shtesë nga makina të gjetura dhe të kontaktuara përmes Car Bot.",
        "Autosalloni tani mund t'u afrohej shitësve në tregje që më parë kërkonin shumë punë me dorë. Filloi gjithashtu të arrinte më shumë shitës privatë, jo vetëm tregtarë. Kjo hapi një kanal të ri blerjesh dhe dha më shumë hapësirë për negociata.",
      ],
    },
    extra: {
      title: "Rritje pa punësuar një blerës tjetër.",
      paragraphs: [
        "Më parë, zgjerimi në më shumë tregje evropiane do të thoshte më shumë kërkim, më shumë përkthim dhe ndoshta një punonjës tjetër. Me Car Bot, autosalloni bleu më shumë pa e zmadhuar ekipin. Pronari e kalon kohën duke vlerësuar makina, duke negociuar, duke bërë kontrolle dhe duke rritur biznesin e importit.",
      ],
    },
    quote:
      "Më parë gjithmonë ndjeja se na kufizonin vendet dhe gjuhët me të cilat mund të punonim lehtë. Tani biseda e parë ndodh automatikisht. Nuk më duhet gjermanisht apo holandisht perfekte për të tërhequr vëmendjen e shitësit. Që në muajin e parë, fitimi shtesë ishte shumë mbi pritjet e mia.",
    takeaway:
      "Makina juaj e radhës fitimprurëse mund të jetë e shpallur në një vend gjuhën e të cilit nuk e flisni. Kjo nuk duhet t'ju ndalojë të jeni blerësi i parë që shkruan.",
  },

  eurodrive: {
    city: "Tiranë",
    countryName: "Shqipëria",
    focus: "Import shumë-markash nga Gjermania, Italia dhe Austria",
    headline: "Nga pritja e njoftimeve te gara për ofertat më të mira në Evropë.",
    hook: "Ekipi pushoi së pyeturi kush e pa shpalljen dhe filloi të pyeste cilat makina ia vlejnë.",
    stat: { value: "3", label: "vende të mbuluara pa shtuar staf" },
    keyResult: "Një mënyrë krejt tjetër për të gjetur makina.",
    metrics: [
      { value: "3", label: "vende: Gjermani, Itali, Austri" },
      { value: "0", label: "njerëz shtesë për të ndjekur platformat" },
      { value: "2", label: "gjuhë: gjermanisht, italisht" },
    ],
    shift: { before: "A e pa dikush këtë shpallje?", after: "A ia vlen ta blejmë këtë makinë?" },
    challenge: {
      title: "Shumë mundësi, pak kohë.",
      paragraphs: [
        "EuroDrive është një autosallon i pavarur dhe i ngarkuar që importon nga disa vende evropiane. Pronari dhe blerësit e tij kërkojnë një gamë të gjerë: Volkswagen, Audi, BMW, Mercedes-Benz dhe modele të zgjedhura italiane.",
        "Kishin njoftime, tabela, kërkime të ruajtura dhe disa njerëz që kontrollonin shpalljet me dorë. Por procesi kishte një dobësi të madhe: gjithmonë vetëm reagonin. Shfaqej një makinë, dikush merrte njoftim, një tjetër kontrollonte çmimin dhe në fund dikush i shkruante shitësit. Deri atëherë makina shpesh ishte shitur.",
      ],
    },
    solution: {
      title: "Blerja u bë një proces i automatizuar.",
      paragraphs: [
        "Ekipi konfiguroi kërkime të veçanta për lloje të ndryshme makinash, buxhete dhe vende. Car Bot i ndiqte platformat pa pushim dhe kontrollonte çdo shpallje të re sipas preferencave të tyre.",
        "Kur shfaqej një makinë e mirë, Car Bot dërgonte një mesazh të parë personal në gjuhën e shitësit. Ekipi merrte një mesazh në WhatsApp kur shitësi përgjigjej dhe e merrte bisedën menjëherë.",
      ],
    },
    results: {
      title: "Më shumë biseda dhe vendime më të mira blerjeje.",
      paragraphs: [
        "Ndryshimi më i madh nuk ishte numri i mesazheve të dërguara, por cilësia dhe koha e mundësive që i vinin ekipit. EuroDrive mund të shihte më shumë shpallje pa shtuar njerëz për të ndjekur platformat.",
        "Kontrollet e shpejta të çmimit i ndihmuan të përqendroheshin te makinat që ia vlenin një vështrim më i afërt. Para blerjes krahasonin vlerën e rishitjes, koston e transportit dhe marzhin e pritshëm. U bënë më selektivë dhe njëkohësisht arritën më shumë shitës. Dhe blinin më qetë jashtë vendit, sepse gjuha nuk e ngadalësonte më kontaktin e parë.",
      ],
    },
    extra: {
      title: "Nga puna me dorë te një sistem që përsëritet.",
      paragraphs: [
        "Car Bot u bë pjesë e blerjeve në EuroDrive. Pronari përcakton çfarë do të blejë autosalloni dhe ia lë botit kontaktin e parë të përsëritur. Vendimet e rëndësishme mbeten te ekipi: negocimi, kontrolli dhe blerja.",
      ],
    },
    quote:
      "Sinqerisht, ndryshimi më i madh është që nuk pyesim më nëse ishim mjaft të shpejtë. Kemi një sistem që punon në sfond, u shkruan shitësve dhe na sjell biseda të vërteta. Ne zgjedhim cilat mundësi e meritojnë vëmendjen tonë, në vend që të kërkojmë gjithë ditën.",
    takeaway:
      "Më shumë mundësi nuk duhet të nënkuptojnë më shumë punë. Me automatizimin e duhur nënkuptojnë më shumë zgjedhje, marzhe më të mira dhe një autosallon që mund të rritet.",
  },

  "braca-motors": {
    city: "Banja Llukë",
    countryName: "Bosnja e Hercegovina",
    focus: "Import nga Gjermania dhe Austria",
    headline: "Një punë kërkimi me dorë prej 1.000 € në muaj, e zëvendësuar nga blerje që punon 24/7.",
    hook: "Shpalljet e publikuara natën nuk e presin më turnin e radhës.",
    stat: { value: "24/7", label: "ndjekje e platformave, pa turn shtesë" },
    keyResult: "Më pak kërkim me dorë dhe fund i kufizimeve të një turni të vetëm pune.",
    metrics: [
      { value: "1.000 €", label: "kosto mujore e kërkimit me dorë më parë" },
      { value: "24/7", label: "mbulim, edhe natën dhe në fundjavë" },
      { value: "0", label: "turne shtesë" },
    ],
    challenge: {
      title: "Të paguash dikë për një punë që nuk mbaron kurrë.",
      paragraphs: [
        "Braća Motors kishte një asistent të përhershëm blerjesh, detyra kryesore e të cilit ishte të gjente makina interesante në platformat evropiane: të kontrollonte shpallje, të mbante tabela, të krahasonte çmime, t'u shkruante shitësve dhe të ndiqte përgjigjet. Vendi i punës kushtonte rreth 1.000 € në muaj.",
        "E bënte punën mirë, por ishte njeri. Kishte orar, kishte nevojë për pushime dhe nuk mund t'i ndiqte platformat gjithë kohës. Një makinë e shkëlqyer mund të dilte vonë natën ose herët në mëngjes, dhe deri sa ai kthehej në punë, blerës të tjerë kishin shkruar. Autosalloni paguante për ndjekje me dorë dhe prapë humbiste makina.",
      ],
    },
    solution: {
      title: "Car Bot mori përsipër pjesën e përsëritur të blerjes.",
      paragraphs: [
        "Pas testimit, pronari vendosi ta automatizonte hapin e parë të kërkimit. Konfiguruam kërkimet, buxhetet dhe kriteret për shitësit e autosallonit, dhe boti filloi t'i ndiqte platformat pa pushim.",
        "Gjen makina të përshtatshme, i kontrollon sipas kërkesave të autosallonit dhe u dërgon shitësve privatë mesazhin e parë personal në gjuhën e tyre. Kur shitësi përgjigjet, pronari merr një mesazh në WhatsApp me gjithçka që i duhet për ta marrë bisedën në dorë.",
      ],
    },
    results: {
      title: "Një blerje që nuk mbyll orarin.",
      paragraphs: [
        "Ndryshimi më i madh u pa jashtë orarit të punës. Shpalljet e publikuara natën më parë prisnin turnin e radhës. Tani Car Bot i gjen dhe i shkruan shitësit pa pritur ditën tjetër të punës.",
        "Edhe blerja u bë më e organizuar. Në vend të tabelave dhe ndjekjes se kush ishte kontaktuar, pronari përqendrohet te bisedat e vërteta dhe vendimet e blerjes. Boti nuk e zëvendësoi gjykimin njerëzor. Ai hoqi punën rutinë që e pengonte ekipin ta përdorte mirë kohën.",
      ],
    },
    extra: {
      title: "Një mënyrë tjetër për të menduar punësimin.",
      paragraphs: [
        "Për Braća Motors, përfitimi më i madh nuk ishte vetëm kursimi i kostos mujore të kërkimit me dorë. Ishte mbulimi i platformave gjithë kohës pa turn shtesë dhe pa më shumë punë për ekipin ekzistues. Sipas pronarit, kjo i kursen shumë kohë çdo javë dhe autosalloni arrin makina që më parë i humbiste.",
      ],
    },
    quote:
      "Paguaja rreth 1.000 € çdo muaj që dikush të kërkonte, të përditësonte tabela dhe t'u shkruante shitësve. E prapë humbisnim makina të publikuara natën. Car Bot nuk ka nevojë për turn, nuk bën pushime dhe nuk harron të kontaktojë askënd. Ekipi im tani e kalon kohën duke folur me shitës dhe duke blerë makina, në vend që t'i kërkojë.",
    takeaway:
      "Mos paguani njerëz që të bëjnë gjithë ditën punë rutinë që mund të automatizohet. Lëreni ekipin të marrë vendimet që sjellin para.",
  },

  "auto-centar-petro": {
    city: "Nish",
    countryName: "Serbia",
    focus: "Makina gjermane të nënvlerësuara nga shitës privatë",
    headline: "Mbi 20 njoftime nga platforma në një pasdite. Asnjë mundësi e mbetur për të ndjekur.",
    hook: "Dy makina të nënvlerësuara u zhdukën para se të hapte aplikacionin. Kjo ndryshoi mënyrën si blen.",
    stat: { value: "20+", label: "njoftime në një pasdite, zero makina" },
    keyResult: "Nga njoftimet te kontakti i parë automatik.",
    metrics: [
      { value: "20+", label: "njoftime në një pasdite të ngarkuar" },
      { value: "2", label: "makina të nënvlerësuara tashmë të shitura" },
      { value: "1-shi", label: "te shitësi, tani automatikisht" },
    ],
    shift: { before: "Të jesh i informuar", after: "Të jesh i pari" },
    challenge: {
      title: "Një njoftim nuk do të thotë se e merr makinën.",
      paragraphs: [
        "Auto Centar Petro përdorte mobile.de prej vitesh, me disa kërkime të ruajtura dhe njoftime në telefon për çdo makinë të përshtatshme. Mendonte se ishte një sistem i mirë. Pastaj një pasdite ia ndryshoi mendimin.",
        "I zënë me biznesin tjetër, nuk mund ta shihte telefonin. Kur më në fund hapi mobile.de, e prisnin mbi 20 njoftime të reja. Dy makina binin në sy, shumë më lirë se makinat e ngjashme. Por ishte tashmë vonë: njëra kishte qindra shikime, tjetra një grumbull pyetjesh. As nuk dërgoi mesazh. Dy blerje potencialisht fitimprurëse u zhdukën para se të fillonte negociatat.",
      ],
    },
    solution: {
      title: "Mesazhi i parë tani del vetë.",
      paragraphs: [
        "Ajo pasdite e bëri të vinte në dyshim gjithë procesin e blerjes. Merrte informacion për makina, por e merrnin edhe të gjithë të tjerët. Një njoftim 30 minuta pas publikimit nuk mjaftonte kur blerës të tjerë kishin shkruar tashmë. I duhej diçka që bën më shumë sesa ta lajmërojë. Kështu e gjeti Car Bot.",
      ],
      steps: [
        "Gjen shpalljen e re",
        "E kontrollon sipas filtrave të autosallonit",
        "Bën një kontroll të shpejtë çmimi",
        "Përgatit një mesazh të parë personal",
        "I shkruan shitësit në gjuhën e tij",
        "I shkruan pronarit në WhatsApp kur shitësi përgjigjet",
      ],
    },
    results: {
      title: "Nga njoftimet pasive te blerja aktive.",
      paragraphs: [
        "Ndryshimi u pa menjëherë. Qoftë me klientë, në makinë apo me dokumente, kontakti i parë ishte bërë tashmë. Car Bot u bë hapi i parë i blerjes së tij: ndjek më shumë mundësi pa kaluar më shumë orë në platforma.",
        "Më e rëndësishmja, nuk lufton më për vëmendjen e shitësit pasi të gjithë të tjerët kanë shkruar. Merr përgjigje të vërteta, kontakte shitësish dhe biseda që mund t'i marrë në dorë ndërsa ende kanë rëndësi. Dhe u afrohet me më shumë siguri shitësve privatë në Gjermani dhe Austri.",
      ],
    },
    quote:
      "Mendoja se njoftimet nga platforma mjaftonin. Pasi humba ato dy makina, kuptova se të jesh i informuar nuk është njësoj si të jesh i pari. Nuk më duhet një njoftim tjetër që më thotë se ka një makinë të mirë. Më duhet dikush që t'i shkruajë shitësit menjëherë. Pikërisht kjo ndryshoi me Car Bot.",
    takeaway:
      "Ofertat më të mira për makina nuk presin të mbarojë dita juaj e punës. As blerja juaj nuk duhet të presë.",
  },
};
