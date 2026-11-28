import type { BibleEvent } from './schema';

/**
 * Eras 12–14 (Life of Jesus, Acts & Apostolic Epistles, Later Church & Revelation)
 */
export const NT_EVENTS: BibleEvent[] = [
  // ===================== ERA 12: LIFE & MINISTRY OF JESUS =====================
  {
    id: 'evt-jesus-birth',
    eraId: 'era-gospels',
    chronologicalOrder: 43,
    title: 'Birth of Jesus in Bethlehem & John the Baptist’s Call',
    dateLabel: 'c. 6 – 4 BC',
    yearEstimate: -5,
    dateCertainty: 'well-attested',
    dateDebateNote:
      'Why was Jesus born "BC"? Sixth-century monk Dionysius Exiguus miscalculated the founding of Rome when inventing the BC/AD calendar. Since Herod the Great died in 4 BC (attested by Josephus and a lunar eclipse), Jesus was born c. 6–5 BC.',
    parallelTrack: 'gospels',
    parallelTrackLabel: 'Parallel Track: 4 Gospels (Matthew, Mark, Luke, John)',
    scriptureRefs: ['Luke 2:1-20', 'Matthew 2:1-12', 'John 1:1-14'],
    bookIds: ['mat', 'luk', 'jhn'],
    characterIds: ['char-mary', 'char-john-baptist', 'char-jesus'],
    locationIds: ['loc-bethlehem'],
    summary:
      'During Caesar Augustus’s reign and Herod’s final years, angel Gabriel announces births to Zechariah (John the Baptist) and Mary of Nazareth. Jesus is born in David’s ancestral town of Bethlehem, heralded to shepherds and Eastern Magi—the eternal Word (Logos) made flesh.',
    whyItMatters:
      'Breaks 400 years of prophetic silence and fulfills Micah 5:2, Isaiah 7:14, and the Abrahamic & Davidic covenants in one person.',
    fallbackExcerpt:
      'The Word became flesh, and lived among us. We saw his glory, such glory as of the one and only Son of the Father, full of grace and truth. (John 1:14 WEB)',
    researchNotes: [
      {
        title: 'Herod’s Death in 4 BC & the BC/AD Calendar Glitch',
        category: 'Historical Parallel',
        detail:
          'Jewish historian Flavius Josephus records that Herod died shortly after a lunar eclipse and just before Passover—fixing his death to March/April 4 BC and confirming Jesus’ birth slightly prior.',
      },
    ],
    illustrationMotif: 'nativity-star',
    imageCaption: 'Plate XLIII — Incarnation in Bethlehem of Judea (c. 5 BC)',
  },
  {
    id: 'evt-jesus-ministry',
    eraId: 'era-gospels',
    chronologicalOrder: 44,
    title: 'Galilean Ministry, Sermon on the Mount & Calling the Twelve',
    dateLabel: 'AD 26 – 29/30',
    yearEstimate: 28,
    dateCertainty: 'well-attested',
    parallelTrack: 'gospels',
    parallelTrackLabel: 'Parallel Track: 4 Gospels Running Simultaneously',
    scriptureRefs: ['Mark 1:9-20', 'Matthew 5:1-16', 'Luke 15:11-32', 'John 6:1-14'],
    bookIds: ['mat', 'mrk', 'luk', 'jhn'],
    characterIds: ['char-jesus', 'char-john-baptist', 'char-peter', 'char-john-apostle'],
    locationIds: ['loc-capernaum'],
    summary:
      'Baptized by John in the Jordan during Tiberius’s 15th year (Luke 3:1), Jesus bases His three-year ministry in Capernaum on the Sea of Galilee. He calls twelve disciples (mirroring Israel’s 12 tribes), delivers the Sermon on the Mount, heals the sick, teaches in parables, and demonstrates authority over nature and sin.',
    whyItMatters:
      'All four Gospels run side-by-side here—Matthew highlighting Old Testament fulfillment, Mark emphasizing rapid action, Luke spotlighting outcasts, and John unpacking Jesus’ divine identity.',
    fallbackExcerpt:
      'The time is fulfilled, and God’s Kingdom is at hand! Repent, and believe in the Good News. (Mark 1:15 WEB)',
    researchNotes: [
      {
        title: '1st-Century Galilee Boat & Capernaum Synagogue',
        category: 'Archaeology',
        detail:
          'Excavations at Capernaum revealed the black basalt foundation of the 1st-century synagogue where Jesus taught (Luke 7:5) and an adjacent house venerated since the 1st century as Peter’s home. In 1986, a 2,000-year-old fishing boat ("Jesus Boat") emerged from Sea of Galilee mud.',
      },
    ],
    illustrationMotif: 'galilee-ministry',
    imageCaption: 'Plate XLIV — Kingdom Proclamation Around the Sea of Galilee (AD 27–30)',
  },
  {
    id: 'evt-crucifixion-resurrection',
    eraId: 'era-gospels',
    chronologicalOrder: 45,
    title: 'Passion Week, Crucifixion Under Pilate & Resurrection',
    dateLabel: 'AD 30 (or AD 33)',
    yearEstimate: 30,
    dateCertainty: 'debated',
    dateDebateNote:
      'Astronomical calendars narrow Passover Friday during Pontius Pilate’s governorship (AD 26–36) to two primary dates: April 7, AD 30 or April 3, AD 33.',
    parallelTrack: 'gospels',
    parallelTrackLabel: 'Parallel Track: Climax of All Four Gospels',
    scriptureRefs: ['Luke 22:14-20', 'Mark 15:21-39', 'John 19:28-30', 'Matthew 28:1-20'],
    bookIds: ['mat', 'mrk', 'luk', 'jhn'],
    characterIds: ['char-jesus', 'char-mary', 'char-peter', 'char-john-apostle'],
    locationIds: ['loc-moriah-jerusalem'],
    summary:
      'Entering Jerusalem at Passover, Jesus institutes the Lord’s Supper ("the new covenant in my blood"), is betrayed by Judas, tried before Caiaphas and Roman prefect Pontius Pilate, and crucified at Golgotha. On the third day, women discover the empty tomb; the risen Christ appears to His followers and issues the Great Commission.',
    whyItMatters:
      'The epicenter of Christian faith and the climax of the entire biblical storyline—reconciling humanity to God and launching the global mission.',
    fallbackExcerpt:
      'He is not here, for he has risen, just like he said... Go and make disciples of all nations. (Matt 28:6, 19 WEB)',
    researchNotes: [
      {
        title: 'Pilate Stone (Caesarea) & Caiaphas Ossuary (Jerusalem)',
        category: 'Artifact',
        detail:
          'A carved limestone dedication stone from Caesarea Maritima confirms "Pontius Pilatus, Prefect of Judea" (AD 26–36); in 1990, an ornate 1st-century limestone bone box inscribed "Joseph son of Caiaphas" was unearthed south of Jerusalem.',
        sourceHint: 'Israel Museum, Jerusalem',
      },
      {
        title: 'Non-Christian Roman & Jewish Attestation (Tacitus & Josephus)',
        category: 'Historical Parallel',
        detail:
          'Roman historian Tacitus (Annals 15.44, c. AD 116) independently records that "Christus... suffered the extreme penalty during the reign of Tiberius at the hands of one of our procurators, Pontius Pilatus."',
      },
    ],
    illustrationMotif: 'cross-empty-tomb',
    imageCaption: 'Plate XLV — The Cross & Empty Tomb Outside Jerusalem (AD 30/33)',
  },

  // ===================== ERA 13: ACTS & APOSTOLIC EPISTLES =====================
  {
    id: 'evt-pentecost',
    eraId: 'era-early-church',
    chronologicalOrder: 46,
    title: 'Pentecost & Birth of the Jerusalem Church',
    dateLabel: 'AD 30 / 33',
    yearEstimate: 33,
    dateCertainty: 'well-attested',
    parallelTrack: 'main',
    scriptureRefs: ['Acts 2:1-47', 'Acts 7:54-60'],
    bookIds: ['act'],
    characterIds: ['char-peter', 'char-john-apostle', 'char-paul'],
    locationIds: ['loc-moriah-jerusalem'],
    summary:
      'Fifty days after Passover during the Festival of Weeks (Shavuot/Pentecost), the Holy Spirit descends with wind and tongues of fire. Multilingual crowds hear the gospel in their own languages—reversing Babel! Peter preaches and 3,000 believe; soon Stephen becomes the first martyr while young Saul of Tarsus watches.',
    whyItMatters:
      'Launches the Church age and reverses the linguistic scattering of Genesis 11 (Babel) into a unified international family.',
    fallbackExcerpt:
      'They were all filled with the Holy Spirit, and began to speak with other languages, as the Spirit gave them the ability to speak. (Acts 2:4 WEB)',
    researchNotes: [
      {
        title: 'Southern Steps Mikva’ot (Ritual Baths) in Jerusalem',
        category: 'Archaeology',
        detail:
          'Excavations directly outside the Temple Mount’s southern entrance uncovered dozens of 1st-century limestone ritual immersion pools (mikva’ot)—explaining practically how 3,000 new believers were baptized in a single day (Acts 2:41).',
      },
    ],
    illustrationMotif: 'pentecost-flame',
    imageCaption: 'Plate XLVI — Reversal of Babel at Pentecost (Acts 2)',
  },
  {
    id: 'evt-paul-conversion',
    eraId: 'era-early-church',
    chronologicalOrder: 47,
    title: 'Conversion of Saul of Tarsus on the Damascus Road',
    dateLabel: 'c. AD 34 – 36',
    yearEstimate: 35,
    dateCertainty: 'well-attested',
    parallelTrack: 'main',
    scriptureRefs: ['Acts 9:1-22', 'Galatians 1:11-24'],
    bookIds: ['act', 'gal'],
    characterIds: ['char-paul'],
    locationIds: ['loc-damascus'],
    summary:
      'Pharisee and zealous persecutor Saul of Tarsus marches toward Damascus with arrest warrants for followers of "the Way." Blinded by a blinding light and confronted directly by the risen Jesus ("Saul, why are you persecuting me?"), he is transformed into the Apostle to the Gentiles.',
    whyItMatters:
      'The single greatest biographical pivot in church history—turning Christianity’s fiercest opponent into the author of 13 New Testament letters.',
    fallbackExcerpt:
      'Saul, Saul, why do you persecute me?... He is my chosen vessel to bear my name before the nations and kings. (Acts 9:4, 15 WEB)',
    researchNotes: [
      {
        title: 'King Aretas IV Ethnarch in Damascus (2 Cor 11:32)',
        category: 'Historical Parallel',
        detail:
          'Paul mentions escaping Damascus under Nabataean King Aretas IV (ruled 9 BC – AD 40), independently anchoring his conversion to the mid-30s AD.',
      },
    ],
    illustrationMotif: 'pentecost-flame',
    imageCaption: 'Plate XLVII — Encounter on the Road to Damascus (Acts 9)',
  },
  {
    id: 'evt-jerusalem-council',
    eraId: 'era-early-church',
    chronologicalOrder: 48,
    title: 'Jerusalem Council & Earliest NT Letters (James & Galatians)',
    dateLabel: 'c. AD 48 – 49',
    yearEstimate: 49,
    dateCertainty: 'well-attested',
    parallelTrack: 'epistles',
    parallelTrackLabel: 'Parallel Track: Early Epistles Inside Acts 15 (James, Galatians)',
    scriptureRefs: ['Acts 15:1-29', 'Galatians 2:15-21', 'James 1:22-27'],
    bookIds: ['act', 'jas', 'gal'],
    characterIds: ['char-james-brother', 'char-peter', 'char-paul'],
    locationIds: ['loc-moriah-jerusalem', 'loc-antioch'],
    summary:
      'As Gentiles flood into the church in Antioch and Galatia, a crisis erupts: must non-Jews be circumcised and keep Mosaic Law to be saved? Led by James (Jesus’ brother), Peter, and Paul, the Jerusalem Council declares salvation is by grace alone. Right around this pivotal window, James and Galatians—the earliest NT books—are penned.',
    whyItMatters:
      'Prevents Christianity from remaining a small Jewish sect and demonstrates why Galatians & James are chronologically ~8 years older than Romans.',
    fallbackExcerpt:
      'We believe that we are saved through the grace of the Lord Jesus, just as they are. (Acts 15:11 WEB)',
    researchNotes: [
      {
        title: 'Why NT Letters Pre-Date Most Written Gospels',
        category: 'Textual Note',
        detail:
          'Beginners are often surprised that James (~AD 45–49), Galatians (~AD 48), and 1 Thessalonians (~AD 50) were circulating in churches BEFORE the Gospels of Mark, Matthew, Luke, and John were published.',
      },
    ],
    illustrationMotif: 'epistle-scroll',
    imageCaption: 'Plate XLVIII — The Jerusalem Council Decree (Acts 15; AD 49)',
  },
  {
    id: 'evt-paul-mission-1-2',
    eraId: 'era-early-church',
    chronologicalOrder: 49,
    title: 'Paul’s 1st & 2nd Journeys: Into Europe & 1–2 Thessalonians',
    dateLabel: 'AD 46 – 52',
    yearEstimate: 51,
    dateCertainty: 'well-attested',
    parallelTrack: 'epistles',
    parallelTrackLabel: 'Parallel Track: 1–2 Thessalonians Written from Corinth (Acts 18)',
    scriptureRefs: ['Acts 16:9-34', 'Acts 18:1-17', '1 Thessalonians 4:13-18'],
    bookIds: ['act', '1th', '2th'],
    characterIds: ['char-paul'],
    locationIds: ['loc-antioch', 'loc-philippi', 'loc-corinth'],
    summary:
      'Sent from Antioch, Paul evangelizes Cyprus and Asia Minor, then crosses the Aegean Sea into Europe—planting churches in Philippi, Thessalonica, Berea, Athens, and Corinth. During his 18-month stay in Corinth (AD 50–52), he writes 1 and 2 Thessalonians.',
    whyItMatters:
      'Carries the gospel onto European soil and provides the single tightest external chronological anchor in the entire New Testament (the Delphi Gallio Inscription, AD 51).',
    fallbackExcerpt:
      'Come over into Macedonia and help us... Believe in the Lord Jesus Christ, and you will be saved. (Acts 16:9, 31 WEB)',
    researchNotes: [
      {
        title: 'The Delphi Gallio Inscription (AD 51 Anchor Date)',
        category: 'Artifact',
        detail:
          'An official limestone rescript of Emperor Claudius discovered at Delphi names "Lucius Junius Gallio, my friend and proconsul of Achaia" in AD 51–52—pinpointing Paul’s trial before Gallio in Acts 18:12 to the exact summer of AD 51!',
        sourceHint: 'Delphi Archaeological Museum, Greece',
      },
      {
        title: 'Erastus Inscription in Ancient Corinth',
        category: 'Archaeology',
        detail:
          'A Latin pavement stone excavated near Corinth’s theater reads: "Erastus in return for his aedileship [city treasurer] paved this at his own expense"—likely the same Erastus greeted in Romans 16:23.',
      },
    ],
    illustrationMotif: 'mediterranean-ship',
    imageCaption: 'Plate XLIX — Crossing to Macedonia & the Bema of Corinth (Acts 16–18)',
  },
  {
    id: 'evt-paul-ephesus-romans',
    eraId: 'era-early-church',
    chronologicalOrder: 50,
    title: 'Paul’s 3rd Journey: Ephesus, 1–2 Corinthians & Romans',
    dateLabel: 'AD 53 – 57',
    yearEstimate: 57,
    dateCertainty: 'well-attested',
    parallelTrack: 'epistles',
    parallelTrackLabel: 'Parallel Track: 1–2 Corinthians & Romans (Acts 19–20)',
    scriptureRefs: ['Acts 19:23-41', '1 Corinthians 13:1-13', 'Romans 8:1-39'],
    bookIds: ['act', '1co', '2co', 'rom'],
    characterIds: ['char-paul'],
    locationIds: ['loc-ephesus', 'loc-corinth'],
    summary:
      'Paul spends nearly three fruitful years in Ephesus (sparking a silversmith riot in the 24,000-seat theater), writing 1 Corinthians to address church fractures and 2 Corinthians from Macedonia. Spending winter AD 57 in Corinth, he dictates his theological masterpiece—the Epistle to the Romans—before carrying relief aid to Jerusalem.',
    whyItMatters:
      'Clarifies why Romans appears FIRST among Paul’s letters canonically (longest, 16 chapters) even though it was written near the climax of his third missionary journey.',
    fallbackExcerpt:
      'There is therefore now no condemnation to those who are in Christ Jesus... Neither death, nor life... will be able to separate us from God’s love. (Rom 8:1, 38-39 WEB)',
    researchNotes: [
      {
        title: 'Great Theater of Ephesus & Temple of Artemis',
        category: 'Archaeology',
        detail:
          'Visitors to Ephesus (Selçuk, Turkey) can still stand in the exact 24,000-seat marble amphitheater where silversmiths chanted "Great is Artemis of the Ephesians!" for two hours (Acts 19:28–34).',
      },
    ],
    illustrationMotif: 'mediterranean-ship',
    imageCaption: 'Plate L — Ephesus Theater & the Letter to Rome (AD 55–57)',
  },
  {
    id: 'evt-paul-rome-prison',
    eraId: 'era-early-church',
    chronologicalOrder: 51,
    title: 'Paul’s Roman House Arrest & the Prison Epistles',
    dateLabel: 'AD 60 – 62',
    yearEstimate: 61,
    dateCertainty: 'well-attested',
    parallelTrack: 'epistles',
    parallelTrackLabel: 'Parallel Track: Ephesians, Philippians, Colossians & Philemon (Acts 28)',
    scriptureRefs: ['Acts 28:16-31', 'Philippians 2:5-11', 'Ephesians 2:8-10', 'Philemon 1:8-18'],
    bookIds: ['act', 'eph', 'php', 'col', 'phm'],
    characterIds: ['char-paul'],
    locationIds: ['loc-rome'],
    summary:
      'Arrested in Jerusalem and surviving a Mediterranean shipwreck on Malta, Paul arrives in Rome chained to imperial Praetorian guards. Under two years of rented house arrest (where Acts abruptly ends), Paul writes four joy-filled "Prison Epistles": Ephesians, Philippians, Colossians, and Philemon.',
    whyItMatters:
      'Shows how the gospel reached Caesar’s own household in Rome—and proves Paul’s letters weren’t ivory-tower essays, but pastoral dispatches from chains.',
    fallbackExcerpt:
      'For by grace you have been saved through faith, and that not of yourselves; it is the gift of God. (Eph 2:8 WEB)',
    researchNotes: [
      {
        title: 'Why Acts Ends Abruptly at AD 62',
        category: 'Textual Note',
        detail:
          'Luke finishes Acts with Paul still alive under house arrest—mentioning neither the Great Fire of Rome (AD 64), Paul’s martyrdom (c. AD 67), nor Jerusalem’s fall (AD 70)—strongly indicating Luke completed Luke–Acts around AD 62.',
      },
    ],
    illustrationMotif: 'epistle-scroll',
    imageCaption: 'Plate LI — Chained Ambassador in Imperial Rome (Acts 28)',
  },

  // ===================== ERA 14: LATER CHURCH & REVELATION =====================
  {
    id: 'evt-nero-pastorals',
    eraId: 'era-later-epistles',
    chronologicalOrder: 52,
    title: 'Nero’s Persecution, Pastoral Letters & Martyrdom of Peter & Paul',
    dateLabel: 'AD 64 – 67',
    yearEstimate: 66,
    dateCertainty: 'well-attested',
    parallelTrack: 'epistles',
    parallelTrackLabel: 'Parallel Track: 1–2 Timothy, Titus, 1–2 Peter, Hebrews, Jude',
    scriptureRefs: ['2 Timothy 4:6-8', '1 Peter 4:12-16', 'Hebrews 12:1-2'],
    bookIds: ['1ti', '2ti', 'tit', '1pe', '2pe', 'heb', 'jud'],
    characterIds: ['char-paul', 'char-peter'],
    locationIds: ['loc-rome'],
    summary:
      'After the Great Fire of Rome (AD 64), Emperor Nero scapegoats Christians with brutal executions. Peter writes 1–2 Peter strengthening scattered churches; Paul writes 1 Timothy, Titus, and—from a cold Roman dungeon—2 Timothy ("I have fought the good fight"). Early church testimony places both apostles’ martyrdoms in Rome under Nero.',
    whyItMatters:
      'Marks the handoff from the first-generation apostles to enduring written Scripture and local church elders.',
    fallbackExcerpt:
      'I have fought the good fight. I have finished the course. I have kept the faith. (2 Tim 4:7 WEB)',
    researchNotes: [
      {
        title: '1 Clement (c. AD 95) & Tacitus on Nero’s Persecution',
        category: 'Historical Parallel',
        detail:
          'Within 30 years of the event, Clement of Rome writes to Corinth citing Peter and Paul as "the noble examples of our own generation" martyred in Rome, corroborating Tacitus’s account of Nero’s AD 64 persecution.',
      },
    ],
    illustrationMotif: 'epistle-scroll',
    imageCaption: 'Plate LII — Final Apostolic Testaments Under Nero (AD 64–67)',
  },
  {
    id: 'evt-temple-destroyed-70',
    eraId: 'era-later-epistles',
    chronologicalOrder: 53,
    title: 'Destruction of Jerusalem & the Second Temple by Rome',
    dateLabel: 'AD 70 (August)',
    yearEstimate: 70,
    dateCertainty: 'well-attested',
    parallelTrack: 'main',
    scriptureRefs: ['Mark 13:1-2', 'Luke 21:20-24'],
    bookIds: ['mrk', 'luk', 'heb'],
    characterIds: ['char-john-apostle'],
    locationIds: ['loc-moriah-jerusalem'],
    summary:
      'Following the First Jewish-Roman Revolt (AD 66–73), Roman legions under General Titus breach Jerusalem and burn the Second Temple to the ground—precisely fulfilling Jesus’ Olivet prophecy ("not one stone left upon another"). Animal sacrifices cease permanently; rabbinic Judaism and the Christian church fully diverge.',
    whyItMatters:
      'A watershed historical anchor: explains why the book of Hebrews (written just before AD 70) focuses so urgently on Jesus replacing Temple sacrifices, and sets the backdrop for John’s later writings.',
    fallbackExcerpt:
      'Do you see these great buildings? There will not be left here one stone on another, which will not be thrown down. (Mark 13:2 WEB)',
    researchNotes: [
      {
        title: 'Arch of Titus in Rome (AD 81)',
        category: 'Artifact',
        detail:
          'Standing in the Roman Forum today, the marble relief inside the Arch of Titus vividly depicts Roman soldiers parading the golden seven-branched Menorah and Table of Showbread looted from Jerusalem’s Temple in AD 70.',
      },
    ],
    illustrationMotif: 'exile-babylon',
    imageCaption: 'Plate LIII — Fall of the Second Temple & the Arch of Titus (AD 70)',
  },
  {
    id: 'evt-john-patmos',
    eraId: 'era-later-epistles',
    chronologicalOrder: 54,
    title: 'Apostle John’s Late Letters & the Revelation on Patmos',
    dateLabel: 'c. AD 85 – 96',
    yearEstimate: 95,
    dateCertainty: 'well-attested',
    parallelTrack: 'epistles',
    parallelTrackLabel: 'Parallel Track: Johannine Writings (John, 1–3 John, Revelation)',
    scriptureRefs: ['1 John 4:7-10', 'Revelation 1:9-18', 'Revelation 21:1-5', 'Revelation 22:1-5'],
    bookIds: ['jhn', '1jn', '2jn', '3jn', 'rev'],
    characterIds: ['char-john-apostle', 'char-jesus'],
    locationIds: ['loc-ephesus', 'loc-patmos'],
    summary:
      'The last surviving original apostle, John ministers from Ephesus in old age—writing his Gospel and three letters centering on love and truth. Exiled to the Aegean island of Patmos during Emperor Domitian’s reign, John receives the apocalyptic vision of Revelation addressed to seven Asian churches, culminating in New Heaven, New Earth, and the restored Tree of Life.',
    whyItMatters:
      'Closes the 66-book Bible in perfect symmetry with Genesis 1–2: the curse is lifted, the nations are healed, and God once again dwells face-to-face with humanity.',
    fallbackExcerpt:
      'Behold, God’s dwelling is with people... He will wipe away every tear from their eyes. Death will be no more... Behold, I am making all things new. (Rev 21:3-5 WEB)',
    researchNotes: [
      {
        title: 'Imperial Ruler Cult in Roman Asia Minor (Domitian)',
        category: 'Cultural Context',
        detail:
          'All seven cities of Revelation 2–3 (Ephesus, Smyrna, Pergamum, Thyatira, Sardis, Philadelphia, Laodicea) sit on a clockwise Roman postal loop in western Turkey—home to massive temples honoring Emperor Domitian as "Lord and God" (Dominus et Deus), explaining Revelation’s sharp anti-empire imagery.',
      },
      {
        title: 'Rylands Papyrus P52 (c. AD 125)',
        category: 'Artifact',
        detail:
          'Discovered in Egypt, this credit-card-sized fragment of John 18:31–38 is the oldest surviving New Testament manuscript—dated just ~30 years after John originally wrote his Gospel in Ephesus.',
        sourceHint: 'John Rylands Library, Manchester',
      },
    ],
    illustrationMotif: 'patmos-vision',
    imageCaption: 'Plate LIV — Patmos Vision & the Tree of Life Restored (Revelation 21–22)',
  },
];
