import { BOOK_MAP, ERA_MAP, EVENT_MAP } from './index';

export interface PlainEnglishInsight {
  plainEnglishSummary: string;
  whoAndWhy: string;
  coreMeaning: string;
  commonMisunderstanding: string;
}

/**
 * Hand-crafted, zero-jargon Plain-English Insights for major chronological events
 * and key Bible books. A smart fallback generator covers every remaining book/event
 * so all 54 events and all 66 books deliver crystal-clear explanations.
 */
export const EVENT_PLAIN_INSIGHTS: Record<string, PlainEnglishInsight> = {
  'evt-creation': {
    plainEnglishSummary:
      'God calmly speaks the universe into order and creates humans—both men and women—to reflect His goodness and care for the earth. Everything starts healthy, peaceful, and purposeful.',
    whoAndWhy:
      'Written for newly freed Israelites leaving Egypt, showing them their God is not a local tribal deity fighting monsters—He is the one peaceful Maker of everything.',
    coreMeaning:
      'Your life is not an accident and the physical world is not evil. Every human being carries equal worth as God’s image-bearer.',
    commonMisunderstanding:
      'Many people read Genesis 1 like a modern lab report instead of an ancient royal temple-dedication song announcing WHO made the world and WHY.',
  },
  'evt-fall': {
    plainEnglishSummary:
      'Adam and Eve stop trusting God’s goodness and decide to define right and wrong for themselves. That broken trust brings shame, blame, and distance—yet God immediately promises a future rescuer.',
    whoAndWhy:
      'God confronts Adam, Eve, and the serpent in Eden—giving honest consequences while still clothing them and promising evil will not win forever.',
    coreMeaning:
      'Sin starts when we doubt that God truly wants our good. Even at our worst moment, God moves toward us with a rescue plan.',
    commonMisunderstanding:
      'People often fixate on a literal apple (the Bible never names an apple!) and miss the real issue: trusting a deceptive voice over God’s love.',
  },
  'evt-flood': {
    plainEnglishSummary:
      'When human cruelty fills the earth, God sends a massive flood to wash away violence while keeping righteous Noah and his family safe inside an ark. Afterward, God hangs a rainbow as His promise never to flood the earth again.',
    whoAndWhy:
      'God warns Noah decades ahead of time so life can start fresh—showing both that cruelty matters deeply to God and that He longs to preserve life.',
    coreMeaning:
      'God takes violence seriously, yet His ultimate aim is renewal and mercy, sealed by a promise for every living creature.',
    commonMisunderstanding:
      'It isn’t a cute children’s zoo story—it’s a sobering reset showing that even after wiping the slate clean outside, the human heart still needs healing inside.',
  },
  'evt-babel': {
    plainEnglishSummary:
      'Humanity tries to build a giant tower to make themselves famous and avoid spreading across the earth. God scrambles their languages so they scatter into different nations.',
    whoAndWhy:
      'Post-flood builders on Babylon’s plain chase pride and control; God interrupts their empire before united human arrogance becomes unstoppable.',
    coreMeaning:
      'Human pride divides us; true unity only comes when God Himself gathers the nations back together (later mirrored at Pentecost in Acts 2).',
    commonMisunderstanding:
      'God wasn’t afraid people would physically bump into heaven—He was halting a tyrannical one-world empire built on human ego.',
  },
  'evt-abram-call': {
    plainEnglishSummary:
      'God invites 75-year-old Abraham to leave his hometown in Iraq and move to a new land—promising a big family and that his descendants will bless every nation on earth.',
    whoAndWhy:
      'God speaks to an ordinary childless couple (Abraham and Sarah) to restart His rescue mission for the whole scattered world.',
    coreMeaning:
      'God never blesses people just to make them feel special; He blesses Abraham so that kindness overflows to every family on earth.',
    commonMisunderstanding:
      'Many think the Old Testament is only about Israel—yet right here in Genesis 12:3, God’s goal from day one is blessing ALL nations.',
  },
  'evt-job-testing': {
    plainEnglishSummary:
      'Good, honest Job loses his family, business, and health overnight—not because he sinned, but in a test of loyalty. When his friends falsely blame him, God speaks from a storm and restores Job without reducing life to simple karma.',
    whoAndWhy:
      'Job argues honestly with God and three well-meaning but wrong friends who insist suffering only happens to bad people.',
    coreMeaning:
      'Bad things DO happen to good people. You are allowed to cry out honestly to God, even when you don’t get every "why" answered.',
    commonMisunderstanding:
      'Many readers quote Job’s friends as Bible truth—be careful! In Job 42:7, God explicitly tells the friends they spoke wrongly about Him.',
  },
  'evt-joseph-egypt': {
    plainEnglishSummary:
      'After being betrayed by his brothers and falsely jailed in Egypt, Joseph rises to prime minister, saves millions from famine, and forgives his terrified brothers.',
    whoAndWhy:
      'Joseph speaks to his guilty brothers in Egypt, reassuring them he won’t take revenge because God turned their cruelty into rescue.',
    coreMeaning:
      'Human betrayal cannot cancel God’s plan. God can weave even painful detours into healing for others.',
    commonMisunderstanding:
      'Genesis 50:20 doesn’t mean the brothers’ betrayal was good—it means God is powerful enough to bring good OUT of real evil.',
  },
  'evt-burning-bush': {
    plainEnglishSummary:
      'Out in the desert, 80-year-old fugitive Moses sees a bush burning without turning to ash. God introduces Himself by His personal name ("I AM") and sends Moses back to Egypt to free His enslaved people.',
    whoAndWhy:
      'God reassures a nervous, stuttering shepherd ("Who am I?") that the mission depends on WHO God is, not how impressive Moses feels.',
    coreMeaning:
      'God hears oppressed people crying out and uses ordinary, reluctant people to bring freedom.',
    commonMisunderstanding:
      'Moses didn’t feel brave or qualified—he actually gave God five excuses to pick someone else!',
  },
  'evt-passover-exodus': {
    plainEnglishSummary:
      'After ten plagues break Pharaoh’s grip, Israel marks their doors with lamb’s blood on Passover night and walks out of 400 years of slavery in Egypt as a free nation.',
    whoAndWhy:
      'God rescues enslaved Israelites and shows Egypt that Pharaoh is not a god—only YHWH rules over life and nature.',
    coreMeaning:
      'God saves people FIRST by grace, and only later gives them laws—freedom always comes before rules.',
    commonMisunderstanding:
      'The Ten Plagues weren’t random magic tricks; each plague directly exposed a specific Egyptian deity (Nile, sun, Pharaoh) as powerless.',
  },
  'evt-red-sea-crossing': {
    plainEnglishSummary:
      'Pinned against the sea with Egypt’s chariot army charging behind them, Moses raises his staff and God blows open a dry path through the water so Israel escapes safely.',
    whoAndWhy:
      'Terrified former slaves panic at the shoreline; Moses tells them to stand still and watch God fight for them.',
    coreMeaning:
      'When you hit an impossible dead end, rescue comes from God’s power, not your own panic.',
    commonMisunderstanding:
      'Israel wasn’t crossing because they were fearless heroes—Exodus 14 shows they were complaining and terrified right up until the water parted.',
  },
  'evt-sinai-covenant': {
    plainEnglishSummary:
      'At Mount Sinai, God adopts freed Israel as His own people and gives the Ten Commandments—a clear guide for loving God and building a fair, healthy community.',
    whoAndWhy:
      'God establishes a marriage-like covenant with Israel so they know how to live differently from cruel neighboring empires.',
    coreMeaning:
      'The Ten Commandments are not a ladder to earn God’s love; they are the lifestyle guide for people God ALREADY rescued.',
    commonMisunderstanding:
      'People often treat Sinai as harsh legalism, forgetting it begins with grace: "I am the LORD who brought you out of slavery" (Exod 20:2).',
  },
  'evt-david-jerusalem': {
    plainEnglishSummary:
      'King David unites Israel’s tribes, makes Jerusalem the capital, and receives an astonishing promise from God: one of David’s descendants will rule an everlasting kingdom.',
    whoAndWhy:
      'David wants to build God a grand stone temple, but God surprises him through prophet Nathan—promising to build David an eternal family dynasty instead.',
    coreMeaning:
      'Creates the direct expectation of the "Son of David" (the Messiah) fulfilled 1,000 years later in Jesus.',
    commonMisunderstanding:
      'In 2 Samuel 7, the word "house" is a clever pun: David offers a building ("house"), and God promises a royal family dynasty ("house").',
  },
  'evt-psalms-wisdom': {
    plainEnglishSummary:
      'Israel’s songbook (Psalms) teaches honest prayer in both joy and grief, while Proverbs and Ecclesiastes offer practical street-smart wisdom for everyday choices.',
    whoAndWhy:
      'David, Solomon, and other poets give regular believers words to sing when life feels wonderful, unfair, or confusing.',
    coreMeaning:
      'God welcomes raw, honest emotion—even tears and tough questions—and wisdom begins with respecting God.',
    commonMisunderstanding:
      'Proverbs are general life wisdom ("work hard and things generally go well"), NOT rigid 100% vending-machine guarantees.',
  },
  'evt-hezekiah-sennacherib': {
    plainEnglishSummary:
      'When Assyria’s superpower army surrounds Jerusalem and mocks God, King Hezekiah lays the threat letter out in prayer—and Jerusalem wakes to find the siege broken.',
    whoAndWhy:
      'Hezekiah and prophet Isaiah stand firm against psychological intimidation from Assyrian emperor Sennacherib in 701 BC.',
    coreMeaning:
      'No empire’s intimidation is bigger than God’s faithfulness—backed up by real surviving artifacts (the Taylor Prism and Hezekiah’s Tunnel).',
    commonMisunderstanding:
      'Even Sennacherib’s own boastful stone prism admits he "trapped Hezekiah like a bird in a cage" and NEVER claims he captured Jerusalem.',
  },
  'evt-daniel-babylon': {
    plainEnglishSummary:
      'Taken as a teenage captive to Babylon, Daniel stays loyal to God in a pagan palace—surviving the lions’ den and seeing visions that every proud empire eventually fades.',
    whoAndWhy:
      'Written to encourage displaced Jewish exiles who felt tiny and powerless inside Babylon’s glittering superpower.',
    coreMeaning:
      'You can serve your workplace or city with excellence without compromising your deepest convictions.',
    commonMisunderstanding:
      'Daniel isn’t just about predicting future timelines—its main point is staying faithful and hopeful when you are a minority in a foreign culture.',
  },
  'evt-jesus-birth': {
    plainEnglishSummary:
      'After 400 years without a new prophet, God steps directly into human history as a vulnerable baby born to Mary in tiny Bethlehem—announced first to humble night-shift shepherds.',
    whoAndWhy:
      'Matthew and Luke show that Jesus fulfills centuries of Old Testament promises to Abraham and David while welcoming outsiders from day one.',
    coreMeaning:
      'God didn’t stay distant in heaven; He came near in human flesh to walk through ordinary life with us.',
    commonMisunderstanding:
      'Jesus was actually born around 6–5 BC (not year 0) because a 6th-century monk slightly miscalculated the Roman calendar!',
  },
  'evt-jesus-ministry': {
    plainEnglishSummary:
      'Based by the Sea of Galilee, Jesus teaches upside-down Kingdom values (love enemies, care for the poor), heals the sick, eats with outcasts, and invites twelve ordinary apprentices to follow Him.',
    whoAndWhy:
      'All four Gospels present Jesus showing in words and actions what the world looks like when God is truly in charge.',
    coreMeaning:
      'God’s Kingdom is wide open to humble, hurting people—not reserved for the rich, powerful, or religiously polished.',
    commonMisunderstanding:
      'The Sermon on the Mount isn’t a crushing checklist to earn heaven; it’s a portrait of transformed hearts shaped by God’s grace.',
  },
  'evt-crucifixion-resurrection': {
    plainEnglishSummary:
      'Jesus is unjustly executed on a Roman cross during Passover, absorbing human evil and forgiveness in Himself—and three days later rises physically from the empty tomb.',
    whoAndWhy:
      'Jesus willingly lays down His life in Jerusalem to fulfill the Passover Lamb and New Covenant, then sends His followers to share good news worldwide.',
    coreMeaning:
      'Love is stronger than hatred, forgiveness is paid in full, and death does not get the final word.',
    commonMisunderstanding:
      'The cross wasn’t a tragic accident that surprised Jesus—He intentionally went to Jerusalem at Passover to rescue humanity.',
  },
  'evt-pentecost': {
    plainEnglishSummary:
      'Fifty days after Easter, God’s Spirit empowers Jesus’ hesitant followers to speak the good news in the native languages of international visitors packed into Jerusalem.',
    whoAndWhy:
      'Luke shows how a frightened handful of disciples became a bold, generous, multi-ethnic community overnight.',
    coreMeaning:
      'Pentecost reverses the Tower of Babel: God’s family welcomes every language and culture without erasing them.',
    commonMisunderstanding:
      'The miracle of tongues in Acts 2 wasn’t meaningless noise—travelers from 15+ regions literally heard clear everyday speech in their own mother tongues.',
  },
  'evt-paul-ephesus-romans': {
    plainEnglishSummary:
      'During his third missionary journey, Paul writes his clearest big-picture explanation of Christianity (Romans) plus practical letters to messy churches like Corinth.',
    whoAndWhy:
      'Paul writes to unite Jewish and non-Jewish believers in Rome around one shared truth: everyone is saved by grace through faith, and nothing can separate us from God’s love.',
    coreMeaning:
      'Real churches in the Bible were messy too—and God’s grace meets people right in the middle of their growth.',
    commonMisunderstanding:
      'Romans 8:28 ("all things work together for good") doesn’t mean every bad event is good—it means God actively weaves good out of hardship for those who love Him.',
  },
  'evt-john-patmos': {
    plainEnglishSummary:
      'Exiled on a rocky Aegean island, elderly Apostle John receives vivid symbolic visions encouraging pressured churches to stay faithful—ending with God renewing heaven and earth and wiping away every tear.',
    whoAndWhy:
      'Written to seven real 1st-century Turkish churches facing Roman emperor-worship pressure, assuring them the slain Lamb—not Rome—holds history.',
    coreMeaning:
      'The Bible doesn’t end with floating away on clouds; it ends with God coming home to heal earth and restore the Tree of Life.',
    commonMisunderstanding:
      'Revelation isn’t a horror movie meant to scare readers—it’s symbolic resistance art meant to give exhausted believers courage and hope.',
  },
};

export const BOOK_PLAIN_INSIGHTS: Record<string, PlainEnglishInsight> = {
  gen: {
    plainEnglishSummary:
      'The origin story of the entire Bible: how God made a good world, how humans broke trust, and how God chose Abraham’s messy family to begin rescuing every nation.',
    whoAndWhy:
      'Tells ancient Israel where they came from and why they exist—not to boast, but to bless the whole world.',
    coreMeaning:
      'God keeps making fresh starts with imperfect people until His promise of blessing reaches everyone.',
    commonMisunderstanding:
      'Genesis isn’t a gallery of perfect role models—almost every patriarch makes major mistakes so readers see God’s faithfulness, not human perfection.',
  },
  job: {
    plainEnglishSummary:
      'A poetic drama asking life’s hardest question: "Why do good people suffer?" Job refuses fake answers, argues honestly with God, and learns to trust God’s wisdom even without knowing every reason.',
    whoAndWhy:
      'Set in the age of Abraham, challenging the ancient belief that wealth proves goodness and tragedy proves hidden sin.',
    coreMeaning:
      'Faithfulness is loving God for who He is—not just for the gifts He gives.',
    commonMisunderstanding:
      'Most of chapters 3–37 are debates between Job and friends whose advice God later corrects—always check WHO is speaking before quoting a verse from Job!',
  },
  psa: {
    plainEnglishSummary:
      'A 150-song playlist covering every human emotion—ecstatic joy, crushing loneliness, anger at injustice, guilt, and deep peace.',
    whoAndWhy:
      'Compiled across 1,000 years (from Moses and David to Babylonian exiles) to teach people how to talk honestly with God.',
    coreMeaning:
      'You never have to fake a smile when you pray—God welcomes raw honesty and turns lament into trust.',
    commonMisunderstanding:
      'Psalms is poetry full of vivid metaphors ("wings," "rock," "valleys"), not literal journalism.',
  },
  pro: {
    plainEnglishSummary:
      'Bite-sized, practical wisdom sayings about friendship, money, speech, honesty, self-control, and avoiding foolish traps.',
    whoAndWhy:
      'Originally framed as a parent coaching a young adult stepping out into the real world.',
    coreMeaning:
      'Daily small choices shape your whole destiny—and true wisdom starts with humble reverence for God.',
    commonMisunderstanding:
      'Proverbs are true-to-life principles (probabilities), not automatic magic promises that guarantee zero hardship.',
  },
  isa: {
    plainEnglishSummary:
      'A sweeping prophetic masterpiece confronting Judah’s corruption and political fear while promising a coming "Suffering Servant" who will heal the nations.',
    whoAndWhy:
      'Isaiah spoke to anxious Jerusalem kings threatened by Assyria, urging them to trust God instead of panic-alliances.',
    coreMeaning:
      'Even through painful judgment, God’s stubborn love brings comfort, forgiveness, and a renewed creation.',
    commonMisunderstanding:
      'Isaiah jumps between his immediate 700 BC crisis and distant future hope—knowing the historical kings (2 Kings 15–20) unlocks the whole book.',
  },
  mat: {
    plainEnglishSummary:
      'Written especially for Jewish readers, Matthew proves Jesus is the long-awaited King from David’s family line whose teachings fulfill the Old Testament.',
    whoAndWhy:
      'Connects Old Testament prophecies directly to Jesus’ birth, Sermon on the Mount, death, resurrection, and mission to all nations.',
    coreMeaning:
      'Jesus is "Immanuel — God with us," welcoming outsiders into His upside-down Kingdom.',
    commonMisunderstanding:
      '"Kingdom of Heaven" doesn’t mean escaping earth—Matthew uses "Heaven" as a respectful Jewish way of saying "God" (God’s rule coming TO earth).',
  },
  mrk: {
    plainEnglishSummary:
      'Fast-paced, action-packed biography of Jesus—moving rapidly from miracles to the cross to show that true greatness looks like humble service.',
    whoAndWhy:
      'Likely the earliest written Gospel, sharing eyewitness memories of Peter with Roman readers facing pressure.',
    coreMeaning:
      'Jesus is a Servant-King who leads by giving His own life for others.',
    commonMisunderstanding:
      'Because Mark skips Jesus’ birth story, beginners sometimes think it’s incomplete—Mark intentionally jumps straight into Jesus’ action-packed mission.',
  },
  luk: {
    plainEnglishSummary:
      'Carefully researched historical account highlighting Jesus’ special compassion for the poor, women, foreigners, and social outcasts.',
    whoAndWhy:
      'Doctor Luke writes Volume 1 (followed by Acts as Volume 2) so non-Jewish readers can be certain the good news is for everyone.',
    coreMeaning:
      'No one is too far on the margins to be sought, welcomed, and celebrated by God.',
    commonMisunderstanding:
      'Luke and Acts were written as a single two-part story—reading them back-to-back makes the whole New Testament click.',
  },
  jhn: {
    plainEnglishSummary:
      'Deep, reflective portrait of Jesus through seven dramatic "signs" (miracles) and seven famous "I AM" statements showing He is God Himself stepping into human flesh.',
    whoAndWhy:
      'Written late by elderly Apostle John so readers may trust Jesus and experience real, overflowing life right now.',
    coreMeaning:
      'God’s core identity is self-giving love (John 3:16), inviting us into personal friendship with Him.',
    commonMisunderstanding:
      '"Eternal life" in John isn’t just living forever after you die—it means a richer quality of life knowing God starting today (John 17:3).',
  },
  act: {
    plainEnglishSummary:
      'The thrilling sequel to Luke showing how a tiny group of Galilean fishermen carried the message of Jesus from Jerusalem all the way to Rome.',
    whoAndWhy:
      'Provides the historical timeline backbone for Paul’s missionary journeys and explains when almost all of Paul’s letters were written.',
    coreMeaning:
      'The mission crosses every cultural, ethnic, and geographic barrier powered by God’s Spirit.',
    commonMisunderstanding:
      'Many people read Paul’s letters separately without realizing Galatians, Thessalonians, Corinthians, Romans, and Ephesians were written right inside Acts 15–28!',
  },
  rom: {
    plainEnglishSummary:
      'Paul’s clearest step-by-step explanation of the Christian message: why everyone needs grace, how Jesus frees us from guilt, and how God’s love unites diverse communities.',
    whoAndWhy:
      'Written from Corinth (~AD 57) to unify Jewish and Gentile house churches in Rome and introduce Paul’s message before visiting.',
    coreMeaning:
      'Right standing with God is a free gift received by trust—not a scoreboard of religious performance.',
    commonMisunderstanding:
      'Romans sits first among Paul’s letters only because it is his longest letter—it was actually written midway through his career, not first!',
  },
  '1co': {
    plainEnglishSummary:
      'Straight-talk coaching from Paul to a gifted but divided church in port-city Corinth—tackling cliques, selfishness, worship chaos, and defining real love (chapter 13).',
    whoAndWhy:
      'Written from Ephesus (~AD 55) to answer urgent questions and heal quarrels inside a brand-new multi-cultural church.',
    coreMeaning:
      'Spiritual talent without humble, patient love is just noisy clanging metal.',
    commonMisunderstanding:
      '1 Corinthians 13 ("Love is patient, love is kind") wasn’t written for weddings—it was written to stop bickering church members from flexing on each other!',
  },
  jas: {
    plainEnglishSummary:
      'Short, punchy, practical coaching from Jesus’ brother James: real faith shows up in controlling your tongue, treating rich and poor equally, and actually helping people in need.',
    whoAndWhy:
      'Likely the very first New Testament letter written (~AD 45–49) to scattered Jewish-Christian believers facing hardship.',
    coreMeaning:
      'Genuine trust in God isn’t just agreeing with ideas in your head—it naturally grows visible action and kindness.',
    commonMisunderstanding:
      'James isn’t contradicting Paul on grace: Paul says good deeds don’t EARN salvation; James says real salvation always PRODUCES good deeds.',
  },
  rev: {
    plainEnglishSummary:
      'Vivid, symbolic visions written to comfort pressured churches—promising that corrupt empires fall, justice wins, and God makes all creation brand new.',
    whoAndWhy:
      'Apostle John wrote from Patmos exile (~AD 95) to seven real churches in modern Turkey facing Roman emperor worship.',
    coreMeaning:
      'Hold onto hope: history is heading toward healing, justice, and God living forever with humanity.',
    commonMisunderstanding:
      'Revelation uses ancient poetic picture-language (numbers, beasts, lamps) like political cartoons—taking every metaphor literally misses its comforting message.',
  },
};

/**
 * Returns a tailored plain-English insight for ANY eventId or bookId across all 54 events & 66 books.
 */
export function getPlainInsightForEvent(eventId: string): PlainEnglishInsight {
  if (EVENT_PLAIN_INSIGHTS[eventId]) return EVENT_PLAIN_INSIGHTS[eventId];
  const evt = EVENT_MAP.get(eventId);
  if (!evt) {
    return {
      plainEnglishSummary: 'A pivotal milestone in the chronological story of Scripture.',
      whoAndWhy: 'Part of God’s unfolding rescue plan across biblical history.',
      coreMeaning: 'Connects directly into the unbroken storyline from Creation to New Creation.',
      commonMisunderstanding: 'Reading isolated verses without historical context can hide how this moment links to the bigger story.',
    };
  }
  const era = ERA_MAP.get(evt.eraId);
  return {
    plainEnglishSummary: evt.summary,
    whoAndWhy: `Takes place during Era ${era?.order ?? ''} (${era?.name ?? ''}, ${evt.dateLabel}) while ${era?.worldHistoryContext ?? 'ancient empires shifted around Israel'}.`,
    coreMeaning: evt.whyItMatters,
    commonMisunderstanding:
      evt.dateDebateNote ??
      `Readers often overlook where this event sits chronologically (#${evt.chronologicalOrder} of 54). Seeing its exact era makes the surrounding Bible books much clearer.`,
  };
}

export function getPlainInsightForBook(bookId: string): PlainEnglishInsight {
  if (BOOK_PLAIN_INSIGHTS[bookId]) return BOOK_PLAIN_INSIGHTS[bookId];
  const book = BOOK_MAP.get(bookId);
  if (!book) {
    return {
      plainEnglishSummary: 'Part of the 66-book library of Scripture.',
      whoAndWhy: 'Written within a real historical era to guide God’s people.',
      coreMeaning: 'Fits into the unified chronological arc from Genesis to Revelation.',
      commonMisunderstanding: 'Standard Bible order groups books by literary genre rather than historical date.',
    };
  }
  const primaryEra = ERA_MAP.get(book.eraIds[0]);
  return {
    plainEnglishSummary: `${book.name} is a ${book.category.toLowerCase()} book (${book.chapters} chapters) covering ${book.coversPeriod}. ${primaryEra?.summary ?? ''}`,
    whoAndWhy: `Written approximately ${book.writtenApprox}, rooted in Era ${primaryEra?.order ?? ''}: ${primaryEra?.name ?? ''}.`,
    coreMeaning: primaryEra?.keyTheme ?? 'Reveals God’s faithfulness across human history.',
    commonMisunderstanding: book.whyOutOfOrderNote,
  };
}
