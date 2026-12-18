// Ember Court chronicle, written for the duel log, ticker, title and end screens.
// Every entry here is shown to the player during a match: card scribes narrate
// plays, rival tells telegraph the next rival turn, lantern rites mark progress,
// and the almanac feeds the footer ticker alongside the season tips.

export const CARD_GUIDE = [
  { name: 'Cinder Page', scribe: 'The Page runs first and asks questions never.' },
  { name: 'Ash Hound', scribe: 'It brings back whatever the fire let fall.' },
  { name: 'Kiln Keeper', scribe: 'Ninety years, and the kiln has never cooled.' },
  { name: 'Ember Lancer', scribe: 'A lance lit at both ends leaves no safe side.' },
  { name: 'Coal Golem', scribe: 'Slow, warm, and very hard to argue with.' },
  { name: 'Pyre Herald', scribe: 'He announces endings, then starts them.' },
  { name: 'Magma Duchess', scribe: 'She rules the court below the court.' },
  { name: 'First Flame', scribe: 'Older than the lanterns, older than the dark.' },
  { name: 'Spark Archer', scribe: 'Every arrow arrives already burning.' },
  { name: 'Furnace Saint', scribe: 'He prays with both hands in the fire.' },
  { name: 'Tide Scribe', scribe: 'She writes the sea down before it changes.' },
  { name: 'Reef Guard', scribe: 'The reef holds because he does.' },
  { name: 'Mist Dancer', scribe: 'You saw her. You are not sure you saw her.' },
  { name: 'Current Rider', scribe: 'The river does most of the work.' },
  { name: 'Pearl Oracle', scribe: 'She reads fortunes in oyster shells.' },
  { name: 'Storm Captain', scribe: 'His orders arrive with thunder.' },
  { name: 'Deep Leviathan', scribe: 'The harbour bell rings when it turns.' },
  { name: 'Foam Sprite', scribe: 'Gone before the splash lands.' },
  { name: 'Tidal Archivist', scribe: 'Every wave is filed, dated, and shelved.' },
  { name: 'Brine Duelist', scribe: 'Salt on the blade, smile on the face.' },
  { name: 'Thorn Cub', scribe: 'Small paws, serious opinions about fences.' },
  { name: 'Hedge Witch', scribe: 'She knows which berries end arguments.' },
  { name: 'Briar Knight', scribe: 'His armour grows back faster than dents.' },
  { name: 'Seed Sower', scribe: 'Every handful is a promise with roots.' },
  { name: 'Venom Petal', scribe: 'Pretty is not the same as harmless.' },
  { name: 'Old Oakheart', scribe: 'He was old when the court was young.' },
  { name: 'Wild Huntmaster', scribe: 'The hunt answers to him, not the horn.' },
  { name: 'Root Mother', scribe: 'Everything green reports to her eventually.' },
  { name: 'Fern Stalker', scribe: 'You hear the fern, never the stalker.' },
  { name: 'Pollen Alchemist', scribe: 'Spring, bottled and weaponised.' },
  { name: 'Coin Squire', scribe: 'He polishes coins and ambitions alike.' },
  { name: 'Vault Guard', scribe: 'The vault door trusts him more than locks.' },
  { name: 'Gilded Duelist', scribe: 'Gold leaf on the guard, steel underneath.' },
  { name: 'Market Oracle', scribe: 'She priced tomorrow before breakfast.' },
  { name: 'Tax Collector', scribe: 'Everyone pays; he merely collects.' },
  { name: 'Golden Griffin', scribe: 'It hoards sunlight and spends it violently.' },
  { name: 'Midas Regent', scribe: 'Careful: his handshake is a contract.' },
  { name: 'Ledger Imp', scribe: 'It knows what you owe, to the penny.' },
  { name: 'Crown Jeweller', scribe: 'She sets stones and settles scores.' },
  { name: 'Auction Phantom', scribe: 'Sold, to the bidder nobody saw.' },
  { name: 'Veil Acolyte', scribe: 'He studies the dark the way others study maps.' },
  { name: 'Night Librarian', scribe: 'Shhh. The shelves are listening.' },
  { name: 'Shadow Fencer', scribe: 'Her shadow parries a half-second early.' },
  { name: 'Moon Herald', scribe: 'He announces the moon like visiting royalty.' },
  { name: 'Dream Thief', scribe: 'Check your pockets; check your sleep.' },
  { name: 'Eclipse Warden', scribe: 'He guards the minute the sun goes missing.' },
  { name: 'The Unlit King', scribe: 'Nine lanterns dark, and he prefers it so.' },
  { name: 'Star Cartographer', scribe: 'She maps stars nobody has named yet.' },
  { name: 'Umbral Archer', scribe: 'Arrows from the part of the room you ignored.' },
  { name: 'Void Seamstress', scribe: 'She stitches holes in the night shut.' },
  { name: 'Bone Pupil', scribe: 'First lesson: the dead keep excellent notes.' },
  { name: 'Grave Tender', scribe: 'He waters the graves like a garden.' },
  { name: 'Skeleton Lancer', scribe: 'No flesh, no fear, no wasted motion.' },
  { name: 'Crypt Guard', scribe: 'The crypt door opens for him alone.' },
  { name: 'Pale Choir', scribe: 'Their hymn is beautiful and slightly wrong.' },
  { name: 'Bone Cartographer', scribe: 'He maps where everyone ends up.' },
  { name: 'Revenant Knight', scribe: 'Death was a setback, not a conclusion.' },
  { name: 'The Last Mourner', scribe: 'She attends every ending, including yours.' },
  { name: 'Dust Alchemist', scribe: 'Ashes to ashes, then something useful.' },
  { name: 'Ivory Sentinel', scribe: 'It has stood watch since before the court.' },
];

export const RIVAL_GUIDE = [
  { name: 'Sister Cinder', tell: 'Sister Cinder favours rush: expect early Ember pressure.' },
  { name: 'Captain Brine', tell: 'Captain Brine draws deep; starve his hand, not his board.' },
  { name: 'Mother Briar', tell: 'Mother Briar hides behind guards; bring pierce.' },
  { name: 'Lord Ledger', tell: 'Lord Ledger discounts his first card; punish the cheap turn.' },
  { name: 'The Night Librarian', tell: 'The Librarian veils her best card; burst the board.' },
  { name: 'Old Grave Tender', tell: 'The Tender mends every turn; win quickly or not at all.' },
  { name: 'Duchess Magma', tell: 'Duchess Magma bursts wide; keep your board tall, not wide.' },
  { name: 'The Unlit King', tell: 'The Unlit King saves his legend for your weakest turn.' },
];

export const LANTERN_GUIDE = [
  { name: 'Gate', rite: 'The Gate lantern lights: the court admits you.' },
  { name: 'Harbour', rite: 'The Harbour lantern lights: ships answer the bell.' },
  { name: 'Market', rite: 'The Market lantern lights: prices rise, so do you.' },
  { name: 'Library', rite: 'The Library lantern lights: the shelves approve.' },
  { name: 'Garden', rite: 'The Garden lantern lights: something green applauds.' },
  { name: 'Vault', rite: 'The Vault lantern lights: gold remembers your name.' },
  { name: 'Chapel', rite: 'The Chapel lantern lights: the choir finds its note.' },
  { name: 'Tower', rite: 'The Tower lantern lights: the whole court can see you.' },
  { name: 'Throne', rite: 'The Throne lantern lights: nine of nine. The King notices.' },
];

export const TUTORIAL = [
  { title: 'The Table', lines: [
    'Play cards from your hand with a click, or keys 1 to 7.',
    'Mana refills each turn; unspent mana is wasted mana.',
    'Guards must be struck before anything behind them.',
    'Pierce slips past guards and hits the rival directly.',
    'Rush cards may attack the turn they arrive.',
    'Veil cards cannot be targeted until they strike.',
    'Burst wounds every rival card at once.',
    'Mend restores your life; draw refills your hand.',
    'Chains reward playing several cards in one turn.',
    'Light all nine lanterns to dethrone the Unlit King.',
  ] },
  { title: 'The Court', lines: [
    'Six suits, sixty cards, eight rivals on the ladder.',
    'Ember rushes, Tide draws, Thorn guards.',
    'Gild discounts, Veil hides, Bone endures.',
    'Relics bend one rule each; collect them all.',
    'Achievements remember how you won, not just that you did.',
    'Score grows with cost, combo, and courage.',
    'Press E to end your turn when the board is set.',
    'Press R to restart a duel that has gone wrong.',
    'A full hand holds seven cards; draw wisely.',
    'The ticker below carries the court almanac.',
  ] },
];

export const PLAY_NARRATION = [
  'The court leans in; that chain has a rhythm now.',
  'Three cards deep and the lanterns burn brighter.',
  'A combo like that gets written into the chronicle.',
  'The rival counts your mana and does not like the sum.',
  'Every suit on the table is a threat the rival must answer.',
  'The ticker pauses; even the almanac is watching.',
  'That is how a hand becomes a board, and a board a verdict.',
  'Somewhere, the Ledger Imp updates your account favourably.',
];

export const ATTACK_NARRATION = [
  'Steel, spark, and a very final argument.',
  'The strike lands exactly where the armour was not.',
  'A clean hit; the court approves with a murmur.',
  'That one will be remembered at the next feast.',
  'The board shifts; the rival recalculates.',
  'No flourish, no waste, just damage.',
];

export const GUARD_NARRATION = [
  'The guard takes it on the shield, as guards are sworn to do.',
  'Blocked. The wall holds, for now.',
  'You cannot reach past a guard who refuses to move.',
  'Pierce would slip by; plain steel does not.',
  'The guard grins through the dent.',
  'Strike the guard first, the chronicle insists.',
];

export const MEND_NARRATION = [
  'Warm light, steady hands, life restored.',
  'The court healers nod; that mend was well timed.',
  'Breathing easier is a strategy too.',
  'A little life back can be a whole turn bought.',
  'The Bone suit endures, and so do you.',
  'Mended, not saved; keep the pressure on.',
];

export const BURST_NARRATION = [
  'Burst: every rival card feels that one.',
  'The whole enemy board smoulders at once.',
  'Wide damage is the answer to a wide board.',
  'Ember does not pick favourites when it explodes.',
  'Two damage everywhere rewrites the maths.',
  'The rival board thins in a single flash.',
];

export const DRAW_NARRATION = [
  'Another card, another option, another threat.',
  'Tide provides; the hand grows teeth.',
  'Drawing is just attacking next turn, early.',
  'The deck believes in you today.',
  'Options are armour you have not played yet.',
  'A fuller hand is a louder argument.',
];

export const VEIL_NARRATION = [
  'Veiled: the rival must guess, and guessing is losing.',
  'It is there, and not there, and entirely your problem, rival.',
  'The dark keeps your card safe until it strikes.',
  'Untargetable is a kind of armour made of doubt.',
  'The Librarian would approve of that hiding place.',
  'What cannot be aimed at cannot be answered.',
];

export const WIN_EPILOGUE = [
  'The ninth lantern lights, and the Unlit King finally looks up.',
  'Victory, written in ember and tide across the court record.',
  'The ladder is climbed; the chronicle adds your name in gold.',
  'Nine lanterns burning, and every one of them yours.',
];

export const LOSS_EPILOGUE = [
  'The lanterns dim, but the chronicle keeps your page open.',
  'Defeat is a draft; the court allows revisions.',
  'The King keeps his dark throne, for one more night.',
  'Shuffle again: every legend in this book lost first.',
];

export const SUIT_GUIDE = [
  { suit: 'ember', plan: 'Ember plan: rush early, burst wide, finish before mend matters.' },
  { suit: 'tide', plan: 'Tide plan: draw every turn and win the long hand war.' },
  { suit: 'thorn', plan: 'Thorn plan: stack guards until the rival runs out of answers.' },
  { suit: 'gild', plan: 'Gild plan: discount the first card and chain the savings.' },
  { suit: 'veil', plan: 'Veil plan: hide the legend, strike when the board is thin.' },
  { suit: 'bone', plan: 'Bone plan: mend, endure, and let the rival exhaust itself.' },
];

export const ACHIEVEMENT_GUIDE = [
  { name: 'First Spark', tip: 'Achievement hint: any first card lights the First Spark.' },
  { name: 'Chain of Three', tip: 'Achievement hint: three cheap cards chain better than one legend.' },
  { name: 'Lantern Lighter', tip: 'Achievement hint: three lanterns fall to steady pressure.' },
  { name: 'Nine Lanterns', tip: 'Achievement hint: the ninth lantern needs a full ladder climb.' },
  { name: 'Perfect Guard', tip: 'Achievement hint: let guards absorb ten damage across a duel.' },
  { name: 'Piercing Court', tip: 'Achievement hint: pierce damage counts even through guards.' },
  { name: 'Full Hand', tip: 'Achievement hint: draw before you play to hold seven cards.' },
  { name: 'Empty Deck', tip: 'Achievement hint: Tide draw can empty a deck in long duels.' },
  { name: 'Comeback', tip: 'Achievement hint: mend at five life, then counterattack.' },
  { name: 'Flawless', tip: 'Achievement hint: guards plus burst keep life untouched.' },
  { name: 'Suit Collector', tip: 'Achievement hint: one card of each suit, any order, one match.' },
  { name: 'Court Champion', tip: 'Achievement hint: the Unlit King falls to veil plus burst.' },
];

export const RELIC_GUIDE = [
  { name: 'Ember Sigil', tip: 'Relic note: the Ember Sigil makes every Ember card hit harder.' },
  { name: 'Tide Pearl', tip: 'Relic note: the Tide Pearl turns losses into fresh cards.' },
  { name: 'Thorn Crown', tip: 'Relic note: the Thorn Crown fattens every guard you play.' },
  { name: 'Gilded Abacus', tip: 'Relic note: the Abacus discounts your opener every turn.' },
  { name: 'Veil Mirror', tip: 'Relic note: the Mirror lets veiled cards strike twice.' },
  { name: 'Bone Rosary', tip: 'Relic note: the Rosary mends a little, every single turn.' },
  { name: 'Lantern Oil', tip: 'Relic note: Lantern Oil hurries every lantern you light.' },
  { name: 'Court Seal', tip: 'Relic note: the Court Seal starts you with extra life.' },
  { name: 'Duelist Glove', tip: 'Relic note: the Glove teaches rush cards to pierce.' },
  { name: 'Archivist Key', tip: 'Relic note: the Key shows you the rival hand, always.' },
];

export const TICKER_TIPS = [
  'Tip: guards block attacks, pierce ignores guards.',
  'Tip: rush cards attack the turn they land.',
  'Tip: veil cards cannot be targeted until they strike.',
  'Tip: burst wounds the whole rival board at once.',
  'Tip: mend before you are desperate, not after.',
  'Tip: draw early; options compound like interest.',
  'Tip: chains of three beat one expensive legend.',
  'Tip: unspent mana at end of turn is simply gone.',
  'Tip: a tall board survives burst better than a wide one.',
  'Tip: Sister Cinder rushes; answer with an early guard.',
  'Tip: Captain Brine draws; race him before his hand fills.',
  'Tip: Mother Briar guards; bring pierce or burst.',
  'Tip: Lord Ledger discounts; kill his cheap opener fast.',
  'Tip: the Librarian veils; burst does not need a target.',
  'Tip: the Grave Tender mends; burst him down in one turn.',
  'Tip: Duchess Magma bursts wide; play tall, not wide.',
  'Tip: the Unlit King saves his legend; bait it with a guard.',
  'Tip: Ember plus Thorn is pressure behind a wall.',
  'Tip: Tide plus Gild chains half a hand in one turn.',
  'Tip: Veil plus Bone wins duels nobody saw coming.',
  'Tip: score rewards cost, combo, and finishing fast.',
  'Tip: the ninth lantern is worth more than a safe turn.',
  'Tip: keys 1 to 7 play cards, E ends the turn.',
  'Tip: press R to restart a duel gone wrong.',
  'Tip: achievements remember style, not just victory.',
  'Tip: relics bend one rule each; stack the bends.',
  'Tip: a full hand of seven is an achievement and a threat.',
  'Tip: comeback wins start with one honest mend.',
  'Tip: flawless wins hide behind guards and burst.',
  'Tip: every suit played once is the Suit Collector.',
];

export const ALMANAC = [
  'Almanac: the Gate lantern was lit by the first duellist, name unknown.',
  'Almanac: harbour bells ring twice when a Leviathan turns.',
  'Almanac: market prices for ember oil rise before every final.',
  'Almanac: the Library shelves rearrange themselves on moonless nights.',
  'Almanac: garden thorns grow toward whoever is winning.',
  'Almanac: the Vault counts its gold aloud, once a year, at midnight.',
  'Almanac: chapel choir practice is cancelled during eclipse weeks.',
  'Almanac: the Tower lantern can be seen from three rival courts.',
  'Almanac: the Throne lantern has been dark for ninety years.',
  'Almanac: Sister Cinder once dueled a furnace and won on points.',
  'Almanac: Captain Brine keeps a second deck in a waterproof coat.',
  'Almanac: Mother Briar prunes her knights like hedges.',
  'Almanac: Lord Ledger audits the chronicle every spring.',
  'Almanac: the Night Librarian fines late returns in memories.',
  'Almanac: Old Grave Tender knows every name in the churchyard.',
  'Almanac: Duchess Magma holds court below the court, by appointment.',
  'Almanac: the Unlit King has never been seen to shuffle.',
  'Almanac: ember cards are printed on kiln-fired paper.',
  'Almanac: tide cards smell faintly of salt and rain.',
  'Almanac: thorn cards are trimmed before every tournament.',
  'Almanac: gild cards are legal tender in exactly one market.',
  'Almanac: veil cards are blank until the moment they strike.',
  'Almanac: bone cards outlast the hands that hold them.',
  'Almanac: a chain of seven once lit three lanterns in a turn.',
  'Almanac: the chronicle records losses in pencil, wins in gold.',
  'Almanac: guards swear their oath to the lanterns, not the King.',
  'Almanac: pierce was invented by a lancer locked out of court.',
  'Almanac: rush was invented by a page late for his own duel.',
  'Almanac: burst was invented during an argument about fireworks.',
  'Almanac: mend was invented by the first Grave Tender, obviously.',
];
