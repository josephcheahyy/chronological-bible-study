import type { BibleEvent } from './schema';

/**
 * Eras 1–5 (Creation through Judges & Ruth)
 * Extra deep reference treatment on Eras 1–3 (Creation, Patriarchs + Job, Exodus).
 */
export const EARLY_EVENTS: BibleEvent[] = [
  // ===================== ERA 1: CREATION & PRIMEVAL HISTORY =====================
  {
    id: 'evt-creation',
    eraId: 'era-creation',
    chronologicalOrder: 1,
    title: 'Creation of the Cosmos & Humanity',
    dateLabel: 'In the Beginning',
    yearEstimate: -4000,
    dateCertainty: 'approximate',
    dateDebateNote:
      'Scholars and theologians hold varied views on the timeframe of Genesis 1 (young-earth ~4000 BC based on Ussher’s genealogy tally vs. old-earth/framework/cosmic-temple readings). The date anchor here is symbolic for timeline ordering.',
    parallelTrack: 'main',
    scriptureRefs: ['Genesis 1:1-31', 'Genesis 2:1-25'],
    bookIds: ['gen'],
    characterIds: ['char-adam', 'char-eve'],
    locationIds: ['loc-mesopotamia-eden'],
    summary:
      'God speaks an ordered, habitable cosmos into existence across six days, culminating in humanity (male and female) crafted in His image (Imago Dei) and placed in the Garden of Eden to steward creation, followed by Sabbath rest.',
    whyItMatters:
      'Establishes the Bible’s foundational worldview: one sovereign Creator (not rival warring deities), a fundamentally good material world, human dignity, and sacred vocation.',
    fallbackExcerpt:
      'In the beginning, God created the heavens and the earth... God created man in his own image. In God’s image he created him; male and female he created them. (Gen 1:1, 27 WEB)',
    researchNotes: [
      {
        title: 'Contrast with Enuma Elish (Babylonian Creation Myth)',
        category: 'Historical Parallel',
        detail:
          'Unlike the Mesopotamian Enuma Elish—where the cosmos arises from violent combat between gods and humans are made as slaves from slain rebel blood—Genesis portrays effortless creation by divine word and elevates humans as royal image-bearers.',
        sourceHint: 'Ancient Near Eastern Texts (ANET)',
      },
      {
        title: 'Cosmic Temple Inauguration Motif',
        category: 'Cultural Context',
        detail:
          'In Ancient Near Eastern literature, seven-day sequences commonly inaugurate a temple, ending with the deity "resting" (taking up rule) inside. Genesis 1–2 frames the entire universe as God’s temple and Eden as its inner sanctuary.',
      },
      {
        title: 'Four Rivers Anchoring Eden',
        category: 'Archaeology',
        detail:
          'Genesis 2:10–14 explicitly names the Tigris (Hiddekel) and Euphrates, situating primeval memory in the fertile Mesopotamian basin where the earliest agricultural civilizations emerged.',
      },
    ],
    illustrationMotif: 'creation',
    imageCaption: 'Plate I — Cosmic Order & the Rivers of Eden (Genesis 1–2)',
  },
  {
    id: 'evt-fall',
    eraId: 'era-creation',
    chronologicalOrder: 2,
    title: 'The Fall in Eden & the First Promise',
    dateLabel: 'Primeval Era',
    yearEstimate: -3950,
    dateCertainty: 'approximate',
    parallelTrack: 'main',
    scriptureRefs: ['Genesis 3:1-24'],
    bookIds: ['gen'],
    characterIds: ['char-adam', 'char-eve'],
    locationIds: ['loc-mesopotamia-eden'],
    summary:
      'Deceived by the serpent’s challenge to God’s truthfulness, Eve and Adam eat from the Tree of the Knowledge of Good and Evil. Shame, fractured relationships, mortality, and exile from Eden follow—yet God clothes them and promises an offspring who will crush the serpent’s head.',
    whyItMatters:
      'Genesis 3:15 (the "Protoevangelium" or first gospel) launches the central plotline of the entire Bible: how God will defeat evil and restore humanity to His presence.',
    fallbackExcerpt:
      'I will put hostility between you and the woman, and between your offspring and her offspring. He will bruise your head, and you will bruise his heel. (Gen 3:15 WEB)',
    researchNotes: [
      {
        title: 'Tree of Life & Cherubim Iconography',
        category: 'Archaeology',
        detail:
          'Winged guardian creatures (Akkadian karibu, Hebrew cherubim) flanking sacred trees appear extensively in Mesopotamian and Levantine palace reliefs as throne-room and temple protectors.',
      },
      {
        title: 'Eastward Exile Motif',
        category: 'Textual Note',
        detail:
          'Throughout Genesis 1–11, moving "east" (Eden’s east gate, Cain to Nod, builders to Shinar/Babel) signals progressive distance from God’s presence—later reversed when Israel’s Tabernacle entrance faces east.',
      },
    ],
    illustrationMotif: 'eden',
    imageCaption: 'Plate II — The Garden Gate & Guardian Cherubim (Genesis 3)',
  },
  {
    id: 'evt-cain-abel',
    eraId: 'era-creation',
    chronologicalOrder: 3,
    title: 'Cain, Abel & Early Civilization',
    dateLabel: 'Primeval Era',
    yearEstimate: -3800,
    dateCertainty: 'approximate',
    parallelTrack: 'main',
    scriptureRefs: ['Genesis 4:1-26', 'Genesis 5:1-32'],
    bookIds: ['gen'],
    characterIds: ['char-adam', 'char-eve', 'char-cain', 'char-abel', 'char-seth'],
    locationIds: ['loc-mesopotamia-eden'],
    summary:
      'Humanity’s first murder occurs when Cain kills his brother Abel in jealousy over rejected worship. Two lines emerge: Cain’s descendants pioneer cities, music, and metallurgy alongside escalating violence (Lamech), while Seth’s line preserves those who "call on the name of YHWH."',
    whyItMatters:
      'Shows that technological progress cannot cure human sin; introduces the lineage of Seth (including Enoch) that carries the redemptive promise to Noah.',
    fallbackExcerpt:
      'Yahweh said to Cain, "Where is Abel, your brother?" He said, "I don’t know. Am I my brother’s keeper?" (Gen 4:9 WEB)',
    researchNotes: [
      {
        title: 'Ten Pre-Flood Patriarchs vs. Sumerian King List',
        category: 'Artifact',
        detail:
          'The Weld-Blundell Prism (Sumerian King List, c. 1800 BC) also records extraordinarily long-lived pre-flood figures before a great deluge—though Sumerian reigns span tens of thousands of years whereas Genesis 5 caps lifespans under 1,000 years.',
        sourceHint: 'Ashmolean Museum, Oxford',
      },
      {
        title: 'Early Bronze-Age Crafts (Gen 4:20–22)',
        category: 'Cultural Context',
        detail:
          'Jabal (pastoral nomadism), Jubal (stringed/wind instruments), and Tubal-Cain (bronze and iron forging) trace the cultural foundations of Near Eastern society.',
      },
    ],
    illustrationMotif: 'eden',
    imageCaption: 'Plate III — Two Lineages: Cain’s Cities & Seth’s Covenant Line (Genesis 4–5)',
  },
  {
    id: 'evt-flood',
    eraId: 'era-creation',
    chronologicalOrder: 4,
    title: 'Noah, the Great Flood & Rainbow Covenant',
    dateLabel: 'c. 2500 – 2350 BC (traditional)',
    yearEstimate: -2450,
    dateCertainty: 'debated',
    dateDebateNote:
      'Dates vary widely depending on genealogical gaps in Genesis 5/11 and whether interpreters view the Flood as global or a catastrophic regional deluge over the ancient Near Eastern populated world.',
    parallelTrack: 'main',
    scriptureRefs: ['Genesis 6:5-22', 'Genesis 7:1-24', 'Genesis 8:1-22', 'Genesis 9:1-17'],
    bookIds: ['gen'],
    characterIds: ['char-noah'],
    locationIds: ['loc-ararat'],
    summary:
      'As violence fills the earth, God commissions righteous Noah to build a massive wooden ark. Floodwaters uncreate and cleanse the earth; after the ark settles in the mountains of Ararat, God establishes the Noahic Covenant—promising never again to destroy all life by flood, sealed with the rainbow.',
    whyItMatters:
      'Represents a cosmic "reset" (new creation) and establishes universal human accountability and the sanctity of human life (Gen 9:6) for all nations.',
    fallbackExcerpt:
      'I set my rainbow in the cloud, and it will be a sign of a covenant between me and the earth. (Gen 9:13 WEB)',
    researchNotes: [
      {
        title: 'Epic of Gilgamesh (Tablet XI) & Atrahasis',
        category: 'Artifact',
        detail:
          'Excavated from Ashurbanipal’s library at Nineveh, Tablet XI recounts Utnapishtim building a pitch-sealed boat, releasing birds (dove, swallow, raven), and offering sacrifices. Key difference: Babylonian gods flood humanity because humans are "too noisy," whereas Genesis attributes judgment to moral corruption.',
        sourceHint: 'British Museum (K.3375)',
      },
      {
        title: 'Ark Dimensions & Hydrodynamic Stability',
        category: 'Cultural Context',
        detail:
          'At 300 × 50 × 30 cubits (~137m × 23m × 13.7m), Noah’s ark is a rectangular barge with a 6:1 length-to-beam ratio—far more seaworthy than Gilgamesh’s unstable 120×120×120 cubit cube.',
      },
      {
        title: 'Mesopotamian Flood Silt Strata',
        category: 'Archaeology',
        detail:
          'Leonard Woolley’s 1929 excavations at Ur and Kish uncovered thick water-laid clay silt layers separating early cultural horizons—evidence of devastating regional flooding in the Tigris-Euphrates plain.',
      },
    ],
    illustrationMotif: 'flood',
    imageCaption: 'Plate IV — The Ark on Ararat & the Noahic Covenant (Genesis 6–9)',
  },
  {
    id: 'evt-babel',
    eraId: 'era-creation',
    chronologicalOrder: 5,
    title: 'Tower of Babel & Scattering of the Nations',
    dateLabel: 'c. 2200 BC',
    yearEstimate: -2200,
    dateCertainty: 'approximate',
    parallelTrack: 'main',
    scriptureRefs: ['Genesis 11:1-9'],
    bookIds: ['gen'],
    characterIds: ['char-noah'],
    locationIds: ['loc-babylon'],
    summary:
      'Refusing God’s command to fill the earth, unified humanity gathers on the plain of Shinar (Babylonia) to build a city and sky-reaching tower "to make a name for ourselves." God confuses their language and scatters them across the earth into distinct nations.',
    whyItMatters:
      'Explains the transition from universal primeval history (Gen 1–11) to God’s mission through one family (Abraham, Gen 12) to bless all scattered nations—ultimately reversed in tongues at Pentecost (Acts 2).',
    fallbackExcerpt:
      'Therefore its name was called Babel, because there Yahweh confused the language of all the earth. (Gen 11:9 WEB)',
    researchNotes: [
      {
        title: 'Mesopotamian Stepped Ziggurats & Baked Brick',
        category: 'Archaeology',
        detail:
          'Genesis 11:3 accurately describes alluvial Mesopotamian architecture where stone was scarce: kiln-fired mudbricks bound with bitumen (tar) mortar, epitomized by Etemenanki ("House of the Foundation of Heaven and Earth") in Babylon.',
      },
      {
        title: 'Wordplay: Bab-ilu vs. Hebrew Balal',
        category: 'Textual Note',
        detail:
          'Babylonians proudly called their city Bab-ilu ("Gate of God"). Genesis delivers sharp theological satire by linking it to the Hebrew verb balal ("to confuse").',
      },
    ],
    illustrationMotif: 'babel',
    imageCaption: 'Plate V — Ziggurat of Shinar & Linguistic Dispersion (Genesis 11)',
  },

  // ===================== ERA 2: THE PATRIARCHS & JOB =====================
  {
    id: 'evt-abram-call',
    eraId: 'era-patriarchs',
    chronologicalOrder: 6,
    title: 'The Call of Abram: Ur → Haran → Canaan',
    dateLabel: 'c. 2091 BC',
    yearEstimate: -2091,
    dateCertainty: 'approximate',
    dateDebateNote:
      'Conservative biblical chronologies place Abraham’s entry into Canaan c. 2091 BC (counting backward from a 1446 BC Exodus via Exod 12:40 and 1 Kgs 6:1); other scholars place the Patriarchs in the Middle Bronze Age (c. 1950–1750 BC).',
    parallelTrack: 'main',
    scriptureRefs: ['Genesis 11:27-32', 'Genesis 12:1-9'],
    bookIds: ['gen'],
    characterIds: ['char-abraham', 'char-sarah'],
    locationIds: ['loc-ur', 'loc-haran', 'loc-shechem'],
    summary:
      'God calls 75-year-old Abram out of idolatrous Mesopotamia with a threefold covenant promise: Land (Canaan), Offspring (a great nation despite Sarah’s barrenness), and Universal Blessing ("all families of the earth shall be blessed through you"). Abram journeys ~1,500 km along the Fertile Crescent to Shechem.',
    whyItMatters:
      'The hinge of the entire Old Testament. Every subsequent covenant, prophet, and New Testament claim about Jesus (Matt 1:1; Gal 3:8) traces back to Genesis 12:1–3.',
    fallbackExcerpt:
      'I will make of you a great nation. I will bless you and make your name great. You will be a blessing... All the families of the earth will be blessed through you. (Gen 12:2-3 WEB)',
    researchNotes: [
      {
        title: 'The Great Ziggurat of Ur (Excavated by Woolley)',
        category: 'Archaeology',
        detail:
          'Ur (Tell el-Muqayyar) was a cosmopolitan metropolis dedicated to the moon god Nanna (Sin)—the exact same deity worshiped at Haran—confirming why Joshua 24:2 notes Abram’s family originally served other gods.',
      },
      {
        title: 'Mari & Nuzi Tablets Confirm Patriarchal Customs',
        category: 'Artifact',
        detail:
          'Second-millennium BC cuneiform archives from Mari (on the Euphrates along Abram’s exact route) and Nuzi document nomadic Amorite names like "Abam-ram" and customs like adopting a household servant as heir (Eliezer, Gen 15:2) or using a maidservant for barrenness (Hagar, Gen 16).',
      },
    ],
    illustrationMotif: 'ziggurat',
    imageCaption: 'Plate VI — Departure from Ur of the Chaldeans (Genesis 12)',
  },
  {
    id: 'evt-job-testing',
    eraId: 'era-patriarchs',
    chronologicalOrder: 7,
    title: 'Job’s Testing & Wisdom Amid Suffering',
    dateLabel: 'c. 2050 – 1900 BC (Patriarchal Setting)',
    yearEstimate: -2050,
    dateCertainty: 'debated',
    dateDebateNote:
      'While the book’s final poetic composition may be later (Solomon’s era or Exile), every internal historical clue places Job’s life squarely in the Patriarchal Era—making it the earliest chronological wisdom book.',
    parallelTrack: 'wisdom',
    parallelTrackLabel: 'Parallel Track: Book of Job (Patriarchal Era)',
    scriptureRefs: ['Job 1:1-22', 'Job 2:1-10', 'Job 38:1-11', 'Job 42:1-17'],
    bookIds: ['job'],
    characterIds: ['char-job'],
    locationIds: ['loc-uz'],
    summary:
      'In the Land of Uz east of Canaan, righteous Job loses his children, wealth, and health in a cosmic test of disinterested faithfulness. Rejecting his friends’ rigid karma ("suffering always means secret sin"), Job demands an audience with God—and is humbled by God’s awe-inspiring speech from the whirlwind.',
    whyItMatters:
      'Resolves beginner confusion over why Job sits #18 in canonical Bibles: chronologically, Job belongs beside Abraham! It dismantles prosperity theology right at the dawn of biblical history.',
    fallbackExcerpt:
      'Yahweh gave, and Yahweh has taken away. Blessed be Yahweh’s name... I had heard of you by the hearing of the ear, but now my eye sees you. (Job 1:21; 42:5 WEB)',
    researchNotes: [
      {
        title: 'Five Internal Clues Dating Job to the Patriarchs',
        category: 'Textual Note',
        detail:
          '(1) Wealth measured in livestock, not coinage (Job 1:3); (2) Job acts as family priest offering burnt sacrifices without a Levitical priesthood (Job 1:5); (3) Uses patriarchal divine name El Shaddai ("Almighty") 31 times; (4) Mentions the qesitah coin/weight (Job 42:11, only elsewhere in Gen 33:19 & Josh 24:32); (5) Lives 140 years AFTER his trial (Job 42:16).',
      },
      {
        title: 'Ancient Near Eastern "Righteous Sufferer" Genre',
        category: 'Historical Parallel',
        detail:
          'Mesopotamian texts like Ludlul bel nemeqi ("I Will Praise the Lord of Wisdom") and the Babylonian Theodicy also wrestle with innocent suffering, yet Job uniquely insists on a single moral Creator who answers directly.',
      },
    ],
    illustrationMotif: 'job-suffering',
    imageCaption: 'Plate VII — The Whirlwind Speech in the Land of Uz (Book of Job)',
  },
  {
    id: 'evt-covenant-isaac',
    eraId: 'era-patriarchs',
    chronologicalOrder: 8,
    title: 'Covenant of the Pieces, Sodom & Birth of Isaac',
    dateLabel: 'c. 2080 – 2066 BC',
    yearEstimate: -2066,
    dateCertainty: 'approximate',
    parallelTrack: 'main',
    scriptureRefs: ['Genesis 15:1-21', 'Genesis 17:1-19', 'Genesis 21:1-7'],
    bookIds: ['gen'],
    characterIds: ['char-abraham', 'char-sarah', 'char-isaac'],
    locationIds: ['loc-hebron'],
    summary:
      'God ratifies His covenant with Abram by passing alone as a smoking firepot and flaming torch between severed animal halves (unconditional grace), foretelling Israel’s 400-year sojourn in Egypt. Renamed Abraham and Sarah, the elderly couple miraculously welcome Isaac ("he laughs") at ages 100 and 90.',
    whyItMatters:
      'Genesis 15:6 ("Abram believed Yahweh, and he counted it to him for righteousness") becomes Paul’s cornerstone text for justification by faith in Romans 4 and Galatians 3.',
    fallbackExcerpt:
      'He believed in Yahweh, who credited it to him for righteousness... Sarah conceived, and bore Abraham a son in his old age, at the set time of which God had spoken to him. (Gen 15:6; 21:2 WEB)',
    researchNotes: [
      {
        title: 'Royal Grant Covenant Ritual (Gen 15)',
        category: 'Cultural Context',
        detail:
          'Walking between halved animals was an ancient Near Eastern self-maledictory oath ("May I become like these animals if I break this treaty"). Remarkably, God puts Abraham to sleep and walks through alone—taking the curse of covenant breach upon Himself.',
      },
      {
        title: 'Cave of Machpelah at Hebron',
        category: 'Archaeology',
        detail:
          'Abraham’s legal purchase of the field and cave of Machpelah from Ephron the Hittite (Gen 23) reflects authentic Hittite real-estate transfer formulas (specifying trees and boundaries) and remains a monumental site in Hebron today.',
      },
    ],
    illustrationMotif: 'tent-journey',
    imageCaption: 'Plate VIII — Covenant Under the Stars at Mamre (Genesis 15–21)',
  },
  {
    id: 'evt-binding-isaac',
    eraId: 'era-patriarchs',
    chronologicalOrder: 9,
    title: 'The Binding of Isaac on Mount Moriah',
    dateLabel: 'c. 2050 BC',
    yearEstimate: -2050,
    dateCertainty: 'approximate',
    parallelTrack: 'main',
    scriptureRefs: ['Genesis 22:1-19'],
    bookIds: ['gen'],
    characterIds: ['char-abraham', 'char-isaac'],
    locationIds: ['loc-moriah-jerusalem', 'loc-hebron'],
    summary:
      'In the supreme test of faith, God commands Abraham to offer his promised son Isaac on a mountain in Moriah. At the decisive moment, the Angel of the LORD halts Abraham’s hand and provides a ram caught in a thicket as a substitute—naming the place Yahweh-Jireh ("The LORD Will Provide").',
    whyItMatters:
      'Explicitly rejects Canaanite child sacrifice while establishing substitutionary sacrifice on Mount Moriah—the exact mountain ridge where Solomon later built the Temple (2 Chr 3:1) and near where Jesus was crucified.',
    fallbackExcerpt:
      'Abraham said, "God will provide himself the lamb for a burnt offering, my son." So they went both of them together. (Gen 22:8 WEB)',
    researchNotes: [
      {
        title: 'Mount Moriah = Jerusalem’s Temple Mount',
        category: 'Textual Note',
        detail:
          '2 Chronicles 3:1 explicitly identifies the site of Solomon’s Temple as "Mount Moriah in Jerusalem," linking Abraham’s substitutionary ram directly to Israel’s later sacrificial system.',
      },
      {
        title: 'Polemic Against Canaanite Child Sacrifice',
        category: 'Cultural Context',
        detail:
          'Surrounding Bronze Age cultures practiced infant/child sacrifice to deities like Molech and Chemosh. Genesis 22 dramatizes that Israel’s God demands total trust yet refuses human sacrifice, providing His own substitute.',
      },
    ],
    illustrationMotif: 'tent-journey',
    imageCaption: 'Plate IX — The Akedah on Mount Moriah (Genesis 22)',
  },
  {
    id: 'evt-jacob-ladder',
    eraId: 'era-patriarchs',
    chronologicalOrder: 10,
    title: 'Jacob’s Flight, Bethel Vision & Twelve Sons',
    dateLabel: 'c. 1929 – 1909 BC',
    yearEstimate: -1920,
    dateCertainty: 'approximate',
    parallelTrack: 'main',
    scriptureRefs: ['Genesis 28:10-22', 'Genesis 32:22-32'],
    bookIds: ['gen'],
    characterIds: ['char-isaac', 'char-rebekah', 'char-jacob', 'char-joseph'],
    locationIds: ['loc-bethel', 'loc-haran'],
    summary:
      'After deceiving his father Isaac to steal Esau’s blessing, Jacob flees north to Haran. En route at Bethel he dreams of a stairway linking heaven and earth. After 20 tumultuous years marrying Leah and Rachel and fathering the heads of Israel’s 12 tribes, Jacob wrestles God at the Jabbok and is renamed Israel.',
    whyItMatters:
      'Transforms a flawed schemer into the father of the twelve tribes of Israel, showing God’s covenant advances through sovereign grace rather than human merit.',
    fallbackExcerpt:
      'Your name will no longer be called Jacob, but Israel; for you have fought with God and with men, and have prevailed. (Gen 32:28 WEB)',
    researchNotes: [
      {
        title: 'Bethel’s Stairway (Sullam) & Ziggurat Imagery',
        category: 'Cultural Context',
        detail:
          'The Hebrew word sullam ("stairway/ramp") recalls the stepped ramps of Mesopotamian temple towers—except here God initiates the bridge from heaven down to an undeserving fugitive.',
      },
      {
        title: 'Shepherd Contracts in Nuzi Tablets',
        category: 'Artifact',
        detail:
          'Ancient Mesopotamian herding contracts from Nuzi and Larsa stipulate exact wages, accountability for predator-killed sheep, and speckled-flock divisions matching Jacob’s 20-year dispute with Laban (Gen 30–31).',
      },
    ],
    illustrationMotif: 'tent-journey',
    imageCaption: 'Plate X — The Stairway at Bethel & Renaming of Israel (Genesis 28–32)',
  },
  {
    id: 'evt-joseph-sold',
    eraId: 'era-patriarchs',
    chronologicalOrder: 11,
    title: 'Joseph Sold into Slavery by His Brothers',
    dateLabel: 'c. 1898 BC',
    yearEstimate: -1898,
    dateCertainty: 'approximate',
    parallelTrack: 'main',
    scriptureRefs: ['Genesis 37:1-36'],
    bookIds: ['gen'],
    characterIds: ['char-jacob', 'char-joseph'],
    locationIds: ['loc-hebron'],
    summary:
      'Resentful of Jacob’s favoritism (the ornate tunic) and Joseph’s prophetic dreams, Joseph’s older brothers strip him, throw him in a cistern at Dothan, and sell him to Midianite/Ishmaelite spice traders bound for Egypt for 20 shekels of silver.',
    whyItMatters:
      'Sets in motion the providential bridge between Canaan and Egypt—how God turns human betrayal into the preservation of the covenant family.',
    fallbackExcerpt:
      'They drew and lifted up Joseph out of the pit, and sold Joseph to the Ishmaelites for twenty pieces of silver. They brought Joseph into Egypt. (Gen 37:28 WEB)',
    researchNotes: [
      {
        title: 'Historical Price of a Slave = 20 Shekels of Silver',
        category: 'Archaeology',
        detail:
          'Middle Bronze Age legal codes (Code of Hammurabi and Mari tablets, c. 1900–1750 BC) list the exact going price of a slave at 20 shekels of silver—rising to 30 shekels by Moses’ time (Exod 21:32) and 50–60 shekels in the 1st millennium BC. This internal price inflation matches the biblical chronology.',
      },
      {
        title: 'Beni Hasan Tomb Painting (c. 1890 BC)',
        category: 'Artifact',
        detail:
          'An Egyptian Middle Kingdom tomb mural at Beni Hasan depicts a caravan of Semitic Asiatics ("Aamu") entering Egypt wearing colorful woven tunics, carrying spices and lyres—a vivid visual match for Genesis 37.',
      },
    ],
    illustrationMotif: 'egypt-pyramid',
    imageCaption: 'Plate XI — Caravan from Dothan to the Nile Delta (Genesis 37)',
  },
  {
    id: 'evt-joseph-egypt',
    eraId: 'era-patriarchs',
    chronologicalOrder: 12,
    title: 'Joseph’s Rise to Vizier & Jacob’s Move to Goshen',
    dateLabel: 'c. 1885 – 1876 BC',
    yearEstimate: -1876,
    dateCertainty: 'approximate',
    parallelTrack: 'main',
    scriptureRefs: ['Genesis 41:1-57', 'Genesis 45:1-15', 'Genesis 50:15-26'],
    bookIds: ['gen'],
    characterIds: ['char-jacob', 'char-joseph'],
    locationIds: ['loc-goshen'],
    summary:
      'After unjust imprisonment in Potiphar’s house, Joseph interprets Pharaoh’s dreams of seven years of plenty and seven years of famine, rising to Vizier (second-in-command) of Egypt. When famine drives his brothers to Egypt, Joseph forgives them and relocates Jacob’s entire 70-person clan to fertile Goshen.',
    whyItMatters:
      'Closes Genesis with the classic theology of providence (Gen 50:20) and explains how the tiny Abrahamic clan entered Egypt where it would grow into a nation.',
    fallbackExcerpt:
      'As for you, you meant evil against me, but God meant it for good, to save many people alive, as is happening today. (Gen 50:20 WEB)',
    researchNotes: [
      {
        title: 'Authentic Egyptian Court Protocol in Genesis 41',
        category: 'Cultural Context',
        detail:
          'Shaving cleanly before meeting Pharaoh, receiving a gold collar (shebyu), signet ring, linen robe, Egyptian name (Zaphenath-Paneah), and marriage to the daughter of the Priest of On (Heliopolis) accurately mirror Middle/New Kingdom vizier investiture ceremonies.',
      },
      {
        title: 'Asiatic Settlement at Avaris (Tell el-Dab’a)',
        category: 'Archaeology',
        detail:
          'Austrian excavations led by Manfred Bietak at Tell el-Dab’a in the eastern Nile Delta (biblical Goshen) uncovered a large 19th–18th century BC Semitic settlement, including a Syrian-style palace and a pyramidal tomb containing a fragmentary statue of a Semitic official with a multicolored coat.',
      },
    ],
    illustrationMotif: 'egypt-pyramid',
    imageCaption: 'Plate XII — Vizier of Egypt & Settlement in Goshen (Genesis 41–50)',
  },

  // ===================== ERA 3: EGYPT, EXODUS & SINAI =====================
  {
    id: 'evt-israel-enslaved',
    eraId: 'era-exodus',
    chronologicalOrder: 13,
    title: 'Slavery in Egypt & the Birth of Moses',
    dateLabel: 'c. 1526 BC (Early Date)',
    yearEstimate: -1526,
    dateCertainty: 'debated',
    dateDebateNote:
      'Under the Early Exodus model (1446 BC), Moses is born c. 1526 BC under the early 18th Dynasty (Thutmose I / Hatshepsut); under the Late model (c. 1260 BC), he is born c. 1340 BC under Seti I / Horemheb.',
    parallelTrack: 'main',
    scriptureRefs: ['Exodus 1:1-22', 'Exodus 2:1-25'],
    bookIds: ['exo'],
    characterIds: ['char-moses', 'char-miriam'],
    locationIds: ['loc-goshen'],
    summary:
      'Centuries after Joseph, a new Egyptian dynasty "who did not know Joseph" fears Israel’s rapid population growth, enslaves them in state brick-making projects (Pithom and Raamses), and decrees newborn Hebrew boys be drowned in the Nile. Rescued in a papyrus basket by Pharaoh’s daughter, Moses grows up in Egypt’s royal court before fleeing to Midian.',
    whyItMatters:
      'Sets up the ultimate clash between Egypt’s god-king Pharaoh and Israel’s covenant God—and prepares Moses with both Egyptian literacy and wilderness survival.',
    fallbackExcerpt:
      'The king of Egypt died, and the children of Israel sighed because of the bondage... God heard their groaning, and God remembered his covenant with Abraham, with Isaac, and with Jacob. (Exod 2:23-24 WEB)',
    researchNotes: [
      {
        title: 'Tomb of Rekhmire Brickmaking Mural (c. 1450 BC)',
        category: 'Artifact',
        detail:
          'A famous 18th-Dynasty wall painting in Thebes depicts Semitic and Nubian captives mixing mud and straw into bricks under rod-wielding taskmasters—with a caption reading: "The rod is in my hand; be not idle!"',
      },
      {
        title: 'Egyptian Etymology of "Moses"',
        category: 'Textual Note',
        detail:
          'Moses (Hebrew Moshe) echoes the Egyptian element mose ("born of / son of"), seen in royal names like Thut-mose and Ra-messes—matching his adoption by Pharaoh’s daughter.',
      },
    ],
    illustrationMotif: 'egypt-pyramid',
    imageCaption: 'Plate XIII — State Brickmaking & Rescue from the Nile (Exodus 1–2)',
  },
  {
    id: 'evt-burning-bush',
    eraId: 'era-exodus',
    chronologicalOrder: 14,
    title: 'The Burning Bush & Revelation of YHWH',
    dateLabel: 'c. 1446 BC (Early Date)',
    yearEstimate: -1447,
    dateCertainty: 'debated',
    parallelTrack: 'main',
    scriptureRefs: ['Exodus 3:1-22', 'Exodus 4:1-17'],
    bookIds: ['exo'],
    characterIds: ['char-moses', 'char-aaron'],
    locationIds: ['loc-sinai'],
    summary:
      'After 40 years tending sheep in Midian, 80-year-old Moses encounters God speaking from a desert bush that burns without being consumed at Mount Horeb (Sinai). God reveals His personal covenant name YHWH ("I AM WHO I AM") and commissions Moses—paired with his brother Aaron—to confront Pharaoh.',
    whyItMatters:
      'Unveils God’s personal name YHWH (used over 6,800 times in the Old Testament) and defines His character as self-existent, faithful, and deeply attentive to the oppressed.',
    fallbackExcerpt:
      'God said to Moses, "I AM WHO I AM," and he said, "You shall tell the children of Israel this: ‘I AM has sent me to you.’" (Exod 3:14 WEB)',
    researchNotes: [
      {
        title: 'Soleb Temple Inscription (c. 1400 BC)',
        category: 'Artifact',
        detail:
          'An Egyptian topographical list carved by Amenhotep III at Soleb (Nubia) mentions "the Shasu [nomads] of Yhw"—the earliest known extra-biblical reference to the divine name YHWH, located in the exact Midian/Edom desert corridor.',
      },
    ],
    illustrationMotif: 'burning-bush',
    imageCaption: 'Plate XIV — Theophany at Mount Horeb (Exodus 3–4)',
  },
  {
    id: 'evt-passover-exodus',
    eraId: 'era-exodus',
    chronologicalOrder: 15,
    title: 'Ten Plagues, First Passover & the Exodus',
    dateLabel: 'c. 1446 BC (or c. 1260 BC)',
    yearEstimate: -1446,
    dateCertainty: 'debated',
    dateDebateNote:
      'Major Scholarly Date Debate: (1) Early Date (1446 BC, 18th Dynasty — Amenhotep II) follows 1 Kings 6:1 literally (480 years before Solomon’s Temple in 966 BC) and Judges 11:26. (2) Late Date (c. 1260 BC, 19th Dynasty — Ramesses II) highlights the city name "Raamses" (Exod 1:11), Late Bronze destruction layers in Canaan, and the Merneptah Stele (1208 BC).',
    parallelTrack: 'main',
    scriptureRefs: ['Exodus 7:14-25', 'Exodus 12:1-42'],
    bookIds: ['exo'],
    characterIds: ['char-moses', 'char-aaron', 'char-miriam'],
    locationIds: ['loc-goshen'],
    summary:
      'Through ten escalating plagues dismantling Egypt’s pantheon (Nile, fertility, sun, and Pharaoh’s own firstborn), God breaks Pharaoh’s defiance. Israel marks its doorposts with the blood of an unblemished Passover lamb, eats in haste, and marches out of Egypt as a redeemed people.',
    whyItMatters:
      'The defining redemption event of the Old Testament—establishing the annual Passover feast and directly supplying the imagery of Jesus as the "Passover Lamb" (1 Cor 5:7).',
    fallbackExcerpt:
      'When I see the blood, I will pass over you, and no plague will be on you to destroy you when I strike the land of Egypt. (Exod 12:13 WEB)',
    researchNotes: [
      {
        title: 'Plagues as Polemic Against Egyptian Deities',
        category: 'Cultural Context',
        detail:
          'Exodus 12:12 states God executed judgment "against all the gods of Egypt": Nile turned to blood (Hapi), frogs (Heqet), livestock (Hathor/Apis), darkness (Ra, the supreme sun god), and firstborn (Pharaoh himself, considered divine Horus incarnate).',
      },
      {
        title: 'Early (1446 BC) vs. Late (1260 BC) Exodus Evidence',
        category: 'Archaeology',
        detail:
          'Early-date advocates point to the Amarna Letters (c. 1360 BC) describing "Habiru" destabilizing Canaan and 18th-Dynasty Avaris abandonment; Late-date advocates note Pi-Ramesses was built under Ramesses II (~1279–1213 BC) and Canaanite sites like Lachish/Hazor show 13th-century destruction.',
      },
    ],
    illustrationMotif: 'exodus-sea',
    imageCaption: 'Plate XV — The First Passover Night in Goshen (Exodus 12)',
  },
  {
    id: 'evt-red-sea-crossing',
    eraId: 'era-exodus',
    chronologicalOrder: 16,
    title: 'Parting of the Red Sea (Yam Suph)',
    dateLabel: 'c. 1446 BC (or c. 1260 BC)',
    yearEstimate: -1446,
    dateCertainty: 'debated',
    parallelTrack: 'main',
    scriptureRefs: ['Exodus 14:1-31', 'Exodus 15:1-21'],
    bookIds: ['exo'],
    characterIds: ['char-moses', 'char-miriam', 'char-aaron'],
    locationIds: ['loc-red-sea'],
    summary:
      'Trapped between Pharaoh’s pursuing elite chariot force and the waters of Yam Suph ("Sea of Reeds"), Moses stretches out his staff. A strong east wind parts the waters all night; Israel crosses on dry ground while the returning sea overwhelms the Egyptian army. Moses and Miriam lead Israel’s oldest victory hymn.',
    whyItMatters:
      'Marks the point of no return between slavery and freedom; Exodus 15 ("Song of the Sea") is one of the oldest poetic compositions in the Hebrew Bible.',
    fallbackExcerpt:
      'Yahweh will fight for you, and you shall be still... The waters returned, and covered the chariots and the horsemen, even all Pharaoh’s army. (Exod 14:14, 28 WEB)',
    researchNotes: [
      {
        title: 'Yam Suph ("Sea of Reeds") Geography',
        category: 'Textual Note',
        detail:
          'Hebrew Yam Suph literally means "Sea of Reeds" (translated "Red Sea" via the Greek Septuagint). Scholars propose crossing points along the ancient Bitter Lakes/Lake Ballah marsh-lagoons (Suez Isthmus) or the Gulf of Suez/Aqaba.',
      },
      {
        title: 'Archaic Hebrew Poetry of Exodus 15',
        category: 'Textual Note',
        detail:
          'Linguists note that Exodus 15 preserves archaic verbal forms and rhythmic structures characteristic of 2nd-millennium BC Levantine victory songs.',
      },
    ],
    illustrationMotif: 'exodus-sea',
    imageCaption: 'Plate XVI — Crossing Yam Suph & the Song of Miriam (Exodus 14–15)',
  },
  {
    id: 'evt-sinai-covenant',
    eraId: 'era-exodus',
    chronologicalOrder: 17,
    title: 'Mount Sinai, Ten Commandments & Golden Calf',
    dateLabel: 'c. 1446 BC',
    yearEstimate: -1446,
    dateCertainty: 'debated',
    parallelTrack: 'main',
    scriptureRefs: ['Exodus 19:1-25', 'Exodus 20:1-21', 'Exodus 32:1-14', 'Exodus 34:5-7'],
    bookIds: ['exo'],
    characterIds: ['char-moses', 'char-aaron', 'char-joshua'],
    locationIds: ['loc-sinai'],
    summary:
      'Three months after leaving Egypt, Israel camps at Mount Sinai amid thunder, fire, and trumpet blasts. God adopts Israel as a "kingdom of priests" and delivers the Ten Commandments. Even while Moses is on the mountain, Israel builds a golden calf—prompting Moses’ intercession and God’s foundational self-revelation of mercy and justice (Exod 34:6–7).',
    whyItMatters:
      'Forms the Mosaic Covenant—giving Israel its constitutional ethics, worship law, and the most frequently quoted verse about God’s character in the entire Bible (Exod 34:6–7).',
    fallbackExcerpt:
      'Yahweh! Yahweh, a merciful and gracious God, slow to anger, and abundant in loving kindness and truth! (Exod 34:6 WEB)',
    researchNotes: [
      {
        title: 'Late Bronze Hittite Suzerain-Vassal Treaties',
        category: 'Artifact',
        detail:
          'The structure of Exodus 19–24 and Deuteronomy closely mirrors 14th–13th century BC Hittite imperial treaties: (1) Preamble, (2) Historical Prologue ("I brought you out of Egypt"), (3) Stipulations, (4) Deposit of two duplicate copies (two stone tablets!), (5) Witnesses, and (6) Blessings & Curses.',
      },
      {
        title: 'Traditional Sinai vs. Arabian Peninsula Proposals',
        category: 'Archaeology',
        detail:
          'Since the 4th century AD, Christian tradition locates Sinai at Jebel Musa (St. Catherine’s) in southern Sinai, while alternative scholarly theories examine northern Sinai (Har Karkom) or northwest Arabia (Jabal al-Lawz in ancient Midian).',
      },
    ],
    illustrationMotif: 'sinai-tablets',
    imageCaption: 'Plate XVII — Covenant Tablets & Thunder on Mount Sinai (Exodus 19–34)',
  },
  {
    id: 'evt-tabernacle',
    eraId: 'era-exodus',
    chronologicalOrder: 18,
    title: 'The Tabernacle, Leviticus & Day of Atonement',
    dateLabel: 'c. 1445 BC',
    yearEstimate: -1445,
    dateCertainty: 'debated',
    parallelTrack: 'main',
    scriptureRefs: ['Exodus 40:1-38', 'Leviticus 16:1-34', 'Leviticus 19:1-18'],
    bookIds: ['exo', 'lev'],
    characterIds: ['char-moses', 'char-aaron'],
    locationIds: ['loc-sinai'],
    summary:
      'Israel constructs the portable Tabernacle—a mobile Eden where God’s glory cloud descends to dwell in the midst of the camp. All 27 chapters of Leviticus unfold right here during a single month, outlining sacrifices, ritual purity, ethical holiness ("love your neighbor as yourself"), and the annual Day of Atonement (Yom Kippur).',
    whyItMatters:
      'Explains why Leviticus isn’t a random rulebook: it answers the crisis of Exodus 40:35—how a sinful people can live safely beside a holy God—and provides the exact vocabulary for Hebrews in the New Testament.',
    fallbackExcerpt:
      'Then the cloud covered the Tent of Meeting, and Yahweh’s glory filled the tabernacle... You shall love your neighbor as yourself. I am Yahweh. (Exod 40:34; Lev 19:18 WEB)',
    researchNotes: [
      {
        title: 'Egyptian Military Tent-Shrines (Ramesses II at Kadesh)',
        category: 'Archaeology',
        detail:
          'Reliefs of Pharaoh Ramesses II’s portable royal war-camp depict a 2:1 rectangular courtyard surrounding a 3:1 two-chamber tent shrine—structurally matching the Tabernacle’s portability and geometry.',
      },
      {
        title: 'Ketef Hinnom Silver Scrolls (Priestly Blessing)',
        category: 'Artifact',
        detail:
          'Excavated in Jerusalem and dated c. 600 BC, two tiny silver amulets preserve the Priestly Blessing of Numbers 6:24–26 ("The LORD bless you and keep you")—the oldest surviving biblical text ever discovered.',
        sourceHint: 'Israel Museum, Jerusalem',
      },
    ],
    illustrationMotif: 'tabernacle',
    imageCaption: 'Plate XVIII — The Portable Sanctuary & Glory Cloud (Exodus 40; Leviticus)',
  },
  {
    id: 'evt-wilderness-spies',
    eraId: 'era-exodus',
    chronologicalOrder: 19,
    title: 'Twelve Spies at Kadesh, 40 Years & Deuteronomy',
    dateLabel: 'c. 1444 – 1406 BC',
    yearEstimate: -1406,
    dateCertainty: 'debated',
    parallelTrack: 'main',
    scriptureRefs: ['Numbers 13:1-33', 'Numbers 14:26-35', 'Deuteronomy 6:4-9', 'Deuteronomy 34:1-12'],
    bookIds: ['num', 'deu'],
    characterIds: ['char-moses', 'char-joshua', 'char-aaron', 'char-miriam'],
    locationIds: ['loc-kadesh-barnea', 'loc-moab-nebo'],
    summary:
      'At Canaan’s southern border (Kadesh-Barnea), ten of twelve scouts spark panic over fortified cities and giants; only Joshua and Caleb trust God. Sentenced to wander 40 years until that generation dies, Israel finally reaches the Plains of Moab, where Moses delivers Deuteronomy—including the Shema—views the land from Mount Nebo, and passes leadership to Joshua.',
    whyItMatters:
      'Completes the Torah (Genesis–Deuteronomy). Deuteronomy 6:4–5 ("Hear, O Israel: the LORD is one... love the LORD with all your heart") becomes Judaism’s central creed and Jesus’ Greatest Commandment.',
    fallbackExcerpt:
      'Hear, Israel: Yahweh is our God. Yahweh is one. You shall love Yahweh your God with all your heart, with all your soul, and with all your might. (Deut 6:4-5 WEB)',
    researchNotes: [
      {
        title: 'Deir Alla Inscription Mentions Balaam Son of Beor',
        category: 'Artifact',
        detail:
          'In 1967, archaeologists in Jordan (Transjordan, right near the Plains of Moab) uncovered 8th-century BC wall plaster ink inscriptions recording visions of "Balaam, son of Beor, a seer of the gods"—the exact prophet from Numbers 22–24!',
        sourceHint: 'Jordan Archaeological Museum, Amman',
      },
    ],
    illustrationMotif: 'sinai-tablets',
    imageCaption: 'Plate XIX — Farewell Covenant on the Plains of Moab (Numbers–Deuteronomy)',
  },

  // ===================== ERA 4: CONQUEST OF CANAAN =====================
  {
    id: 'evt-jordan-jericho',
    eraId: 'era-conquest',
    chronologicalOrder: 20,
    title: 'Crossing the Jordan & Fall of Jericho',
    dateLabel: 'c. 1406 BC',
    yearEstimate: -1406,
    dateCertainty: 'debated',
    dateDebateNote:
      'Tell es-Sultan (Jericho) shows dramatic collapsed mudbrick ramparts and burned grain jars (City IV). Kathleen Kenyon dated this destruction to c. 1550 BC, while Bryant Wood and others argued for c. 1400 BC based on scarabs and local pottery.',
    parallelTrack: 'main',
    scriptureRefs: ['Joshua 2:1-21', 'Joshua 3:14-17', 'Joshua 6:1-25'],
    bookIds: ['jos'],
    characterIds: ['char-joshua', 'char-rahab'],
    locationIds: ['loc-jericho'],
    summary:
      'As priests carry the Ark into the flood-stage Jordan River, the waters stop upstream and Israel crosses into Canaan. Rahab the Canaanite hides Israel’s scouts in faith; after seven days of marching and trumpet blasts, Jericho’s walls collapse outward and Rahab’s household is spared.',
    whyItMatters:
      'Fulfills God’s land promise to Abraham and immediately proves salvation is open to outsiders: Rahab the Canaanite enters the genealogy of King David and Jesus (Matt 1:5).',
    fallbackExcerpt:
      'So the people shouted, and the priests blew the trumpets... the wall fell down flat, so that the people went up into the city. (Josh 6:20 WEB)',
    researchNotes: [
      {
        title: 'Collapsed Mudbrick Wall & Full Grain Jars at Tell es-Sultan',
        category: 'Archaeology',
        detail:
          'Excavations at Jericho (Garstang, Kenyon, Marchetti) revealed mudbrick walls tumbled outward down the embankment forming a ramp, a short siege (harvest-time storage jars still brim-full of charred grain), and deliberate burning—consistent with Joshua 3:15 and 6:20–24, though the exact century remains actively debated.',
      },
    ],
    illustrationMotif: 'conquest-wall',
    imageCaption: 'Plate XX — Crossing the Jordan & the Siege of Jericho (Joshua 2–6)',
  },
  {
    id: 'evt-conquest-allotment',
    eraId: 'era-conquest',
    chronologicalOrder: 21,
    title: 'Northern Campaign at Hazor & Tribal Allotment',
    dateLabel: 'c. 1400 – 1375 BC',
    yearEstimate: -1395,
    dateCertainty: 'debated',
    parallelTrack: 'main',
    scriptureRefs: ['Joshua 11:1-15', 'Joshua 24:1-28'],
    bookIds: ['jos'],
    characterIds: ['char-joshua'],
    locationIds: ['loc-hazor', 'loc-shechem'],
    summary:
      'Joshua’s southern and northern coalitions break Canaanite military hegemony—burning Hazor, the largest fortified city in the region. The land is divided among the twelve tribes, and Joshua concludes his life at Shechem challenging Israel: "Choose this day whom you will serve."',
    whyItMatters:
      'Transitions Israel from nomadic tribes to a settled twelve-tribe confederation, while foreshadowing future compromise because pockets of Canaanite cities remain unconquered.',
    fallbackExcerpt:
      'Choose this day whom you will serve... but as for me and my house, we will serve Yahweh. (Josh 24:15 WEB)',
    researchNotes: [
      {
        title: 'Amarna Letters & Tel Hazor Burn Layers',
        category: 'Archaeology',
        detail:
          'Tel Hazor (200 acres, matching "head of all those kingdoms") suffered massive conflagrations in the Late Bronze Age (both ~1400 BC and ~1230 BC), with intentionally decapitated Canaanite cult statues. Meanwhile, 14th-century Amarna tablets from Canaanite kings plead with Egypt for aid against advancing "Habiru."',
      },
    ],
    illustrationMotif: 'conquest-wall',
    imageCaption: 'Plate XXI — Covenant Renewal at Shechem (Joshua 24)',
  },

  // ===================== ERA 5: JUDGES & RUTH =====================
  {
    id: 'evt-judges-cycle',
    eraId: 'era-judges',
    chronologicalOrder: 22,
    title: 'Cycles of the Judges: Deborah, Gideon & Samson',
    dateLabel: 'c. 1375 – 1070 BC',
    yearEstimate: -1200,
    dateCertainty: 'approximate',
    parallelTrack: 'main',
    scriptureRefs: ['Judges 2:11-19', 'Judges 4:1-24', 'Judges 7:1-22', 'Judges 16:23-31'],
    bookIds: ['jdg'],
    characterIds: ['char-deborah', 'char-gideon', 'char-samson'],
    locationIds: ['loc-hazor'],
    summary:
      'Across three turbulent centuries without a king, Israel repeats a downward spiral: idolatry → foreign oppression → crying out → rescue by Spirit-empowered charismatic deliverers (Deborah’s victory over Sisera, Gideon’s 300-man ambush, Samson’s flawed battles against Philistines) → relapse.',
    whyItMatters:
      'Diagnoses Israel’s spiritual drift ("everyone did what was right in his own eyes", Judg 21:25) and builds longing for a righteous king.',
    fallbackExcerpt:
      'In those days there was no king in Israel. Everyone did that which was right in his own eyes. (Judg 21:25 WEB)',
    researchNotes: [
      {
        title: 'The Merneptah Stele (c. 1208 BC)',
        category: 'Artifact',
        detail:
          'A granite victory monument of Pharaoh Merneptah in Egypt contains the oldest undisputed archaeological mention of Israel: "Israel is laid waste, his seed is not"—using the hieroglyphic determinative for a *people group* (not yet a centralized monarchy), fitting the tribal Judges period.',
        sourceHint: 'Egyptian Museum, Cairo',
      },
      {
        title: 'Iron Age I Highland Villages & Philistine Arrival',
        category: 'Archaeology',
        detail:
          'Archaeological surveys reveal an explosion of hundreds of small, unwalled, pig-bone-free Israelite hill-country villages (c. 1200 BC) right as Sea Peoples (Philistines) settle the coastal plain (Gaza, Ashkelon, Ekron).',
      },
    ],
    illustrationMotif: 'judges-scroll',
    imageCaption: 'Plate XXII — The Spiral of the Judges & the Merneptah Era (Judges)',
  },
  {
    id: 'evt-ruth-bethlehem',
    eraId: 'era-judges',
    chronologicalOrder: 23,
    title: 'Ruth, Boaz & the Kinsman-Redeemer in Bethlehem',
    dateLabel: 'c. 1120 BC',
    yearEstimate: -1120,
    dateCertainty: 'approximate',
    parallelTrack: 'main',
    scriptureRefs: ['Ruth 1:1-18', 'Ruth 4:1-22'],
    bookIds: ['rut'],
    characterIds: ['char-ruth'],
    locationIds: ['loc-moab-nebo', 'loc-bethlehem'],
    summary:
      'During a famine in the dark days of the Judges, Moabite widow Ruth clings to her Israelite mother-in-law Naomi ("your people shall be my people, and your God my God"). Gleaning barley in Bethlehem, she is redeemed in marriage by generous kinsman Boaz—becoming great-grandmother of King David.',
    whyItMatters:
      'Shines a bright spotlight of covenant kindness (hesed) inside the Judges era and embeds a Moabite Gentile woman directly inside the royal messianic lineage.',
    fallbackExcerpt:
      'Where you go, I will go; and where you stay, I will stay. Your people will be my people, and your God my God. (Ruth 1:16 WEB)',
    researchNotes: [
      {
        title: 'Levirate Marriage & Gleaning Laws in Action',
        category: 'Cultural Context',
        detail:
          'Ruth’s narrative brings Torah social-welfare laws (Lev 19:9–10 gleaning for widows/immigrants; Deut 25:5–10 kinsman redemption) vividly to life in an ordinary rural harvest.',
      },
    ],
    illustrationMotif: 'judges-scroll',
    imageCaption: 'Plate XXIII — Harvest Gleaning in Bethlehem (Book of Ruth)',
  },
];
