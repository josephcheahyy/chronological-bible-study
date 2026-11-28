import type { Era } from './schema';

export const ERAS: Era[] = [
  {
    id: 'era-creation',
    order: 1,
    name: 'Creation & Primeval History',
    shortName: 'Creation',
    testament: 'OT',
    dateRangeLabel: 'Beginnings – c. 2100 BC',
    startYearBC: -4000,
    endYearBC: -2100,
    color: '#8B6F47',
    summary:
      'Genesis 1–11 establishes the cosmic prologue of Scripture: God orders creation, humanity falls into sin, violence peaks before the Flood, and scattered nations emerge after Babel.',
    keyTheme: 'Good creation, human rebellion, judgment, and the first promise of redemption (Gen 3:15).',
    worldHistoryContext:
      'Neolithic settlements transition into early Bronze Age urban centers across Mesopotamia (Uruk, Eridu) and Predynastic/Early Dynastic Egypt; early cuneiform writing develops in Sumer.',
  },
  {
    id: 'era-patriarchs',
    order: 2,
    name: 'The Patriarchs & Job',
    shortName: 'Patriarchs',
    testament: 'OT',
    dateRangeLabel: 'c. 2100 – 1876 BC',
    startYearBC: -2100,
    endYearBC: -1876,
    color: '#B47B38',
    summary:
      'God narrows His redemptive focus to one family—Abraham, Isaac, Jacob, and Joseph—promising land, descendants, and global blessing. The Book of Job fits naturally into this patriarchal social world.',
    keyTheme: 'Covenant promise by faith across four generations, plus enduring wisdom amid suffering (Job).',
    worldHistoryContext:
      'Third Dynasty of Ur collapses; Amorite kingdoms rise in Mesopotamia (Mari, early Babylon under Hammurabi soon after); Egypt thrives during the Middle Kingdom (12th Dynasty).',
  },
  {
    id: 'era-exodus',
    order: 3,
    name: 'Egypt, Exodus & Sinai',
    shortName: 'Exodus',
    testament: 'OT',
    dateRangeLabel: 'c. 1876 – 1406 BC',
    startYearBC: -1876,
    endYearBC: -1406,
    color: '#C25934',
    summary:
      'Jacob’s 70-person clan grows into a nation enslaved in Egypt. Through Moses, God delivers Israel via the Ten Plagues and Red Sea, forms the Sinai Covenant, gives the Law and Tabernacle, and tests them for 40 years in the wilderness.',
    keyTheme: 'Redemption from slavery, covenant law, holiness, and God dwelling among His people.',
    worldHistoryContext:
      'Hyksos rule ends in Egypt; New Kingdom (18th–19th Dynasties—Thutmose III, Amenhotep II, later Ramesses II) reaches peak imperial power across Canaan and the Levant.',
  },
  {
    id: 'era-conquest',
    order: 4,
    name: 'Conquest of Canaan',
    shortName: 'Conquest',
    testament: 'OT',
    dateRangeLabel: 'c. 1406 – 1375 BC',
    startYearBC: -1406,
    endYearBC: -1375,
    color: '#9A4A3A',
    summary:
      'Under Joshua, the new generation crosses the Jordan River, defeats fortified Canaanite city-states starting at Jericho and Hazor, and apportions tribal territories across the Promised Land.',
    keyTheme: 'God’s faithfulness to fulfill the centuries-old land promise to Abraham.',
    worldHistoryContext:
      'Late Bronze Age Canaan consists of rival Egyptian-vassal city-states (documented in the Amarna Letters, c. 1360–1335 BC, which complain of "Habiru" raiders in the hill country).',
  },
  {
    id: 'era-judges',
    order: 5,
    name: 'Judges & Ruth',
    shortName: 'Judges',
    testament: 'OT',
    dateRangeLabel: 'c. 1375 – 1050 BC',
    startYearBC: -1375,
    endYearBC: -1050,
    color: '#7C6A46',
    summary:
      'With no central king, Israel spirals through repeating cycles of apostasy, foreign oppression, repentance, and deliverance by regional judges (Deborah, Gideon, Samson). Meanwhile, Ruth preserves the loyal messianic line in Bethlehem.',
    keyTheme: 'Moral chaos without godly leadership contrasted with quiet covenant loyalty (hesed).',
    worldHistoryContext:
      'Late Bronze Age Collapse (c. 1200 BC) shatters Hittite and Mycenaean empires; Sea Peoples (including the Philistines) settle Canaan’s coast; Iron Age I begins; Merneptah Stele (c. 1208 BC) names "Israel".',
  },
  {
    id: 'era-united-kingdom',
    order: 6,
    name: 'United Monarchy',
    shortName: 'United Kingdom',
    testament: 'OT',
    dateRangeLabel: 'c. 1050 – 930 BC',
    startYearBC: -1050,
    endYearBC: -930,
    color: '#A67C2E',
    summary:
      'Samuel anoints Israel’s first kings: Saul unites the tribes, David captures Jerusalem and receives the eternal Davidic Covenant (writing many Psalms), and Solomon builds the First Temple and authors wisdom literature.',
    keyTheme: 'The rise of the Davidic throne, centralized Temple worship, and Israel’s golden age.',
    worldHistoryContext:
      'Power vacuum in the Near East—Egypt is fragmented (Third Intermediate Period) and Assyria is weak—allowing Israel, Aram-Damascus, and Phoenician Tyre to flourish.',
  },
  {
    id: 'era-divided-kingdom',
    order: 7,
    name: 'Divided Kingdom & Early Prophets',
    shortName: 'Divided Kingdom',
    testament: 'OT',
    dateRangeLabel: '930 – 722 BC',
    startYearBC: -930,
    endYearBC: -722,
    color: '#7E4F6B',
    summary:
      'After Solomon’s death, the kingdom fractures into Northern Israel (10 tribes, capital Samaria) and Southern Judah (capital Jerusalem). God sends non-writing prophets (Elijah, Elisha) and early writing prophets (Amos, Hosea, Jonah, Isaiah, Micah) before Assyria destroys Samaria.',
    keyTheme: 'Covenant warning amid political schism, idolatry, and social injustice.',
    worldHistoryContext:
      'Neo-Assyrian Empire expands westward under Shalmaneser III, Tiglath-Pileser III, and Sargon II; Phoenicians found Carthage (814 BC); traditional founding of Rome (753 BC) and first Olympic Games (776 BC).',
  },
  {
    id: 'era-judah-alone',
    order: 8,
    name: 'Judah Alone & Coming Judgment',
    shortName: 'Judah Alone',
    testament: 'OT',
    dateRangeLabel: '722 – 586 BC',
    startYearBC: -722,
    endYearBC: -586,
    color: '#64536E',
    summary:
      'Southern Judah survives Assyria’s siege under Hezekiah and experiences Josiah’s rediscovery of the Law, but persistent rebellion brings Neo-Babylonian invasions under Nebuchadnezzar—warned by Jeremiah, Habakkuk, Zephaniah, and Ezekiel.',
    keyTheme: 'Last calls to repentance and the promise of a New Covenant written on the heart (Jer 31).',
    worldHistoryContext:
      'Assyria collapses (Nineveh falls in 612 BC); Babylon defeats Egypt at Carchemish (605 BC) to become the dominant Near Eastern superpower; Archaic Greece expands across the Mediterranean.',
  },
  {
    id: 'era-exile',
    order: 9,
    name: 'Babylonian Exile',
    shortName: 'Exile',
    testament: 'OT',
    dateRangeLabel: '586 – 538 BC',
    startYearBC: -586,
    endYearBC: -538,
    color: '#4A5D73',
    summary:
      'With Jerusalem and Solomon’s Temple destroyed, Judah’s survivors live in Babylon for 70 years. Daniel serves in royal courts while Ezekiel prophesies hope by the Kebar Canal; synagogue-style Scripture study takes root.',
    keyTheme: 'God’s sovereignty beyond the borders of Israel—even in pagan empires.',
    worldHistoryContext:
      'Neo-Babylonian zenith under Nebuchadnezzar II (Ishtar Gate, monumental Babylon) followed by Nabonidus; Cyrus the Great unites Media and Persia, conquering Babylon peacefully in 539 BC.',
  },
  {
    id: 'era-return',
    order: 10,
    name: 'Return & Second Temple',
    shortName: 'Return',
    testament: 'OT',
    dateRangeLabel: '538 – 430 BC',
    startYearBC: -538,
    endYearBC: -430,
    color: '#3E7268',
    summary:
      'Persian King Cyrus permits Jewish exiles to return in three waves: Zerubbabel rebuilds the Temple (urged by Haggai & Zechariah), Ezra restores Torah teaching, Nehemiah rebuilds Jerusalem’s walls, Esther preserves Jews in Persia, and Malachi closes the Old Testament.',
    keyTheme: 'Restoration of worship and identity—yet waiting for the true Messianic fulfillment.',
    worldHistoryContext:
      'Achaemenid Persian Empire rules from India to Egypt (Darius I, Xerxes, Artaxerxes I); Classical Greece fights the Persian Wars (Marathon, Thermopylae) and builds the Parthenon in Athens.',
  },
  {
    id: 'era-silent-years',
    order: 11,
    name: 'The 400 Silent Years (Intertestamental)',
    shortName: '400 Silent Years',
    testament: 'Intertestamental',
    dateRangeLabel: '430 – 5 BC',
    startYearBC: -430,
    endYearBC: -5,
    color: '#6B7280',
    summary:
      'No canonical Scripture is written between Malachi and Matthew, yet Judea’s world transforms completely: Greek becomes the universal language, the Old Testament is translated into Greek (Septuagint), Maccabees win brief independence, Pharisees/Sadducees emerge, and Rome takes control.',
    keyTheme: 'The geopolitical, linguistic, and religious stage is set for the New Testament.',
    worldHistoryContext:
      'Alexander the Great conquers Persia (332 BC); Ptolemaic and Seleucid dynasties fight over Judea; Maccabean Revolt (167 BC, origin of Hanukkah); Roman General Pompey captures Jerusalem (63 BC); Herod the Great becomes client king (37 BC).',
  },
  {
    id: 'era-gospels',
    order: 12,
    name: 'Life & Ministry of Jesus',
    shortName: 'Gospels',
    testament: 'NT',
    dateRangeLabel: 'c. 5 BC – AD 30/33',
    startYearBC: -5,
    endYearBC: 33,
    color: '#9B2C2C',
    summary:
      'All four Gospels (Matthew, Mark, Luke, John) run in parallel across these ~35 years: Jesus’ birth under Herod, baptism by John, Galilean teaching and miracles, crucifixion under Pontius Pilate, resurrection, and ascension.',
    keyTheme: 'The arrival of God’s Kingdom in the incarnate Messiah—crucified and risen.',
    worldHistoryContext:
      'Pax Romana begins under Caesar Augustus and Tiberius; Herod’s massive expansion of the Second Temple is underway; Roman roads and Koine Greek enable rapid travel and communication.',
  },
  {
    id: 'era-early-church',
    order: 13,
    name: 'Acts & Apostolic Epistles',
    shortName: 'Early Church',
    testament: 'NT',
    dateRangeLabel: 'AD 30/33 – 68',
    startYearBC: 33,
    endYearBC: 68,
    color: '#2B547E',
    summary:
      'The Holy Spirit empowers the church at Pentecost. The gospel spreads from Jerusalem to Judea, Samaria, and Rome. Paul’s missionary journeys plant churches across the Mediterranean—and most New Testament letters (Galatians, Thessalonians, Corinthians, Romans, Prison Epistles) are written right inside the timeline of Acts.',
    keyTheme: 'From a Jewish sect in Jerusalem to a multi-ethnic global movement.',
    worldHistoryContext:
      'Roman Emperors Claudius (expels Jews from Rome, c. AD 49) and Nero (Great Fire of Rome, AD 64, triggering imperial persecution of Christians); First Jewish-Roman War erupts in AD 66.',
  },
  {
    id: 'era-later-epistles',
    order: 14,
    name: 'Later Church & Revelation',
    shortName: 'Revelation',
    testament: 'NT',
    dateRangeLabel: 'AD 68 – 96',
    startYearBC: 68,
    endYearBC: 96,
    color: '#4B3F72',
    summary:
      'After the destruction of Jerusalem and the martyrdom of Peter and Paul, the surviving apostle John writes his Gospel, three letters, and—exiled on Patmos—receives the Book of Revelation, closing the biblical arc with New Creation.',
    keyTheme: 'Endurance under empire and the ultimate renewal of heaven and earth.',
    worldHistoryContext:
      'Roman General Titus destroys Jerusalem and the Second Temple (AD 70); Colosseum opens (AD 80); Emperor Domitian (AD 81–96) intensifies imperial ruler-cult pressure in Asia Minor.',
  },
];
