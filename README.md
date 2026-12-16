# Amedeo De Seta — Personal portfolio

Sito statico bilingue per GitHub Pages. Non richiede installazione o compilazione.

## Anteprima locale
Estrai l'archivio e apri index.html nel browser. La foto, lo sfondo PCB e il CV devono restare nella stessa cartella del file HTML. La lista dei progetti richiede una connessione a GitHub e può essere temporaneamente non disponibile per i limiti dell'API.

## Pubblicazione
1. Apri https://github.com/Alinikx/alinikx.github.io (oppure crea una repository pubblica denominata alinikx.github.io).
2. Carica i file del sito nella radice della repository, mantenendo la sottocartella articles/ e il suo contenuto. Sostituisci i file precedenti.
3. Commit changes.
4. In Settings → Pages, seleziona Deploy from a branch, main e / (root), quindi Save.
5. Attendi la pubblicazione su https://alinikx.github.io/.

Il CV incluso è una versione pubblica senza indirizzo privato, telefono, data di nascita ed email personale. L'originale non è incluso.


## Blog tecnico
- Le risposte pubbliche dell'utente Alinik (ID 301342) vengono caricate dall'API pubblica di Stack Exchange; la sezione mostra contributi verificati anche se l'API non risponde. I testi delle risposte restano nella lingua originale.
- LinkedIn richiede autorizzazioni specifiche per leggere automaticamente i post personali. Il file blog-posts.js contiene una raccolta editoriale: aggiungi un oggetto per ciascun nuovo post con titolo, estratto, tag, URL e facoltativamente data ISO (YYYY-MM-DD), mantenendo gli URL dei post originali.
- Se usi una repository adeseta.github.io sotto l'account Alinikx, l'indirizzo predefinito è https://alinikx.github.io/adeseta.github.io/. Se usi un'organizzazione adeseta con la sua repository adeseta.github.io, l'indirizzo è https://adeseta.github.io/.

## Blog completo e gestione editoriale
- Pubblica il contenuto dell'archivio nella radice di GitHub, mantenendo la cartella articles/, tranne blog-editor.html (facoltativo: conservalo localmente) e README.md (facoltativo).
- blog.html è l'archivio degli articoli con filtri per fonte e categoria; ogni articles/article-*.html è una pagina bilingue, direttamente condivisibile.
- Il portfolio (index.html) mantiene il feed live delle risposte Stack Exchange e collega gli articoli editoriali.
- Apri blog-editor.html nella cartella locale estratta: non richiede server, account o credenziali.
- Seleziona un articolo esistente o compila i campi per un nuovo articolo; controlla entrambe le anteprime. Puoi importare/esportare una bozza JSON e salvare una bozza locale: non è pubblicata.
- Scarica la pagina HTML e blog-posts.js aggiornato. Salva la pagina HTML in articles/ e blog-posts.js nella radice del repository; se il browser aggiunge (1) al nome del file, rinominalo al nome originale. Se carichi una copertina/immagine locale, aggiungila nel percorso indicato.
- Commit e push dei file dopo la revisione. Ricarica l'editor dopo aver sostituito blog-posts.js, così il prossimo aggiornamento conserva tutti gli articoli.
- Il Markdown supporta titoli, paragrafi, elenchi, testo in grassetto, codice e immagini (URL HTTPS o file locali). Riferimenti esterni nel campo dedicato.
- Le copertine iniziali sono grafiche tipografiche costruite sullo sfondo PCB già fornito; puoi sostituirle con immagini di tua scelta.
- I testi iniziali sono bozze editoriali da rivedere prima di pubblicare: quattro adattamenti bilingui, con link alle fonti originali. Non includono la riproduzione integrale di domande di altri utenti.

## Crea articolo da un link
1. Apri blog-editor.html nella cartella locale e incolla il link alla domanda o risposta Electrical Engineering Stack Exchange, oppure a un post LinkedIn.
2. Per Stack Exchange, “Recupera dal link” usa l’API ufficiale, verifica l'autore (Alinik, user ID 301342) e prende la data di creazione della risposta in UTC, non la data della domanda. La bozza originale non è una traduzione o una riscrittura AI.
3. Per un articolo bilingue derivato dalla risposta, oppure per un post LinkedIn, premi “Prepara richiesta ChatGPT”, copia la richiesta e incollala in ChatGPT. Importa il JSON restituito con “Importa bozza JSON”. Verifica data, testo e riferimenti prima dell’esportazione.
4. Scarica la pagina HTML e blog-posts.js aggiornato. Inserisci la pagina HTML in articles/ e sostituisci blog-posts.js nella radice del repository, e fai commit/push dopo la tua approvazione.
5. Il file blog-import.js deve restare accanto all'editor locale. L'editor non usa API AI a pagamento né credenziali pubbliche; LinkedIn non viene letto direttamente e date non verificate vanno richieste all'utente.

## Migrazione degli articoli
Gli articoli HTML sono nella sottocartella articles/. Sostituisci i file del sito con quelli di questo archivio e rimuovi le vecchie copie article-*.html nella radice, dopo aver verificato che ciascun articolo sia presente in articles/. I vecchi URL pubblicati non reindirizzano automaticamente: se li hai condivisi, mantieni apposite pagine di reindirizzamento. Le immagini locali nell'editor vanno indicate con percorsi relativi alla radice del sito (es. assets/cover.webp); il generatore aggiunge automaticamente ../ nelle pagine degli articoli.
