/* Editorial articles. Update using Blog Editor. */
window.BLOG_ARTICLES = [
  {
    "slug": "cmp-trench-mosfet-gate-oxide-reliability",
    "articlePath": "articles/article-cmp-trench-mosfet-gate-oxide-reliability.html",
    "source": "linkedin",
    "category": "Semiconductors",
    "tags": [
      "Power Electronics",
      "MOSFET",
      "CMP",
      "Gate Oxide",
      "Semiconductor Manufacturing",
      "Reliability Engineering"
    ],
    "url": "https://www.linkedin.com/posts/amedeodeseta_powerelectronics-semiconductors-mosfet-share-7523050174273982464-8E5i/",
    "title": "From wafer polishing to power MOSFET reliability: why CMP selectivity matters",
    "titleIt": "Dalla lucidatura del wafer all’affidabilità dei MOSFET di potenza: perché conta la selettività della CMP",
    "excerpt": "Selective polysilicon polishing is a manufacturing challenge that connects surface quality, gate dielectric integrity and device qualification. What should power electronics engineers look for beyond the headline datasheet figures?",
    "excerptIt": "La lucidatura selettiva del polisilicio è una sfida produttiva che collega qualità superficiale, integrità del dielettrico di gate e qualifica dei dispositivi. Che cosa dovrebbe valutare il progettista di elettronica di potenza oltre ai principali parametri di datasheet?",
    "body": "## From the wafer to the switching circuit\n\nWhen selecting a power MOSFET, we usually compare electrical ratings, on-resistance, gate charge and switching losses. Yet these values describe the result of a manufacturing process, not the process itself. My original LinkedIn contribution focused on how chemical mechanical polishing (CMP) can contribute to consistent trench MOSFET production.\n\n## What was announced\n\nOn 2 November 2026, materials supplier Ace nanochem announced three new semiconductor processing solutions, including a polishing slurry intended to remove polysilicon in power trench MOSFET production while limiting damage to the gate dielectric. The other solutions concern post-polishing wafer treatment and glass-via processing for packaging [1]. The announcement establishes the intended applications, but provides no numerical selectivity, defect-density, yield or oxide-lifetime results demonstrating the benefits.\n\n## How CMP works in a trench structure\n\nA typical vertical silicon trench MOSFET uses etched grooves containing an insulated gate electrode. In manufacturing sequences that use polysilicon fill and CMP, excess material must be removed without excessive loss of neighbouring or stopping layers. Exact process stacks and gate configurations differ between device technologies.\n\nCMP uses both chemical surface reactions and mechanical interaction with a polishing pad and slurry. The challenge is to balance removal rate with topography and surface integrity. A useful distinction is between dishing, in which the filled feature becomes recessed relative to its surroundings, and erosion, in which the surrounding patterned region loses height.\n\n## Selectivity is necessary, but not sufficient\n\nSelectivity can be expressed as S = Rpoly / Roxide, where the two removal rates are measured under the same polishing conditions. As a purely illustrative calculation, suppose the polysilicon rate is 200 nm/min and the oxide rate is 10 nm/min. The ratio is 20:1. An extra 30 seconds of polishing would remove approximately 5 nm from an exposed oxide surface if its removal rate were constant.\n\nThese are hypothetical values, not measurements of the announced slurry. Nor does blanket-wafer selectivity predict the thickness lost at every point inside an actual trench: endpoint detection, local pressure, pattern density, pad deformation and geometry influence the result. Experimental work on polysilicon-filled trenches has shown that the recess can depend substantially on the trench opening and polish-stop configuration [2]. That study concerns test structures, not this new commercial formulation.\n\n## What the gate oxide means for reliability\n\nA local defect or thinning of an electrically active gate dielectric can increase the local electrical field under bias and contribute to leakage or premature dielectric breakdown. However, the precise relationship between a polishing step and oxide reliability depends on which surfaces are exposed, the subsequent processing sequence and the nature of the defects.\n\nAn improved slurry does not automatically imply a lower on-resistance, a smaller gate charge or a longer device lifetime. These claims require electrical characterization and appropriate accelerated reliability testing.\n\n## Practical qualification for power electronics\n\nAs an engineering extension of the original post, I would ask a manufacturer for the following evidence when qualifying a MOSFET family:\n\n- Gate leakage and threshold-voltage distributions under specified test conditions.\n- Statistical distributions of on-resistance and gate charge across production lots.\n- Gate dielectric reliability data, including high-temperature gate bias and time-dependent dielectric breakdown where available.\n- Failure analysis and process-change qualification information for the exact technology being considered.\n\nThe circuit must also respect the device's gate voltage ratings. Ringing and drain-to-gate capacitive coupling can generate electrical stress even when the nominal driver voltage looks acceptable [3]. Measure VGS at the device terminals under representative switching conditions and validate the gate drive with the intended PCB layout. A well-controlled manufacturing process cannot compensate for excessive electrical stress in the application.\n\n## Conclusion\n\nThe interesting promise of selective CMP is tighter control of the manufacturing window. From a system designer's perspective, the goal is not simply to use a device made with a newer process, but to obtain reliable and reproducible behaviour supported by statistical evidence. Until comparative data are available, improved device performance remains a hypothesis rather than a proven outcome of the new slurry.",
    "bodyIt": "## Dal wafer al circuito di commutazione\n\nNella scelta di un MOSFET di potenza confrontiamo generalmente i limiti elettrici, la resistenza in conduzione, la carica di gate e le perdite di commutazione. Questi valori, però, descrivono il risultato di un processo produttivo, non il processo stesso. Nel mio contributo originale su LinkedIn ho approfondito come la lucidatura chimico-meccanica (CMP) possa contribuire alla ripetibilità della produzione dei trench MOSFET.\n\n## Che cosa è stato annunciato\n\nIl 2 novembre 2026 il produttore di materiali Ace nanochem ha annunciato tre nuove soluzioni per i processi dei semiconduttori, fra cui una sospensione abrasiva destinata alla rimozione del polisilicio nella produzione dei trench MOSFET, con l’obiettivo di limitare i danni al dielettrico di gate. Le altre soluzioni riguardano il trattamento del wafer dopo la lucidatura e la lavorazione delle interconnessioni attraverso il vetro per il packaging [1]. Il comunicato descrive le applicazioni previste, ma non riporta dati numerici di selettività, densità dei difetti, resa produttiva o durata dell’ossido che dimostrino i benefici.\n\n## Come funziona la CMP in una struttura trench\n\nUn tipico MOSFET verticale in silicio con struttura trench utilizza cavità incise che contengono un elettrodo di gate isolato. Nelle sequenze produttive che impiegano riempimento in polisilicio e CMP, il materiale in eccesso deve essere eliminato senza rimuovere eccessivamente gli strati adiacenti o di arresto. La successione degli strati e la configurazione del gate variano a seconda della tecnologia del dispositivo.\n\nLa CMP combina reazioni chimiche superficiali e interazione meccanica con un tampone di lucidatura e una sospensione abrasiva. La difficoltà è bilanciare velocità di rimozione, topografia e integrità superficiale. È utile distinguere il dishing, cioè la formazione di una depressione nella struttura riempita rispetto alla superficie circostante, dall’erosion, che comporta una perdita di altezza della regione strutturata circostante.\n\n## La selettività è necessaria, ma non sufficiente\n\nLa selettività può essere espressa come S = Rpoly / Roxide, dove le due velocità di rimozione sono misurate nelle stesse condizioni di lucidatura. A titolo puramente illustrativo, ipotizziamo una velocità di rimozione del polisilicio pari a 200 nm/min e dell’ossido pari a 10 nm/min. Il rapporto è 20:1. Prolungando la lucidatura di 30 secondi, si rimuoverebbero circa 5 nm da una superficie di ossido esposta, ipotizzando una velocità di rimozione costante.\n\nQuesti valori sono ipotetici e non rappresentano misure della nuova sospensione abrasiva. Inoltre, la selettività misurata su superfici uniformi non consente di prevedere lo spessore rimosso in ogni punto di una struttura reale: rilevamento del punto finale, pressione locale, densità delle geometrie, deformazione del tampone e dimensioni delle strutture influenzano il risultato. Una ricerca sperimentale su trench riempiti di polisilicio ha mostrato che la profondità della depressione può dipendere significativamente dall’apertura del trench e dalla configurazione dello strato di arresto della lucidatura [2]. Lo studio riguarda strutture di test, non questa nuova formulazione commerciale.\n\n## Il ruolo dell’ossido di gate nell’affidabilità\n\nUn difetto o un assottigliamento locale del dielettrico di gate elettricamente attivo può aumentare il campo elettrico locale in polarizzazione e contribuire a fenomeni di perdita o rottura dielettrica prematura. Il collegamento preciso tra lucidatura e affidabilità dell’ossido dipende tuttavia dalle superfici esposte, dalla successiva sequenza di lavorazione e dalla natura dei difetti.\n\nUna sospensione abrasiva migliorata non implica automaticamente una minore RDS(on), una minore carica di gate o una maggiore durata del dispositivo. Per dimostrarlo occorrono caratterizzazioni elettriche e prove di affidabilità accelerate appropriate.\n\n## Qualifica pratica per l’elettronica di potenza\n\nCome approfondimento ingegneristico rispetto al post originale, durante la qualifica di una famiglia di MOSFET chiederei al produttore le seguenti evidenze:\n\n- Distribuzioni delle correnti di perdita di gate e delle tensioni di soglia, in condizioni di misura specificate.\n- Distribuzioni statistiche di resistenza in conduzione e carica di gate tra lotti produttivi.\n- Dati di affidabilità del dielettrico, comprese prove di polarizzazione del gate ad alta temperatura e rottura dielettrica dipendente dal tempo, quando disponibili.\n- Analisi dei guasti e informazioni sulla qualifica delle modifiche di processo per la specifica tecnologia considerata.\n\nAnche il circuito deve rispettare i limiti di tensione di gate del componente. Oscillazioni e accoppiamento capacitivo tra drain e gate possono generare sollecitazioni elettriche anche quando la tensione nominale del driver appare corretta [3]. È opportuno misurare VGS ai terminali del dispositivo nelle condizioni di commutazione rappresentative e validare il pilotaggio con il layout PCB previsto. Un buon controllo del processo produttivo non può compensare sollecitazioni elettriche eccessive nell’applicazione.\n\n## Conclusioni\n\nLa prospettiva interessante della CMP selettiva è un controllo più preciso della finestra di processo. Dal punto di vista del progettista, l’obiettivo non è semplicemente utilizzare un componente prodotto con un processo più recente, ma ottenere un comportamento affidabile e ripetibile, supportato da evidenze statistiche. In assenza di dati comparativi, il miglioramento delle prestazioni del dispositivo resta un’ipotesi e non un risultato dimostrato della nuova sospensione abrasiva.",
    "date": "2026-11-02",
    "cover": "",
    "coverAlt": "",
    "refs": [
      {
        "label": "[1] Ace nanochem — Original company announcement, 2 November 2026",
        "url": "https://www.prnewswire.com/apac/news-releases/ace-nanochem-develops-three-new-semiconductor-materials-for-power-devices-and-advanced-packaging-302914782.html"
      },
      {
        "label": "[2] Fang et al. — Control of Polysilicon Surface Topography in a High Selectivity Chemical Mechanical Polishing Process, J. Electrochem. Soc. (1999)",
        "url": "https://iopscience.iop.org/article/10.1149/1.1391738"
      },
      {
        "label": "[3] Infineon — Gate drive for power MOSFETs in switching applications, application note",
        "url": "https://www.infineon.com/assets/row/public/documents/24/42/infineon-gate-drive-for-power-mosfets-in-switchtin-applications-applicationnotes-en.pdf"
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
