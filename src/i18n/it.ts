import type { Translations } from './types';

export const it: Translations = {
	meta: {
		title: 'MicroCode Lab — AI-Powered. Human-Validated.',
		description:
			'Angular enterprise in abbonamento. Sviluppo accelerato dall\'AI, revisione a livello Principal. Metti in pausa o disdici quando vuoi.',
		ogLocale: 'it_IT',
		serviceType: 'Ingegneria Angular enterprise',
		ogImageAlt: 'MicroCode Lab — anteprima social',
	},
	ui: {
		navAvailability: 'Verifica disponibilità',
		openMenu: 'Apri menu',
		homeAria: 'Home MicroCode Lab',
		scroll: 'Scorri',
		pricingEyebrow: 'PREZZI',
		pricingHeadline: 'Un abbonamento. Metti in pausa quando vuoi.',
		faqHeadline: 'Domande frequenti',
		or: 'Oppure',
		noMailApp: 'Nessun client email?',
		rightsReserved: 'Tutti i diritti riservati.',
		terms: 'Termini',
		privacy: 'Privacy',
		closeDialog: 'Chiudi',
		calFallback: 'Il calendario non si è caricato.',
		calFallbackLink: 'Apri Cal.com in una nuova scheda',
		switchLanguage: 'Cambia lingua',
	},
	hero: {
		headline: 'Ingegneria Angular. Accelerata.',
		subheadline:
			'Elimina il collo di bottiglia delle assunzioni. MicroCode Lab unisce la velocità dell\'AI alla maestria di livello Principal per consegnare architetture Angular a prova di proiettile. Zero overhead gestionale. Zero debito tecnico. Solo output.',
		ctaPrimary: 'Vedi piani e prezzi',
		ctaSecondary: 'Prenota un intro di 15 min',
		ctaMicro: 'Nessuna call obbligatoria. Parti in 24 ore.',
	},
	edge: {
		headline: 'Qualità Principal. Zero overhead.',
		pillars: [
			{
				title: 'Output ad alta velocità',
				body: 'Usiamo l\'AI per automatizzare il boilerplate e oltre 7 anni di esperienza per consegnare Angular production-ready su larga scala.',
			},
			{
				title: 'Integrità validata dall\'uomo',
				body: 'L\'AI scrive le bozze, noi architettiamo. Ogni PR è verificata per performance, sicurezza e manutenibilità nel lungo periodo.',
			},
			{
				title: 'Focus asincrono',
				body: 'Diamo priorità alla tua board rispetto alle riunioni. Saltiamo in call solo per sbloccare risultati, non per riempire calendari.',
			},
		],
	},
	howItWorks: {
		headline: 'Accoda. Costruisci. Rilascia.',
		steps: [
			{
				title: 'Accoda un task',
				body: 'Aggiungi feature, refactor o audit architetturali alla tua board dedicata (Linear, Jira, Trello).',
			},
			{
				title: 'Il protocollo esegue',
				body: 'Progettiamo la soluzione con il nostro workflow potenziato dall\'AI, rispettando standard enterprise rigorosi.',
			},
			{
				title: 'Revisiona e deploya',
				body: 'Ricevi codice production-ready in 48–72 ore. Revisiona la PR, fai merge e ripeti.',
			},
		],
	},
	comparison: {
		headline: 'Il nuovo standard ingegneristico.',
		headers: ['Efficienza', 'Assunzione full-time', 'Agenzia tradizionale', 'MicroCode Lab'],
		rows: [
			{
				feature: 'Investimento mensile',
				fullTime: '$18k–25k+ (costo totale)',
				agency: '$15k–30k+',
				brand: 'Fisso $7.495',
			},
			{
				feature: 'Tempo di onboarding',
				fullTime: '3–6 mesi',
				agency: '4–6 settimane',
				brand: 'Meno di 24 ore',
			},
			{
				feature: 'Impegno',
				fullTime: 'Alto (equity/HR)',
				agency: 'Contratti 6–12 mesi',
				brand: 'Mese per mese',
			},
			{
				feature: 'Rumore amministrativo',
				fullTime: 'Daily stand-up',
				agency: 'Account management',
				brand: 'Zero. Async first.',
			},
		],
	},
	pricingPlans: [
		{
			id: 'the-architect',
			name: 'The Architect',
			price: '$7.495',
			period: '/ mese',
			tagline: 'Output Angular ad alta banda. Zero overhead da riunioni.',
			features: [
				'Un task attivo (coda illimitata)',
				'Consegna ogni 48–72 ore',
				'Audit di architettura e performance',
				'Accesso Slack 24/7 (asincrono)',
				'Sync strategico settimanale da 30 min',
				'Metti in pausa o disdici quando vuoi',
			],
			cta: 'Prenota un intro di 15 min',
			mailSubject: 'MicroCode Lab — Richiesta piano Architect',
			highlight: true,
		},
	],
	faqs: [
		{
			q: 'Perché non assumere semplicemente un Senior Developer a tempo pieno?',
			a: 'Il costo "fully loaded" di un Senior Angular negli USA (stipendio, benefit, 401k, equity e tasse) supera spesso i $220k/anno. Aggiungi 3 mesi di hiring e l\'overhead gestionale. Con MicroCode Lab ottieni subito esecuzione a livello Principal con un costo fisso. Scali quando hai roadmap e metti in pausa quando non serve. È ingegneria come utility, non come passivo.',
		},
		{
			q: 'Come funziona il processo "AI-Augmented, Human-Vetted"?',
			a: 'Non "promptiamo" la tua applicazione in esistenza. Usiamo workflow AI proprietari per automatizzare boilerplate, migrazioni e scaffolding dei test a velocità 10x. Ogni decisione architetturale e ogni riga di logica è però verificata, rifattorizzata e validata manualmente da un Principal Engineer. Velocità dell\'AI, integrità strutturale di un decennio di esperienza enterprise.',
		},
		{
			q: 'C\'è un limite al numero di richieste?',
			a: 'No. Il backlog è illimitato. Una volta abbonato, puoi aggiungere tutti i task, refactor o feature che ti servono. Li processiamo in sequenza—uno alla volta per il piano Architect—garantendo che ogni consegna rispetti il nostro protocollo di qualità.',
		},
		{
			q: 'Quanto è veloce la consegna?',
			a: 'La maggior parte degli aggiornamenti funzionali arriva entro 48–72 ore. Per cambi architetturali complessi o migrazioni su larga scala, spezziamo il lavoro in chunk "atomici" deployabili così vedi momentum costante nel repo ogni pochi giorni.',
		},
		{
			q: 'E se non sono soddisfatto del codice?',
			a: 'Operiamo con una policy "Zero Technical Debt". Se la consegna non rispetta i tuoi standard interni o la nostra qualità promessa, offriamo revisioni illimitate. Continuiamo a rifinire l\'architettura finché non è allineata al 100% ai tuoi requisiti.',
		},
		{
			q: 'Come funziona la funzione "Pausa"?',
			a: 'Qui MicroCode Lab batte le agenzie tradizionali. I cicli di fatturazione sono su 31 giorni. Se usi il servizio 10 giorni e poi metti in pausa, i restanti 21 giorni restano accreditati. Puoi riprendere e usarli quando la roadmap lo richiede, senza scadenza.',
		},
		{
			q: 'Qual è il vostro tech stack principale?',
			a: 'Siamo specialisti, non generalisti. Il focus è Angular enterprise: RxJS, Signals e NgRx. Gestiamo anche l\'ecosistema circostante: Tailwind, PrimeNG/Material e integrazione Firebase/Supabase. Se fa parte di un frontend moderno e scalabile, lo dominiamo.',
		},
		{
			q: 'Lavorate direttamente nel nostro repository?',
			a: 'Sì. Ci integriamo nel tuo workflow Git (GitHub, GitLab, Bitbucket). Apriamo Pull Request che rispettano linting, convenzioni di commit e pipeline CI/CD. Puntiamo a essere i contributor più disciplinati del tuo codebase.',
		},
		{
			q: 'Chi possiede la proprietà intellettuale?',
			a: 'Tu. Al 100%. Tutto il codice, gli asset e la documentazione consegnati da MicroCode Lab sono di tua esclusiva proprietà al pagamento. Noi forniamo l\'expertise; tu possiedi i risultati.',
		},
		{
			q: 'Come gestite sicurezza e NDA?',
			a: 'La sicurezza è nel protocollo MicroCode Lab. Seguiamo il principio del minimo privilegio per l\'accesso ai repo e firmiamo NDA e questionari di sicurezza standard. Logica proprietaria e dati restano strettamente confidenziali.',
		},
		{
			q: 'Ci sono rimborsi?',
			a: 'Per l\'intensità del nostro lavoro e il valore immediato consegnato, non offriamo rimborsi tradizionali. Garantiamo però la soddisfazione con revisioni illimitate. Non ci fermiamo finché il codice non è giusto.',
		},
		{
			q: 'Potete collaborare con il nostro team interno?',
			a: 'Assolutamente. Possiamo moltiplicare la forza dei tuoi dev, occupandoci di slice verticali o irrigidendo l\'architettura core. La comunicazione resta asincrona sulla task board per non aggiungere meeting fatigue al team.',
		},
	],
	callToAction: {
		headline: 'Vediamo se siamo compatibili.',
		subheadline: 'Prenotazioni aperte per novembre 2026. Resta 1 slot.',
		primaryBtn: {
			text: 'Prenota un intro di 15 min',
			link: 'https://cal.com/microcode/15min-intro',
			subtext: 'Attesa media: 1 settimana',
			calLink: 'microcode/15min-intro',
			calNamespace: '15min-intro',
			calBrandColor: '#dfff00',
			calConfig: { layout: 'month_view', useSlotsViewOnSmallScreen: 'true' },
		},
		secondaryBtn: {
			text: 'Email per la corsia prioritaria',
			emailDisplay: 'hello@microcode.io',
			link: `mailto:hello@microcode.io?subject=${encodeURIComponent('MicroCode Lab // Richiesta accesso prioritario: [Nome progetto]')}`,
			subtext: 'Risposta in meno di 4 ore',
		},
	},
	legal: {
		privacy: {
			title: 'Privacy Policy — MicroCode Lab',
			description:
				'Privacy Policy per i servizi di ingegneria Angular in abbonamento MicroCode Lab e come trattiamo i tuoi dati.',
			eyebrow: 'Legale',
			heading: 'MicroCode Lab // Privacy Policy',
			lastUpdated: 'Ultimo aggiornamento: aprile 2026',
			intro:
				'In MicroCode Lab rispettiamo la tua privacy e la tua proprietà intellettuale. Questa policy descrive come gestiamo i dati per i nostri servizi in abbonamento architetturale.',
			sections: [
				{
					title: '1. Dati che raccogliamo',
					paragraphs: [
						'Raccogliamo solo le informazioni minime necessarie per erogare i servizi:',
						'<strong>Informazioni di contatto:</strong> nome e email quando prenoti una call o ti abboni.',
						'<strong>Dati di pagamento:</strong> gestiti in sicurezza tramite Stripe. Non memorizziamo né vediamo i dati completi della carta.',
						'<strong>Metadati di progetto:</strong> documentazione tecnica, accesso ai repository o contesto architetturale fornito via Slack o board condivise.',
					],
				},
				{
					title: '2. Come usiamo i tuoi dati',
					paragraphs: [
						'I tuoi dati sono usati esclusivamente per:',
						'Non vendiamo, affittiamo o scambiamo i tuoi dati con terze parti. Mai.',
					],
					list: [
						'Erogare ingegneria Angular ad alta velocità e audit architetturali.',
						'Gestire abbonamento, fatturazione e sync strategici.',
						'Comunicare aggiornamenti di progetto e milestone di consegna.',
					],
				},
				{
					title: '3. Processori terzi',
					paragraphs: [
						'Per mantenere un workflow "Principal-level" usiamo strumenti standard del settore conformi a elevati standard di sicurezza e privacy:',
					],
					list: [
						'<strong>Stripe:</strong> per l\'elaborazione sicura dei pagamenti.',
						'<strong>Cal.com / Calendly:</strong> per pianificare sync strategici.',
						'<strong>Slack:</strong> per la comunicazione asincrona quotidiana.',
						'<strong>GitHub / GitLab:</strong> per consegna del codice e revisioni architetturali (come da te autorizzato).',
					],
				},
				{
					title: '4. Proprietà intellettuale e riservatezza',
					paragraphs: [
						'Tutte le informazioni proprietarie, la business logic e i codebase condivisi con MicroCode Lab sono trattati come strettamente confidenziali. Non mostriamo il tuo lavoro proprietario nel portfolio senza consenso scritto esplicito.',
					],
				},
				{
					title: '5. Conservazione dei dati',
					paragraphs: [
						'Conserviamo i dati di progetto solo finché l\'abbonamento è attivo. Alla disdetta puoi richiedere la cancellazione permanente dei dati specifici del progetto nei nostri canali di comunicazione.',
					],
				},
				{
					title: '6. I tuoi diritti (GDPR e CCPA)',
					paragraphs: ['Che tu sia nell\'UE o negli USA, hai diritto a:'],
					list: [
						'Accedere ai dati personali che conserviamo su di te.',
						'Richiedere correzioni o cancellazione dei tuoi dati.',
						'Revocare il consenso alla comunicazione in qualsiasi momento.',
					],
				},
				{
					title: '7. Contatti',
					paragraphs: [
						'Per richieste relative alla privacy, contattaci direttamente tramite l\'email indicata nella dashboard di benvenuto.',
					],
				},
			],
		},
		terms: {
			title: 'Termini di servizio — MicroCode Lab',
			description:
				'Termini di servizio per l\'ingegneria Angular in abbonamento e la consulenza architetturale MicroCode Lab.',
			eyebrow: 'Legale',
			heading: 'MicroCode Lab // Termini di servizio',
			lastUpdated: 'Ultimo aggiornamento: aprile 2026',
			intro:
				'Benvenuto in MicroCode Lab. Abbonandoti ai nostri servizi architetturali accetti i seguenti termini. Li abbiamo mantenuti semplici e trasparenti—come scriviamo il codice.',
			sections: [
				{
					title: '1. Il protocollo di servizio',
					paragraphs: [
						'MicroCode Lab fornisce ingegneria Angular ad alta velocità e consulenza architetturale.',
						'<strong>La regola "One Track":</strong> l\'abbonamento copre un task di sviluppo attivo alla volta. Puoi avere una coda illimitata, ma li eseguiamo in sequenza per garantire qualità Principal.',
						'<strong>Cadenza di consegna:</strong> puntiamo a 48–72 ore per la maggior parte dei task. Cambi architetturali complessi possono richiedere più tempo, comunicato via Slack/Loom.',
					],
				},
				{
					title: '2. Abbonamento e pagamenti',
					paragraphs: [
						'<strong>Modello prepagato:</strong> i servizi sono fatturati mensilmente in anticipo.',
						'<strong>Pausa o disdetta:</strong> puoi mettere in pausa o disdire in qualsiasi momento dal portale di fatturazione. In pausa, i giorni restanti del ciclo vengono conservati per uso futuro.',
						'<strong>Nessun rimborso:</strong> per l\'intensità del lavoro architetturale e l\'allocazione immediata delle risorse, MicroCode Lab non offre rimborsi una volta iniziato il ciclo di fatturazione.',
					],
				},
				{
					title: '3. Proprietà intellettuale (IP)',
					paragraphs: [
						'<strong>Proprietà del cliente:</strong> al saldo del pagamento possiedi il 100% del deliverable. Include codice, documentazione e design architetturali creati specificamente per il tuo progetto durante l\'abbonamento.',
						'<strong>I nostri strumenti:</strong> ci riserviamo il diritto di riusare pattern architetturali generici, contributi open source o librerie boilerplate interne non create specificamente per la tua logica proprietaria.',
					],
				},
				{
					title: '4. Workflow di comunicazione',
					paragraphs: [
						'<strong>Asincrono first:</strong> per mantenere l\'efficienza del "Deep Work", MicroCode Lab opera in modalità asincrona via Slack.',
						'<strong>Sync strategici:</strong> è inclusa una video call strategica da 30 minuti a settimana per allineare roadmap e decisioni ad alto livello.',
					],
				},
				{
					title: '5. Responsabilità e garanzia',
					paragraphs: [
						'<strong>Consegna "as-is":</strong> pur fornendo codice di livello elite, i servizi MicroCode Lab sono forniti "as-is". Non siamo responsabili per danni, perdita di dati o interruzioni operative derivanti dall\'implementazione delle nostre raccomandazioni architetturali.',
						'<strong>Dipendenze terze:</strong> non siamo responsabili per problemi da API, librerie (inclusi aggiornamenti Angular core) o provider di hosting di terze parti.',
					],
				},
				{
					title: '6. Risoluzione',
					paragraphs: [
						'Ci riserviamo il diritto di terminare il servizio per qualsiasi motivo, inclusi ma non limitati a:',
					],
					list: [
						'Comunicazione offensiva.',
						'Richieste fuori ambito architettura/ingegneria Angular.',
						'Mancata fornitura del contesto necessario per eseguire i task.',
					],
				},
			],
		},
	},
};
