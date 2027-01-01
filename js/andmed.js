/* Tööde andmed, koostatud failist v3/js/andmed.js (koduleht/ehita.mjs). Ära muuda siin. */
window.WORKS = [
 {
  "img": "tikirent",
  "pl": [
   [
    "Probleem",
    "What I saw"
   ],
   [
    "Lahendus",
    "What I changed"
   ]
  ],
  "kirj": "Alexela, Tikirendi ja Kabi haagiserendi rakenduste UX/UI-disain. Ühine disainisüsteem kolmele brändile ja kasutajateekondade uuendus.",
  "title": "Alexela, Tikirent, Kabi",
  "bg": "#D9DBDE",
  "fg": "#121212",
  "esil": 1,
  "tags": [
   "Mobiilirakenduse UX/UI-disain ja disainisüsteem",
   "UX/UI, design system, mobile app"
  ],
  "meta": [
   "Haagiserendi rakendused pikaajalistele klientidele Tikirent Sweden AB, Kabi ja Alexela",
   "Tikirent Sweden AB, Kabi, Alexela - long-term clients"
  ],
  "role": [
   "UX/UI-disain, kasutajateekondade analüüs, disainisüsteem ning rakenduspoodide ja sotsiaalmeedia visuaalid",
   "UX/UI designer: UX analysis, flows, design system, store and social media visuals"
  ],
  "facts": [
   [
    [
     "Turud",
     "Markets"
    ],
    [
     "Tikirent Rootsis, Kabi Lätis ja Alexela Eestis",
     "Tikirent in Sweden, Kabi in Latvia, Alexela in Estonia"
    ]
   ],
   [
    [
     "Maht",
     "Scope"
    ],
    [
     "9 kasutajavoogu ja 44 komponentidel põhinevat ekraanivaadet",
     "9 flows, 44 screens, all built from components"
    ]
   ],
   [
    [
     "Disainisüsteem",
     "Design system"
    ],
    [
     "43 komponenti ja kolm brändi, brändi saab vahetada muutujarežiimi abil",
     "One system, three brands (white-label): 43 components, one variable mode switches the brand"
    ]
   ]
  ],
  "text": [
   "Uuendasin Alexela, Tikirendi ja Kabi haagiserendi rakenduste kasutajateekondi ja kujundust. Kolme brändi jaoks lõin ühise disainisüsteemi.",
   "A smart trailer rental app for three long-term clients. I designed the first version about four years ago. Now I went through the old flow screen by screen and redesigned it from that analysis: one design system that carries three brands."
  ],
  "story": [
   {
    "h": [
     "Varasem lahendus",
     "Before"
    ],
    "p": [
     [
      "Kasutaja leiab kaardilt rendipunkti, broneerib haagise ja avab selle luku telefoniga. Pärast kasutamist tagastab ta haagise samasse rendipunkti. Rakendus on kasutusel kolme brändi nime all.",
      "A person finds a post on the map, reserves a trailer, opens the lock with their phone and brings the trailer back to the same post. The same app runs under three names, each with its own colours and logo."
     ],
     [
      "Tikirendi Rootsi versiooni loomisel lähtusime Eesti rakenduse kasutajate tagasisidest ja Bestnet Groupi visuaalsest identiteedist.",
      "For the Swedish Tikirent version we collected feedback from users of the app running in Estonia and based the design on Bestnet Group's visual identity. These are the screens from that time."
     ]
    ],
    "imgs": [
     [
      "tikirent-vana",
      0,
      [
       "Tikirendi ja Alexela rakenduste varasem kujundus",
       "Tikirent and Alexela, the first design"
      ]
     ]
    ]
   },
   {
    "h": [
     "Analüüs ja muudatused",
     "What the analysis showed"
    ],
    "p": [
     "Analüüsisin üheksat kasutajavoogu: millist infot kasutaja igal sammul vajab, mida temalt küsitakse ja kuidas lahendatakse tõrkeid.",
     "I walked through nine flows and noted for each screen what the person knows at that moment, what they are asked for and what happens when something goes wrong. The changes came from that."
    ],
    "pairs": 1
   },
   {
    "h": [
     "Uus kujundus",
     "The new design"
    ],
    "p": [
     "Uus kujundus on kasutusel. Allpool on näited Tikirendi Rootsi versioonist.",
     "The same steps in the new design, which is now in use. The examples are from the Swedish Tikirent version."
    ],
    "imgs": [
     [
      "tikirent-3",
      0,
      [
       "Kaart ja hinnad on nähtavad enne konto loomist",
       "Getting started: the old app asked for a phone number first, now the map and prices are open right away"
      ]
     ],
     [
      "tikirent-4",
      0,
      [
       "Luku avamise eelkontroll ja tõrke põhjust selgitav veateade",
       "Opening the lock: a yes-no question and a generic error before, a pre-check and an error with its reason now"
      ]
     ],
     [
      "tikirent-5",
      0,
      [
       "Haagise seisukorra fotod ja rendi kviitung",
       "Ending the rental: photos and a receipt instead of the question \"Is the trailer clean?\""
      ]
     ],
     [
      "tikirent-6",
      1,
      [
       "Maksetõrke põhjus, arve üksikasjad ja soovitus edasiseks tegevuseks",
       "Failed payment: the bank's reason, the invoice lines and one next step"
      ]
     ]
    ]
   },
   {
    "h": [
     "Ühine disainisüsteem kolmele brändile",
     "One system, three brands"
    ],
    "p": [
     [
      "Disainisüsteem koosneb kolmest tasandist: baasväärtused, brändi kujundusvalikud ja komponentide kasutatavad väärtused. Iga brändi jaoks on eraldi muutujarežiim.",
      "Instead of three separate designs there is now one design system. Values flow through three layers: raw colours, a brand layer and the semantic tokens that components use. The brand layer has a mode for each client."
     ],
     [
      "Koos brändiga muutuvad värvid ja elementide nurgaraadiused. Ühiseid komponente uuendades saab sama muudatuse rakendada kõigis kolmes rakenduses.",
      "The brand layer also holds shape. Corner radii are variables, so the button and the product stage change shape with the brand. A new screen or a fix is made once and reaches all three apps."
     ]
    ],
    "imgs": [
     [
      "tikirent-7",
      0,
      [
       "Samad ekraanivaated Alexela, Kabi ja Tikirendi kujunduses",
       "The same two screens in three brands: Alexela, Kabi and Tikirent"
      ]
     ],
     [
      "tikirent-8",
      0,
      [
       "Alexela ja Kabi brändimuutujad Figmas",
       "Brand layer tokens in Figma, showing the Alexela and Kabi columns"
      ]
     ]
    ]
   },
   {
    "h": [
     "Rakenduspoed ja sotsiaalmeedia",
     "Stores and social media"
    ],
    "p": [
     "Kasutasin samu komponente App Store’i ja Google Play tutvustuspiltide ning sotsiaalmeediapostituste kujundamisel.",
     "From the same components I also made the App Store and Google Play images and the social media posts."
    ],
    "imgs": [
     [
      "tikirent-9",
      0,
      [
       "Alexela ja Kabi sotsiaalmeediapostitused",
       "Social media posts, Alexela and Kabi"
      ]
     ],
     [
      "tikirent-10",
      0,
      [
       "Alexela tutvustuspildid App Store’is",
       "App Store images, Alexela"
      ]
     ],
     [
      "tikirent-11",
      0,
      [
       "Kabi tutvustuspildid App Store’is",
       "App Store images, Kabi"
      ]
     ]
    ]
   }
  ],
  "pairs": [
   {
    "f": [
     "Telefoninumbrit küsiti enne haagiste ja hindade näitamist.",
     "The app asked for a phone number first, before the person had seen a single trailer or price."
    ],
    "d": [
     "Kaart ja hinnad on nähtavad ka kontota. Telefoninumbrit ja maksekaardi andmeid küsitakse alles broneerimisel.",
     "The map and prices are open without an account. The number and payment card are asked for only after \"Reserve\"."
    ]
   },
   {
    "f": [
     "Rakendus lubas muuta tagastuskohta, kuigi haagis tuleb tagastada samasse rendipunkti.",
     "The price table and buttons offered a change of return location, although the trailer always goes back to the same post."
    ],
    "d": [
     "Eemaldasin tagastuskoha valiku. Koondasin hinnainfo ühele kaardile ning lisasin rendi ajaks kogunenud tasu ja järgmise renditunni algusaja.",
     "The return location choice is gone. The price card shows three numbers side by side, and during the rental the running cost and when the next hour starts."
    ]
   },
   {
    "f": [
     "Luku avamise ebaõnnestumisel kuvas rakendus üldise veateate.",
     "When the lock did not open, the screen only said it had failed and offered support."
    ],
    "d": [
     "Enne avamist kontrollitakse Bluetoothi olekut, kaugust rendipostist ja ühendust lukuga. Veateade selgitab tõrke põhjust ning edasist tegevust.",
     "Before opening, the screen checks three things: Bluetooth, distance from the post and the connection to the lock. On an error it shows which one fails and what to do."
    ]
   },
   {
    "f": [
     "Haagise tagastamist ja puhtust kinnitas ainult kasutaja vastus.",
     "At the end the app asked whether the trailer was docked and whether it was clean. The answer was the person's word."
    ],
    "d": [
     "Haagise kinnitumist kontrollib lukuandur. Kasutaja lisab neli fotot haagise seisukorra kohta. Rendi lõpus kuvatakse kviitung ja saab anda tagasisidet.",
     "Docking is confirmed by the lock sensor. Instead of the cleanliness question the person takes four photos that show the trailer came back clean and undamaged. A receipt and one-tap feedback close the flow."
    ]
   },
   {
    "f": [
     "Luku tüübi pidi kasutaja juhendis ise valima.",
     "In the lock guide the person had to choose whether the post had the old or the new lock."
    ],
    "d": [
     "Kuvatakse automaatselt konkreetsele lukule vastav juhend.",
     "The guide opens on its own for the lock on that post."
    ]
   },
   {
    "f": [
     "Maksetõrke teade ei selgitanud põhjust ega järgmist sammu.",
     "The failed payment message was generic and offered two equal buttons."
    ],
    "d": [
     "Teade näitab panga edastatud põhjust ja soovitab järgmist tegevust. Alternatiivina saab valida Apple Pay, Google Pay või teise maksekaardi.",
     "The screen states the bank's reason and offers one action, with Apple Pay, Google Pay or another card as a fallback."
    ]
   }
  ]
 },
 {
  "img": "kaksteist",
  "pl": [
   [
    "Kliendi soov",
    "What I saw"
   ],
   [
    "Muudatus",
    "What I changed"
   ]
  ],
  "kirj": "Stuudio Kaksteist bränding, logo, brändiraamat ja Figma disainisüsteem. Sisearhitektuuristuudio veebilehe disain ja arendus.",
  "title": "Stuudio Kaksteist",
  "bg": "#EDEDED",
  "fg": "#121212",
  "esil": 1,
  "tags": [
   "Bränding, disainisüsteem ja veebidisain",
   "Brand, design system, website"
  ],
  "meta": [
   "Sisearhitektuuristuudio bränding ja veebileht, 2026",
   "Interior architecture studio, 2026"
  ],
  "role": [
   "Brändikontseptsioon, logo, brändiraamat, disainisüsteem ning veebilehe disain ja arendus",
   "Designer: brand and logo, brand book, design system, website design and build"
  ],
  "facts": [
   [
    [
     "Disainisüsteem",
     "Design system"
    ],
    [
     "355 muutujat kolmel tasandil, 20 komponenti ja 10 tekstistiili",
     "355 variables in three tiers, 20 components, 10 text styles"
    ]
   ],
   [
    [
     "Projekti seis",
     "Status"
    ],
    [
     "Veebileht on platvormil Voog ja avaldatakse pärast projektifotode lisamist",
     "The site is built on Voog and goes public once the projects are photographed"
    ]
   ]
  ],
  "link": [
   "https://claude.ai/artifact/GkCsXGFpLMPuJB8H6LGDT6",
   [
    "Vaata prototüüpi",
    "Open the clickable prototype"
   ]
  ],
  "text": [
   "Lõin Stuudio Kaksteist brändikontseptsiooni, logo ja brändiraamatu. Nende põhjal koostasin Figmas disainisüsteemi ning kujundasin ja arendasin veebilehe, mille sisu saab klient ise hallata.",
   "A brand from scratch for an interior architecture studio: the core idea, logo and brand book, then a design system in Figma and a working website the client runs on their own."
  ],
  "story": [
   {
    "h": [
     "Brändi idee",
     "Brand"
    ],
    "p": [
     [
      "Brändi keskne idee on „Kaksteist tundi valgust“: kargest hommikuvalgusest sooja õhtuvalguseni. See seob stuudio nime valguse rolliga sisearhitektuuris.",
      "The core idea is “Twelve hours of light”: from a crisp morning to a warm evening. Light is the first material of a room, and the same idea explains the studio’s name."
     ],
     [
      "Visuaalses identiteedis on viis värvi ja kolm kirjatüüpi. Värvide kasutus on määratud proportsioonidega: lumivalge osakaal on 60% ja koidusinise oma 3%. Fotodel on esikohal valgus ja selle mõju materjalidele.",
      "The wordmark has three parts: a vertical word, a dot and the name. There are five colours, each with its own job and share, from the snow white base surface (60 %) to dawn blue, which takes only 3 %. There are three typefaces. The rule for imagery is that a photo shows the light on an object, not the object."
     ]
    ],
    "img": [
     "kaksteist-2",
     0
    ],
    "cap": [
     "Stuudio Kaksteist sõnamärk",
     "The wordmark, from the brand book"
    ]
   },
   {
    "h": [
     "Brändist disainisüsteemini",
     "From brand to design system"
    ],
    "p": [
     [
      "Viisin brändiraamatu kujundusreeglid Figma muutujatesse kolmel tasandil: baasväärtused, nende rollid ja kasutuskoht. Arvuti-, tahvli- ja mobiilivaate režiimid määravad veergude arvu, veerised ning pealkirjade suurused.",
      "The values of the brand book went into Figma variables in three tiers. The first holds raw values, the second roles and the third usage: surface, text, border, icon. The third tier has desktop, tablet and phone modes, so the same view switches its columns, margins and heading sizes by itself."
     ],
     [
      "Koidusinist kasutasin piltide laadimisvaates, vormi kinnitusteates ning tumedal taustal elemendile osutamisel. Heledal taustal see tekstivärviks ei sobi, sest kontrastsussuhe on ligikaudu 1,2 : 1. Kontrollisin 31 värvipaari. Teksti ja tausta paarid vastavad AA-taseme kontrastinõuetele. Vormide jaoks lisasin brändivärvidele veavärvi.",
      "Dawn blue got a precise job on the web. It is the colour of a moment: the place of an image before the photo loads, hover on a dark surface and the form confirmation. On a light surface it is never text, because the contrast is about 1.2:1. The contrast table holds 31 colour pairs and every text pair passes AA. The brand had no error colour, so I added one for the form."
     ]
    ],
    "img": [
     "kaksteist-6",
     0
    ],
    "cap": [
     "Figma muutujad kasutuskoha järgi",
     "The third tier: variables by usage"
    ]
   },
   {
    "h": [
     "Veebileht",
     "Website"
    ],
    "p": [
     [
      "Kujundasin seitse lehte arvuti- ja mobiilivaates, kasutades ühiseid komponente. Avalehel muutub köögi joonis fotoks, näidates teekonda kavandist valmis ruumini.",
      "Seven pages are designed for desktop and phone from the same components. On the homepage a drawing of a kitchen turns into a photo, because the studio’s work is the way from a drawing to a finished room."
     ],
     [
      "Arendasin veebilehe platvormil Voog, kasutades HTML-i, CSS-i ja JavaScripti. Värvide, kirjatüüpide ja vahede nimetused on koodis ning Figmas samad, et kujundust oleks lihtsam ühtsena hoida.",
      "I built the site on Voog myself: templates, HTML, CSS and JavaScript. Colours, type and spacing carry the same names in code as in Figma, so the design and the live site do not drift apart over time."
     ]
    ],
    "vid": [
     "kaksteist",
     "kaksteist-video",
     [
      "Avalehe ja projektilehtede prototüübi tutvustus",
      "The prototype in motion: homepage and projects"
     ]
    ],
    "img": [
     "kaksteist-8",
     0
    ],
    "cap": [
     "Stuudio Kaksteist avaleht",
     "Homepage"
    ]
   },
   {
    "h": [
     "Kliendi tagasiside ja muudatused",
     "What client feedback changed"
    ],
    "pairs": 1,
    "p": [
     [
      "Klient tutvus interaktiivse prototüübiga ja andis tagasisidet kahes voorus.",
      "The client saw the design as a clickable prototype and gave feedback in two rounds."
     ]
    ]
   },
   {
    "h": [
     "Üleandmine",
     "Handover"
    ],
    "p": [
     [
      "Koostasin kliendile kolm juhendit: sisu haldamiseks, avalehe pildi vahetamiseks ja Figma failist koopia tegemiseks.",
      "The client adds content on their own. For that they got three guides: managing site content, changing the homepage image and making a copy of the Figma file."
     ],
     [
      "Andsin üle ka disainisüsteemi, mida saab kasutada postituste, esitluste ja pakkumiste kujundamisel. Kõigi seitsme lehe ligipääsetavust kontrollisin WCAG 2.1 AA-taseme nõuete järgi.",
      "The design system stays with the client. The same colours, type and components work for posts, presentations and offers, and the next designer or developer finds the rules in one place. I checked accessibility against WCAG 2.1 AA on all seven pages."
     ]
    ],
    "img": [
     "kaksteist-9",
     0
    ],
    "cap": [
     "Vormivälja eri olekud",
     "The form field in every state"
    ]
   }
  ],
  "pairs": [
   {
    "f": [
     "Iga projekt peaks olema eristatav ning sisaldama nime ja lühikest tutvustust.",
     "The client wanted a gallery where every project stands apart, with a name and a little information."
    ],
    "d": [
     "Koondasin tööd projektide lehele. Igal projektikaardil on nimi, asukoht ja aasta. Eraldi galeriileht oleks sama sisu korranud.",
     "There is no separate gallery page, because two galleries side by side would confuse a visitor. Every project is a card on the projects page, with its name, place and year."
    ]
   },
   {
    "f": [
     "Projektilehe keskosas võiks olla vähem teksti ja eri suurusega fotosid.",
     "On the project page the client liked the opening, but wanted less text and photos of different sizes in the middle."
    ],
    "d": [
     "Eemaldasin tekstiploki ja pildiallkirjad. Fotod avanevad suurelt ning nende vahel saab liikuda klõpsu, nooleklahvide või libistamisega.",
     "The text block and captions were removed. Photos come in different sizes and open large, with a counter, and you move by click, arrow keys or swipe."
    ]
   },
   {
    "f": [
     "Nihutatud paigutus mõjus arvutivaates korrapäratult.",
     "The staggered layout of the project overview felt untidy to the client on desktop."
    ],
    "d": [
     "Paigutasin projektikaardid kolme võrdsesse veergu.",
     "The overview is back in three equal columns."
    ]
   },
   {
    "f": [
     "Projektid on hinnavahemike esitamiseks liiga erinevad.",
     "The client said projects differ too much to show prices."
    ],
    "d": [
     "Teenuste lehel tutvustatakse nelja teenust ilma hindade ja hinnavahemiketa.",
     "The services page lists four services with no prices or price ranges."
    ]
   }
  ],
  "more": [
   [
    "kaksteist-3",
    0
   ],
   [
    "kaksteist-4",
    0
   ],
   [
    "kaksteist-5",
    0
   ],
   [
    "kaksteist-7",
    0
   ],
   [
    "kaksteist-11",
    0
   ],
   [
    "kaksteist-12",
    0
   ],
   [
    "kaksteist-10",
    1
   ]
  ]
 },
 {
  "img": "eis",
  "pl": [
   [
    "Tähelepanek",
    "What I saw"
   ],
   [
    "Kasutajateekond",
    "What I changed"
   ]
  ],
  "kirj": "EIS-i riigihanke proovitöö: kasutajateekond, UX-analüüs, veebitekstid ja DDS 2.0-l põhinev prototüüp koostöös Devellyga.",
  "title": "EIS",
  "bg": "#E4EAF6",
  "fg": "#121212",
  "esil": 1,
  "link": [
   "https://claude.ai/artifact/CuevuauSshAmDNYLNd2NKF",
   [
    "Vaata prototüüpi",
    "Open the clickable prototype"
   ]
  ],
  "tags": [
   "UX/UI-disain, UX-tekstid ja kasutajateekond",
   "UX/UI, UX writing, service journey, public sector"
  ],
  "meta": [
   "Ettevõtluse ja Innovatsiooni Sihtasutuse riigihanke proovitöö, 2026",
   "Enterprise Estonia (EIS), public tender trial assignment, 2026"
  ],
  "role": [
   "UX/UI-disain, analüüs, kasutajapersoonad ja -teekond, veebitekstid ning DDS 2.0-l põhinev prototüüp",
   "UX/UI designer: analysis, personas, journey, page copy, prototype on the state design system"
  ],
  "facts": [
   [
    [
     "Töö ulatus",
     "Research"
    ],
    [
     "13 peamist kitsaskohta, kolm kasutajapersoonat, üks kasutajatest ja neli disainiversiooni",
     "Block-by-block analysis of the current site, 13 pain points, three personas, a user test with an entrepreneur, four iterations"
    ]
   ],
   [
    [
     "Meeskond",
     "Team"
    ],
    [
     "Develly OÜ pakkumuse meeskond",
     "The Develly OÜ bid team"
    ]
   ]
  ],
  "text": [
   "Kujundasin riigihanke proovitööna teekonna, mis aitab ettevõtjal leida sobiva toetuse, laenu või nõustamisteenuse. Teekond viib EIS-i avalehelt kategoorialehe „Kasva ettevõttena“ kaudu kolme teenuseni.",
   "A journey on eis.ee from the homepage through a category page to three services, so that an entrepreneur understands what is on offer and whether their company qualifies."
  ],
  "story": [
   {
    "h": [
     "Ülesanne",
     "Starting point"
    ],
    "p": [
     [
      "EIS-i veebide ühisele platvormile ja riigi disainisüsteemile DDS 2.0 viimise raames tuli kujundada teekond avalehelt teenuselehtedeni.",
      "Enterprise Estonia is moving its websites onto one platform and onto DDS 2.0, the state design system. The trial assignment was to design the journey from the homepage through the category page “Grow as a company” to three service pages."
     ],
     [
      "Arvestasin kahe kasutajarühmaga: ettevõtja peab leidma sobiva teenuse, sisutoimetaja aga saama infot igapäevaselt hallata.",
      "There are users on two sides. The entrepreneur is looking for a grant, a loan or advice. The content editor at EIS has to manage the same content every day."
     ]
    ],
    "img": [
     "eis-2",
     0
    ],
    "cap": [
     "Analüüsitud avalehe avaosa ilma tegevusnupu või sisestusväljata",
     "The current eis.ee homepage: a slogan and a photo, not a single button or field"
    ]
   },
   {
    "h": [
     "Analüüs",
     "Analysis"
    ],
    "p": [
     [
      "Analüüsisin olemasolevat avalehte, kategoorialehti ja sündmuste osa ning võrdlesin neid Innovasjon Norge veebiga. Tulemused dokumenteerisin Figmas kujunduse kõrval.",
      "Before drawing anything I read the current site block by block. Each analysis is its own page in Figma next to the design: the homepage hero, the rest of the homepage, the category page, events, a comparison with the Innovasjon Norge homepage and the use of AI in Estonia."
     ],
     [
      "Avalehe üheksast plokist kolm aitasid kasutajal edasi liikuda, kuus tutvustasid EIS-i. Kategoorialeht jagas 33 teenust kolme eri loogika alusel ja näitas korraga üheksat.",
      "The homepage is nine blocks, of which three move the user forward and six talk about EIS. The hero says who EIS is, not what the user can do here. The category page sorts the same 33 services by three different logics and shows nine at a time."
     ],
     [
      "Koondasin 13 peamist kitsaskohta tabelisse. Iga leiu sidusin kasutajapersoona, lahendusettepaneku, prototüübi vaate ja sisuhalduse muudatusega.",
      "I gathered the findings into a table: 13 pain points, each with its persona, the solution, where it sits in the prototype and what changes in the content system."
     ]
    ],
    "imgs": [
     [
      "eis-9",
      1,
      [
       "Avalehe avaosa ja päise analüüs",
       "Analysis of the homepage hero and top bar"
      ]
     ],
     [
      "eis-6",
      0,
      [
       "Kasutajapersoonad: väikeettevõtja Tiina, käendust vajav Kaarel ja sisutoimetaja Siret",
       "Three personas: Tiina the small business owner, Kaarel who needs a loan guarantee and Siret the content editor"
      ]
     ],
     [
      "eis-5",
      0,
      [
       "Kitsaskohad, lahendusettepanekud ja vajalikud muudatused sisuhalduses",
       "The pain point table: persona, pain point, solution, place in the prototype, change in the content system"
      ]
     ],
     [
      "eis-7",
      0,
      [
       "Kasutajateekond avalehelt sobiva teenuseni",
       "The journey from homepage to service, each step naming the pain points it solves"
      ]
     ]
    ]
   },
   {
    "h": [
     "Kasutajatest",
     "User test"
    ],
    "p": [
     [
      "Üks tegutsev ettevõtja proovis olemasolevat lehte ilma juhendamiseta. Ühe osaleja tagasiside põhjal ei saa teha üldistusi, kuid see tõi esile küsimused, millega kujunduses arvestasin.",
      "One active entrepreneur looked at the current site without guidance. One test is thin, and the work says so, but what they said changed the order of the journey."
     ],
     [
      "Ettevõtja soovib enne tingimustesse süvenemist teada, kas teenus talle sobib. PDF-ides esitatud tingimused vajavad automaatseks kontrolliks struktureeritud andmevälju. Teenuse tutvustus peab selgitama rahastuse liiki ja otsuseni jõudmise aega. Osa ettevõtjalt küsitud andmeid on äriregistris juba olemas.",
      "Four findings: eligibility comes before content, the conditions sit in PDFs as text where no machine can check them, the card states neither the type of money nor the length of the process, and the business register already knows much of what the entrepreneur is asked."
     ]
    ],
    "img": [
     "eis-8",
     1
    ],
    "cap": [
     "Kasutajatesti tähelepanekud ja järeldused Figmas",
     "The user test summary in Figma: what the entrepreneur said and what it means"
    ]
   },
   {
    "h": [
     "Analüüsist lahenduseni",
     "What research changed"
    ],
    "pairs": 1,
    "p": [
     "Töötasin läbi neli disainiversiooni. Muudatused lähtusid analüüsist ja kasutajatesti tähelepanekutest.",
     "The design went through four versions. Behind each change is a line from the analysis or a sentence from the tester."
    ]
   },
   {
    "h": [
     "Lahendus",
     "Solution"
    ],
    "p": [
     [
      "Ettevõtet saab otsida nime, registrikoodi või käibemaksukohustuslasena registreerimise numbri (KMKR-numbri) järgi. Teine võimalus on valida ettevõtte eesmärk ja vastata neljale küsimusele, üks korraga. Lõpus kuvatakse sobida võivad teenused koos põhjendusega.",
      "The homepage hero is a company search: the entrepreneur enters a name, registry code or VAT number. Below the search are the company goals. Picking a goal opens a chooser where they answer four questions, one at a time, and end with the services that fit and why. They do not need to know the difference between a grant and a guarantee."
     ],
     [
      "Ettevõtte valimisel kasutatakse e-äriregistri avaandmeid. Päises kuvatakse valitud ettevõte ning valikud „Muuda ettevõtet“ ja „Tühista valik“. Ettevõtte valimiseks ei ole vaja sisse logida.",
      "When the entrepreneur searches for their company, the page reads the open data of the business register and shows right away the services that could fit. It is not a login: the top bar shows the selected company’s name and registry code, with “Change company” and “Clear selection” next to it."
     ],
     [
      "Vastuse valimine muudab lehe aadressi, mistõttu saab iga sammu jagada ja kasutada brauseri tagasinuppu. Teekond töötab ka JavaScriptita. Teenuste soovitused põhinevad andmeväljadel ja reeglitel.",
      "Each answer is a plain link that adds a parameter to the address. The page works without scripts, every step can be shared and the back button works. The reasoning comes from the service’s eligibility fields by rules, not from a language model."
     ]
    ],
    "imgs": [
     [
      "eis-10",
      0,
      [
       "Teenusevaliku teine samm: selgelt sõnastatud vastusevariandid",
       "The second step of the chooser: answers are cards in the entrepreneur’s words"
      ]
     ],
     [
      "eis-13",
      0,
      [
       "Ettevõttevaade e-äriregistri andmetega",
       "The company view: name and business register data, the selected company in the top bar"
      ]
     ],
     [
      "eis-11",
      0,
      [
       "Kategoorialeht soovitatud teenustega",
       "The category page with the chooser result"
      ]
     ],
     [
      "eis-3",
      1,
      [
       "Teenuseleht: sobivus, toetuse suurus ja taotlemine",
       "The service page in the company view: whether the grant fits, its size and how to apply"
      ]
     ],
     [
      "eis-16",
      0,
      [
       "Taotlemise sammud",
       "Steps to the application"
      ]
     ],
     [
      "eis-14",
      0,
      [
       "Sündmused avalehel kuude kaupa",
       "Events on the homepage as a list by month, without a calendar"
      ]
     ],
     [
      "eis-15",
      0,
      [
       "Külgpaneeli abiline, disainisüsteemi täiendusettepanek",
       "The assistant in a side panel, a proposal to the design system"
      ]
     ]
    ]
   },
   {
    "h": [
     "Töötav prototüüp",
     "Working prototype"
    ],
    "p": [
     [
      "Develly arendusmeeskond ehitas prototüübi, kasutades Directust ja Next.js-i. Lahendus on mõeldud kümne EIS-i veebi ühisele sisuhaldusele: leheplokid ja kujunduspõhimõtted on ühised, sisu ning brändivärvid veebiti erinevad.",
      "The prototype is not a clickable Figma view but a working web platform that the Develly developers built with Directus and Next.js. One content system serves ten EIS websites, from eis.ee to Work in Estonia. Blocks and design are shared, content and brand colour belong to each site."
     ],
     [
      "Ettevõtte otsing kasutab iga päev uuenevaid e-äriregistri avaandmeid. Tehisaru pakub teenuste tingimuste põhjal andmeväljade väärtusi, mille sisutoimetaja kontrollib ja kinnitab. Enne kinnitamist kuvatakse hinnang „võib sobida“. Lehtede sisu on tehisarutööriistadele loetav ka Markdowni vormingus.",
      "The company search uses the open data of the e-Business Register, refreshed every day. Eligibility conditions are data fields of the service. An AI agent reads the text of the conditions and proposes values for the fields, an editor checks and confirms them. Until then the result is always “may fit”. Every page is also available as Markdown, so AI tools can read the content."
     ],
     [
      "Viimases etapis tegin prototüübi koodis 91 disainiparandust. Ühtlustasin värvid ja komponendid DDS-i järgi ning täiustasin ettevõttevaadet, toetuse kalkulaatorit ja teenuselehtede tekste.",
      "In the last round I made the design fixes directly in the prototype code, 91 changes in total: colours only from DDS tokens, the header search, chips, the numbers strip and the service cards following DDS components, the company view, a grant calculator and the service page copy following the wording of eis.ee."
     ]
    ]
   },
   {
    "h": [
     "Disainisüsteem",
     "Design system"
    ],
    "p": [
     [
      "Kasutasin DDS 2.0 komponente ja märkisin iga vaate juurde nende päritolu. Puuduvad osad kujundasin süsteemi muutujate põhjal ning tähistasin disainisüsteemi täiendusettepanekutena.",
      "The screens are built from DDS 2.0 components, not from detached copies. Next to each frame in Figma is a note saying which design system page every block comes from. Missing pieces I built from the system’s variables and marked as proposals to the design system."
     ],
     [
      "Figma plokkide nimetused vastavad sisuhalduse omadele. Figma pistikprogrammi abil asendasin 476 näidisteksti tegeliku sisuga.",
      "Blocks carry the same name in Figma as in the content system, so the editor recognises the parts of a page. I swapped sample text for real content with a small Figma plugin, 476 texts in total."
     ]
    ]
   }
  ],
  "pairs": [
   {
    "f": [
     "Avalehe avaosa tutvustas EIS-i, kuid ei pakkunud selget järgmist sammu. Otsing oli peidetud luubiikooni taha.",
     "The homepage hero says who EIS is and offers nothing to do. Search hides behind a magnifier icon."
    ],
    "d": [
     "Tõin ettevõtte otsingu avaossa. Selle alla lisasin ettevõtte eesmärgist lähtuva nelja küsimusega teenusevaliku.",
     "The hero is a company search on the first screen, with a chooser below it that starts from the company's goal and asks four questions."
    ]
   },
   {
    "f": [
     "Ettevõtja ei mõistnud, millised teenused tema ettevõttele sobivad.",
     "The tester said: “I don’t understand what they are offering me, or whether my company even qualifies.”"
    ],
    "d": [
     "Tõin esmase sobivuse kontrolli avalehele. Käibe ja töötajate arvu sisestamise asemel saab ettevõtja alustada registrikoodist.",
     "The eligibility check moved from the service page to the homepage. The entrepreneur enters a registry code, not turnover and headcount."
    ]
   },
   {
    "f": [
     "Ettevõtjale jäi ebaselgeks, kas raha tuleb tagasi maksta ja kui mahukas on taotlemine.",
     "The same tester asked whether the money has to be paid back and whether it is worth the effort."
    ],
    "d": [
     "Teenusekaardil on abi liik ja summa. Teenuselehel on taotlemise sammud ning aeg otsuseni.",
     "The service card states the type of aid and the amount, the service page the steps and the time to a decision."
    ]
   },
   {
    "f": [
     "Teenuse staatust näitav silt ja lehe tekst olid vastuolus.",
     "A grant page was labelled “Open” while its text said the intake had closed."
    ],
    "d": [
     "Kavandasin staatuse, tähtaja ja eelarve eraldi andmeväljadena. Sama infot ei korrata vabatekstis.",
     "Status, deadline and budget are data fields, not free text. The text does not repeat them."
    ]
   },
   {
    "f": [
     "Korraga näidati üheksat teenust 33-st ja staatuse järgi ei saanud filtreerida.",
     "The category page showed nine of 33 services, the rest sat on pages two to four. There was no filter by status."
    ],
    "d": [
     "Koondasin teenused ühte loendisse, mida saab filtreerida sihtrühma, teenuse tüübi ja staatuse järgi.",
     "One service register with filters for audience, type of service and status."
    ]
   },
   {
    "f": [
     "Kalendrivaates oli kolme sündmuse kõrval 27 tühja päeva.",
     "The events calendar had 27 empty days for three events."
    ],
    "d": [
     "Asendasin kalendri kuude kaupa rühmitatud sündmuste loendiga. Iga sündmuse juures on kuupäev ja nupp „Lisa kalendrisse“.",
     "The calendar became a list by month, with a large date and an add to calendar button."
    ]
   },
   {
    "f": [
     "Ekraanilugeja luges animeeritud loenduri arve kaks korda.",
     "The number counter read every figure to a screen reader twice."
    ],
    "d": [
     "Jätsin animatsiooni ainult visuaalseks ning paigutasin arvandmete ploki sündmuste ja uudiste järele.",
     "The animation is visual only, and the numbers block moved below events and news."
    ]
   }
  ],
  "more": [
   [
    "eis-4",
    0
   ]
  ]
 },
 {
  "img": "saaristo",
  "kirj": "Saaristo.online’i UX/UI-disain, bränding ja logo. Sadamateenuste leidmine ja broneerimine veebis ning iOS-i ja Androidi rakendustes.",
  "title": "Saaristo.online",
  "bg": "#1E3350",
  "fg": "#FFFFFF",
  "esil": 1,
  "tags": [
   "Veebi- ja mobiilirakenduste UX/UI-disain ning bränding",
   "UX/UI, brand and logo, mobile app"
  ],
  "meta": [
   "Kilokode OY, Soome, alates 2025. aastast",
   "Kilokode OY, Finland, 2025 to present"
  ],
  "role": [
   "Disainijuhtimine, UX/UI-disain, bränding ja logo",
   "Design lead: UX/UI, brand and logo"
  ],
  "text": [
   "Saaristo.online aitab purjetajatel leida ja broneerida sadamateenuseid veebis ning iOS-i ja Androidi rakendustes. Juhin projekti disaini, lõin brändi ja logo ning teen koostööd välise arendusmeeskonnaga.",
   "A boating app for web, iOS and Android where sailors find and book harbour services. I also created the brand and the logo. I lead the design and work with an external development team."
  ],
  "more": [
   [
    "saaristo-2",
    0
   ]
  ]
 },
 {
  "img": "develly",
  "kirj": "Develly veebilehe kontseptsioon, disain ja arendus. Logost lähtuv visuaalne lahendus ning animatsiooniga avaosa.",
  "title": "Develly",
  "bg": "#FDECE8",
  "fg": "#121212",
  "tags": [
   "Veebidisain ja -arendus",
   "Web design, website"
  ],
  "meta": [
   "Tarkvaraettevõtte Develly OÜ veebileht, 2026",
   "Develly OÜ, software company, 2026"
  ],
  "role": [
   "Kontseptsioon, veebidisain ja arendus",
   "Designer: concept, design and build of the site"
  ],
  "facts": [
   [
    [
     "Projekti seis",
     "Status"
    ],
    [
     "Avalik aadressil develly.ee alates 9. novembrist 2026, eesti ja inglise keeles",
     "Live at develly.ee since 9 November 2026, in Estonian and English"
    ]
   ]
  ],
  "link": [
   "https://develly.ee/",
   [
    "Vaata veebilehte",
    "Open develly.ee"
   ]
  ],
  "text": [
   "Lõin Devellyle ühelehelise veebisaidi. Avaosas moodustub pikslitest logomärk, mis hajub ja asendub pealkirjaga. Seda ümbritsevad kujundusprogrammist tuttavad valikuraamid.",
   "A new one-page website for the software company Develly. The first screen is a design board: pixels build the logo mark, fall to dust and give way to a headline with selection boxes, as if the page were being worked on right now."
  ],
  "story": [
   {
    "h": [
     "Kujunduse lähteidee",
     "Idea"
    ],
    "p": [
     [
      "Develly meeskonda kuuluvad analüütik, arendajad, tehisaruekspert ja disainer. Veebilehe kujundus toob esile meeskonna eri oskused ja loova lähenemise.",
      "The Develly team has an analyst, developers, an AI expert and a designer. So the site had to look like an agency, not like a software house."
     ],
     [
      "Visuaalne lahendus lähtub logost: sama punane värv, viiest plokist koosnev menüü ja kerimisel nähtavale jääv logomärk. Tekstid pärinevad Devellylt, lehele lisandus tehisarulahenduste tutvustus.",
      "Everything comes from the logo. The red is the logo red, the menu is five blocks like the logo mark, and on scroll only the mark stays in the corner. The copy is Develly’s own, with a new section on AI solutions."
     ]
    ],
    "imgs": [
     [
      "develly-2",
      0,
      [
       "Avaanimatsioon: pikslitest moodustuv logomärk",
       "The start of the first screen: pixels build the logo mark"
      ]
     ],
     [
      "develly-3",
      0,
      [
       "Meeskonna tutvustus",
       "About us"
      ]
     ],
     [
      "develly-4",
      0,
      [
       "Teenuste tutvustus",
       "Services"
      ]
     ],
     [
      "develly-5",
      0,
      [
       "Tehisarulahendused",
       "AI solutions"
      ]
     ],
     [
      "develly-6",
      0,
      [
       "Kontaktiosa ja jalus",
       "Contact and footer"
      ]
     ],
     [
      "develly-7",
      0,
      [
       "Mobiilivaade",
       "On a phone"
      ]
     ]
    ]
   }
  ],
  "esil": 1
 },
 {
  "img": "wolt",
  "kirj": "Wolti veebilehe UX-uuring ja kujunduskontseptsioon. Kasutajatestide põhjal tehtud ettepanekud tellimisteekonna lihtsustamiseks.",
  "role": [
   "UX-uuring ja kasutajaliidese ümberkujundus",
   "UX/UI research and redesign"
  ],
  "title": "Wolt",
  "bg": "#DDF0F7",
  "fg": "#121212",
  "tags": [
   "UX-uuring ja kasutajaliidese ümberkujundus",
   "UX/UI research and redesign"
  ],
  "meta": [
   "Wolti veebilehe kujunduskontseptsioon, aprill 2023",
   "UX/UI concept, April 2023"
  ],
  "link": [
   "https://www.figma.com/proto/2Hsn8qHGraBLdk93UkMfQV/Portfoolio-tegemine?page-id=124%3A2&type=design&node-id=325-2217&scaling=min-zoom&starting-point-node-id=325%3A2217&mode=design",
   [
    "Vaata prototüüpi Figmas",
    "Open the prototype in Figma"
   ]
  ],
  "text": [
   "Uurisin wolt.com veebilehe tellimisteekonda arvutis ja lõin selle põhjal uue kujunduskontseptsiooni.",
   "Research and redesign of the wolt.com desktop site. I tested the ordering flow with several people and identified the places that needed a solution."
  ],
  "story": [
   {
    "h": [
     "Kasutajauuring ja lahendus",
     "Research"
    ],
    "p": [
     [
      "Testisin tellimisteekonda mitme kasutajaga ja tegin tähelepanekute põhjal ettepanekud tellimise lihtsustamiseks.",
      "The aim was to test the ordering flow of the wolt.com desktop site and then make the improvements that would make ordering more convenient and smooth."
     ],
     [
      "Kujundamisel arvestasin, et tellimine võib toimuda kiirel tööpäeval või teiste tegevuste kõrvalt.",
      "In solving each finding I kept in mind that the person ordering is mostly hungry, and there is often something around them that makes ordering harder: children, a busy day at work."
     ]
    ],
    "imgs": [
     [
      "wolt-2",
      1,
      [
       "Wolti avalehe kujunduskontseptsioon",
       "Homepage"
      ]
     ],
     [
      "wolt-3",
      1,
      [
       "Restoranide loend ja filtrid",
       "Restaurant list with filters"
      ]
     ],
     [
      "wolt-4",
      1,
      [
       "Restoranileht ja ostukorv",
       "Restaurant page and cart"
      ]
     ]
    ]
   }
  ],
  "esil": 1
 },
 {
  "img": "suvi",
  "kirj": "Su.Vi päikeseprillibrändi veebipoe kontseptsioon ja disain. Selgem ülesehitus ning brändi isikupära esile toov kujundus.",
  "role": [
   "Veebipoe kontseptsioon ja disain",
   "New concept and design for an online shop"
  ],
  "title": "Su.Vi",
  "bg": "#F0F4F3",
  "fg": "#121212",
  "tags": [
   "Veebipoe kontseptsioon ja disain",
   "New concept and design for an online shop"
  ],
  "meta": [
   "Veebipoe kontseptsioon Su.Vi päikeseprillibrändile",
   "Su.Vi sunglasses, concept"
  ],
  "link": [
   "https://www.figma.com/proto/2Hsn8qHGraBLdk93UkMfQV/Portfoolio-tegemine?page-id=0%3A1&type=design&node-id=15-70&scaling=scale-down&starting-point-node-id=15%3A70&show-proto-sidebar=1&mode=design",
   [
    "Vaata prototüüpi Figmas",
    "Open the prototype in Figma"
   ]
  ],
  "text": [
   "Lõin Su.Vi päikeseprillibrändile veebipoe kontseptsiooni, mis toob esile brändi isikupära. Korrastasin lehe ülesehitust ja info esitamist ning kujundasin ühtse visuaalse lahenduse.",
   "Su.Vi glasses are a cool brand, but their website did not show it. I created a completely new concept for the brand, with more personality and cohesiveness, one that does not look like a random online shop. The old site was also scattered and its information was not structured."
  ],
  "more": [
   [
    "suvi-5",
    0
   ],
   [
    "suvi-2",
    1
   ],
   [
    "suvi-3",
    1
   ],
   [
    "suvi-4",
    0
   ]
  ],
  "esil": 1
 },
 {
  "img": "viisplus",
  "kirj": "Viis+ Paigaldus veebilehe UX/UI-disain. Tallinnas tegutseva kleebiste paigaldaja veebilehe kujundus, aprill 2026.",
  "text": [
   "Kujundasin Tallinnas tegutseva kleebiste paigaldaja Viis+ Paigaldus veebilehe.",
   "I designed the website for Viis+ Paigaldus, a sticker installer based in Tallinn."
  ],
  "role": [
   "Veebilehe UX/UI-disain",
   "UX/UI, website"
  ],
  "title": "Viis+ Paigaldus",
  "bg": "#021513",
  "fg": "#FFFFFF",
  "tags": [
   "Veebilehe UX/UI-disain",
   "UX/UI, website"
  ],
  "meta": [
   "Tallinnas tegutseva kleebiste paigaldaja Viis+ Paigaldus veebileht, aprill 2026",
   "Sticker installation company, Tallinn, April 2026"
  ],
  "link": [
   "https://mariannliimal.github.io/viispluss/",
   [
    "Vaata veebilehte",
    "Open the site"
   ]
  ]
 },
 {
  "img": "taxy",
  "kirj": "Raamatupidamistarkvara Taxy UX/UI-disain: kaustade ülesehitus ja kasutajaliidese kujundus.",
  "text": [
   "Kujundasin raamatupidamistarkvara Taxy kaustade ülesehituse ja kasutajaliidese.",
   "I designed the folder structure and user interface for the accounting software Taxy."
  ],
  "role": [
   "SaaS-rakenduse UX/UI-disain",
   "UX/UI, SaaS"
  ],
  "title": "Taxy",
  "bg": "#FBE3EE",
  "fg": "#121212",
  "tags": [
   "SaaS-rakenduse UX/UI-disain",
   "UX/UI, SaaS"
  ],
  "meta": [
   "Raamatupidamistarkvara Taxy kaustade lahendus",
   "Accountant software, folder solution and design"
  ]
 },
 {
  "img": "flegado",
  "kirj": "Flegado õendusteenuste veebilehe kasutajakogemuse ja kasutajaliidese disain.",
  "text": [
   "Kujundasin Flegado õendusteenuste veebilehe.",
   "I designed the website for Flegado nursing services."
  ],
  "role": [
   "Veebilehe UX/UI-disain",
   "UX/UI, website"
  ],
  "title": "Flegado",
  "bg": "#F2F2F2",
  "fg": "#121212",
  "tags": [
   "Veebilehe UX/UI-disain",
   "UX/UI, website"
  ],
  "meta": [
   "Flegado õendusteenuste veebileht",
   "Nursing service website"
  ]
 },
 {
  "img": "eramaa",
  "kirj": "Eramaa Äripargi veebilehe UX/UI-disain ja arendus, 2026.",
  "role": [
   "Veebilehe UX/UI-disain",
   "UX/UI, website"
  ],
  "title": "Eramaa Äripark",
  "bg": "#0C1E1E",
  "fg": "#F7BFB4",
  "tags": [
   "Veebilehe UX/UI-disain",
   "UX/UI, website"
  ],
  "meta": [
   "Eramaa Äripargi veebileht, 2026",
   "Website, 2026"
  ],
  "text": [
   "Eramaa Äripargi veebilehe UX/UI-disain ja arendus.",
   "UX and UI design and development of the Eramaa Äripark website."
  ],
  "more": [
   [
    "eramaa-2",
    0
   ],
   [
    "eramaa-3",
    1
   ],
   [
    "eramaa-4",
    1
   ]
  ],
  "esil": 1
 },
 {
  "img": "little-family-hub",
  "kirj": "Little Family Hubi veebilehe UX/UI-disain ja prototüüp. Selgem ülesehitus, otsing ja tehisaruabiline.",
  "role": [
   "Veebilehe UX/UI-disain ja interaktiivne prototüüp",
   "UX/UI, web and mobile"
  ],
  "title": "Little Family Hub",
  "bg": "#F1E6D6",
  "fg": "#121212",
  "tags": [
   "Veebilehe UX/UI-disain",
   "UX/UI, web and mobile"
  ],
  "meta": [
   "Little Family Hubi kohanduv veebileht, Hispaania",
   "Web and mobile, Spain"
  ],
  "text": [
   "Kujundasin Little Family Hubi veebilehe arvuti- ja mobiilivaate.",
   "UX/UI design for a responsive website."
  ],
  "link": [
   "https://claude.ai/artifact/7p6Dj1hd4F99BMSFteGDjh",
   [
    "Vaata prototüüpi",
    "Open the clickable prototype"
   ]
  ],
  "story": [
   {
    "h": [
     "Prototüüp",
     "Prototype"
    ],
    "p": [
     "Lõin olemasolevast brändist lähtuva interaktiivse prototüübi. Korrastasin lehe ülesehitust ja otsingut ning lisasin võimaluse küsida abi tehisaruabiliselt.",
     "A clickable prototype for the client: the same brand, a clearer structure and a search where you can also ask an AI assistant."
    ],
    "vid": [
     "little-family-hub",
     "little-family-hub-video",
     [
      "Avalehe, otsingu ja tegevuse detailvaate prototüübi tutvustus",
      "The prototype in motion: homepage, search and an activity page"
     ]
    ]
   }
  ],
  "more": [
   [
    "little-family-hub-2",
    0
   ],
   [
    "little-family-hub-3",
    0
   ],
   [
    "little-family-hub-4",
    1
   ],
   [
    "little-family-hub-5",
    1
   ]
  ]
 },
 {
  "img": "bolt",
  "kirj": "Bolti tööandja brändi kampaania loovkontseptsioon ja tekstid.",
  "text": [
   "Lõin Bolti tööandja brändi kampaania kontseptsiooni ja tekstid.",
   "I created the concept and copy for Bolt’s employer brand campaign."
  ],
  "role": [
   "Loovkontseptsioon ja tekstid",
   "Idea and copy, employer brand"
  ],
  "title": "Bolt",
  "bg": "#249E65",
  "fg": "#FFFFFF",
  "tags": [
   "Tööandja brändi kontseptsioon ja tekstid",
   "Idea and copy, employer brand"
  ],
  "meta": [
   "Bolti tööandja brändi kampaania",
   "Employer brand campaign"
  ]
 },
 {
  "img": "tele2",
  "kirj": "Tele2 2024. aasta kampaania „Talverevolutsioon“ kontseptsioon ja tekstid.",
  "text": [
   "Lõin Tele2 kampaania „Talverevolutsioon“ kontseptsiooni ja tekstid.",
   "I created the concept and copy for the Tele2 campaign “Talverevolutsioon”."
  ],
  "role": [
   "Kampaania kontseptsioon ja tekstid",
   "Idea and copy, campaign"
  ],
  "title": "Tele2",
  "bg": "#1A1A1A",
  "fg": "#F7BFB4",
  "tags": [
   "Kampaania kontseptsioon ja tekstid",
   "Idea and copy, campaign"
  ],
  "meta": [
   "Tele2 „Talverevolutsioon“, 2024",
   "Talverevolutsioon 2024"
  ],
  "more": [
   [
    "tele2-2",
    0
   ],
   [
    "tele2-3",
    0
   ]
  ]
 },
 {
  "img": "finest",
  "kirj": "Finest Media 2024. aasta talvepäevade „Tour de Finest“ kontseptsioon ja tekstid.",
  "text": [
   "Lõin Finest Media talvepäevade „Tour de Finest“ kontseptsiooni ja tekstid.",
   "I created the concept and copy for “Tour de Finest”, the Finest Media winter days."
  ],
  "role": [
   "Sündmuse kontseptsioon ja tekstid",
   "Idea and copy, event"
  ],
  "title": "Finest Media",
  "bg": "#000056",
  "fg": "#FFFFFF",
  "tags": [
   "Sündmuse kontseptsioon ja tekstid",
   "Idea and copy, event"
  ],
  "meta": [
   "Finest Media talvepäevad „Tour de Finest“, 2024",
   "Tour de Finest, winter days 2024"
  ],
  "more": [
   [
    "finest-2",
    0
   ],
   [
    "finest-3",
    0
   ]
  ]
 },
 {
  "img": "pro-space",
  "kirj": "Pro Space’i bränding ja visuaalse identiteedi loomine.",
  "text": [
   "Lõin Pro Space’i brändi visuaalse identiteedi.",
   "I created the visual identity for the Pro Space brand."
  ],
  "role": [
   "Bränding ja visuaalse identiteedi loomine",
   "Branding, visual identity"
  ],
  "title": "Pro Space",
  "bg": "#B8967F",
  "fg": "#121212",
  "tags": [
   "Bränding ja visuaalne identiteet",
   "Branding, visual identity"
  ],
  "meta": [
   "Pro Space’i visuaalne identiteet",
   "Visual identity"
  ],
  "more": [
   [
    "pro-space-4",
    0
   ],
   [
    "pro-space-2",
    1
   ],
   [
    "pro-space-3",
    1
   ]
  ]
 },
 {
  "img": "lelee",
  "kirj": "Lelee bränding ja logo kujundus. Mariann Liimali portfoolio.",
  "text": [
   "Lelee bränding ja logo kujundus.",
   "Branding and logo design for Lelee."
  ],
  "role": [
   "Bränding ja logo kujundus",
   "Branding, logo"
  ],
  "title": "Lelee",
  "bg": "#F3E077",
  "fg": "#121212",
  "tags": [
   "Bränding ja logo",
   "Branding, logo"
  ],
  "meta": [
   "Lelee logo",
   "Logo"
  ],
  "more": [
   [
    "lelee-2",
    0
   ]
  ]
 },
 {
  "img": "gnir",
  "kirj": "GNIR-i bränding ja logo kujundus. Mariann Liimali portfoolio.",
  "text": [
   "GNIR-i bränding ja logo kujundus.",
   "Branding and logo design for GNIR."
  ],
  "role": [
   "Bränding ja logo kujundus",
   "Branding, logo"
  ],
  "title": "GNIR",
  "bg": "#F4E8EA",
  "fg": "#121212",
  "tags": [
   "Bränding ja logo",
   "Branding, logo"
  ],
  "meta": [
   "GNIR-i logo",
   "Logo"
  ],
  "more": [
   [
    "gnir-2",
    0
   ],
   [
    "gnir-4",
    0
   ],
   [
    "gnir-3",
    1
   ]
  ]
 },
 {
  "img": "laoabi",
  "kirj": "Laoabi bränding ja logo kujundus. Mariann Liimali portfoolio.",
  "text": [
   "Laoabi bränding ja logo kujundus.",
   "Branding and logo design for Laoabi."
  ],
  "role": [
   "Bränding ja logo kujundus",
   "Branding, logo"
  ],
  "title": "Laoabi",
  "bg": "#CBCBCB",
  "fg": "#121212",
  "tags": [
   "Bränding ja logo",
   "Branding, logo"
  ],
  "meta": [
   "Laoabi logo",
   "Logo"
  ],
  "more": [
   [
    "laoabi-2",
    1
   ],
   [
    "laoabi-3",
    1
   ]
  ]
 },
 {
  "img": "remko",
  "kirj": "Remko metalli- ja autotöökoja bränding ning logo kujundus.",
  "text": [
   "Remko metalli- ja autotöökoja bränding ning logo kujundus.",
   "Branding and logo design for Remko, a metal and car workshop."
  ],
  "role": [
   "Bränding ja logo kujundus",
   "Branding, logo"
  ],
  "title": "Remko",
  "bg": "#A2C1C4",
  "fg": "#121212",
  "tags": [
   "Bränding ja logo",
   "Branding, logo"
  ],
  "meta": [
   "Remko metalli- ja autotöökoja logo",
   "Logo, metal workshop and car workshop"
  ],
  "more": [
   [
    "remko-2",
    0
   ]
  ]
 },
 {
  "img": "maalid",
  "kirj": "Mariann Liimali looming: abstraktsed maastikumaalid, söe- ja pastelljoonistused ning seinakollaažid.",
  "text": [
   "Valik minu loomingust: abstraktsed maastikumaalid, söe- ja pastelljoonistused ning seinakollaažid.",
   "A selection of my own work: abstract landscape paintings, charcoal and pastel drawings, and wall collages."
  ],
  "role": [
   "Autor",
   "Side project, painting, drawing, wall art"
  ],
  "title": [
   "Maalid, joonistused ja seinakollaažid",
   "Paintings, drawings and wall collages"
  ],
  "bg": "#DBD5CB",
  "fg": "#121212",
  "tags": [
   "Loomingulised projektid",
   "Side project, painting, drawing, wall art"
  ],
  "meta": [
   "Maalid, joonistused ja seinakollaažid",
   "Abstract landscapes, charcoal and pastel, wall art"
  ],
  "more": [
   [
    "maalid-2",
    1
   ],
   [
    "maalid-3",
    1
   ],
   [
    "joonistused",
    1
   ],
   [
    "joonistused-2",
    1
   ],
   [
    "joonistused-4",
    1
   ],
   [
    "plakatid",
    1
   ],
   [
    "plakatid-3",
    1
   ],
   [
    "plakatid-4",
    1
   ],
   [
    "plakatid-2",
    0
   ],
   [
    "plakatid-5",
    0
   ],
   [
    "plakatid-6",
    0
   ],
   [
    "plakatid-8",
    0
   ],
   [
    "plakatid-7",
    1
   ]
  ]
 },
 {
  "img": "themo",
  "kirj": "Themo tootefotograafia ja DIN-termostaadi pakendi kujundus.",
  "role": [
   "Tootefotograafia ja pakendidisain",
   "Side project, product photo, packaging"
  ],
  "title": "Themo",
  "bg": "#121212",
  "fg": "#F7BFB4",
  "tags": [
   "Tootefotograafia ja pakendidisain",
   "Side project, product photo, packaging"
  ],
  "meta": [
   "Themo tootefotod ja DIN-termostaadi pakend",
   "Product photography and packaging"
  ],
  "text": [
   "Pildistasin Themo tooteid ja kujundasin DIN-termostaadi pakendi.",
   "With a background in photography I also help create product photos and a visual language. This project covers Themo product photos and the packaging design for the DIN thermostat."
  ],
  "more": [
   [
    "themo-4",
    0
   ],
   [
    "themo-2",
    1
   ],
   [
    "themo-3",
    1
   ],
   [
    "themo-5",
    1
   ]
  ]
 }
];
