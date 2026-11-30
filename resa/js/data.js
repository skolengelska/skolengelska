/* Out and About – innehåll
   Dialograder: [rollnyckel, engelska, svenska]
   Fraser:      [engelska, svenska]
   Teman i DAILY_THEMES (app.js) visas under "I vardagen", övriga under "På resa".
*/
const THEMES = [
  {
    id: "flygplats", sv: "På flygplatsen", en: "At the airport", icon: "✈️",
    dialogues: [
      {
        title: "Checka in", en: "Checking in",
        roles: { R: "Resenär", P: "Personal" },
        lines: [
          ["P", "Good morning. Where are you flying to today?", "God morgon. Vart flyger du idag?"],
          ["R", "Good morning. I'm flying to Edinburgh.", "God morgon. Jag flyger till Edinburgh."],
          ["P", "Can I see your passport, please?", "Får jag se ditt pass, tack?"],
          ["R", "Here you are.", "Varsågod."],
          ["P", "Are you checking in any bags?", "Ska du checka in något bagage?"],
          ["R", "Just one suitcase. The backpack is my hand luggage.", "Bara en resväska. Ryggsäcken är mitt handbagage."],
          ["P", "Would you like a window or an aisle seat?", "Vill du ha fönsterplats eller plats vid mittgången?"],
          ["R", "A window seat, please, if possible.", "Fönsterplats, tack, om det går."],
          ["P", "Here's your boarding pass. Boarding starts at ten fifteen at gate twelve.", "Här är ditt boardingkort. Ombordstigningen börjar kvart över tio vid gate tolv."],
          ["R", "Thank you very much.", "Tack så mycket."]
        ]
      },
      {
        title: "Försenat flyg", en: "A delayed flight",
        roles: { R: "Resenär", P: "Personal" },
        lines: [
          ["R", "Excuse me, is the flight to London delayed?", "Ursäkta, är flyget till London försenat?"],
          ["P", "Yes, I'm afraid it's delayed by about an hour.", "Ja, tyvärr är det ungefär en timme försenat."],
          ["R", "Oh no. I have a connecting flight in London.", "Åh nej. Jag har ett anslutningsflyg i London."],
          ["P", "What time does your connecting flight leave?", "Vilken tid går ditt anslutningsflyg?"],
          ["R", "At half past three.", "Halv fyra."],
          ["P", "You should still make it, but please go to the transfer desk when you land.", "Du borde hinna, men gå till transferdisken när du landar."],
          ["R", "Will there be an announcement if the gate changes?", "Blir det ett utrop om gaten ändras?"],
          ["P", "Yes, and you can check the screens too.", "Ja, och du kan också titta på skärmarna."],
          ["R", "Thanks for your help.", "Tack för hjälpen."]
        ]
      }
    ],
    phrases: [
      ["Where is the check-in desk?", "Var är incheckningen?"],
      ["Here's my passport.", "Här är mitt pass."],
      ["I'd like a window seat, please.", "Jag vill gärna ha fönsterplats."],
      ["Is this my hand luggage?", "Räknas det här som handbagage?"],
      ["Which gate is it?", "Vilken gate är det?"],
      ["What time does boarding start?", "Vilken tid börjar ombordstigningen?"],
      ["Is the flight on time?", "Går flyget i tid?"],
      ["My flight has been cancelled.", "Mitt flyg har blivit inställt."],
      ["I've missed my connecting flight.", "Jag har missat mitt anslutningsflyg."],
      ["My suitcase hasn't arrived.", "Min resväska har inte kommit."],
      ["Where is the baggage reclaim?", "Var är bagageutlämningen?"],
      ["Do I need to take my laptop out?", "Behöver jag ta upp datorn?"],
      ["I have nothing to declare.", "Jag har inget att förtulla."]
    ]
  },
  {
    id: "hotell", sv: "På hotellet", en: "At the hotel", icon: "🏨",
    dialogues: [
      {
        title: "Checka in på hotellet", en: "Checking in at the hotel",
        roles: { G: "Gäst", P: "Receptionist" },
        lines: [
          ["P", "Good evening. Welcome to the Harbour Hotel.", "God kväll. Välkommen till Harbour Hotel."],
          ["G", "Hello. I have a reservation for three nights.", "Hej. Jag har en bokning för tre nätter."],
          ["P", "What name is it under?", "Vilket namn står bokningen på?"],
          ["G", "It's under Andersson. A-N-D-E-R-S-S-O-N.", "Den står på Andersson. A-N-D-E-R-S-S-O-N."],
          ["P", "Thank you. Yes, a double room with breakfast.", "Tack. Ja, ett dubbelrum med frukost."],
          ["G", "What time is breakfast served?", "Vilken tid serveras frukosten?"],
          ["P", "From seven to ten in the restaurant on the ground floor.", "Från sju till tio i restaurangen på bottenvåningen."],
          ["G", "And what's the Wi-Fi password?", "Och vad är lösenordet till wifi?"],
          ["P", "It's on the card with your key. Your room is on the fourth floor.", "Det står på kortet med din nyckel. Ditt rum ligger på fjärde våningen."],
          ["G", "Lovely, thank you.", "Toppen, tack."]
        ]
      },
      {
        title: "Ett problem med rummet", en: "A problem with the room",
        roles: { G: "Gäst", P: "Receptionist" },
        lines: [
          ["G", "Hi, I'm in room four hundred and twelve. I'm afraid there's a problem.", "Hej, jag bor i rum 412. Tyvärr är det ett problem."],
          ["P", "I'm sorry to hear that. What's wrong?", "Det var tråkigt att höra. Vad är fel?"],
          ["G", "The heating doesn't work, and the room is very cold.", "Elementet fungerar inte, och rummet är väldigt kallt."],
          ["P", "I'll send someone up to have a look straight away.", "Jag skickar upp någon som tittar på det direkt."],
          ["G", "Thank you. Could I also have an extra towel?", "Tack. Kan jag också få en extra handduk?"],
          ["P", "Of course. If we can't fix it, we'll move you to another room.", "Självklart. Om vi inte kan laga det flyttar vi dig till ett annat rum."],
          ["G", "That would be great. And could I check out a bit later tomorrow?", "Det vore bra. Och kan jag checka ut lite senare i morgon?"],
          ["P", "Yes, you can stay until twelve.", "Ja, du kan stanna till tolv."]
        ]
      }
    ],
    phrases: [
      ["I have a reservation.", "Jag har en bokning."],
      ["Do you have any rooms available tonight?", "Har ni några lediga rum i natt?"],
      ["How much is it per night?", "Hur mycket kostar det per natt?"],
      ["Is breakfast included?", "Ingår frukost?"],
      ["What's the Wi-Fi password?", "Vad är lösenordet till wifi?"],
      ["The air conditioning doesn't work.", "Luftkonditioneringen fungerar inte."],
      ["Could I have another pillow, please?", "Kan jag få en kudde till, tack?"],
      ["Can I leave my luggage here?", "Kan jag lämna mitt bagage här?"],
      ["What time is check-out?", "Vilken tid är utcheckningen?"],
      ["Could you call a taxi for me?", "Kan du ringa efter en taxi åt mig?"],
      ["I've locked myself out.", "Jag har låst mig ute."],
      ["Could I have the bill, please?", "Kan jag få räkningen, tack?"]
    ]
  },
  {
    id: "hitta", sv: "Hitta vägen", en: "Asking the way", icon: "🗺️",
    dialogues: [
      {
        title: "Var ligger museet?", en: "Where is the museum?",
        roles: { R: "Turist", P: "Förbipasserande" },
        lines: [
          ["R", "Excuse me, could you tell me the way to the museum?", "Ursäkta, kan du säga hur jag kommer till museet?"],
          ["P", "Sure. Go straight on until you get to the traffic lights.", "Visst. Gå rakt fram tills du kommer till trafikljusen."],
          ["R", "Straight on to the traffic lights. Okay.", "Rakt fram till trafikljusen. Okej."],
          ["P", "Then turn left and walk past the church.", "Sväng sedan vänster och gå förbi kyrkan."],
          ["P", "The museum is on your right, opposite the park.", "Museet ligger på höger sida, mittemot parken."],
          ["R", "Is it far from here?", "Är det långt härifrån?"],
          ["P", "No, it's about ten minutes on foot.", "Nej, det är ungefär tio minuter till fots."],
          ["R", "Great. Thanks a lot!", "Bra. Tack så mycket!"],
          ["P", "No problem. Enjoy your visit.", "Ingen orsak. Ha ett trevligt besök."]
        ]
      },
      {
        title: "Vilse i stan", en: "Lost in town",
        roles: { R: "Turist", P: "Förbipasserande" },
        lines: [
          ["R", "Sorry to bother you. I think I'm lost.", "Förlåt att jag stör. Jag tror att jag har gått vilse."],
          ["P", "Where are you trying to get to?", "Vart ska du?"],
          ["R", "The train station. My phone has run out of battery.", "Till tågstationen. Min telefon har slut på batteri."],
          ["P", "Ah, you're going the wrong way. It's back that way.", "Aha, du går åt fel håll. Den ligger ditåt, tillbaka."],
          ["R", "Should I take a bus?", "Borde jag ta en buss?"],
          ["P", "You could take the number seven. The bus stop is just round the corner.", "Du kan ta sjuan. Busshållplatsen ligger precis runt hörnet."],
          ["R", "How many stops is it?", "Hur många hållplatser är det?"],
          ["P", "Only three. Get off at Central Station.", "Bara tre. Gå av vid Central Station."],
          ["R", "Thank you so much. You've been very helpful.", "Tack så jättemycket. Du har varit till stor hjälp."]
        ]
      }
    ],
    phrases: [
      ["Excuse me, where is the nearest bank?", "Ursäkta, var ligger närmaste bank?"],
      ["How do I get to the city centre?", "Hur kommer jag till centrum?"],
      ["Is it far from here?", "Är det långt härifrån?"],
      ["Can I walk there?", "Kan jag gå dit?"],
      ["Go straight on.", "Gå rakt fram."],
      ["Turn left at the traffic lights.", "Sväng vänster vid trafikljusen."],
      ["Take the second street on the right.", "Ta andra gatan till höger."],
      ["It's next to the post office.", "Det ligger bredvid posten."],
      ["It's opposite the station.", "Det ligger mittemot stationen."],
      ["It's at the end of the street.", "Det ligger i slutet av gatan."],
      ["Could you show me on the map?", "Kan du visa mig på kartan?"],
      ["I think I'm lost.", "Jag tror att jag har gått vilse."]
    ]
  },
  {
    id: "transport", sv: "Tåg, buss och taxi", en: "Getting around", icon: "🚆",
    dialogues: [
      {
        title: "Köpa tågbiljett", en: "Buying a train ticket",
        roles: { R: "Resenär", P: "Biljettförsäljare" },
        lines: [
          ["R", "Hello. A return ticket to Oxford, please.", "Hej. En tur- och returbiljett till Oxford, tack."],
          ["P", "Are you coming back today?", "Kommer du tillbaka idag?"],
          ["R", "Yes, this evening.", "Ja, i kväll."],
          ["P", "That's a day return. It's twenty-four pounds fifty.", "Då blir det en dagsretur. Den kostar tjugofyra pund och femtio pence."],
          ["R", "Can I pay by card?", "Kan jag betala med kort?"],
          ["P", "Yes, just tap your card here.", "Ja, blippa bara kortet här."],
          ["R", "Which platform does the train leave from?", "Från vilket spår går tåget?"],
          ["P", "Platform six. The next one leaves in eight minutes.", "Spår sex. Nästa går om åtta minuter."],
          ["R", "Do I need to change trains?", "Behöver jag byta tåg?"],
          ["P", "No, it's a direct train.", "Nej, det är ett direkttåg."]
        ]
      },
      {
        title: "I taxin", en: "In a taxi",
        roles: { R: "Resenär", P: "Taxichaufför" },
        lines: [
          ["P", "Hi there. Where to?", "Hej. Vart ska du?"],
          ["R", "To the Harbour Hotel, please.", "Till Harbour Hotel, tack."],
          ["R", "Roughly how much will it cost?", "Ungefär hur mycket kommer det att kosta?"],
          ["P", "About fifteen pounds, depending on the traffic.", "Runt femton pund, beroende på trafiken."],
          ["R", "How long does it take?", "Hur lång tid tar det?"],
          ["P", "Twenty minutes or so.", "Ungefär tjugo minuter."],
          ["R", "Could you stop here, please? This is fine.", "Kan du stanna här, tack? Det här går bra."],
          ["P", "That's fourteen pounds.", "Det blir fjorton pund."],
          ["R", "Here's sixteen. Keep the change.", "Här är sexton. Behåll växeln."]
        ]
      }
    ],
    phrases: [
      ["A single ticket to Bath, please.", "En enkelbiljett till Bath, tack."],
      ["A return ticket, please.", "En tur- och returbiljett, tack."],
      ["What time is the next train?", "Vilken tid går nästa tåg?"],
      ["Which platform is it?", "Vilket spår är det?"],
      ["Do I need to change?", "Behöver jag byta?"],
      ["Does this bus go to the airport?", "Går den här bussen till flygplatsen?"],
      ["Could you tell me when to get off?", "Kan du säga till när jag ska gå av?"],
      ["Is this seat free?", "Är den här platsen ledig?"],
      ["The train is delayed.", "Tåget är försenat."],
      ["Can I pay by card?", "Kan jag betala med kort?"],
      ["Could you take me to this address?", "Kan du köra mig till den här adressen?"],
      ["Keep the change.", "Behåll växeln."]
    ]
  },
  {
    id: "restaurang", sv: "Restaurang och kafé", en: "Eating out", icon: "🍽️",
    dialogues: [
      {
        title: "Beställa mat", en: "Ordering food",
        roles: { G: "Gäst", P: "Servitör" },
        lines: [
          ["P", "Good evening. Do you have a booking?", "God kväll. Har ni bokat bord?"],
          ["G", "No, we don't. Do you have a table for two?", "Nej, det har vi inte. Har ni ett bord för två?"],
          ["P", "Yes, follow me, please. Here are the menus.", "Ja, följ med mig. Här är menyerna."],
          ["P", "Are you ready to order?", "Är ni redo att beställa?"],
          ["G", "Yes. I'd like the fish and chips, please.", "Ja. Jag tar fish and chips, tack."],
          ["G", "Is there anything vegetarian?", "Finns det något vegetariskt?"],
          ["P", "Yes, the mushroom risotto is very good.", "Ja, svamprisotton är väldigt god."],
          ["G", "We'll have one of those as well. And a jug of tap water, please.", "Vi tar en sådan också. Och en karaff kranvatten, tack."],
          ["P", "Lovely. Anything else?", "Toppen. Något mer?"],
          ["G", "No, that's all for now, thanks.", "Nej, det är allt för tillfället, tack."]
        ]
      },
      {
        title: "Fika på kafé", en: "At the café",
        roles: { G: "Kund", P: "Barista" },
        lines: [
          ["P", "Hi! What can I get you?", "Hej! Vad får det lov att vara?"],
          ["G", "Could I have a latte and a piece of carrot cake, please?", "Kan jag få en latte och en bit morotskaka, tack?"],
          ["P", "Sure. Regular or large?", "Visst. Vanlig eller stor?"],
          ["G", "Regular, please. With oat milk, if you have it.", "Vanlig, tack. Med havremjölk, om ni har."],
          ["P", "We do. Is that to have here or to take away?", "Det har vi. Ska du ta det här eller ta med?"],
          ["G", "To have here, please.", "Jag tar det här, tack."],
          ["P", "That's six pounds twenty.", "Det blir sex pund och tjugo pence."],
          ["G", "Here you go. Is there a toilet I can use?", "Varsågod. Finns det en toalett jag kan använda?"],
          ["P", "Yes, it's downstairs on the left.", "Ja, den ligger en trappa ner till vänster."]
        ]
      }
    ],
    phrases: [
      ["A table for two, please.", "Ett bord för två, tack."],
      ["Could we see the menu, please?", "Kan vi få se menyn, tack?"],
      ["I'd like the soup, please.", "Jag tar soppan, tack."],
      ["What do you recommend?", "Vad rekommenderar du?"],
      ["I'm allergic to nuts.", "Jag är allergisk mot nötter."],
      ["Is this gluten-free?", "Är det här glutenfritt?"],
      ["Could I have some tap water?", "Kan jag få lite kranvatten?"],
      ["To take away, please.", "Att ta med, tack."],
      ["Excuse me, this isn't what I ordered.", "Ursäkta, det här är inte vad jag beställde."],
      ["That was delicious.", "Det var jättegott."],
      ["Could we have the bill, please?", "Kan vi få notan, tack?"],
      ["Can we pay separately?", "Kan vi betala var för sig?"],
      ["Is service included?", "Ingår dricks?"]
    ]
  },
  {
    id: "affar", sv: "I affären", en: "Shopping", icon: "🛍️",
    dialogues: [
      {
        title: "Prova kläder", en: "Trying on clothes",
        roles: { K: "Kund", P: "Expedit" },
        lines: [
          ["P", "Hi, can I help you?", "Hej, kan jag hjälpa dig?"],
          ["K", "I'm just looking, thanks. Actually, do you have this jumper in a medium?", "Jag tittar bara, tack. Förresten, har ni den här tröjan i medium?"],
          ["P", "Let me check. Yes, here you are. What about the colour?", "Jag ska kolla. Ja, varsågod. Och färgen?"],
          ["K", "Do you have it in blue?", "Har ni den i blått?"],
          ["P", "Yes, we do. The changing rooms are over there.", "Ja, det har vi. Provrummen är där borta."],
          ["K", "It's a bit too small. Have you got a large?", "Den är lite för liten. Har ni en large?"],
          ["P", "Here you go. How does it fit?", "Varsågod. Hur sitter den?"],
          ["K", "It fits perfectly. I'll take it.", "Den sitter perfekt. Jag tar den."],
          ["P", "Great. Would you like a bag?", "Bra. Vill du ha en påse?"],
          ["K", "No, thanks. I've got one.", "Nej tack. Jag har en."]
        ]
      },
      {
        title: "Lämna tillbaka en vara", en: "Returning something",
        roles: { K: "Kund", P: "Expedit" },
        lines: [
          ["K", "Hello. I'd like to return these headphones.", "Hej. Jag skulle vilja lämna tillbaka de här hörlurarna."],
          ["P", "Of course. What's wrong with them?", "Självklart. Vad är det för fel på dem?"],
          ["K", "The left side doesn't work.", "Vänster sida fungerar inte."],
          ["P", "Do you have the receipt?", "Har du kvittot?"],
          ["K", "Yes, here it is. I bought them last week.", "Ja, här är det. Jag köpte dem förra veckan."],
          ["P", "Would you like a refund or an exchange?", "Vill du ha pengarna tillbaka eller byta?"],
          ["K", "A refund, please.", "Pengarna tillbaka, tack."],
          ["P", "No problem. The money will be back on your card in a few days.", "Inga problem. Pengarna kommer tillbaka på ditt kort inom några dagar."]
        ]
      }
    ],
    phrases: [
      ["I'm just looking, thanks.", "Jag tittar bara, tack."],
      ["How much is this?", "Hur mycket kostar den här?"],
      ["Do you have this in a smaller size?", "Har ni den här i en mindre storlek?"],
      ["Can I try it on?", "Kan jag prova den?"],
      ["Where are the changing rooms?", "Var är provrummen?"],
      ["It's too big.", "Den är för stor."],
      ["I'll take it.", "Jag tar den."],
      ["Do you take cards?", "Tar ni kort?"],
      ["Could I have a receipt, please?", "Kan jag få ett kvitto, tack?"],
      ["Is it on sale?", "Är den på rea?"],
      ["I'd like to return this.", "Jag skulle vilja lämna tillbaka den här."],
      ["Where can I find the milk?", "Var hittar jag mjölken?"]
    ]
  },
  {
    id: "lakare", sv: "Apotek och läkare", en: "Health", icon: "🩺",
    dialogues: [
      {
        title: "På apoteket", en: "At the chemist's",
        roles: { K: "Kund", P: "Farmaceut" },
        lines: [
          ["K", "Hello. I've got a sore throat and a bit of a cough.", "Hej. Jag har ont i halsen och lite hosta."],
          ["P", "How long have you had it?", "Hur länge har du haft det?"],
          ["K", "Since Tuesday.", "Sedan i tisdags."],
          ["P", "Do you have a temperature?", "Har du feber?"],
          ["K", "No, I don't think so.", "Nej, jag tror inte det."],
          ["P", "These lozenges should help, and this cough syrup too.", "De här halstabletterna borde hjälpa, och den här hostmedicinen också."],
          ["K", "How often should I take it?", "Hur ofta ska jag ta den?"],
          ["P", "Two spoonfuls three times a day, after meals.", "Två skedar tre gånger om dagen, efter maten."],
          ["P", "If it doesn't get better in a week, see a doctor.", "Om det inte blir bättre inom en vecka bör du gå till läkare."],
          ["K", "Okay, thank you.", "Okej, tack."]
        ]
      },
      {
        title: "Hos läkaren", en: "At the doctor's",
        roles: { K: "Patient", P: "Läkare" },
        lines: [
          ["P", "Hello, come in. What seems to be the problem?", "Hej, kom in. Vad är det som är problemet?"],
          ["K", "I fell over yesterday and now my ankle hurts.", "Jag ramlade igår och nu gör det ont i fotleden."],
          ["P", "Can you walk on it?", "Kan du gå på den?"],
          ["K", "Only a little. It's quite swollen.", "Bara lite. Den är ganska svullen."],
          ["P", "Let me have a look. Does it hurt when I press here?", "Får jag titta. Gör det ont när jag trycker här?"],
          ["K", "Yes, a bit.", "Ja, lite."],
          ["P", "I think it's a sprain, not a break. Rest it and keep it raised.", "Jag tror att den är stukad, inte bruten. Vila den och håll den i högläge."],
          ["K", "Can I take painkillers?", "Kan jag ta smärtstillande?"],
          ["P", "Yes, ibuprofen is fine. Come back if it isn't better in a few days.", "Ja, ibuprofen går bra. Kom tillbaka om det inte är bättre om några dagar."]
        ]
      }
    ],
    phrases: [
      ["I don't feel well.", "Jag mår inte bra."],
      ["I have a headache.", "Jag har huvudvärk."],
      ["I've got a sore throat.", "Jag har ont i halsen."],
      ["My stomach hurts.", "Jag har ont i magen."],
      ["I have a temperature.", "Jag har feber."],
      ["I need something for a cold.", "Jag behöver något mot förkylning."],
      ["Do I need a prescription?", "Behöver jag recept?"],
      ["How often should I take it?", "Hur ofta ska jag ta det?"],
      ["I'm allergic to penicillin.", "Jag är allergisk mot penicillin."],
      ["I'd like to make an appointment.", "Jag skulle vilja boka en tid."],
      ["It hurts here.", "Det gör ont här."],
      ["Please call an ambulance.", "Ring efter en ambulans, tack."]
    ]
  },
  {
    id: "ringa", sv: "Ringa och boka", en: "Phone calls and bookings", icon: "📞",
    dialogues: [
      {
        title: "Boka bord", en: "Booking a table",
        roles: { K: "Du", P: "Restaurangen" },
        lines: [
          ["P", "Good afternoon, The Old Mill. How can I help?", "God eftermiddag, The Old Mill. Hur kan jag hjälpa dig?"],
          ["K", "Hi. I'd like to book a table for Saturday evening.", "Hej. Jag skulle vilja boka ett bord på lördag kväll."],
          ["P", "Certainly. For how many people?", "Absolut. För hur många personer?"],
          ["K", "Four people, at around half past seven.", "Fyra personer, runt halv åtta."],
          ["P", "I'm sorry, we're full at seven thirty. Is eight o'clock all right?", "Tyvärr är det fullt halv åtta. Går klockan åtta bra?"],
          ["K", "Yes, eight is fine.", "Ja, åtta går bra."],
          ["P", "Can I take your name and phone number?", "Får jag ditt namn och telefonnummer?"],
          ["K", "It's Lind, and my number is oh seven seven double one, four five six, three two one.", "Det är Lind, och mitt nummer är 07711 456 321."],
          ["P", "Perfect. See you on Saturday.", "Perfekt. Vi ses på lördag."]
        ]
      },
      {
        title: "Ringa och fråga", en: "Calling with a question",
        roles: { K: "Du", P: "Museet" },
        lines: [
          ["P", "Hello, City Museum.", "Hej, Stadsmuseet."],
          ["K", "Hello. Could you tell me your opening hours, please?", "Hej. Kan du säga era öppettider, tack?"],
          ["P", "We're open from ten until five every day except Monday.", "Vi har öppet från tio till fem varje dag utom måndag."],
          ["K", "Sorry, the line is bad. Could you repeat that?", "Förlåt, det hörs dåligt. Kan du upprepa det?"],
          ["P", "Of course. Ten until five, closed on Mondays.", "Självklart. Tio till fem, stängt på måndagar."],
          ["K", "Do I need to book tickets in advance?", "Behöver jag boka biljetter i förväg?"],
          ["P", "It's a good idea at weekends. You can book on our website.", "Det är en bra idé på helger. Du kan boka på vår webbplats."],
          ["K", "Great, thanks for your help. Goodbye.", "Bra, tack för hjälpen. Hej då."]
        ]
      }
    ],
    phrases: [
      ["Hello, is that the Harbour Hotel?", "Hej, är det Harbour Hotel?"],
      ["I'd like to book a table for four.", "Jag skulle vilja boka ett bord för fyra."],
      ["I'd like to make a reservation.", "Jag skulle vilja göra en bokning."],
      ["Could you speak more slowly, please?", "Kan du prata långsammare, tack?"],
      ["Sorry, could you repeat that?", "Förlåt, kan du upprepa det?"],
      ["Could you spell that, please?", "Kan du stava det, tack?"],
      ["The line is very bad.", "Det hörs väldigt dåligt."],
      ["What are your opening hours?", "Vilka öppettider har ni?"],
      ["I'd like to cancel my booking.", "Jag skulle vilja avboka."],
      ["Can I change the time?", "Kan jag ändra tiden?"],
      ["I'll call back later.", "Jag ringer tillbaka senare."],
      ["Thanks for your help. Goodbye.", "Tack för hjälpen. Hej då."]
    ]
  }
];

/* Ordlistor: [engelska, svenska, (valfritt) symbol/exempel som visas] */
const WORDS = {
  resord: {
    sv: "Resord", en: "Travel words", icon: "🧳",
    groups: [
      { title: "På flygplatsen", items: [
        ["passport", "pass"], ["boarding pass", "boardingkort"], ["check-in desk", "incheckning"],
        ["suitcase", "resväska"], ["hand luggage", "handbagage"], ["gate", "gate"],
        ["departures", "avgångar"], ["arrivals", "ankomster"], ["delayed", "försenad"],
        ["cancelled", "inställd"], ["connecting flight", "anslutningsflyg"], ["security", "säkerhetskontroll"],
        ["baggage reclaim", "bagageutlämning"], ["window seat", "fönsterplats"], ["aisle seat", "plats vid mittgången"]
      ]},
      { title: "Hotell och boende", items: [
        ["reservation", "bokning"], ["single room", "enkelrum"], ["double room", "dubbelrum"],
        ["reception", "reception"], ["key card", "nyckelkort"], ["lift", "hiss"],
        ["ground floor", "bottenvåning"], ["towel", "handduk"], ["pillow", "kudde"],
        ["heating", "element, värme"], ["check-out", "utcheckning"], ["bill", "räkning, nota"]
      ]},
      { title: "Tåg, buss och taxi", items: [
        ["single ticket", "enkelbiljett"], ["return ticket", "tur- och returbiljett"], ["platform", "perrong, spår"],
        ["timetable", "tidtabell"], ["bus stop", "busshållplats"], ["underground", "tunnelbana"],
        ["change trains", "byta tåg"], ["get on", "kliva på"], ["get off", "kliva av"],
        ["fare", "biljettpris"], ["taxi rank", "taxikö"], ["car hire", "biluthyrning"]
      ]},
      { title: "Hitta vägen", items: [
        ["straight on", "rakt fram"], ["turn left", "sväng vänster"], ["turn right", "sväng höger"],
        ["traffic lights", "trafikljus"], ["roundabout", "rondell"], ["crossroads", "korsning"],
        ["corner", "hörn"], ["next to", "bredvid"], ["opposite", "mittemot"],
        ["between", "mellan"], ["behind", "bakom"], ["city centre", "centrum"]
      ]}
    ]
  },
  vardagsord: {
    sv: "Vardagsord", en: "Everyday words", icon: "🏙️",
    groups: [
      { title: "Mat och dryck", items: [
        ["menu", "meny"], ["starter", "förrätt"], ["main course", "huvudrätt"],
        ["dessert", "efterrätt"], ["tap water", "kranvatten"], ["sparkling water", "kolsyrat vatten"],
        ["chips", "pommes frites"], ["crisps", "chips"], ["vegetarian", "vegetarisk"],
        ["gluten-free", "glutenfri"], ["tip", "dricks"], ["takeaway", "hämtmat"]
      ]},
      { title: "Handla och betala", items: [
        ["price", "pris"], ["cash", "kontanter"], ["card", "kort"],
        ["receipt", "kvitto"], ["change", "växel"], ["refund", "pengarna tillbaka"],
        ["size", "storlek"], ["changing room", "provrum"], ["sale", "rea"],
        ["chemist's", "apotek"], ["supermarket", "mataffär"], ["cash machine", "bankomat"]
      ]},
      { title: "Kroppen och hälsan", items: [
        ["headache", "huvudvärk"], ["stomach ache", "ont i magen"], ["sore throat", "halsont"],
        ["cough", "hosta"], ["cold", "förkylning"], ["temperature", "feber"],
        ["painkiller", "smärtstillande"], ["prescription", "recept"], ["appointment", "tid (bokad)"],
        ["ankle", "fotled"], ["wrist", "handled"], ["plaster", "plåster"]
      ]},
      { title: "Tid och dagar", items: [
        ["today", "idag"], ["tomorrow", "i morgon"], ["yesterday", "igår"],
        ["tonight", "i kväll"], ["weekend", "helg"], ["fortnight", "två veckor"],
        ["opening hours", "öppettider"], ["half past seven", "halv åtta", "7:30"], ["quarter to nine", "kvart i nio", "8:45"],
        ["in advance", "i förväg"], ["on time", "i tid"], ["late", "sen"]
      ]}
    ]
  }
};
