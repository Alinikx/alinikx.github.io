/* Editorial articles. Update using Blog Editor. */
window.BLOG_ARTICLES = [
  {
    "slug": "on-chip-silicon-thermoelectric-energy-harvesting",
    "articlePath": "articles/article-on-chip-silicon-thermoelectric-energy-harvesting.html",
    "source": "linkedin",
    "category": "Semiconductors",
    "tags": [
      "Thermoelectricity",
      "Energy Harvesting",
      "Silicon Nanobeams",
      "Microelectronics",
      "MEMS",
      "Embedded Systems",
      "Research"
    ],
    "url": "https://www.linkedin.com/feed/update/urn:li:activity:7525459663446925312/",
    "title": "Harvesting waste heat on-chip: silicon nanobeams for thermoelectric energy conversion",
    "titleIt": "Recuperare il calore direttamente sul chip: nanostrutture di silicio per la conversione termoelettrica",
    "excerpt": "A research project rooted in my master's thesis investigated how nanostructured silicon can turn a local temperature difference into electricity. The experimental results reveal both the promise and the engineering constraints of miniaturised energy harvesting.",
    "excerptIt": "Una ricerca nata dalla mia tesi magistrale ha studiato come il silicio nanostrutturato possa convertire una differenza locale di temperatura in elettricità. I risultati sperimentali mostrano le potenzialità e i vincoli progettuali dell’energy harvesting miniaturizzato.",
    "body": "## From my master's thesis to on-chip energy harvesting\n\nCan some of the heat dissipated by electronics be recovered as electrical energy at chip scale? This question was particularly important during my master's thesis in Electronic Engineering at the University of Pisa. My LinkedIn contribution revisited a collaborative research project that grew substantially from that work.\n\nThe original research, published in Small in 2024, was carried out by Elisabetta Dimaggio, Antonella Masci, Amedeo De Seta, Marc Salleras, Luis Fonseca and Giovanni Pennelli [1]. It investigated a silicon thermoelectric microgenerator. Here I revisit the experimental work and extend the discussion to the engineering requirements for future embedded applications.\n\n## The physical principle: the Seebeck effect\n\nA temperature difference across a thermoelectric material produces an electrical potential. Assuming an approximately constant effective Seebeck coefficient S, the open-circuit voltage can be expressed in magnitude as:\n\n|Voc| ≈ |S| × ΔT\n\nA useful material metric is ZT = S²σT/κ, where σ is electrical conductivity, κ is thermal conductivity and T is absolute temperature. A high electrical conductivity helps reduce resistive losses, while a low thermal conductivity helps maintain a temperature gradient for a given heat flow. These properties are coupled, and optimising one does not automatically improve the overall device.\n\n## What we investigated in the laboratory\n\nThe device uses doped monocrystalline silicon nanobeams connecting larger silicon platforms. The beams are arranged in plane, with widths below 200 nm and heights above 1 µm, and were fabricated using silicon-on-insulator microfabrication [1].\n\nThe principle is to use differently scaled silicon structures for different thermal functions. Broader platforms redistribute heat, while nanoscale beam dimensions restrict phonon transport. The beams can retain useful electrical conduction while reducing heat leakage along the desired conversion path. The balance between beam geometry, electrical resistance, thermal conductance and mechanical stability is fundamental.\n\nThe process leverages established micro- and nanofabrication techniques, but this demonstration is not equivalent to qualification in a production CMOS foundry flow.\n\n## Experimental results and their significance\n\nThe scientific paper reports a representative device resistance of 58 Ω and a temperature-normalised output power density of 4.5 µW/(cm²·K²), using an estimated active-module footprint of 80 × 200 µm² (Figure 6) [1]. The resistance was determined at uniform temperature. The power-density relationship was obtained under the experiment's thermal boundary conditions.\n\nThese data quantify the prototype's performance, not the energy delivered to a complete sensor system.\n\n## An engineering extension: how much usable power?\n\nFor a simple thermoelectric generator equivalent circuit, an open-circuit voltage Voc is associated with an internal resistance Ri. Under fixed thermal conditions and assuming linear electrical behaviour, maximum electrical power is obtained when the load resistance equals Ri:\n\nPmax = Voc²/(4Ri)\n\nAs an illustrative estimate based on the published normalisation, if a 10 K temperature difference is maintained under comparable experimental conditions, the predicted power density is:\n\n4.5 × 10² = 450 µW/cm²\n\nFor the paper's estimated module area of 0.00016 cm², this corresponds to approximately 0.072 µW, or 72 nW. This is a calculation from the fitted relationship, not an additional experimental measurement. It does not account for the area of a complete chip, interconnections or power-management circuitry.\n\nThe estimate illustrates why area scaling and power electronics are crucial. Modules may be electrically connected in series to increase voltage or in parallel to increase current, but the available heat flux and temperature difference must also be preserved.\n\n## From the research prototype to an embedded node\n\nA practical energy harvesting system would need to address:\n\n- A continuous or intermittent heat source and an effective cold-side heat sink, including contact and packaging thermal resistances.\n- The minimum input voltage, cold-start behaviour and efficiency of the power-management circuit at very low power.\n- Leakage and quiescent consumption of the converter and energy storage.\n- The node's average power budget and short load peaks during sensing or wireless communication.\n- Mechanical and process compatibility with the final package.\n\nThe relevant power is the net power delivered to the load over time, not the theoretical output alone. If the temperature difference disappears, so does the thermoelectric voltage. Recovering a fraction of waste heat does not allow existing electronics to power themselves indefinitely from their own losses.\n\n## Looking back and looking forward\n\nThis research remains meaningful to me because it connects semiconductor physics, fabrication, thermal design and circuit-level energy management. Its possible applications include low-duty-cycle sensing and harvesting from existing hot surfaces, where even small amounts of recovered energy could be useful. Demonstrating a self-sustaining embedded node would nevertheless require a complete system-level energy balance and dedicated experiments.\n\nI am grateful to the colleagues with whom I had the opportunity to work on this research, especially Giovanni Pennelli, Elisabetta Dimaggio and Antonella Masci, and to our coauthors Marc Salleras and Luis Fonseca.",
    "bodyIt": "## Dalla mia tesi magistrale all’energy harvesting su chip\n\nÈ possibile recuperare parte del calore dissipato dall’elettronica e convertirlo in energia elettrica direttamente su scala di chip? Questa domanda ha avuto un ruolo particolarmente importante durante la mia tesi di laurea magistrale in Ingegneria Elettronica all’Università di Pisa. Nel mio contributo su LinkedIn ho ripercorso una ricerca collaborativa che nasce in larga parte da quel lavoro.\n\nLa ricerca originale, pubblicata su Small nel 2024, è stata condotta da Elisabetta Dimaggio, Antonella Masci, Amedeo De Seta, Marc Salleras, Luis Fonseca e Giovanni Pennelli [1]. Lo studio riguarda un microgeneratore termoelettrico in silicio. In questo articolo ripercorro il lavoro sperimentale e ne approfondisco i requisiti ingegneristici in prospettiva di future applicazioni embedded.\n\n## Il principio fisico: l’effetto Seebeck\n\nUna differenza di temperatura ai capi di un materiale termoelettrico genera una differenza di potenziale elettrico. Assumendo un coefficiente di Seebeck efficace S approssimativamente costante, il modulo della tensione a circuito aperto si può esprimere come:\n\n|Voc| ≈ |S| × ΔT\n\nUn parametro utile per valutare il materiale è ZT = S²σT/κ, dove σ è la conducibilità elettrica, κ la conducibilità termica e T la temperatura assoluta. Un’elevata conducibilità elettrica aiuta a ridurre le perdite resistive, mentre una bassa conducibilità termica favorisce il mantenimento del gradiente di temperatura a parità di flusso termico. Queste proprietà sono interdipendenti e ottimizzarne una non implica automaticamente un miglioramento complessivo del dispositivo.\n\n## Che cosa abbiamo studiato in laboratorio\n\nIl dispositivo utilizza nanotravi di silicio monocristallino drogato che collegano piattaforme di silicio di dimensioni maggiori. Le travi sono disposte nel piano del wafer, con larghezze inferiori a 200 nm e altezze superiori a 1 µm, e sono state realizzate mediante microfabbricazione su substrato silicon-on-insulator [1].\n\nIl principio è sfruttare strutture di silicio con dimensioni differenti per svolgere funzioni termiche diverse. Le piattaforme più estese distribuiscono il calore, mentre le dimensioni nanometriche delle travi ostacolano il trasporto dei fononi. Le travi possono mantenere una conducibilità elettrica utile riducendo al contempo il trasporto di calore lungo il percorso di conversione. L’equilibrio tra geometria, resistenza elettrica, conduttanza termica e stabilità meccanica è fondamentale.\n\nIl processo sfrutta tecniche consolidate di micro- e nanofabbricazione, ma questa dimostrazione non equivale a una qualifica per un flusso produttivo CMOS industriale.\n\n## Risultati sperimentali e loro significato\n\nIl lavoro scientifico riporta per un dispositivo rappresentativo una resistenza di 58 Ω e una densità di potenza normalizzata rispetto alla differenza di temperatura di 4,5 µW/(cm²·K²), a partire da un’area stimata del modulo di 80 × 200 µm² (Figura 6) [1]. La resistenza è stata determinata a temperatura uniforme. La relazione della densità di potenza è stata ricavata nelle condizioni termiche dell’esperimento.\n\nQuesti dati quantificano le prestazioni del prototipo, non l’energia fornita a un sistema di sensori completo.\n\n## Un approfondimento ingegneristico: quanta potenza utilizzabile?\n\nIn un circuito equivalente semplificato, il generatore termoelettrico è rappresentato da una tensione a circuito aperto Voc e da una resistenza interna Ri. A condizioni termiche fissate e assumendo un comportamento elettrico lineare, la potenza elettrica massima si ottiene con una resistenza di carico pari a Ri:\n\nPmax = Voc²/(4Ri)\n\nCome stima illustrativa ricavata dalla normalizzazione pubblicata, se si mantiene una differenza di temperatura di 10 K in condizioni sperimentali comparabili, la densità di potenza prevista è:\n\n4,5 × 10² = 450 µW/cm²\n\nPer l’area stimata del modulo riportata nel paper, pari a 0,00016 cm², ciò corrisponde a circa 0,072 µW, ovvero 72 nW. Si tratta di un calcolo ottenuto dalla relazione interpolata, non di una misura sperimentale aggiuntiva. Non considera l’area del chip completo, delle interconnessioni o della circuiteria di gestione della potenza.\n\nLa stima evidenzia perché lo scaling dell’area e l’elettronica di potenza siano determinanti. I moduli possono essere collegati elettricamente in serie per aumentare la tensione oppure in parallelo per aumentare la corrente, ma occorre anche preservare il flusso termico disponibile e la differenza di temperatura.\n\n## Dal prototipo di ricerca a un nodo embedded\n\nUn sistema di energy harvesting realmente utilizzabile dovrebbe affrontare:\n\n- Disponibilità continua o intermittente della sorgente di calore ed efficienza del dissipatore sul lato freddo, considerando le resistenze termiche di contatto e del package.\n- Tensione minima d’ingresso, avviamento a freddo ed efficienza del circuito di gestione della potenza a livelli di potenza molto bassi.\n- Correnti di perdita e assorbimenti a riposo del convertitore e dell’accumulo energetico.\n- Bilancio della potenza media del nodo e picchi di assorbimento durante l’acquisizione dei dati o la comunicazione wireless.\n- Compatibilità meccanica e di processo con il package finale.\n\nLa grandezza rilevante è la potenza netta trasferita al carico nel tempo, non soltanto l’uscita teorica. Se viene meno la differenza di temperatura, viene meno anche la tensione termoelettrica. Il recupero di una frazione del calore dissipato non può consentire all’elettronica di autoalimentarsi indefinitamente attraverso le proprie perdite.\n\n## Uno sguardo al passato e al futuro\n\nQuesta ricerca rimane importante per me perché collega fisica dei semiconduttori, fabbricazione, progettazione termica e gestione dell’energia a livello circuitale. Tra le possibili applicazioni vi sono sensori con duty cycle ridotto e il recupero da superfici calde già disponibili, dove anche piccole quantità di energia potrebbero risultare utili. La dimostrazione di un nodo embedded energeticamente autonomo richiederebbe tuttavia un bilancio energetico completo a livello di sistema e prove dedicate.\n\nRingrazio i colleghi con cui ho avuto la possibilità di lavorare a questa ricerca, in particolare Giovanni Pennelli, Elisabetta Dimaggio e Antonella Masci, oltre ai nostri coautori Marc Salleras e Luis Fonseca.",
    "date": "2026-11-09",
    "cover": "",
    "coverAlt": "",
    "refs": [
      {
        "label": "[1] E. Dimaggio, A. Masci, A. De Seta, M. Salleras, L. Fonseca, G. Pennelli — On-Chip Thermoelectric Devices Based on Standard Silicon Processing, Small 20 (2024), 2405411. DOI: 10.1002/smll.202405411",
        "url": "https://doi.org/10.1002/smll.202405411"
      },
      {
        "label": "Open access full text — PubMed Central, including Figure 6 and experimental section",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11657015/"
      },
      {
        "label": "University of Pisa institutional research repository — ARPI",
        "url": "https://arpi.unipi.it/handle/11568/1271067"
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
