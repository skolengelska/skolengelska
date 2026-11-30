/* Word Bank – egna listor med uttryck
   group: rubriken listan visas under
   items: [engelska, svenska, (valfritt) exempelmening på engelska]
*/
const OWN_DECKS = [
  {
    id: "musik", group: "Musik, tv, sport och mer", sv: "Musik", en: "Music", icon: "🎵",
    items: [
      ["song", "låt", "This is my favourite song."],
      ["lyrics", "låttext", "I can never understand the lyrics."],
      ["chorus", "refräng", "Everyone sings along to the chorus."],
      ["band", "band", "They were my favourite band as a teenager."],
      ["singer", "sångare, sångerska", "She's an amazing singer."],
      ["album", "album", "Their new album comes out on Friday."],
      ["gig", "spelning", "We went to a gig last night."],
      ["tour", "turné", "The band is on tour in Europe."],
      ["playlist", "spellista", "I made a playlist for the car."],
      ["catchy", "som fastnar i huvudet", "That tune is really catchy."],
      ["live", "live, på scen", "They sound even better live."],
      ["sold out", "slutsåld", "The concert is already sold out."],
      ["a hit", "en hit", "The song was a huge hit in the nineties."],
      ["sing along", "sjunga med", "The whole crowd sang along."],
      ["turn it up", "höja volymen", "I love this song, turn it up!"],
      ["background music", "bakgrundsmusik", "I like some background music when I work."]
    ]
  },
  {
    id: "tvfilm", group: "Musik, tv, sport och mer", sv: "Tv, film och serier", en: "TV, films and series", icon: "🎬",
    items: [
      ["series", "tv-serie", "Have you seen the new series on Netflix?"],
      ["episode", "avsnitt", "I watched three episodes last night."],
      ["season", "säsong", "The second season is even better."],
      ["binge-watch", "sträcktitta", "We binge-watched the whole series at the weekend."],
      ["spoiler", "spoiler, avslöjande", "Don't tell me the ending! No spoilers!"],
      ["subtitles", "undertexter", "I watch films with English subtitles."],
      ["trailer", "trailer", "The trailer looks really good."],
      ["the main character", "huvudpersonen", "The main character is a detective."],
      ["plot", "handling", "The plot was a bit confusing."],
      ["ending", "slut", "I didn't expect that ending."],
      ["cast", "skådespelare, rollbesättning", "The cast is brilliant."],
      ["a cliffhanger", "en cliffhanger", "The episode ended on a cliffhanger."],
      ["based on a true story", "baserad på en verklig händelse", "The film is based on a true story."],
      ["a documentary", "en dokumentär", "We watched a documentary about the ocean."],
      ["streaming service", "streamingtjänst", "Which streaming services do you have?"],
      ["It's worth watching.", "Den är värd att se.", "It's a bit slow at first, but it's worth watching."]
    ]
  },
  {
    id: "sport", group: "Musik, tv, sport och mer", sv: "Sport", en: "Sport", icon: "⚽",
    items: [
      ["match", "match", "Are you watching the match tonight?"],
      ["team", "lag", "Which team do you support?"],
      ["support a team", "hålla på ett lag", "I support Arsenal."],
      ["score a goal", "göra mål", "He scored a goal in the last minute."],
      ["win", "vinna", "Who won the game?"],
      ["lose", "förlora", "We lost two–one."],
      ["a draw", "oavgjort", "The match ended in a draw."],
      ["the final", "finalen", "Sweden are in the final!"],
      ["referee", "domare", "The referee gave a penalty."],
      ["fans", "supportrar, fans", "The fans were singing all game."],
      ["half-time", "halvtid", "It was nil–nil at half-time."],
      ["the league", "ligan, serien", "They're top of the league."],
      ["a world record", "ett världsrekord", "She broke the world record."],
      ["work out", "träna (på gym)", "I work out three times a week."],
      ["get fit", "komma i form", "I'm trying to get fit before summer."],
      ["What's the score?", "Hur står det?", "What's the score? – Two–nil to us."]
    ]
  },
  {
    id: "nyheter", group: "Musik, tv, sport och mer", sv: "Nyheter", en: "News", icon: "📰",
    items: [
      ["the news", "nyheterna", "Did you see the news this morning?"],
      ["headline", "rubrik", "It's in all the headlines today."],
      ["breaking news", "senaste nytt", "Breaking news: the airport has closed."],
      ["article", "artikel", "I read an interesting article about sleep."],
      ["the government", "regeringen", "The government has announced new rules."],
      ["election", "val", "The election is next September."],
      ["vote", "rösta", "Did you vote?"],
      ["the economy", "ekonomin", "The economy is growing slowly."],
      ["prices are rising", "priserna stiger", "Prices are rising everywhere."],
      ["climate change", "klimatförändringar", "Climate change affects us all."],
      ["according to", "enligt", "According to the report, more people work from home."],
      ["a survey", "en undersökning", "A new survey shows that people sleep less."],
      ["an interview", "en intervju", "There's an interview with the minister."],
      ["fake news", "falska nyheter", "Always check the source. It could be fake news."],
      ["the weather forecast", "väderprognosen", "The weather forecast says rain tomorrow."],
      ["It's been in the news.", "Det har varit på nyheterna.", "Have you heard about it? It's been in the news all week."]
    ]
  },
  {
    id: "internet", group: "Musik, tv, sport och mer", sv: "Internet och sociala medier", en: "Online", icon: "📱",
    items: [
      ["post", "inlägg; lägga upp", "She posted a photo from her holiday."],
      ["share", "dela", "Can you share the link with me?"],
      ["follow", "följa", "I follow a lot of cooking accounts."],
      ["followers", "följare", "He has thousands of followers."],
      ["comment", "kommentar; kommentera", "Read the comments, they're hilarious."],
      ["go viral", "sprida sig snabbt på nätet", "The video went viral overnight."],
      ["a podcast", "en podd", "I listen to podcasts on the train."],
      ["subscribe", "prenumerera", "Subscribe to the channel for more videos."],
      ["download", "ladda ner", "You can download the app for free."],
      ["update", "uppdatering; uppdatera", "My Chromebook needs an update."],
      ["screenshot", "skärmbild", "I took a screenshot of the timetable."],
      ["scroll", "scrolla", "I scroll through my phone too much."],
      ["an influencer", "en influencer", "She's a well-known influencer."],
      ["a meme", "en meme", "That meme is everywhere."],
      ["log out", "logga ut", "Don't forget to log out."],
      ["Can you send me the link?", "Kan du skicka länken till mig?", "Can you send me the link to the article?"]
    ]
  },
  {
    id: "kanslor", group: "Musik, tv, sport och mer", sv: "Känslor och åsikter", en: "Feelings and opinions", icon: "😊",
    items: [
      ["I think …", "Jag tycker …", "I think it's a great idea."],
      ["In my opinion …", "Enligt min åsikt …", "In my opinion, the book is better than the film."],
      ["I agree.", "Jag håller med.", "I agree with you completely."],
      ["I'm not so sure.", "Jag är inte så säker.", "Is it a good idea? I'm not so sure."],
      ["I can't stand …", "Jag står inte ut med …", "I can't stand reality TV."],
      ["I'm really into …", "Jag gillar verkligen …", "I'm really into crime series at the moment."],
      ["excited", "förväntansfull, peppad", "I'm so excited about the trip!"],
      ["disappointed", "besviken", "I was disappointed with the ending."],
      ["annoyed", "irriterad", "I get annoyed when the bus is late."],
      ["relieved", "lättad", "I was relieved when we found the keys."],
      ["embarrassed", "generad", "I was so embarrassed!"],
      ["worried", "orolig", "Don't be worried, it'll be fine."],
      ["proud", "stolt", "I'm proud of you."],
      ["bored", "uttråkad", "I was bored, so I went for a walk."],
      ["It was amazing!", "Det var fantastiskt!", "Did you like the concert? – It was amazing!"],
      ["It wasn't my cup of tea.", "Det var inte min grej.", "I watched it, but it wasn't really my cup of tea."]
    ]
  },
  {
    id: "jobb", group: "Jobb och samhälle", sv: "Jobb och arbete", en: "Work and jobs", icon: "💼",
    items: [
      ["job", "jobb, anställning", "She's got a new job at the hospital."],
      ["colleague", "kollega", "My colleagues are really friendly."],
      ["boss", "chef", "I need to ask my boss first."],
      ["salary", "lön (månadslön)", "The salary is paid on the 25th."],
      ["full-time", "heltid", "I work full-time."],
      ["part-time", "deltid", "He works part-time in a shop."],
      ["apply for a job", "söka ett jobb", "I've applied for three jobs this week."],
      ["a job interview", "en anställningsintervju", "I have a job interview on Thursday."],
      ["CV", "cv", "Please send your CV and a cover letter."],
      ["experience", "erfarenhet", "Do you have any experience of teaching?"],
      ["a deadline", "en deadline, sista dag", "The deadline is on Friday."],
      ["a meeting", "ett möte", "I'm in a meeting until three."],
      ["work from home", "jobba hemifrån", "I work from home on Mondays."],
      ["be on sick leave", "vara sjukskriven", "She's on sick leave this week."],
      ["parental leave", "föräldraledighet", "He's on parental leave until June."],
      ["quit", "säga upp sig", "He quit his job to start a business."],
      ["get promoted", "bli befordrad", "She got promoted last year."],
      ["unemployed", "arbetslös", "He's been unemployed for six months."],
      ["a trade union", "ett fackförbund", "Most teachers are members of a trade union."],
      ["I'm snowed under.", "Jag har jättemycket att göra.", "Can we talk tomorrow? I'm snowed under today."]
    ]
  },
  {
    id: "ekonomi", group: "Jobb och samhälle", sv: "Ekonomi och pengar", en: "Money and the economy", icon: "💰",
    items: [
      ["income", "inkomst", "Their income has gone up this year."],
      ["tax", "skatt", "How much tax do you pay?"],
      ["rent", "hyra", "The rent is due at the end of the month."],
      ["a mortgage", "ett bolån", "We took out a mortgage to buy the flat."],
      ["interest rate", "ränta", "Interest rates went up again."],
      ["savings", "sparpengar", "We used our savings for the trip."],
      ["save money", "spara pengar", "I'm trying to save money for a new car."],
      ["afford", "ha råd med", "We can't afford a holiday this year."],
      ["expensive", "dyr", "Food is getting more expensive."],
      ["a budget", "en budget", "We need to stick to our budget."],
      ["inflation", "inflation", "Inflation is the highest in years."],
      ["the cost of living", "levnadskostnaderna", "The cost of living has risen sharply."],
      ["a loan", "ett lån", "I applied for a loan from the bank."],
      ["debt", "skuld", "Many students are in debt."],
      ["a pension", "en pension", "When can you get your pension?"],
      ["the stock market", "aktiemarknaden", "The stock market fell today."],
      ["a recession", "en lågkonjunktur", "Experts fear a recession next year."],
      ["value for money", "prisvärt", "The hotel was good value for money."]
    ]
  },
  {
    id: "demokrati", group: "Jobb och samhälle", sv: "Demokrati och politik", en: "Democracy and politics", icon: "🗳️",
    items: [
      ["democracy", "demokrati", "Free elections are important in a democracy."],
      ["an election", "ett val", "The next general election is in September."],
      ["vote", "rösta", "You can vote from the age of eighteen."],
      ["the right to vote", "rösträtt", "Women got the right to vote in 1919 in Sweden."],
      ["a political party", "ett politiskt parti", "Which party do you support?"],
      ["the government", "regeringen", "The government wants to lower taxes."],
      ["parliament", "riksdag, parlament", "The law was passed by parliament."],
      ["the Prime Minister", "statsministern", "The Prime Minister gave a speech."],
      ["the opposition", "oppositionen", "The opposition criticised the plan."],
      ["a law", "en lag", "There's a new law about phones in schools."],
      ["freedom of speech", "yttrandefrihet", "Freedom of speech is a basic right."],
      ["human rights", "mänskliga rättigheter", "We discussed human rights in class."],
      ["a debate", "en debatt", "Did you watch the debate last night?"],
      ["a referendum", "en folkomröstning", "The country held a referendum."],
      ["the municipality", "kommunen", "Schools are run by the municipality."],
      ["a decision", "ett beslut", "The decision was made last week."],
      ["campaign", "kampanj; driva kampanj", "The parties are campaigning all over the country."],
      ["equality", "jämlikhet, jämställdhet", "Equality between men and women is important."]
    ]
  },
  {
    id: "samhalle", group: "Jobb och samhälle", sv: "Samhälle", en: "Society", icon: "🏛️",
    items: [
      ["society", "samhälle", "Technology has changed society."],
      ["citizen", "medborgare", "She became a British citizen last year."],
      ["healthcare", "sjukvård", "Healthcare is free for children."],
      ["education", "utbildning", "Education is the key to a good future."],
      ["public transport", "kollektivtrafik", "I use public transport every day."],
      ["the police", "polisen", "The police are investigating the case."],
      ["crime", "brottslighet, brott", "Crime has gone down in the area."],
      ["immigration", "invandring", "Immigration was a big topic in the election."],
      ["integration", "integration", "Language is important for integration."],
      ["the environment", "miljön", "We need to protect the environment."],
      ["housing", "bostäder", "There's a shortage of housing in big cities."],
      ["welfare", "välfärd", "Sweden is known for its welfare system."],
      ["a volunteer", "en volontär", "She works as a volunteer at the library."],
      ["community", "gemenskap, lokalsamhälle", "There's a strong sense of community here."],
      ["diversity", "mångfald", "Our school celebrates diversity."],
      ["sustainable", "hållbar", "We want a more sustainable way of living."],
      ["the authorities", "myndigheterna", "Contact the authorities if you have questions."],
      ["social services", "socialtjänsten", "The family got help from social services."]
    ]
  },
  {
    id: "vardagsuttryck", group: "Uttryck", sv: "Vardagsuttryck", en: "Everyday expressions", icon: "💬",
    items: [
      ["It's up to you.", "Du bestämmer.", "Pizza or pasta? It's up to you."],
      ["No worries.", "Ingen fara.", "Sorry I'm late! – No worries."],
      ["Fair enough.", "Det är rimligt.", "I'm too tired to go out tonight. – Fair enough."],
      ["I'm afraid …", "Tyvärr …", "I'm afraid we're fully booked."],
      ["Never mind.", "Strunt i det.", "I can't find the link. – Never mind, I'll send it again."],
      ["That makes sense.", "Det låter vettigt.", "Let's start with the easy tasks. – That makes sense."],
      ["It depends.", "Det beror på.", "How long does it take? – It depends on the traffic."],
      ["Fingers crossed!", "Håll tummarna!", "I hope the train is on time. Fingers crossed!"],
      ["I'm looking forward to it.", "Jag ser fram emot det.", "The trip is next week. I'm looking forward to it."],
      ["Take your time.", "Ta den tid du behöver.", "There's no rush. Take your time."],
      ["What a shame!", "Vad synd!", "The museum is closed today. What a shame!"],
      ["Help yourself.", "Ta för dig.", "There's coffee in the kitchen. Help yourself."],
      ["I'll let you know.", "Jag hör av mig.", "I'm not sure yet. I'll let you know tomorrow."],
      ["It's not a big deal.", "Det är ingen stor sak.", "Don't worry about it. It's not a big deal."],
      ["Have a good one!", "Ha det bra!", "See you on Monday. Have a good one!"],
      ["Same here.", "Detsamma här.", "I'm so hungry. – Same here."]
    ]
  },
  {
    id: "phrasal", group: "Uttryck", sv: "Partikelverb", en: "Phrasal verbs", icon: "🔗",
    items: [
      ["find out", "ta reda på", "Can you find out what time the shop opens?"],
      ["look after", "ta hand om", "Could you look after my bag for a minute?"],
      ["look forward to", "se fram emot", "We're looking forward to the holiday."],
      ["give up", "ge upp", "Don't give up, you're nearly there!"],
      ["carry on", "fortsätta", "Please carry on with your work."],
      ["turn up", "dyka upp", "Only five people turned up to the meeting."],
      ["run out of", "få slut på", "We've run out of milk."],
      ["set off", "ge sig av", "We set off early in the morning."],
      ["get on with", "komma överens med", "I get on well with my colleagues."],
      ["put off", "skjuta upp", "Let's not put it off until next week."],
      ["fill in", "fylla i", "Please fill in this form."],
      ["pick up", "hämta", "I'll pick you up at the station."],
      ["sort out", "fixa, reda ut", "Don't worry, we'll sort it out."],
      ["check in", "checka in", "You can check in from two o'clock."],
      ["calm down", "lugna ner sig", "Everyone, please calm down."],
      ["work out", "lista ut, räkna ut", "Can you work out the answer?"]
    ]
  },
  {
    id: "idiom", group: "Uttryck", sv: "Idiom", en: "Idioms", icon: "🎭",
    items: [
      ["a piece of cake", "lätt som en plätt", "The test was a piece of cake."],
      ["break the ice", "bryta isen", "Let's play a game to break the ice."],
      ["under the weather", "lite krasslig", "I'm feeling a bit under the weather today."],
      ["once in a blue moon", "väldigt sällan", "I only go to the cinema once in a blue moon."],
      ["call it a day", "sluta för dagen", "We've done enough. Let's call it a day."],
      ["hit the nail on the head", "slå huvudet på spiken", "You've hit the nail on the head."],
      ["the best of both worlds", "det bästa av två världar", "Working from home sometimes is the best of both worlds."],
      ["on the same page", "överens, på samma linje", "Let's make sure we're all on the same page."],
      ["cost an arm and a leg", "kosta skjortan", "The hotel cost an arm and a leg."],
      ["learn something by heart", "lära sig något utantill", "Learn these phrases by heart."],
      ["a long shot", "en chansning", "It's a long shot, but it might work."],
      ["keep an eye on", "hålla ett öga på", "Can you keep an eye on the time?"],
      ["get the hang of it", "få kläm på det", "It's hard at first, but you'll get the hang of it."],
      ["in the same boat", "i samma båt", "Don't worry, we're all in the same boat."],
      ["better late than never", "bättre sent än aldrig", "You finished it! Better late than never."]
    ]
  },
  {
    id: "smaord", group: "Uttryck", sv: "Småord som binder ihop", en: "Linking words", icon: "🧷",
    items: [
      ["actually", "faktiskt, egentligen", "Actually, I've changed my mind."],
      ["anyway", "i alla fall, hur som helst", "Anyway, let's get back to work."],
      ["by the way", "förresten", "By the way, the meeting has moved to Friday."],
      ["however", "dock, men", "It was expensive. However, it was worth it."],
      ["although", "fast, även om", "Although it was raining, we went for a walk."],
      ["instead", "i stället", "There was no tea, so I had coffee instead."],
      ["especially", "särskilt", "I love London, especially in spring."],
      ["eventually", "till slut", "Eventually, the bus arrived."],
      ["at least", "åtminstone", "It's cold, but at least it isn't raining."],
      ["in fact", "faktiskt, i själva verket", "In fact, it was much easier than I thought."],
      ["meanwhile", "under tiden", "Meanwhile, the others were waiting outside."],
      ["otherwise", "annars", "Hurry up, otherwise we'll miss the train."],
      ["probably", "förmodligen", "It'll probably be sunny tomorrow."],
      ["unfortunately", "tyvärr", "Unfortunately, the flight was cancelled."],
      ["as well", "också", "Can I have a coffee as well?"]
    ]
  }
];
