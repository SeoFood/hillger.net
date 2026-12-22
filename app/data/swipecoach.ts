export const swipeCoachConfig = {
  name: 'SwipeCoach',
  storeName: 'SwipeCoach by TypeWhisper',
  appStoreId: '6850639294',
  appStoreUrl: 'https://apps.apple.com/app/id6850639294',
  appStoreAvailable: false,
  typeWhisperUrl: 'https://apps.apple.com/app/id6759319267',
  bundleId: 'com.seofood.SwipeCoach',
  contact: 'hello@typewhisper.com',
  copyright: '© 2026 Marco Hillger',
  owner: 'Marco Hillger',
} as const

export type SwipeCoachLanguage = 'de' | 'en' | 'fr' | 'es' | 'it'
export type SwipeCoachPage = 'product' | 'privacy'

export const swipeCoachLanguages: Array<{ code: SwipeCoachLanguage; label: string; locale: string }> = [
  { code: 'de', label: 'DE', locale: 'de-DE' },
  { code: 'en', label: 'EN', locale: 'en-US' },
  { code: 'fr', label: 'FR', locale: 'fr-FR' },
  { code: 'es', label: 'ES', locale: 'es-ES' },
  { code: 'it', label: 'IT', locale: 'it-IT' },
]

export function isSwipeCoachLanguage(value: unknown): value is SwipeCoachLanguage {
  return typeof value === 'string' && swipeCoachLanguages.some(language => language.code === value)
}

export function swipeCoachPath(language: SwipeCoachLanguage, page: SwipeCoachPage = 'product') {
  const prefix = language === 'de' ? '/swipecoach' : `/swipecoach/${language}`
  return page === 'privacy' ? `${prefix}/privacy` : prefix
}

type Item = { title: string; text: string }

type SharedCopy = {
  languageLabel: string
  skipLabel: string
  homeLabel: string
  nav: { product: string; support: string; privacy: string }
  legal: string
}

type ProductCopy = {
  meta: { title: string; description: string }
  hero: { title: [string, string]; lead: string; store: string; comingSoon: string; facts: string; imageAlt: string }
  steps: { title: string; items: [Item, Item, Item]; imageAlts: [string, string, string] }
  facts: { title: string; items: Item[] }
  keyboard: { title: string; paragraphs: string[]; link: string }
  support: { title: string; items: Item[]; contactTitle: string; contactText: string }
}

type PrivacyCopy = {
  meta: { title: string; description: string }
  back: string
  title: string
  intro: string
  updated: string
  sections: Array<{ title: string; paragraphs: string[] }>
  contactTitle: string
  contactText: string
}

export const swipeCoachSharedCopy: Record<SwipeCoachLanguage, SharedCopy> = {
  de: {
    languageLabel: 'Sprache wählen', skipLabel: 'Zum Inhalt springen', homeLabel: 'Zur Startseite von hillger.net',
    nav: { product: 'App', support: 'Hilfe', privacy: 'Datenschutz' }, legal: 'Anbieter und Rechteinhaber',
  },
  en: {
    languageLabel: 'Choose language', skipLabel: 'Skip to content', homeLabel: 'Go to the hillger.net home page',
    nav: { product: 'App', support: 'Help', privacy: 'Privacy' }, legal: 'Provider and copyright holder',
  },
  fr: {
    languageLabel: 'Choisir la langue', skipLabel: 'Aller au contenu', homeLabel: 'Aller à l’accueil de hillger.net',
    nav: { product: 'App', support: 'Aide', privacy: 'Confidentialité' }, legal: 'Éditeur et titulaire des droits',
  },
  es: {
    languageLabel: 'Elegir idioma', skipLabel: 'Saltar al contenido', homeLabel: 'Ir al inicio de hillger.net',
    nav: { product: 'App', support: 'Ayuda', privacy: 'Privacidad' }, legal: 'Proveedor y titular de los derechos',
  },
  it: {
    languageLabel: 'Scegli la lingua', skipLabel: 'Vai al contenuto', homeLabel: 'Vai alla pagina iniziale di hillger.net',
    nav: { product: 'App', support: 'Aiuto', privacy: 'Privacy' }, legal: 'Fornitore e titolare dei diritti',
  },
}

export const swipeCoachProductCopy: Record<SwipeCoachLanguage, ProductCopy> = {
  de: {
    meta: { title: 'SwipeCoach: Swipen lernen, Wort für Wort', description: 'SwipeCoach ist eine kostenlose App für iPhone und iPad. Du lernst, Wörter mit einem Swipe zu schreiben: erst mit Linie, dann aus dem Gedächtnis.' },
    hero: {
      title: ['Ein Wort.', 'Ein Swipe.'],
      lead: 'SwipeCoach bringt dir bei, ein ganzes Wort mit einem Finger zu schreiben, ohne ihn zwischendurch abzuheben. Die App führt dich Wort für Wort.',
      store: 'Im App Store laden', comingSoon: 'Demnächst im App Store', facts: 'Kostenlos, ohne Konto. Für iPhone und iPad ab iOS 18.',
      imageAlt: 'SwipeCoach zeigt das Wort „können“ und die Linie durch seine Tasten',
    },
    steps: {
      title: 'So übst du',
      items: [
        { title: 'Mit Linie', text: 'Eine leuchtende Linie zeigt den Weg durch die Tasten. Du legst den Finger auf den ersten Buchstaben und fährst sie nach.' },
        { title: 'Ohne Linie', text: 'Danach kommt dasselbe Wort noch einmal. Jetzt swipst du es aus dem Gedächtnis.' },
        { title: 'Mit Rückmeldung', text: 'Hat ein Buchstabe gefehlt, nennt ihn die App und markiert seine Taste. Du versuchst es gleich noch einmal.' },
      ],
      imageAlts: ['Übung mit leuchtender Linie', 'Dasselbe Wort ohne Linie', 'Die App zeigt, dass der Buchstabe L gefehlt hat'],
    },
    facts: {
      title: 'Was drin ist',
      items: [
        { title: 'Vier Lektionen', text: 'Erste Wörter, Alltagswörter, längere Wörter und ähnliche Wörter, die sich in einer Taste unterscheiden.' },
        { title: 'Sechs Sprachen', text: 'Wörter auf Deutsch, Englisch, Französisch, Spanisch, Italienisch und Niederländisch, auf QWERTZ, QWERTY oder AZERTY.' },
        { title: 'Gut lesbar', text: 'Große Schrift, große Knöpfe und immer nur eine Aufgabe.' },
        { title: 'Privat', text: 'Kein Konto, kein Tracking, keine Käufe in der App. Du kannst ohne Internet üben.' },
      ],
    },
    keyboard: {
      title: 'Die Tastatur von TypeWhisper',
      paragraphs: [
        'In SwipeCoach übst du auf der Tastatur von TypeWhisper, einer anderen App von Marco Hillger. SwipeCoach funktioniert ohne sie und installiert selbst keine Tastatur.',
        'Möchtest du auch in Nachrichten, E-Mails und Notizen swipen, geht das mit TypeWhisper. Der Download und das Swipen sind kostenlos, einige Zusatzfunktionen kosten Geld.',
      ],
      link: 'TypeWhisper im App Store',
    },
    support: {
      title: 'Hilfe',
      items: [
        { title: 'Mein Swipe wird nicht erkannt. Was kann ich tun?', text: 'Lass den Finger vom ersten bis zum letzten Buchstaben auf dem Bildschirm und fahre über jede Taste des Worts. Etwas langsamer hilft oft. Nach einem Fehlversuch zeigt die App, welcher Buchstabe gefehlt hat.' },
        { title: 'Wie ändere ich die Sprache der Wörter oder die Tastatur?', text: 'Tippe auf dem Startbildschirm auf „Einstellungen“. Dort wählst du die Sprache der Wörter und das Tastaturlayout.' },
        { title: 'Wie sehe ich die Einführung noch einmal?', text: 'Öffne „Einstellungen“ und tippe auf „Einführung noch einmal ansehen“.' },
        { title: 'Kann ich diese Tastatur in anderen Apps benutzen?', text: 'Ja, mit der App TypeWhisper. SwipeCoach erklärt die Einrichtung unter „Einstellungen“ und „Außerhalb von SwipeCoach swipen“. Was du übst, hilft dir auch auf anderen Swipe-Tastaturen.' },
        { title: 'Wie lösche ich meinen Fortschritt?', text: 'Lösche die App. Damit verschwinden auch deine Übungsdaten vom Gerät.' },
      ],
      contactTitle: 'Noch eine Frage?', contactText: 'Schreib uns, am besten mit deinem Gerät und der Version von SwipeCoach. Sie steht unter „Einstellungen“ und „Über SwipeCoach“.',
    },
  },
  en: {
    meta: { title: 'SwipeCoach: Learn to type by swiping', description: 'SwipeCoach is a free app for iPhone and iPad. Learn to write a word with one swipe: first along a line, then from memory.' },
    hero: {
      title: ['One word.', 'One swipe.'],
      lead: 'SwipeCoach teaches you to write a whole word with one finger, without lifting it in between. The app takes you from word to word.',
      store: 'Download on the App Store', comingSoon: 'Coming soon to the App Store', facts: 'Free, without an account. For iPhone and iPad with iOS 18 or later.',
      imageAlt: 'SwipeCoach shows the word “family” and the line through its keys',
    },
    steps: {
      title: 'How you practice',
      items: [
        { title: 'With the line', text: 'A glowing line shows the way through the keys. You put your finger on the first letter and follow it.' },
        { title: 'Without the line', text: 'Then the same word comes again. Now you swipe it from memory.' },
        { title: 'With feedback', text: 'If a letter was missing, the app names it and marks its key. You try again right away.' },
      ],
      imageAlts: ['Practice with a glowing line', 'The same word without the line', 'The app shows that the letter L was missing'],
    },
    facts: {
      title: 'What is inside',
      items: [
        { title: 'Four lessons', text: 'First words, everyday words, longer words, and similar words that differ by one key.' },
        { title: 'Six languages', text: 'Words in English, German, French, Spanish, Italian and Dutch, on QWERTY, QWERTZ or AZERTY.' },
        { title: 'Easy to read', text: 'Large text, large buttons and only one task at a time.' },
        { title: 'Private', text: 'No account, no tracking, nothing to buy in the app. You can practice without internet.' },
      ],
    },
    keyboard: {
      title: 'The TypeWhisper keyboard',
      paragraphs: [
        'In SwipeCoach you practice on the keyboard of TypeWhisper, another app by Marco Hillger. SwipeCoach works without it and does not install a keyboard itself.',
        'If you want to swipe in messages, emails and notes too, you can do that with TypeWhisper. The download and swiping are free, and some extra features cost money.',
      ],
      link: 'TypeWhisper on the App Store',
    },
    support: {
      title: 'Help',
      items: [
        { title: 'My swipe is not recognized. What can I do?', text: 'Keep your finger on the screen from the first to the last letter and pass over every key of the word. Going a little slower often helps. After a miss, the app shows which letter was missing.' },
        { title: 'How do I change the language of the words or the keyboard?', text: 'Tap “Settings” on the start screen. There you choose the word language and the keyboard layout.' },
        { title: 'How do I see the introduction again?', text: 'Open “Settings” and tap “Show the introduction again”.' },
        { title: 'Can I use this keyboard in other apps?', text: 'Yes, with the TypeWhisper app. SwipeCoach explains the setup under “Settings” and “Swipe outside SwipeCoach”. What you practice also helps on other swipe keyboards.' },
        { title: 'How do I delete my progress?', text: 'Delete the app. This also removes your practice data from the device.' },
      ],
      contactTitle: 'Another question?', contactText: 'Write to us, ideally with your device and the version of SwipeCoach. You find it under “Settings” and “About SwipeCoach”.',
    },
  },
  fr: {
    meta: { title: 'SwipeCoach : apprendre à écrire en glissant', description: 'SwipeCoach est une app gratuite pour iPhone et iPad. Apprenez à écrire un mot d’un seul geste : d’abord avec une ligne, puis de mémoire.' },
    hero: {
      title: ['Un mot.', 'Un seul geste.'],
      lead: 'SwipeCoach vous apprend à écrire un mot entier avec un doigt, sans le lever entre les lettres. L’app vous guide de mot en mot.',
      store: 'Télécharger dans l’App Store', comingSoon: 'Bientôt dans l’App Store', facts: 'Gratuit et sans compte. Pour iPhone et iPad avec iOS 18 ou version ultérieure.',
      imageAlt: 'SwipeCoach montre le mot « famille » et la ligne à travers ses touches',
    },
    steps: {
      title: 'Comment vous vous entraînez',
      items: [
        { title: 'Avec la ligne', text: 'Une ligne lumineuse montre le chemin à travers les touches. Vous posez le doigt sur la première lettre et vous la suivez.' },
        { title: 'Sans la ligne', text: 'Le même mot revient ensuite. Vous le tracez maintenant de mémoire.' },
        { title: 'Avec une correction', text: 'S’il manquait une lettre, l’app la nomme et marque sa touche. Vous réessayez aussitôt.' },
      ],
      imageAlts: ['Exercice avec une ligne lumineuse', 'Le même mot sans la ligne', 'L’app montre que la lettre U manquait'],
    },
    facts: {
      title: 'Ce que contient l’app',
      items: [
        { title: 'Quatre leçons', text: 'Premiers mots, mots du quotidien, mots plus longs et mots semblables qui diffèrent d’une touche.' },
        { title: 'Six langues', text: 'Des mots en français, anglais, allemand, espagnol, italien et néerlandais, sur AZERTY, QWERTY ou QWERTZ.' },
        { title: 'Facile à lire', text: 'De grandes lettres, de grands boutons et une seule tâche à la fois.' },
        { title: 'Privé', text: 'Aucun compte, aucun suivi, rien à acheter dans l’app. Vous pouvez vous entraîner sans internet.' },
      ],
    },
    keyboard: {
      title: 'Le clavier de TypeWhisper',
      paragraphs: [
        'Dans SwipeCoach, vous vous entraînez sur le clavier de TypeWhisper, une autre app de Marco Hillger. SwipeCoach fonctionne sans elle et n’installe pas de clavier.',
        'Pour glisser aussi dans vos messages, e-mails et notes, utilisez TypeWhisper. Le téléchargement et le glissement sont gratuits, certaines fonctions supplémentaires sont payantes.',
      ],
      link: 'TypeWhisper dans l’App Store',
    },
    support: {
      title: 'Aide',
      items: [
        { title: 'Mon geste n’est pas reconnu. Que faire ?', text: 'Gardez le doigt sur l’écran de la première à la dernière lettre et passez sur chaque touche du mot. Aller un peu plus lentement aide souvent. Après un essai manqué, l’app montre quelle lettre manquait.' },
        { title: 'Comment changer la langue des mots ou le clavier ?', text: 'Touchez « Réglages » sur l’écran d’accueil. Vous y choisissez la langue des mots et la disposition du clavier.' },
        { title: 'Comment revoir l’introduction ?', text: 'Ouvrez « Réglages » et touchez « Revoir l’introduction ».' },
        { title: 'Puis-je utiliser ce clavier dans d’autres apps ?', text: 'Oui, avec l’app TypeWhisper. SwipeCoach explique l’installation dans « Réglages », puis « Glisser en dehors de SwipeCoach ». Ce que vous apprenez sert aussi sur d’autres claviers à glissement.' },
        { title: 'Comment supprimer mes progrès ?', text: 'Supprimez l’app. Vos données d’entraînement disparaissent alors aussi de l’appareil.' },
      ],
      contactTitle: 'Une autre question ?', contactText: 'Écrivez-nous, si possible en indiquant votre appareil et la version de SwipeCoach. Elle se trouve dans « Réglages », puis « À propos de SwipeCoach ».',
    },
  },
  es: {
    meta: { title: 'SwipeCoach: aprende a escribir deslizando', description: 'SwipeCoach es una app gratuita para iPhone y iPad. Aprende a escribir una palabra con un solo gesto: primero con una línea y luego de memoria.' },
    hero: {
      title: ['Una palabra.', 'Un solo gesto.'],
      lead: 'SwipeCoach te enseña a escribir una palabra entera con un dedo, sin levantarlo entre las letras. La app te lleva de palabra en palabra.',
      store: 'Descargar en el App Store', comingSoon: 'Próximamente en el App Store', facts: 'Gratis y sin cuenta. Para iPhone y iPad con iOS 18 o posterior.',
      imageAlt: 'SwipeCoach muestra la palabra «ciudad» y la línea por sus teclas',
    },
    steps: {
      title: 'Así practicas',
      items: [
        { title: 'Con la línea', text: 'Una línea luminosa muestra el recorrido por las teclas. Pones el dedo en la primera letra y la sigues.' },
        { title: 'Sin la línea', text: 'Después vuelve la misma palabra. Ahora la deslizas de memoria.' },
        { title: 'Con corrección', text: 'Si ha faltado una letra, la app te dice cuál y marca su tecla. Lo intentas de nuevo enseguida.' },
      ],
      imageAlts: ['Práctica con una línea luminosa', 'La misma palabra sin la línea', 'La app muestra que ha faltado la letra B'],
    },
    facts: {
      title: 'Qué incluye',
      items: [
        { title: 'Cuatro lecciones', text: 'Primeras palabras, palabras cotidianas, palabras más largas y palabras parecidas que se diferencian en una tecla.' },
        { title: 'Seis idiomas', text: 'Palabras en español, inglés, alemán, francés, italiano y neerlandés, en QWERTY, QWERTZ o AZERTY.' },
        { title: 'Fácil de leer', text: 'Letra grande, botones grandes y una sola tarea cada vez.' },
        { title: 'Privada', text: 'Sin cuenta, sin seguimiento y sin nada que comprar en la app. Puedes practicar sin internet.' },
      ],
    },
    keyboard: {
      title: 'El teclado de TypeWhisper',
      paragraphs: [
        'En SwipeCoach practicas con el teclado de TypeWhisper, otra app de Marco Hillger. SwipeCoach funciona sin ella y no instala ningún teclado.',
        'Si también quieres deslizar en mensajes, correos y notas, puedes hacerlo con TypeWhisper. La descarga y deslizar son gratis, y algunas funciones adicionales son de pago.',
      ],
      link: 'TypeWhisper en el App Store',
    },
    support: {
      title: 'Ayuda',
      items: [
        { title: 'No se reconoce mi gesto. ¿Qué puedo hacer?', text: 'Mantén el dedo en la pantalla desde la primera hasta la última letra y pasa por cada tecla de la palabra. Ir un poco más despacio suele ayudar. Tras un fallo, la app muestra qué letra ha faltado.' },
        { title: '¿Cómo cambio el idioma de las palabras o el teclado?', text: 'Toca «Ajustes» en la pantalla de inicio. Allí eliges el idioma de las palabras y la distribución del teclado.' },
        { title: '¿Cómo vuelvo a ver la introducción?', text: 'Abre «Ajustes» y toca «Ver la introducción otra vez».' },
        { title: '¿Puedo usar este teclado en otras apps?', text: 'Sí, con la app TypeWhisper. SwipeCoach explica la configuración en «Ajustes» y «Deslizar fuera de SwipeCoach». Lo que practicas también sirve en otros teclados deslizantes.' },
        { title: '¿Cómo borro mi progreso?', text: 'Elimina la app. Así también desaparecen tus datos de práctica del dispositivo.' },
      ],
      contactTitle: '¿Otra pregunta?', contactText: 'Escríbenos, si puedes con tu dispositivo y la versión de SwipeCoach. La encuentras en «Ajustes» y «Acerca de SwipeCoach».',
    },
  },
  it: {
    meta: { title: 'SwipeCoach: impara a scrivere scorrendo', description: 'SwipeCoach è un’app gratuita per iPhone e iPad. Impara a scrivere una parola con un solo gesto: prima con una linea, poi a memoria.' },
    hero: {
      title: ['Una parola.', 'Un solo gesto.'],
      lead: 'SwipeCoach ti insegna a scrivere una parola intera con un dito, senza sollevarlo tra una lettera e l’altra. L’app ti accompagna di parola in parola.',
      store: 'Scarica dall’App Store', comingSoon: 'Prossimamente sull’App Store', facts: 'Gratis e senza account. Per iPhone e iPad con iOS 18 o successivo.',
      imageAlt: 'SwipeCoach mostra la parola “sempre” e la linea tra i suoi tasti',
    },
    steps: {
      title: 'Come ti eserciti',
      items: [
        { title: 'Con la linea', text: 'Una linea luminosa mostra il percorso tra i tasti. Appoggi il dito sulla prima lettera e la segui.' },
        { title: 'Senza la linea', text: 'Poi torna la stessa parola. Ora la tracci a memoria.' },
        { title: 'Con la correzione', text: 'Se mancava una lettera, l’app ti dice quale e ne evidenzia il tasto. Riprovi subito.' },
      ],
      imageAlts: ['Esercizio con una linea luminosa', 'La stessa parola senza la linea', 'L’app mostra che mancava la lettera A'],
    },
    facts: {
      title: 'Che cosa contiene',
      items: [
        { title: 'Quattro lezioni', text: 'Prime parole, parole di tutti i giorni, parole più lunghe e parole simili che differiscono per un tasto.' },
        { title: 'Sei lingue', text: 'Parole in italiano, inglese, tedesco, francese, spagnolo e olandese, su QWERTY, QWERTZ o AZERTY.' },
        { title: 'Facile da leggere', text: 'Testo grande, pulsanti grandi e un solo compito alla volta.' },
        { title: 'Privata', text: 'Nessun account, nessun tracciamento, nulla da acquistare nell’app. Puoi esercitarti senza internet.' },
      ],
    },
    keyboard: {
      title: 'La tastiera di TypeWhisper',
      paragraphs: [
        'In SwipeCoach ti eserciti sulla tastiera di TypeWhisper, un’altra app di Marco Hillger. SwipeCoach funziona anche senza e non installa una tastiera.',
        'Se vuoi scorrere anche in messaggi, email e note, puoi farlo con TypeWhisper. Il download e lo scorrimento sono gratuiti, alcune funzioni extra sono a pagamento.',
      ],
      link: 'TypeWhisper sull’App Store',
    },
    support: {
      title: 'Aiuto',
      items: [
        { title: 'Il mio gesto non viene riconosciuto. Che cosa posso fare?', text: 'Tieni il dito sullo schermo dalla prima all’ultima lettera e passa su ogni tasto della parola. Spesso aiuta andare un po’ più piano. Dopo un errore, l’app mostra quale lettera mancava.' },
        { title: 'Come cambio la lingua delle parole o la tastiera?', text: 'Tocca “Impostazioni” nella schermata iniziale. Lì scegli la lingua delle parole e il layout della tastiera.' },
        { title: 'Come rivedo l’introduzione?', text: 'Apri “Impostazioni” e tocca “Rivedi l’introduzione”.' },
        { title: 'Posso usare questa tastiera in altre app?', text: 'Sì, con l’app TypeWhisper. SwipeCoach spiega la configurazione in “Impostazioni” e “Scorrere fuori da SwipeCoach”. Quello che impari è utile anche su altre tastiere a scorrimento.' },
        { title: 'Come elimino i miei progressi?', text: 'Elimina l’app. In questo modo spariscono dal dispositivo anche i dati degli esercizi.' },
      ],
      contactTitle: 'Un’altra domanda?', contactText: 'Scrivici, se possibile indicando il dispositivo e la versione di SwipeCoach. La trovi in “Impostazioni” e “Informazioni su SwipeCoach”.',
    },
  },
}

export const swipeCoachPrivacyCopy: Record<SwipeCoachLanguage, PrivacyCopy> = {
  de: {
    meta: { title: 'Datenschutzerklärung für SwipeCoach', description: 'SwipeCoach erhebt keine Daten. Swipes und Fortschritt werden nur auf deinem Gerät verarbeitet.' },
    back: 'Zurück zu SwipeCoach', title: 'Datenschutz bei SwipeCoach',
    intro: 'SwipeCoach erhebt keine Daten. Alles, was die App für das Üben braucht, bleibt auf deinem Gerät. Es gibt kein Konto, keine Werbung von Dritten, keine Analyse-Dienste und kein Tracking.',
    updated: 'Gültig ab 22. Dezember 2026',
    sections: [
      { title: 'Was die App auf deinem Gerät speichert', paragraphs: ['Damit du dort weitermachen kannst, wo du aufgehört hast, speichert SwipeCoach deine Ergebnisse je Lektion und Wort, die Tage, an denen du geübt hast, die Anzahl deiner Swipes und das zuletzt geübte Wort. Dazu kommen deine Einstellungen für Sprache und Tastaturlayout.'] },
      { title: 'Was mit deinen Swipes passiert', paragraphs: ['Die App wertet jeden Swipe direkt auf dem Gerät aus. Der Verlauf deines Fingers wird nicht gespeichert und nicht übertragen.', 'SwipeCoach sieht nur, was du in der App selbst übst. Die App installiert keine Tastatur und hat keinen Zugriff auf Texte in anderen Apps.'] },
      { title: 'Keine Übertragung', paragraphs: ['SwipeCoach baut selbst keine Verbindung zum Internet auf und enthält keine Software von Drittanbietern, die das tut. Wir erhalten keine Daten aus der App.'] },
      { title: 'Backups', paragraphs: ['Wenn du dein Gerät mit iCloud oder einem Computer sicherst, kann dein Fortschritt Teil dieses Backups sein. Das Backup verwaltest du mit den Werkzeugen von Apple. Wir haben darauf keinen Zugriff.'] },
      { title: 'Links aus der App', paragraphs: ['Die App enthält Links zu TypeWhisper im App Store, zur Leipzig Corpora Collection und zu Creative Commons. Sie öffnen sich nur, wenn du sie antippst. Danach gilt die Datenschutzerklärung des jeweiligen Anbieters.'] },
      { title: 'App Store und Absturzberichte', paragraphs: ['Den Download wickelt Apple ab. Hast du in den Einstellungen deines Geräts erlaubt, Analysedaten mit App-Entwicklern zu teilen, stellt Apple uns Absturzberichte und zusammengefasste Nutzungszahlen ohne deinen Namen bereit. Das kannst du dort jederzeit ausschalten.'] },
      { title: 'Daten löschen', paragraphs: ['Wenn du SwipeCoach löschst, entfernt das Betriebssystem auch die Daten der App vom Gerät.'] },
      { title: 'Nachrichten an uns', paragraphs: ['Schreibst du uns eine E-Mail, verwenden wir deine Adresse und deine Nachricht nur, um dir zu antworten.'] },
    ],
    contactTitle: 'Fragen zum Datenschutz', contactText: 'Verantwortlich ist Marco Hillger. Du erreichst uns unter:',
  },
  en: {
    meta: { title: 'Privacy policy for SwipeCoach', description: 'SwipeCoach collects no data. Swipes and progress are processed only on your device.' },
    back: 'Back to SwipeCoach', title: 'Privacy in SwipeCoach',
    intro: 'SwipeCoach collects no data. Everything the app needs for practice stays on your device. There is no account, no third-party advertising, no analytics service and no tracking.',
    updated: 'Effective from December 22, 2026',
    sections: [
      { title: 'What the app stores on your device', paragraphs: ['So that you can continue where you stopped, SwipeCoach stores your results for each lesson and word, the days on which you practiced, the number of your swipes and the word you practiced last. It also stores your settings for language and keyboard layout.'] },
      { title: 'What happens to your swipes', paragraphs: ['The app evaluates every swipe directly on the device. The path of your finger is not stored and not transmitted.', 'SwipeCoach only sees what you practice in the app itself. It does not install a keyboard and has no access to text in other apps.'] },
      { title: 'No transmission', paragraphs: ['SwipeCoach does not connect to the internet itself and contains no third-party software that does. We receive no data from the app.'] },
      { title: 'Backups', paragraphs: ['If you back up your device with iCloud or a computer, your progress can be part of that backup. You manage the backup with Apple’s tools. We have no access to it.'] },
      { title: 'Links in the app', paragraphs: ['The app contains links to TypeWhisper on the App Store, to the Leipzig Corpora Collection and to Creative Commons. They only open when you tap them. The privacy policy of the respective provider then applies.'] },
      { title: 'App Store and crash reports', paragraphs: ['Apple handles the download. If you have allowed your device to share analytics with app developers, Apple provides us with crash reports and aggregated usage figures without your name. You can turn this off in the settings of your device at any time.'] },
      { title: 'Deleting data', paragraphs: ['When you delete SwipeCoach, the operating system also removes the app’s data from the device.'] },
      { title: 'Messages to us', paragraphs: ['If you send us an email, we use your address and your message only to answer you.'] },
    ],
    contactTitle: 'Questions about privacy', contactText: 'Marco Hillger is responsible. You can reach us at:',
  },
  fr: {
    meta: { title: 'Politique de confidentialité de SwipeCoach', description: 'SwipeCoach ne collecte aucune donnée. Vos gestes et vos progrès sont traités uniquement sur votre appareil.' },
    back: 'Retour à SwipeCoach', title: 'Confidentialité dans SwipeCoach',
    intro: 'SwipeCoach ne collecte aucune donnée. Tout ce dont l’app a besoin pour l’entraînement reste sur votre appareil. Il n’y a ni compte, ni publicité de tiers, ni service d’analyse, ni suivi.',
    updated: 'En vigueur à partir du 22 décembre 2026',
    sections: [
      { title: 'Ce que l’app enregistre sur votre appareil', paragraphs: ['Pour que vous puissiez reprendre là où vous vous êtes arrêté, SwipeCoach enregistre vos résultats par leçon et par mot, les jours où vous vous êtes entraîné, le nombre de vos gestes et le dernier mot travaillé. S’y ajoutent vos réglages de langue et de disposition du clavier.'] },
      { title: 'Ce que deviennent vos gestes', paragraphs: ['L’app évalue chaque geste directement sur l’appareil. Le tracé de votre doigt n’est ni enregistré ni transmis.', 'SwipeCoach ne voit que ce que vous faites dans l’app. Elle n’installe pas de clavier et n’a pas accès aux textes des autres apps.'] },
      { title: 'Aucune transmission', paragraphs: ['SwipeCoach n’établit elle-même aucune connexion à internet et ne contient aucun logiciel tiers qui le ferait. Nous ne recevons aucune donnée de l’app.'] },
      { title: 'Sauvegardes', paragraphs: ['Si vous sauvegardez votre appareil avec iCloud ou un ordinateur, vos progrès peuvent faire partie de cette sauvegarde. Vous la gérez avec les outils d’Apple. Nous n’y avons pas accès.'] },
      { title: 'Liens dans l’app', paragraphs: ['L’app contient des liens vers TypeWhisper dans l’App Store, vers la Leipzig Corpora Collection et vers Creative Commons. Ils ne s’ouvrent que si vous les touchez. La politique de confidentialité du fournisseur concerné s’applique alors.'] },
      { title: 'App Store et rapports d’incident', paragraphs: ['Apple gère le téléchargement. Si vous avez autorisé votre appareil à partager des données d’analyse avec les développeurs, Apple nous fournit des rapports d’incident et des chiffres d’utilisation agrégés, sans votre nom. Vous pouvez désactiver ce partage à tout moment dans les réglages de votre appareil.'] },
      { title: 'Supprimer les données', paragraphs: ['Lorsque vous supprimez SwipeCoach, le système supprime aussi les données de l’app de l’appareil.'] },
      { title: 'Vos messages', paragraphs: ['Si vous nous envoyez un e-mail, nous utilisons votre adresse et votre message uniquement pour vous répondre.'] },
    ],
    contactTitle: 'Questions de confidentialité', contactText: 'Le responsable est Marco Hillger. Vous pouvez nous écrire à :',
  },
  es: {
    meta: { title: 'Política de privacidad de SwipeCoach', description: 'SwipeCoach no recopila datos. Tus gestos y tu progreso se procesan solo en tu dispositivo.' },
    back: 'Volver a SwipeCoach', title: 'Privacidad en SwipeCoach',
    intro: 'SwipeCoach no recopila datos. Todo lo que la app necesita para practicar se queda en tu dispositivo. No hay cuenta, ni publicidad de terceros, ni servicios de análisis, ni seguimiento.',
    updated: 'En vigor desde el 22 de diciembre de 2026',
    sections: [
      { title: 'Qué guarda la app en tu dispositivo', paragraphs: ['Para que puedas seguir donde lo dejaste, SwipeCoach guarda tus resultados por lección y palabra, los días en que has practicado, el número de gestos y la última palabra practicada. También guarda tus ajustes de idioma y de distribución del teclado.'] },
      { title: 'Qué pasa con tus gestos', paragraphs: ['La app evalúa cada gesto directamente en el dispositivo. El recorrido de tu dedo no se guarda ni se transmite.', 'SwipeCoach solo ve lo que practicas dentro de la app. No instala ningún teclado y no tiene acceso al texto de otras apps.'] },
      { title: 'Sin transmisión', paragraphs: ['SwipeCoach no se conecta por sí misma a internet y no contiene software de terceros que lo haga. No recibimos ningún dato de la app.'] },
      { title: 'Copias de seguridad', paragraphs: ['Si haces una copia de seguridad de tu dispositivo con iCloud o un ordenador, tu progreso puede formar parte de ella. La gestionas con las herramientas de Apple. Nosotros no tenemos acceso.'] },
      { title: 'Enlaces de la app', paragraphs: ['La app contiene enlaces a TypeWhisper en el App Store, a la Leipzig Corpora Collection y a Creative Commons. Solo se abren cuando los tocas. A partir de ahí se aplica la política de privacidad del proveedor correspondiente.'] },
      { title: 'App Store e informes de fallos', paragraphs: ['Apple gestiona la descarga. Si has permitido que tu dispositivo comparta datos de análisis con los desarrolladores, Apple nos facilita informes de fallos y cifras de uso agregadas, sin tu nombre. Puedes desactivarlo en cualquier momento en los ajustes de tu dispositivo.'] },
      { title: 'Borrar los datos', paragraphs: ['Al eliminar SwipeCoach, el sistema también borra del dispositivo los datos de la app.'] },
      { title: 'Mensajes que nos envías', paragraphs: ['Si nos escribes un correo, usamos tu dirección y tu mensaje solo para responderte.'] },
    ],
    contactTitle: 'Preguntas sobre privacidad', contactText: 'El responsable es Marco Hillger. Puedes escribirnos a:',
  },
  it: {
    meta: { title: 'Informativa sulla privacy di SwipeCoach', description: 'SwipeCoach non raccoglie dati. I tuoi gesti e i tuoi progressi vengono elaborati solo sul tuo dispositivo.' },
    back: 'Torna a SwipeCoach', title: 'Privacy in SwipeCoach',
    intro: 'SwipeCoach non raccoglie dati. Tutto ciò che serve all’app per gli esercizi resta sul tuo dispositivo. Non ci sono account, pubblicità di terzi, servizi di analisi o tracciamento.',
    updated: 'In vigore dal 22 dicembre 2026',
    sections: [
      { title: 'Che cosa salva l’app sul tuo dispositivo', paragraphs: ['Per farti riprendere da dove avevi interrotto, SwipeCoach salva i risultati per lezione e parola, i giorni in cui ti sei esercitato, il numero dei gesti e l’ultima parola esercitata. Salva anche le impostazioni della lingua e del layout della tastiera.'] },
      { title: 'Che cosa succede ai tuoi gesti', paragraphs: ['L’app valuta ogni gesto direttamente sul dispositivo. Il percorso del dito non viene salvato né trasmesso.', 'SwipeCoach vede solo ciò che fai negli esercizi dell’app. Non installa una tastiera e non ha accesso ai testi di altre app.'] },
      { title: 'Nessuna trasmissione', paragraphs: ['SwipeCoach non si collega da sola a internet e non contiene software di terzi che lo faccia. Non riceviamo alcun dato dall’app.'] },
      { title: 'Backup', paragraphs: ['Se esegui il backup del dispositivo con iCloud o un computer, i tuoi progressi possono farne parte. Il backup si gestisce con gli strumenti di Apple. Noi non vi abbiamo accesso.'] },
      { title: 'Link nell’app', paragraphs: ['L’app contiene link a TypeWhisper sull’App Store, alla Leipzig Corpora Collection e a Creative Commons. Si aprono solo quando li tocchi. Da quel momento vale l’informativa sulla privacy del rispettivo fornitore.'] },
      { title: 'App Store e segnalazioni di arresto anomalo', paragraphs: ['Apple gestisce il download. Se hai consentito al dispositivo di condividere i dati di analisi con gli sviluppatori, Apple ci fornisce segnalazioni di arresto anomalo e dati di utilizzo aggregati, senza il tuo nome. Puoi disattivare la condivisione in qualsiasi momento nelle impostazioni del dispositivo.'] },
      { title: 'Eliminare i dati', paragraphs: ['Quando elimini SwipeCoach, il sistema rimuove dal dispositivo anche i dati dell’app.'] },
      { title: 'Messaggi a noi', paragraphs: ['Se ci scrivi un’email, usiamo il tuo indirizzo e il tuo messaggio solo per risponderti.'] },
    ],
    contactTitle: 'Domande sulla privacy', contactText: 'Il responsabile è Marco Hillger. Puoi scriverci a:',
  },
}
