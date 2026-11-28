import type { Journey } from './schema';

export const JOURNEYS: Journey[] = [
  {
    id: 'jrn-abraham',
    name: 'Abraham’s Covenant Migration',
    characterId: 'char-abraham',
    eraId: 'era-patriarchs',
    color: '#B47B38',
    distanceApprox: '~1,600 km (1,000 mi)',
    summary:
      'Following the Fertile Crescent trade highway northwest along the Euphrates before turning south into Canaan—leaving Sumerian Ur for an unseen promised land.',
    waypoints: [
      {
        locationId: 'loc-ur',
        step: 1,
        label: 'Ur of the Chaldeans',
        note: 'Terah and Abram depart this thriving Sumerian ziggurat city in southern Mesopotamia (Gen 11:31).',
      },
      {
        locationId: 'loc-babylon',
        step: 2,
        label: 'Up the Euphrates Corridor',
        note: 'Caravans hug the river water supply across the Mesopotamian plain rather than crossing the Arabian desert.',
      },
      {
        locationId: 'loc-haran',
        step: 3,
        label: 'Haran (Upper Mesopotamia)',
        note: 'Terah dies here; at age 75 Abram receives God’s decisive call to leave his clan and head south (Gen 12:1–4).',
      },
      {
        locationId: 'loc-shechem',
        step: 4,
        label: 'Shechem (First Altar in Canaan)',
        note: 'God appears at the Oak of Moreh: "To your offspring I will give this land" (Gen 12:6–7).',
      },
      {
        locationId: 'loc-bethel',
        step: 5,
        label: 'Bethel Highlands',
        note: 'Abram pitches his tent between Bethel and Ai and calls upon the name of YHWH (Gen 12:8).',
      },
      {
        locationId: 'loc-hebron',
        step: 6,
        label: 'Hebron (Oaks of Mamre)',
        note: 'Abraham’s primary base in Canaan, where he hosts heavenly visitors and buys the Cave of Machpelah.',
      },
      {
        locationId: 'loc-moriah-jerusalem',
        step: 7,
        label: 'Mount Moriah',
        note: 'Three-day journey north from Beersheba/Hebron for the binding of Isaac (Gen 22).',
      },
    ],
  },
  {
    id: 'jrn-exodus',
    name: 'The Exodus & 40-Year Wilderness Route',
    characterId: 'char-moses',
    eraId: 'era-exodus',
    color: '#C25934',
    distanceApprox: '~1,100 km (680 mi)',
    summary:
      'From Nile Delta brickyards through the parted waters of Yam Suph down to Mount Sinai, north to Kadesh-Barnea, and around Edom to the Plains of Moab opposite Jericho.',
    waypoints: [
      {
        locationId: 'loc-goshen',
        step: 1,
        label: 'Goshen / Raamses',
        note: 'Israel celebrates the first Passover and departs Egypt on the 15th of Nisan (Exod 12).',
      },
      {
        locationId: 'loc-red-sea',
        step: 2,
        label: 'Yam Suph (Red Sea Crossing)',
        note: 'Waters part by a strong east wind; Pharaoh’s pursuing chariot force is overwhelmed (Exod 14).',
      },
      {
        locationId: 'loc-sinai',
        step: 3,
        label: 'Mount Sinai (Horeb)',
        note: '11-month encampment: Ten Commandments, Covenant ratified, Golden Calf crisis, Tabernacle & Leviticus.',
      },
      {
        locationId: 'loc-kadesh-barnea',
        step: 4,
        label: 'Kadesh-Barnea',
        note: 'Twelve spies return from Canaan; unbelief triggers 40 years of wilderness wandering (Num 13–14).',
      },
      {
        locationId: 'loc-moab-nebo',
        step: 5,
        label: 'Plains of Moab & Mt. Nebo',
        note: 'New generation hears Deuteronomy; Moses views Canaan from Nebo before dying (Deut 34).',
      },
      {
        locationId: 'loc-jericho',
        step: 6,
        label: 'Crossing the Jordan to Jericho',
        note: 'Under Joshua, Israel enters the Promised Land and captures Jericho (Josh 3–6).',
      },
    ],
  },
  {
    id: 'jrn-exile-return',
    name: 'Babylonian Exile & Persian Return',
    characterId: 'char-daniel',
    eraId: 'era-exile',
    color: '#4A5D73',
    distanceApprox: '~1,450 km each way (900 mi)',
    summary:
      'The heartbreaking forced march of Judean captives (605, 597, 586 BC) to Babylon and Persia’s winter capital Susa—followed 70 years later by the joyous return under Zerubbabel, Ezra, and Nehemiah.',
    waypoints: [
      {
        locationId: 'loc-moriah-jerusalem',
        step: 1,
        label: 'Fallen Jerusalem (586 BC)',
        note: 'Nebuchadnezzar burns Solomon’s Temple and marches Judean survivors northward around the Syrian desert.',
      },
      {
        locationId: 'loc-damascus',
        step: 2,
        label: 'Northern Fertile Crescent Highway',
        note: 'Forced captives follow the caravan arc through Damascus and Hamath toward the Euphrates.',
      },
      {
        locationId: 'loc-babylon',
        step: 3,
        label: 'Babylon (70-Year Exile)',
        note: 'Daniel serves in the royal court; Ezekiel prophesies by the Kebar Canal; Cyrus issues the 538 BC return edict.',
      },
      {
        locationId: 'loc-susa',
        step: 4,
        label: 'Susa (Persian Winter Capital)',
        note: 'Queen Esther rescues the Diaspora under Xerxes I; Nehemiah wins Artaxerxes’ permission to rebuild Jerusalem’s walls.',
      },
      {
        locationId: 'loc-moriah-jerusalem',
        step: 5,
        label: 'Return to Jerusalem (538–445 BC)',
        note: 'Second Temple completed (516 BC) and city walls rebuilt in 52 days (445 BC).',
      },
    ],
  },
  {
    id: 'jrn-paul-mission',
    name: 'Paul’s Mediterranean Mission & Voyage to Rome',
    characterId: 'char-paul',
    eraId: 'era-early-church',
    color: '#2B547E',
    distanceApprox: '~4,200 km (2,600 mi)',
    summary:
      'Tracing how the gospel leaped from Syrian Antioch across Asia Minor and the Aegean into Europe (Philippi, Corinth), centered for three years in Ephesus, and reached imperial Rome.',
    waypoints: [
      {
        locationId: 'loc-moriah-jerusalem',
        step: 1,
        label: 'Jerusalem & Damascus Road',
        note: 'Saul’s conversion outside Damascus (Acts 9) and later the Jerusalem Council decree (Acts 15).',
      },
      {
        locationId: 'loc-antioch',
        step: 2,
        label: 'Antioch (Mission Sending Base)',
        note: 'Multi-ethnic church where believers are first called "Christians" and Paul’s three journeys launch.',
      },
      {
        locationId: 'loc-ephesus',
        step: 3,
        label: 'Ephesus (Asia Minor Hub)',
        note: 'Paul teaches for nearly 3 years (Acts 19), writes 1 Corinthians, and sparks the silversmith theater riot.',
      },
      {
        locationId: 'loc-philippi',
        step: 4,
        label: 'Philippi (First European Church)',
        note: 'Answering the Macedonian call, Paul baptizes Lydia and the Philippian jailer (Acts 16).',
      },
      {
        locationId: 'loc-corinth',
        step: 5,
        label: 'Corinth (18 Months & Romans)',
        note: 'Tried before Proconsul Gallio (AD 51); writes 1–2 Thessalonians (2nd journey) and Romans (3rd journey).',
      },
      {
        locationId: 'loc-rome',
        step: 6,
        label: 'Imperial Rome (Acts 28)',
        note: 'After shipwreck on Malta, Paul writes Ephesians, Philippians, Colossians & Philemon under Roman house arrest.',
      },
    ],
  },
  {
    id: 'jrn-jesus-galilee',
    name: 'Jesus’ Birth, Galilean Ministry & Passion Road',
    characterId: 'char-jesus',
    eraId: 'era-gospels',
    color: '#9B2C2C',
    distanceApprox: '~320 km (200 mi)',
    summary:
      'From Bethlehem’s manger to Capernaum on the Sea of Galilee, south down the Jordan Valley through Jericho, and up the steep ascent to Jerusalem for Passover.',
    waypoints: [
      {
        locationId: 'loc-bethlehem',
        step: 1,
        label: 'Bethlehem of Judea',
        note: 'Birthplace of Jesus during Caesar Augustus’s census and Herod the Great’s final years (Luke 2).',
      },
      {
        locationId: 'loc-capernaum',
        step: 2,
        label: 'Capernaum (Galilee Headquarters)',
        note: 'Base for calling the Twelve, healing ministry, Sermon on the Mount, and Sea of Galilee miracles.',
      },
      {
        locationId: 'loc-jericho',
        step: 3,
        label: 'Jericho (Final Ascent)',
        note: 'On the final pilgrim road to Passover, Jesus heals blind Bartimaeus and dines with Zacchaeus (Luke 19).',
      },
      {
        locationId: 'loc-moriah-jerusalem',
        step: 4,
        label: 'Jerusalem (Cross & Empty Tomb)',
        note: 'Triumphal Entry, Last Supper, Crucifixion under Pilate, Resurrection, and Ascension.',
      },
    ],
  },
];
