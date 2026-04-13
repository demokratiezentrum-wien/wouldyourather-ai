/* ==========================================
   AI WOULD YOU RATHER — Game Engine
   ENACT.AI Educational Game
   Languages: EN, DE, HR, RO
   ========================================== */

// ── I18N ──────────────────────────────────
const LANGS = ['en', 'de', 'hr', 'ro'];
const LANG_LABELS = { en: 'English', de: 'Deutsch', hr: 'Hrvatski', ro: 'Română' };
let currentLang = 'en';

const i18n = {
  en: {
    heroTitle: 'Would You <em>Rather</em>?',
    heroSubtitle: 'Decide: In which situations can you responsibly use AI — and when is it better to think for yourself?',
    catEthics: 'Ethics',
    catSocial: 'Social Impact',
    catPolitical: 'Political',
    startBtn: 'Start the Game',
    useAI: 'Use AI',
    skipAI: 'Better without AI',
    discussLabel: 'Discuss in Class',
    nextBtn: 'Next Scenario',
    resultsLabel: 'scenarios assessed correctly',
    correctLabel: 'Correct',
    nuancedLabel: 'Nuanced',
    incorrectLabel: 'Incorrect',
    insightTitle: 'Key Takeaway',
    insightText: 'AI is a powerful tool, but responsible use means knowing when human judgment, empathy, creativity, and democratic participation cannot — and should not — be replaced. Always ask: Who benefits? Who is harmed? And whose voice is missing?',
    playAgain: 'Play Again',
    feedbackCorrect: '&#10004; Good Call!',
    feedbackIncorrect: '&#10008; Think Again',
    feedbackNuanced: '&#9672; It\'s Complicated',
    rankExpert: 'AI Ethics Expert',
    rankExpertDesc: 'You have an excellent sense of when AI is helpful and when human judgment matters more. Keep thinking critically!',
    rankAdvanced: 'Critical Thinker',
    rankAdvancedDesc: 'You have a solid understanding of AI\'s boundaries. There are some tricky cases where more reflection could help.',
    rankLearner: 'Curious Explorer',
    rankLearnerDesc: 'You\'re on the right track! Responsible AI use is complex — keep asking questions and challenging assumptions.',
  },
  de: {
    heroTitle: 'Was würdest du <em>eher</em> tun?',
    heroSubtitle: 'Entscheide: In welchen Situationen kann man KI verantwortungsvoll nutzen — und wann ist es besser, selbst zu denken?',
    catEthics: 'Ethik',
    catSocial: 'Soziale Auswirkungen',
    catPolitical: 'Politisch',
    startBtn: 'Spiel starten',
    useAI: 'KI nutzen',
    skipAI: 'Besser ohne KI',
    discussLabel: 'Diskutiert in der Klasse',
    nextBtn: 'Nächstes Szenario',
    resultsLabel: 'Szenarien korrekt eingeschätzt',
    correctLabel: 'Richtig',
    nuancedLabel: 'Differenziert',
    incorrectLabel: 'Falsch',
    insightTitle: 'Wichtigste Erkenntnis',
    insightText: 'KI ist ein mächtiges Werkzeug, aber verantwortungsvoller Einsatz bedeutet zu wissen, wann menschliches Urteilsvermögen, Empathie, Kreativität und demokratische Teilhabe nicht ersetzt werden können — und sollten. Frage dich immer: Wer profitiert? Wer wird benachteiligt? Und wessen Stimme fehlt?',
    playAgain: 'Nochmal spielen',
    feedbackCorrect: '&#10004; Gut entschieden!',
    feedbackIncorrect: '&#10008; Denk nochmal nach',
    feedbackNuanced: '&#9672; Es ist kompliziert',
    rankExpert: 'KI-Ethik-Expert*in',
    rankExpertDesc: 'Du hast ein ausgezeichnetes Gespür dafür, wann KI hilfreich ist und wann menschliches Urteil wichtiger ist. Bleib kritisch!',
    rankAdvanced: 'Kritische*r Denker*in',
    rankAdvancedDesc: 'Du hast ein gutes Verständnis der Grenzen von KI. Bei manchen kniffligen Fällen könnte mehr Reflexion helfen.',
    rankLearner: 'Neugierige*r Entdecker*in',
    rankLearnerDesc: 'Du bist auf dem richtigen Weg! Verantwortungsvoller KI-Einsatz ist komplex — stelle weiter Fragen und hinterfrage Annahmen.',
  },
  hr: {
    heroTitle: 'Što bi <em>radije</em>?',
    heroSubtitle: 'Odluči: U kojim situacijama možeš odgovorno koristiti AI — a kada je bolje razmišljati samostalno?',
    catEthics: 'Etika',
    catSocial: 'Društveni utjecaj',
    catPolitical: 'Politika',
    startBtn: 'Započni igru',
    useAI: 'Koristi AI',
    skipAI: 'Bolje bez AI-ja',
    discussLabel: 'Raspravite u razredu',
    nextBtn: 'Sljedeći scenarij',
    resultsLabel: 'scenarija ispravno procijenjeno',
    correctLabel: 'Točno',
    nuancedLabel: 'Složeno',
    incorrectLabel: 'Netočno',
    insightTitle: 'Ključna poruka',
    insightText: 'AI je moćan alat, ali odgovorna upotreba znači prepoznati kada ljudska prosudba, empatija, kreativnost i demokratsko sudjelovanje ne mogu — i ne bi trebali — biti zamijenjeni. Uvijek se pitaj: Tko ima koristi? Tko je oštećen? I čiji glas nedostaje?',
    playAgain: 'Igraj ponovo',
    feedbackCorrect: '&#10004; Dobar izbor!',
    feedbackIncorrect: '&#10008; Razmisli ponovo',
    feedbackNuanced: '&#9672; Nije tako jednostavno',
    rankExpert: 'AI etički stručnjak/stručnjakinja',
    rankExpertDesc: 'Imaš izvrstan osjećaj za to kada je AI koristan, a kada je ljudska prosudba važnija. Nastavi kritički razmišljati!',
    rankAdvanced: 'Kritički mislilac/misliteljica',
    rankAdvancedDesc: 'Dobro razumiješ granice AI-ja. Postoje neki škakljivi slučajevi gdje bi dodatno promišljanje moglo pomoći.',
    rankLearner: 'Znatiželjni istraživač/istraživačica',
    rankLearnerDesc: 'Na dobrom si putu! Odgovorna upotreba AI-ja je složena — nastavi postavljati pitanja i preispitivati pretpostavke.',
  },
  ro: {
    heroTitle: 'Ce ai <em>prefera</em>?',
    heroSubtitle: 'Decide: În ce situații poți folosi AI în mod responsabil — și când e mai bine să gândești singur/singură?',
    catEthics: 'Etică',
    catSocial: 'Impact social',
    catPolitical: 'Politic',
    startBtn: 'Începe jocul',
    useAI: 'Folosește AI',
    skipAI: 'Mai bine fără AI',
    discussLabel: 'Discutați în clasă',
    nextBtn: 'Următorul scenariu',
    resultsLabel: 'scenarii evaluate corect',
    correctLabel: 'Corect',
    nuancedLabel: 'Nuanțat',
    incorrectLabel: 'Incorect',
    insightTitle: 'Concluzia cheie',
    insightText: 'AI este un instrument puternic, dar utilizarea responsabilă înseamnă să știi când judecata umană, empatia, creativitatea și participarea democratică nu pot — și nu ar trebui — să fie înlocuite. Întreabă-te mereu: Cine beneficiază? Cine este afectat? Și a cui voce lipsește?',
    playAgain: 'Joacă din nou',
    feedbackCorrect: '&#10004; Alegere bună!',
    feedbackIncorrect: '&#10008; Gândește-te din nou',
    feedbackNuanced: '&#9672; E complicat',
    rankExpert: 'Expert/Expertă în etica AI',
    rankExpertDesc: 'Ai un simț excelent pentru momentele în care AI este util și când judecata umană contează mai mult. Continuă să gândești critic!',
    rankAdvanced: 'Gânditor/Gânditoare critic/ă',
    rankAdvancedDesc: 'Ai o înțelegere solidă a limitelor AI-ului. Sunt câteva cazuri dificile unde mai multă reflecție ar ajuta.',
    rankLearner: 'Explorator/Exploratoare curios/curioasă',
    rankLearnerDesc: 'Ești pe drumul cel bun! Utilizarea responsabilă a AI este complexă — continuă să pui întrebări și să contești presupunerile.',
  }
};

function t(key) {
  return (i18n[currentLang] && i18n[currentLang][key]) || i18n.en[key] || key;
}

function applyI18n() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (val) el.innerHTML = val;
  });
  document.documentElement.lang = currentLang;
  // Update the active language indicator
  document.querySelectorAll('.lang-option').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });
}

function setLang(lang) {
  currentLang = lang;
  applyI18n();
  // Update the label on the dropdown trigger
  const label = document.getElementById('current-lang-label');
  if (label) label.textContent = lang.toUpperCase();
  closeLangDropdown();
  // Update dynamic text if in game
  if (document.getElementById('game-screen').classList.contains('active') && scenarios.length > 0) {
    renderQuestion();
  }
  if (document.getElementById('results-screen').classList.contains('active')) {
    updateResultsText();
  }
}

// ── LANGUAGE DROPDOWN ─────────────────────
function toggleLangDropdown() {
  const dd = document.getElementById('lang-dropdown');
  dd.classList.toggle('open');
}

function closeLangDropdown() {
  const dd = document.getElementById('lang-dropdown');
  dd.classList.remove('open');
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('.lang-selector')) {
    closeLangDropdown();
  }
});

// ── SCENARIOS ─────────────────────────────
const allScenarios = [
  // === ETHICS ===
  {
    category: { en: 'Ethics', de: 'Ethik', hr: 'Etika', ro: 'Etică' },
    emoji: '&#128221;',
    scenario: {
      en: 'You need to write a personal statement for a university application that should reflect who you really are.',
      de: 'Du musst ein persönliches Motivationsschreiben für eine Uni-Bewerbung verfassen, das widerspiegeln soll, wer du wirklich bist.',
      hr: 'Trebaš napisati osobnu izjavu za prijavu na sveučilište koja bi trebala odražavati tko si zapravo.',
      ro: 'Trebuie să scrii o scrisoare de motivație pentru o aplicație la universitate care ar trebui să reflecte cine ești cu adevărat.'
    },
    answer: 'skip',
    type: 'clear',
    feedback: {
      en: 'A personal statement should reflect your authentic voice, experiences, and values. If AI writes it, the university isn\'t learning about you — they\'re evaluating an algorithm\'s output. This undermines the entire purpose of the application and is dishonest.',
      de: 'Ein Motivationsschreiben sollte deine authentische Stimme, Erfahrungen und Werte widerspiegeln. Wenn KI es schreibt, lernt die Uni nicht dich kennen — sie bewertet den Output eines Algorithmus. Das untergräbt den gesamten Zweck der Bewerbung und ist unehrlich.',
      hr: 'Osobna izjava trebala bi odražavati tvoj autentičan glas, iskustva i vrijednosti. Ako je AI napiše, sveučilište ne upoznaje tebe — ocjenjuje rezultat algoritma. To potkopava cijelu svrhu prijave i nepošteno je.',
      ro: 'O scrisoare de motivație ar trebui să reflecte vocea ta autentică, experiențele și valorile tale. Dacă AI o scrie, universitatea nu te cunoaște pe tine — evaluează rezultatul unui algoritm. Acest lucru subminează întregul scop al aplicației și este necinstit.'
    },
    discussion: {
      en: 'Where is the line between using AI to polish your writing and letting AI write for you?',
      de: 'Wo liegt die Grenze zwischen KI zum Verbessern deines Texts nutzen und KI für dich schreiben lassen?',
      hr: 'Gdje je granica između korištenja AI-ja za poboljšanje teksta i dopuštanja AI-ju da piše umjesto tebe?',
      ro: 'Unde este granița între a folosi AI pentru a-ți îmbunătăți textul și a lăsa AI să scrie în locul tău?'
    }
  },
  {
    category: { en: 'Ethics', de: 'Ethik', hr: 'Etika', ro: 'Etică' },
    emoji: '&#127912;',
    scenario: {
      en: 'You want to create illustrations for a school magazine and consider using an AI image generator trained on artists\' work without their consent.',
      de: 'Du möchtest Illustrationen für eine Schulzeitung erstellen und überlegst, einen KI-Bildgenerator zu verwenden, der mit Werken von Künstler*innen ohne deren Zustimmung trainiert wurde.',
      hr: 'Želiš napraviti ilustracije za školski časopis i razmišljaš o korištenju AI generatora slika koji je treniran na radovima umjetnika bez njihovog pristanka.',
      ro: 'Vrei să creezi ilustrații pentru revista școlii și te gândești să folosești un generator AI de imagini antrenat pe lucrările artiștilor fără consimțământul lor.'
    },
    answer: 'skip',
    type: 'clear',
    feedback: {
      en: 'Many AI image generators were trained on artists\' copyrighted work without permission or compensation. Using them raises serious questions about intellectual property, fair compensation for creative labour, and the future of human artistry. Consider creating your own art or commissioning from student artists instead.',
      de: 'Viele KI-Bildgeneratoren wurden mit urheberrechtlich geschützten Werken von Künstler*innen ohne Erlaubnis oder Vergütung trainiert. Ihre Nutzung wirft ernsthafte Fragen zu geistigem Eigentum, fairer Vergütung für kreative Arbeit und der Zukunft menschlicher Kunst auf. Erstelle lieber eigene Kunst oder beauftrage andere Schüler*innen.',
      hr: 'Mnogi AI generatori slika trenirani su na zaštićenim djelima umjetnika bez dopuštenja ili naknade. Njihovo korištenje pokreće ozbiljna pitanja o intelektualnom vlasništvu, pravednoj naknadi za kreativni rad i budućnosti ljudske umjetnosti. Razmisli o stvaranju vlastite umjetnosti ili angažiranju učeničkih umjetnika.',
      ro: 'Multe generatoare AI de imagini au fost antrenate pe lucrări protejate de drepturi de autor ale artiștilor fără permisiune sau compensație. Folosirea lor ridică întrebări serioase despre proprietatea intelectuală, compensația echitabilă pentru munca creativă și viitorul artei umane. Consideră să creezi propria artă sau să angajezi artiști elevi.'
    },
    discussion: {
      en: 'Should AI companies have to pay the artists whose work was used to train their models?',
      de: 'Sollten KI-Unternehmen die Künstler*innen bezahlen müssen, deren Werke zum Trainieren ihrer Modelle verwendet wurden?',
      hr: 'Trebaju li AI tvrtke plaćati umjetnike čija su djela korištena za treniranje njihovih modela?',
      ro: 'Ar trebui companiile AI să plătească artiștii ale căror lucrări au fost folosite pentru antrenarea modelelor lor?'
    }
  },
  {
    category: { en: 'Ethics', de: 'Ethik', hr: 'Etika', ro: 'Etică' },
    emoji: '&#128170;',
    scenario: {
      en: 'You\'re feeling down and lonely. Would you confide in an AI chatbot companion instead of reaching out to a real person?',
      de: 'Du fühlst dich niedergeschlagen und einsam. Würdest du dich einem KI-Chatbot anvertrauen, anstatt einen echten Menschen anzusprechen?',
      hr: 'Osjećaš se potišteno i usamljeno. Bi li se povjerio/la AI chatbot suputniku umjesto da se obratiš pravoj osobi?',
      ro: 'Te simți trist/ă și singur/ă. Te-ai destăinui unui chatbot AI companion în loc să apelezi la o persoană reală?'
    },
    answer: 'skip',
    type: 'clear',
    feedback: {
      en: 'AI chatbots can simulate empathy, but they don\'t truly understand or care. Relying on them for emotional support can prevent you from building real human connections and may create unhealthy attachment to a system designed to keep you engaged. Real support from friends, family, or counsellors is irreplaceable.',
      de: 'KI-Chatbots können Empathie simulieren, aber sie verstehen oder fühlen nicht wirklich. Sich auf sie für emotionale Unterstützung zu verlassen, kann dich daran hindern, echte menschliche Beziehungen aufzubauen, und kann eine ungesunde Bindung an ein System erzeugen, das darauf ausgelegt ist, dich bei der Stange zu halten. Echte Unterstützung von Freund*innen, Familie oder Berater*innen ist unersetzlich.',
      hr: 'AI chatbotovi mogu simulirati empatiju, ali zapravo ne razumiju niti im je stalo. Oslanjanje na njih za emocionalnu podršku može te spriječiti u izgradnji pravih ljudskih veza i stvoriti nezdrav odnos prema sustavu dizajniranom da te zadrži. Prava podrška prijatelja, obitelji ili savjetnika je nezamjenjiva.',
      ro: 'Chatboții AI pot simula empatia, dar nu înțeleg cu adevărat și nu le pasă. Bazarea pe ei pentru suport emoțional te poate împiedica să construiești conexiuni umane reale și poate crea o atașare nesănătoasă față de un sistem conceput să te mențină implicat/ă. Sprijinul real din partea prietenilor, familiei sau consilierilor este de neînlocuit.'
    },
    discussion: {
      en: 'Why might tech companies want you to form emotional bonds with their AI products? Who profits from your loneliness?',
      de: 'Warum könnten Techunternehmen wollen, dass du emotionale Bindungen zu ihren KI-Produkten aufbaust? Wer profitiert von deiner Einsamkeit?',
      hr: 'Zašto bi tehnološke tvrtke mogle htjeti da stvoriš emocionalne veze s njihovim AI proizvodima? Tko profitira od tvoje usamljenosti?',
      ro: 'De ce ar vrea companiile tech să formezi legături emoționale cu produsele lor AI? Cine profită de singurătatea ta?'
    }
  },
  {
    category: { en: 'Ethics', de: 'Ethik', hr: 'Etika', ro: 'Etică' },
    emoji: '&#128218;',
    scenario: {
      en: 'You want to quickly understand a complex scientific concept for a school presentation. Would you use AI to help explain it in simpler terms?',
      de: 'Du möchtest ein komplexes wissenschaftliches Konzept für eine Schulpräsentation schnell verstehen. Würdest du KI nutzen, um es in einfacheren Worten zu erklären?',
      hr: 'Želiš brzo razumjeti složeni znanstveni koncept za školsku prezentaciju. Bi li koristio/la AI da ti ga objasni jednostavnijim riječima?',
      ro: 'Vrei să înțelegi rapid un concept științific complex pentru o prezentare la școală. Ai folosi AI pentru a-l explica în termeni mai simpli?'
    },
    answer: 'use',
    type: 'clear',
    feedback: {
      en: 'Using AI as a learning aid to break down complex concepts is a responsible use. It\'s similar to using a textbook or encyclopedia — a tool that helps you understand, as long as you verify the information and build your own understanding from there. The key is that you\'re still doing the learning.',
      de: 'KI als Lernhilfe zu nutzen, um komplexe Konzepte aufzuschlüsseln, ist eine verantwortungsvolle Nutzung. Es ist ähnlich wie ein Lehrbuch oder eine Enzyklopädie — ein Werkzeug, das dir beim Verstehen hilft, solange du die Informationen überprüfst und darauf aufbauend dein eigenes Verständnis entwickelst. Entscheidend ist, dass du immer noch selbst lernst.',
      hr: 'Korištenje AI-ja kao pomoći pri učenju za raščlanjivanje složenih koncepata je odgovorna upotreba. Slično je korištenju udžbenika ili enciklopedije — alat koji ti pomaže razumjeti, sve dok provjeravaš informacije i na temelju toga gradiš vlastito razumijevanje. Ključno je da i dalje ti učiš.',
      ro: 'Folosirea AI ca instrument de învățare pentru a descompune concepte complexe este o utilizare responsabilă. Este similar cu utilizarea unui manual sau a unei enciclopedii — un instrument care te ajută să înțelegi, atâta timp cât verifici informațiile și îți construiești propria înțelegere. Esențial este că tu ești cel/cea care învață.'
    },
    discussion: {
      en: 'When does using AI to learn cross the line into letting AI do the learning for you?',
      de: 'Wann wird aus dem Nutzen von KI zum Lernen ein Lernen-durch-KI-ersetzen?',
      hr: 'Kada korištenje AI-ja za učenje prelazi granicu i postaje prepuštanje učenja AI-ju?',
      ro: 'Când folosirea AI pentru a învăța trece granița și devine lăsarea AI să învețe în locul tău?'
    }
  },
  // === SOCIAL ===
  {
    category: { en: 'Social Impact', de: 'Soziale Auswirkungen', hr: 'Društveni utjecaj', ro: 'Impact social' },
    emoji: '&#128100;',
    scenario: {
      en: 'A school wants to use AI facial recognition to automatically track student attendance and detect "suspicious" behaviour.',
      de: 'Eine Schule möchte KI-Gesichtserkennung einsetzen, um automatisch die Anwesenheit zu erfassen und "verdächtiges" Verhalten zu erkennen.',
      hr: 'Škola želi koristiti AI prepoznavanje lica za automatsko praćenje prisutnosti učenika i otkrivanje "sumnjivog" ponašanja.',
      ro: 'O școală vrea să folosească recunoașterea facială AI pentru a urmări automat prezența elevilor și a detecta comportamentul "suspect".'
    },
    answer: 'skip',
    type: 'clear',
    feedback: {
      en: 'Facial recognition in schools creates a surveillance environment that undermines trust and privacy. Studies show these systems are less accurate for people of colour, creating discriminatory outcomes. Students deserve to learn in spaces that respect their dignity, not ones that treat them as suspects.',
      de: 'Gesichtserkennung in Schulen schafft eine Überwachungsumgebung, die Vertrauen und Privatsphäre untergräbt. Studien zeigen, dass diese Systeme bei People of Colour ungenauer sind, was zu diskriminierenden Ergebnissen führt. Schüler*innen verdienen es, in Räumen zu lernen, die ihre Würde respektieren — nicht in solchen, die sie als Verdächtige behandeln.',
      hr: 'Prepoznavanje lica u školama stvara okruženje nadzora koje potkopava povjerenje i privatnost. Studije pokazuju da su ti sustavi manje točni za osobe tamnije boje kože, što stvara diskriminatorne ishode. Učenici zaslužuju učiti u prostorima koji poštuju njihovo dostojanstvo, a ne u onima koji ih tretiraju kao osumnjičene.',
      ro: 'Recunoașterea facială în școli creează un mediu de supraveghere care subminează încrederea și intimitatea. Studiile arată că aceste sisteme sunt mai puțin precise pentru persoanele de culoare, creând rezultate discriminatorii. Elevii merită să învețe în spații care le respectă demnitatea, nu în unele care îi tratează ca suspecți.'
    },
    discussion: {
      en: 'Who decides what counts as "suspicious behaviour"? What biases might be built into such a system?',
      de: 'Wer entscheidet, was als "verdächtiges Verhalten" gilt? Welche Vorurteile könnten in ein solches System eingebaut sein?',
      hr: 'Tko odlučuje što se smatra "sumnjivim ponašanjem"? Kakve predrasude bi mogle biti ugrađene u takav sustav?',
      ro: 'Cine decide ce contează drept „comportament suspect"? Ce prejudecăți ar putea fi încorporate într-un astfel de sistem?'
    }
  },
  {
    category: { en: 'Social Impact', de: 'Soziale Auswirkungen', hr: 'Društveni utjecaj', ro: 'Impact social' },
    emoji: '&#127760;',
    scenario: {
      en: 'You want to translate a conversation with a refugee family to help them navigate social services in your city.',
      de: 'Du möchtest ein Gespräch mit einer geflüchteten Familie übersetzen, um ihnen bei der Nutzung sozialer Dienste in deiner Stadt zu helfen.',
      hr: 'Želiš prevesti razgovor s izbjegličkom obitelji kako bi im pomogao/la u korištenju socijalnih usluga u tvom gradu.',
      ro: 'Vrei să traduci o conversație cu o familie de refugiați pentru a-i ajuta să navigheze serviciile sociale din orașul tău.'
    },
    answer: 'use',
    type: 'nuanced',
    feedback: {
      en: 'AI translation can be genuinely helpful here — it breaks down language barriers and empowers people to access services. However, be aware that AI translation may miss cultural nuances, legal terminology, or emotional subtleties. For critical matters (legal, medical), a professional human interpreter is essential. AI is a good first step, not a complete solution.',
      de: 'KI-Übersetzung kann hier wirklich hilfreich sein — sie baut Sprachbarrieren ab und ermöglicht Menschen den Zugang zu Diensten. Bedenke jedoch, dass KI-Übersetzung kulturelle Nuancen, Fachterminologie oder emotionale Feinheiten verfehlen kann. Für kritische Angelegenheiten (rechtlich, medizinisch) ist ein*e professionelle*r menschliche*r Dolmetscher*in unerlässlich. KI ist ein guter erster Schritt, keine vollständige Lösung.',
      hr: 'AI prijevod ovdje može biti doista koristan — ruši jezične barijere i omogućuje ljudima pristup uslugama. Međutim, budi svjestan/na da AI prijevod može propustiti kulturne nijanse, pravnu terminologiju ili emocionalne suptilnosti. Za kritične stvari (pravne, medicinske), profesionalni ljudski prevoditelj je neophodan. AI je dobar prvi korak, ali ne i potpuno rješenje.',
      ro: 'Traducerea AI poate fi cu adevărat utilă aici — elimină barierele lingvistice și le permite oamenilor să acceseze servicii. Totuși, fii conștient/ă că traducerea AI poate rata nuanțe culturale, terminologie juridică sau subtilități emoționale. Pentru chestiuni critice (juridice, medicale), un interpret uman profesionist este esențial. AI este un prim pas bun, nu o soluție completă.'
    },
    discussion: {
      en: 'When does convenience become irresponsibility? What happens if the AI mistranslates something important about asylum rights?',
      de: 'Wann wird Bequemlichkeit unverantwortlich? Was passiert, wenn die KI etwas Wichtiges über Asylrechte falsch übersetzt?',
      hr: 'Kada pogodnost postaje neodgovornost? Što se događa ako AI pogrešno prevede nešto važno o pravu na azil?',
      ro: 'Când comoditatea devine iresponsabilitate? Ce se întâmplă dacă AI traduce greșit ceva important despre drepturile de azil?'
    }
  },
  {
    category: { en: 'Social Impact', de: 'Soziale Auswirkungen', hr: 'Društveni utjecaj', ro: 'Impact social' },
    emoji: '&#128176;',
    scenario: {
      en: 'A bank wants to use AI to decide who gets a loan. The AI was trained on historical data where certain ethnic groups were systematically denied credit.',
      de: 'Eine Bank möchte KI einsetzen, um zu entscheiden, wer einen Kredit bekommt. Die KI wurde mit historischen Daten trainiert, in denen bestimmte ethnische Gruppen systematisch Kredite verweigert wurden.',
      hr: 'Banka želi koristiti AI za odlučivanje tko dobiva kredit. AI je treniran na povijesnim podacima u kojima su određene etničke skupine sustavno odbijane za kredite.',
      ro: 'O bancă vrea să folosească AI pentru a decide cine primește un împrumut. AI a fost antrenat pe date istorice în care anumitor grupuri etnice li s-au refuzat sistematic creditele.'
    },
    answer: 'skip',
    type: 'clear',
    feedback: {
      en: 'When AI learns from biased historical data, it doesn\'t correct injustice — it automates it. If past lending practices were discriminatory, the AI will continue those patterns at scale, faster and with a veneer of objectivity. This is a textbook case of algorithmic discrimination that deepens social inequality.',
      de: 'Wenn KI aus voreingenommenen historischen Daten lernt, korrigiert sie keine Ungerechtigkeit — sie automatisiert sie. Wenn frühere Kreditpraktiken diskriminierend waren, wird die KI diese Muster im großen Stil fortsetzen, schneller und mit einem Anschein von Objektivität. Dies ist ein Paradebeispiel für algorithmische Diskriminierung, die soziale Ungleichheit vertieft.',
      hr: 'Kada AI uči iz pristrani povijesnih podataka, ne ispravlja nepravdu — automatizira je. Ako su prethodne prakse kreditiranja bile diskriminatorne, AI će nastaviti te obrasce u većem opsegu, brže i s prividom objektivnosti. Ovo je tipičan primjer algoritamske diskriminacije koja produbljuje društvenu nejednakost.',
      ro: 'Când AI învață din date istorice părtinitoare, nu corectează nedreptatea — o automatizează. Dacă practicile anterioare de creditare au fost discriminatorii, AI va continua acele tipare la scară largă, mai rapid și cu un strat de obiectivitate aparentă. Acesta este un caz clasic de discriminare algoritmică care adâncește inegalitatea socială.'
    },
    discussion: {
      en: 'Can AI ever be truly "neutral" if it\'s trained on data from an unequal society?',
      de: 'Kann KI jemals wirklich "neutral" sein, wenn sie mit Daten aus einer ungleichen Gesellschaft trainiert wird?',
      hr: 'Može li AI ikada biti istinski "neutralan" ako je treniran na podacima iz nejednakog društva?',
      ro: 'Poate AI să fie vreodată cu adevărat „neutru" dacă este antrenat pe date dintr-o societate inegală?'
    }
  },
  {
    category: { en: 'Social Impact', de: 'Soziale Auswirkungen', hr: 'Društveni utjecaj', ro: 'Impact social' },
    emoji: '&#9854;',
    scenario: {
      en: 'You want to use an AI tool to make a PDF document accessible for a classmate with a visual impairment (e.g., adding alt text, reformatting).',
      de: 'Du möchtest ein KI-Tool verwenden, um ein PDF-Dokument für eine*n Klassenkamerad*in mit Sehbeeinträchtigung zugänglich zu machen (z.B. Alternativtexte hinzufügen, neu formatieren).',
      hr: 'Želiš koristiti AI alat za prilagodbu PDF dokumenta za kolegu/kolegicu s oštećenjem vida (npr. dodavanje alternativnog teksta, preformatiranje).',
      ro: 'Vrei să folosești un instrument AI pentru a face un document PDF accesibil pentru un coleg/o colegă cu deficiență de vedere (de ex., adăugarea de text alternativ, reformatare).'
    },
    answer: 'use',
    type: 'clear',
    feedback: {
      en: 'This is an excellent use of AI — removing barriers and promoting inclusion. AI can efficiently add alt text to images, reformat documents for screen readers, or convert content to audio. Technology at its best serves equity and access for all.',
      de: 'Das ist eine ausgezeichnete Nutzung von KI — Barrieren abbauen und Inklusion fördern. KI kann effizient Alternativtexte zu Bildern hinzufügen, Dokumente für Screenreader umformatieren oder Inhalte in Audio umwandeln. Technologie dient im besten Fall Gleichheit und Zugang für alle.',
      hr: 'Ovo je izvrsna upotreba AI-ja — uklanjanje prepreka i promicanje uključivosti. AI može učinkovito dodati alternativni tekst slikama, preformatirati dokumente za čitače zaslona ili pretvoriti sadržaj u audio. Tehnologija u svom najboljem izdanju služi jednakosti i pristupačnosti za sve.',
      ro: 'Aceasta este o utilizare excelentă a AI — eliminarea barierelor și promovarea incluziunii. AI poate adăuga eficient text alternativ imaginilor, poate reformata documente pentru cititoarele de ecran sau poate converti conținutul în audio. Tehnologia la cel mai bun nivel servește echitatea și accesul pentru toți.'
    },
    discussion: {
      en: 'What other barriers in everyday life could AI help remove? Who is currently left out of the digital world?',
      de: 'Welche anderen Barrieren im Alltag könnte KI helfen abzubauen? Wer wird derzeit von der digitalen Welt ausgeschlossen?',
      hr: 'Koje bi druge prepreke u svakodnevnom životu AI mogao pomoći ukloniti? Tko je trenutno isključen iz digitalnog svijeta?',
      ro: 'Ce alte bariere din viața de zi cu zi ar putea ajuta AI să elimine? Cine este în prezent exclus din lumea digitală?'
    }
  },
  // === POLITICAL ===
  {
    category: { en: 'Political', de: 'Politisch', hr: 'Politika', ro: 'Politic' },
    emoji: '&#128499;',
    scenario: {
      en: 'Before an election, a political party uses AI to create hyper-personalised campaign messages that target your specific fears and insecurities.',
      de: 'Vor einer Wahl setzt eine politische Partei KI ein, um hyperpersonalisierte Wahlkampfbotschaften zu erstellen, die gezielt auf deine Ängste und Unsicherheiten abzielen.',
      hr: 'Prije izbora, politička stranka koristi AI za stvaranje hiperpersonaliziranih poruka kampanje koje ciljaju na tvoje specifične strahove i nesigurnosti.',
      ro: 'Înainte de alegeri, un partid politic folosește AI pentru a crea mesaje de campanie hiperpersonalizate care vizează temerile și nesigurățile tale specifice.'
    },
    answer: 'skip',
    type: 'clear',
    feedback: {
      en: 'When AI is used to psychologically manipulate voters by exploiting personal data and insecurities, it undermines informed democratic choice. Democracy requires that citizens make decisions based on facts and open debate — not through algorithmic manipulation that bypasses rational thinking.',
      de: 'Wenn KI eingesetzt wird, um Wähler*innen psychologisch zu manipulieren, indem persönliche Daten und Unsicherheiten ausgenutzt werden, untergräbt das eine informierte demokratische Entscheidung. Demokratie erfordert, dass Bürger*innen Entscheidungen auf Grundlage von Fakten und offener Debatte treffen — nicht durch algorithmische Manipulation, die rationales Denken umgeht.',
      hr: 'Kada se AI koristi za psihološku manipulaciju birača iskorištavanjem osobnih podataka i nesigurnosti, to potkopava informirani demokratski izbor. Demokracija zahtijeva da građani donose odluke na temelju činjenica i otvorene rasprave — ne kroz algoritamsku manipulaciju koja zaobilazi racionalno razmišljanje.',
      ro: 'Când AI este folosit pentru a manipula psihologic alegătorii prin exploatarea datelor personale și a nesigurităților, aceasta subminează alegerea democratică informată. Democrația necesită ca cetățenii să ia decizii bazate pe fapte și dezbateri deschise — nu prin manipulare algoritmică care ocolește gândirea rațională.'
    },
    discussion: {
      en: 'How would you know if a political message you see online was AI-tailored specifically for you? Should this be legal?',
      de: 'Wie würdest du erkennen, ob eine politische Botschaft, die du online siehst, speziell für dich KI-maßgeschneidert wurde? Sollte das legal sein?',
      hr: 'Kako bi znao/la je li politička poruka koju vidiš online prilagođena AI-jem posebno za tebe? Bi li to trebalo biti legalno?',
      ro: 'Cum ai ști dacă un mesaj politic pe care îl vezi online a fost personalizat de AI special pentru tine? Ar trebui să fie legal?'
    }
  },
  {
    category: { en: 'Political', de: 'Politisch', hr: 'Politika', ro: 'Politic' },
    emoji: '&#128240;',
    scenario: {
      en: 'You want to use AI to help you fact-check a politician\'s claim by cross-referencing it with multiple reliable sources.',
      de: 'Du möchtest KI nutzen, um die Behauptung eines Politikers/einer Politikerin zu überprüfen, indem du sie mit mehreren zuverlässigen Quellen abgleichst.',
      hr: 'Želiš koristiti AI za provjeru tvrdnje političara/ke tako da je unakrsno provjerava s više pouzdanih izvora.',
      ro: 'Vrei să folosești AI pentru a verifica o afirmație a unui politician/unei politiciene prin referințe încrucișate cu mai multe surse de încredere.'
    },
    answer: 'use',
    type: 'nuanced',
    feedback: {
      en: 'Using AI as a fact-checking assistant can be valuable — it can quickly scan many sources and highlight inconsistencies. But remember: AI itself can hallucinate false "facts" with confidence. Always verify the AI\'s sources independently. It\'s a starting point for critical inquiry, not the final word.',
      de: 'KI als Faktencheck-Assistenten zu nutzen, kann wertvoll sein — sie kann schnell viele Quellen durchsuchen und Widersprüche aufzeigen. Aber denk daran: KI selbst kann falsche "Fakten" mit Überzeugung generieren. Überprüfe die Quellen der KI immer unabhängig. Es ist ein Ausgangspunkt für kritische Recherche, nicht das letzte Wort.',
      hr: 'Korištenje AI-ja kao pomoćnika za provjeru činjenica može biti vrijedno — može brzo pregledati mnoge izvore i ukazati na nedosljednosti. Ali zapamti: AI sam može samouvereno izmisliti lažne "činjenice". Uvijek neovisno provjeri izvore AI-ja. To je polazna točka za kritičko istraživanje, ne konačna riječ.',
      ro: 'Folosirea AI ca asistent pentru verificarea faptelor poate fi valoroasă — poate scana rapid multe surse și evidenția inconsistențe. Dar reține: AI însuși poate genera cu încredere „fapte" false. Verifică întotdeauna independent sursele AI. Este un punct de plecare pentru investigația critică, nu ultimul cuvânt.'
    },
    discussion: {
      en: 'If an AI fact-checker gets something wrong, who is responsible? The AI company? The developer? You?',
      de: 'Wenn ein KI-Faktenchecker etwas falsch macht, wer trägt die Verantwortung? Das KI-Unternehmen? Die Entwickler*innen? Du?',
      hr: 'Ako AI za provjeru činjenica pogriješi, tko je odgovoran? AI tvrtka? Programer? Ti?',
      ro: 'Dacă un verificator AI de fapte greșește, cine este responsabil? Compania AI? Dezvoltatorul? Tu?'
    }
  },
  {
    category: { en: 'Political', de: 'Politisch', hr: 'Politika', ro: 'Politic' },
    emoji: '&#128227;',
    scenario: {
      en: 'An activist group uses AI to generate a deepfake video of a politician saying something they never said, to "expose their true intentions."',
      de: 'Eine Aktivistengruppe nutzt KI, um ein Deepfake-Video eines Politikers/einer Politikerin zu erstellen, der/die etwas sagt, was er/sie nie gesagt hat, um "ihre wahren Absichten aufzudecken."',
      hr: 'Aktivistička skupina koristi AI za generiranje deepfake videa političara/ke koji/a govori nešto što nikada nije rekao/la, kako bi "razotkrila njihove prave namjere."',
      ro: 'Un grup de activiști folosește AI pentru a genera un videoclip deepfake al unui politician/unei politiciene care spune ceva ce nu a spus niciodată, pentru a "expune intențiile lor adevărate."'
    },
    answer: 'skip',
    type: 'clear',
    feedback: {
      en: 'Even if the goal seems righteous, creating deepfakes of real people destroys the foundation of public trust. If anyone can fabricate convincing video "evidence," then no evidence can be trusted. This hurts democracy regardless of political intent and opens the door for everyone to dismiss real footage as fake.',
      de: 'Selbst wenn das Ziel gerecht erscheint — Deepfakes von realen Personen zu erstellen, zerstört die Grundlage öffentlichen Vertrauens. Wenn jeder überzeugende Video-"Beweise" fälschen kann, kann keinem Beweis mehr vertraut werden. Das schadet der Demokratie unabhängig von der politischen Absicht und öffnet die Tür dafür, dass jeder echtes Material als Fälschung abtun kann.',
      hr: 'Čak i ako se cilj čini pravednim, stvaranje deepfakeova stvarnih ljudi uništava temelje javnog povjerenja. Ako bilo tko može proizvesti uvjerljive video "dokaze", onda se nijednom dokazu ne može vjerovati. To šteti demokraciji bez obzira na političku namjeru i otvara vrata svima da odbace stvarne snimke kao lažne.',
      ro: 'Chiar dacă scopul pare drept, crearea de deepfake-uri ale persoanelor reale distruge fundamentul încrederii publice. Dacă oricine poate fabrica „dovezi" video convingătoare, atunci nicio dovadă nu mai poate fi de încredere. Acest lucru dăunează democrației indiferent de intenția politică și deschide ușa ca oricine să respingă materialele reale ca false.'
    },
    discussion: {
      en: 'Does the end justify the means? What happens to democracy when we can no longer trust what we see and hear?',
      de: 'Heiligt der Zweck die Mittel? Was passiert mit der Demokratie, wenn wir dem, was wir sehen und hören, nicht mehr vertrauen können?',
      hr: 'Opravdava li cilj sredstva? Što se događa s demokracijom kada više ne možemo vjerovati onome što vidimo i čujemo?',
      ro: 'Scopul justifică mijloacele? Ce se întâmplă cu democrația când nu mai putem avea încredere în ceea ce vedem și auzim?'
    }
  },
  {
    category: { en: 'Political', de: 'Politisch', hr: 'Politika', ro: 'Politic' },
    emoji: '&#128200;',
    scenario: {
      en: 'Your city council wants to use AI to analyse public transport data and optimise bus routes to better serve underserved neighbourhoods.',
      de: 'Dein Stadtrat möchte KI nutzen, um Nahverkehrsdaten zu analysieren und Busrouten zu optimieren, um unterversorgte Stadtteile besser anzubinden.',
      hr: 'Gradsko vijeće želi koristiti AI za analizu podataka javnog prijevoza i optimizaciju autobusnih ruta kako bi bolje služile zapostavljenim četvrtima.',
      ro: 'Consiliul local vrea să folosească AI pentru a analiza datele transportului public și a optimiza rutele de autobuz pentru a deservi mai bine cartierele defavorizate.'
    },
    answer: 'use',
    type: 'nuanced',
    feedback: {
      en: 'AI can be excellent at analysing large datasets to improve public services and promote equity. Optimising transport for underserved areas is a socially responsible application. However, "data-driven" doesn\'t mean "just." The affected communities must be part of the decision-making process — AI should inform, not replace, democratic participation.',
      de: 'KI kann hervorragend große Datensätze analysieren, um öffentliche Dienstleistungen zu verbessern und Gerechtigkeit zu fördern. Den Nahverkehr für unterversorgte Gebiete zu optimieren, ist eine sozial verantwortungsvolle Anwendung. Allerdings bedeutet "datengesteuert" nicht "gerecht." Die betroffenen Gemeinden müssen Teil des Entscheidungsprozesses sein — KI sollte demokratische Teilhabe unterstützen, nicht ersetzen.',
      hr: 'AI može biti izvrstan u analizi velikih skupova podataka za poboljšanje javnih usluga i promicanje pravednosti. Optimizacija prijevoza za zapostavljena područja je društveno odgovorna primjena. Međutim, "vođen podacima" ne znači "pravedan." Pogođene zajednice moraju biti dio procesa odlučivanja — AI bi trebao informirati, a ne zamijeniti demokratsko sudjelovanje.',
      ro: 'AI poate fi excelent în analiza seturilor mari de date pentru îmbunătățirea serviciilor publice și promovarea echității. Optimizarea transportului pentru zonele defavorizate este o aplicație responsabilă social. Totuși, „bazat pe date" nu înseamnă „drept." Comunitățile afectate trebuie să facă parte din procesul decizional — AI ar trebui să informeze, nu să înlocuiască participarea democratică.'
    },
    discussion: {
      en: 'What data might be missing from transport analysis? Whose travel patterns are invisible in the data?',
      de: 'Welche Daten könnten in der Verkehrsanalyse fehlen? Wessen Reisemuster sind in den Daten unsichtbar?',
      hr: 'Koji bi podaci mogli nedostajati u analizi prijevoza? Čiji obrasci putovanja su nevidljivi u podacima?',
      ro: 'Ce date ar putea lipsi din analiza transportului? Ale cui tipare de călătorie sunt invizibile în date?'
    }
  },
  // === MORE ETHICS ===
  {
    category: { en: 'Ethics', de: 'Ethik', hr: 'Etika', ro: 'Etică' },
    emoji: '&#128187;',
    scenario: {
      en: 'You are learning to code and want to use AI to help you understand error messages and debug your program.',
      de: 'Du lernst Programmieren und möchtest KI nutzen, um Fehlermeldungen zu verstehen und dein Programm zu debuggen.',
      hr: 'Učiš programirati i želiš koristiti AI za razumijevanje poruka o greškama i otklanjanje pogrešaka u programu.',
      ro: 'Înveți să programezi și vrei să folosești AI pentru a înțelege mesajele de eroare și a depana programul tău.'
    },
    answer: 'use',
    type: 'clear',
    feedback: {
      en: 'Using AI as a learning companion for coding is responsible — it\'s like having a patient tutor who explains what went wrong. As long as you\'re reading the explanations and understanding the logic (not just copy-pasting solutions), this enhances your learning rather than replacing it.',
      de: 'KI als Lernbegleiter beim Programmieren zu nutzen, ist verantwortungsvoll — es ist wie ein*e geduldige*r Tutor*in, der/die erklärt, was schiefgelaufen ist. Solange du die Erklärungen liest und die Logik verstehst (nicht nur Lösungen kopierst), fördert das dein Lernen, anstatt es zu ersetzen.',
      hr: 'Korištenje AI-ja kao suputnika pri učenju programiranja je odgovorno — kao da imaš strpljivog mentora koji objašnjava što je pošlo po krivu. Sve dok čitaš objašnjenja i razumiješ logiku (a ne samo kopiraš rješenja), to unapređuje tvoje učenje umjesto da ga zamjenjuje.',
      ro: 'Folosirea AI ca partener de învățare pentru programare este responsabilă — este ca și cum ai avea un tutore răbdător care explică ce a mers prost. Atâta timp cât citești explicațiile și înțelegi logica (nu doar copiezi soluțiile), aceasta îți îmbunătățește învățarea în loc să o înlocuiască.'
    },
    discussion: {
      en: 'How can you use AI to learn faster without becoming dependent on it?',
      de: 'Wie kannst du KI nutzen, um schneller zu lernen, ohne davon abhängig zu werden?',
      hr: 'Kako možeš koristiti AI za brže učenje, a da ne postaneš ovisan/na o njemu?',
      ro: 'Cum poți folosi AI pentru a învăța mai repede fără a deveni dependent/ă de el?'
    }
  },
  {
    category: { en: 'Ethics', de: 'Ethik', hr: 'Etika', ro: 'Etică' },
    emoji: '&#129504;',
    scenario: {
      en: 'A teacher uses AI to automatically grade essays and provide feedback — replacing the human element of teacher-student interaction.',
      de: 'Eine Lehrkraft nutzt KI, um Aufsätze automatisch zu benoten und Feedback zu geben — und ersetzt damit den menschlichen Aspekt der Lehrer-Schüler-Interaktion.',
      hr: 'Nastavnik/ca koristi AI za automatsko ocjenjivanje eseja i davanje povratnih informacija — zamjenjujući ljudski element interakcije učitelj-učenik.',
      ro: 'Un profesor/o profesoară folosește AI pentru a nota automat eseurile și a oferi feedback — înlocuind elementul uman al interacțiunii profesor-elev.'
    },
    answer: 'skip',
    type: 'nuanced',
    feedback: {
      en: 'While AI can help with spelling or grammar checks, essay evaluation requires understanding context, creativity, personal growth, and intent. Automated grading often penalises unconventional thinking and can\'t recognise a student\'s individual journey. Feedback is a relationship, not just a metric. AI can assist teachers, but should not replace the human connection.',
      de: 'Während KI bei Rechtschreibung oder Grammatik helfen kann, erfordert die Bewertung von Aufsätzen das Verständnis von Kontext, Kreativität, persönlicher Entwicklung und Absicht. Automatische Bewertung bestraft oft unkonventionelles Denken und kann den individuellen Weg eines Schülers/einer Schülerin nicht erkennen. Feedback ist eine Beziehung, nicht nur eine Kennzahl. KI kann Lehrkräfte unterstützen, sollte aber die menschliche Verbindung nicht ersetzen.',
      hr: 'Dok AI može pomoći s pravopisnim ili gramatičkim provjerama, ocjenjivanje eseja zahtijeva razumijevanje konteksta, kreativnosti, osobnog rasta i namjere. Automatizirano ocjenjivanje često kažnjava nekonvencionalno razmišljanje i ne može prepoznati individualni put učenika. Povratna informacija je odnos, ne samo metrika. AI može pomoći nastavnicima, ali ne bi trebao zamijeniti ljudsku povezanost.',
      ro: 'Deși AI poate ajuta cu verificarea ortografiei sau gramaticii, evaluarea eseurilor necesită înțelegerea contextului, creativității, creșterii personale și intenției. Notarea automatizată penalizează adesea gândirea neconvențională și nu poate recunoaște parcursul individual al unui elev. Feedback-ul este o relație, nu doar o metrică. AI poate asista profesorii, dar nu ar trebui să înlocuiască conexiunea umană.'
    },
    discussion: {
      en: 'What gets lost when a machine evaluates creative work? Can an algorithm understand irony, humour, or growth?',
      de: 'Was geht verloren, wenn eine Maschine kreative Arbeit bewertet? Kann ein Algorithmus Ironie, Humor oder Entwicklung verstehen?',
      hr: 'Što se gubi kada stroj ocjenjuje kreativni rad? Može li algoritam razumjeti ironiju, humor ili razvoj?',
      ro: 'Ce se pierde când o mașină evaluează munca creativă? Poate un algoritm să înțeleagă ironia, umorul sau evoluția?'
    }
  },
  // === MORE SOCIAL ===
  {
    category: { en: 'Social Impact', de: 'Soziale Auswirkungen', hr: 'Društveni utjecaj', ro: 'Impact social' },
    emoji: '&#127759;',
    scenario: {
      en: 'An environmental NGO wants to use AI to analyse satellite images and detect illegal deforestation in real time.',
      de: 'Eine Umwelt-NGO möchte KI nutzen, um Satellitenbilder zu analysieren und illegale Abholzung in Echtzeit zu erkennen.',
      hr: 'Ekološka nevladina organizacija želi koristiti AI za analizu satelitskih slika i otkrivanje ilegalne sječe šuma u stvarnom vremenu.',
      ro: 'O ONG de mediu vrea să folosească AI pentru a analiza imagini satelitare și a detecta defrișările ilegale în timp real.'
    },
    answer: 'use',
    type: 'clear',
    feedback: {
      en: 'This is AI at its best — using computational power to protect the environment and hold polluters accountable. Satellite image analysis at scale is something humans simply cannot do fast enough. When AI serves the public good and environmental justice, it\'s a tool for positive change.',
      de: 'Das ist KI in ihrer besten Form — Rechenleistung nutzen, um die Umwelt zu schützen und Umweltsünder zur Rechenschaft zu ziehen. Satellitenbildanalyse im großen Maßstab ist etwas, das Menschen einfach nicht schnell genug bewältigen können. Wenn KI dem Gemeinwohl und der Umweltgerechtigkeit dient, ist sie ein Werkzeug für positiven Wandel.',
      hr: 'Ovo je AI u svom najboljem izdanju — korištenje računalne snage za zaštitu okoliša i pozivanje zagađivača na odgovornost. Analiza satelitskih slika u velikom opsegu je nešto što ljudi jednostavno ne mogu dovoljno brzo napraviti. Kada AI služi javnom dobru i ekološkoj pravdi, on je alat za pozitivnu promjenu.',
      ro: 'Aceasta este AI la cel mai bun nivel — folosirea puterii computaționale pentru a proteja mediul și a trage la răspundere poluatorii. Analiza imaginilor satelitare la scară largă este ceva ce oamenii pur și simplu nu pot face suficient de repede. Când AI servește binelui public și justiției de mediu, este un instrument pentru schimbare pozitivă.'
    },
    discussion: {
      en: 'What are other global problems where AI\'s ability to process massive data could help? Who should control these tools?',
      de: 'Welche anderen globalen Probleme gibt es, bei denen KIs Fähigkeit zur Verarbeitung riesiger Datenmengen helfen könnte? Wer sollte diese Werkzeuge kontrollieren?',
      hr: 'Koji su drugi globalni problemi u kojima bi AI-jeva sposobnost obrade ogromnih podataka mogla pomoći? Tko bi trebao kontrolirati te alate?',
      ro: 'Care sunt alte probleme globale unde capacitatea AI de a procesa date masive ar putea ajuta? Cine ar trebui să controleze aceste instrumente?'
    }
  },
  {
    category: { en: 'Social Impact', de: 'Soziale Auswirkungen', hr: 'Društveni utjecaj', ro: 'Impact social' },
    emoji: '&#128105;&#8205;&#9877;&#65039;',
    scenario: {
      en: 'A hospital wants to replace human intake interviews with an AI chatbot that asks patients about their symptoms before they see a doctor.',
      de: 'Ein Krankenhaus möchte menschliche Aufnahmegespräche durch einen KI-Chatbot ersetzen, der Patient*innen nach ihren Symptomen fragt, bevor sie eine*n Ärzt*in sehen.',
      hr: 'Bolnica želi zamijeniti ljudske prijemne razgovore AI chatbotom koji pita pacijente o njihovim simptomima prije nego što vide liječnika/cu.',
      ro: 'Un spital vrea să înlocuiască interviurile umane de admitere cu un chatbot AI care îi întreabă pe pacienți despre simptomele lor înainte de a vedea un medic.'
    },
    answer: 'skip',
    type: 'nuanced',
    feedback: {
      en: 'While AI triage can speed up processes, patients — especially those who are anxious, elderly, or have limited digital skills — may struggle with a chatbot. Medical intake often reveals crucial context through body language, hesitation, and follow-up questions that AI misses. AI can assist but shouldn\'t be the only gateway to care.',
      de: 'Während KI-Triage Prozesse beschleunigen kann, können Patient*innen — besonders ängstliche, ältere oder digital weniger versierte — mit einem Chatbot Schwierigkeiten haben. Medizinische Aufnahmen offenbaren oft entscheidenden Kontext durch Körpersprache, Zögern und Nachfragen, die KI nicht erfasst. KI kann unterstützen, sollte aber nicht der einzige Zugang zur Versorgung sein.',
      hr: 'Dok AI trijaža može ubrzati procese, pacijenti — posebno oni koji su anksiozni, stariji ili imaju ograničene digitalne vještine — mogu imati poteškoća s chatbotom. Medicinski prijem često otkriva ključni kontekst kroz govor tijela, oklijevanje i dodatna pitanja koja AI propušta. AI može pomoći, ali ne bi trebao biti jedini ulaz u zdravstvenu skrb.',
      ro: 'Deși triajul AI poate accelera procesele, pacienții — mai ales cei anxioși, vârstnici sau cu abilități digitale limitate — pot avea dificultăți cu un chatbot. Admiterea medicală relevă adesea context crucial prin limbajul corpului, ezitare și întrebări de follow-up pe care AI le ratează. AI poate asista, dar nu ar trebui să fie singura poartă către îngrijire.'
    },
    discussion: {
      en: 'Who suffers most when healthcare becomes more automated? Think about age, language barriers, and digital literacy.',
      de: 'Wer leidet am meisten, wenn die Gesundheitsversorgung stärker automatisiert wird? Denkt an Alter, Sprachbarrieren und digitale Kompetenz.',
      hr: 'Tko najviše pati kada zdravstvena skrb postaje automatizirana? Razmislite o dobi, jezičnim barijerama i digitalnoj pismenosti.',
      ro: 'Cine suferă cel mai mult când asistența medicală devine mai automatizată? Gândiți-vă la vârstă, bariere lingvistice și alfabetizare digitală.'
    }
  },
  // === MORE POLITICAL ===
  {
    category: { en: 'Political', de: 'Politisch', hr: 'Politika', ro: 'Politic' },
    emoji: '&#128274;',
    scenario: {
      en: 'A government proposes using AI to predict which citizens are likely to commit crimes in the future, and to increase police presence in those areas.',
      de: 'Eine Regierung schlägt vor, KI einzusetzen, um vorherzusagen, welche Bürger*innen wahrscheinlich in Zukunft Straftaten begehen werden, und die Polizeipräsenz in diesen Gebieten zu erhöhen.',
      hr: 'Vlada predlaže korištenje AI-ja za predviđanje koji građani će vjerojatno počiniti zločine u budućnosti i povećanje policijske prisutnosti u tim područjima.',
      ro: 'Un guvern propune folosirea AI pentru a prezice care cetățeni vor comite probabil infracțiuni în viitor și pentru a crește prezența poliției în acele zone.'
    },
    answer: 'skip',
    type: 'clear',
    feedback: {
      en: 'Predictive policing algorithms have been widely criticised for reinforcing racial profiling and over-policing marginalised communities. They predict where police have arrested people before — not where crime actually happens. This creates a feedback loop of discrimination disguised as data-driven policy.',
      de: 'Algorithmen für vorausschauende Polizeiarbeit werden weithin dafür kritisiert, Racial Profiling zu verstärken und marginalisierte Gemeinschaften übermäßig zu überwachen. Sie sagen vorher, wo die Polizei zuvor Personen verhaftet hat — nicht, wo Kriminalität tatsächlich stattfindet. Das erzeugt eine Diskriminierungsspirale, die als datengestützte Politik getarnt ist.',
      hr: 'Algoritmi za prediktivno policiranje naširoko su kritizirani zbog pojačavanja rasnog profiliranja i pretjeranog nadzora marginaliziranih zajednica. Oni predviđaju gdje je policija ranije uhićivala ljude — ne gdje se kriminal zapravo događa. To stvara povratnu petlju diskriminacije prerušenu u politiku vođenu podacima.',
      ro: 'Algoritmii de poliție predictivă au fost criticați pe scară largă pentru întărirea profilării rasiale și supravegherea excesivă a comunităților marginalizate. Ei prezic unde poliția a arestat oameni înainte — nu unde se întâmplă de fapt criminalitatea. Aceasta creează un ciclu vicios de discriminare deghizat ca politică bazată pe date.'
    },
    discussion: {
      en: 'Can you punish someone for something they haven\'t done yet? What does "innocent until proven guilty" mean in the age of AI prediction?',
      de: 'Kann man jemanden für etwas bestrafen, das er/sie noch nicht getan hat? Was bedeutet "unschuldig bis zum Beweis der Schuld" im Zeitalter der KI-Vorhersage?',
      hr: 'Možeš li kazniti nekoga za nešto što još nije učinio/la? Što znači "nevin/a dok se ne dokaže krivnja" u doba AI predviđanja?',
      ro: 'Poți pedepsi pe cineva pentru ceva ce nu a făcut încă? Ce înseamnă „nevinovat/ă până la proba contrarie" în era predicțiilor AI?'
    }
  },
  {
    category: { en: 'Political', de: 'Politisch', hr: 'Politika', ro: 'Politic' },
    emoji: '&#127891;',
    scenario: {
      en: 'A youth parliament wants to use AI to summarise hundreds of citizens\' proposals so delegates can review them more efficiently.',
      de: 'Ein Jugendparlament möchte KI nutzen, um Hunderte von Bürger*innenvorschlägen zusammenzufassen, damit Delegierte sie effizienter prüfen können.',
      hr: 'Parlament mladih želi koristiti AI za sažimanje stotina prijedloga građana kako bi ih delegati mogli učinkovitije pregledati.',
      ro: 'Un parlament al tinerilor vrea să folosească AI pentru a rezuma sute de propuneri ale cetățenilor, astfel încât delegații să le poată revizui mai eficient.'
    },
    answer: 'use',
    type: 'nuanced',
    feedback: {
      en: 'AI can help process large volumes of civic input — a real challenge for participatory democracy. This is a practical, empowering use case. But be cautious: summarisation always involves editorial choices. Which proposals get highlighted and which get buried? Delegates should still read original proposals for important decisions.',
      de: 'KI kann helfen, große Mengen von Bürger*innenbeiträgen zu verarbeiten — eine echte Herausforderung für partizipative Demokratie. Das ist ein praktischer, stärkender Anwendungsfall. Aber Vorsicht: Zusammenfassung beinhaltet immer redaktionelle Entscheidungen. Welche Vorschläge werden hervorgehoben und welche gehen unter? Delegierte sollten für wichtige Entscheidungen weiterhin die Originalvorschläge lesen.',
      hr: 'AI može pomoći u obradi velikih količina građanskih doprinosa — pravi izazov za participativnu demokraciju. Ovo je praktičan slučaj korištenja koji osnažuje. Ali budi oprezan/na: sažimanje uvijek uključuje uredničke odluke. Koji prijedlozi bivaju istaknuti, a koji zatrpani? Delegati bi i dalje trebali čitati originalne prijedloge za važne odluke.',
      ro: 'AI poate ajuta la procesarea volumelor mari de contribuții civice — o adevărată provocare pentru democrația participativă. Acesta este un caz de utilizare practic și care conferă putere. Dar fii precaut/ă: rezumarea implică întotdeauna alegeri editoriale. Care propuneri sunt evidențiate și care sunt îngropate? Delegații ar trebui să citească în continuare propunerile originale pentru decizii importante.'
    },
    discussion: {
      en: 'If AI summarises citizen proposals, could certain voices be systematically silenced? How do you ensure fairness?',
      de: 'Wenn KI Bürger*innenvorschläge zusammenfasst, könnten bestimmte Stimmen systematisch zum Schweigen gebracht werden? Wie stellt man Fairness sicher?',
      hr: 'Ako AI sažima prijedloge građana, bi li određeni glasovi mogli biti sustavno ušutkani? Kako osigurati pravednost?',
      ro: 'Dacă AI rezumă propunerile cetățenilor, ar putea anumite voci fi reduse la tăcere sistematic? Cum asiguri corectitudinea?'
    }
  }
];

// ── GAME STATE ────────────────────────────
let scenarios = [];
let currentIndex = 0;
let score = { correct: 0, incorrect: 0, nuanced: 0 };
const GAME_LENGTH = 12;

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickScenarios() {
  const byCategory = {};
  allScenarios.forEach(s => {
    const cat = s.category.en;
    if (!byCategory[cat]) byCategory[cat] = [];
    byCategory[cat].push(s);
  });

  const picked = [];
  const perCat = Math.floor(GAME_LENGTH / Object.keys(byCategory).length);
  const remainder = GAME_LENGTH - perCat * Object.keys(byCategory).length;

  Object.values(byCategory).forEach((catScenarios, i) => {
    const count = i < remainder ? perCat + 1 : perCat;
    const shuffled = shuffleArray(catScenarios);
    picked.push(...shuffled.slice(0, count));
  });

  return shuffleArray(picked);
}

// ── SCREEN MANAGEMENT ─────────────────────
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(id);
  target.classList.add('active');
  target.style.animation = 'none';
  target.offsetHeight;
  target.style.animation = '';
}

// ── START GAME ────────────────────────────
function startGame() {
  scenarios = pickScenarios();
  currentIndex = 0;
  score = { correct: 0, incorrect: 0, nuanced: 0 };
  showScreen('game-screen');
  renderQuestion();
}

function renderQuestion() {
  const s = scenarios[currentIndex];
  const total = scenarios.length;

  document.getElementById('q-counter').textContent = `${currentIndex + 1} / ${total}`;
  document.getElementById('q-category').textContent = s.category[currentLang] || s.category.en;
  document.getElementById('progress-fill').style.width = `${((currentIndex) / total) * 100}%`;

  document.getElementById('scenario-emoji').innerHTML = s.emoji;
  document.getElementById('scenario-text').textContent = s.scenario[currentLang] || s.scenario.en;

  // Reset buttons
  const btnUse = document.getElementById('btn-use-ai');
  const btnSkip = document.getElementById('btn-skip-ai');
  btnUse.disabled = false;
  btnSkip.disabled = false;
  btnUse.className = 'choice-btn use-ai';
  btnSkip.className = 'choice-btn skip-ai';

  // Hide feedback
  const fb = document.getElementById('feedback-box');
  fb.classList.remove('visible', 'correct', 'incorrect', 'nuanced');
  document.getElementById('btn-next').style.display = 'none';

  // Re-trigger card animation
  const card = document.getElementById('question-card');
  card.style.animation = 'none';
  card.offsetHeight;
  card.style.animation = '';
}

// ── CHOOSE ────────────────────────────────
function choose(choice) {
  const s = scenarios[currentIndex];
  const btnUse = document.getElementById('btn-use-ai');
  const btnSkip = document.getElementById('btn-skip-ai');

  btnUse.disabled = true;
  btnSkip.disabled = true;

  const selected = choice === 'use' ? btnUse : btnSkip;
  selected.classList.add('selected');

  let result;
  if (choice === s.answer) {
    if (s.type === 'nuanced') {
      result = 'nuanced';
      score.nuanced++;
    } else {
      result = 'correct';
      score.correct++;
    }
  } else {
    if (s.type === 'nuanced') {
      result = 'nuanced';
      score.nuanced++;
    } else {
      result = 'incorrect';
      score.incorrect++;
    }
  }

  selected.classList.add(result + '-pick');

  const fb = document.getElementById('feedback-box');
  fb.className = 'feedback-box visible ' + result;

  const headerKey = result === 'correct' ? 'feedbackCorrect' : result === 'incorrect' ? 'feedbackIncorrect' : 'feedbackNuanced';
  document.getElementById('feedback-header').innerHTML = t(headerKey);
  document.getElementById('feedback-text').textContent = s.feedback[currentLang] || s.feedback.en;
  document.getElementById('discussion-prompt').textContent = s.discussion[currentLang] || s.discussion.en;

  document.getElementById('btn-next').style.display = 'inline-flex';

  setTimeout(() => {
    fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 100);
}

// ── NEXT QUESTION ─────────────────────────
function nextQuestion() {
  currentIndex++;
  if (currentIndex >= scenarios.length) {
    showResults();
  } else {
    renderQuestion();
    document.getElementById('game-screen').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// ── RESULTS ───────────────────────────────
function showResults() {
  const total = scenarios.length;
  const correctTotal = score.correct + score.nuanced;

  document.getElementById('results-score').textContent = `${correctTotal} / ${total}`;
  document.getElementById('count-correct').textContent = score.correct;
  document.getElementById('count-nuanced').textContent = score.nuanced;
  document.getElementById('count-incorrect').textContent = score.incorrect;

  updateResultsText();

  document.getElementById('progress-fill').style.width = '100%';
  showScreen('results-screen');
}

function updateResultsText() {
  const total = scenarios.length;
  const correctTotal = score.correct + score.nuanced;
  const pct = correctTotal / total;
  let rankKey, rankDescKey;
  if (pct >= 0.8) {
    rankKey = 'rankExpert';
    rankDescKey = 'rankExpertDesc';
  } else if (pct >= 0.5) {
    rankKey = 'rankAdvanced';
    rankDescKey = 'rankAdvancedDesc';
  } else {
    rankKey = 'rankLearner';
    rankDescKey = 'rankLearnerDesc';
  }

  document.getElementById('results-rank').textContent = t(rankKey);
  document.getElementById('results-rank-desc').textContent = t(rankDescKey);
}

function restartGame() {
  startGame();
}

// ── THEME TOGGLE ──────────────────────────
(function () {
  const toggle = document.querySelector('[data-theme-toggle]');
  const root = document.documentElement;
  let theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  root.setAttribute('data-theme', theme);
  updateToggleIcon(toggle, theme);

  toggle && toggle.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', theme);
    toggle.setAttribute('aria-label', 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' mode');
    updateToggleIcon(toggle, theme);
  });
})();

function updateToggleIcon(btn, theme) {
  if (!btn) return;
  btn.innerHTML = theme === 'dark'
    ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
    : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
}

// Init i18n
applyI18n();
