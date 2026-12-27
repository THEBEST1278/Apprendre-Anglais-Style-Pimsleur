# Apprendre l'anglais à l'oreille

*English by ear*

Un cours d'**anglais américain** gratuit, qui s'apprend **en écoutant et en parlant, sans avoir à lire au
début**. C'est comme Pimsleur et Anki réunis. Le narrateur parle français ; les voix parlent anglais. Comme
l'anglais ne se dit pas comme il s'écrit, le cours entraîne dès la première semaine **les sons que le
français n'a pas** (le *th*, le *h*, le i court, le r anglais) et **l'accent**, la syllabe forte de chaque mot.

Il est fait à partir de [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) de NewhopeLaw : la même
méthode et le même moteur, avec une appli en français et l'anglais comme langue à apprendre.

## Comment l'utiliser

1. **Chaque jour : Mots.** Touche Commencer. Environ 15 minutes.
2. **Après chaque unité : Parler.** Sa leçon met les mots dans une conversation. Mains libres, de 20 à 30 minutes.
3. **Dès la deuxième semaine : Sons.** Les sons de l'anglais, quelques minutes par jour.
4. **Quelques minutes, quand tu peux : Écouter › Entends l'accent et Sons difficiles.**

La carte **Aujourd'hui** dans Mots dit toujours quoi faire ensuite. Voir [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## La prononciation

- **Un guide de prononciation avec les lettres du français,** la syllabe forte en CAPITALES : *hello* est
  *heu-LOW*, *water* est *WO-teur*, *tomorrow* est *teu-MÂ-row*. *th* est la th de *think*, *dh* celle de *this* ;
  *ii* est le i long, *i* le i court ; le *h* se dit toujours. Il vient du
  [CMU Pronouncing Dictionary](https://github.com/cmusphinx/cmudict), avec `tools/pron.py`.
- **Sons :** 41 cartes en 5 groupes : voyelles longues et courtes, voyelles qui glissent, consonnes, comment les
  mots commencent et finissent (les trois -ed, les trois -s) et les lettres muettes.
- **Sons › Accent :** la syllabe forte, avec une couleur et un dessin pour chaque place ; les mots qui ne changent
  que par l'accent (*a RE-cord*, *to re-CORD* ; *thir-TEEN*, *THIR-ty*).
- **Écouter › Entends l'accent** et **Sons difficiles :** des paires comme *sheep / ship*, *hair / air*, *three / tree*.
- **Touche n'importe quel mot** dans le texte qui s'allume : sa carte montre ses syllabes, comment il se dit et ce
  qu'il veut dire.

## La méthode

- **Mots** : des cartes audio avec répétition espacée. Chaque phrase a deux cartes : *Qu'est-ce que ça veut dire ?*
  (anglais → français) et *Comment dit-on… ?* (français → anglais).
- **Parler** : une leçon de style Pimsleur par unité, autour d'une conversation entre David et Sarah
  ([app/dialogues.js](app/dialogues.js)).
- **Chansons :** un chant de l'accent écrit pour le cours, *Twinkle, Twinkle, Little Star* (1806), *Row, Row, Row
  Your Boat* (1852), *Amazing Grace* (1779) et le Psaume 23 dans la Bible King James (1611).
- **Familles de mots :** *help*, *helpful*, *helpless*, et d'autres.

### Les voix

Les voix sont les voix neuronales de Microsoft en anglais américain, Andrew (ici David) et Ava (Sarah), faites avec
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). Le narrateur français est la voix du
navigateur. Les enregistrements d'un locuteur natif remplacent les voix de synthèse phrase par phrase : ils se font
dans [record.html](record.html), voir [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## État

- **A1, unités 1 à 30** et **A2, unités 31 à 36** : 508 phrases, 36 conversations, des phrases nouvelles à écouter
  en 36 groupes, 5 chansons.
- Chaque phrase doit être relue par un locuteur natif : [docs/REVIEW.md](docs/REVIEW.md).

## Comment c'est organisé

```
index.html              l'appli
app/lang.js             ce que le moteur doit savoir de l'anglais : voix, guide de prononciation, syllabes
app/pron.js             le guide de prononciation de chaque mot (tools/pron.py)
app/course.js           le cours : unités et phrases  ← on ajoute ici
app/dialogues.js        une conversation par unité
app/lexicon.js          le sens de chaque mot, pour la carte du mot
app/letters.js          les sons, pour l'onglet Sons
app/tones.js            le tableau de l'accent, les paires d'accent et de sons
app/drills.js           les phrases nouvelles pour Écouter
app/texts.js            short texts to read, with questions (Letters › Read)
app/etymology.js        d'où viennent les mots, et les familles
app/songs.js            les chansons
app/app.js              le moteur (du cours de thaï), en français
audio/male, audio/female    les voix de synthèse (tools/generate_audio.py)
audio/native            les enregistrements d'un locuteur natif (tools/add_native.py)
worker/                 la synchronisation entre appareils (un Cloudflare Worker)
```

### Ajouter des phrases

Ajoute un élément à une unité de `app/course.js`. Les notes sont en français ; ce qui est entre [crochets] est dit
par la voix anglaise :

```js
I('want-tea', 'un thé, s\'il vous plaît', 'A tea, please.', 'Le ii long de [tea].'),
```

Et ensuite :

```sh
pip install edge-tts cmudict pyphen
python3 tools/pron.py               # le guide de prononciation des mots nouveaux
node tools/check_course.js          # les erreurs : mots sans guide, doublons, mots sans sens
python3 tools/generate_audio.py     # les voix pour chaque phrase nouvelle
node tools/recording_list.js        # les listes à enregistrer
sh tools/bump.sh                    # nouvelle version, pour que les applis installées se mettent à jour
```

## Paquet Anki

Tout le cours (sauf les chansons) est aussi un paquet Anki, avec les mêmes enregistrements.
`.github/workflows/anki.yml` le refait chaque fois que le cours ou ses audios changent et le joint à la
[version anki](../../releases/tag/anki) ; l'onglet Aide a le lien. Pour le faire toi-même :
`pip install genanki && python tools/make_anki.py`.

## Publier

L'appli, ce sont des fichiers statiques : rien à compiler. Avec **GitHub Pages** : **Settings › Pages**, **Deploy from
a branch**, branche `main`, dossier `/ (root)`. La synchronisation passe par un Cloudflare Worker (`worker/`), à
l'adresse `syncUrl` de `app/lang.js`.

## Licence

CC BY-SA 4.0, comme le cours de thaï dont il vient. Voir [LICENSE](LICENSE). Le guide de prononciation vient du CMU
Pronouncing Dictionary (licence BSD à deux clauses, Carnegie Mellon University).
