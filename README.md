# Amedeo De Seta — Personal portfolio

Sito statico bilingue per GitHub Pages. Non richiede installazione o compilazione.

## Anteprima locale
Estrai l'archivio e apri index.html nel browser. La foto, lo sfondo PCB e il CV devono restare nella stessa cartella del file HTML. La lista dei progetti richiede una connessione a GitHub e può essere temporaneamente non disponibile per i limiti dell'API.

## Pubblicazione
1. Apri https://github.com/Alinikx/alinikx.github.io (oppure crea una repository pubblica denominata alinikx.github.io).
2. Carica i file index.html, blog-posts.js, portrait.webp, pcb-background.webp e Amedeo_De_Seta_CV.pdf nella radice della repository, sostituendo l'eventuale index.html precedente.
3. Commit changes.
4. In Settings → Pages, seleziona Deploy from a branch, main e / (root), quindi Save.
5. Attendi la pubblicazione su https://alinikx.github.io/.

Il CV incluso è una versione pubblica senza indirizzo privato, telefono, data di nascita ed email personale. L'originale non è incluso.


## Blog tecnico
- Le risposte pubbliche dell'utente Alinik (ID 301342) vengono caricate dall'API pubblica di Stack Exchange; la sezione mostra contributi verificati anche se l'API non risponde. I testi delle risposte restano nella lingua originale.
- LinkedIn richiede autorizzazioni specifiche per leggere automaticamente i post personali. Il file blog-posts.js contiene una raccolta editoriale: aggiungi un oggetto per ciascun nuovo post con titolo, estratto, tag, URL e facoltativamente data ISO (YYYY-MM-DD), mantenendo gli URL dei post originali.
- Se usi una repository adeseta.github.io sotto l'account Alinikx, l'indirizzo predefinito è https://alinikx.github.io/adeseta.github.io/. Se usi un'organizzazione adeseta con la sua repository adeseta.github.io, l'indirizzo è https://adeseta.github.io/.

## Blog completo e gestione editoriale
- Pubblica tutti i file dell'archivio nella radice di GitHub, tranne blog-editor.html (facoltativo: conservalo localmente) e README.md (facoltativo).
- blog.html è l'archivio degli articoli con filtri per fonte e categoria; ogni article-*.html è una pagina bilingue, direttamente condivisibile.
- Il portfolio (index.html) mantiene il feed live delle risposte Stack Exchange e collega gli articoli editoriali.
- Apri blog-editor.html nella cartella locale estratta: non richiede server, account o credenziali.
- Seleziona un articolo esistente o compila i campi per un nuovo articolo; controlla entrambe le anteprime. Puoi importare/esportare una bozza JSON e salvare una bozza locale: non è pubblicata.
- Scarica la pagina HTML e blog-posts.js aggiornato. Salvali nella radice del repository; se il browser aggiunge (1) al nome del file, rinominalo al nome originale. Se carichi una copertina/immagine locale, aggiungila nel percorso indicato.
- Commit e push dei file dopo la revisione. Ricarica l'editor dopo aver sostituito blog-posts.js, così il prossimo aggiornamento conserva tutti gli articoli.
- Il Markdown supporta titoli, paragrafi, elenchi, testo in grassetto, codice e immagini (URL HTTPS o file locali). Riferimenti esterni nel campo dedicato.
- Le copertine iniziali sono grafiche tipografiche costruite sullo sfondo PCB già fornito; puoi sostituirle con immagini di tua scelta.
- I testi iniziali sono bozze editoriali da rivedere prima di pubblicare: quattro adattamenti bilingui, con link alle fonti originali. Non includono la riproduzione integrale di domande di altri utenti.
