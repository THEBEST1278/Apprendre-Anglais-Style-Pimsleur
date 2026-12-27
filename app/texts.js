// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [anglais, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Des panneaux en ville", kind: "Des panneaux", lines: [
    ["Open", null, "Ouvert"],
    ["Closed today", null, "Fermé aujourd'hui"],
    ["Exit", null, "Sortie"],
    ["Bathroom", null, "Toilettes"],
    ["Pharmacy", null, "Pharmacie"],
  ], questions: [
    ["Quel panneau indique par où sortir ?", 2, 0, 4],
    ["Tu as mal à la tête. Quel panneau cherches-tu ?", 4, 3, 2],
    ["Lequel te dit de revenir demain ?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Sarah se présente", kind: "Une présentation", lines: [
    ["Hello! My name is Sarah.", null, "Bonjour ! Je m'appelle Sarah."],
    ["I live in Boston.", null, "J'habite à Boston."],
    ["I'm thirty, and I'm a teacher.", null, "J'ai trente ans et je suis professeure."],
    ["I'm married, and I have two children.", null, "Je suis mariée et j'ai deux enfants."],
    ["I like music.", null, "J'aime la musique."],
  ], questions: [
    ["Quel âge a Sarah ?", "Trente ans", "Vingt ans", "Cinquante ans"],
    ["Quel est son métier ?", "Elle est professeure", "Elle est médecin", "Elle est étudiante"],
    ["Combien d'enfants a-t-elle ?", "Deux", "Un", "Trois"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "Un ami en retard", kind: "Un message", lines: [
    ["Hi! Sorry, I'm late.", null, "Salut ! Désolé, je suis en retard."],
    ["It's raining a lot.", null, "Il pleut beaucoup."],
    ["I'm on the bus.", null, "Je suis dans le bus."],
    ["I'll be at the cafe in ten minutes.", null, "Je serai au café dans dix minutes."],
    ["I'm very hungry! See you soon!", null, "J'ai très faim ! À bientôt !"],
  ], questions: [
    ["Quel temps fait-il ?", "Il pleut", "Il fait soleil", "Il neige"],
    ["Comment vient ton ami ?", "En bus", "En train", "À pied"],
    ["Où vous retrouvez-vous ?", "Au café", "À la gare", "À l'hôtel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "La liste de courses", kind: "Un mot", lines: [
    ["Please go to the market.", null, "S'il te plaît, va au marché."],
    ["We need bread, milk, and eggs.", null, "Il nous faut du pain, du lait et des œufs."],
    ["And a kilo of tomatoes.", null, "Et un kilo de tomates."],
    ["Don't buy fish. It's too expensive.", null, "N'achète pas de poisson : c'est trop cher."],
    ["Thank you! See you tonight.", null, "Merci ! À ce soir."],
  ], questions: [
    ["Combien de tomates faut-il acheter ?", "Un kilo", "Un demi-kilo", "Deux kilos"],
    ["Qu'est-ce qu'il ne faut pas acheter ?", "Du poisson", "Des œufs", "Du pain"],
    ["Quand allez-vous vous voir ?", "Ce soir", "Demain", "Dimanche"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "Un message de Chicago", kind: "Un message", lines: [
    ["Hi! I'm in Chicago now.", null, "Salut ! Je suis à Chicago maintenant."],
    ["It's my first time here, and it's very beautiful.", null, "C'est ma première fois ici, et c'est très beau."],
    ["Yesterday I went to the museum.", null, "Hier, je suis allée au musée."],
    ["The food is very good, and it's cheap.", null, "La nourriture est très bonne, et c'est bon marché."],
    ["It's going to rain tomorrow, so I'm staying at the hotel.", null, "Demain il va pleuvoir, alors je reste à l'hôtel."],
    ["I miss you!", null, "Tu me manques !"],
  ], questions: [
    ["Qu'a fait ton amie hier ?", "Elle est allée au musée", "Elle est allée au marché", "Elle est allée à la plage"],
    ["Comment est la nourriture ?", "Bonne et pas chère", "Bonne mais chère", "Pas très bonne"],
    ["Pourquoi rester à l'hôtel demain ?", "Il va pleuvoir", "Il va faire trop chaud", "Le musée est fermé"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "Un message de Mamie", kind: "Un message", lines: [
    ["Hello, my dear! How are you today?", null, "Bonjour, mon trésor ! Comment vas-tu aujourd'hui ?"],
    ["Your mom says you have a fever.", null, "Ta maman dit que tu as de la fièvre."],
    ["Drink tea and sleep a lot.", null, "Bois du thé et dors beaucoup."],
    ["Don't go to work tomorrow.", null, "Ne va pas au travail demain."],
    ["I'm praying for you.", null, "Je prie pour toi."],
    ["Get well soon. God bless you!", null, "Guéris vite. Que Dieu te bénisse !"],
  ], questions: [
    ["Que dit Maman ?", "Tu as de la fièvre", "Tu as mal à la tête", "Tu es en retard"],
    ["Que faut-il boire ?", "Du thé", "Du café", "Du lait"],
    ["Que ne faut-il pas faire demain ?", "Aller au travail", "Dormir beaucoup", "Boire du thé"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "Le portefeuille perdu", kind: "Une histoire", lines: [
    ["One day, Emma went to the market.", null, "Un jour, Emma est allée au marché."],
    ["Suddenly she said, \"Where is my wallet?\"", null, "Soudain, elle a dit : « Où est mon portefeuille ? »"],
    ["She was very worried.", null, "Elle était très inquiète."],
    ["A man said, \"Is this your wallet?\"", null, "Un homme a dit : « C'est votre portefeuille ? »"],
    ["\"Yes! Thank you!\" said Emma.", null, "« Oui ! Merci ! » a dit Emma."],
    ["In the end, she was happy. \"Thank God!\"", null, "À la fin, elle était contente. « Dieu merci ! »"],
  ], questions: [
    ["Où est allée Emma ?", "Au marché", "À la banque", "À l'hôtel"],
    ["Que manquait-il ?", "Son portefeuille", "Son téléphone", "Sa clé"],
    ["Qui l'avait ?", "Un homme", "Une amie", "Son mari"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
