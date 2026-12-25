// New sentences for listening practice: things the learner has never heard, made only of words they know.
// They are not taught anywhere else and not reviewed. One group per unit, opened when its words are learned;
// the sentences of a group are alike on purpose: the wrong answers offered are the meanings of the others.
//   [English, meaning]   (the pronunciation guide comes from app/lang.js at the end of this file)
// node tools/check_course.js checks them too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S('greetings', ['Good evening! How are you?', 'Bonsoir ! Comment ça va ?'], ['Fine, thanks.', 'Bien, merci.'], ['Hi! Bye!', 'Salut ! Ciao !'], ['Good night, Mom.', 'Bonne nuit, maman.']),
  S('getting-by', ['I don\'t speak French.', 'Je ne parle pas français.'], ['Do you understand?', 'Tu comprends ?'], ['Repeat that more slowly.', 'Répète ça plus lentement.'], ['I don\'t know what this is.', 'Je ne sais pas ce que c\'est.']),
  S('numbers', ['I\'m twenty.', 'J\'ai vingt ans.'], ['Three and four is seven.', 'Trois et quatre font sept.'], ['One hundred and one.', 'Cent un.'], ['How many? Five?', 'Combien ? Cinq ?']),
  S('money', ['It\'s ten dollars.', 'C\'est dix dollars.'], ['That\'s very cheap!', 'C\'est vraiment bon marché !'], ['Can I pay in cash?', 'Je peux payer en espèces ?'], ['I don\'t need a bag.', 'Je n\'ai pas besoin de sac.']),
  S('want-have-can', ['I don\'t want coffee.', 'Je ne veux pas de café.'], ['Do you have tea?', 'Vous avez du thé ?'], ['I need water.', 'J\'ai besoin d\'eau.'], ['Can I do it here?', 'Je peux le faire ici ?']),
  S('question-words', ['Where are you going?', 'Tu vas où ?'], ['Who is there?', 'Qui est là ?'], ['Why are you here?', 'Pourquoi tu es ici ?'], ['Where is this from?', 'Ça vient d\'où ?']),
  S('cafe', ['Two coffees, please.', 'Deux cafés, s\'il vous plaît.'], ['Tea with milk.', 'Un thé avec du lait.'], ['A large coffee to go.', 'Un grand café à emporter.'], ['A glass of water, no ice.', 'Un verre d\'eau, sans glace.']),
  S('food', ['I love fish.', 'J\'adore le poisson.'], ['I don\'t eat chicken.', 'Je ne mange pas de poulet.'], ['This soup is delicious!', 'Cette soupe est délicieuse !'], ['Bread, please.', 'Du pain, s\'il vous plaît.']),
  S('market', ['Do you have another size?', 'Vous avez une autre taille ?'], ['Can I see this?', 'Je peux voir ça ?'], ['Where is the store?', 'Où est le magasin ?'], ['I\'ll take two.', 'J\'en prends deux.']),
  S('directions', ['The bank is on the right.', 'La banque est à droite.'], ['Turn left, then go straight.', 'Tournez à gauche, puis allez tout droit.'], ['It\'s very far.', 'C\'est très loin.'], ['The subway is near here.', 'Le métro est près d\'ici.']),
  S('transport', ['I\'m going by bus.', 'J\'y vais en bus.'], ['Two tickets, please.', 'Deux billets, s\'il vous plaît.'], ['Where is the stop?', 'Où est l\'arrêt ?'], ['I need a taxi.', 'J\'ai besoin d\'un taxi.']),
  S('airport', ['I\'m from Paris.', 'Je viens de Paris.'], ['For one week.', 'Pour une semaine.'], ['Where is the exit?', 'Où est la sortie ?'], ['This is my luggage.', 'Voici mes bagages.']),
  S('hotel', ['I don\'t have a key.', 'Je n\'ai pas de clé.'], ['Breakfast is at eight.', 'Le petit déjeuner est à huit heures.'], ['A room for one night.', 'Une chambre pour une nuit.'], ['The wifi doesn\'t work.', 'Le wifi ne marche pas.']),
  S('about-you', ['I live in Texas.', 'J\'habite au Texas.'], ['Are you a student?', 'Tu es {>étudiant|étudiante} ?'], ['I\'m forty.', 'J\'ai quarante ans.'], ['I\'m learning French.', 'J\'apprends le français.']),
  S('family', ['I have a sister.', 'J\'ai une sœur.'], ['My dad is a doctor.', 'Mon papa est médecin.'], ['Is this your son?', 'C\'est ton fils ?'], ['I don\'t have kids.', 'Je n\'ai pas d\'enfants.']),
  S('free-time', ['I love music.', 'J\'adore la musique.'], ['Do you like sports?', 'Tu aimes le sport ?'], ['Let\'s go to the park.', 'Allons au parc.'], ['I\'m busy on Saturday.', 'Samedi, je suis {occupé|occupée}.']),
  S('days', ['See you on Monday.', 'À lundi.'], ['Today is Friday!', 'Aujourd\'hui, c\'est vendredi !'], ['I work every day.', 'Je travaille tous les jours.'], ['Not today. Tomorrow.', 'Pas aujourd\'hui. Demain.']),
  S('telling-time', ['It\'s six thirty.', 'Il est six heures et demie.'], ['At nine in the morning.', 'À neuf heures du matin.'], ['I\'m early!', 'Je suis en avance !'], ['In ten minutes.', 'Dans dix minutes.']),
  S('weather', ['It\'s cold today.', 'Il fait froid aujourd\'hui.'], ['Is it raining?', 'Il pleut ?'], ['It\'s hot in the summer.', 'Il fait chaud en été.'], ['It\'s windy and cloudy.', 'Il y a du vent et c\'est nuageux.']),
  S('feelings', ['Are you tired?', 'Tu es {>fatigué|fatiguée} ?'], ['I\'m very happy today.', 'Je suis très {heureux|heureuse} aujourd\'hui.'], ['Don\'t be sad.', 'Ne sois pas triste.'], ['I miss my mom.', 'Ma maman me manque.']),
  S('health', ['My head hurts.', 'J\'ai mal à la tête.'], ['I need medicine.', 'J\'ai besoin de médicaments.'], ['Where is the doctor?', 'Où est le médecin ?'], ['I don\'t have a fever.', 'Je n\'ai pas de fièvre.']),
  S('phone', ['Call me later.', 'Appelle-moi plus tard.'], ['Who is this?', 'C\'est qui ?'], ['I can\'t hear you, Mom.', 'Je ne t\'entends pas, maman.'], ['Text me your number.', 'Envoie-moi ton numéro.']),
  S('city', ['The school is near the park.', 'L\'école est près du parc.'], ['Is there a bank here?', 'Il y a une banque ici ?'], ['I live downtown.', 'J\'habite au centre-ville.'], ['What street is it on?', 'C\'est dans quelle rue ?']),
  S('faith', ['God bless your family.', 'Que Dieu bénisse ta famille.'], ['I believe in you.', 'Je crois en toi.'], ['We go to church on Sunday.', 'Nous allons à l\'église le dimanche.'], ['Thank God it\'s Friday!', 'Dieu merci, c\'est vendredi !']),
  S('reactions', ['Really? Wow!', 'C\'est vrai ? Ouah !'], ['That\'s great!', 'C\'est super !'], ['Oh no! That\'s too bad.', 'Oh non ! C\'est dommage.'], ['Good luck tomorrow!', 'Bonne chance pour demain !']),
  S('home', ['Come in, please.', 'Entre, s\'il te plaît.'], ['The kitchen is small.', 'La cuisine est petite.'], ['Mom is going to bed.', 'Maman va se coucher.'], ['Turn on the light.', 'Allume la lumière.']),
  S('problems', ['I lost my phone.', 'J\'ai perdu mon téléphone.'], ['My car is broken.', 'Ma voiture est en panne.'], ['Call the doctor!', 'Appelez le médecin !'], ['Something is wrong with the wifi.', 'Il y a un problème avec le wifi.']),
  S('opinions', ['I think so too.', 'Je le pense aussi.'], ['Maybe tomorrow.', 'Peut-être demain.'], ['I prefer coffee.', 'Je préfère le café.'], ['It doesn\'t matter to me.', 'Ça m\'est égal.']),
  S('work', ['I work at a bank.', 'Je travaille dans une banque.'], ['My boss is very nice.', 'Mon chef est très gentil.'], ['I have a meeting at ten.', 'J\'ai une réunion à dix heures.'], ['Do you work on Saturday?', 'Tu travailles samedi ?']),
  S('describing', ['It\'s a new house.', 'C\'est une nouvelle maison.'], ['The city is very old.', 'La ville est très vieille.'], ['It\'s too small.', 'C\'est trop petit.'], ['Small, but beautiful.', 'Petit, mais beau.']),
  S('past', ['Yesterday I read a book.', 'Hier, j\'ai lu un livre.'], ['We were at the park.', 'Nous étions au parc.'], ['It was very cold.', 'Il faisait très froid.'], ['What did you buy?', 'Qu\'est-ce que tu as acheté ?']),
  S('future', ['Tomorrow I\'ll be home.', 'Demain, je serai à la maison.'], ['We\'re going to travel.', 'Nous allons voyager.'], ['I\'m going to learn English.', 'Je vais apprendre l\'anglais.'], ['What are you going to do?', 'Qu\'est-ce que tu vas faire ?']),
  S('doing-now', ['I\'m going to the store now.', 'Je vais au magasin maintenant.'], ['Mom is cooking dinner.', 'Maman prépare le dîner.'], ['What is he doing?', 'Qu\'est-ce qu\'il fait ?'], ['We\'re waiting for the bus.', 'Nous attendons le bus.']),
  S('comparing', ['Tea is cheaper than coffee.', 'Le thé est moins cher que le café.'], ['Today is better than yesterday.', 'Aujourd\'hui, c\'est mieux qu\'hier.'], ['It\'s the biggest city.', 'C\'est la plus grande ville.'], ['I need less.', 'J\'ai besoin de moins.']),
  S('connectors', ['Tea or coffee?', 'Thé ou café ?'], ['I\'m home because it\'s raining.', 'Je suis à la maison parce qu\'il pleut.'], ['Tomorrow, if you can.', 'Demain, si tu peux.'], ['He\'s here too.', 'Il est ici aussi.']),
  S('story', ['One day I went to Chicago.', 'Un jour, je suis {allé|allée} à Chicago.'], ['Then we went to the movies.', 'Ensuite, nous sommes allés au cinéma.'], ['Suddenly it started to rain.', 'Soudain, il a commencé à pleuvoir.'], ['That was a long time ago.', 'C\'était il y a longtemps.']),
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const set of window.SENTENCES) for (const it of set.items) if (!it[1]) it[1] = window.LANG.romanize(it[0]);
})();
