/**
 * Full Google Play store listings, rendered on /versions/[slug].
 *
 * Copy is adapted from the published Play listings and rewritten in the
 * Word Rhythm voice: morning / day / evening beats, calm language, no
 * feature shouting. Headings carry emoji in the store — here they are
 * plain text to match the site's quiet tone.
 *
 * Add a version here and its detail page renders it automatically.
 */

export type ListingBlock =
  | { text: string[] }
  | { list: string[] };

export interface ListingSection {
  heading: string;
  blocks: ListingBlock[];
}

export interface StoreListing {
  /** Opening paragraphs, shown in the "About this app" block. */
  intro: string[];
  /** Localised intro used instead of `intro` when the app serves a language. */
  introZh?: string[];
  sections: ListingSection[];
  /** Closing lines shown after the section grid. */
  closing: string[];
}

const kjv: StoreListing = {
  intro: [
    "Word Rhythm: KJV Bible is a free, offline King James Bible built for the rhythm of everyday life — read in the morning, pause during the day, rest in the evening.",
    "Not just a Bible app, but a guided devotional system: Scripture, reflection, and prayer, shaped around the moments you actually live in.",
  ],
  sections: [
    {
      heading: "Morning — begin with Scripture",
      blocks: [
        {
          list: [
            "Start the day with a verse, its meaning, and a short reflection",
            "A structured morning devotional flow",
            "Keeps the first moments of the day anchored in God’s Word",
          ],
        },
      ],
    },
    {
      heading: "Day — Take a Break when you need one",
      blocks: [
        {
          list: [
            "“How are you feeling today?” — find verses that speak to your emotions",
            "Emotion-based devotionals for peace, anxiety, strength, hope, and comfort",
            "Each pause gives you Verse + Meaning + Reflection + Prayer",
            "Topic guidance for Faith, Love, Forgiveness, Wisdom",
            "Designed to help you apply God’s Word in daily life",
            "A personalized experience that grows with you",
          ],
        },
      ],
    },
    {
      heading: "Evening — wind down and rest",
      blocks: [
        { text: ["End the day with prayer, peace, and restoration."] },
        {
          list: [
            "A structured evening devotional flow",
            "Sleep Audio: gentle nighttime Scripture reading with soft pacing and quiet pauses",
            "Peaceful background sounds for a more restful bedtime",
            "Simple and non-disruptive — made for lying in bed, resting quietly, or drifting into sleep",
          ],
        },
        {
          text: [
            "Whether you are stressed, emotionally overwhelmed, or simply having trouble slowing down at night, Sleep Audio opens a quiet space for comfort, reflection, and rest.",
          ],
        },
      ],
    },
    {
      heading: "Read — the offline KJV Bible",
      blocks: [
        {
          list: [
            "Full King James Version, offline — no internet required",
            "Clean, distraction-free reading experience",
            "Instant navigation to any book, chapter, or verse",
            "Scroll or slide reading modes",
            "Adjustable font size with light and dark themes",
          ],
        },
      ],
    },
    {
      heading: "Listen — audio anywhere",
      blocks: [
        {
          list: [
            "Built-in text-to-speech audio Bible",
            "Listen while commuting, walking, or resting",
            "Adjustable voice speed and pitch",
          ],
        },
      ],
    },
    {
      heading: "Plans — twenty-one days, or three hundred and sixty-five",
      blocks: [
        {
          list: [
            "21-day guided devotional journeys for focus and renewal",
            "365-day plans for long-term spiritual growth",
            "Simple daily reading plans for beginners",
            "Advanced structured plans for deeper Bible engagement",
            "Track progress and stay consistent",
          ],
        },
      ],
    },
    {
      heading: "Study — search every verse",
      blocks: [
        {
          list: [
            "Search all 31,102 KJV verses instantly",
            "Search by keyword, phrase, topic, or emotion",
            "Quick verse locator — jump straight to any Scripture",
            "Built-in definitions for archaic KJV words",
          ],
        },
      ],
    },
    {
      heading: "Memorize — one verse at a time",
      blocks: [
        {
          list: [
            "Save verses for memorization",
            "A simple four-step rhythm: New → Seen → Practice → Mastered",
            "Designed for daily Scripture memory practice",
            "Helps you go deeper in God’s Word over time",
          ],
        },
      ],
    },
    {
      heading: "Keep the rhythm — gentle tracking",
      blocks: [
        {
          list: [
            "Daily reading streaks",
            "Verses and chapters completed",
            "Gentle reminders to build consistency",
            "Visual progress tracking over time",
          ],
        },
      ],
    },
    {
      heading: "A verse on your home screen",
      blocks: [{ list: ["Daily verse widget"] }],
    },
    {
      heading: "Save, note, and share",
      blocks: [
        {
          list: [
            "Bookmark your favorite verses",
            "Add personal notes to Scripture",
            "Create and share beautiful verse images",
            "Share encouragement with others",
          ],
        },
      ],
    },
    {
      heading: "Backup & sync",
      blocks: [
        {
          list: [
            "Back up notes, bookmarks, and progress",
            "Sync across devices with Google Drive",
          ],
        },
      ],
    },
    {
      heading: "Optional Pro features",
      blocks: [
        { text: ["Free to use, with optional upgrades:"] },
        {
          list: [
            "Full devotional access",
            "Advanced reading plans",
            "Ad-free experience",
          ],
        },
      ],
    },
  ],
  closing: [
    "Read in the morning. Pause during the day. Rest in the evening.",
    "Word Rhythm: KJV Bible keeps Scripture in the rhythm of your everyday life.",
    "Read. Reflect. Pray. Grow.",
  ],
};

const asv: StoreListing = {
  intro: [
    "Word Rhythm: ASV Bible brings the American Standard Version into the rhythm of everyday life — read in the morning, pause during the day, rest in the evening.",
    "The ASV is valued for its accuracy and faithful translation. Here it comes with devotionals, reading plans, and study tools that keep you returning to God’s Word.",
  ],
  sections: [
    {
      heading: "Morning — begin with Scripture",
      blocks: [
        {
          list: [
            "Daily devotionals and Bible reflections",
            "Read Genesis, Psalms, the Gospels, Revelation — wherever your reading lands",
            "A few quiet minutes before the day starts moving",
          ],
        },
      ],
    },
    {
      heading: "Day — Take a Break when you need one",
      blocks: [
        {
          list: [
            "Take a Break: short Scripture moments in the middle of a busy day",
            "Find Bible verses by emotion and life situation",
            "Encouragement when you have no time for anything long",
          ],
        },
      ],
    },
    {
      heading: "Evening — wind down and rest",
      blocks: [
        {
          list: [
            "Evening devotionals written for peaceful reflection",
            "End the day with something steady and true",
          ],
        },
      ],
    },
    {
      heading: "Read — the ASV Bible",
      blocks: [
        {
          list: [
            "The complete American Standard Version",
            "Light and dark reading themes",
            "Continue reading where you left off",
            "Easy navigation by book and chapter",
          ],
        },
      ],
    },
    {
      heading: "Plans — reading that sticks",
      blocks: [
        {
          list: [
            "Bible reading plans for daily spiritual growth",
            "Build consistent reading habits over time",
          ],
        },
      ],
    },
    {
      heading: "Study — search the text",
      blocks: [
        {
          list: [
            "Powerful AI-assisted Bible search",
            "Look up a verse without scrolling through chapters",
          ],
        },
      ],
    },
    {
      heading: "Save, note, and share",
      blocks: [
        {
          list: [
            "Bookmark your favorite verses",
            "Personal notes and highlights",
            "Share encouraging passages",
          ],
        },
      ],
    },
  ],
  closing: [
    "Read in the morning. Pause during the day. Rest in the evening.",
    "Built for anyone who wants distraction-free Bible reading with helpful study tools — whether you are a new believer or have read Scripture for years.",
    "Read. Reflect. Pray. Grow.",
  ],
};

const web: StoreListing = {
  intro: [
    "Word Rhythm: WEB Bible puts the World English Bible into the rhythm of everyday life — read in the morning, pause during the day, rest in the evening.",
    "The WEB is a modern English translation designed to make Scripture clear and accessible, while remaining faithful to the biblical text.",
  ],
  sections: [
    {
      heading: "Morning — begin with Scripture",
      blocks: [
        {
          list: [
            "Daily devotional content connected to Scripture",
            "Reflect on the meaning of selected verses",
            "Take a quiet moment with God’s Word before the day begins",
          ],
        },
      ],
    },
    {
      heading: "Day — Take a Break when you need one",
      blocks: [
        {
          list: [
            "Return to Scripture whenever you need encouragement, wisdom, or peace",
            "Discover passages related to different situations and emotions",
            "Use prayer and reflection to deepen your reading",
          ],
        },
      ],
    },
    {
      heading: "Evening — wind down and rest",
      blocks: [
        {
          list: [
            "Evening-focused Bible reading",
            "Peaceful Scripture moments before sleep",
            "Listen to Scripture with supported audio features",
            "Create a calm routine centered on God’s Word",
          ],
        },
      ],
    },
    {
      heading: "Read — the offline WEB Bible",
      blocks: [
        {
          list: [
            "The complete World English Bible, offline",
            "Clean, comfortable reading experience",
            "Adjustable font size for easier reading",
            "Continue reading from where you left off",
            "Browse books, chapters, and verses easily",
          ],
        },
      ],
    },
    {
      heading: "Find any verse quickly",
      blocks: [
        {
          list: [
            "Search by word or phrase",
            "View results grouped by book",
            "Highlight matching words in results",
            "Quickly select and open verses",
          ],
        },
      ],
    },
    {
      heading: "Explore — topics and themes",
      blocks: [
        {
          list: [
            "Explore verses by topic and theme",
            "Save meaningful verses for later",
            "Copy and share Scripture easily",
          ],
        },
      ],
    },
    {
      heading: "Plans — a rhythm that fits",
      blocks: [
        {
          list: [
            "Follow structured Bible reading plans",
            "Choose plans for different reading rhythms",
            "Keep track of your progress",
          ],
        },
      ],
    },
  ],
  closing: [
    "Read in the morning. Pause during the day. Rest in the evening.",
    "Built around one simple goal: make it easier to spend time in Scripture every day. The Bible remains at the center.",
    "Read. Reflect. Pray. Return to God’s Word.",
  ],
};

const rvr: StoreListing = {
  intro: [
    "Word Rhythm: Biblia RVR carries the Reina-Valera through the rhythm of everyday life — read in the morning, pause during the day, reflect in the evening.",
    "A simple, close companion for creating a daily moment with God: read the Bible, reflect on its teaching, and find words of peace, hope, and strength when you need them most.",
  ],
  sections: [
    {
      heading: "Morning — begin with Scripture",
      blocks: [
        {
          list: [
            "Daily devotionals built on Bible verses",
            "A short reflection, or a deeper devotional when you have more time",
            "A few minutes each day to draw closer to God",
          ],
        },
      ],
    },
    {
      heading: "Day — Take a Break when you need one",
      blocks: [
        {
          list: [
            "Take a Break: a pause during the day with a selection of verses and reflections",
            "“¿Cómo te sientes hoy?” — verses for worry, sadness, tiredness, gratitude, or joy",
            "Receive encouragement and comfort through God’s Word",
          ],
        },
      ],
    },
    {
      heading: "Evening — wind down and rest",
      blocks: [
        {
          list: [
            "Night reflection: end the day with calm reading and thoughts of peace",
            "Rest your heart by meditating on God’s Word",
          ],
        },
      ],
    },
    {
      heading: "Read — the Reina-Valera Bible",
      blocks: [
        {
          list: [
            "The complete Reina-Valera Bible — every book and chapter",
            "Explore God’s Word easily",
            "Personalize your reading and continue where you left off",
          ],
        },
      ],
    },
    {
      heading: "Listen — audio anywhere",
      blocks: [
        {
          list: [
            "Use read-aloud to listen to the verses",
            "Let audio accompany your reading and reflection",
          ],
        },
      ],
    },
    {
      heading: "Study — advanced Bible search",
      blocks: [
        {
          list: [
            "Find verses by words, topics, or references",
            "Explore the Bible quickly and simply",
          ],
        },
      ],
    },
    {
      heading: "Save, mark, and share",
      blocks: [
        {
          list: [
            "Save your favorite verses",
            "Mark important passages",
            "Share God’s Word with family and friends",
          ],
        },
      ],
    },
  ],
  closing: [
    "Read in the morning. Pause during the day. Reflect in the evening.",
    "For generations of Spanish-speaking Christians, the Reina-Valera has been one of the most loved translations. Keep it close every day.",
    "Read. Reflect. Pray. Grow.",
  ],
};

const cuv: StoreListing = {
  introZh: [
    "道韵把和合本圣经放进生活的节奏里——早晨读经，白天稍作停留，夜里安然默想。",
    "几代华人信徒在教会崇拜、家庭敬拜、个人祷告中所读的，就是和合本。道韵把这份熟悉的经文带进你一天的每个时刻：清晨一处经文与一点默想，忙碌之中片刻的安稳，睡前安静的交托。",
    "经文可以离线阅读，读经计划不必追赶进度，断了也能随时回来。让神的话进入生活的节奏。",
  ],
  intro: [
    "Word Rhythm: 和合本圣经 brings the Chinese Union Version into the rhythm of everyday life — read in the morning, pause during the day, rest in the evening.",
    "For generations of Chinese Christians, the CUV has been the Bible read in churches, family worship, personal prayer, and everyday life. This app carries that familiar Scripture into every moment of your day.",
  ],
  sections: [
    {
      heading: "Morning — begin with Scripture",
      blocks: [
        {
          list: [
            "Start the morning in God’s Word with peace and clarity",
            "Open a related reflection straight from a verse",
            "Return to the chapter context whenever you want the whole picture",
          ],
        },
      ],
    },
    {
      heading: "Day — Take a Break when you need one",
      blocks: [
        {
          list: [
            "Take a quiet break and return to God’s Word",
            "Explore content for anxiety, stress, loneliness, hope, gratitude, and peace",
            "Start from how you feel, or from what you are facing",
            "Receive daily encouragement, prayerful insight, and relevant Scripture",
          ],
        },
      ],
    },
    {
      heading: "Evening — end the day in prayer",
      blocks: [
        {
          list: [
            "Close the day in prayer with Scripture",
            "Spend quiet moments with God throughout the day too",
          ],
        },
      ],
    },
    {
      heading: "Read — the complete CUV Bible",
      blocks: [
        {
          list: [
            "Read the complete Chinese Union Version Bible",
            "Navigate quickly by book, chapter, and verse",
            "Continue where you left off",
            "Clean reading experience with dark mode support",
          ],
        },
      ],
    },
    {
      heading: "Study — search with clarity",
      blocks: [
        {
          list: [
            "Search by keyword, exact phrase, or passage range",
            "View results grouped by book",
            "Copy, select, and share verses",
            "Use advanced search tools for deeper Bible study",
          ],
        },
      ],
    },
    {
      heading: "Explore — topics and guided search",
      blocks: [
        {
          list: [
            "Open preset topic searches from the menu",
            "Explore verses connected to common themes and life situations",
            "Choose simple guided search or more advanced tools",
          ],
        },
      ],
    },
    {
      heading: "Plans — build a lasting reading habit",
      blocks: [
        {
          list: [
            "Choose from one-year Bible plans, shorter plans, and guided journeys",
            "Follow daily progress at your own pace",
            "Grow through steady reading and reflection",
          ],
        },
      ],
    },
    {
      heading: "Listen, save, and share",
      blocks: [
        {
          list: [
            "Listen to Scripture with text-to-speech",
            "Save meaningful verses and add bookmarks",
            "Share encouragement with friends and family",
          ],
        },
      ],
    },
  ],
  closing: [
    "Read in the morning. Pause during the day. Rest in the evening.",
    "More than a Bible reader — a daily companion for Scripture, prayer, reflection, and spiritual growth. Whatever this day brings, Scripture has a word for you.",
    "Read. Reflect. Pray. Grow.",
  ],
};

const aa: StoreListing = {
  intro: [
    "Word Rhythm: Bíblia AA carries the Almeida Atualizada through the rhythm of everyday life — read in the morning, pause during the day, rest in the evening.",
    "Made to keep reading God’s Word simple, organized, and inspiring — for a moment of study, of prayer, or of rest, with resources that strengthen your walk with God.",
  ],
  sections: [
    {
      heading: "Morning — begin with Scripture",
      blocks: [
        {
          list: [
            "Daily devotionals: reflections drawn from the Scriptures",
            "A verse for the day",
            "Readings shaped for morning and night",
          ],
        },
      ],
    },
    {
      heading: "Day — Take a Break when you need one",
      blocks: [
        {
          list: [
            "Take a break: receive a short verse to renew your mind during the day",
            "Find passages for anxiety, fear, sadness, gratitude, hope, peace, and joy",
          ],
        },
      ],
    },
    {
      heading: "Evening — wind down and rest",
      blocks: [
        {
          list: [
            "Night readings to close the day",
            "Listen to the Scriptures before sleeping",
          ],
        },
      ],
    },
    {
      heading: "Read — the offline AA Bible",
      blocks: [
        {
          list: [
            "The complete Almeida Atualizada, read offline",
            "Quick search",
            "Verse highlighting",
            "Bookmarks and notes",
            "Reading history — pick up where you stopped",
          ],
        },
      ],
    },
    {
      heading: "Listen — audio anywhere",
      blocks: [
        {
          list: [
            "Listen to the Scriptures while walking, resting, or before sleeping",
          ],
        },
      ],
    },
    {
      heading: "Plans — build the daily habit",
      blocks: [
        { list: ["Organized reading plans for everyday reading"] },
      ],
    },
    {
      heading: "Simple by design",
      blocks: [
        {
          list: [
            "Clean, simple interface",
            "Dark mode",
            "Adjustable font size",
            "Share verses and keep favorites",
            "Works offline",
          ],
        },
      ],
    },
  ],
  closing: [
    "Read in the morning. Pause during the day. Rest in the evening.",
    "May this Bible help you grow in faith and remain daily in God’s Word.",
    "Read. Reflect. Pray. Grow.",
  ],
};

const lsg: StoreListing = {
  intro: [
    "Une Bible Louis Segond 1910 gratuite, rapide et entièrement hors ligne, pensée pour la lecture et pour la méditation quotidienne. Toutes les fonctions sont ouvertes, sans compte ni abonnement.",
    "Plus qu’une app de lecture : un parcours guidé pour bâtir un rythme spirituel à travers l’Écriture, la réflexion et la prière.",
  ],
  sections: [
    {
      heading: "Méditation quotidienne",
      blocks: [
        {
          list: [
            "« Ton cœur aujourd’hui » : des versets qui parlent à ce que tu ressens",
            "Par émotion (paix, force, espérance, patience, gratitude) ou par thème (foi, amour, pardon, sagesse)",
            "Chaque méditation : verset, signification, réflexion et prière",
            "« Pause avec Dieu » : une courte pause pour respirer, lire et prier",
            "Une expérience qui s’adapte à ta progression",
          ],
        },
      ],
    },
    {
      heading: "Bible Louis Segond 1910, hors ligne",
      blocks: [
        {
          list: [
            "Texte complet consultable sans internet : lire, chercher et méditer sans connexion",
            "Lecture claire et sans distraction",
            "Navigation instantanée vers livre, chapitre ou verset",
            "Lecture fluide : défilement ou diaporama",
            "Police, thèmes clair/sombre et largeur de colonne réglables",
          ],
        },
      ],
    },
    {
      heading: "Le rythme de ta journée",
      blocks: [
        {
          list: [
            "Matin : un verset, sa signification, une réflexion",
            "Soir : prière, paix et repos",
            "Nuit : prière pour le sommeil",
          ],
        },
      ],
    },
    {
      heading: "WordRhythm : la Parole au rythme de tes journées",
      blocks: [
        {
          text: [
            "Word = la Parole, Rhythm = le rythme : la Bible donne le tempo de tes matins, de tes soirées et de tes nuits, au lieu d’être un livre qu’on ouvre de temps en temps.",
            "Un verset pour commencer, une réflexion pour traverser, une prière pour terminer.",
          ],
        },
      ],
    },
    {
      heading: "Plans de lecture",
      blocks: [
        {
          list: [
            "Parcours guidés de 7 jours (foi, amour, pardon, sagesse, paix…), puis 21, 30, 40, 85 et 100 jours",
            "Plans d’un an : 365 jours canonique, chronologique ou de méditation",
            "Plan traditionnel sur 3 ans, avec suivi de progression et calendrier",
          ],
        },
      ],
    },
    {
      heading: "Recherche et étude",
      blocks: [
        {
          list: [
            "Recherche instantanée dans toute la Bible, par mot-clé ou expression",
            "Localisateur de verset : va droit au passage voulu",
            "Versets selon tes situations de vie et tes émotions",
            "Éclairages bibliques pour approfondir",
          ],
        },
      ],
    },
    {
      heading: "Mémoriser",
      blocks: [
        {
          list: [
            "Enregistre tes versets : « En cours », puis « Maîtrisé »",
            "Une pratique quotidienne simple, à ton rythme",
          ],
        },
      ],
    },
    {
      heading: "Suivi",
      blocks: [
        {
          list: [
            "Statistiques de lecture et récapitulatif mensuel",
            "Rappels en douceur pour garder la régularité",
          ],
        },
      ],
    },
    {
      heading: "Enregistrer et partager",
      blocks: [
        {
          list: [
            "Favoris, signets, notes et surlignages en plusieurs couleurs",
            "Bibliothèque d’étiquettes pour classer tes versets",
            "Partage de versets et création d’images bibliques",
            "Méditations sauvegardées pour retrouver tes lectures",
            "Widget du verset du jour sur ton écran d’accueil",
            "Sauvegarde et restauration de tes favoris, notes, surlignages et préférences depuis un fichier",
          ],
        },
      ],
    },
  ],
  closing: [
    "Tout est inclus, sans abonnement : méditations complètes, tous les plans de lecture, aucun compte à créer.",
    "Confidentialité : rien n’est collecté sans ton accord. Tu choisis à la première ouverture et tu peux changer d’avis dans les Paramètres.",
    "Reste dans la Parole. Trouve ton rythme.",
    "WordRhythm — la Parole au rythme de tes journées.",
    "Lis. Réfléchis. Prie. Grandis.",
  ],
};

const luther: StoreListing = {
  intro: [
    "Eine kostenlose, schnelle und vollständig offline nutzbare Bibel – gemacht für die Lesung und die tägliche Andacht. Alle Funktionen sind offen, ohne Konto und ohne Abonnement.",
    "Mehr als eine Lese-App: ein geführter Weg, durch die Schrift, die Besinnung und das Gebet einen geistlichen Rhythmus aufzubauen.",
  ],
  sections: [
    {
      heading: "Tägliche Andacht",
      blocks: [
        {
          list: [
            "„Ihr Herz heute“: Verse, die sprechen, was Sie gerade empfinden",
            "Nach Emotion (Frieden, Kraft, Hoffnung, Geduld, Dankbarkeit) oder nach Thema (Glaube, Liebe, Vergebung, Weisheit)",
            "Jede Andacht: Vers + Bedeutung + Besinnung + Gebet",
            "„Pause mit Gott“: eine kurze Pause zum Durchatmen, Lesen und Beten",
            "Eine Erfahrung, die sich Ihrem Fortschritt anpasst",
          ],
        },
      ],
    },
    {
      heading: "Lutherbibel 1912, offline",
      blocks: [
        {
          list: [
            "Der vollständige Text ohne Internet: lesen, suchen und meditieren ohne Verbindung",
            "Klares, ungestörtes Lesen",
            "Sofortiger Zugriff auf Buch, Kapitel oder Vers",
            "Flüssige Lektüre: Bildlauf oder Diashow",
            "Schriftart, helles/dunkles Thema und Spaltenbreite einstellbar",
          ],
        },
      ],
    },
    {
      heading: "Der Rhythmus Ihres Tages",
      blocks: [
        {
          list: [
            "Morgen: ein Vers, seine Bedeutung, eine Besinnung",
            "Abend: Gebet, Frieden und Ruhe",
            "Nacht: Gebet für den Schlaf und ruhige Lesung",
          ],
        },
      ],
    },
    {
      heading: "WordRhythm: das Wort im Rhythmus Ihres Tages",
      blocks: [
        {
          text: [
            "Word = das Wort, Rhythm = der Rhythmus: Die Bibel gibt den Takt Ihrer Morgen, Ihrer Abende und Ihrer Nächte vor – statt ein Buch zu sein, das man nur gelegentlich aufschlägt.",
            "Ein Vers zum Beginnen, eine Besinnung zum Durchhalten, ein Gebet zum Abschluss.",
          ],
        },
      ],
    },
    {
      heading: "Lesepläne",
      blocks: [
        {
          list: [
            "Geführte Wege über 7 Tage (Glaube, Liebe, Vergebung, Weisheit, Frieden …), dann 21, 30, 40, 85 und 100 Tage",
            "Jahrespläne: 365 Tage kanonisch, chronologisch oder als Meditationsplan",
            "Traditioneller 3-Jahres-Plan mit Fortschrittsverfolgung und Kalender",
          ],
        },
      ],
    },
    {
      heading: "Suchen und Studieren",
      blocks: [
        {
          list: [
            "Sofortige Suche in der ganzen Bibel, nach Stichwort oder Ausdruck",
            "Vers-Sucher: direkt zur gewünschten Stelle",
            "Verse nach Ihren Lebenssituationen und Emotionen",
            "Bibelliche Erläuterungen zur Vertiefung",
          ],
        },
      ],
    },
    {
      heading: "Auswendiglernen",
      blocks: [
        {
          list: [
            "Merken Sie sich Verse: erst „In Bearbeitung“, dann „Gemeistert“",
            "Eine einfache tägliche Praxis, in Ihrem Tempo",
          ],
        },
      ],
    },
    {
      heading: "Audio",
      blocks: [
        {
          list: [
            "Hören Sie die Bibel vorgelesen",
            "Automatische Wiedergabe: Kapitel für Kapitel, Buch für Buch, im Einzelstimmen-Modus",
            "Ideal, wenn Sie gestresst sind, überfordert wirken oder abends nicht zur Ruhe finden",
          ],
        },
      ],
    },
    {
      heading: "Fortschritt und Erinnerungen",
      blocks: [
        {
          list: [
            "Verfolgen Sie Ihren Leseweg: Tagesübersicht und Fortschritt im Leseplan",
            "Der traditionelle 3-Jahres-Plan mit Leseplan-Kalender",
            "Sanfte Erinnerungen, damit Sie dranbleiben – täglich und für Ihre Pausen mit Gott",
          ],
        },
      ],
    },
    {
      heading: "Speichern und Teilen",
      blocks: [
        {
          list: [
            "Favoriten, Lesezeichen, Notizen und Markierungen in mehreren Farben",
            "Etiketten-Bibliothek mit 96 vordefinierten biblischen Etiketten zum Ordnen Ihrer Verse",
            "Verse teilen und biblische Bildkarten erstellen",
            "Gespeicherte Andachten – finden Sie Ihre Lesungen wieder",
            "Widget mit dem Vers des Tages auf Ihrem Startbildschirm",
            "Sichern und Wiederherstellen Ihrer Favoriten, Notizen, Markierungen und Einstellungen aus einer Datei",
          ],
        },
      ],
    },
  ],
  closing: [
    "Alles inklusive, ohne Abonnement: vollständige Andachten, alle Lesepläne, kein Konto nötigt.",
    "Datenschutz: Es werden ohne Ihre Zustimmung keine Daten erhoben. Sie entscheiden beim ersten Öffnen und können Ihre Wahl jederzeit in den Einstellungen ändern.",
    "Bleiben Sie im Wort. Finden Sie Ihren Rhythmus.",
    "WordRhythm — das Wort im Rhythmus Ihres Tages.",
    "Lesen. Sinnen. Beten. Wachsen.",
  ],
};


const yoruba: StoreListing = {
  intro: [
    "Word Rhythm: Yorùbá + KJV is a free, offline Bible that carries two texts: the Open Yoruba Contemporary Bible (OYCB) and the King James Version. Not two apps, not two tabs — two translations placed against each other, verse by verse.",
    "For anyone who reads Yorùbá at home and studies in English, or who wants to see how a familiar verse reads in both: one setting decides which text you see, and every screen follows that decision.",
  ],
  sections: [
    {
      heading: "Two texts, one screen",
      blocks: [
        {
          list: [
            "Four display modes: Yorùbá only, KJV only, Yorùbá first, KJV first",
            "Switch modes from the reading menu — the choice is remembered and applied everywhere",
            "Bilingual modes stack the two texts in portrait: primary translation first, the other below it",
            "On tablets, landscape phones and unfolded foldables the two texts can sit side by side in parallel columns, and you can swap which one is on the left",
            "Highlights, notes, bookmarks, favourites and search results all render in the mode you chose",
            "Reading plans follow the same rule — a plan’s chapters look like the reader, not a third style",
          ],
        },
      ],
    },
    {
      heading: "Red letter in both texts",
      blocks: [
        {
          text: [
            "The words of Christ are red in the KJV, and independently marked in the Yorùbá text — the Yorùbá spans are generated from the quotation marks in the OYCB itself, not copied from the KJV’s character positions, which point at different words in a different language.",
          ],
        },
        {
          list: [
            "2,045 of the 2,056 verses the KJV marks as speech are covered in Yorùbá (99.46%)",
            "Eight of the rest are verses the OYCB does not contain; three are deliberately left unmarked where the text has no clear speech boundary",
            "In parallel columns each column is coloured from its own data, so a KJV range can never bleed into a Yorùbá line",
          ],
        },
      ],
    },
    {
      heading: "The whole Bible, offline",
      blocks: [
        {
          list: [
            "All 66 books in both translations, stored on your device",
            "Nothing to download, nothing to sign in to, no connection required — read on a plane, underground, or with no airtime",
            "The KJV runs to 31,102 verses; the OYCB carries 31,087",
            "For the 15 verses the modern Yorùbá text omits, Yorùbá-only mode shows [not in the Yorùbá text] instead of quietly substituting the KJV",
          ],
        },
      ],
    },
    {
      heading: "Search that forgives missing tone marks",
      blocks: [
        {
          list: [
            "Type plain “Olorun” and find “Ọlọ́run” — tone marks and underdots are optional",
            "Combine words with AND, OR, NOT and NEAR, or search an exact phrase",
            "Restrict a search to a book or a range of books",
            "Results render in your display mode, red letter included",
          ],
        },
      ],
    },
    {
      heading: "Read, study, keep",
      blocks: [
        {
          list: [
            "Highlights, bookmarks, notes and tags — each entry follows your display mode",
            "Verse memorisation with typed and blanked practice",
            "Daily reading plans, from a book at a time to the whole Bible",
            "Devotional cards: a short message, a reflection and a guided prayer",
            "Find Scripture by feeling, by life situation, by topic, or from the 100 most-searched verses",
            "Reading streaks and progress, kept quietly in the background",
          ],
        },
      ],
    },
    {
      heading: "Share it as text, a picture, or a video",
      blocks: [
        {
          list: [
            "Send a verse as text, as an image card, or as a short video in your own setting",
            "Choose either translation or both — the display mode travels with the share",
            "Every Yorùbá share carries the attribution its licence requires",
            "Home-screen widgets for the verse of the day and your favourites",
          ],
        },
      ],
    },
    {
      heading: "Listen — read-aloud",
      blocks: [
        {
          list: [
            "Text-to-speech playback of the passage you are reading",
            "The KJV reads with an English voice; Yorùbá playback depends on whether your device offers a Yorùbá voice — where it does not, the app does not pretend to",
            "Playback continues with the screen off",
          ],
        },
      ],
    },
    {
      heading: "Bible Insights",
      blocks: [
        {
          text: [
            "Verse statistics, keyword trends and Bible facts, clearly labelled as built on the KJV corpus. They are study aids about the text, not a third translation.",
          ],
        },
      ],
    },
    {
      heading: "What stays in English",
      blocks: [
        {
          text: [
            "The app interface is English, and so are devotional reflections, reading-plan notes and audio meditations. That is a deliberate editorial decision while the Yorùbá devotional corpus is being reviewed, not a missing translation.",
          ],
        },
      ],
    },
  ],
  closing: [
    "Two translations, one screen — and after the first launch, no connection needed.",
    "Yorùbá: Biblica® Open Yoruba Contemporary Bible™ © 2009, 2017 Biblica, Inc. (CC BY-SA 4.0). KJV: public domain.",
    "Read. Reflect. Pray. Grow.",
  ],
};

const igbo: StoreListing = {
  intro: [
    "Word Rhythm: Igbo + KJV is a free, offline Bible that carries two texts: the Biblica Open Igbo Contemporary Bible (OICB) and the King James Version. Not two apps, not two tabs — two translations placed against each other, verse by verse.",
    "For anyone who reads Igbo at home and studies in English, or who wants to see how a familiar verse reads in both: one setting decides which text you see, and every screen follows that decision.",
  ],
  sections: [
    {
      heading: "Two texts, one screen",
      blocks: [
        {
          list: [
            "Four display modes: Igbo only, KJV only, Igbo first, KJV first",
            "Switch modes from the reading menu — the choice is remembered and applied everywhere",
            "Bilingual modes stack the two texts in portrait: primary translation first, the other below it",
            "On tablets, landscape phones and unfolded foldables the two texts can sit side by side in parallel columns, and you can swap which one is on the left",
            "Highlights, notes, bookmarks, favourites and search results all render in the mode you chose",
            "Reading plans follow the same rule — a plan’s chapters look like the reader, not a third style",
          ],
        },
      ],
    },
    {
      heading: "Red letter from the Igbo text itself",
      blocks: [
        {
          text: [
            "The words of Christ are red in the KJV, and independently marked in the Igbo text — the Igbo spans come from the translation’s own speaker markers, verse by verse, not copied from the KJV’s character positions, which point at different words in a different language.",
          ],
        },
        {
          list: [
            "2,038 Igbo verses carry the red letter; 1,414 of them are marked whole",
            "In parallel columns each column is coloured from its own data, so a KJV range can never bleed into an Igbo line",
          ],
        },
      ],
    },
    {
      heading: "The whole Bible, offline",
      blocks: [
        {
          list: [
            "All 66 books in both translations, stored on your device",
            "Every one of the 31,102 KJV verses has its Igbo text — no gaps, no placeholders",
            "Nothing to download, nothing to sign in to, no connection required — read on a plane, underground, or with no airtime",
          ],
        },
      ],
    },
    {
      heading: "Search that forgives missing diacritics",
      blocks: [
        {
          list: [
            "Type plain “uwa” and find “ụwa”, “Jisos” and find “Jisọs” — underdots are optional",
            "Combine words with AND, OR, NOT and NEAR, or search an exact phrase",
            "Results render in your display mode, red letter included",
          ],
        },
      ],
    },
    {
      heading: "Read, study, keep",
      blocks: [
        {
          list: [
            "Highlights, bookmarks, notes and tags — each entry follows your display mode",
            "Verse memorisation with typed and blanked practice",
            "Daily reading plans, from a book at a time to the whole Bible",
            "Devotional cards: a short message, a reflection and a guided prayer",
            "Find Scripture by feeling, by life situation, by topic, or from the 100 most-searched verses",
          ],
        },
      ],
    },
    {
      heading: "Share it as text, a picture, or a video",
      blocks: [
        {
          list: [
            "Send a verse as text, as an image card, or as a short video in your own setting",
            "Choose either translation or both — the display mode travels with the share",
            "Every Igbo share carries the attribution its licence requires",
            "Four home-screen widgets: today’s verse in light and dark, top verses, a take-a-break card, and a “how are you feeling” shortcut",
          ],
        },
      ],
    },
    {
      heading: "Listen — read-aloud",
      blocks: [
        {
          list: [
            "Text-to-speech playback of the passage you are reading, with your device’s voices",
            "The KJV reads with an English voice; Igbo playback depends on whether your device offers an Igbo voice — where it does not, the app does not pretend to",
          ],
        },
      ],
    },
    {
      heading: "Free, with ads",
      blocks: [
        {
          list: [
            "Free to read, supported by ads",
            "Longer devotional collections can open for one day after a short rewarded ad — optional, and never required for Bible reading, search or sharing",
            "Analytics and crash reports are opt-in and stay off until you agree",
            "Highlights, notes and plans are stored only on your device",
          ],
        },
      ],
    },
    {
      heading: "What stays in English",
      blocks: [
        {
          text: [
            "The app interface is English, and so are devotional reflections and reading-plan notes. That is a deliberate editorial decision while the Igbo devotional corpus is being prepared, not a missing translation.",
          ],
        },
      ],
    },
  ],
  closing: [
    "Two translations, one screen — and after the first launch, no connection needed.",
    "Igbo: Biblica® Open Igbo Contemporary Bible™ © 1980, 1988, 2019, 2020 Biblica, Inc. (CC BY-SA 4.0). KJV: public domain.",
    "Read. Reflect. Pray. Grow.",
  ],
};

const swahili: StoreListing = {
  intro: [
    "Word Rhythm: Swahili Bible is a free, offline Bible carrying one text: the Biblica Toleo Wazi Neno: Bibilia Takatifu (ONEN, the Open Kiswahili Contemporary Version). There is no second column here, because there is nothing to compare it against — the reading, the devotionals, the reading plans and the interface are all Kiswahili.",
    "It is built for the shape of a day rather than for a shelf: something to open in the morning, a short pause at midday, and a quiet reading before sleep.",
  ],
  sections: [
    {
      heading: "One text, in Kiswahili throughout",
      blocks: [
        {
          list: [
            "The complete Neno Bible — all 66 books, 31,102 verses, every one of them translated",
            "Menus, settings, search, help and the daily devotionals are in Kiswahili, not in English",
            "The text ships inside the app: no download on first open, no sign-in, no connection needed",
            "Read on a plane, underground, or with no airtime",
          ],
        },
      ],
    },
    {
      heading: "Red letter from the Neno text itself",
      blocks: [
        {
          text: [
            "The words of Christ are marked in red on 2,053 verses, and the marks come from the translation's own speaker markers rather than from the KJV's character positions, which would point at different words in a different language.",
          ],
        },
      ],
    },
    {
      heading: "The day in four movements",
      blocks: [
        {
          list: [
            "Asubuhi — a verse, its meaning and a short reflection to begin",
            "Mchana — a midday pause rather than a chapter you have to finish",
            "Jioni — an evening reading that closes the day in prayer",
            "Usiku — a before-bed devotional that opens in the evening and runs past midnight",
            "Each slot carries its own content; the fourth is a real slot, not a synonym for the third",
          ],
        },
      ],
    },
    {
      heading: "Pumzika kidogo — Take a Break",
      blocks: [
        {
          list: [
            "“Unajisikiaje?” — find Scripture by what you are feeling, not by where you left off",
            "Collections for worry, weariness, gratitude, hope and peace, each with reflection and prayer",
            "Topic guidance for faith, love, forgiveness and wisdom",
          ],
        },
      ],
    },
    {
      heading: "Search, and keep what you find",
      blocks: [
        {
          list: [
            "Search the whole Bible by word or by an exact phrase",
            "An apostrophe typed the other way round still matches — the index folds the whole apostrophe family to one character",
            "Highlights, bookmarks, notes and tags, each attached to the verse it belongs to",
            "Kukariri — memorise a verse and move it from Inaendelea to Umebobea as it sticks",
            "Reading plans with progress, including the traditional three-year cycle with a calendar view",
            "Reading statistics and streaks, kept quietly in the background",
            "Backup and restore a copy of your data to a folder on your own device",
          ],
        },
      ],
    },
    {
      heading: "Sikiliza — read-aloud",
      blocks: [
        {
          list: [
            "Text-to-speech playback of the passage you are reading, using your device's voices",
            "If your device has no Kiswahili voice installed, the read-aloud depends on what the system can offer — the app does not pretend otherwise",
          ],
        },
      ],
    },
    {
      heading: "Share it as text, a picture, or a video",
      blocks: [
        {
          list: [
            "Send a verse as plain text, as an image card, or as a short video recorded in your own setting",
            "Recording a video uses the camera and the microphone, and only while you are recording",
            "Widgets for today's verse, a Take a Break card, and a “how are you feeling” shortcut",
            "Every share carries the attribution the Neno licence requires",
          ],
        },
      ],
    },
    {
      heading: "Free, with ads",
      blocks: [
        {
          list: [
            "Free to read, with no account, no subscription and no in-app purchases",
            "The Bible reading screen carries no ad at all — only the home screen does, where a single banner sits at the top",
            "Banners and native ads elsewhere sit on a handful of secondary screens: the book picker, devotionals and reading plans",
            "Usage analytics and crash reports are opt-in and stay off until you agree",
            "Reading data stays on your device; nothing is uploaded unless you export or share it yourself",
          ],
        },
      ],
    },
  ],
  closing: [
    "Soma. Tafuta. Jifunze. Sikiliza.",
    "Kiswahili: Biblica® Toleo Wazi Neno: Bibilia Takatifu™ (ONEN) © 1984, 1989, 2009, 2015 Biblica, Inc. (CC BY-SA 4.0).",
    "Read. Reflect. Pray. Grow.",
  ],
};

const sv1917Quick: StoreListing = {
  intro: [
    "Svenska 1917 Bible quick is a focused, offline reader for the 1917 Swedish Church Bible. All 66 books and 31,152 verses live on the device, so the text opens wherever you are — on a train, offline at home, or during a quiet moment at church.",
    "It is the quick, basic member of the Word Rhythm family. There is no devotional layer in the way: just a fast Bible, thoughtful study tools, and a calm reading experience. Swedish is the default interface; English is available in Settings.",
  ],
  sections: [
    {
      heading: "Read comfortably",
      blocks: [
        {
          list: [
            "Continue Reading opens exactly where you left off",
            "Clean reading view with adjustable font size and font family",
            "Light and dark themes, with a red-letter setting",
            "Book / chapter / verse locator for instant navigation",
            "Chapter navigation buttons and a focused reading mode",
          ],
        },
      ],
    },
    {
      heading: "Find a verse quickly",
      blocks: [
        {
          list: [
            "Full-text search across the whole Bible",
            "Search by keyword, phrase, prefix or topic",
            "Grouped results by book, plus search history for recent queries",
            "Ready-made topic searches such as Love, Faith, Hope and Salvation",
          ],
        },
      ],
    },
    {
      heading: "Mark what matters",
      blocks: [
        {
          list: [
            "Five highlight colours with a clear meaning: Christ and gospel, God and promise, life and growth, hope and eternity, warning and sin",
            "Favourites, bookmarks and personal notes",
            "Topic, Doctrine and Life tags with stable keys, so your data stays portable across languages",
            "Highlights list with colour filters",
          ],
        },
      ],
    },
    {
      heading: "Remember Scripture",
      blocks: [
        {
          list: [
            "Four memorization levels",
            "Hide the text and review from the original text position",
            "Clear in-progress and mastered states",
            "Filter and sort your memorized verses",
          ],
        },
      ],
    },
    {
      heading: "Keep reading",
      blocks: [
        {
          list: [
            "Daily reading and a wide set of reading plans",
            "Reading statistics, streaks and progress",
            "Home-screen widgets with the daily verse or a favourite verse",
            "Optional on-device text-to-speech with selectable voice, rate and pitch",
            "Share verses as text or images",
          ],
        },
      ],
    },
    {
      heading: "Privacy and data",
      blocks: [
        {
          list: [
            "All reading data is stored locally on your device; there is no in-app cloud backup or sync",
            "Text-to-speech uses the Android system engine",
            "Analytics and crash reports are off unless you turn them on in Settings",
          ],
        },
      ],
    },
  ],
  closing: [
    "Read. Search. Mark. Memorize.",
    "Svenska 1917 (1917 års kyrkobibel) — public domain. Text reproduced verbatim from seven1m/open-bibles.",
    "Svenska 1917 Bibeln Snabb.",
  ],
};

const arabicQuick: StoreListing = {
  intro: [
    "الكتاب المقدس is a focused, offline reader for the Smith–Van Dyck Arabic Bible of 1865 — the edition Arabic readers simply call SVD. All 66 books and 31,104 verses ship on the device, fully vocalised, so the text opens wherever you are: on a train, offline at home, or in a quiet moment at church.",
    "It is the quick, basic member of the Word Rhythm family for Arabic readers. There is no devotional layer in the way — just a fast Bible, thoughtful study tools, and a calm right-to-left reading experience. Arabic is the default interface language; English is available in Settings.",
  ],
  sections: [
    {
      heading: "Read comfortably",
      blocks: [
        {
          list: [
            "Continue Reading opens exactly where you left off",
            "Right-to-left reading view with adjustable font size and font family — Amiri and IBM Plex Sans Arabic both ship with the app",
            "Light and dark themes, with a Words of Christ in red setting",
            "Book / chapter / verse locator for instant navigation",
            "Chapter navigation buttons and a focused reading mode",
          ],
        },
      ],
    },
    {
      heading: "Find a verse quickly",
      blocks: [
        {
          list: [
            "Full-text search across the whole Bible",
            "Search ignores the vowels — الله finds ٱللهُ — while the printed text keeps every haraka",
            "Phrase, prefix and exclusion operators, grouped results by book, plus search history",
            "Sixty ready-made topic searches in Arabic, such as love, faith, hope and salvation",
          ],
        },
      ],
    },
    {
      heading: "Mark what matters",
      blocks: [
        {
          list: [
            "Five highlight colours with a clear meaning: Christ and gospel, God and promise, life and growth, hope and eternity, warning and sin",
            "Favourites, bookmarks and personal notes",
            "Topic, Doctrine and Life tags stored under stable English keys with Arabic labels, so your data survives a language switch and a restore",
            "Highlights list with colour filters",
          ],
        },
      ],
    },
    {
      heading: "Remember Scripture",
      blocks: [
        {
          list: [
            "Step-by-step review with the text hidden",
            "Clear in-progress and mastered states",
            "Filter and sort your memorized verses",
          ],
        },
      ],
    },
    {
      heading: "Keep reading",
      blocks: [
        {
          list: [
            "Nineteen reading plans named in Arabic, from the three-year sequential plan to M'Cheyne, the New Testament in 100 days, Psalms and Proverbs",
            "Reading statistics, streaks and progress",
            "Home-screen widgets with the daily verse or a favourite verse",
            "Optional on-device text-to-speech with selectable voice, rate and pitch",
            "Share verses as text or images",
          ],
        },
      ],
    },
    {
      heading: "Privacy and data",
      blocks: [
        {
          list: [
            "Bookmarks, notes and reading progress are kept on your device, with no in-app cloud backup or sync; usage telemetry is separate",
            "Manual backup and restore to a file you choose through the system picker",
            "Text-to-speech uses the Android system engine and the Arabic voice on your device",
            "Analytics and crash reports are on by default, not opt-in, and can be switched off independently in Settings → Other Settings",
            "Analytics sends screen and feature interactions, truncated search terms and opened book, chapter and verse references; Firebase may also process IP-derived approximate location and automatic purchase events",
            "Crashlytics sends diagnostics; Firebase services use installation or instance identifiers, so telemetry is not completely anonymous and purchase events may be associated with other activity",
            "Turning off collection does not delete data already sent or guarantee that every SDK transmission stops immediately",
            "No advertising: no ad SDK or advertising ID, and advertising-related consent remains denied",
          ],
        },
      ],
    },
    {
      heading: "Optional development support",
      blocks: [
        {
          list: [
            "Free and complete without paying — no subscription, app account, credit balance or paid features",
            "Three optional, non-consumable one-time support products through Google Play, one per commemorative medal; a fourth Grand Slam tier is shown in the app as coming soon",
            "Each product can be bought at most once per Google Play account, and Google Play refuses the repeat purchase rather than charging again",
            "The app shows the current local-currency unit price returned by Google Play; its checkout shows the amount to pay, and the app does not estimate the total actually charged",
            "One product per checkout — there is no mixed-product cart and no in-app quantity selector",
            "Google Play handles the payment-card details; the app receives purchase information, including the product identifier and purchase token, acknowledges the purchase, and keeps only the earned medal in a local file",
            "Google Play stays the record of what you own: on a new install or device the app asks Play for the owned products and shows the medals again, so reinstalling does not mean paying twice",
            "There is no developer-run purchase backend; the local medal list is only a cache, and purchase history, refunds and payment questions stay with Google Play",
            "Support goes toward development and maintenance, not charitable or tax-exempt donations; the medal is a thank-you marker, not a digital item or a paid benefit",
          ],
        },
      ],
    },
  ],
  closing: [
    "Read. Search. Mark. Memorize.",
    "Smith–Van Dyck Arabic Bible (1865) — public domain.",
    "الكتاب المقدس (Arabic Bible quick).",
  ],
};

const krv: StoreListing = {
  intro: [
    "개역한글 성경 is a complete, offline Korean Bible built around the Korean Revised Version (개역한글). All 66 books and 31,085 verses live on the device, so the text opens wherever you are — no signal needed.",
    "Korean is the default interface language, with English available in Settings. The App is free with banner ads, and an optional Pro subscription removes ads and unlocks additional study tools. The full Bible text is free — Pro never gates Scripture.",
  ],
  sections: [
    {
      heading: "Read comfortably",
      blocks: [
        {
          list: [
            "Continue Reading opens exactly where you left off",
            "Clean reading view with adjustable font size and font family",
            "Light and dark themes, with comfortable night-time brightness",
            "Book / chapter / verse locator for instant navigation",
            "Chapter navigation buttons, slide view and auto-scroll",
          ],
        },
      ],
    },
    {
      heading: "Find a verse in Korean",
      blocks: [
        {
          list: [
            "Full-text search across all 31,085 verses, with the index ready on first launch",
            "Basic word, phrase and prefix search is free; advanced operators (OR, AND, NOT, NEAR, |) are part of Pro",
            "Sixty ready-made Korean topic searches, such as 사랑, 믿음, 소망 and 은혜",
            "Results grouped by book, with search history and expandable groups",
          ],
        },
      ],
    },
    {
      heading: "Mark what matters",
      blocks: [
        {
          list: [
            "Five highlight colours with a clear meaning: Christ and gospel, God and promise, life and growth, hope and eternity, warning and sin",
            "Colour-vision-friendly palette and custom highlight colours",
            "Favourites, bookmarks and personal notes",
            "Doctrine, Topic and Life tags stored under stable keys with Korean labels, so your data survives a language switch and a restore",
          ],
        },
      ],
    },
    {
      heading: "Remember Scripture",
      blocks: [
        {
          list: [
            "Three memorization levels, with the text hidden for review",
            "Clear in-progress and mastered states",
            "Filter and sort your memorized verses",
          ],
        },
      ],
    },
    {
      heading: "Keep reading",
      blocks: [
        {
          list: [
            "Nineteen reading plans named in Korean, from the three-year sequential plan to M'Cheyne, the New Testament in 100 days, Psalms, Proverbs, Acts and short topical plans",
            "Reading statistics, streaks and progress",
            "Home-screen widgets with the daily verse or a favourite verse",
            "Optional on-device text-to-speech with selectable voice, rate and pitch, and auto-continue across chapters and books",
            "Share verses as text or images",
            "Manual backup and restore to a JSON file you choose through the system picker",
          ],
        },
      ],
    },
    {
      heading: "Free, with an optional Pro subscription",
      blocks: [
        {
          list: [
            "Banner ads support free distribution; the complete Bible text is always free",
            "Pro is an optional monthly or yearly subscription through Google Play and can be cancelled any time in Google Play",
            "Pro removes ads and unlocks chapter summaries and review cards (chapter 1 of every book is free, and both chapter review and My Library export have a 7-day trial from install)",
            "Pro also unlocks advanced search operators, My Library export to CSV, Markdown, JSON or Notion, a custom share signature with control over the promotion link, and the weekly statistics card",
            "Prices, any introductory free trial and the amount charged are shown by Google Play before you confirm; subscriptions renew automatically unless cancelled",
            "Restore Purchase queries Google Play, so reinstalling on a new device does not mean paying twice",
          ],
        },
      ],
    },
    {
      heading: "Privacy and data",
      blocks: [
        {
          list: [
            "Reading data is stored locally on your device; there is no app account, in-app cloud backup or cloud sync",
            "Manual backup and restore exports a JSON file to a folder you choose; restore can merge or replace, and the file stays wherever you put it",
            "Text-to-speech uses the Android system engine and the voice available on your device",
            "Banner ads are served by Google AdMob with consent handled through Google's User Messaging Platform; declining consent keeps non-personalized ads, and active Pro subscribers see no ads",
            "Analytics and crash reports are on by default and can be switched off independently in Settings; in the EEA, UK and Switzerland the initial setting follows your choice on the ad consent form",
            "Analytics sends screen and feature interactions, truncated search terms, references to opened, bookmarked and shared verses, reading-plan activity, and paywall, purchase and entitlement events; Firebase may also process installation identifiers, IP-derived approximate location and automatic purchase events",
            "Crashlytics sends diagnostics; Firebase services use identifiers, so telemetry is not completely anonymous and purchase events may be associated with other activity",
            "Turning off collection does not delete data already sent or guarantee that every SDK transmission stops immediately",
          ],
        },
      ],
    },
  ],
  closing: [
    "Read. Search. Mark. Memorize.",
    "개역한글 (Korean Revised Version, 1952/1961) — public domain; 66 books, 31,085 verses.",
    "Not on Google Play yet — coming soon.",
  ],
};

export const listings: Record<string, StoreListing> = {
  kjv,
  asv,
  web,
  rvr,
  cuv,
  aa,
  lsg,
  luther,
  yoruba,
  igbo,
  swahili,
  "sv1917-quick": sv1917Quick,
  arabic: arabicQuick,
  krv,
};

export function getListing(slug: string): StoreListing | undefined {
  return listings[slug];
}
