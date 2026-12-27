// What each word the voices say means, for the word card (tap a word in the lit text). One line per word:
//   word|meaning|words of the French meanings that translate it in the course (to light them)|note
// Keys are words as the voices say them (app/lang.js: wordKey); each also works with a capital (Monday, New York).
// tools/check_course.js warns about any word without a meaning.
window.LEXICON = (() => {
const T = `
I|je, moi|
I'd|je voudrais (I would)|
I'll|je vais (faire) : le futur, I will|
I'm|je suis|
I've|j'ai (I have)|
a|un, une|une,un
about|au sujet de, sur ; environ|environ
above|au-dessus de|dessus
accident|un accident|un accident,accident
ache|une douleur, mal|
across|de l'autre côté|de l'autre côté,autre,côté
address|l'adresse|adresse
after|après|après
afternoon|l'après-midi|après-midi,après,midi
ago|il y a (du temps)|il y a
agree|être d'accord|accord
air|l'air|
airport|l'aéroport|aéroport
all|tout, tous|tout
allergic|allergique|allergique
almost|presque|presque
also|aussi, également|également,aussi
am|suis (je)|suis
amazing|incroyable, étonnant|étonnante
amen|amen|amen
american|américain|
an|un, une (devant une voyelle)|un
and|et|et
angeles|(Los) Angeles|angeles
angry|en colère, fâché|en colère,colère
anna|Anna|anna
another|un autre, une autre|une autre,autre
any|quelque, n'importe quel|
anything|quelque chose, n'importe quoi|chose
anyway|bref, de toute façon|bref
apple|une pomme|
apply|postuler|postuler
appointment|un rendez-vous|un rendez-vous,rendez,vous
are|es, êtes, sommes, sont|es
as|aussi, comme|aussi
at|à, dans|dans,à
ate|mangeai, a mangé (passé de eat)|mangé
austria|l'Autriche|
away|loin, à une distance de|
awesome|génial|génial
baby|un bébé|
back|en arrière, de retour ; le dos|retourner
bad|mauvais, dommage|dommage
bag|un sac|un sac,sac
banana|une banane|
bank|la banque|la banque,banque
bat|une chauve-souris|
bath|le bain|
bathroom|les toilettes, la salle de bains|les toilettes,toilettes
battery|la batterie|batterie
be|être|
beach|la plage|la plage,plage
beans|des haricots|des haricots,haricots
beautiful|beau, belle|belle,beau
beauty|la beauté|
because|parce que|parce que,parce
become|devenir|
bed|le lit ; se coucher|se coucher,coucher
bedroom|la chambre|la chambre,chambre
beef|du bœuf|du bœuf,bœuf
been|été|
before|avant|avant
believe|croire, crois|crois
berlin|Berlin|
beside|à côté de|
best|le meilleur|le meilleur,meilleur
better|mieux, meilleur|meilleur,mieux
bible|la Bible|la bible,bible
big|grand, gros|grande,grand,gros
bigger|plus grand|plus grand,grande,grand
biggest|le plus grand|grande
bill|l'addition (en Angleterre)|
birthday|l'anniversaire|
black|noir|
bless|bénir, bénisse|bénisse
blessed|béni|bénie,béni
blind|aveugle|aveugle
blocks|des pâtés de maisons, rues|rues
boat|une barque, un bateau|une barque,un bateau,barque,bateau
book|un livre|un livre,livre
bookstore|une librairie|
bored|qui s'ennuie|ennuie
boring|ennuyeux|
boss|le chef, la chef|chef
boy|un garçon|
boyfriend|le petit ami|
brazil|le Brésil|
brazilian|brésilien|
bread|le pain|pain
break|rompre, casser|
breakfast|le petit déjeuner|le petit déjeuner,déjeuner,petit
broken|cassé, en panne|en panne,cassé,panne
brother|le frère|frère
bus|le bus|le bus,bus
buses|des bus|
business|les affaires|affaires
busy|occupé|occupée,occupé
but|mais|maison,mais
buy|acheter|acheté
by|par, en|par,en
bye|salut, ciao|salut,ciao
cake|un gâteau|
call|appeler ; un appel|appeler,appelez,appelle
called|a appelé|
calling|en train d'appeler|
can|pouvoir ; peux, pouvez|pouvez,peux
can't|ne peux pas|ne peux pas,peux
canada|le Canada|
car|la voiture|la voiture,voiture
card|une carte|carte
care|le soin ; se soucier|
careful|prudent, attention|attention
careless|négligent|
cash|des espèces|espèces
cat|un chat|
cats|des chats|
cell|la cellule ; cell phone, le portable|
cents|des cents|cents
chair|une chaise|
change|la monnaie ; changer|la monnaie,monnaie
cheap|bon marché|bon marché,marché
cheaper|moins cher|moins cher,moins,cher
check|l'addition (au restaurant) ; vérifier|addition
checkout|le départ (de l'hôtel)|
chef|un chef cuisinier|
chicago|Chicago|chicago
chicken|le poulet|le poulet,poulet
chill|se détendre|
chip|une chips, une puce|
choke|s'étouffer|
christmas|Noël|noël
church|l'église|église
city|la ville|la ville,ville
classroom|la salle de classe|
clean|nettoyer, ménage ; propre|ménage
climb|grimper|
clock|l'horloge|
closed|fermé|fermé
cloudy|nuageux|nuageux
coffee|le café|le café,café
coffees|des cafés|cafés
cold|froid ; un rhume|un rhume,froid,rhume
color|la couleur|couleur
come|venir, entre|entrer,entre
coming|en train de venir, arrive|arrives,arrive
computer|l'ordinateur|
conditioning|(air) climatisé, climatisation|climatisation
congratulations|félicitations|félicitations
construction|le bâtiment, la construction|le bâtiment,bâtiment
cook|cuisiner|cuisiner
cooking|en train de cuisiner|
cool|cool ; frais|cool
corner|le coin|coin
could|pourrais|
course|le cours ; of course, bien sûr|bien sûr,bien
coworker|le collègue|collègue
cup|une tasse|
cut|couper|
dad|papa|papa
daily|quotidien|
dance|danser|danser
daughter|la fille|fille
david|David|david
day|le jour, la journée|journée,jours,jour
days|les jours|jours
deep|profond|
degrees|degrés|degrés
delayed|retardé|retardé
delicious|délicieux|délicieuse,délicieux
depends|dépend|dépend
desert|le désert|
dessert|le dessert|
diamond|un diamant|un diamant,diamant
did|fis, a fait (passé de do) ; dans les questions, il ne se traduit pas|
didn't|ne … pas (au passé)|
different|différent|différent
difficult|difficile|difficile
dinner|le dîner|le dîner,dîner
do|faire ; dans les questions, il ne se traduit pas|faire,fais,faites
dock|un quai|
doctor|le médecin|le médecin,médecin
does|fait ; dans les questions, il ne se traduit pas|
doesn't|ne … pas (avec he, she, it)|ne  pas
dog|un chien|
doggy|un toutou|
dogs|des chiens|
doing|en train de faire, fais|fais
dollar|un dollar|un dollar,dollar
dollars|des dollars|dollars
don't|ne … pas|ne  pas
done|fini, fait|fini
down|en bas|
downtown|le centre-ville|le centre-ville,centre,ville
dream|un rêve|un rêve,rêve
drink|boire, buvez|buvez
drive|conduire, voiture|voiture
drugstore|la pharmacie|
dying|en train de mourir|
early|tôt, en avance|en avance,avance,tôt
easter|Pâques|pâques
easy|facile|facile
eat|manger, mange|mange,mangé
eating|en train de manger|en train de manger,manger,train
educate|éduquer|
education|l'éducation|
eight|huit|huit
eighty|quatre-vingts|quatre-vingts,quatre,vingts
elevator|l'ascenseur|ascenseur
eleven|onze|onze
else|d'autre, autre|autre
end|la fin|fin
english|anglais|anglais
evening|le soir|
every|chaque, tous les|tous les,tous
exactly|exactement|exactement
excited|impatient, tout content|
excuse|excuser, excusez|excusez
exit|la sortie|la sortie,sortie
expensive|cher|cher
experience|l'expérience|expérience
eyes|les yeux|
faith|la foi|la foi,foi
family|la famille|famille
far|loin|loin
fast|rapide ; le jeûne|rapide
faster|plus rapide|plus rapide,rapide
favorite|préféré|préféré
feel|sentir ; me sens|me sens,sens
fever|la fièvre|la fièvre,fièvre
fifteen|quinze|quinze
fifty|cinquante|cinquante
fill|remplir|
finally|finalement, enfin|finalement
find|trouver, trouve|trouve
fine|bien|bien
first|d'abord, premier|abord
fish|le poisson|le poisson,poisson
five|cinq|cinq
flight|le vol|vol
flu|la grippe|
food|la nourriture|
fool|un idiot|
football|le football américain|
for|pour, depuis|depuis,pour
forty|quarante|quarante
found|trouvé, retrouvé|retrouvé,trouvé
four|quatre|quatre
fourteen|quatorze|
france|la France|france
free|libre ; gratuit|libre
french|français|français
friday|vendredi|vendredi
friend|un ami|
friendly|aimable|
friends|des amis|amis
friendship|l'amitié|
from|de|de
fruit|les fruits|fruits
full|plein|plein
game|un match, un jeu|un match,match
gas|l'essence|
gate|la porte (d'embarquement)|la porte,porte
gently|doucement|doucement
german|allemand|
germany|l'Allemagne|
get|obtenir, arriver, recevoir|
getting|en train de descendre (getting off)|descends
glass|un verre|un verre,verre
go|aller, va|aller,allez,va
god|Dieu|dieu
going|en train d'aller ; going to, aller faire|aller faire,aller,faire
gonna|going to, dit vite : vais|
good|bon, bonne, bien|bonne,bien,bon
goodbye|au revoir|au revoir,revoir
grace|la grâce|la grâce,grâce
grandparents|les grands-parents|parents,grands
great|super, grand|super
green|vert|verts,vert
grocery|(magasin) d'alimentation|
guitar|la guitare|
had|avais, a eu (passé de have)|avais,eu
hair|les cheveux|
half|demi, la moitié|
hands|les mains|les mains,mains
handy|pratique|
happened|s'est passé|s'est passé,passé
happily|joyeusement|
happiness|le bonheur|
happy|heureux|heureuse,heureux
hat|un chapeau|
hate|détester|
have|avoir, as, avez|avoir,avez,as
he|il|il
he's|il est|il est
head|la tête|la tête,tête
headache|mal de tête, mal à la tête|mal à la tête,mal de tête,tête
hear|entendre, entends|entends
heat|la chaleur|
hello|bonjour, allô|bonjour,allô
help|aide ; aider|aider,aide
helper|un assistant|
helpful|utile, serviable|
helpless|sans défense|
her|elle, la, lui ; son, sa|elle
here|ici, voici|voici,ici
here's|voici|voici
hi|salut, bonjour|bonjour,salut
high|haut|hauteur,haut
hold|tenir ; hold on, un instant|un instant,instant
home|la maison, chez soi|la maison,maison,chez,mais
homework|les devoirs|
hood|(-hood) l'état, l'ensemble|
hope|espérer, espère|espère
hospital|l'hôpital|hôpital
hot|chaud|chaud
hotel|l'hôtel|
hour|une heure|heure
house|la maison|la maison,maison
how|comment, quelle|comment,comme,quel
how's|comment est|
hundred|cent|cent
hungry|qui a faim, faim|faim
hurts|fait mal, mal|mal
husband|le mari|mari
ice|la glace, des glaçons|glace
idea|une idée|une idée,idée
if|si|si
in|dans, en, à|dans,en,à
included|compris|compris
increase|une augmentation ; augmenter|
inform|informer|
information|l'information|
injured|blessé|
insurance|l'assurance|assurance
is|est|est
isn't|n'est pas|
it|il, elle, ça, le|ça,il,elle
it's|c'est, il est, il fait|il fait,il est,c'est,fait
jam|la confiture|
japanese|japonais|
jeep|une jeep|
jet|un avion à réaction|
job|un emploi, un travail|un emploi,emploi
joke|une blague|
just|seulement, juste|seulement
keep|garder, gardez|gardez
key|la clé|la clé,clé
kid|un enfant|
kids|des enfants|des enfants,enfants
kitchen|la cuisine|la cuisine,cuisine
know|savoir, connaître, sais|sais
large|grand|grand
last|dernier, dernière|dernière,dernier
late|tard, en retard|en retard,retard
later|plus tard, à plus|plus tard,à plus,tard
leadeth|dirige, conduit (ancien)|dirige
leaf|une feuille|
learn|apprendre|apprendre
learning|en train d'apprendre|apprends
leave|partir ; laisser|laisser
left|la gauche|gauche
less|moins|moins
let|laisser ; let's, on y va|
let's|allons, on y va|on y va,allons,va
library|la bibliothèque|la bibliothèque,bibliothèque
lie|s'allonger (lie down)|
life|la vie|la vie,vie
light|la lumière|
like|aimer, aime ; comme|comme,aimes,aime
listening|en train d'écouter|écoutes
little|petit ; a little, un peu|un peu,petite,petit,peu
live|habiter, vivre, habite|habite
living|vivant ; living room, le salon|le salon,salon
long|long, longtemps|longtemps
looking|en train de chercher (looking for), regarder|regarde,cherche
looks|a l'air|a l'air,air
lord|le Seigneur|le seigneur,seigneur
los|Los (Angeles)|los
lose|perdre|
lost|perdu|perdue,perdu
lot|beaucoup (a lot)|beaucoup
love|aimer, adorer, adore|adore
luck|la chance|chance
lucky|chanceux|
luggage|les bagages|bagages
lunch|le déjeuner|le déjeuner,déjeuner
m|(a.m., p.m. : du matin, du soir)|
made|fait, a fait (passé de make)|fait
main|principal (Main Street, la grande rue)|
make|faire, fais|fais
maketh|fait (ancien)|fait
man|un homme|
many|beaucoup ; how many, combien|combien
map|la carte, le plan|la carte,carte
married|marié|mariée,marié
martin|Martin|martin
matter|avoir de l'importance|importance
may|pouvoir (permission)|
maybe|peut-être|peut-être,peut
me|moi, me|moi,me
mean|vouloir dire|dire
meat|la viande|viande
medicine|un médicament|médicaments,médicament
medium|moyen|moyen
meet|rencontrer, se voir|se voir,voir
meeting|une réunion|une réunion,réunion
men|des hommes|
menu|la carte, le menu|la carte,carte
merrily|joyeusement|joyeusement
merry|joyeux (Merry Christmas)|joyeux
message|un message|un message,message
mike|Mike|mike
milk|le lait|lait
mind|l'esprit ; never mind, laisse tomber|laisse tomber,laisse,tomber
minute|une minute|une minute,minute
minutes|des minutes|minutes
miss|manquer ; rater|manquer,manques,manque
missed|a raté, manqué|
mistake|une erreur|une erreur,erreur
misunderstand|mal comprendre|
mom|maman|maman
monday|lundi|lundi
moon|la lune|
more|plus|plus
morning|le matin|le matin,matin
morrow|le matin (ancien)|
mother|la mère|
mouse|une souris|
mouth|la bouche|
movies|le cinéma|cinéma
much|beaucoup ; how much, combien|beaucoup,combien
music|la musique|la musique,musique
my|mon, ma, mes|mon,mes,ma
name|le nom, appelle|appelles,appelle,appelez,le nom,nom
narrow|étroit|
near|près|près
need|avoir besoin, besoin|besoin
needed|avait besoin|
neighbor|le voisin|voisin
neighborhood|le quartier|le quartier,quartier
neither|non plus (me neither)|non plus,non
nervous|nerveux|nerveuse,nerveux
never|jamais|
new|nouveau, nouvelle|nouvelle,nouveau,nouvel
next|prochain, prochaine ; à côté (next to)|prochaine,prochain,à côté,côté
nice|agréable, belle, gentil|gentil,belle
night|la nuit, le soir|la nuit,nuit,soir
nights|des nuits|nuits
nine|neuf|neuf
nineteen|dix-neuf|dix-neuf,neuf
ninety|quatre-vingt-dix|quatre-vingt-dix,quatre,vingt
no|non, pas de, sans|pas de,sans,non
noon|midi|midi
not|ne … pas, pas|ne  pas,pas
now|maintenant, en ce moment|en ce moment,maintenant,moment
number|le numéro, le nombre|numéro
nuts|des noix|noix
o'clock|heures (pile)|heures
object|un objet ; s'opposer|
of|de|de
off|éteint ; descendre (getting off)|descends,éteins
office|le bureau|bureau
oh|oh|oh
okay|d'accord, ça va|accord,ça va,va
old|vieux, vieille ; how old, quel âge|quel âge,vieille,vieux,quel
on|sur, à|sur,à
once|une fois ; once upon a time, il était une fois|il était une fois,une fois,était,étais,fois
one|un, une|une,un
open|ouvert ; ouvrir|ouvert
opinion|l'avis, l'opinion|avis
or|ou|ou
out|dehors|
p|(p.m. : de l'après-midi ou du soir)|
parents|les parents (père et mère)|parents
paris|Paris|paris
park|le parc ; se garer|le parc,garer,parc
part|une partie ; part time, temps partiel|temps partiel,partiel,temps
party|une fête|une fête,fête
passport|le passeport|passeport
password|le mot de passe|le mot de passe,passe
past|passé ; après (l'heure)|
pastures|des pâturages|pâturages
pay|payer|payer
peace|la paix|la paix,paix
people|les gens|les gens,gens
permit|un permis ; permettre|
pharmacy|la pharmacie|pharmacie
phone|le téléphone|téléphone
photographer|le photographe|
plan|organiser, prévoir|organiser
plans|des projets|des projets,projets
played|joué|joué
please|s'il vous plaît, s'il te plaît|s'il vous plaît,s'il te plaît,plaît,vous
police|la police|la police,police
port|le port|
portugal|le Portugal|
portuguese|portugais|
post|la poste (post office)|la poste,poste
praise|louer (Dieu)|
pray|prier|prier
prefer|préférer, préfère|préfère
present|un cadeau ; présenter|un cadeau,présenter,présente,cadeau
problem|un problème|un problème,problème
project|un projet ; projeter|
purpose|le but|le but,but
quarter|un quart|quart
question|une question|une question,question
quiet|calme|calme
quite|assez|
rain|pleuvoir ; la pluie|pleuvoir
raining|en train de pleuvoir, pleut|pleut
rains|pleut|pleut
rat|un rat|
read|lire ; lu (au passé, il se dit comme red)|lire,lu
ready|prêt|prêt
really|vraiment, vrai|vraiment,vrai
receipt|le reçu|le reçu,reçu
recipe|une recette|
record|un disque ; enregistrer|enregistrer,enregistre,un disque,disque
red|rouge|rouge
relatives|la famille, les parents éloignés|
repeat|répéter, répète|répéter,répète
reservation|une réservation|une réservation,réservation
rest|se reposer ; le reste|
restaurant|un restaurant|un restaurant,restaurant
restoreth|restaure (ancien)|restaure
restroom|les toilettes (lieu public)|
rice|le riz|riz
right|la droite ; juste, raison|la droite,droite,raison
rise|se lever, monter|
room|une pièce, une chambre|une chambre,chambre
rope|une corde|
rot|pourrir|
round|rond ; round trip, aller-retour|aller-retour,retour,aller
row|ramer|rame
sad|triste|triste
sale|la vente ; on sale, en solde|en solde,solde
same|pareil, même|pareil
sarah|Sarah|sarah
saturday|samedi|samedi
saturn|Saturne|
saved|a sauvé|a sauvé,sauvé
saw|vis, a vu (passé de see)|vu
say|dire, dit|dit
scared|effrayé, peur|peur
schedule|l'horaire, les horaires|les horaires,horaires
schmidt|Schmidt|
school|l'école|école
seat|un siège, assieds-toi|assieds-toi,assieds
see|voir, vois|voir,vois
seven|sept|sept
shall|(futur solennel)|
share|partager|
she|elle|
she's|elle est|elle est
sheep|un mouton|
shepherd|un berger|un berger,berger
ship|un bateau, un navire|
shirt|une chemise|une chemise,chemise
shop|un magasin|
show|montrer|montrer
sick|malade|malade
silva|Silva|
sing|chanter|
single|célibataire|célibataire
sink|un évier|
sip|une gorgée|
sister|la sœur|sœur
sit|s'asseoir|
six|six|six
sixteen|seize|
sixty|soixante|
size|la taille|taille
sky|le ciel|le ciel,ciel
sleeping|en train de dormir, dort|dort
sleepy|qui a sommeil, sommeil|sommeil
slow|lent|lent
slowly|lentement|lentement
small|petit|petite,petit
smaller|plus petit|plus petit,petit
smells|sent (une odeur)|sent
snowing|en train de neiger, neige|neige
so|donc, alors ; si, tellement|alors,donc,si
soccer|le foot|le foot,foot
some|quelques, un peu de|
someday|un jour|un jour,jour
something|quelque chose|quelque chose,quelque,chose
son|le fils|fils
song|une chanson|
soon|bientôt, vite|bientôt,vite
sorry|désolé, pardon|désolé,pardon
soul|l'âme|âme
sound|un son|un son,son
sounds|sonne, a l'air|
soup|la soupe|soupe
spain|l'Espagne|espagne
spanish|espagnol|
speak|parler, parle, parlez|parler,parlez,parle
sports|le sport|le sport,sport
stand|être debout|
star|une étoile|une étoile,étoile
start|commencer, commence|commence
started|a commencé|a commencé,commencé
states|les États|états
station|la station, la gare|la station,station
stay|rester, resterai|resterai
staying|en train de rester, restez|restez
still|calme ; encore|
stolen|volé|volé
stomach|l'estomac, le ventre|
stomachache|mal au ventre|mal au ventre,ventre
stop|l'arrêt|arrêt
store|le magasin|le magasin,magasin
straight|tout droit|tout droit,droit,tout
stream|un ruisseau, le courant|un ruisseau,le courant,ruisseau,courant
street|la rue|la rue,rue
student|étudiant, étudiante|étudiante,étudiant
subway|le métro|le métro,métro
success|le succès|
suddenly|soudain|soudain
sugar|le sucre|sucre
suitcase|la valise|valise
summer|l'été|été
sun|le soleil|
sunday|dimanche|dimanche
sunny|ensoleillé, soleil|soleil
supermarket|le supermarché|le supermarché,supermarché
sure|sûr, bien sûr|bien sûr,bien,sûr
sweet|doux, sucré|sucré,doux
swim|nager|nager
table|une table|une table,table
take|prendre, prends, prenez|prends,prenez,prend
talk|parler|
tall|grand, haut|grand
tank|un réservoir|
taught|a enseigné|
taxi|un taxi|un taxi,taxi
tea|le thé|le thé,thé
teach|enseigner|
teacher|professeur|professeure,professeur
television|la télévision|
tell|dire, raconter, raconte|raconte
ten|dix|dix
texas|le Texas|texas
text|un message, un SMS ; envoyer un message|un message,message,envoie
than|que (plus grand que)|que
thank|remercier ; thank you, merci|merci
thanks|merci|merci
that|ça, ce, cela ; que|que,ça,ce
that's|c'est, ça c'est|ça c'est,c'est
the|le, la, les|les,le,la
then|ensuite, puis|ensuite,puis
there|là ; there is, il y a|il y a,là
there's|il y a|il y a
these|ces, voici|voici
they|ils, elles|
they're|ils sont, elles sont|
thing|une chose|
think|penser, pense, crois|penses,pense,crois
thirsty|qui a soif, soif|soif
thirteen|treize|treize
thirty|trente|trente
this|ce, cette, ceci, voici|cette,voici,ce
thousand|mille|mille
three|trois|trois
thursday|jeudi|jeudi
ticket|un billet|un billet,billet
tickets|des billets|billets
till|jusqu'à|
time|le temps, l'heure, la fois|le temps,la fois,temps,heure,fois
tip|un pourboire|
tired|fatigué|fatiguée,fatigué
to|à, pour, vers|à
today|aujourd'hui|aujourd'hui,aujourd
toilet|les toilettes, la cuvette|
tomorrow|demain|demain
too|aussi ; trop|aussi,trop
total|le total|total
towels|des serviettes|serviettes
town|la ville|
toy|un jouet|
train|le train|le train,train
travel|voyager|voyager
tree|un arbre|
trip|un voyage|voyage
try|essayer|essayer
tuesday|mardi|mardi
turn|tourner, tournez ; turn off, éteindre|tournez,éteins
twelve|douze|douze
twenty|vingt|vingt
twenty-one|vingt et un|
twinkle|briller, brille|brille
two|deux|deux
ugly|laid|laid
umbrella|un parapluie|un parapluie,parapluie
under|sous ; au nom de (under the name)|au nom de,nom
understand|comprendre, comprends|comprends
unhappy|malheureux|
united|unis|unis
up|en haut|haut
upon|sur|
us|nous|
use|utiliser|utiliser
vacate|laisser vide, libérer|
vacation|les vacances|vacances
vegetables|les légumes|légumes
verse|un vers|
very|très|très
vest|un gilet|
vine|une vigne|
visit|rendre visite, visiter|rendre visite,rendre,visite
visiting|en train de rendre visite, visite|visite,rends
waiting|en train d'attendre, attends|attendons,attends
wake|réveiller|
wake-up|réveil (wake-up call), réveiller|réveiller
walk|marcher|
walked|marché|
walking|en train de marcher, à pied|à pied,pied
wallet|le portefeuille|portefeuille
wanna|want to, dit vite|
want|vouloir, veux, voulez|voulez,veux
wanted|voulais|voulais
was|étais, était|étais,était
wash|laver, lave|lave
watch|une montre ; regarder|
water|l'eau, d'eau|eau
waters|les eaux|les eaux,eaux
way|le chemin ; la façon ; on my way, en route|en route,route
we|nous|nous
we're|nous sommes|nous
weather|le temps (qu'il fait)|temps
wednesday|mercredi|mercredi
week|la semaine|la semaine,semaine
weekend|le week-end|le week-end,week
weeks|des semaines|semaines
welcome|bienvenue ; you're welcome, de rien|bienvenue,de rien,rien
well|bien|
went|allai, allé (passé de go)|allée,allés,allé
were|étions, étaient|étions
west|l'ouest|
what|que, quoi, quel|quelle,quoi,quel,que
what's|qu'est-ce que c'est, quel est|quel est,quelle,quels,quel
when|quand|quand
where|où, d'où|où
whether|si (ou non)|
which|quel, lequel|lequel
who|qui|qui
who's|qui est|qui est
why|pourquoi|pourquoi
wide|large|
wife|la femme, l'épouse|femme
wifi|le wifi|le wifi,wifi
will|(le futur : I will, I'll)|
win|gagner|
windy|venteux, vent|vent
wine|le vin|
wing|une aile|
winter|l'hiver|hiver
with|avec|avec
wonder|se demander|demande
word|un mot|
work|travailler, travaille ; le travail|travailler,le travail,travailles,travaille,travail
worked|travaillé|travaillé
worker|un travailleur|
working|en train de travailler ; marche (fonctionne)|travaille,marche
world|le monde|le monde,monde
worried|inquiet|inquiète,inquiet
worry|s'inquiéter, inquiète|inquiète
worse|pire|pire
worst|le pire|le pire,pire
would|(conditionnel : I would like, je voudrais)|
wow|ouah|ouah
wretch|un misérable|un misérable,misérable
write|écrire|
wrong|faux, tort|tort
yam|une igname|
ye|vous (ancien)|
year|un an, l'année|année
years|des années, ans|ans
yes|oui|oui
yesterday|hier|hier
yet|encore, déjà|
york|(New) York|york
you|tu, vous, toi, te|vous,toi,tu,te
you're|tu es, vous êtes|
your|ton, ta, tes, votre|votre,ton,ta
yourself|toi-même|
zero|zéro|zéro
zip|fermer (un zip), une fermeture éclair|
zoo|le zoo|
`;
const out = {};
for (const line of T.trim().split('\n')) {
  const [w, en, match, note] = line.split('|');
  const e = { en, match: match ? match.split(',') : [] };
  if (note) e.note = note;
  out[w] = e;
  const cap = w.charAt(0).toUpperCase() + w.slice(1), low = w.charAt(0).toLowerCase() + w.slice(1);
  if (!out[cap]) out[cap] = e;
  if (!out[low]) out[low] = e;
}
return out;
})();

// Words of the short texts (texts.js).
Object.assign(window.LEXICON, {
  "Boston": { en: "Boston", match: ["boston"] },
  "children": { en: "des enfants", match: ["enfants"] },
  "cafe": { en: "un café (le lieu)", match: ["café"] },
  "café": { en: "un café (le lieu)", match: [] },
  "market": { en: "un marché", match: ["marché"] },
  "eggs": { en: "des œufs", match: ["des œufs"] },
  "kilo": { en: "un kilo", match: ["un kilo"] },
  "tomatoes": { en: "des tomates", match: ["tomates"] },
  "tonight": { en: "ce soir", match: ["ce soir"] },
  "museum": { en: "un musée", match: ["musée"] },
  "dear": { en: "cher, chère ; mon trésor", match: ["mon trésor"] },
  "says": { en: "dit (il, elle)", match: ["dit"] },
  "sleep": { en: "dormir", match: [] },
  "praying": { en: "en train de prier", match: [] },
  "Emma": { en: "Emma (un prénom)", match: ["emma"] },
  "said": { en: "a dit", match: ["a dit"] },
});
