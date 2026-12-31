// Figures: width, height and size of the face, in pixels
window.FIGS = {"alencon": [775, 1014, 236, 1, 1], "alencon-old": [1208, 1014, 236, 1, 1], "baudricourt": [628, 806, 236, 1, 1], "beaupere": [810, 1014, 236, 1, 1], "brehal": [874, 1003, 236, 1, 1], "cauchon": [576, 738, 236, 0, 1], "charles": [983, 1014, 236, 1, 1], "dunois": [1049, 1012, 236, 1, 1], "dunois-old": [885, 1014, 236, 1, 1], "english": [1148, 1014, 236, 1, 1], "erard": [699, 927, 236, 1, 1], "estivet": [1171, 1014, 236, 1, 1], "guard": [813, 890, 236, 0, 1], "hauviette": [839, 1014, 236, 1, 1], "hauviette-old": [780, 1014, 236, 0, 1], "isabelle": [665, 838, 236, 1, 1], "isabelle-old": [626, 763, 236, 1, 1], "isabellette": [1186, 1014, 236, 1, 1], "isambart": [836, 919, 236, 1, 1], "isambart-old": [680, 676, 236, 1, 1], "jacques": [865, 738, 236, 1, 1], "joan-arm": [1089, 1014, 236, 0, 0], "joan-cell": [1036, 1014, 236, 1, 0], "joan-girl": [588, 1062, 236, 0, 1], "joan-page": [947, 1014, 236, 1, 0], "joan-red": [1465, 1014, 236, 1, 0], "ladvenu": [694, 919, 236, 1, 1], "ladylux": [761, 826, 236, 1, 1], "lahire": [1114, 1014, 236, 0, 0], "laxart": [754, 973, 236, 1, 0], "loiseleur": [1046, 1014, 236, 1, 1], "louis": [628, 1014, 236, 1, 1], "louis-old": [667, 904, 236, 1, 1], "manchon": [507, 675, 236, 1, 1], "manchon-old": [948, 1014, 236, 0, 1], "massieu": [780, 1014, 236, 1, 1], "metz": [740, 1014, 236, 1, 1], "metz-old": [642, 836, 236, 1, 1], "pasquerel": [855, 1014, 236, 1, 1], "pasquerel-old": [536, 930, 236, 1, 1], "perrin": [619, 781, 236, 1, 1], "perrin-old": [829, 1014, 236, 1, 1], "regnault": [466, 697, 236, 0, 1], "seguin": [663, 1012, 236, 1, 1], "seguin-old": [547, 746, 236, 1, 1], "tremoille": [617, 873, 236, 1, 1], "warwick": [957, 1014, 236, 1, 1]};
// The music that belongs to each picture
window.MUSIC = {"notredame": "paris", "domremy": "home", "flock": "flock", "tree": "tree", "supper": "hearth", "voices": "voices", "bastien": "gardenlight", "eve": "dream", "baudricourt": "castle", "fire": "raid", "refugees": "refugees", "snow": "winter", "vaucouleurs": "town", "leaving": "leaving", "night": "road", "auxerre": "auxerre", "road": "fierbois", "chinon": "court", "kneel": "kneel", "poitiers": "poitiers", "tours": "tours", "banner": "banner", "blois": "blois", "blessing": "blessing", "march": "march", "orleans": "orleans", "street": "entry", "assault": "battle", "tourelles": "ascension", "siege": "tourelles", "vineyard": "vineyard", "field": "field", "charles": "council", "charge": "charge", "patay": "patay", "troyes": "troyes", "reims": "reims", "crowning": "tedeum", "sheep": "sheep", "paris": "defeat", "bourges": "bourges", "ourlady": "lagny", "moonrise": "moonrise", "taken": "sortie", "capture": "capture", "beaurevoir": "tower", "sea": "sea", "cell": "cell", "court": "trial", "saintouen": "libera", "rouen": "rouen", "communion": "viaticum", "clock": "market", "stake": "stake", "seine": "paradisum", "lit": "memory", "study": "study", "procession": "procession", "mini": "saint", "domremy-eve": "compline", "patay-mini": "patay", "taken-mini": "sortie"};
window.GAINS = {"ave": 0.96, "paris": 0.85, "home": 0.69, "flock": 1.1, "tree": 1.01, "compline": 1.07, "hearth": 1.18, "voices": 1.09, "gardenlight": 1.35, "dream": 1.14, "castle": 0.76, "raid": 0.8, "refugees": 0.86, "winter": 0.88, "town": 0.95, "leaving": 0.99, "road": 0.83, "auxerre": 0.89, "fierbois": 0.99, "court": 0.84, "kneel": 1.18, "poitiers": 0.99, "tours": 0.91, "banner": 0.86, "blois": 0.81, "blessing": 0.92, "march": 0.84, "orleans": 0.86, "entry": 0.91, "battle": 0.71, "ascension": 0.78, "tourelles": 0.91, "vineyard": 0.5, "field": 1.01, "tedeum": 0.72, "council": 0.87, "charge": 0.86, "patay": 0.88, "troyes": 1.05, "reims": 0.78, "sheep": 0.99, "defeat": 0.89, "bourges": 1.21, "lagny": 1.05, "moonrise": 0.7, "sortie": 0.83, "capture": 0.77, "tower": 0.94, "sea": 0.84, "cell": 0.94, "trial": 0.79, "libera": 0.74, "rouen": 0.83, "viaticum": 0.82, "market": 0.82, "stake": 0.7, "paradisum": 0.9, "memory": 1.12, "study": 1.15, "procession": 0.73, "saint": 0.95};
// id, title, by whom, where it plays, note
window.TUNES = [
[
"ave",
"Ave maris stella",
"chant",
"The title page, and the last scene",
"\"Hail, star of the sea\": the hymn to Our Lady at Vespers."
],
[
"paris",
"Kyrie, from the Mass Ave regina celorum",
"Guillaume Dufay, about 1470",
"Notre-Dame, 1455",
"Dufay built this Mass on a prayer to Our Lady that he had asked to have sung at his own deathbed."
],
[
"home",
"A round dance",
"Written for this game",
"Domrémy",
""
],
[
"flock",
"Amoureux suy et me vient toute joye",
"Gilles Binchois",
"The meadow",
"\"I am in love, and all joy comes to me.\""
],
[
"tree",
"Resvelons nous, resvelons, amoureux",
"Guillaume Dufay",
"The Fairy Tree",
"\"Let us wake, lovers, and go out early to the May.\" The girls of Domrémy hung their May garlands on the tree."
],
[
"compline",
"Salve Regina",
"chant",
"The church at Domrémy in the evening",
"\"Hail, holy Queen\": in the simple tone, sung to Our Lady after Compline."
],
[
"hearth",
"Bien puist",
"Gilles Binchois",
"The house at supper",
""
],
[
"voices",
"The voices",
"Written for this game",
"The garden, at noon",
""
],
[
"gardenlight",
"En regardant vostre tres doulx maintieng",
"Gilles Binchois",
"The garden, afterwards",
"\"Looking at your most gentle bearing.\""
],
[
"dream",
"Adieu mes tres belles amours",
"Gilles Binchois",
"Domrémy, 1428",
"\"Farewell, my fairest love.\""
],
[
"castle",
"Adyeu, quitte le demeurant",
"Guillaume Dufay",
"Baudricourt's hall",
""
],
[
"raid",
"L'homme armé, with an alarm bell",
"A French song of the fifteenth century",
"The raid",
"\"The armed man must be feared. Everywhere it has been cried that every man should arm himself.\""
],
[
"refugees",
"Ay douloureux disant helas",
"Gilles Binchois",
"The road to Neufchâteau",
"\"Ah, sorrowful, crying alas.\""
],
[
"winter",
"Winter",
"Written for this game",
"The village in January",
""
],
[
"town",
"Amours et qu'as tu en pensé",
"Gilles Binchois",
"Vaucouleurs",
""
],
[
"leaving",
"Adieu mon amoureuse joye",
"Gilles Binchois",
"The gate of Vaucouleurs",
"\"Farewell, my beloved joy.\""
],
[
"road",
"The road by night",
"Written for this game",
"The ride to Chinon",
""
],
[
"auxerre",
"Kyrie, from the Mass Ecce ancilla Domini",
"Guillaume Dufay, 1460s",
"Auxerre cathedral",
"\"Behold the handmaid of the Lord\": Our Lady's answer to the angel."
],
[
"fierbois",
"Depuis le congié que je pris",
"Gilles Binchois",
"The road",
"\"Since I took my leave.\""
],
[
"court",
"An estampie",
"Written for this game",
"Chinon",
""
],
[
"kneel",
"Je ne vis onques la pareille",
"Gilles Binchois, or perhaps Dufay",
"Joan finds the Dauphin",
"\"I never saw her equal.\""
],
[
"poitiers",
"Pange lingua",
"chant",
"Poitiers",
"The hymn that Saint Thomas Aquinas wrote for Corpus Christi, for a room full of theologians."
],
[
"tours",
"Resvellies vous et faites chiere lye",
"Guillaume Dufay, 1423",
"Tours",
"\"Wake up and be merry\": written for a wedding."
],
[
"banner",
"Vexilla Regis",
"chant",
"The banner",
"\"The banners of the King go forward.\" By Venantius Fortunatus, who was bishop of Poitiers."
],
[
"blois",
"Puisque vous estez campieur",
"Guillaume Dufay",
"The camp at Blois",
"\"Since you are a champion\": a mock challenge to a fight."
],
[
"blessing",
"Asperges me",
"chant",
"The blessing of the banner",
"\"You will sprinkle me with hyssop, Lord, and I shall be clean.\""
],
[
"march",
"Veni, creator Spiritus",
"chant",
"The march to Orléans",
"A witness says that the priests walked in front and sang this."
],
[
"orleans",
"Amours, merchi de trestout mon pooir",
"Gilles Binchois",
"Orléans, across the river",
""
],
[
"entry",
"Hic iocundus sumit mundus",
"Guillaume Dufay",
"The streets of Orléans",
"\"Here the glad world takes up\", the song begins."
],
[
"battle",
"The assault",
"Written for this game",
"The forts around Orléans, and Jargeau",
""
],
[
"ascension",
"Viri Galilaei",
"chant",
"Ascension Day",
"\"Men of Galilee, why do you stand looking up to heaven?\" The entrance chant for the feast on which Joan wouldn't fight."
],
[
"tourelles",
"L'homme armé, from the Kyrie of a Mass",
"Guillaume Dufay, about 1460",
"The Tourelles",
"Dufay hid the tune of \"The armed man\" inside a Mass. It is in the lower voices."
],
[
"vineyard",
"De profundis",
"chant",
"The vineyard",
"\"Out of the depths I have cried to you, O Lord.\" Psalm 129, or 130 in some Bibles."
],
[
"field",
"Da pacem, Domine",
"chant",
"The Sunday when nobody fought",
"\"Give peace in our days, O Lord.\""
],
[
"tedeum",
"Te Deum",
"chant",
"Victory, and the crowning at Reims",
"\"We praise you, O God.\""
],
[
"council",
"Belle, vueillez moy vengier",
"Guillaume Dufay",
"The king's council",
"\"Fair one, be so good as to avenge me.\""
],
[
"charge",
"L'homme armé, from the last Kyrie",
"Guillaume Dufay, about 1460",
"The pursuit",
""
],
[
"patay",
"Requiem aeternam",
"chant",
"After Patay",
"\"Eternal rest grant them, O Lord\": the entrance chant of the Mass for the dead."
],
[
"troyes",
"Adieu ces bons vins de Lannoys",
"Guillaume Dufay, 1426",
"Troyes",
"\"Farewell to the good wines of the Laonnois\", the country around Laon."
],
[
"reims",
"Christus vincit",
"chant",
"Reims",
"\"Christ conquers, Christ reigns, Christ commands\": royal acclamations that go back to Charlemagne's time."
],
[
"sheep",
"Adieu ma dulce",
"Gilles Binchois",
"The fields near Crépy",
""
],
[
"defeat",
"Dueil angoisseus",
"Gilles Binchois, words by Christine de Pizan",
"Paris",
"Christine wrote this poem about her own grief. In July 1429 she also wrote the first poem in praise of Joan."
],
[
"bourges",
"Bon jour, bon mois, bon an et bonne estraine",
"Guillaume Dufay",
"Bourges, in the winter",
"\"Good day, good month, good year and a good present\": a song for New Year."
],
[
"lagny",
"Ave regina celorum",
"Guillaume Dufay",
"Lagny",
"\"Hail, Queen of heaven.\""
],
[
"moonrise",
"Victimae paschali laudes",
"chant",
"Melun, in Easter week",
"The sequence for Easter, sung very quietly."
],
[
"sortie",
"L'homme armé, from the Christe",
"Guillaume Dufay, about 1460",
"Compiègne",
""
],
[
"capture",
"Helas mon dueil, a ce cop sui je mort",
"Guillaume Dufay",
"Joan is taken",
"\"Alas, my grief, at this blow I die.\""
],
[
"tower",
"Malheureulx cueur, que vieulx tu faire?",
"Guillaume Dufay",
"Beaurevoir",
"\"Unhappy heart, what do you want to do?\""
],
[
"sea",
"Ave maris stella, in three parts",
"Guillaume Dufay",
"The sea",
"\"Hail, star of the sea.\""
],
[
"cell",
"Comme femme desconfortee",
"Attributed to Gilles Binchois",
"The cell at Rouen",
"\"Like a woman without comfort.\""
],
[
"trial",
"The court",
"Written for this game",
"The trial",
""
],
[
"libera",
"Libera me",
"chant",
"Saint-Ouen",
"\"Deliver me, Lord, from everlasting death.\""
],
[
"rouen",
"Parce, Domine",
"chant",
"The castle courtyard",
"\"Spare your people, Lord.\""
],
[
"viaticum",
"Adoro te devote",
"chant",
"The last Communion",
"\"I adore you devoutly, hidden God.\" Also said to be by Saint Thomas Aquinas."
],
[
"market",
"Dies irae",
"chant",
"The Old Market",
"\"Day of wrath\": from the Mass for the dead."
],
[
"stake",
"Crux fidelis",
"chant",
"The stake",
"\"Faithful cross.\" After this there is only the fire."
],
[
"paradisum",
"In paradisum",
"chant",
"The Seine",
"\"May the angels lead you into paradise.\""
],
[
"memory",
"Amours et souvenir de celle",
"Gilles Binchois",
"The second trial",
"\"Love, and the memory of her.\""
],
[
"study",
"Adieu m'amour, adieu ma joye",
"Guillaume Dufay",
"The notary's room",
""
],
[
"procession",
"Regina caeli",
"chant",
"The procession at Orléans",
"\"Queen of heaven, rejoice\": sung from Easter to Pentecost, and so on 8 May."
],
[
"saint",
"Nuper rosarum flores",
"Guillaume Dufay, 1436",
"The last picture",
"Written for the consecration of Florence cathedral."
]
];
