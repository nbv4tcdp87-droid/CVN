// Figures: width, height and size of the face, in pixels, and how far down the chin comes (or the beard), as a part of the height
window.FIGS = {"aug-boy": [429, 596, 236, 0.71], "aug-youth": [449, 651, 236, 0.71], "aug-young": [414, 649, 236, 0.72], "aug-man": [460, 683, 236, 0.79], "aug-bishop": [434, 673, 236, 0.81], "aug-old": [416, 620, 236, 0.7], "monica-young": [455, 833, 236, 0.5], "monica": [434, 691, 236, 0.73], "her": [479, 673, 236, 0.62], "alypius": [467, 651, 236, 0.64], "nebridius": [486, 744, 236, 0.6], "friend": [440, 944, 236, 0.5], "patricius": [338, 459, 236, 0.78], "master": [395, 598, 236, 0.6], "faustus": [483, 714, 236, 0.62], "valerius": [541, 809, 236, 0.57], "beggar": [432, 681, 236, 0.69], "ponticianus": [372, 651, 236, 0.77], "simplicianus": [506, 759, 236, 0.54], "possidius": [369, 640, 236, 0.69], "licentius": [359, 638, 236, 0.61], "wrecker": [353, 591, 236, 0.63], "notary": [453, 697, 236, 0.6], "adeodatus": [548, 781, 236, 0.47], "captive": [463, 747, 236, 0.59], "ambrose": [748, 732, 236, 0.44]};
// The music that belongs to each picture, where the script doesn't name another
window.MUSIC = {"rembrandt": "magne", "thagaste": "village", "spinning": "village", "steen": "aeterne", "juno": "seikilos", "sickchild": "village", "arch": "village", "evening": "village", "pears": "pears", "carthage": "carthage", "theatre": "theatre", "house": "carthage", "courtyard": "her", "reading": "quemadmodum", "ports": "carthage", "forum": "road", "isle": "grief", "aqueduct": "road", "sunset": "carthage", "moonlight": "nightsea", "iphigenia": "profundis", "rome": "carthage", "narni": "road", "theodosius": "redemptor", "ambrose": "redemptor", "wave": "profundis", "court": "court", "arches": "village", "villa": "her", "ariadne": "her", "light": "quemadmodum", "basilica": "aeterne", "sahara": "media", "robert": "garden", "murillo": "gustate", "como": "gustate", "feast": "gustate", "maillart": "sicut", "ostia": "aeterne", "scheffer": "sea", "tristan": "nightsea", "monk": "creator", "memory": "memory", "capebon": "lux", "champaigne": "magne", "destruction": "superflumina", "magnasco": "lux", "harbour": "nightsea", "desolation": "media", "coello": "exitu", "lateran": "magne", "hippo": "magne"};
window.GAINS = {"seikilos": 1, "village": 1, "pears": 1, "carthage": 1, "theatre": 1, "grief": 1, "her": 1, "nightsea": 1, "court": 1, "garden": 1, "sea": 1, "memory": 1, "road": 1, "magne": 1, "creator": 1, "redemptor": 1, "aeterne": 1, "splendor": 1, "sicut": 1, "tedeum": 1, "miserere": 1, "profundis": 1, "superflumina": 1, "quemadmodum": 1, "gustate": 1, "ubi": 1, "lux": 1, "seminant": 1, "exitu": 1, "media": 1};
// id, title, by whom, where it plays, note
window.TUNES = [
["magne", "Magne Pater Augustine", "chant", "The title page, and \"Late have I loved you\"", "\"Great father Augustine\": the hymn for his own feast, 28 August."],
["village", "The village", "Written for this game", "Thagaste", ""],
["aeterne", "Aeterne rerum conditor", "chant", "School, the basilica, and the ports", "\"Eternal maker of the world\": Ambrose's hymn for cockcrow. Augustine quotes it in his Retractations."],
["seikilos", "The song of Seikilos", "a Greek gravestone, 1st or 2nd century", "The day he did Juno", "The oldest piece of music in the world that has come down to us whole, words and tune. It was cut on a stone that a man called Seikilos put up, perhaps to his wife. It says that life is short."],
["pears", "The pears", "Written for this game", "In front of a tree", ""],
["carthage", "Carthage", "Written for this game", "Carthage, and Rome", ""],
["theatre", "The theatre", "Written for this game", "The theatre", ""],
["her", "Her", "Written for this game", "The courtyard", ""],
["quemadmodum", "Quemadmodum desiderat cervus", "chant", "The Hortensius, and the Platonists", "\"As the deer longs for the springs of water.\""],
["seminant", "Qui seminant in lacrimis", "chant", "The dream of the rule", "\"They that sow in tears shall reap in joy.\""],
["road", "The road", "Written for this game", "Aqueducts, forums and Ponticianus", ""],
["grief", "Half my soul", "Written for this game", "The town without his friend", ""],
["nightsea", "The sea at night", "Written for this game", "The harbour at Carthage", ""],
["profundis", "De profundis", "chant", "Monica on the shore", "\"Out of the depths I have cried to you, Lord.\""],
["redemptor", "Veni redemptor gentium", "chant", "Ambrose's church", "\"Come, redeemer of the nations\": Ambrose's hymn for Christmas."],
["court", "The palace", "Written for this game", "The speech", ""],
["ubi", "Ubi caritas", "chant", "Friends, and the brothers at Thagaste", "\"Where charity and love are, God is there.\""],
["splendor", "Splendor paternae gloriae", "chant", "The garden, afterwards", "\"Splendour of the Father's glory\": Ambrose's hymn for the morning."],
["garden", "The garden", "Written for this game", "The garden in Milan", ""],
["gustate", "Gustate et videte", "chant", "Cassiciacum", "\"Taste and see that the Lord is sweet.\""],
["sicut", "Sicut cervus", "chant", "The baptism", "\"As the deer longs\": sung on the way to the font on Easter Eve."],
["tedeum", "Te Deum", "chant", "The baptism, afterwards", "\"We praise you, God.\""],
["sea", "The window", "Written for this game", "Ostia", ""],
["exitu", "In exitu Israel", "chant", "Two funerals", "\"When Israel went out of Egypt.\""],
["creator", "Deus creator omnium", "chant", "The hymn he remembers, and the last scenes", "\"God, maker of all things\": Ambrose's hymn for the evening. Monica quotes its last line on the third day of the talk."],
["memory", "The palace of memory", "Written for this game", "The palace", "It borrows a little from Seikilos, and a little from her."],
["lux", "O lux beata Trinitas", "chant", "The questions, and the beach", "\"Trinity, blessed light\": a hymn for the evening, long thought to be by Ambrose."],
["superflumina", "Super flumina Babylonis", "chant", "The news from Rome", "\"By the rivers of Babylon we sat and wept.\""],
["media", "Media vita", "chant", "The desert, and the siege", "\"In the middle of life we are in death.\""],
["miserere", "Miserere", "chant", "The last ten days", "\"Have mercy on me, God.\" It is one of the psalms he had put up on the wall."],
];
