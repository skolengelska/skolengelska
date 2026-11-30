/* Out and About – grammatik
   rule:     korta förklaringar på svenska (punktlista)
   examples: [engelska, svenska]
   quiz:     [mening med ___, rätt svar, [fel svar], svensk översättning]
*/
const GRAMMAR = [
  {
    id: "bestalla", sv: "Beställa och be om saker", en: "Ordering politely", icon: "🙏",
    rule: [
      "<em>Jag vill ha …</em> blir sällan <em>I want …</em> på engelska, det låter burdust. Säg hellre <strong>I'd like …</strong> eller <strong>Could I have …?</strong>",
      "<strong>I'd like</strong> = I would like. Efter det kommer ett substantiv (I'd like a coffee) eller <strong>to</strong> + verb (I'd like to book a room).",
      "<strong>Can I have …?</strong> är vardagligt, <strong>Could I have …?</strong> lite artigare.",
      "Avsluta gärna med <strong>please</strong> och tacka med <strong>thanks</strong> eller <strong>thank you</strong>."
    ],
    examples: [
      ["I'd like a table for two, please.", "Jag skulle vilja ha ett bord för två."],
      ["Could I have the bill, please?", "Kan jag få notan, tack?"],
      ["I'd like to book a room.", "Jag skulle vilja boka ett rum."],
      ["Can I have a glass of water?", "Kan jag få ett glas vatten?"],
      ["Would you like a bag?", "Vill du ha en påse?"],
      ["We'll have two coffees, please.", "Vi tar två kaffe, tack."]
    ],
    quiz: [
      ["I'd ___ a cup of tea, please.", "like", ["want", "likes"], "Jag skulle vilja ha en kopp te."],
      ["___ I have the menu, please?", "Could", ["Would", "Do"], "Kan jag få menyn, tack?"],
      ["I'd like ___ book a table.", "to", ["for", "—"], "Jag skulle vilja boka ett bord."],
      ["___ you like some more coffee?", "Would", ["Do", "Could"], "Vill du ha mer kaffe?"],
      ["Can I ___ a receipt, please?", "have", ["get to", "having"], "Kan jag få ett kvitto?"],
      ["I'd like ___ return this jumper.", "to", ["at", "for"], "Jag skulle vilja lämna tillbaka tröjan."],
      ["Could you ___ a taxi for me?", "call", ["calling", "to call"], "Kan du ringa efter en taxi åt mig?"],
      ["We'll ___ the fish, please.", "have", ["having", "has"], "Vi tar fisken, tack."]
    ]
  },
  {
    id: "much-many", sv: "How much och how many", en: "Much, many and some", icon: "🔢",
    rule: [
      "<strong>How many</strong> används om saker man kan räkna: how many tickets, how many nights.",
      "<strong>How much</strong> används om sådant man inte räknar (water, money, time) och när man frågar om pris: <strong>How much is it?</strong>",
      "<strong>some</strong> i påståenden och när man erbjuder eller ber om något. <strong>any</strong> i frågor och nekande meningar.",
      "Se upp: <em>information, luggage, advice</em> och <em>money</em> räknas inte på engelska. Säg <strong>some luggage</strong>, inte <em>a luggage</em>."
    ],
    examples: [
      ["How much is a ticket to Oxford?", "Hur mycket kostar en biljett till Oxford?"],
      ["How many nights are you staying?", "Hur många nätter stannar du?"],
      ["Do you have any rooms available?", "Har ni några lediga rum?"],
      ["Could I have some milk, please?", "Kan jag få lite mjölk, tack?"],
      ["I don't have any cash.", "Jag har inga kontanter."],
      ["Can I leave my luggage here?", "Kan jag lämna mitt bagage här?"]
    ],
    quiz: [
      ["How ___ is the room per night?", "much", ["many", "long"], "Hur mycket kostar rummet per natt?"],
      ["How ___ bags are you checking in?", "many", ["much", "lot"], "Hur många väskor checkar du in?"],
      ["Do you have ___ vegetarian dishes?", "any", ["some", "a"], "Har ni några vegetariska rätter?"],
      ["Could I have ___ water, please?", "some", ["any", "a"], "Kan jag få lite vatten, tack?"],
      ["I don't have ___ change.", "any", ["some", "many"], "Jag har ingen växel."],
      ["How ___ time do we have?", "much", ["many", "long"], "Hur mycket tid har vi?"],
      ["I need some ___ about the tour.", "information", ["informations", "an information"], "Jag behöver lite information om turen."],
      ["How ___ people is the table for?", "many", ["much", "lots"], "För hur många personer är bordet?"]
    ]
  },
  {
    id: "plats", sv: "Var ligger det? Prepositioner", en: "Prepositions of place", icon: "📍",
    rule: [
      "<strong>next to</strong> = bredvid, <strong>opposite</strong> = mittemot, <strong>between</strong> = mellan, <strong>behind</strong> = bakom, <strong>in front of</strong> = framför.",
      "<strong>on the left/right</strong> = till vänster/höger. <strong>at the end of</strong> the street = i slutet av gatan. <strong>round the corner</strong> = runt hörnet.",
      "<strong>in</strong> för städer och länder (in London), <strong>at</strong> för en bestämd plats (at the station, at the hotel), <strong>on</strong> för gator och våningar (on Baker Street, on the second floor).",
      "Brittisk engelska: <strong>ground floor</strong> = bottenvåning, <strong>first floor</strong> = en trappa upp."
    ],
    examples: [
      ["The bank is next to the post office.", "Banken ligger bredvid posten."],
      ["The museum is opposite the park.", "Museet ligger mittemot parken."],
      ["It's on the left.", "Det ligger till vänster."],
      ["Meet me at the station.", "Möt mig vid stationen."],
      ["Our room is on the third floor.", "Vårt rum ligger på tredje våningen."],
      ["The café is between the bank and the chemist's.", "Kaféet ligger mellan banken och apoteket."]
    ],
    quiz: [
      ["The hotel is ___ the station, just across the road.", "opposite", ["between", "in"], "Hotellet ligger mittemot stationen."],
      ["The toilets are ___ the left.", "on", ["in", "at"], "Toaletterna ligger till vänster."],
      ["We're staying ___ Edinburgh.", "in", ["at", "on"], "Vi bor i Edinburgh."],
      ["I'll wait for you ___ the bus stop.", "at", ["in", "on"], "Jag väntar på dig vid busshållplatsen."],
      ["The shop is ___ the bank and the café.", "between", ["next", "opposite of"], "Affären ligger mellan banken och kaféet."],
      ["Breakfast is ___ the ground floor.", "on", ["in", "at"], "Frukosten serveras på bottenvåningen."],
      ["The car park is ___ the hotel.", "behind", ["between", "on"], "Parkeringen ligger bakom hotellet."],
      ["It's ___ the end of the street.", "at", ["in", "on"], "Det ligger i slutet av gatan."]
    ]
  },
  {
    id: "there-is", sv: "Det finns: there is och there are", en: "There is, there are", icon: "👀",
    rule: [
      "<em>Det finns</em> heter <strong>there is</strong> (en sak) eller <strong>there are</strong> (flera). Kort form: <strong>there's</strong>.",
      "Frågor: <strong>Is there</strong> a lift? <strong>Are there</strong> any buses? Nekande: there <strong>isn't</strong> / there <strong>aren't</strong>.",
      "Säg inte <em>It is a bank here</em> eller <em>It finns</em>. Säg <strong>There's a bank here.</strong>",
      "Dåtid: <strong>there was</strong> / <strong>there were</strong>."
    ],
    examples: [
      ["Is there a cash machine near here?", "Finns det en bankomat i närheten?"],
      ["There's a problem with my room.", "Det är ett problem med mitt rum."],
      ["Are there any trains after midnight?", "Går det några tåg efter midnatt?"],
      ["There aren't any towels in the bathroom.", "Det finns inga handdukar i badrummet."],
      ["There was a long queue at security.", "Det var lång kö i säkerhetskontrollen."],
      ["Is there Wi-Fi in the room?", "Finns det wifi på rummet?"]
    ],
    quiz: [
      ["___ there a chemist's near here?", "Is", ["Are", "It"], "Finns det ett apotek i närheten?"],
      ["___ any seats left on the train?", "Are there", ["Is there", "Have it"], "Finns det några platser kvar på tåget?"],
      ["There ___ no hot water in my room.", "is", ["are", "has"], "Det finns inget varmvatten på mitt rum."],
      ["There ___ two beds in the room.", "are", ["is", "has"], "Det finns två sängar i rummet."],
      ["There ___ a lot of people at the airport yesterday.", "were", ["was", "are"], "Det var mycket folk på flygplatsen igår."],
      ["___ a good restaurant round the corner.", "There's", ["It's", "Its"], "Det finns en bra restaurang runt hörnet."],
      ["There ___ any buses on Sundays.", "aren't", ["isn't", "don't"], "Det går inga bussar på söndagar."],
      ["Is ___ a toilet I can use?", "there", ["it", "here"], "Finns det en toalett jag kan använda?"]
    ]
  },
  {
    id: "fallor", sv: "Svenska fällor på resan", en: "Common mistakes", icon: "⚠️",
    rule: [
      "<em>Kan jag få …?</em> blir <strong>Could I have …?</strong>, inte <em>Can I get …?</em> (det sägs, men låter amerikanskt och lite burdust i Storbritannien).",
      "<em>Notan</em> heter <strong>the bill</strong> på brittisk engelska (amerikanska: the check).",
      "<em>Chips</em> heter <strong>crisps</strong>, och <em>pommes frites</em> heter <strong>chips</strong> i Storbritannien.",
      "<em>Apotek</em> heter <strong>chemist's</strong> eller <strong>pharmacy</strong>, <em>hiss</em> heter <strong>lift</strong> och <em>tunnelbana</em> heter <strong>the underground</strong> eller <strong>the Tube</strong> i London.",
      "<em>Jag har ont i huvudet</em> blir <strong>I have a headache</strong>, och <em>det gör ont</em> blir <strong>it hurts</strong>."
    ],
    examples: [
      ["Could we have the bill, please?", "Kan vi få notan, tack?"],
      ["A packet of crisps, please.", "Ett paket chips, tack."],
      ["Where's the nearest chemist's?", "Var ligger närmaste apotek?"],
      ["Let's take the lift.", "Vi tar hissen."],
      ["It hurts when I walk.", "Det gör ont när jag går."],
      ["How do I get to the Tube station?", "Hur kommer jag till tunnelbanestationen?"]
    ],
    quiz: [
      ["Could we have the ___, please? We'd like to pay.", "bill", ["note", "count"], "Kan vi få notan? Vi vill betala."],
      ["I'd like a packet of ___ with my sandwich.", "crisps", ["chips", "fries"], "Jag vill ha ett paket chips till mackan."],
      ["I need to buy some plasters at the ___.", "chemist's", ["apothecary", "drugstore"], "Jag behöver köpa plåster på apoteket."],
      ["Our room is on the sixth floor. Let's take the ___.", "lift", ["elevator", "hiss"], "Vårt rum ligger på sjätte våningen. Vi tar hissen."],
      ["My back ___.", "hurts", ["makes pain", "is hurt"], "Det gör ont i ryggen."],
      ["I have a ___.", "headache", ["head pain", "hurt head"], "Jag har huvudvärk."],
      ["We took the ___ to Covent Garden.", "underground", ["metro", "tunnel"], "Vi tog tunnelbanan till Covent Garden."],
      ["Fish and ___, please.", "chips", ["crisps", "frites"], "Fish and chips, tack."]
    ]
  }
];
