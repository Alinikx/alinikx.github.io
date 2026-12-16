/* Editorial articles. Update using Blog Editor. */
window.BLOG_ARTICLES = [
  {
    "slug": "ai-agents-neuromorphic-chip-design",
    "articlePath": "articles/article-ai-agents-neuromorphic-chip-design.html",
    "source": "linkedin",
    "category": "Semiconductors",
    "tags": [
      "AI-assisted EDA",
      "Neuromorphic Computing",
      "RISC-V",
      "ASIC Design",
      "Edge AI",
      "Hardware Verification"
    ],
    "url": "https://www.linkedin.com/posts/amedeodeseta_electronicsengineering-embeddedsystems-artificialintelligence-share-7538901262356901888-0elQ/",
    "title": "When AI helps design silicon: neuromorphic chips and the future of hardware engineering",
    "titleIt": "Quando l’AI aiuta a progettare il silicio: chip neuromorfici e il futuro dell’hardware engineering",
    "excerpt": "A neuromorphic chip designed with AI agents illustrates how automated verification could transform the engineering workflow. The real challenge is turning faster iterations into reliable, measurable hardware.",
    "excerptIt": "Un chip neuromorfico progettato con il supporto di agenti AI mostra come la verifica automatizzata possa trasformare il lavoro dell’ingegnere. La vera sfida è tradurre iterazioni più rapide in hardware affidabile e misurabile.",
    "body": "## From a LinkedIn observation to an engineering question\n\nArtificial intelligence is not only a workload for specialised hardware: it can also help engineers develop that hardware. In my original LinkedIn post, I discussed a project from Eindhoven University of Technology (TU/e) and the opportunity to explore more design alternatives without removing human expertise from the process.\n\n## What the TU/e project demonstrates\n\nThe university reported a system-on-chip integrating an RV32I processor and an asynchronous accelerator for spiking neural networks (SNNs), targeting IHP's 130 nm SG13S process. Its AI-assisted workflow can repeat chip-level verification following a modification in under three hours. The design passed DRC, LVS and gate-level timing simulations at three corners; at the time of the announcement, no physical chip had been fabricated [1].\n\nThis is a result about the design and verification cycle, not measured chip performance or proof that a complete ASIC can be developed in three hours.\n\n## Why this architecture is interesting\n\nFrom an engineering perspective, an architecture pairing a conventional processor with an event-driven accelerator can separate control tasks from specialised computation. RV32I provides a standard 32-bit integer instruction set [2]; the accelerator can process spike events rather than treating every input as a dense, continuously updated numerical array.\n\nSuch an approach is particularly interesting when input activity is sparse, as may occur with event-based sensors. However, energy savings are conditional: memory accesses, event communication, leakage, conversion circuitry and workload density all affect the total energy budget. A mature process node such as SG13S [3] is a design constraint, not in itself evidence of low power or competitive performance.\n\n## The real opportunity: shortening the feedback loop\n\nAn agent could propose an RTL change, launch a regression, inspect failures and compare alternatives against timing, area and functional requirements. Traditional EDA tools would still produce the evidence, and an engineer would still decide whether the change is acceptable.\n\nIn particular, I would want to distinguish:\n\n- DRC: compliance of physical geometries with the selected manufacturing rules.\n- LVS: consistency between the extracted layout connectivity and the intended circuit.\n- Functional and timing verification: evidence that the implementation behaves as required under the tested conditions.\n\nA passing check is only as meaningful as its coverage and assumptions. An agent should not be allowed to weaken a constraint, remove a failing test or silently change an acceptance criterion to obtain a successful result.\n\n## What should be measured next?\n\nBeyond the announced results, my proposed evaluation would compare identical design tasks with and without AI assistance, tracking engineer-hours, wall-clock time, compute cost, regression coverage and the number of defects escaping review. Once silicon is available, energy per inference, end-to-end latency and classification quality should be measured at representative workloads and compared against an appropriate conventional implementation.\n\nFor robotics and embedded systems, the ability to process sensor data locally is promising, but deterministic response times, fault behaviour and system-level power consumption must also be assessed. These are engineering considerations, not demonstrated application results of this chip.\n\n## The evolving role of the hardware engineer\n\nThe central question is not whether AI can produce RTL faster. It is whether it can help us investigate a wider design space while keeping the evidence reproducible, requirements traceable and responsibility for design decisions explicit.\n\nAI may change how engineers spend their time. It does not eliminate the need to understand the physical system or to validate the final product.",
    "bodyIt": "## Dal post LinkedIn alla domanda ingegneristica\n\nL’intelligenza artificiale non è soltanto un carico computazionale per hardware specializzato: può anche aiutare gli ingegneri a sviluppare quello stesso hardware. Nel mio post originale su LinkedIn ho discusso un progetto dell’Eindhoven University of Technology (TU/e) e la possibilità di esplorare più alternative progettuali senza eliminare il contributo dell’esperto.\n\n## Che cosa dimostra il progetto della TU/e\n\nL’università ha presentato un system-on-chip che integra un processore RV32I e un acceleratore asincrono per reti neurali a impulsi (Spiking Neural Networks, SNN), destinato al processo SG13S di IHP a 130 nm. Il flusso assistito dall’AI consente di ripetere la verifica del chip dopo una modifica in meno di tre ore. Il progetto ha superato DRC, LVS e simulazioni temporali a livello di porte su tre corner; al momento dell’annuncio non era ancora stato fabbricato [1].\n\nÈ un risultato relativo al ciclo di progettazione e verifica, non una misura delle prestazioni del chip né la dimostrazione che si possa sviluppare un ASIC completo in tre ore.\n\n## Perché questa architettura è interessante\n\nDal punto di vista ingegneristico, affiancare un processore convenzionale a un acceleratore event-driven permette di separare i compiti di controllo da quelli di elaborazione specializzata. RV32I definisce un set di istruzioni intere standard a 32 bit [2]; l’acceleratore può elaborare eventi impulsivi anziché trattare ogni ingresso come un insieme di valori numerici densi e continuamente aggiornati.\n\nQuesto approccio è particolarmente interessante quando gli eventi in ingresso sono sporadici, come può accadere con i sensori event-based. Tuttavia, il risparmio energetico è condizionato dagli accessi alla memoria, dalla comunicazione degli eventi, dalle correnti di leakage, dai circuiti di conversione e dalla densità del carico computazionale. Un processo maturo come SG13S [3] costituisce un vincolo progettuale, ma non dimostra da solo bassi consumi o prestazioni competitive.\n\n## La vera opportunità: accorciare il ciclo di verifica\n\nUn agente potrebbe proporre una modifica RTL, avviare i test di regressione, analizzare gli errori e confrontare diverse alternative rispetto ai requisiti funzionali, temporali e di area. Gli strumenti EDA tradizionali continuerebbero a produrre le evidenze e all’ingegnere spetterebbe ancora la decisione di accettare o meno la modifica.\n\nIn particolare, distinguerei:\n\n- DRC: conformità delle geometrie fisiche alle regole del processo produttivo selezionato.\n- LVS: coerenza tra la connettività estratta dal layout e quella del circuito previsto.\n- Verifiche funzionali e temporali: evidenze che l’implementazione rispetti i requisiti nelle condizioni esaminate.\n\nIl superamento di un controllo ha valore soltanto in relazione alla copertura e alle ipotesi adottate. Un agente non dovrebbe poter indebolire un vincolo, eliminare un test fallito o modificare silenziosamente un criterio di accettazione per ottenere un esito positivo.\n\n## Che cosa bisognerebbe misurare ora?\n\nCome approfondimento rispetto ai risultati annunciati, proporrei un confronto tra attività progettuali identiche, svolte con e senza assistenza AI, misurando ore di lavoro umano, tempo complessivo, costo computazionale, copertura delle regressioni e difetti sfuggiti alla revisione. Quando sarà disponibile il silicio, andrebbero inoltre misurate energia per inferenza, latenza end-to-end e qualità della classificazione su carichi rappresentativi, confrontandole con un’implementazione convenzionale appropriata.\n\nPer robotica e sistemi embedded, l’elaborazione locale dei segnali dei sensori è promettente, ma occorre valutare anche determinismo temporale, comportamento in caso di guasto e consumi a livello di sistema. Si tratta di considerazioni progettuali, non di risultati applicativi già dimostrati su questo chip.\n\n## Come cambia il ruolo dell’hardware engineer?\n\nLa questione centrale non è se l’AI possa produrre codice RTL più rapidamente. È se possa aiutarci a esplorare uno spazio progettuale più ampio mantenendo riproducibili le evidenze, tracciabili i requisiti ed esplicite le responsabilità delle scelte.\n\nL’AI può cambiare il modo in cui l’ingegnere impiega il proprio tempo. Non elimina la necessità di comprendere il sistema fisico né quella di validare il prodotto finale.",
    "date": "2026-12-16",
    "cover": "",
    "coverAlt": "",
    "refs": [
      {
        "label": "[1] TU/e — University announcement, 10 December 2026 (published by Tech Xplore)",
        "url": "https://techxplore.com/news/2026-12-ai-agents-supercomputer-generation-chips.html"
      },
      {
        "label": "[2] RISC-V International — RV32I Base Integer Instruction Set",
        "url": "https://docs.riscv.org/reference/isa/unpriv/rv32"
      },
      {
        "label": "[3] IHP — SG13S process, official PDK documentation",
        "url": "https://ihp-open-pdk-docs.readthedocs.io/en/main/process_specs/01_general.html"
      }
    ]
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
