import type { IllustrationMotif } from './schema';

export interface MediaMeta {
  wikiTitle: string;
  creditLabel: string;
  artifactWikiTitle?: string;
  artifactLabel?: string;
  fallbackMotif?: IllustrationMotif;
}

/**
 * Verified Wikipedia article slugs yielding real public-domain classical art,
 * historical geography photography, and museum archaeology artifacts via
 * Wikipedia's free CORS-enabled REST Summary API.
 */
export const ERA_MEDIA: Record<string, MediaMeta> = {
  'era-creation': {
    wikiTitle: 'The_Creation_of_Adam',
    creditLabel: 'Michelangelo — The Creation of Adam (Sistine Chapel, c. 1512)',
    fallbackMotif: 'creation',
  },
  'era-patriarchs': {
    wikiTitle: 'Ziggurat_of_Ur',
    creditLabel: 'Great Ziggurat of Ur, Southern Mesopotamia',
    fallbackMotif: 'ziggurat',
  },
  'era-exodus': {
    wikiTitle: 'Mount_Sinai',
    creditLabel: 'Mount Sinai (Jebel Musa), Sinai Peninsula',
    fallbackMotif: 'sinai-tablets',
  },
  'era-conquest': {
    wikiTitle: 'Tell_es-Sultan',
    creditLabel: 'Tell es-Sultan (Ancient Jericho), Jordan Valley',
    fallbackMotif: 'conquest-wall',
  },
  'era-judges': {
    wikiTitle: 'Merneptah_Stele',
    creditLabel: 'Merneptah Stele (c. 1208 BC, Egyptian Museum)',
    fallbackMotif: 'judges-scroll',
  },
  'era-united-kingdom': {
    wikiTitle: 'Tel_Dan_Stele',
    creditLabel: 'Tel Dan Stele — "House of David" Inscription (Israel Museum)',
    fallbackMotif: 'crown-harp',
  },
  'era-divided-kingdom': {
    wikiTitle: 'Mount_Carmel',
    creditLabel: 'Mount Carmel Ridge Overlooking the Jezreel Valley',
    fallbackMotif: 'prophets-fire',
  },
  'era-judah-alone': {
    wikiTitle: "Sennacherib's_Annals",
    creditLabel: 'Taylor Prism — Sennacherib’s Annals of 701 BC (British Museum)',
    fallbackMotif: 'prophets-fire',
  },
  'era-exile': {
    wikiTitle: 'Ishtar_Gate',
    creditLabel: 'Ishtar Gate of Babylon (Pergamon Museum, Berlin)',
    fallbackMotif: 'exile-babylon',
  },
  'era-return': {
    wikiTitle: 'Cyrus_Cylinder',
    creditLabel: 'The Cyrus Cylinder (539 BC, British Museum)',
    fallbackMotif: 'cyrus-cylinder',
  },
  'era-silent-years': {
    wikiTitle: 'Dead_Sea_Scrolls',
    creditLabel: 'Great Isaiah Scroll — Dead Sea Scrolls (Qumran)',
    fallbackMotif: 'silent-years',
  },
  'era-gospels': {
    wikiTitle: 'Sea_of_Galilee',
    creditLabel: 'Sea of Galilee & Capernaum Shoreline',
    fallbackMotif: 'galilee-ministry',
  },
  'era-early-church': {
    wikiTitle: 'Ephesus',
    creditLabel: 'Ruins of Ancient Ephesus, Roman Asia Minor',
    fallbackMotif: 'mediterranean-ship',
  },
  'era-later-epistles': {
    wikiTitle: 'Patmos',
    creditLabel: 'Island of Patmos, Aegean Sea',
    fallbackMotif: 'patmos-vision',
  },
};

export const EVENT_MEDIA: Record<string, MediaMeta> = {
  'evt-creation': {
    wikiTitle: 'The_Creation_of_Adam',
    creditLabel: 'Michelangelo — Creation of Adam (c. 1512)',
    artifactWikiTitle: 'Enūma_Eliš',
    artifactLabel: 'Cuneiform Creation Tablet (Enuma Elish, British Museum)',
  },
  'evt-fall': {
    wikiTitle: 'The_Garden_of_Eden_with_the_Fall_of_Man',
    creditLabel: 'Jan Brueghel & Rubens — Garden of Eden (Mauritshuis)',
  },
  'evt-cain-abel': {
    wikiTitle: 'Sumerian_King_List',
    creditLabel: 'Weld-Blundell Prism — Sumerian King List (Ashmolean Museum)',
  },
  'evt-flood': {
    wikiTitle: 'Mount_Ararat',
    creditLabel: 'Mountains of Ararat (Urartu Highlands)',
    artifactWikiTitle: 'Epic_of_Gilgamesh',
    artifactLabel: 'Flood Tablet XI — Epic of Gilgamesh (British Museum)',
  },
  'evt-babel': {
    wikiTitle: 'The_Tower_of_Babel_(Bruegel)',
    creditLabel: 'Pieter Bruegel the Elder — The Tower of Babel (1563)',
    artifactWikiTitle: 'Etemenanki',
    artifactLabel: 'Etemenanki Stepped Ziggurat of Babylon',
  },
  'evt-abram-call': {
    wikiTitle: 'Ziggurat_of_Ur',
    creditLabel: 'Great Ziggurat of Ur, Birthplace of Abram',
    artifactWikiTitle: 'Mari,_Syria',
    artifactLabel: 'Ancient Mari Palace Archives along the Euphrates',
  },
  'evt-job-testing': {
    wikiTitle: 'Job_and_his_Friends',
    creditLabel: 'Ilya Repin — Job and His Friends (1869)',
  },
  'evt-covenant-isaac': {
    wikiTitle: 'Cave_of_the_Patriarchs',
    creditLabel: 'Cave of Machpelah, Hebron',
  },
  'evt-binding-isaac': {
    wikiTitle: 'Sacrifice_of_Isaac_(Caravaggio)',
    creditLabel: 'Caravaggio — Sacrifice of Isaac (Uffizi, c. 1603)',
  },
  'evt-jacob-ladder': {
    wikiTitle: "Jacob's_Ladder",
    creditLabel: 'Classical Depiction of Jacob’s Dream at Bethel',
  },
  'evt-joseph-sold': {
    wikiTitle: 'Beni_Hasan',
    creditLabel: 'Beni Hasan Middle Kingdom Tomb Mural (Semitic Caravan, c. 1890 BC)',
  },
  'evt-joseph-egypt': {
    wikiTitle: "Tell_el-Dab'a",
    creditLabel: 'Avaris (Tell el-Dab’a), Eastern Nile Delta (Goshen)',
  },
  'evt-israel-enslaved': {
    wikiTitle: 'Tomb_of_Rekhmire',
    creditLabel: 'Tomb of Rekhmire — Semitic Brickmakers in Egypt (c. 1450 BC)',
  },
  'evt-burning-bush': {
    wikiTitle: "Saint_Catherine's_Monastery",
    creditLabel: 'Foot of Mount Sinai (Jebel Musa)',
  },
  'evt-passover-exodus': {
    wikiTitle: 'Pi-Ramesses',
    creditLabel: 'Eastern Nile Delta — Goshen & Pi-Ramesses Corridor',
  },
  'evt-red-sea-crossing': {
    wikiTitle: 'Gulf_of_Suez',
    creditLabel: 'Red Sea / Suez Isthmus Crossing Region',
  },
  'evt-sinai-covenant': {
    wikiTitle: 'Mount_Sinai',
    creditLabel: 'Mount Sinai (Horeb), South Sinai',
    artifactWikiTitle: 'Moses_Breaking_the_Tables_of_the_Law',
    artifactLabel: 'Rembrandt — Moses Breaking the Tablets of the Law (1659)',
  },
  'evt-tabernacle': {
    wikiTitle: 'Tabernacle',
    creditLabel: 'Model & Reconstruction of the Wilderness Tabernacle',
    artifactWikiTitle: 'Ketef_Hinnom',
    artifactLabel: 'Ketef Hinnom Silver Priestly Blessing Scrolls (c. 600 BC)',
  },
  'evt-wilderness-spies': {
    wikiTitle: 'Mount_Nebo',
    creditLabel: 'View Toward the Promised Land from Mount Nebo',
    artifactWikiTitle: 'Deir_Alla_Inscription',
    artifactLabel: 'Deir Alla Plaster Inscription Naming Balaam Son of Beor',
  },
  'evt-jordan-jericho': {
    wikiTitle: 'Tell_es-Sultan',
    creditLabel: 'Ancient Jericho (Tell es-Sultan) Excavations',
  },
  'evt-conquest-allotment': {
    wikiTitle: 'Tel_Hazor',
    creditLabel: 'Tel Hazor — Largest Canaanite City-State',
    artifactWikiTitle: 'Amarna_letters',
    artifactLabel: 'Amarna Diplomatic Tablets (c. 1360 BC)',
  },
  'evt-judges-cycle': {
    wikiTitle: 'Merneptah_Stele',
    creditLabel: 'Merneptah Stele — Earliest Mention of Israel (c. 1208 BC)',
  },
  'evt-ruth-bethlehem': {
    wikiTitle: 'Bethlehem',
    creditLabel: 'Hills & Fields of Bethlehem, Judah',
  },
  'evt-saul-david-anointed': {
    wikiTitle: 'Khirbet_Qeiyafa',
    creditLabel: 'Khirbet Qeiyafa Overlooking the Valley of Elah',
  },
  'evt-david-jerusalem': {
    wikiTitle: 'City_of_David',
    creditLabel: 'Ancient City of David Ridge, Jerusalem',
    artifactWikiTitle: 'Tel_Dan_Stele',
    artifactLabel: 'Tel Dan Stele — "House of David" (c. 840 BC)',
  },
  'evt-psalms-wisdom': {
    wikiTitle: 'Dead_Sea_Psalms_Scroll',
    creditLabel: 'Great Psalms Scroll (11Q5, Israel Museum)',
  },
  'evt-solomon-temple': {
    wikiTitle: "Solomon's_Temple",
    creditLabel: 'Architectural Reconstruction of Solomon’s First Temple',
  },
  'evt-kingdom-divides': {
    wikiTitle: 'Bubastite_Portal',
    creditLabel: 'Shishak’s Karnak Relief (925 BC Campaign in Judah & Israel)',
  },
  'evt-elijah-carmel': {
    wikiTitle: 'Mount_Carmel',
    creditLabel: 'Mount Carmel Summit, Northern Israel',
    artifactWikiTitle: 'Mesha_Stele',
    artifactLabel: 'Moabite Mesha Stele (c. 840 BC, Louvre)',
  },
  'evt-early-prophets': {
    wikiTitle: 'Nineveh',
    creditLabel: 'Ancient Nineveh Ramparts on the Tigris',
    artifactWikiTitle: 'Great_Isaiah_Scroll',
    artifactLabel: 'The Great Isaiah Scroll (Qumran Cave 1)',
  },
  'evt-fall-samaria': {
    wikiTitle: 'Sebastia,_Nablus',
    creditLabel: 'Ruins of Ancient Samaria (Shomron)',
  },
  'evt-hezekiah-sennacherib': {
    wikiTitle: 'Siloam_tunnel',
    creditLabel: 'Hezekiah’s 533m Siloam Water Tunnel (701 BC)',
    artifactWikiTitle: "Sennacherib's_Annals",
    artifactLabel: 'Sennacherib’s Taylor Prism (British Museum)',
  },
  'evt-josiah-reform': {
    wikiTitle: 'Siloam_inscription',
    creditLabel: 'Paleo-Hebrew Inscription from Monarchical Judah',
  },
  'evt-fall-jerusalem': {
    wikiTitle: 'Lachish_letters',
    creditLabel: 'Lachish Ostraca — Final Dispatches Before 586 BC',
    artifactWikiTitle: 'Babylonian_Chronicles',
    artifactLabel: 'Nebuchadnezzar Jerusalem Chronicle Tablet (British Museum)',
  },
  'evt-daniel-babylon': {
    wikiTitle: 'Ishtar_Gate',
    creditLabel: 'Babylon’s Ishtar Gate (Nebuchadnezzar II)',
    artifactWikiTitle: "Jehoiachin's_Rations_Tablets",
    artifactLabel: 'Jehoiachin Ration Tablets from Babylon',
  },
  'evt-cyrus-decree': {
    wikiTitle: 'Cyrus_Cylinder',
    creditLabel: 'The Cyrus Cylinder — Edict of Return (539 BC, British Museum)',
  },
  'evt-second-temple': {
    wikiTitle: 'Second_Temple',
    creditLabel: 'Jerusalem Second Temple Model',
  },
  'evt-esther-persia': {
    wikiTitle: 'Susa',
    creditLabel: 'Palace of Darius & Xerxes at Susa (Shush)',
  },
  'evt-nehemiah-wall': {
    wikiTitle: 'Broad_Wall_(Jerusalem)',
    creditLabel: 'Ancient Jerusalem Fortification Walls',
    artifactWikiTitle: 'Elephantine_papyri_and_ostraca',
    artifactLabel: 'Elephantine Aramaic Papyri Naming Sanballat',
  },
  'evt-hellenism-septuagint': {
    wikiTitle: 'Septuagint',
    creditLabel: 'Early Greek Septuagint Manuscript (LXX)',
  },
  'evt-maccabean-revolt': {
    wikiTitle: 'Qumran',
    creditLabel: 'Qumran Caves of the Dead Sea Scrolls',
    artifactWikiTitle: 'Dead_Sea_Scrolls',
    artifactLabel: 'Dead Sea Scroll Fragments (c. 200 BC – AD 68)',
  },
  'evt-pompey-rome': {
    wikiTitle: 'Western_Wall',
    creditLabel: 'Herod’s Great Retaining Ashlars (Western Wall, c. 20 BC)',
  },
  'evt-jesus-birth': {
    wikiTitle: 'Church_of_the_Nativity',
    creditLabel: 'Bethlehem — Traditional Nativity Site',
  },
  'evt-jesus-ministry': {
    wikiTitle: 'Capernaum',
    creditLabel: 'Capernaum Synagogue on the Sea of Galilee',
    artifactWikiTitle: 'Sea_of_Galilee_Boat',
    artifactLabel: '1st-Century Sea of Galilee Fishing Boat',
  },
  'evt-crucifixion-resurrection': {
    wikiTitle: 'Pilate_stone',
    creditLabel: 'Pontius Pilate Limestone Inscription (Caesarea, AD 26–36)',
    artifactWikiTitle: 'Caiaphas_ossuary',
    artifactLabel: 'Ossuary of High Priest Caiaphas (Israel Museum)',
  },
  'evt-pentecost': {
    wikiTitle: 'Southern_Wall',
    creditLabel: 'Southern Temple Steps & 1st-Century Ritual Baths, Jerusalem',
  },
  'evt-paul-conversion': {
    wikiTitle: 'The_Conversion_of_Saint_Paul_(Caravaggio)',
    creditLabel: 'Caravaggio — Conversion on the Way to Damascus (1601)',
  },
  'evt-jerusalem-council': {
    wikiTitle: 'Antioch',
    creditLabel: 'Antioch on the Orontes — Early Gentile Mission Hub',
  },
  'evt-paul-mission-1-2': {
    wikiTitle: 'Ancient_Corinth',
    creditLabel: 'Temple of Apollo & Agora at Ancient Corinth',
    artifactWikiTitle: 'Gallio_inscription',
    artifactLabel: 'Delphi Gallio Inscription (AD 51 Anchor Date)',
  },
  'evt-paul-ephesus-romans': {
    wikiTitle: 'Ephesus',
    creditLabel: 'Great Theater & Library Street of Ephesus',
  },
  'evt-paul-rome-prison': {
    wikiTitle: 'Roman_Forum',
    creditLabel: 'Imperial Roman Forum (1st Century AD)',
  },
  'evt-nero-pastorals': {
    wikiTitle: 'Mamertine_Prison',
    creditLabel: 'Ancient Roman Forum & Tullianum Prison',
  },
  'evt-temple-destroyed-70': {
    wikiTitle: 'Arch_of_Titus',
    creditLabel: 'Arch of Titus Relief — Menorah Looted from Jerusalem (AD 70)',
  },
  'evt-john-patmos': {
    wikiTitle: 'Patmos',
    creditLabel: 'Island of Patmos, Aegean Sea',
    artifactWikiTitle: 'Rylands_Library_Papyrus_P52',
    artifactLabel: 'Rylands Papyrus P52 — Oldest NT Fragment (c. AD 125)',
  },
};

export const CHARACTER_MEDIA: Record<string, { wikiTitle: string; credit: string }> = {
  'char-adam': { wikiTitle: 'The_Creation_of_Adam', credit: 'Michelangelo (1512)' },
  'char-noah': { wikiTitle: 'Mount_Ararat', credit: 'Highlands of Ararat' },
  'char-abraham': { wikiTitle: 'Ziggurat_of_Ur', credit: 'Ur of the Chaldeans' },
  'char-job': { wikiTitle: 'Job_and_his_Friends', credit: 'Ilya Repin (1869)' },
  'char-isaac': { wikiTitle: 'Sacrifice_of_Isaac_(Caravaggio)', credit: 'Caravaggio (1603)' },
  'char-moses': { wikiTitle: 'Moses_Breaking_the_Tables_of_the_Law', credit: 'Rembrandt (1659)' },
  'char-david': { wikiTitle: 'Tel_Dan_Stele', credit: 'House of David Stele' },
  'char-solomon': { wikiTitle: "Solomon's_Temple", credit: 'First Temple' },
  'char-elijah': { wikiTitle: 'Mount_Carmel', credit: 'Mount Carmel' },
  'char-isaiah': { wikiTitle: 'Great_Isaiah_Scroll', credit: 'Great Isaiah Scroll' },
  'char-hezekiah': { wikiTitle: 'Siloam_tunnel', credit: 'Hezekiah’s Tunnel' },
  'char-daniel': { wikiTitle: 'Ishtar_Gate', credit: 'Babylon Ishtar Gate' },
  'char-cyrus': { wikiTitle: 'Cyrus_Cylinder', credit: 'Cyrus Cylinder' },
  'char-esther': { wikiTitle: 'Susa', credit: 'Palace of Susa' },
  'char-jesus': { wikiTitle: 'Capernaum', credit: 'Galilee & Jerusalem' },
  'char-peter': { wikiTitle: 'Sea_of_Galilee_Boat', credit: '1st-Century Galilee Boat' },
  'char-paul': { wikiTitle: 'The_Conversion_of_Saint_Paul_(Caravaggio)', credit: 'Caravaggio (1601)' },
  'char-john-apostle': { wikiTitle: 'Patmos', credit: 'Island of Patmos' },
};
