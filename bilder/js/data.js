/* Picture Steps – innehåll
   Tre delar (rutor på startsidan). Varje del har lektioner, varje lektion har bilder (frames).
   En bild beskrivs med en kort scenrad: delar åtskilda med ";".
     Emoji:   "🧢 50 80 12 f"  = tecken, x (mitt, % av bredd), y (underkant, % av höjd), storlek (% av bredd)
              flaggor: c = y är mitten, f = spegelvänd, g = spöke (där något var förut), o = gammal (grå), r30 = vrid 30°
     Personer: ansikts-emoji (👧 👦 👨 👩 …) och 🧍-emoji ritas om som egna figurer (se PEOPLE i app.js).
              "@sam 40 90 56 full" = figuren Sam, hel kropp med fötterna på y (utan full: halvbild).
              Barnen (samma tio som på bilden elever.webp): leo, amira, yuki, sam, ella, kenji, zara, theo, ana, noah.
              Flaggor: R:x,y / L:x,y = handen till punkten, P:x,y = peka mot punkten, cap = keps på huvudet,
              capg = spökkeps, f = spegelvänd.
     Former:  #floor            golv med horisont
              #table x y b      bord: x mitt, y bordsskiva, b bredd
              #shelf x y b      hylla
              #door x y b h open|shut   dörr: x mitt, y överkant
              #window x y b h open|shut fönster
              #board x y b h    tavla
              #hook x y         krok
              #arrow x1 y1 x2 y2 [d]    pil (d = streckad, "ska")
              #ring x y r       markering runt något
              #bubble x y Text_med_understreck   pratbubbla (x mitt, y underkant)
              #label x y Text   liten text
              #tag later|now|before     tidsmärke i hörnet
              #body x y h del   enkel figur (del: head, neck, arms, hands, body, legs, feet)
              #sign x y Text    skylt
   words: [engelska, svenska] – visas under Ord och hämtas av Word Bank.
*/

/* Återkommande scener */
const CLASSROOM = "#board 50 14 34 26;#door 12 18 14 64 open;#window 80 14 16 22 shut;#window 80 44 16 22 open;🕒 50 12 7;#floor 72;#table 30 76 26;💻 30 76 9;#table 70 76 26;💻 70 76 9";
const STORY_ROOM = "#floor 70;#door 10 22 13 56 shut;#table 64 72 30;🪑 30 90 18";

const PARTS = [
  {
    id: "first", n: 1, title: "First Steps", sv: "Första stegen", icon: "👣",
    lead: "Jag och du, här och där, saker runt omkring oss, kroppen och korta berättelser.",
    lessons: [
      {
        id: "i-you", title: "I and you", sv: "Jag och du", icon: "🙋",
        words: [["I", "jag"], ["you", "du"], ["he", "han"], ["she", "hon"], ["it", "den, det"], ["they", "de"], ["a ball", "en boll"]],
        frames: [
          { t: "I", p: "#floor 80;@ella 40 88 56 full R:42,40;#bubble 58 18 I;#label 40 95 Ella" },
          { t: "you", p: "#floor 80;@ella 26 88 52 full P:52,40;@sam 74 88 52 full f;#bubble 40 16 you" },
          { t: "I am Ella.", p: "#floor 80;@ella 40 88 56 full R:42,40;#bubble 60 18 I_am_Ella.;#label 40 95 Ella" },
          { t: "You are Sam.", p: "#floor 80;@ella 26 88 52 full P:52,40;@sam 74 88 52 full f;#label 74 95 Sam;#bubble 42 14 You_are_Sam." },
          { t: "He is Sam.", p: "#floor 80;@woman 13 88 56 full;@ella 42 88 50 full P:68,44;@sam 84 84 40 full f;#label 84 95 Sam;#bubble 40 14 He_is_Sam." },
          { t: "She is Ella.", p: "#floor 80;@man 13 88 58 full;@sam 42 88 50 full P:68,44;@ella 84 84 40 full f;#label 84 95 Ella;#bubble 40 14 She_is_Ella." },
          { t: "It is a ball.", p: "#floor 80;@sam 30 88 54 full P:58,72;⚽ 72 90 14;#bubble 42 14 It_is_a_ball." },
          { t: "They are Ella and Sam.", p: "#floor 80;@woman 20 88 56 full P:46,44;@ella 64 86 44 full f;@sam 84 86 44 full f;#label 64 95 Ella;#label 84 95 Sam;#bubble 34 12 They_are_Ella_and_Sam." }
        ]
      },
      {
        id: "here-there", title: "Here and there", sv: "Här och där", icon: "📍",
        words: [["here", "här"], ["there", "där"], ["I am", "jag är"], ["you are", "du är"], ["we", "vi"], ["a book", "en bok"], ["a bag", "en väska"]],
        frames: [
          { t: "I am here.", p: "#floor;@ella 34 92 50 full P:50,88;#bubble 50 14 I_am_here." },
          { t: "You are there.", p: "#floor;@ella 24 92 50 full P:50,44;@sam 76 68 20 full f;#bubble 40 14 You_are_there." },
          { t: "He is here.", p: "#floor;@sam 40 92 50 full P:56,88" },
          { t: "She is there.", p: "#floor;@sam 22 92 50 full P:48,44;@ella 78 68 20 full f" },
          { t: "It is here.", p: "#floor;@ella 28 92 50 full P:46,84;⚽ 52 94 13" },
          { t: "It is there.", p: "#floor;@ella 22 92 50 full P:48,46;⚽ 78 68 6" },
          { t: "We are here.", p: "#floor;@ella 32 92 48 full;@sam 52 92 48 full P:68,88;#bubble 64 14 We_are_here." },
          { t: "They are there.", p: "#floor;@ella 20 92 48 full P:46,44;@ana 70 68 19 full f;@leo 82 68 19 full f" },
          { t: "The book is here. The bag is there.", p: "#floor;📘 30 92 16;👇 30 58 9 c;🎒 76 68 9" }
        ]
      },
      {
        id: "this-that", title: "This and that", sv: "Det här och det där", icon: "👉",
        words: [["this", "det här, den här"], ["that", "det där, den där"], ["a boy", "en pojke"], ["a girl", "en flicka"], ["a door", "en dörr"], ["a Chromebook", "en Chromebook"], ["a man", "en man"], ["a woman", "en kvinna"]],
        frames: [
          { t: "This is a boy.", p: "👉 30 54 12 c;👦 54 80 30" },
          { t: "That is a girl.", p: "👉 14 54 10 c;👧 76 66 14" },
          { t: "This is a man.", p: "👉 30 54 12 c;👨 54 80 30" },
          { t: "That is a woman.", p: "👉 14 54 10 c;👩 76 66 14" },
          { t: "This is a book.", p: "👉 30 54 12 c;📘 54 76 24" },
          { t: "That is a door.", p: "👉 14 54 10 c;#floor 74;#door 76 36 14 38 shut" },
          { t: "This is a Chromebook.", p: "👉 28 54 12 c;💻 56 78 30" },
          { t: "This book is here. That book is there.", p: "#floor;👉 14 78 10 c;📘 32 94 16;👉 54 54 7 c;📕 80 68 7" }
        ]
      },
      {
        id: "one-more", title: "One and more", sv: "En och flera", icon: "🔢",
        words: [["a cat", "en katt"], ["cats", "katter"], ["a box", "en låda"], ["boxes", "lådor"], ["men", "män"], ["women", "kvinnor"], ["a child", "ett barn"], ["children", "barn"], ["a foot", "en fot"], ["feet", "fötter"], ["these", "de här"], ["those", "de där"]],
        frames: [
          { t: "This is a book. These are books.", p: "📘 22 72 18;📘 60 72 14;📕 74 72 14;📗 88 72 14;#label 22 90 a_book;#label 74 90 books" },
          { t: "This is a cat. These are cats.", p: "🐈 22 72 20;🐈 60 72 13;🐈 76 72 13 f;🐈 90 72 13;#label 22 90 a_cat;#label 76 90 cats" },
          { t: "That is a box. Those are boxes.", p: "👉 8 50 8 c;📦 26 68 14;📦 62 68 11;📦 76 68 11;📦 90 68 11;#label 26 86 a_box;#label 76 86 boxes" },
          { t: "This is a man. These are men.", p: "👨 22 74 22;👨 62 72 14;👨🏽 77 72 14;👨🏻‍🦰 92 72 14;#label 22 90 a_man;#label 77 90 men" },
          { t: "This is a woman. These are women.", p: "👩 22 74 22;👩🏾 62 72 14;👩 77 72 14;👩🏼‍🦱 92 72 14;#label 22 90 a_woman;#label 77 90 women" },
          { t: "This is a child. These are children.", p: "🧒 22 74 22;👧 62 72 14;👦🏽 77 72 14;🧒🏻 92 72 14;#label 22 90 a_child;#label 77 90 children" },
          { t: "This is a foot. These are feet.", p: "🦶 24 74 20;🦶 66 72 16;🦶 84 72 16 f;#label 24 90 a_foot;#label 75 90 feet" },
          { t: "Those are birds.", p: "👉 10 56 9 c;🐦 52 36 9;🐦 66 30 9;🐦 80 40 9 f" }
        ]
      },
      {
        id: "my-your", title: "My, your, his, her", sv: "Min, din, hans, hennes", icon: "🧢",
        words: [["my", "min, mitt, mina"], ["your", "din, ditt, dina"], ["his", "hans"], ["her", "hennes"], ["a hand", "en hand"], ["a cap", "en keps"], ["a head", "ett huvud"], ["a table", "ett bord"]],
        frames: [
          { t: "This is my hand.", p: "#floor 80;@ella 40 90 56 full R:56,30;#ring 56 30 5;#bubble 68 16 This_is_my_hand." },
          { t: "This is my cap.", p: "#floor 80;@sam 40 90 56 full R:56,50;🧢 57 51 11;#bubble 66 16 This_is_my_cap." },
          { t: "That is your cap.", p: "#floor 80;@ella 24 90 52 full P:52,26;@sam 72 90 52 full f cap;#bubble 34 12 That_is_your_cap." },
          { t: "His cap is on his head.", p: "#floor 80;@sam 50 92 56 full cap;#ring 50 15 8" },
          { t: "Her cap is in her hand.", p: "#floor 80;@ella 46 92 56 full R:62,52;🧢 63 53 11" },
          { t: "My bag is on the table.", p: "#floor 80;#table 64 64 40;🎒 64 64 16;@ella 18 92 52 full P:44,58;#bubble 30 12 My_bag_is_on_the_table." },
          { t: "Your book is in my bag.", p: "#floor 80;@sam 22 92 52 full P:44,66;📘 60 62 12 r-12;🎒 64 90 26;#bubble 34 12 Your_book_is_in_my_bag." }
        ]
      },
      {
        id: "in-on-under", title: "In, on, under", sv: "I, på, under", icon: "📦",
        words: [["in", "i"], ["on", "på"], ["under", "under"], ["a pen", "en penna"], ["a chair", "en stol"], ["a desk", "en bänk, ett skrivbord"], ["where", "var"]],
        frames: [
          { t: "The book is on the table.", p: "#floor 74;#table 50 60 50;📘 50 60 16" },
          { t: "The pen is in the box.", p: "✏️ 48 58 16 r-30;📦 50 86 30" },
          { t: "The ball is under the table.", p: "#floor 74;#table 50 50 50;⚽ 50 86 13" },
          { t: "The cat is on the chair.", p: "#floor 74;🪑 50 90 30;🐈 50 62 18" },
          { t: "The cat is under the chair.", p: "#floor 74;🪑 50 90 30;🐈 50 90 12" },
          { t: "The Chromebook is on the desk.", p: "#floor 74;#table 50 60 54;💻 50 60 20" },
          { t: "Where is the ball? It is under the table.", p: "#floor 74;#table 50 50 50;⚽ 50 86 13;#ring 50 80 10" }
        ]
      },
      {
        id: "put", title: "Will put, is putting, put", sv: "Ska lägga, lägger, lade", icon: "🎒",
        words: [["put", "lägga, sätta, ställa"], ["will", "ska, kommer att"], ["is putting", "lägger (just nu)"], ["was", "var"], ["now", "nu"]],
        frames: [
          { t: "The book is on the table.", p: "#floor 76;#table 38 58 40;📘 38 58 14;🎒 82 92 20" },
          { t: "She will put the book in her bag.", p: "#tag later;#floor 76;🧍‍♀️ 12 94 38;#table 40 58 36;📘 38 58 14;🎒 82 92 20;#arrow 42 40 80 56 d" },
          { t: "She is putting the book in her bag.", p: "#tag now;#floor 76;#table 38 58 40;🧍‍♀️ 62 94 38 R:74,40;🎒 82 92 20;📘 75 42 12 r20;#arrow 42 44 66 34" },
          { t: "She put the book in her bag.", p: "#tag before;#floor 76;🧍‍♀️ 12 94 38;#table 40 58 36;📘 38 58 14 g;📘 80 70 11 r-10;🎒 82 92 20" },
          { t: "It was on the table.", p: "#tag before;#floor 76;🧍‍♀️ 12 94 38;#table 40 58 36;📘 38 58 14 g;#ring 38 48 12;📘 80 70 11 r-10;🎒 82 92 20" },
          { t: "It is in her bag now.", p: "#tag now;#floor 76;🧍‍♀️ 12 94 38;#table 40 58 36;📘 80 70 11 r-10;🎒 82 92 20;#ring 82 76 15" }
        ]
      },
      {
        id: "take-off", title: "Take off, put on", sv: "Ta av, sätta på", icon: "🎩",
        words: [["take off", "ta av"], ["took", "tog"], ["put on", "sätta på"], ["again", "igen"], ["is taking", "tar (just nu)"]],
        frames: [
          { t: "His cap is on his head.", p: "#floor 80;@man 44 92 54 full cap" },
          { t: "He will take his cap off.", p: "#tag later;#floor 80;@man 44 92 54 full cap;#arrow 52 14 72 40 d;#label 76 50 ?" },
          { t: "He is taking his cap off.", p: "#tag now;#floor 80;@man 44 92 54 full R:56,8;🧢 58 12 11 r-15" },
          { t: "He took his cap off.", p: "#tag before;#floor 80;@man 44 92 54 full capg R:60,50;🧢 61 51 11" },
          { t: "It was on his head.", p: "#tag before;#floor 80;@man 44 92 54 full capg R:60,50;🧢 61 51 11;#ring 44 12 9" },
          { t: "It is in his hand now.", p: "#tag now;#floor 80;@man 44 92 54 full R:60,50;🧢 61 51 11;#ring 61 45 8" },
          { t: "He will put it on again.", p: "#tag later;#floor 80;@man 44 92 54 full R:60,50;🧢 61 51 11;#arrow 62 34 50 10 d" },
          { t: "He put it on.", p: "#tag before;#floor 80;@man 44 92 54 full cap" }
        ]
      },
      {
        id: "give", title: "Give and 's", sv: "Ge och genitiv-s", icon: "🤲",
        words: [["give", "ge"], ["gave", "gav"], ["is giving", "ger (just nu)"], ["him", "honom"], ["her", "henne"], ["Sam's cap", "Sams keps"], ["not", "inte"]],
        frames: [
          { t: "This is Sam's cap.", p: "#floor 80;@sam 40 90 56 full cap;#ring 40 12 9;#label 40 96 Sam" },
          { t: "This is Ella's bag.", p: "#floor 80;@ella 40 90 56 full R:56,58;🎒 58 74 16;#label 40 96 Ella" },
          { t: "Sam is giving his cap to Ella.", p: "#tag now;#floor 80;@sam 22 90 54 full R:44,48;🧢 46 49 10;@ella 78 90 54 full f;#arrow 30 26 66 26;#label 22 96 Sam;#label 78 96 Ella" },
          { t: "He gave it to her.", p: "#tag before;#floor 80;@sam 22 90 54 full;@ella 78 90 54 full f R:62,48;🧢 61 49 10;#label 22 96 Sam;#label 78 96 Ella" },
          { t: "It is in Ella's hand now.", p: "#tag now;#floor 80;@sam 22 90 54 full;@ella 78 90 54 full f R:62,48;🧢 61 49 10;#ring 61 43 8;#label 22 96 Sam;#label 78 96 Ella" },
          { t: "She will give it to him.", p: "#tag later;#floor 80;@sam 22 90 54 full;@ella 78 90 54 full f R:62,48;🧢 61 49 10;#arrow 58 26 30 26 d;#label 22 96 Sam;#label 78 96 Ella" },
          { t: "She gave it to him.", p: "#tag before;#floor 80;@sam 22 90 54 full R:38,48;🧢 39 49 10;@ella 78 90 54 full f;#label 22 96 Sam;#label 78 96 Ella" },
          { t: "It is not Ella's cap. It is Sam's cap.", p: "#floor 80;@sam 30 90 56 full cap;@ella 72 90 50 full f;#label 30 96 Sam;#label 72 96 Ella" }
        ]
      },
      {
        id: "where", title: "Next to, between, behind", sv: "Bredvid, mellan, bakom", icon: "🐱",
        words: [["next to", "bredvid"], ["between", "mellan"], ["behind", "bakom"], ["in front of", "framför"], ["over", "över"], ["a clock", "en klocka"]],
        frames: [
          { t: "The cat is next to the box.", p: "#floor 74;📦 38 88 26;🐈 72 88 20" },
          { t: "The cat is between the boxes.", p: "#floor 74;📦 22 88 24;🐈 50 88 18;📦 78 88 24" },
          { t: "The cat is behind the box.", p: "#floor 74;🐈 50 70 22;📦 50 90 32" },
          { t: "The cat is in front of the box.", p: "#floor 74;📦 50 76 26;🐈 52 94 24" },
          { t: "The clock is over the door.", p: "#floor 84;#door 50 30 22 54 shut;🕒 50 24 12" },
          { t: "The ball is under the chair.", p: "#floor 74;🪑 50 90 30;⚽ 50 90 10" },
          { t: "Where is the cat? It is in the box.", p: "#floor 74;🐱 50 58 16;📦 50 90 32" }
        ]
      },
      {
        id: "classroom", title: "The classroom", sv: "Klassrummet", icon: "🏫",
        words: [["a classroom", "ett klassrum"], ["a window", "ett fönster"], ["open", "öppen"], ["shut", "stängd"], ["the board", "tavlan"], ["see", "se"], ["the other", "den andra"]],
        frames: [
          { t: "This is a classroom.", p: CLASSROOM },
          { t: "This is the door. It is open.", p: CLASSROOM + ";#ring 12 50 10" },
          { t: "This is a window. It is shut.", p: CLASSROOM + ";#ring 80 25 11" },
          { t: "The other window is open.", p: CLASSROOM + ";#ring 80 55 11" },
          { t: "The clock is over the board.", p: CLASSROOM + ";#ring 50 9 7" },
          { t: "The Chromebooks are on the desks.", p: CLASSROOM + ";#ring 30 72 9;#ring 70 72 9" },
          { t: "What do you see? I see a door, two windows and a clock.", p: CLASSROOM }
        ]
      },
      {
        id: "body", title: "The body", sv: "Kroppen", icon: "🧍",
        words: [["the body", "kroppen"], ["an arm", "en arm"], ["a leg", "ett ben"], ["a neck", "en hals"], ["arms", "armar"], ["legs", "ben"], ["hands", "händer"], ["feet", "fötter"]],
        frames: [
          { t: "This is his head.", p: "#body 50 94 86 head" },
          { t: "These are his arms.", p: "#body 50 94 86 arms" },
          { t: "These are his hands.", p: "#body 50 94 86 hands" },
          { t: "These are his legs.", p: "#body 50 94 86 legs" },
          { t: "These are his feet.", p: "#body 50 94 86 feet" },
          { t: "This is his neck. It is between his head and his body.", p: "#body 50 94 86 neck;#ring 50 28 5" },
          { t: "This is his body.", p: "#body 50 94 86 body" }
        ]
      },
      {
        id: "face", title: "Face and hands", sv: "Ansikte och händer", icon: "👀",
        words: [["a face", "ett ansikte"], ["eyes", "ögon"], ["a nose", "en näsa"], ["a mouth", "en mun"], ["an ear", "ett öra"], ["hair", "hår"], ["a finger", "ett finger"], ["a thumb", "en tumme"]],
        frames: [
          { t: "This is a face.", p: "🙂 50 88 46" },
          { t: "These are eyes.", p: "👀 50 76 40" },
          { t: "This is a nose.", p: "👃 50 80 34" },
          { t: "This is a mouth.", p: "👄 50 76 34" },
          { t: "This is an ear.", p: "👂 50 80 34" },
          { t: "This is my hand. These are my fingers.", p: "🖐️ 50 88 46" },
          { t: "This is my thumb.", p: "👍 50 88 44" },
          { t: "Eyes, a nose and a mouth are parts of a face.", p: "👀 18 60 20;👃 42 62 18;👄 64 60 18;🙂 86 66 20;#label 75 90 =" }
        ]
      },
      {
        id: "animals", title: "Animals", sv: "Djur", icon: "🐄",
        words: [["an animal", "ett djur"], ["a dog", "en hund"], ["a tail", "en svans"], ["a bird", "en fågel"], ["a wing", "en vinge"], ["a cow", "en ko"], ["milk", "mjölk"], ["a horse", "en häst"], ["a pig", "en gris"], ["a sheep", "ett får"], ["a fish", "en fisk"]],
        frames: [
          { t: "This is a dog. It has four legs and a tail.", p: "#floor 76;🐕 50 92 50" },
          { t: "A bird has two legs and two wings.", p: "🐦 50 86 42" },
          { t: "This is a cow. We get milk from cows.", p: "#floor 76;🐄 36 92 40;#arrow 58 50 76 50;🥛 86 80 18" },
          { t: "This is a horse.", p: "#floor 76;🐎 50 92 46" },
          { t: "This is a pig and this is a sheep.", p: "#floor 76;🐖 28 90 30;🐑 72 90 30" },
          { t: "A fish has no legs.", p: "🐟 50 80 40" },
          { t: "Cows, pigs and sheep are animals.", p: "#floor 76;🐄 22 90 26;🐖 52 90 22;🐑 80 90 22" }
        ]
      },
      {
        id: "questions", title: "Questions", sv: "Frågor", icon: "❓",
        words: [["what", "vad"], ["who", "vem"], ["where", "var"], ["which", "vilken"], ["a cup", "en kopp"], ["yes", "ja"], ["no", "nej"], ["big", "stor"], ["small", "liten"]],
        frames: [
          { t: "What is this? It is a cup.", p: "☕ 50 84 36;#bubble 80 24 ?" },
          { t: "Who is this? She is Ella.", p: "👧 50 88 40;#label 50 96 Ella;#bubble 80 24 ?" },
          { t: "Where is the dog? It is under the table.", p: "#floor 74;#table 50 46 54;🐕 50 90 22" },
          { t: "Is the window open? Yes, it is.", p: "#window 50 16 34 56 open" },
          { t: "Is the door open? No, it is not. It is shut.", p: "#floor 84;#door 50 16 22 68 shut" },
          { t: "Which ball is big? This ball is big.", p: "👉 14 70 10 c;⚽ 40 88 32;⚽ 78 88 12" },
          { t: "What is she doing? She is reading a book.", p: "👧 38 88 34;📖 70 84 22" }
        ]
      },
      {
        id: "up-down", title: "Up and down, before and after", sv: "Upp och ner, före och efter", icon: "🍎",
        words: [["up", "upp"], ["down", "ner"], ["before", "före"], ["after", "efter"], ["a tree", "ett träd"], ["an apple", "ett äpple"], ["a branch", "en gren"], ["a basket", "en korg"], ["then", "sedan"]],
        frames: [
          { t: "This is a tree. An apple is on a branch.", p: "#floor 84;🌳 34 92 60;🍎 46 34 8;#ring 46 29 7" },
          { t: "She will take the apple.", p: "#tag later;#floor 84;🌳 34 92 60;🍎 46 34 8;🧍‍♀️ 72 94 36;🧺 86 94 12" },
          { t: "She put her hand up.", p: "#tag before;#floor 84;🌳 34 92 60;🍎 46 34 8;🧍‍♀️ 68 94 36 R:50,38;🧺 86 94 12;" },
          { t: "She took the apple. It is in her hand.", p: "#tag before;#floor 84;🌳 34 92 60;🍎 46 34 8 g;🧍‍♀️ 68 94 36 R:58,56;🍎 58 57 7;🧺 86 94 12" },
          { t: "She is putting it in her basket.", p: "#tag now;#floor 84;🌳 34 92 60;🧍‍♀️ 68 94 36;🍎 86 76 7;🧺 86 94 12;#arrow 66 50 84 70" },
          { t: "The apple was up in the tree. Now it is down in the basket.", p: "#floor 84;🌳 34 92 60;🍎 46 34 8 g;🍎 86 84 6;🧺 86 94 12;#arrow 48 38 82 78 d" },
          { t: "She took the apple before she put it in the basket.", p: "#label 25 18 1;#label 75 18 2;🍎 25 56 12;✋ 25 72 16 c;#arrow 40 60 60 60;🍎 75 64 8;🧺 75 80 20" },
          { t: "After she took the apple, she put it in the basket.", p: "#label 25 18 1;#label 75 18 2;🍎 25 56 12;✋ 25 72 16 c;#arrow 40 60 60 60;🍎 75 64 8;🧺 75 80 20" }
        ]
      },
      {
        id: "table", title: "At the table", sv: "Vid bordet", icon: "🍽️",
        words: [["a plate", "en tallrik"], ["a spoon", "en sked"], ["a knife", "en kniv"], ["a fork", "en gaffel"], ["a glass", "ett glas"], ["soup", "soppa"], ["a potato", "en potatis"], ["make", "göra, laga"], ["made", "gjorde, lagade"]],
        frames: [
          { t: "This is a plate with a knife and a fork.", p: "🍽️ 50 84 40" },
          { t: "This is a spoon. These are spoons.", p: "🥄 22 80 24;🥄 62 78 16;🥄 76 78 16;🥄 90 78 16" },
          { t: "This is a knife. These are a fork and a knife.", p: "🔪 26 78 26;🍴 72 80 28" },
          { t: "She is putting the plates on the table.", p: "#tag now;#floor 80;#table 62 62 50;🍽️ 74 62 13;👩 14 86 24;🍽️ 36 50 13;#arrow 40 34 66 50" },
          { t: "This is a glass of milk.", p: "🥛 50 84 34" },
          { t: "This is soup. She made it from potatoes and milk.", p: "🥔 16 66 16;🥛 38 66 16;#arrow 50 54 64 54;🍲 82 72 26" },
          { t: "Ella and Sam are at the table. They have spoons in their hands.", p: "#floor 80;#table 50 62 46;🍲 40 62 10;🍲 60 62 10;@ella 15 94 46 full R:28,56;🥄 29 58 9 r20;@sam 85 94 46 full f R:72,56;🥄 71 58 9 r-20 f" }
        ]
      },
      {
        id: "clothes", title: "Clothes", sv: "Kläder", icon: "👕",
        words: [["clothes", "kläder"], ["a shirt", "en tröja, en skjorta"], ["trousers", "byxor"], ["shoes", "skor"], ["socks", "strumpor"], ["gloves", "handskar"], ["a coat", "en kappa, en jacka"], ["new", "ny"], ["old", "gammal"], ["a shop", "en affär"]],
        frames: [
          { t: "This is a shirt.", p: "👕 50 86 40" },
          { t: "These are trousers.", p: "👖 50 88 40" },
          { t: "These are shoes.", p: "👟 34 82 28;👟 66 82 28 f" },
          { t: "These are socks and those are gloves.", p: "🧦 26 78 26;👉 60 40 8 c;🧤 80 66 18" },
          { t: "This coat is new. That coat is old.", p: "🧥 30 82 34;🧥 76 70 18 o;#label 30 92 new;#label 76 82 old" },
          { t: "Shirts, coats and shoes are clothes.", p: "👕 20 74 22;🧥 50 74 22;👟 80 74 22" },
          { t: "She is in a shop. She will get a new coat.", p: "#tag later;#sign 40 18 CLOTHES;#shelf 40 54 66;👕 16 54 13;🧥 32 54 13;👗 48 54 13;👖 64 54 13;👩 86 98 24" }
        ]
      },
      {
        id: "story-cap", title: "Story: Where is my cap?", sv: "Berättelse: Var är min keps?", icon: "📖",
        words: [["came", "kom"], ["went", "gick"], ["into", "in i"], ["the room", "rummet"], ["took", "tog"], ["has", "har"], ["Where is my cap?", "Var är min keps?"]],
        frames: [
          { t: "This is Sam. He has a cap.", p: "#floor 80;@sam 50 90 56 full cap;#label 50 96 Sam" },
          { t: "Sam put his cap on the chair.", p: STORY_ROOM + ";🧢 30 68 11;@sam 84 92 46 full f;#tag before" },
          { t: "Then he went out of the room.", p: STORY_ROOM + ";🧢 30 68 11;#tag before" },
          { t: "The dog came into the room.", p: "#floor 70;#door 10 22 13 56 open;#table 64 72 30;🪑 34 90 18;🧢 34 68 11;🐕 20 94 16 f;#tag before" },
          { t: "The dog took the cap.", p: "#floor 70;#door 10 22 13 56 open;#table 64 72 30;🪑 30 90 18;🐕 40 92 20 f;🧢 50 74 8;#tag before" },
          { t: "Then it went under the table.", p: "#floor 70;#door 10 22 13 56 open;#table 64 50 40;🪑 30 90 18;🐕 64 92 20 f;🧢 72 76 7;#tag before" },
          { t: "Sam came back. “Where is my cap? It is not on the chair.”", p: "#floor 70;#door 10 22 13 56 open;#table 64 50 40;🪑 30 90 18;🐕 64 92 20 f;🧢 72 76 7;@sam 26 94 46 full;#bubble 44 14 Where_is_my_cap?" },
          { t: "Ella said, “It is under the table. The dog has it!”", p: "#floor 70;#table 50 50 40;🐕 50 92 20 f;🧢 58 76 7;#ring 54 82 12;@ella 13 94 44 full P:34,80;@sam 88 94 44 full f;#bubble 30 12 The_dog_has_it!" },
          { t: "Sam took his cap from the dog. Now it is on his head again.", p: "#floor 80;@sam 36 90 56 full cap;🐕 76 90 24 f" }
        ]
      }
    ]
  },
  {
    id: "next", n: 2, title: "Next Steps", sv: "Nästa steg", icon: "🧭",
    lead: "Morgonen, resan, brev och skola, tid och årstider, jämförelser och arbete.",
    lessons: [
      {
        id: "morning", title: "In the morning", sv: "På morgonen", icon: "🪥",
        words: [["get up", "gå upp, stiga upp"], ["wash", "tvätta"], ["soap", "tvål"], ["water", "vatten"], ["dirty", "smutsig"], ["clean", "ren"], ["brush", "borsta"], ["teeth", "tänder"], ["breakfast", "frukost"], ["shoes", "skor"]],
        frames: [
          { t: "It is seven o'clock. Ella is getting up.", p: "#clock 80 30 12 7 0;🛏️ 36 90 46;👧 30 60 18" },
          { t: "She is washing her face with soap and water.", p: "#tag now;👧 34 86 34;🧼 70 72 16;💧 84 56 10" },
          { t: "Her hands were dirty. Now they are clean.", p: "✋ 26 74 26 o;#label 26 90 before;#arrow 42 54 58 54;✋ 74 74 26;✨ 88 36 10;#label 74 90 now" },
          { t: "She is brushing her teeth.", p: "#tag now;👧 36 86 34;🪥 66 58 18 r-20" },
          { t: "Now her teeth are clean and white.", p: "😁 50 86 40;✨ 76 40 12" },
          { t: "She is putting on her shoes.", p: "#tag now;👧 30 70 26;👟 62 86 18;👟 80 86 18 f" },
          { t: "She is eating her breakfast: bread, milk and an apple.", p: "#floor 76;#table 50 64 60;🍞 34 64 14;🥛 52 64 13;🍎 68 64 12" }
        ]
      },
      {
        id: "same", title: "Same and different", sv: "Samma och olika", icon: "🎨",
        words: [["the same", "samma"], ["different", "olika, annorlunda"], ["like", "lik, som"], ["colour", "färg"], ["red", "röd"], ["blue", "blå"], ["green", "grön"], ["yellow", "gul"], ["a pear", "ett päron"]],
        frames: [
          { t: "These two cups are the same.", p: "☕ 30 82 30;☕ 70 82 30" },
          { t: "These two cups are different.", p: "☕ 30 82 30;🍵 70 82 30" },
          { t: "This pen is like that pen, but they are two pens.", p: "✏️ 30 76 26 r-30;✏️ 70 76 26 r-30" },
          { t: "Ella and Sam have the same bag.", p: "👧 18 76 22;🎒 38 82 16;👦 64 76 22;🎒 84 82 16" },
          { t: "These books are different colours: red, blue and green.", p: "📕 24 76 22;📘 50 76 22;📗 76 76 22;#label 24 90 red;#label 50 90 blue;#label 76 90 green" },
          { t: "This ball is red. That ball is yellow.", p: "🔴 30 80 26;🟡 74 72 14" },
          { t: "Which one is different? The pear is different.", p: "🍎 16 76 18;🍎 38 76 18;🍐 62 76 18;🍎 84 76 18;#ring 62 62 11" }
        ]
      },
      {
        id: "train", title: "Going by train", sv: "Med tåg", icon: "🚆",
        words: [["a station", "en station"], ["a taxi", "en taxi"], ["a train", "ett tåg"], ["a ticket", "en biljett"], ["wait", "vänta"], ["a journey", "en resa"], ["a friend", "en vän"], ["shake hands", "skaka hand"]],
        frames: [
          { t: "Mr Berg is going to the station in a taxi.", p: "#floor 74;#sign 72 12 STATION;🏢 72 80 34;🚕 26 92 26 f;#arrow 38 60 56 60" },
          { t: "This is the station. The time is eight o'clock.", p: "#floor 74;#sign 40 10 STATION;🏢 40 80 40;#clock 80 34 12 8 0" },
          { t: "He is getting his ticket at the ticket office.", p: "#sign 64 16 TICKETS;#floor 74;#table 64 56 40;👩 64 54 14;👨 22 84 26;🎫 42 54 12 r-10" },
          { t: "The train will go at half past eight.", p: "#tag later;#floor 70;🚆 40 86 46;#clock 84 32 11 8 30" },
          { t: "People are waiting for their trains.", p: "#floor 70;#table 50 74 76 90;🧍‍♀️ 22 96 20;🧍 40 96 20;🧍‍♂️ 58 96 20;🧍‍♀️ 76 96 20" },
          { t: "The train is going on the rails.", p: "#tag now;#line 0 84 100 84 1.4;#line 0 90 100 90 1.4;🚄 56 86 50 f" },
          { t: "His friends were waiting for him. They are shaking hands.", p: "👨 20 78 26;🤝 50 70 18;👩 80 78 26" }
        ]
      },
      {
        id: "days-money", title: "Days and money", sv: "Dagar och pengar", icon: "📅",
        words: [["a day", "en dag"], ["a week", "en vecka"], ["Monday", "måndag"], ["Tuesday", "tisdag"], ["Wednesday", "onsdag"], ["how much", "hur mycket"], ["money", "pengar"], ["a lot of", "mycket, många"], ["a little", "lite"], ["pay", "betala"]],
        frames: [
          { t: "There are seven days in a week.", p: "#card 20 30 3.6 Monday;#card 50 30 3.6 Tuesday;#card 80 30 3.6 Wednesday;#card 20 58 3.6 Thursday;#card 50 58 3.6 Friday;#card 80 58 3.6 Saturday;#card 50 84 3.6 Sunday" },
          { t: "Monday is before Tuesday. Tuesday is after Monday.", p: "#card 28 52 6 Monday;#arrow 44 52 56 52;#card 72 52 6 Tuesday" },
          { t: "The journey is long. It is four days.", p: "🚆 50 62 32;#card 16 80 3.4 Sunday;#card 39 80 3.4 Monday;#card 62 80 3.4 Tuesday;#card 86 80 3.4 Wednesday" },
          { t: "How much is the ticket? It is fifty pounds.", p: "🎫 32 76 30;#card 72 52 8 £50" },
          { t: "This is a lot of money. That is a little money.", p: "💰 22 80 24;💷 44 80 16;💷 44 60 16;🪙 82 76 9;#label 33 92 a_lot;#label 82 92 a_little" },
          { t: "He paid fifty pounds and got his ticket.", p: "#tag before;👨 18 84 28;💷 46 50 14;#arrow 38 36 56 36;🎫 76 64 20;#arrow 64 76 40 76" }
        ]
      },
      {
        id: "letters", title: "Letters and cards", sv: "Brev och kort", icon: "✉️",
        words: [["a letter", "ett brev; en bokstav"], ["write", "skriva"], ["a word", "ett ord"], ["a postcard", "ett vykort"], ["a stamp", "ett frimärke"], ["a postbox", "en brevlåda"], ["send", "skicka"], ["an email", "ett mejl"]],
        frames: [
          { t: "He is writing a letter with a pen.", p: "#tag now;#floor 80;#table 50 66 60;📝 46 66 16;✍️ 60 60 14;👨 18 72 22" },
          { t: "a, b and c are letters.", p: "#card 26 52 12 a;#card 50 52 12 b;#card 74 52 12 c" },
          { t: "Three letters make the word cat.", p: "#card 18 50 9 c;#card 34 50 9 a;#card 50 50 9 t;#arrow 60 50 72 50;🐈 86 72 20" },
          { t: "This is a postcard. There is a picture of the sea on it.", p: "#card 50 46 11 🌊⛵☀️;#label 50 86 POSTCARD" },
          { t: "He will put the card in the postbox.", p: "#tag later;#floor 80;📮 70 92 34;✉️ 24 56 16;#arrow 34 46 64 46 d" },
          { t: "She got the card. She is reading it now.", p: "#tag now;👩 34 84 32;✉️ 72 66 20" },
          { t: "She is sending an email from her Chromebook.", p: "#tag now;👩 22 84 28;💻 56 84 26;📧 84 50 14;#arrow 66 56 78 46" }
        ]
      },
      {
        id: "school", title: "At school", sv: "I skolan", icon: "🏫",
        words: [["a school", "en skola"], ["a teacher", "en lärare"], ["teach", "undervisa, lära ut"], ["learn", "lära sig"], ["read", "läsa"], ["write", "skriva"], ["education", "utbildning"], ["a story", "en berättelse"], ["homework", "läxa"]],
        frames: [
          { t: "Ella and Sam are at school.", p: "#floor 80;🏫 50 82 46;👧 18 94 18;👦 82 94 18" },
          { t: "The teacher is teaching them.", p: "#board 34 14 40 30;🧑‍🏫 76 64 26;👧 28 94 18;👦 52 94 18" },
          { t: "They were reading. Now they are writing.", p: "📖 26 70 22;#label 26 88 before;#arrow 42 50 58 50;✍️ 74 70 22;#label 74 88 now" },
          { t: "Sam is writing the word “learning” on the board.", p: "#board 40 14 56 40;#card 40 34 5 learning;👦 84 86 26" },
          { t: "Ella is working on her Chromebook.", p: "#tag now;#floor 80;#table 56 66 50;💻 56 66 20;👧 18 76 24" },
          { t: "After school they are at home. Ella is reading a story.", p: "🏠 22 70 28;👧 60 84 30;📖 84 80 18" }
        ]
      },
      {
        id: "sky", title: "Sun, moon and earth", sv: "Sol, måne och jord", icon: "🌍",
        words: [["the sun", "solen"], ["the moon", "månen"], ["the earth", "jorden"], ["round", "rund"], ["the sky", "himlen"], ["a cloud", "ett moln"], ["a star", "en stjärna"], ["east", "öster"], ["west", "väster"], ["night", "natt"]],
        frames: [
          { t: "This is the sun. This is the moon.", p: "☀️ 30 76 32;🌙 72 72 26" },
          { t: "The earth is round. An orange is round too.", p: "🌍 32 82 34;🍊 74 76 22" },
          { t: "The sun comes up in the east in the morning.", p: "#floor 76;☀️ 76 72 18;#arrow 90 66 90 40;#label 80 86 EAST;#label 18 86 WEST" },
          { t: "The sun goes down in the west in the evening.", p: "#floor 76;☀️ 24 72 18;#arrow 10 40 10 66;#label 80 86 EAST;#label 20 86 WEST" },
          { t: "There are clouds in the sky.", p: "☁️ 30 46 26;☁️ 70 56 20;☀️ 54 34 14" },
          { t: "At night we see the moon and the stars.", p: "#night;🌙 30 50 22;⭐ 62 30 7;⭐ 78 50 6;⭐ 88 22 5;⭐ 54 66 5" },
          { t: "The earth goes round the sun in a year.", p: "☀️ 50 62 24;🌍 84 68 12;#arrow 84 30 20 30;#arrow 18 80 76 84" }
        ]
      },
      {
        id: "time", title: "What is the time?", sv: "Vad är klockan?", icon: "🕒",
        words: [["the time", "tiden"], ["o'clock", "klockan (hel timme)"], ["half past", "halv (efter)"], ["quarter past", "kvart över"], ["quarter to", "kvart i"], ["a minute", "en minut"], ["an hour", "en timme"], ["start", "börja"], ["end", "sluta"]],
        frames: [
          { t: "What is the time? It is three o'clock.", p: "#clock 50 50 26 3 0" },
          { t: "It is half past three.", p: "#clock 50 50 26 3 30" },
          { t: "It is quarter past four.", p: "#clock 50 50 26 4 15" },
          { t: "It is quarter to five.", p: "#clock 50 50 26 4 45" },
          { t: "There are sixty minutes in an hour.", p: "#clock 30 50 18 12 0;#card 74 50 6 60_minutes|=_1_hour" },
          { t: "There are twenty-four hours in a day.", p: "☀️ 22 60 18;🌙 44 60 16;#card 76 50 6 24_hours|=_1_day" },
          { t: "School starts at eight. It ends at three.", p: "🏫 50 84 26;#clock 18 36 12 8 0;#clock 82 36 12 3 0;#label 18 66 start;#label 82 66 end" }
        ]
      },
      {
        id: "seasons", title: "Months and seasons", sv: "Månader och årstider", icon: "🍂",
        words: [["a month", "en månad"], ["a year", "ett år"], ["a season", "en årstid"], ["winter", "vinter"], ["spring", "vår"], ["summer", "sommar"], ["autumn", "höst"], ["cold", "kall"], ["warm", "varm"], ["snow", "snö"], ["leaves", "löv"]],
        frames: [
          { t: "There are twelve months in a year.", p: "#card 14 24 3.4 Jan;#card 32 24 3.4 Feb;#card 50 24 3.4 Mar;#card 68 24 3.4 Apr;#card 86 24 3.4 May;#card 14 52 3.4 Jun;#card 32 52 3.4 Jul;#card 50 52 3.4 Aug;#card 68 52 3.4 Sep;#card 86 52 3.4 Oct;#card 32 80 3.4 Nov;#card 68 80 3.4 Dec" },
          { t: "January is before February.", p: "#card 28 52 6 January;#arrow 46 52 56 52;#card 74 52 6 February" },
          { t: "In winter it is cold. Snow comes down.", p: "#floor 78;☃️ 30 92 30;🌲 74 90 30;❄️ 50 24 8;❄️ 66 40 6;❄️ 20 30 6" },
          { t: "In spring the flowers come up.", p: "#floor 78;🌷 24 90 18;🌷 44 90 16;🌱 62 90 14;🌷 80 90 18;☀️ 80 30 12" },
          { t: "In summer the days are long and warm.", p: "#floor 78;🌳 30 90 40;☀️ 76 40 20" },
          { t: "In autumn the leaves come down.", p: "#floor 78;🌳 34 90 40;🍂 66 60 9;🍁 78 76 9;🍂 60 90 8" },
          { t: "Winter, spring, summer and autumn are the four seasons.", p: "❄️ 16 70 18;🌷 39 70 18;☀️ 62 70 18;🍂 85 70 18" }
        ]
      },
      {
        id: "compare", title: "Longer and bigger", sv: "Längre och större", icon: "📏",
        words: [["long", "lång"], ["longer", "längre"], ["short", "kort"], ["wide", "bred"], ["narrow", "smal"], ["strong", "stark"], ["big", "stor"], ["bigger", "större"], ["the biggest", "störst"], ["straight", "rak"], ["bent", "böjd"]],
        frames: [
          { t: "This line is long. That line is longer.", p: "#line 20 40 54 40 2;#line 20 70 88 70 2;#label 12 40 a;#label 12 70 b" },
          { t: "This pencil is shorter than that pencil.", p: "✏️ 26 70 16 r-45;✏️ 66 80 34 r-45" },
          { t: "This street is wide. That street is narrow.", p: "#bar 30 82 34 74 4;#bar 76 82 10 74 4;#label 30 92 wide;#label 76 92 narrow" },
          { t: "He is stronger than his friend.", p: "🏋️ 30 86 36;🧍 74 86 28" },
          { t: "This box is big. This one is bigger. This one is the biggest.", p: "#floor 84;📦 16 92 14;📦 42 92 22;📦 76 92 34" },
          { t: "This line is straight. That line is bent.", p: "#line 10 50 42 50 2;#wave 56 50 92;#label 26 74 straight;#label 74 74 bent" },
          { t: "The cat is smaller than the dog.", p: "#floor 80;🐈 26 90 18;🐕 68 92 38" }
        ]
      },
      {
        id: "making", title: "Making a house", sv: "Bygga ett hus", icon: "🔨",
        words: [["wood", "trä"], ["measure", "mäta"], ["a ruler", "en linjal"], ["cut", "skära, såga"], ["a saw", "en såg"], ["a hammer", "en hammare"], ["a nail", "en spik"], ["a roof", "ett tak"], ["broken", "trasig"], ["ready", "klar, färdig"]],
        frames: [
          { t: "Sam is making a little house from wood.", p: "👦 24 84 30;🪵 70 80 26" },
          { t: "He is measuring the wood.", p: "#tag now;🪵 50 78 34;📏 50 54 30" },
          { t: "He is making a line with a pencil.", p: "#tag now;🪵 50 80 34;#line 30 60 70 60 1;✏️ 72 56 14 r-45" },
          { t: "Now he is cutting the wood with a saw.", p: "#tag now;🪵 44 82 34;🪚 66 60 24 r20" },
          { t: "He is putting in nails with a hammer.", p: "#tag now;🪵 44 82 34;🔨 64 56 22 r-30;📍 50 64 8" },
          { t: "Oh no! The roof is broken.", p: "🏠 50 82 40 o;💥 62 40 16" },
          { t: "He made it stronger. Now the house is ready.", p: "#tag before;🏠 46 82 40;✨ 76 40 14;👦 86 86 20" }
        ]
      },
      {
        id: "sewing", title: "Needle and thread", sv: "Nål och tråd", icon: "🪡",
        words: [["a needle", "en nål"], ["thread", "tråd"], ["a button", "en knapp"], ["scissors", "sax"], ["through", "genom"], ["a coat", "en kappa, en jacka"], ["try again", "försöka igen"]],
        frames: [
          { t: "This is a needle and this is thread.", p: "🪡 32 82 30;🧵 72 82 28" },
          { t: "The thread did not go through the needle. She will try again.", p: "#tag before;🪡 50 82 40;#arrow 18 40 40 30 d" },
          { t: "Now the thread is going through the eye of the needle.", p: "#tag now;🪡 50 82 40;#ring 36 32 8" },
          { t: "She is putting a button on her coat.", p: "#tag now;🧥 40 86 40;🔘 54 50 8;🪡 72 54 14" },
          { t: "She is cutting the thread with scissors.", p: "#tag now;🧵 32 80 24;✂️ 68 66 22" },
          { t: "Now the button is on the coat.", p: "🧥 50 86 44;#ring 56 52 8" }
        ]
      },
      {
        id: "senses", title: "Our senses", sv: "Våra sinnen", icon: "👂",
        words: [["see", "se"], ["hear", "höra"], ["smell", "lukta"], ["taste", "smaka"], ["touch", "röra vid, känna"], ["a sense", "ett sinne"], ["a tongue", "en tunga"], ["salt", "salt"], ["sugar", "socker"], ["listen", "lyssna"]],
        frames: [
          { t: "We see with our eyes.", p: "👀 34 70 30;🌈 76 70 22" },
          { t: "We hear with our ears.", p: "👂 34 82 30;🎵 70 50 14;🎶 84 70 12" },
          { t: "We smell with our nose.", p: "👃 34 82 30;🌹 74 80 22" },
          { t: "We taste with our tongue. Is it salt or sugar?", p: "👅 30 76 28;🧂 68 80 16;🍬 86 78 12" },
          { t: "We touch things with our fingers.", p: "👆 36 82 30;🧸 72 82 24" },
          { t: "She is listening to music.", p: "#tag now;👧 40 86 34;🎧 40 50 22;🎵 76 50 12" },
          { t: "Seeing, hearing, smelling, tasting and touching are our five senses.", p: "👀 12 66 14;👂 31 66 14;👃 50 66 14;👅 69 66 14;👆 88 66 14;#card 50 86 4 5_senses" }
        ]
      },
      {
        id: "work", title: "Work", sv: "Arbete", icon: "🧑‍🌾",
        words: [["work", "arbete; arbeta"], ["a farmer", "en bonde"], ["a shop", "en affär"], ["a shopkeeper", "en handlare"], ["a cook", "en kock"], ["a doctor", "en läkare"], ["a hospital", "ett sjukhus"], ["a bank", "en bank"]],
        frames: [
          { t: "What work does he do? He is a farmer.", p: "#floor 78;🧑‍🌾 28 90 32;🚜 72 90 30" },
          { t: "She keeps a shop. She is a shopkeeper.", p: "🏪 30 80 34;👩‍💼 72 84 30" },
          { t: "He is a cook. He is making food.", p: "🧑‍🍳 32 86 34;🍲 74 80 22" },
          { t: "She is a doctor. She works in a hospital.", p: "👩‍⚕️ 30 86 32;🏥 72 82 32" },
          { t: "He is a teacher. He works at a school.", p: "🧑‍🏫 30 86 32;🏫 72 82 32" },
          { t: "She keeps her money in a bank.", p: "👩 22 84 28;💷 46 50 12;#arrow 40 40 60 40;🏦 76 82 32" },
          { t: "What work will you do?", p: "👧 30 86 34;#bubble 66 34 ?;👩‍⚕️ 62 70 12;🧑‍🍳 76 70 12;🧑‍🌾 90 70 12" }
        ]
      }
    ]
  },
  {
    id: "world", n: 3, title: "Into the World", sv: "Ut i världen", icon: "🌍",
    lead: "Länder och språk, människor och siffror, kroppen och hälsan, naturen, vetenskap och kultur.",
    lessons: [
      {
        id: "who", title: "Who are you?", sv: "Vem är du?", icon: "🙂",
        words: [["a name", "ett namn"], ["come from", "komma från"], ["born", "född"], ["old", "gammal"], ["a brother", "en bror"], ["a sister", "en syster"], ["a student", "en elev, en student"], ["age", "ålder"]],
        frames: [
          { t: "What is your name? My name is Ana.", p: "👩 18 84 26;#bubble 34 30 What_is_your_name?;@ana 80 84 26 ;#label 80 92 Ana" },
          { t: "Where do you come from? I come from Brazil.", p: "@ana 30 86 34 ;🇧🇷 74 70 22;#label 30 94 Ana" },
          { t: "When were you born? I was born in 2012.", p: "👶 28 82 30;#card 72 50 8 2012" },
          { t: "How old are you? I am fourteen.", p: "@ana 30 86 34 ;#card 72 50 9 14;🎂 72 90 14" },
          { t: "Have you got any brothers or sisters? Yes, I have one brother.", p: "@ana 30 82 28 ;@theo 66 82 28 ;#label 88 60 brother" },
          { t: "What do you do? I am a student.", p: "🧑‍🎓 30 86 34;🎒 70 84 20;📚 86 84 14" }
        ]
      },
      {
        id: "countries", title: "Countries and languages", sv: "Länder och språk", icon: "🗺️",
        words: [["a country", "ett land"], ["a language", "ett språk"], ["speak", "tala"], ["Swedish", "svenska; svensk"], ["English", "engelska; engelsk"], ["Japanese", "japanska; japansk"], ["Europe", "Europa"], ["Asia", "Asien"]],
        frames: [
          { t: "This is Sweden. People in Sweden speak Swedish.", p: "🇸🇪 50 80 40" },
          { t: "This girl lives in Japan. She is Japanese.", p: "@yuki 30 86 32 ;🇯🇵 72 74 24" },
          { t: "This boy lives in India. He is Indian.", p: "👦🏽 30 86 32;🇮🇳 72 74 24" },
          { t: "English is spoken in many countries.", p: "🇬🇧 14 66 16;🇺🇸 32 66 16;🇨🇦 50 66 16;🇦🇺 68 66 16;🇮🇪 86 66 16" },
          { t: "Japan, India and China are in Asia.", p: "🌏 50 70 30;🇯🇵 16 90 12;🇮🇳 84 90 12;🇨🇳 50 96 12" },
          { t: "France, Germany and Italy are in Europe.", p: "🌍 50 70 30;🇫🇷 16 90 12;🇩🇪 84 90 12;🇮🇹 50 96 12" },
          { t: "What languages do you speak? I speak Swedish and English.", p: "👧 26 86 30;#bubble 62 30 Hej!_Hello!;🇸🇪 66 74 12;🇬🇧 84 74 12" }
        ]
      },
      {
        id: "numbers", title: "People and numbers", sv: "Människor och siffror", icon: "🏙️",
        words: [["people", "människor"], ["a city", "en stad"], ["a village", "en by"], ["the population", "befolkningen"], ["increase", "öka"], ["a graph", "ett diagram"], ["a hundred", "hundra"], ["a thousand", "tusen"], ["a million", "en miljon"], ["a billion", "en miljard"]],
        frames: [
          { t: "There are many people in a big city.", p: "🏙️ 50 74 32;🧍 14 94 10;🧍‍♀️ 24 94 10;🧍‍♂️ 34 94 10;🧍 44 94 10;🧍‍♀️ 56 94 10;🧍‍♂️ 66 94 10;🧍 76 94 10;🧍‍♀️ 86 94 10" },
          { t: "There are few people in a small village.", p: "#floor 76;🏡 34 86 26;🌳 70 86 20;🧍‍♀️ 54 92 10;🧍‍♂️ 86 92 10" },
          { t: "One hundred, one thousand, one million.", p: "#card 22 50 5 100;#card 50 50 5 1_000;#card 80 50 5 1_000_000" },
          { t: "More than eight billion people live on the earth.", p: "🌍 30 84 36;#card 72 50 5 8_000_000_000" },
          { t: "This graph shows that the population is increasing.", p: "#line 10 90 92 90 1;#line 10 90 10 10 1;#bar 22 90 10 14;#bar 38 90 10 26;#bar 54 90 10 40;#bar 70 90 10 58;#bar 86 90 10 76 2;#arrow 22 70 82 10" },
          { t: "Some cities have more people than some countries.", p: "🏙️ 30 80 34;#card 50 50 7 >;🏝️ 74 80 26" }
        ]
      },
      {
        id: "food", title: "Food and health", sv: "Mat och hälsa", icon: "🥦",
        words: [["food", "mat"], ["need", "behöva"], ["fruit", "frukt"], ["vegetables", "grönsaker"], ["bread", "bröd"], ["flour", "mjöl"], ["grain", "säd, spannmål"], ["hungry", "hungrig"], ["thirsty", "törstig"], ["healthy", "frisk, hälsosam"]],
        frames: [
          { t: "We need food and water to live.", p: "🍞 22 76 22;🥛 50 76 20;💧 78 72 18" },
          { t: "Fruit and vegetables are good for us.", p: "🍎 16 76 16;🍌 34 76 16;🥕 56 76 16;🥦 76 76 16;👍 92 60 10 c" },
          { t: "Bread is made from flour. Flour is made from grain.", p: "🌾 18 74 22;#arrow 30 50 40 50;#card 52 52 4 flour;#arrow 62 50 72 50;🍞 86 72 20" },
          { t: "Too much sugar is bad for our teeth.", p: "🍬 18 72 16;🍭 36 74 18;#arrow 48 50 60 50;🦷 78 76 24 o" },
          { t: "He is hungry. He will eat.", p: "#tag later;😋 30 82 30;🍝 72 80 26" },
          { t: "She is thirsty. She is drinking milk.", p: "#tag now;👩 32 86 32;🥛 70 76 18" },
          { t: "Healthy people eat well, sleep well and move their bodies.", p: "🥗 18 72 20;😴 50 72 20;🏃 82 76 22" }
        ]
      },
      {
        id: "inside", title: "Inside the body", sv: "Inuti kroppen", icon: "🫀",
        words: [["the heart", "hjärtat"], ["blood", "blod"], ["the lungs", "lungorna"], ["breathe", "andas"], ["air", "luft"], ["the pulse", "pulsen"], ["a wrist", "en handled"], ["faster", "snabbare"]],
        frames: [
          { t: "This is the heart. It pumps blood round the body.", p: "🫀 50 80 36;#arrow 78 50 66 86;#arrow 22 86 34 46" },
          { t: "These are the lungs. We breathe with our lungs.", p: "🫁 50 82 40" },
          { t: "We breathe in air and we breathe out air.", p: "😮‍💨 36 82 34;#arrow 62 40 80 40;#arrow 80 64 62 64" },
          { t: "She is taking her pulse at her wrist.", p: "#tag now;✋ 34 70 30 c;#ring 34 92 8;#card 76 44 6 72" },
          { t: "When we run, the heart goes faster.", p: "🏃 28 86 32;#arrow 46 50 58 50;🫀 74 74 22;#card 88 30 4 120" },
          { t: "Smoking is bad for the lungs.", p: "🚭 30 80 30;🫁 72 80 26 o" }
        ]
      },
      {
        id: "ill", title: "Ill and well", sv: "Sjuk och frisk", icon: "🤒",
        words: [["ill", "sjuk"], ["well", "frisk"], ["a bed", "en säng"], ["a temperature", "feber; temperatur"], ["a degree", "en grad"], ["a doctor", "en läkare"], ["a nurse", "en sjuksköterska"], ["medicine", "medicin"], ["a thermometer", "en termometer"]],
        frames: [
          { t: "Sam is ill. He is in bed.", p: "🛏️ 46 90 50;🤒 40 58 18" },
          { t: "He has a temperature. It is thirty-nine degrees.", p: "🌡️ 30 82 30;#card 70 50 8 39_°C" },
          { t: "The doctor is looking at him.", p: "#tag now;🛏️ 36 90 44;🤒 30 60 14;👩‍⚕️ 80 86 30" },
          { t: "He is taking his medicine.", p: "#tag now;🤒 34 82 30;💊 72 70 16" },
          { t: "Now he is well again.", p: "😃 50 86 40;✨ 76 40 12" },
          { t: "This is a hospital. Doctors and nurses work here.", p: "🏥 34 84 38;🧑‍⚕️ 72 86 18;👩‍⚕️ 88 86 18" }
        ]
      },
      {
        id: "nature", title: "Plants and animals", sv: "Växter och djur", icon: "🌱",
        words: [["a seed", "ett frö"], ["grow", "växa"], ["a plant", "en växt"], ["a snake", "en orm"], ["asleep", "sovande"], ["living", "levande"], ["a stone", "en sten"], ["a bee", "ett bi"]],
        frames: [
          { t: "This is a seed. It is in the earth.", p: "#floor 60;🫘 50 80 10;#ring 50 76 6" },
          { t: "With water and sun, the seed is growing.", p: "#tag now;#floor 60;🌱 50 66 18;💧 26 40 10;☀️ 78 30 14" },
          { t: "Now it is a plant with leaves and a flower.", p: "#floor 70;🌻 50 76 44" },
          { t: "A snake has no legs.", p: "#floor 76;🐍 50 90 42" },
          { t: "The boy is asleep.", p: "🛌 46 84 44;💤 78 40 12" },
          { t: "Animals and plants are living things. A stone is not living.", p: "#floor 76;🐕 18 90 22;🌳 46 90 26;🪨 82 90 20;#label 32 96 living;#label 82 96 not_living" },
          { t: "Bees take food from flowers.", p: "🌸 40 82 30;🐝 72 46 14;#arrow 70 56 52 70" }
        ]
      },
      {
        id: "science", title: "Science", sv: "Naturvetenskap", icon: "🔬",
        words: [["a scientist", "en forskare"], ["an experiment", "ett experiment, ett försök"], ["a microscope", "ett mikroskop"], ["boil", "koka"], ["ice", "is"], ["heavy", "tung"], ["light", "lätt"], ["weigh", "väga"], ["a magnet", "en magnet"]],
        frames: [
          { t: "This is a scientist. She is doing an experiment.", p: "#tag now;👩‍🔬 30 86 34;🧪 72 80 22" },
          { t: "She is looking through a microscope.", p: "#tag now;🔬 50 84 40" },
          { t: "Water boils at one hundred degrees.", p: "♨️ 30 80 30;#card 72 50 8 100_°C" },
          { t: "Water is ice at zero degrees.", p: "🧊 30 80 30;#card 72 50 8 0_°C" },
          { t: "A magnet pulls iron things.", p: "🧲 30 76 26;#arrow 64 50 48 50;📎 76 64 12" },
          { t: "The stone is heavy. The feather is light.", p: "⚖️ 50 82 40;🪨 26 50 12;🪶 78 40 12;#label 26 92 heavy;#label 78 92 light" }
        ]
      },
      {
        id: "inventions", title: "Great inventions", sv: "Stora uppfinningar", icon: "💡",
        words: [["fire", "eld"], ["a wheel", "ett hjul"], ["an invention", "en uppfinning"], ["a discovery", "en upptäckt"], ["the past", "det förflutna"], ["the future", "framtiden"], ["a camera", "en kamera"], ["a photograph", "ett fotografi"], ["a computer", "en dator"]],
        frames: [
          { t: "Fire was one of the first great discoveries.", p: "🔥 50 84 40" },
          { t: "The wheel is a great invention.", p: "🛞 34 82 32;🛒 76 82 22" },
          { t: "People wrote on stone. Then they wrote on paper.", p: "🪨 22 76 24;#arrow 38 50 58 50;📜 76 76 24" },
          { t: "Books keep the past for the future.", p: "📚 50 84 36;#label 18 50 past;#label 82 50 future" },
          { t: "A camera takes photographs.", p: "📷 30 78 28;🖼️ 74 78 26" },
          { t: "Today we can learn with computers and the internet.", p: "💻 40 84 36;🌐 80 60 16" }
        ]
      },
      {
        id: "shapes", title: "Shapes and numbers", sv: "Former och tal", icon: "🔺",
        words: [["a square", "en kvadrat"], ["a triangle", "en triangel"], ["a circle", "en cirkel"], ["a rectangle", "en rektangel"], ["a side", "en sida"], ["a centimetre", "en centimeter"], ["plus", "plus"], ["minus, take away", "minus"], ["times", "gånger"]],
        frames: [
          { t: "This is a square. It has four sides.", p: "🟦 50 84 40" },
          { t: "This is a triangle. It has three sides.", p: "🔺 50 84 40" },
          { t: "This is a circle and this is a rectangle.", p: "🔵 28 80 28;#bar 72 72 36 40 0" },
          { t: "This line is ten centimetres long.", p: "📏 50 56 50;#line 15 76 85 76 2;#label 50 88 10_cm" },
          { t: "Two and three make five.", p: "#card 50 50 9 2_+_3_=_5" },
          { t: "Ten take away four is six.", p: "#card 50 50 9 10_−_4_=_6" },
          { t: "Three times four is twelve.", p: "#card 50 50 9 3_×_4_=_12" }
        ]
      },
      {
        id: "money", title: "Buying and selling", sv: "Köpa och sälja", icon: "🛒",
        words: [["buy", "köpa"], ["sell", "sälja"], ["pay", "betala"], ["the change", "växeln"], ["cheap", "billig"], ["expensive", "dyr"], ["trade", "handel; handla"], ["pounds", "pund"], ["kronor", "kronor"]],
        frames: [
          { t: "She is buying apples. She pays two pounds.", p: "#tag now;👩 20 84 28;🍎 52 70 14;🍎 62 70 14;#card 84 50 6 £2" },
          { t: "The shopkeeper is giving her the change.", p: "#tag now;👨‍💼 76 84 28;🪙 44 60 10;#arrow 62 46 50 46;👩 16 84 26" },
          { t: "In Sweden people pay with kronor. In Britain they pay with pounds.", p: "🇸🇪 22 60 18;#card 22 82 5 kr;🇬🇧 76 60 18;#card 76 82 5 £" },
          { t: "This bike is cheap. That car is expensive.", p: "🚲 28 80 28;#card 28 30 5 £100;🚗 74 80 30;#card 74 30 5 £20_000" },
          { t: "Countries trade things with other countries.", p: "🚢 50 70 36;📦 22 86 12;📦 80 86 12;🌍 90 30 10" }
        ]
      },
      {
        id: "culture", title: "Art and culture", sv: "Konst och kultur", icon: "🎭",
        words: [["a museum", "ett museum"], ["art", "konst"], ["draw", "rita"], ["an artist", "en konstnär"], ["a theatre", "en teater"], ["a play", "en pjäs"], ["sing", "sjunga"], ["a library", "ett bibliotek"], ["borrow", "låna"], ["dance", "dansa"]],
        frames: [
          { t: "This is a museum. There are old things in it.", p: "🏛️ 36 84 40;🏺 80 84 18" },
          { t: "She is drawing a picture.", p: "#tag now;👩‍🎨 30 86 34;🖼️ 74 76 24" },
          { t: "They are acting in a play at the theatre.", p: "🎭 50 80 40" },
          { t: "He is singing and she is playing the guitar.", p: "🧑‍🎤 30 86 32;👩 70 86 28;🎸 80 80 16" },
          { t: "This is a library. You can borrow books here.", p: "#sign 50 16 LIBRARY;#shelf 50 50 70;📚 30 50 14;📚 50 50 14;📚 70 50 14;👧 50 98 22" },
          { t: "People are dancing.", p: "💃 34 86 34;🕺 70 86 34" }
        ]
      },
      {
        id: "space", title: "The universe", sv: "Universum", icon: "🪐",
        words: [["the universe", "universum"], ["a planet", "en planet"], ["a star", "en stjärna"], ["hot", "het, varm"], ["a rocket", "en raket"], ["space", "rymden"], ["life", "liv"], ["nobody", "ingen"]],
        frames: [
          { t: "The earth is one of eight planets.", p: "#night;☀️ 12 60 16;🌍 44 56 10;🪐 72 58 14;⭐ 90 20 4;⭐ 30 22 4" },
          { t: "The moon goes round the earth.", p: "#night;🌍 50 72 28;🌙 84 40 10;#arrow 80 22 22 28;⭐ 14 80 4" },
          { t: "The sun is a star. It is very hot.", p: "☀️ 40 84 40;🔥 80 76 16" },
          { t: "At night we see millions of stars.", p: "#night;✨ 20 40 10;⭐ 40 24 6;✨ 60 50 10;⭐ 80 30 6;⭐ 70 80 5;✨ 30 80 8" },
          { t: "People have been to the moon in a rocket.", p: "#night;🚀 30 80 26 r45;🌙 78 52 24" },
          { t: "Is there life on other planets? Nobody knows.", p: "#night;🪐 40 76 34;#card 80 40 8 ?" }
        ]
      }
    ]
  }
];
