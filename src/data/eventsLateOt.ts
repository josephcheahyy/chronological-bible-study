import type { BibleEvent } from './schema';

/**
 * Eras 6–11 (United Monarchy through The 400 Silent Years)
 */
export const LATE_OT_EVENTS: BibleEvent[] = [
  // ===================== ERA 6: UNITED MONARCHY =====================
  {
    id: 'evt-saul-david-anointed',
    eraId: 'era-united-kingdom',
    chronologicalOrder: 24,
    title: 'Samuel Anoints Saul, Then Young David',
    dateLabel: 'c. 1050 – 1025 BC',
    yearEstimate: -1040,
    dateCertainty: 'approximate',
    parallelTrack: 'main',
    scriptureRefs: ['1 Samuel 8:1-22', '1 Samuel 16:1-13', '1 Samuel 17:38-51'],
    bookIds: ['1sa'],
    characterIds: ['char-samuel', 'char-saul', 'char-david'],
    locationIds: ['loc-bethlehem'],
    summary:
      'Israel demands "a king like all the nations." Prophet-judge Samuel anoints tall Benjaminite Saul, whose disobedience leads God to reject his dynasty. Samuel secretly anoints Bethlehem’s youngest shepherd, David—who soon defeats Philistine champion Goliath in the Valley of Elah.',
    whyItMatters:
      'Introduces Israel’s transition from tribal confederacy to monarchy and contrasts outward royal appearance (Saul) with a heart aligned to God (David).',
    fallbackExcerpt:
      'Man looks at the outward appearance, but Yahweh looks at the heart. (1 Sam 16:7 WEB)',
    researchNotes: [
      {
        title: 'Khirbet Qeiyafa & Valley of Elah Fortifications',
        category: 'Archaeology',
        detail:
          'Excavations overlooking the exact Valley of Elah (1 Sam 17:1–2) revealed a heavily fortified 10th-century BC Judean border city with two gates ("Shaaraim", 1 Sam 17:52) and one of the earliest Hebrew ostraca ever found.',
      },
    ],
    illustrationMotif: 'crown-harp',
    imageCaption: 'Plate XXIV — Anointing of the Shepherd King (1 Samuel 16–17)',
  },
  {
    id: 'evt-david-jerusalem',
    eraId: 'era-united-kingdom',
    chronologicalOrder: 25,
    title: 'David Captures Jerusalem & Receives the Eternal Covenant',
    dateLabel: 'c. 1003 – 990 BC',
    yearEstimate: -1000,
    dateCertainty: 'well-attested',
    parallelTrack: 'main',
    scriptureRefs: ['2 Samuel 5:1-10', '2 Samuel 7:1-17', '1 Chronicles 17:1-15'],
    bookIds: ['2sa', '1ch'],
    characterIds: ['char-david'],
    locationIds: ['loc-moriah-jerusalem', 'loc-hebron'],
    summary:
      'After ruling Judah from Hebron for seven years, David unites all twelve tribes, captures Jebusite Jerusalem as a neutral royal capital, and brings the Ark of the Covenant there. When David offers to build God a house (temple), God flips the offer—promising to build David an eternal dynasty ("house").',
    whyItMatters:
      'The Davidic Covenant (2 Sam 7) creates the direct biblical expectation of the "Son of David" (the Messiah) whose kingdom will never end.',
    fallbackExcerpt:
      'Your house and your kingdom will be made sure forever before you. Your throne will be established forever. (2 Sam 7:16 WEB)',
    researchNotes: [
      {
        title: 'Tel Dan Stele ("House of David", c. 840 BC)',
        category: 'Artifact',
        detail:
          'Discovered in 1993 in northern Israel, this Aramaic victory inscription by Hazael of Damascus explicitly boasts of defeating a king of the "House of David" (bytdwd)—confirming David as a historical dynastic founder within ~150 years of his reign.',
        sourceHint: 'Israel Museum, Jerusalem',
      },
      {
        title: 'City of David Stepped Stone Structure & Warren’s Shaft',
        category: 'Archaeology',
        detail:
          'Excavations south of the Temple Mount uncovered massive Iron Age stone substructures and underground water tunnels matching 2 Samuel 5:8.',
      },
    ],
    illustrationMotif: 'crown-harp',
    imageCaption: 'Plate XXV — The City of David & Eternal Dynasty Promise (2 Samuel 7)',
  },
  {
    id: 'evt-psalms-wisdom',
    eraId: 'era-united-kingdom',
    chronologicalOrder: 26,
    title: 'David’s Psalms & Solomon’s Wisdom Literature',
    dateLabel: 'c. 1010 – 935 BC (Multi-Era Core)',
    yearEstimate: -975,
    dateCertainty: 'approximate',
    parallelTrack: 'wisdom',
    parallelTrackLabel: 'Parallel Track: Psalms & Wisdom Books',
    scriptureRefs: ['Psalm 23:1-6', 'Psalm 51:1-12', 'Proverbs 1:1-7', 'Ecclesiastes 12:13-14'],
    bookIds: ['psa', 'pro', 'ecc', 'sng'],
    characterIds: ['char-david', 'char-solomon'],
    locationIds: ['loc-moriah-jerusalem'],
    summary:
      'Alongside the historical narratives of Samuel and Kings, Israel’s devotional and philosophical canon blooms: David composes over 70 psalms of lament, repentance (Ps 51), and praise (Ps 23), while Solomon’s court anchors Proverbs, Song of Solomon, and Ecclesiastes.',
    whyItMatters:
      'Shows beginners where the "Poetry & Wisdom" section of the Bible actually lives in history—anchored in the United Monarchy rather than after Nehemiah.',
    fallbackExcerpt:
      'Yahweh is my shepherd: I shall lack nothing... The fear of Yahweh is the beginning of knowledge. (Ps 23:1; Prov 1:7 WEB)',
    researchNotes: [
      {
        title: 'Psalms Superscriptions Tie Directly to 1–2 Samuel',
        category: 'Textual Note',
        detail:
          'Thirteen psalms include explicit historical headers linking them to David’s biography (e.g., Ps 51 after Nathan confronted him over Bathsheba; Ps 3 fleeing Absalom; Ps 57 hiding from Saul in a cave).',
      },
      {
        title: 'Proverbs 22–24 & Egyptian Instruction of Amenemope',
        category: 'Historical Parallel',
        detail:
          'Solomon’s international wisdom court engaged broader Near Eastern sapiential literature, adapting insights into a fiercely monotheistic framework centered on "the fear of YHWH."',
      },
    ],
    illustrationMotif: 'crown-harp',
    imageCaption: 'Plate XXVI — Israel’s Hymnal & Royal Wisdom Scrolls (Psalms–Ecclesiastes)',
  },
  {
    id: 'evt-solomon-temple',
    eraId: 'era-united-kingdom',
    chronologicalOrder: 27,
    title: 'Solomon Builds & Dedicates the First Temple',
    dateLabel: '966 – 959 BC',
    yearEstimate: -966,
    dateCertainty: 'well-attested',
    parallelTrack: 'main',
    scriptureRefs: ['1 Kings 6:1-14', '1 Kings 8:22-30', '2 Chronicles 7:1-3'],
    bookIds: ['1ki', '2ch'],
    characterIds: ['char-solomon'],
    locationIds: ['loc-moriah-jerusalem'],
    summary:
      'In his fourth year (966 BC), Solomon builds the monumental limestone-and-cedar Temple on Mount Moriah with Phoenician craftsmen from Tyre. God’s glory fills the sanctuary—yet in later years Solomon’s heavy taxation and 700+ political marriages draw his heart into foreign idolatry.',
    whyItMatters:
      'The zenith of Israel’s national glory and the key chronological anchor year (966 BC, synchronized via Tyrian king lists and Assyrian eclipses) from which OT timelines are calculated.',
    fallbackExcerpt:
      'Behold, heaven and the heaven of heavens can’t contain you; how much less this house that I have built! (1 Kgs 8:27 WEB)',
    researchNotes: [
      {
        title: 'Tripartite Temple Architecture (Ain Dara & Tell Tayinat)',
        category: 'Archaeology',
        detail:
          'Iron Age temples excavated in Syria (Ain Dara, Tell Tayinat) share Solomon’s exact three-part floorplan (porch, main hall, inner Holy of Holies), twin entrance columns, and carved cherubim/palm panels.',
      },
      {
        title: 'Six-Chambered Fortified Gates (Hazor, Megiddo, Gezer)',
        category: 'Archaeology',
        detail:
          '1 Kings 9:15 lists Solomon’s building projects at Hazor, Megiddo, and Gezer—all three sites preserve monumental 10th/9th-century six-chambered city gates of nearly identical design.',
      },
    ],
    illustrationMotif: 'solomon-temple',
    imageCaption: 'Plate XXVII — Solomon’s Temple on Mount Moriah (1 Kings 6–8)',
  },

  // ===================== ERA 7: DIVIDED KINGDOM & EARLY PROPHETS =====================
  {
    id: 'evt-kingdom-divides',
    eraId: 'era-divided-kingdom',
    chronologicalOrder: 28,
    title: 'The Kingdom Splits: Israel (North) vs. Judah (South)',
    dateLabel: '930 BC',
    yearEstimate: -930,
    dateCertainty: 'well-attested',
    parallelTrack: 'main',
    scriptureRefs: ['1 Kings 12:1-33', '2 Chronicles 10:1-19'],
    bookIds: ['1ki', '2ch'],
    characterIds: ['char-solomon'],
    locationIds: ['loc-shechem', 'loc-bethel'],
    summary:
      'When Solomon’s son Rehoboam harshly refuses to ease forced labor at Shechem, ten northern tribes break away under Jeroboam I to form the Northern Kingdom ("Israel"). To stop pilgrimages to Jerusalem, Jeroboam erects golden calves at Bethel and Dan—institutionalizing north-south division for two centuries.',
    whyItMatters:
      'Solves a huge beginner confusion: from 930 BC onward, "Israel" means the 10 northern tribes (19 kings, zero faithful) while "Judah" means the southern Davidic kingdom around Jerusalem.',
    fallbackExcerpt:
      'What portion have we in David? We don’t have an inheritance in the son of Jesse. To your tents, Israel! (1 Kgs 12:16 WEB)',
    researchNotes: [
      {
        title: 'Shishak’s Karnak Relief (925 BC)',
        category: 'Artifact',
        detail:
          'Just five years after the split (1 Kgs 14:25), Pharaoh Shoshenq I (biblical Shishak) invaded Judah and Israel—recording over 150 conquered towns on the Bubastite Portal at Karnak Temple in Egypt, providing a rock-solid chronological sync point.',
      },
    ],
    illustrationMotif: 'divided-kingdom',
    imageCaption: 'Plate XXVIII — The Schism at Shechem (930 BC)',
  },
  {
    id: 'evt-elijah-carmel',
    eraId: 'era-divided-kingdom',
    chronologicalOrder: 29,
    title: 'Elijah vs. Prophets of Baal on Mount Carmel',
    dateLabel: 'c. 860 BC',
    yearEstimate: -860,
    dateCertainty: 'well-attested',
    parallelTrack: 'main',
    scriptureRefs: ['1 Kings 18:17-46', '1 Kings 19:1-18', '2 Kings 2:1-14'],
    bookIds: ['1ki', '2ki'],
    characterIds: ['char-elijah', 'char-elisha'],
    locationIds: ['loc-carmel'],
    summary:
      'As King Ahab and Phoenician Queen Jezebel push state Baal worship in Northern Israel, prophet Elijah calls a three-year drought and stages a public fire-from-heaven contest atop Mount Carmel. Fire consumes YHWH’s water-soaked altar; Elijah later mentors his successor Elisha before ascending in a whirlwind.',
    whyItMatters:
      'Establishes the prophetic office as covenant prosecutor against corrupt monarchs; Malachi later predicts Elijah’s return before the Messiah (fulfilled in John the Baptist).',
    fallbackExcerpt:
      'How long will you waver between the two sides? If Yahweh is God, follow him; but if Baal, then follow him! (1 Kgs 18:21 WEB)',
    researchNotes: [
      {
        title: 'Kurkh Monolith & Mesha Stele Confirm Ahab’s Dynasty',
        category: 'Artifact',
        detail:
          'Assyrian King Shalmaneser III’s Kurkh Monolith (853 BC) names "Ahab the Israelite" fielding 2,000 chariots at Qarqar, while the Moabite Mesha Stele (c. 840 BC, Louvre) corroborates King Omri’s subjugation of Moab described in 2 Kings 3.',
      },
    ],
    illustrationMotif: 'prophets-fire',
    imageCaption: 'Plate XXIX — Fire Upon the Altar of Mount Carmel (1 Kings 18)',
  },
  {
    id: 'evt-early-prophets',
    eraId: 'era-divided-kingdom',
    chronologicalOrder: 30,
    title: 'Early Writing Prophets: Jonah, Amos, Hosea, Isaiah & Micah',
    dateLabel: 'c. 785 – 722 BC',
    yearEstimate: -755,
    dateCertainty: 'well-attested',
    parallelTrack: 'prophets',
    parallelTrackLabel: 'Parallel Track: Pre-Exilic Prophets (inside 2 Kings 14–17)',
    scriptureRefs: ['Jonah 3:1-10', 'Amos 5:21-24', 'Hosea 11:1-9', 'Isaiah 6:1-8', 'Micah 5:2'],
    bookIds: ['jol', 'jon', 'amo', 'hos', 'isa', 'mic', '2ki'],
    characterIds: ['char-jonah', 'char-isaiah'],
    locationIds: ['loc-nineveh', 'loc-moriah-jerusalem'],
    summary:
      'As Neo-Assyria rises in the east, God raises the first generation of writing prophets right inside 2 Kings 14–17: Jonah preaches repentance to Nineveh; Amos denounces economic exploitation; Hosea embodies God’s heartbroken love; Isaiah receives his throne-room vision in 740 BC; and Micah foretells a ruler born in Bethlehem.',
    whyItMatters:
      'Unlocks the prophetic books for beginners: they aren’t mysterious isolated forecasts stuck at the end of the OT—they are urgent sermons preached into the exact political crises of 2 Kings!',
    fallbackExcerpt:
      'Let justice roll on like rivers, and righteousness like a mighty stream... Here I am. Send me! (Amos 5:24; Isa 6:8 WEB)',
    researchNotes: [
      {
        title: 'Assyrian Eclipse of 763 BC & Jonah’s Window',
        category: 'Historical Parallel',
        detail:
          'Assyrian Eponym Chronicles record plagues, revolts, and a dramatic total solar eclipse over Nineveh on June 15, 763 BC—creating the exact psychological shockwave in which Nineveh might heed Jonah’s doom oracle.',
      },
      {
        title: 'Ophel Seal Impression of "Isaiah the Prophet?"',
        category: 'Archaeology',
        detail:
          'In 2018, archaeologist Eilat Mazar uncovered an 8th-century BC clay bulla just meters from King Hezekiah’s royal seal in Jerusalem reading "Belonging to Yesha’yahu [Isaiah] nvy [prophet?]."',
      },
    ],
    illustrationMotif: 'prophets-fire',
    imageCaption: 'Plate XXX — Covenant Prosecutors of the 8th Century BC (Amos–Isaiah)',
  },
  {
    id: 'evt-fall-samaria',
    eraId: 'era-divided-kingdom',
    chronologicalOrder: 31,
    title: 'Assyria Destroys Samaria & Exiles Northern Israel',
    dateLabel: '722 BC',
    yearEstimate: -722,
    dateCertainty: 'well-attested',
    parallelTrack: 'main',
    scriptureRefs: ['2 Kings 17:1-24'],
    bookIds: ['2ki', 'hos'],
    characterIds: ['char-isaiah', 'char-hezekiah'],
    locationIds: ['loc-samaria', 'loc-nineveh'],
    summary:
      'After ignoring two centuries of prophetic warnings, Samaria falls after a three-year Assyrian siege (Shalmaneser V / Sargon II). Over 27,000 northern Israelites are deported across Mesopotamia and foreign populations are resettled in Samaria—giving rise to the later Samaritan community.',
    whyItMatters:
      'Permanently ends the Northern Kingdom of Israel and explains the origin of the Jewish–Samaritan tensions visible centuries later in the Gospels (John 4).',
    fallbackExcerpt:
      'In the ninth year of Hoshea the king of Assyria took Samaria, and carried Israel away to Assyria. (2 Kgs 17:6 WEB)',
    researchNotes: [
      {
        title: 'Sargon II’s Nimrud Prism & Khorsabad Annals',
        category: 'Artifact',
        detail:
          'Assyrian King Sargon II’s own royal inscriptions boast: "I besieged and conquered Samaria; I led away as booty 27,290 inhabitants of it"—directly corroborating 2 Kings 17.',
      },
    ],
    illustrationMotif: 'divided-kingdom',
    imageCaption: 'Plate XXXI — Fall of Samaria to Neo-Assyria (722 BC)',
  },

  // ===================== ERA 8: JUDAH ALONE & COMING JUDGMENT =====================
  {
    id: 'evt-hezekiah-sennacherib',
    eraId: 'era-judah-alone',
    chronologicalOrder: 32,
    title: 'Hezekiah’s Tunnel & Jerusalem Delivered from Assyria',
    dateLabel: '701 BC',
    yearEstimate: -701,
    dateCertainty: 'well-attested',
    parallelTrack: 'main',
    scriptureRefs: ['2 Kings 18:13-37', '2 Kings 19:14-37', 'Isaiah 37:14-38'],
    bookIds: ['2ki', '2ch', 'isa', 'mic'],
    characterIds: ['char-hezekiah', 'char-isaiah'],
    locationIds: ['loc-moriah-jerusalem'],
    summary:
      'Assyrian Emperor Sennacherib devastates 46 Judean cities (including Lachish) and encircles Jerusalem. Faithful King Hezekiah secures the city’s water supply via a 533-meter underground rock tunnel, spreads Sennacherib’s mocking letter before God with Isaiah, and wakes to find the Assyrian siege broken overnight.',
    whyItMatters:
      'One of the best-documented events in all of ancient history—independently verified by Assyrian reliefs, the Taylor Prism, and Jerusalem’s still-flowing Siloam Tunnel.',
    fallbackExcerpt:
      'Therefore thus says Yahweh concerning the king of Assyria: "He will not come to this city, nor shoot an arrow there." (2 Kgs 19:32 WEB)',
    researchNotes: [
      {
        title: 'Sennacherib’s Taylor Prism (701 BC)',
        category: 'Artifact',
        detail:
          'Inscribed on a hexagonal clay prism in the British Museum, Sennacherib boasts: "As for Hezekiah the Judean, I locked him up inside Jerusalem like a bird in a cage"—conspicuously omitting any claim that he captured Jerusalem!',
        sourceHint: 'British Museum (BM 91032)',
      },
      {
        title: 'Siloam Tunnel & Lachish Reliefs',
        category: 'Archaeology',
        detail:
          'Visitors can still wade through Hezekiah’s 533m tunnel (2 Kgs 20:20), where the Siloam Inscription celebrated the two tunneling crews meeting mid-rock; meanwhile, huge stone wall reliefs from Nineveh depict the siege of Lachish in graphic detail.',
      },
    ],
    illustrationMotif: 'prophets-fire',
    imageCaption: 'Plate XXXII — The Siloam Tunnel & Taylor Prism Crisis (701 BC)',
  },
  {
    id: 'evt-josiah-reform',
    eraId: 'era-judah-alone',
    chronologicalOrder: 33,
    title: 'Josiah Discovers the Law & Jeremiah’s Prophetic Call',
    dateLabel: '627 – 622 BC',
    yearEstimate: -622,
    dateCertainty: 'well-attested',
    parallelTrack: 'prophets',
    parallelTrackLabel: 'Parallel Track: Jeremiah, Zephaniah, Nahum & Habakkuk',
    scriptureRefs: ['2 Kings 22:8-20', 'Jeremiah 1:4-10', 'Jeremiah 31:31-34'],
    bookIds: ['2ki', '2ch', 'jer', 'zep', 'nah', 'hab'],
    characterIds: ['char-josiah', 'char-jeremiah'],
    locationIds: ['loc-moriah-jerusalem'],
    summary:
      'During Temple repairs under righteous young King Josiah, priests rediscover the forgotten Book of the Law (Deuteronomy), sparking Judah’s greatest spiritual revival. Simultaneously, young Jeremiah begins a 40-year ministry warning that repentance is too shallow—yet promising a future "New Covenant" written on human hearts.',
    whyItMatters:
      'Jeremiah 31:31–34 introduces the term "New Covenant" (literally "New Testament"), cited at the Last Supper and throughout Hebrews.',
    fallbackExcerpt:
      'Behold, the days come, says Yahweh, that I will make a new covenant... I will put my law in their inward parts, and in their heart will I write it. (Jer 31:31, 33 WEB)',
    researchNotes: [
      {
        title: 'City of David Bullae Naming Jeremiah’s Exact Characters',
        category: 'Artifact',
        detail:
          'Excavations in Jerusalem uncovered 6th-century BC clay seal impressions bearing the names of Gemariah son of Shaphan (Jer 36:10), Jehucal son of Shelemiah (Jer 37:3), and Gedaliah son of Pashhur (Jer 38:1)—real court officials who handled Jeremiah’s scroll.',
      },
    ],
    illustrationMotif: 'prophets-fire',
    imageCaption: 'Plate XXXIII — Rediscovery of the Torah & the New Covenant Promise (622 BC)',
  },
  {
    id: 'evt-fall-jerusalem',
    eraId: 'era-judah-alone',
    chronologicalOrder: 34,
    title: 'Nebuchadnezzar Destroys Jerusalem & Solomon’s Temple',
    dateLabel: '586 BC (Summer)',
    yearEstimate: -586,
    dateCertainty: 'well-attested',
    parallelTrack: 'main',
    scriptureRefs: ['2 Kings 25:1-21', '2 Chronicles 36:15-21', 'Lamentations 1:1-5', 'Lamentations 3:22-24'],
    bookIds: ['2ki', '2ch', 'jer', 'lam', 'oba'],
    characterIds: ['char-jeremiah'],
    locationIds: ['loc-moriah-jerusalem'],
    summary:
      'After earlier deportations in 605 BC (Daniel) and 597 BC (Ezekiel & King Jehoiachin), King Zedekiah rebels against Babylon. Following an 18-month siege, Nebuchadnezzar II breaches Jerusalem’s walls, burns Solomon’s Temple to the ground, and deports the survivors—mourned in the five poems of Lamentations.',
    whyItMatters:
      'The catastrophic nadir of Old Testament history: loss of Land, King, and Temple all at once—forcing Israel to learn that God’s faithfulness endures even without sacred architecture.',
    fallbackExcerpt:
      'It is because of Yahweh’s loving kindnesses that we are not consumed, because his compassion doesn’t fail. They are new every morning. (Lam 3:22-23 WEB)',
    researchNotes: [
      {
        title: 'Lachish Ostraca & Babylonian Chronicles',
        category: 'Artifact',
        detail:
          'Pottery letters excavated from the burned gatehouse of Lachish (c. 588 BC) read hauntingly: "We are watching for the fire signals of Lachish... for we cannot see Azekah"—capturing the exact final days described in Jeremiah 34:7. Meanwhile, the Babylonian Chronicle tablet confirms Nebuchadnezzar’s 597 BC capture of Jerusalem to the exact day (March 16, 597 BC).',
        sourceHint: 'British Museum (BM 21946)',
      },
    ],
    illustrationMotif: 'exile-babylon',
    imageCaption: 'Plate XXXIV — Destruction of the First Temple (586 BC)',
  },

  // ===================== ERA 9: BABYLONIAN EXILE =====================
  {
    id: 'evt-daniel-babylon',
    eraId: 'era-exile',
    chronologicalOrder: 35,
    title: 'Daniel in Babylon’s Court & Ezekiel’s Valley of Dry Bones',
    dateLabel: '605 – 539 BC',
    yearEstimate: -575,
    dateCertainty: 'well-attested',
    parallelTrack: 'prophets',
    parallelTrackLabel: 'Parallel Track: Exilic Prophets (Daniel & Ezekiel)',
    scriptureRefs: ['Daniel 1:1-21', 'Daniel 6:16-23', 'Ezekiel 37:1-14'],
    bookIds: ['dan', 'ezk'],
    characterIds: ['char-daniel', 'char-ezekiel'],
    locationIds: ['loc-babylon'],
    summary:
      'Far from Jerusalem, two exilic voices sustain Jewish faith: teenage aristocrat Daniel serves faithfully inside Nebuchadnezzar’s imperial palace (fiery furnace, lions’ den, visions of succeeding world empires and the "Son of Man"), while priest-prophet Ezekiel preaches by the Kebar Canal that God’s Spirit will resurrect dry bones into a living nation.',
    whyItMatters:
      'Models faithful cultural engagement in a secular empire and introduces apocalyptic imagery ("Son of Man", Dan 7:13—Jesus’ favorite self-designation).',
    fallbackExcerpt:
      'Can these bones live?... I will put my Spirit in you, and you will live, and I will place you in your own land. (Ezek 37:3, 14 WEB)',
    researchNotes: [
      {
        title: 'Ishtar Gate, Jehoiachin Ration Tablets & Al-Yahudu Archive',
        category: 'Artifact',
        detail:
          'Excavated near Babylon’s Ishtar Gate, administrative oil/barley ration tablets explicitly list "Yau-kin, king of the land of Judah" (matching 2 Kings 25:27–30). Over 200 newly studied cuneiform tablets from Al-Yahudu ("Judah-town" in Babylonia) reveal exiled Judean families flourishing commercially while keeping Yahwistic names.',
        sourceHint: 'Pergamon Museum, Berlin',
      },
    ],
    illustrationMotif: 'exile-babylon',
    imageCaption: 'Plate XXXV — By the Waters of Babylon (Daniel & Ezekiel)',
  },
  {
    id: 'evt-cyrus-decree',
    eraId: 'era-exile',
    chronologicalOrder: 36,
    title: 'Cyrus Conquers Babylon & Issues the Return Edict',
    dateLabel: '539 – 538 BC',
    yearEstimate: -538,
    dateCertainty: 'well-attested',
    parallelTrack: 'main',
    scriptureRefs: ['2 Chronicles 36:22-23', 'Ezra 1:1-11', 'Daniel 5:25-31'],
    bookIds: ['2ch', 'ezr', 'dan'],
    characterIds: ['char-cyrus', 'char-daniel'],
    locationIds: ['loc-babylon'],
    summary:
      'On a single night (Oct 539 BC, Belshazzar’s feast), Persian King Cyrus the Great diverts the Euphrates and captures Babylon without a battle. In 538 BC—fulfilling Jeremiah’s 70-year prophecy—Cyrus issues a royal edict freeing Jewish exiles to return home and rebuild the Temple.',
    whyItMatters:
      'Turns the tide from exile to restoration; remarkably, Isaiah 44:28–45:1 named Cyrus as God’s "anointed" instrument to liberate Judah.',
    fallbackExcerpt:
      'Thus says Cyrus king of Persia: "All the kingdoms of the earth has Yahweh, the God of heaven, given me; and he has commanded me to build him a house in Jerusalem." (Ezra 1:2 WEB)',
    researchNotes: [
      {
        title: 'The Cyrus Cylinder (539 BC)',
        category: 'Artifact',
        detail:
          'This barrel-shaped clay inscription from Babylon records Cyrus’s official imperial policy of repatriating displaced peoples and funding the restoration of their ancestral sanctuaries—independently confirming the historical realism of Ezra 1.',
        sourceHint: 'British Museum (BM 90920)',
      },
    ],
    illustrationMotif: 'cyrus-cylinder',
    imageCaption: 'Plate XXXVI — The Cyrus Cylinder & Edict of Return (538 BC)',
  },

  // ===================== ERA 10: RETURN & SECOND TEMPLE =====================
  {
    id: 'evt-second-temple',
    eraId: 'era-return',
    chronologicalOrder: 37,
    title: 'Second Temple Rebuilt (Zerubbabel, Haggai & Zechariah)',
    dateLabel: '536 – 516 BC',
    yearEstimate: -516,
    dateCertainty: 'well-attested',
    parallelTrack: 'prophets',
    parallelTrackLabel: 'Parallel Track: Haggai & Zechariah (inside Ezra 5–6)',
    scriptureRefs: ['Ezra 3:10-13', 'Ezra 6:14-16', 'Haggai 1:3-8', 'Zechariah 9:9'],
    bookIds: ['ezr', 'hag', 'zec'],
    characterIds: ['char-cyrus'],
    locationIds: ['loc-moriah-jerusalem'],
    summary:
      'Nearly 50,000 returnees led by Governor Zerubbabel and High Priest Joshua lay the new Temple’s foundation, then stall for 16 years under local opposition. In 520 BC, prophets Haggai and Zechariah rally the community, completing the Second Temple in 516 BC—exactly 70 years after its 586 BC destruction.',
    whyItMatters:
      'Restores Temple worship (the very Second Temple later expanded by Herod and visited by Jesus) while showing elders weeping because the glory hasn’t fully returned yet.',
    fallbackExcerpt:
      'Not by might, nor by power, but by my Spirit, says Yahweh of Armies. (Zech 4:6 WEB)',
    researchNotes: [
      {
        title: 'Exact Persian Regnal Dates in Haggai & Ezra',
        category: 'Historical Parallel',
        detail:
          'Haggai dates his sermons to the exact day of King Darius I’s second year (e.g., Aug 29, 520 BC), matching Babylonian astronomical diaries and the Behistun Inscription.',
      },
    ],
    illustrationMotif: 'cyrus-cylinder',
    imageCaption: 'Plate XXXVII — Completion of the Second Temple (516 BC)',
  },
  {
    id: 'evt-esther-persia',
    eraId: 'era-return',
    chronologicalOrder: 38,
    title: 'Queen Esther Saves the Jewish People in Susa',
    dateLabel: 'c. 483 – 473 BC',
    yearEstimate: -474,
    dateCertainty: 'well-attested',
    parallelTrack: 'main',
    scriptureRefs: ['Esther 4:12-17', 'Esther 7:1-10'],
    bookIds: ['est'],
    characterIds: ['char-esther'],
    locationIds: ['loc-susa'],
    summary:
      'Set in the 58-year gap between Ezra 6 and Ezra 7 inside Persia’s winter capital Susa, Jewish orphan Hadassah (Esther) becomes Queen to Xerxes I (Ahasuerus). Risking execution by approaching the throne uninvited, she exposes vizier Haman’s genocidal plot—birthing the annual festival of Purim.',
    whyItMatters:
      'Even though God’s name is never explicitly mentioned in the book, Esther showcases His hidden providence protecting the covenant line of Jews who remained in the Diaspora.',
    fallbackExcerpt:
      'Who knows whether you haven’t come to the kingdom for such a time as this? (Esth 4:14 WEB)',
    researchNotes: [
      {
        title: 'French Excavations at the Palace of Susa',
        category: 'Archaeology',
        detail:
          'Excavations of Darius and Xerxes’ winter palace at Susa (Shush, Iran) uncovered the exact architectural layout described in Esther 1 & 5: the Apadana throne hall, inner/outer courts, paved stone floors, and royal gatehouse.',
      },
    ],
    illustrationMotif: 'cyrus-cylinder',
    imageCaption: 'Plate XXXVIII — The Royal Court of Susa (Book of Esther)',
  },
  {
    id: 'evt-nehemiah-wall',
    eraId: 'era-return',
    chronologicalOrder: 39,
    title: 'Ezra Teaches Torah, Nehemiah Rebuilds the Wall & Malachi’s Close',
    dateLabel: '458 – 430 BC',
    yearEstimate: -445,
    dateCertainty: 'well-attested',
    parallelTrack: 'main',
    scriptureRefs: ['Ezra 7:6-10', 'Nehemiah 2:1-8', 'Nehemiah 6:15-16', 'Malachi 4:1-6'],
    bookIds: ['ezr', 'neh', 'mal'],
    characterIds: ['char-ezra', 'char-nehemiah'],
    locationIds: ['loc-susa', 'loc-moriah-jerusalem'],
    summary:
      'Under Persian King Artaxerxes I, scribe Ezra leads a spiritual renewal teaching the Law (458 BC). Thirteen years later (445 BC), royal cupbearer Nehemiah leads Jerusalem’s citizens to rebuild the broken city walls in just 52 days. Shortly after, prophet Malachi delivers the Old Testament’s closing oracle promising Elijah’s forerunner.',
    whyItMatters:
      'Closes the Old Testament historical curtain—leaving Israel physically back in the land, but still politically under Gentile empire and waiting for the true King.',
    fallbackExcerpt:
      'So the wall was finished... in fifty-two days... Behold, I will send you Elijah the prophet before the great and terrible day of Yahweh comes. (Neh 6:15; Mal 4:5 WEB)',
    researchNotes: [
      {
        title: 'Elephantine Papyri Confirm Sanballat & Persian Judea',
        category: 'Artifact',
        detail:
          'Aramaic letters from a 5th-century BC Jewish garrison at Elephantine (Egypt, dated 407 BC) explicitly name "Delaiah and Shelemiah, sons of Sanballat, governor of Samaria"—confirming Nehemiah’s exact rival (Neh 2:10).',
      },
    ],
    illustrationMotif: 'cyrus-cylinder',
    imageCaption: 'Plate XXXIX — Rebuilding Jerusalem’s Walls in 52 Days (Nehemiah)',
  },

  // ===================== ERA 11: THE 400 SILENT YEARS =====================
  {
    id: 'evt-hellenism-septuagint',
    eraId: 'era-silent-years',
    chronologicalOrder: 40,
    title: 'Alexander the Great, Hellenization & the Greek Septuagint',
    dateLabel: '332 – 250 BC',
    yearEstimate: -280,
    dateCertainty: 'well-attested',
    parallelTrack: 'main',
    scriptureRefs: ['Daniel 8:5-8', 'Daniel 8:21-22'],
    bookIds: ['dan'],
    characterIds: [],
    locationIds: ['loc-alexandria'],
    summary:
      'Between Malachi and Matthew, Alexander the Great topples Persia (332 BC) and spreads Koine Greek across the Mediterranean. Around 250 BC in Alexandria, Egypt, Jewish scholars translate the Hebrew Bible into Greek—the Septuagint (LXX)—making Israel’s Scriptures readable across the entire Greco-Roman world.',
    whyItMatters:
      'Answers a huge beginner question: "Why is the New Testament written in Greek instead of Hebrew?" The Septuagint became the exact Bible quoted by Paul and most NT authors.',
    fallbackExcerpt:
      'Historical Bridge (Intertestamental Era): Foreshadowed in Daniel 8:21—"The rough male goat is the king of Greece. The great horn that is between his eyes is the first king." (Dan 8:21 WEB)',
    researchNotes: [
      {
        title: 'Why the Septuagint (LXX) Changed World History',
        category: 'Textual Note',
        detail:
          'When NT writers quote the Old Testament, roughly two-thirds of citations follow the Greek Septuagint wording. Without Hellenization, the gospel could not have traveled effortlessly from Jerusalem to Rome in one common language.',
      },
    ],
    illustrationMotif: 'silent-years',
    imageCaption: 'Plate XL — The Alexandrian Septuagint & Hellenistic World (c. 250 BC)',
  },
  {
    id: 'evt-maccabean-revolt',
    eraId: 'era-silent-years',
    chronologicalOrder: 41,
    title: 'Antiochus IV, Maccabean Revolt & Rise of Jewish Sects',
    dateLabel: '167 – 142 BC',
    yearEstimate: -164,
    dateCertainty: 'well-attested',
    parallelTrack: 'main',
    scriptureRefs: ['Daniel 11:31-32', 'John 10:22'],
    bookIds: ['dan', 'jhn'],
    characterIds: [],
    locationIds: ['loc-moriah-jerusalem'],
    summary:
      'Seleucid tyrant Antiochus IV Epiphanes outlaws Torah observance and desecrates Jerusalem’s Temple with a statue of Zeus (167 BC). Priest Mattathias and his son Judas Maccabeus spark a guerrilla revolt, rededicating the Temple in 164 BC (origin of Hanukkah—mentioned in John 10:22). During the resulting Hasmonean kingdom, the Pharisees, Sadducees, and Essenes emerge.',
    whyItMatters:
      'Explains where Pharisees, Sadducees, synagogues, and Hanukkah came from—none of them existed in Malachi, yet all of them dominate page 1 of Matthew!',
    fallbackExcerpt:
      'It was the Feast of the Dedication [Hanukkah] at Jerusalem. It was winter, and Jesus was walking in the temple, in Solomon’s porch. (John 10:22-23 WEB)',
    researchNotes: [
      {
        title: 'Dead Sea Scrolls (Qumran, c. 250 BC – AD 68)',
        category: 'Artifact',
        detail:
          'Discovered in 1947 by Bedouin shepherds in Judean caves, the Qumran Essene community preserved ~900 manuscripts—including the complete Great Isaiah Scroll—proving the extraordinary fidelity of OT transmission over a millennium.',
        sourceHint: 'Shrine of the Book, Israel Museum',
      },
    ],
    illustrationMotif: 'silent-years',
    imageCaption: 'Plate XLI — Temple Rededication & the Qumran Scrolls (164 BC)',
  },
  {
    id: 'evt-pompey-rome',
    eraId: 'era-silent-years',
    chronologicalOrder: 42,
    title: 'Rome Captures Jerusalem & Herod’s Temple Expansion',
    dateLabel: '63 – 20 BC',
    yearEstimate: -37,
    dateCertainty: 'well-attested',
    parallelTrack: 'main',
    scriptureRefs: ['Galatians 4:4'],
    bookIds: ['mat', 'luk'],
    characterIds: [],
    locationIds: ['loc-moriah-jerusalem'],
    summary:
      'Roman General Pompey marches into Jerusalem in 63 BC, ending Jewish independence. Rome installs Idumean strongman Herod the Great as client "King of the Jews" (37–4 BC), who brutally crushes rivals while lavishly expanding the Second Temple into an architectural wonder. Roman roads, peace, and crushing taxation set the immediate backdrop of the Gospels.',
    whyItMatters:
      'Explains why Judea is ruled by Roman governors, despised tax collectors, and the paranoid Herodian dynasty the moment Jesus is born.',
    fallbackExcerpt:
      'But when the fullness of the time came, God sent out his Son, born to a woman, born under the law. (Gal 4:4 WEB)',
    researchNotes: [
      {
        title: 'Herodian Retaining Stones (The Western Wall)',
        category: 'Archaeology',
        detail:
          'The massive finely drafted limestone ashlars visible at Jerusalem’s Western Wall today—some weighing over 500 tons—are the surviving retaining walls of Herod the Great’s 20 BC Temple Mount expansion (cf. Mark 13:1).',
      },
    ],
    illustrationMotif: 'silent-years',
    imageCaption: 'Plate XLII — Pax Romana & Herod’s Great Temple Platform (63–20 BC)',
  },
];
