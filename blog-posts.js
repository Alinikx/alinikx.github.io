/* Editorial articles. Update using Blog Editor. */
window.BLOG_ARTICLES = [
  {
    "slug": "fuse-opening-times-i2t-thermal-behavior",
    "articlePath": "articles/article-fuse-opening-times-i2t-thermal-behavior.html",
    "source": "stack",
    "category": "Circuit Protection",
    "tags": [
      "Fuses",
      "Power Electronics",
      "I²t",
      "Overcurrent Protection",
      "Thermal Modeling",
      "Inrush Current"
    ],
    "url": "https://electronics.stackexchange.com/a/772274",
    "title": "Why fuses do not open at a fixed current: interpreting I²t and time-current curves",
    "titleIt": "Perché un fusibile non interviene a una corrente fissa: interpretare I²t e curve tempo-corrente",
    "excerpt": "A current peak alone cannot predict when a fuse opens. Understanding thermal accumulation, cooling and the limitations of nominal melting I²t is essential for selecting reliable overcurrent protection.",
    "excerptIt": "Il solo picco di corrente non permette di prevedere l’intervento di un fusibile. Comprendere l’accumulo termico, il raffreddamento e i limiti dell’I²t nominale di fusione è fondamentale per progettare una protezione affidabile.",
    "body": "## The engineering question\n\nA fuse rated at 5 A experiences a transient that reaches 30 A. Does reaching that value trigger an irreversible countdown, or must the overcurrent remain high for a sufficient duration?\n\nIn my Electrical Engineering Stack Exchange answer of 29 September 2026, I explained that the response depends on the entire current waveform and on the thermal state of the fuse element, rather than on a simple current threshold. This article expands that explanation with a simplified physical model and a worked example.\n\n## A fuse has thermal memory, not a timer\n\nResistive heating generates instantaneous power P = I²R in the element. Part of this energy raises its temperature; another part escapes through its surroundings. If a brief overload ends while the element is still intact, the temperature may decrease towards its normal operating equilibrium instead of continuing to rise.\n\nAs an engineering approximation, a lumped thermal model can be written as:\n\nCth × dT/dt = I(t)² × R(T) − (T − Ta)/Rth\n\nHere Cth is an effective thermal capacitance in J/K, Rth is an effective thermal resistance in K/W, Ta is ambient temperature and R(T) is the electrical resistance. The model assumes a single representative temperature and simplified heat transfer; a real fuse has spatial temperature gradients and undergoes material changes during melting.\n\nThis explains why the starting temperature, pulse spacing, ambient temperature and mounting conditions matter.\n\n## What melting I²t actually describes\n\nThe quantity I²t is the integral of the square of current over time, in A²s. For an approximately constant resistance, multiplying it by that resistance gives the Joule energy in joules. It is not itself an energy measurement.\n\nFor sufficiently short, high-current events, relatively little heat escapes during the pulse, making I²t a useful approximation. The nominal pre-arcing or melting I²t in a datasheet is obtained under defined test conditions [1]. It is not a universal integration limit for an arbitrary current waveform.\n\nFor sustained overloads, use the appropriate time-current characteristic and the guaranteed limits in the product specification. Typical curves should not be confused with guaranteed opening times.\n\n## Worked example: Littelfuse 437 Series, 5 A\n\nThe manufacturer's 437 Series datasheet gives the 5 A version a nominal melting I²t of 2.3 A²s [2].\n\nConsider three hypothetical current pulses, all reaching 30 A:\n\n- Constant 30 A for 1 ms: I²t = 30² × 0.001 = 0.9 A²s.\n- A linear ramp from 0 to 30 A over 10 ms: I²t = 30² × 0.01 / 3 = 3 A²s.\n- Constant 30 A for 10 ms: I²t = 30² × 0.01 = 9 A²s.\n\nThe second and third waveforms have equal peak current and duration but very different I²t. The peak cannot be multiplied by the entire rise time as though it were present from the beginning.\n\nThe calculated values characterize the assumed waveforms before any interruption. They do not prove survival or failure for this fuse. In particular, the datasheet advises consulting Littelfuse for surges shorter than 1 ms. The nominal melting integral is not a guaranteed withstand threshold, and the short-pulse approximation may be inaccurate as duration increases.\n\nAn additional sanity check makes the limitation clear: at 5 A continuously, an unrestricted mathematical integral reaches 2.3 A²s in 92 ms. Yet the same datasheet specifies at least four hours at 100% rated current in its test conditions. Heat loss makes this apparent contradiction disappear. The manufacturer separately recommends continuous use at no more than 80% of rating, with temperature re-rating considered [2]. The rating is not a recommendation to operate continuously at the test current.\n\n## Melting is not necessarily complete interruption\n\nAfter the element melts, an arc may persist before current is fully interrupted. Total clearing I²t includes both the pre-arcing contribution and the contribution during the arc [3]. This distinction is especially important when coordinating protection for semiconductors or evaluating fault energy. A fuse with a suitable melting characteristic must also have adequate voltage rating and breaking capacity for the actual prospective fault current and circuit conditions.\n\n## Engineering checklist\n\n- Measure or estimate the full current waveform, including inrush, repetitive pulses and prospective faults.\n- Check normal operating current, ambient and mounting conditions against the manufacturer's re-rating guidance.\n- Use the relevant time-current curves and guaranteed limits for sustained overloads.\n- For repetitive transients, consult the manufacturer's pulse endurance guidance instead of assuming complete recovery after every event.\n- Verify voltage and interrupting ratings, and whether downstream components can withstand the expected total clearing energy and time.\n- Validate the selected protection under appropriate, controlled application test conditions.\n\nThe central lesson is that the fuse reacts to its thermal history. I²t and time-current curves are complementary tools, and neither replaces the manufacturer's qualified application limits.",
    "bodyIt": "## La domanda ingegneristica\n\nUn fusibile nominale da 5 A è attraversato da un transitorio che raggiunge 30 A. Il raggiungimento di quel valore avvia un conto alla rovescia irreversibile oppure la sovracorrente deve mantenersi sufficientemente elevata per un certo intervallo di tempo?\n\nNella mia risposta su Electrical Engineering Stack Exchange del 29 settembre 2026 ho spiegato che l'intervento dipende dall'intera forma d'onda della corrente e dallo stato termico dell'elemento fusibile, non da una semplice soglia di corrente. In questo articolo approfondisco quella spiegazione con un modello fisico semplificato e un esempio numerico.\n\n## Il fusibile ha una memoria termica, non un temporizzatore\n\nIl riscaldamento resistivo genera nell'elemento una potenza istantanea P = I²R. Parte dell'energia aumenta la sua temperatura, mentre un'altra parte viene dispersa verso l'ambiente. Se una breve sovracorrente termina quando l'elemento è ancora integro, la temperatura può diminuire verso l'equilibrio di funzionamento normale anziché continuare ad aumentare.\n\nCome approssimazione ingegneristica, un modello termico a parametri concentrati può essere scritto nella forma:\n\nCth × dT/dt = I(t)² × R(T) − (T − Ta)/Rth\n\nCth è una capacità termica equivalente espressa in J/K, Rth una resistenza termica equivalente in K/W, Ta la temperatura ambiente e R(T) la resistenza elettrica. Il modello assume un'unica temperatura rappresentativa e uno scambio termico semplificato; un fusibile reale presenta gradienti spaziali di temperatura e cambiamenti del materiale durante la fusione.\n\nQuesto chiarisce perché contano la temperatura iniziale, la distanza temporale tra gli impulsi, la temperatura ambiente e le condizioni di montaggio.\n\n## Che cosa rappresenta realmente l'I²t di fusione\n\nL'I²t è l'integrale del quadrato della corrente nel tempo, espresso in A²s. Se la resistenza è approssimativamente costante, moltiplicandolo per la resistenza si ottiene l'energia dissipata per effetto Joule in joule. L'I²t non è di per sé una misura di energia.\n\nDurante eventi sufficientemente brevi e intensi, il calore disperso durante l'impulso è relativamente limitato e l'I²t costituisce un'approssimazione utile. Il valore nominale di I²t di pre-arco, o di fusione, nel datasheet è ricavato in condizioni di prova definite [1]. Non è un limite universale di integrazione valido per qualsiasi forma d'onda.\n\nPer sovraccarichi prolungati occorre consultare la caratteristica tempo-corrente appropriata e i limiti garantiti nella specifica del componente. Le curve tipiche non devono essere confuse con tempi di apertura garantiti.\n\n## Esempio numerico: Littelfuse serie 437, 5 A\n\nIl datasheet della serie 437 riporta per la versione da 5 A un I²t nominale di fusione pari a 2,3 A²s [2].\n\nConsideriamo tre impulsi ipotetici che raggiungono tutti 30 A:\n\n- Corrente costante di 30 A per 1 ms: I²t = 30² × 0,001 = 0,9 A²s.\n- Rampa lineare da 0 a 30 A in 10 ms: I²t = 30² × 0,01 / 3 = 3 A²s.\n- Corrente costante di 30 A per 10 ms: I²t = 30² × 0,01 = 9 A²s.\n\nIl secondo e il terzo impulso hanno lo stesso picco e la stessa durata, ma valori di I²t molto diversi. Non è corretto moltiplicare il quadrato della corrente di picco per l'intero tempo di salita come se tale corrente fosse presente fin dall'inizio.\n\nI risultati descrivono le forme d'onda ipotizzate prima di un'eventuale interruzione. Non dimostrano che questo fusibile resista o intervenga. Il datasheet invita inoltre a consultare Littelfuse per transitori inferiori a 1 ms. L'integrale nominale di fusione non costituisce una soglia garantita di resistenza agli impulsi, e l'approssimazione per impulsi brevi può perdere accuratezza all'aumentare della durata.\n\nUn'ulteriore verifica evidenzia il limite del modello: a 5 A continui, integrando matematicamente senza limiti si raggiungono 2,3 A²s in 92 ms. Eppure lo stesso datasheet specifica una durata minima di quattro ore al 100% della corrente nominale nelle condizioni di prova. È la dispersione termica che risolve questa apparente contraddizione. Separatamente, il produttore raccomanda per il funzionamento continuo di non superare l'80% della corrente nominale, considerando la correzione in temperatura [2]. La corrente nominale non costituisce quindi una raccomandazione a lavorare continuamente alla corrente della prova.\n\n## La fusione non coincide necessariamente con l'interruzione completa\n\nDopo la fusione dell'elemento può permanere un arco prima che la corrente venga completamente interrotta. L'I²t totale di interruzione comprende sia il contributo precedente all'arco sia quello durante l'arco [3]. La distinzione è particolarmente importante nel coordinamento delle protezioni dei semiconduttori e nella valutazione dell'energia di guasto. Un fusibile con una caratteristica di fusione idonea deve anche avere tensione nominale e potere d'interruzione adeguati alla corrente di guasto presunta e alle condizioni del circuito.\n\n## Checklist progettuale\n\n- Misurare o stimare l'intera forma d'onda della corrente, inclusi spunti, impulsi ripetitivi e condizioni di guasto.\n- Verificare corrente di esercizio, temperatura ambiente e montaggio rispetto alle indicazioni di derating del produttore.\n- Consultare curve tempo-corrente e limiti garantiti per i sovraccarichi prolungati.\n- Per transitori ripetitivi, utilizzare i dati di resistenza agli impulsi del produttore, senza presumere un raffreddamento completo dopo ogni evento.\n- Verificare tensione nominale, potere d'interruzione e capacità dei componenti a valle di sopportare energia e durata previste del guasto fino all'interruzione completa.\n- Validare la protezione selezionata mediante prove applicative appropriate e controllate.\n\nIl punto fondamentale è che il fusibile risponde alla propria storia termica. I²t e curve tempo-corrente sono strumenti complementari e nessuno dei due sostituisce i limiti applicativi qualificati dal produttore.",
    "date": "2026-09-29",
    "cover": "",
    "coverAlt": "",
    "refs": [
      {
        "label": "[1] Littelfuse — Fuseology Selection Guide",
        "url": "https://www.littelfuse.com/assetdocs/fuseology-selection-guide?assetguid=e0a12d55-c89a-4e06-94e0-9fe3281f889f"
      },
      {
        "label": "[2] Littelfuse — 437 Series fuse datasheet, revision 13 May 2025",
        "url": "https://www.littelfuse.com/assetdocs/littelfuse_fuse_437_datasheet?assetguid=7efbf979-42bb-4da1-b7b4-e1ec5d2b3789"
      },
      {
        "label": "[3] Littelfuse — xEV Fuseology application guide",
        "url": "https://www.littelfuse.com/assetdocs/littelfuse-xev-fuseology-application-guide?assetguid=268e3a78-4888-4df1-97f0-41ecebb70b03"
      }
    ],
    "id": 772274
  },
  {
    "slug": "tvs-vs-snubber",
    "articlePath": "articles/article-tvs-vs-snubber.html",
    "source": "stack",
    "category": "Power Electronics",
    "tags": [
      "MOSFET",
      "TVS",
      "Snubber"
    ],
    "url": "https://electronics.stackexchange.com/a/760318",
    "title": "TVS diodes vs. snubber circuits: protecting power MOSFETs",
    "titleIt": "Diodi TVS o snubber: proteggere i MOSFET di potenza",
    "excerpt": "Why clamping a voltage spike is not the same as damping a ringing waveform.",
    "excerptIt": "Perché limitare un picco di tensione non equivale a smorzare un’oscillazione.",
    "body": "## The engineering problem\nWhen a MOSFET switches rapidly, parasitic inductance and capacitance can produce overshoot and ringing at the switching node. The issue is not only the maximum drain-source voltage: repeated ringing can also increase electromagnetic emissions.\n## Clamping versus damping\nA TVS diode limits voltage when it enters avalanche. An RC snubber, instead, provides a dissipative path that can reduce oscillation. An RCD network can also redirect energy in certain converter topologies. Their effects are different, so a TVS is not automatically a replacement for a snubber.\n## Estimate the energy and measure\nAs an illustrative estimate, 20 nH carrying 10 A stores E = ½LI² = 1 µJ. If all of that energy were dissipated by a clamp at 100 kHz, the average loss would be 0.1 W. This simplified estimate excludes other sources of energy and does not establish a safe operating point.\n- Measure the switch-node voltage with an appropriate probe and a short ground connection.\n- Reduce high-current loop inductance first.\n- Evaluate damping, switching losses and the MOSFET voltage margin.\n- Check peak and repetitive pulse ratings, temperature and average dissipation of any clamp.\n## Conclusion\nA TVS can be suitable for repetitive operation only when the actual waveform and thermal conditions are covered by its ratings. Treat damping and limiting peak voltage as separate requirements, then validate the selected solution on hardware.",
    "bodyIt": "## Il problema ingegneristico\nQuando un MOSFET commuta rapidamente, le induttanze e capacità parassite possono produrre sovratensioni e oscillazioni sul nodo di commutazione. Oltre al limite di tensione drain-source, le oscillazioni ripetute possono contribuire alle emissioni elettromagnetiche.\n## Limitazione e smorzamento\nIl TVS limita la tensione entrando in valanga. Uno snubber RC offre invece un percorso dissipativo che può ridurre le oscillazioni. Una rete RCD può reindirizzare l’energia in alcune topologie. Le funzioni non sono equivalenti: un TVS non sostituisce automaticamente lo snubber.\n## Stimare l’energia e misurare\nCome esempio puramente indicativo, 20 nH percorsi da 10 A immagazzinano E = ½LI² = 1 µJ. Se tutta questa energia venisse dissipata dal clamp a 100 kHz, la perdita media sarebbe 0,1 W. La stima semplificata non considera altre sorgenti di energia e non dimostra l’idoneità di un componente.\n- Misurare il nodo switching con una sonda adeguata e un collegamento di massa corto.\n- Ridurre in primo luogo l’induttanza dei loop di corrente.\n- Valutare smorzamento, perdite e margine di tensione del MOSFET.\n- Verificare limiti impulsivi e ripetitivi, temperatura e dissipazione media del clamp.\n## Conclusioni\nUn TVS può operare ripetutamente solo se la forma d’onda e le condizioni termiche rientrano nei suoi limiti. Smorzamento e limitazione del picco sono requisiti distinti da validare sul prototipo.",
    "date": "2025-11-06",
    "cover": "",
    "coverAlt": "",
    "refs": [
      {
        "label": "Texas Instruments SLVA955 – Optimizing the Radiated EMI of TPS61178EVM (RC snubber example)",
        "url": "https://www.ti.com/lit/an/slva955/slva955.pdf"
      }
    ],
    "id": 760318
  },
  {
    "slug": "pptc-design-limits",
    "articlePath": "articles/article-pptc-design-limits.html",
    "source": "stack",
    "category": "Circuit Protection",
    "tags": [
      "PPTC",
      "Fuses",
      "Reliability"
    ],
    "url": "https://electronics.stackexchange.com/a/765300",
    "title": "Understanding PPTC resettable fuses and their design limits",
    "titleIt": "Fusibili ripristinabili PPTC: principi e limiti progettuali",
    "excerpt": "Why high voltage and high hold current are difficult to combine, and what to verify before selecting protection.",
    "excerptIt": "Perché è difficile combinare tensione e corrente di mantenimento elevate e cosa verificare nella scelta della protezione.",
    "body": "## How a PPTC behaves\nA polymer positive-temperature-coefficient device changes from a relatively low resistance to a much higher resistance as it heats. Unlike an opened mechanical contact, it continues to conduct a residual current in its high-resistance state.\n## The voltage/current trade-off\nLow loss during normal operation favours a small cold resistance. Protection at high DC voltage also requires the device to withstand the electrical and thermal stresses of a fault. These simultaneous demands help explain why a 60–70 V, 5 A hold-current combination is uncommon.\n## Selection checklist\n- Start with the maximum working voltage, including foreseeable transients.\n- Derate hold current for the actual ambient temperature and mounting conditions.\n- Compare available fault current with the manufacturer's maximum fault-current rating; check time-to-trip curves.\n- Evaluate post-trip dissipation, recovery behaviour and residual current.\n## Alternatives\nFor high-energy DC systems, a correctly rated one-shot fuse, DC circuit breaker or electronic current-limiting switch may be a better fit. Electronic protection is not automatically a substitute for the required independent fault protection.\n## Conclusion\nChoose the device from the complete fault scenario, not the normal current alone. Use the actual datasheet limits and validate coordination with upstream protection.",
    "bodyIt": "## Come si comporta un PPTC\nUn dispositivo polimerico a coefficiente di temperatura positivo passa da una resistenza relativamente bassa a una molto più elevata riscaldandosi. Diversamente da un contatto meccanico aperto, nello stato ad alta resistenza continua a condurre una corrente residua.\n## Il compromesso tensione-corrente\nPer ridurre le perdite durante il funzionamento normale serve una resistenza a freddo contenuta. La protezione ad alta tensione continua richiede anche di sopportare lo stress elettrico e termico del guasto. Queste esigenze aiutano a spiegare perché una combinazione di 60–70 V e 5 A di hold current sia poco comune.\n## Checklist di selezione\n- Partire dalla massima tensione di lavoro, inclusi i transitori prevedibili.\n- Considerare il derating della corrente di mantenimento alla temperatura e alle condizioni di montaggio reali.\n- Confrontare la corrente di guasto disponibile con il massimo dichiarato dal produttore e verificare le curve di intervento.\n- Valutare dissipazione dopo l’intervento, recupero e corrente residua.\n## Alternative\nPer circuiti DC ad alta energia, un fusibile monouso, un interruttore DC o un limitatore elettronico opportunamente dimensionati possono essere preferibili. Una protezione elettronica non sostituisce automaticamente un’eventuale protezione indipendente richiesta.\n## Conclusioni\nLa scelta deve partire dallo scenario di guasto completo, non dalla sola corrente nominale. Verificare i limiti del datasheet e il coordinamento con le protezioni a monte.",
    "date": "2026-02-03",
    "cover": "",
    "coverAlt": "",
    "refs": [
      {
        "label": "Littelfuse – PolySwitch 1206L datasheet (parameter definitions)",
        "url": "https://www.littelfuse.com/assetdocs/resettable-ptcs-1206l-datasheet?assetguid=2b6a1515-d4ee-4c83-8bd4-152b4901b8f5"
      }
    ],
    "id": 765300
  },
  {
    "slug": "multi-bldc-control",
    "articlePath": "articles/article-multi-bldc-control.html",
    "source": "stack",
    "category": "Motor Control",
    "tags": [
      "BLDC",
      "Inverter",
      "Robotics"
    ],
    "url": "https://electronics.stackexchange.com/a/766435",
    "title": "Can multiple BLDC motors share one inverter?",
    "titleIt": "Più motori BLDC possono condividere un solo inverter?",
    "excerpt": "Why a common DC supply differs from a common three-phase output.",
    "excerptIt": "Perché condividere un’alimentazione DC è diverso dal condividere un’uscita trifase.",
    "body": "## The engineering problem\nA vehicle with several driven axles may use multiple brushless motors. Sharing a DC power supply is a reasonable starting concept, but connecting independent motors in parallel to the output of one inverter raises a different control problem.\n## Why independent rotor positions matter\nA BLDC motor requires commutation coordinated with the electrical angle of its rotor. Different mechanical loads can cause rotor angles and speeds to differ. A single three-phase output cannot independently select a suitable current vector for each motor.\n## Practical architecture\nFor independently loaded BLDC motors, a shared DC bus with an inverter and current control dedicated to each motor is usually the straightforward architecture. A supervisory controller can distribute torque or speed commands and coordinate traction.\n- Size the DC supply and bus for simultaneous loads and regeneration.\n- Provide independent current sensing and suitable protection.\n- Decide how speed differences and loss of traction are detected.\n- Validate the behaviour during start-up, stopping and faults.\n## Exceptions and conclusion\nSpecial mechanically synchronized systems or deliberately engineered multi-motor drives require separate analysis; they should not be assumed equivalent to independent motors. For a typical multi-axle vehicle, sharing the supply while controlling each motor separately avoids the commutation conflict.",
    "bodyIt": "## Il problema ingegneristico\nUn veicolo con più assi motorizzati può impiegare diversi motori brushless. Condividere l’alimentazione in continua è un concetto ragionevole, ma collegare motori indipendenti in parallelo all’uscita di un unico inverter pone un problema di controllo differente.\n## Perché conta la posizione dei rotori\nUn BLDC richiede una commutazione coordinata con l’angolo elettrico del rotore. Carichi meccanici differenti possono far divergere angoli e velocità. Una sola uscita trifase non può selezionare indipendentemente il vettore di corrente opportuno per ciascun motore.\n## Architettura pratica\nPer motori BLDC soggetti a carichi indipendenti, un bus DC comune con inverter e controllo di corrente dedicati a ciascun motore è generalmente la soluzione più diretta. Un supervisore può distribuire riferimenti di coppia o velocità e coordinare la trazione.\n- Dimensionare alimentazione e bus per carichi simultanei e rigenerazione.\n- Prevedere misure di corrente indipendenti e protezioni adeguate.\n- Stabilire come rilevare differenze di velocità e perdita di aderenza.\n- Validare il comportamento in avviamento, arresto e guasto.\n## Eccezioni e conclusioni\nSistemi sincronizzati meccanicamente o azionamenti multimotore progettati appositamente richiedono un’analisi distinta. In un tipico veicolo multi-asse, condividere l’alimentazione controllando separatamente i motori evita il conflitto di commutazione.",
    "date": "2026-03-02",
    "cover": "",
    "coverAlt": "",
    "refs": [
      {
        "label": "Microchip AN885 – Brushless DC (BLDC) Motor Fundamentals",
        "url": "https://www.microchip.com/en-us/application-notes/an885"
      }
    ],
    "id": 766435
  },
  {
    "slug": "ai-hardware",
    "articlePath": "articles/article-ai-hardware.html",
    "source": "linkedin",
    "category": "Electronics",
    "tags": [
      "AI",
      "Semiconductors",
      "PCB design"
    ],
    "url": "https://it.linkedin.com/posts/amedeodeseta_electronics-embeddedsystems-semiconductors-activity-7490085652965883904-Jgoh",
    "title": "AI and the renewed importance of hardware",
    "titleIt": "L’intelligenza artificiale riporta l’hardware al centro",
    "excerpt": "Why memory, power delivery, thermal performance and PCB design matter to AI systems.",
    "excerptIt": "Perché memoria, alimentazione, prestazioni termiche e PCB contano nei sistemi AI.",
    "body": "## Beyond the algorithm\nAI is often discussed in terms of models and software. Yet an algorithm needs hardware to move data, perform computations and dissipate the resulting heat. Those constraints can determine the size, energy use and reliability of a product.\n## Implications for embedded engineering\nMemory bandwidth, power integrity, signal integrity and thermal management interact: increasing compute performance may require changes to the power architecture and board layout. Advanced semiconductor packaging adds further constraints.\n## Engineering takeaways\n- Evaluate throughput and energy consumption together.\n- Treat memory movement and interconnects as system constraints.\n- Investigate thermal limits before freezing the mechanical and electrical design.\n- Consider manufacturability and reliability as part of the performance budget.\n## Conclusion\nBetter AI software and better electronics are complementary. The challenge for hardware designers is to turn performance requirements into reliable, efficient physical systems.",
    "bodyIt": "## Oltre l’algoritmo\nQuando si parla di AI, l’attenzione si concentra spesso su modelli e software. L’algoritmo necessita però di hardware per trasferire dati, svolgere calcoli e dissipare il calore prodotto. Questi vincoli possono determinare dimensioni, consumi e affidabilità del prodotto.\n## Implicazioni per l’elettronica embedded\nBanda di memoria, power integrity, signal integrity e gestione termica interagiscono: incrementare le prestazioni di calcolo può richiedere modifiche all’architettura di alimentazione e al PCB. Il packaging avanzato aggiunge ulteriori vincoli.\n## Implicazioni progettuali\n- Valutare insieme throughput e consumo energetico.\n- Considerare il trasferimento dei dati e le interconnessioni come vincoli di sistema.\n- Analizzare i limiti termici prima di congelare il progetto meccanico ed elettrico.\n- Includere producibilità e affidabilità nel bilancio delle prestazioni.\n## Conclusioni\nSoftware AI ed elettronica migliori sono complementari. Per i progettisti hardware, la sfida è trasformare i requisiti prestazionali in sistemi fisici affidabili ed efficienti.",
    "date": "",
    "cover": "",
    "coverAlt": "",
    "refs": []
  }
];
window.LINKEDIN_POSTS=window.BLOG_ARTICLES.filter(a=>a.source==="linkedin");
