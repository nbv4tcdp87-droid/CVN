// The script. Read by game.js.
//   name: text          spoken line        name*: text   words that survive in the sources
//   = text              what the bishop writes: it goes into the reader's own book. =* text  his real words
//   {{8.12.29|latin}}   after a line: the place in the Confessions, and the Latin
//   ~ text              a voice that isn't anybody's; ~~ the same, without the light
//   ? prompt            a choice; + option {tags} with its indented lines; "." closes it
//   ?! prompt           a choice that will not be made: + option => what it turns into, then one line
//   ?? who | label | q  a question in the group opened by @trial; "-" when nobody asks it
//   tags: M I V add to memory, understanding, will; key=value is remembered; rec marks what he says he did
window.STORY = String.raw`
@ch pro||A restless heart|Hippo, in Africa, about the year 397
@aug bishop
@bg rembrandt
Night. The bishop of Hippo can't walk, and he can't stand, and he can't sit down.
He has told a friend why, in a letter. It isn't the kind of illness that gets into stained glass.
So he lies on his side and talks, and a young man with a wax tablet writes it down.
@note sore
notary: Shall we go on with the letters, sir?
you: No letters tonight.
The whole town would like to know where you came from. You've been a bishop for a year or so. Some of them remember that you used to belong to a sect. Some of them have heard that there was a woman.
you*: People are so curious to know about somebody else's life, and so slow to mend their own. {{Confessions X.3.3|Curiosum genus ad cognoscendam vitam alienam, desidiosum ad corrigendam suam|a race, curious to know the lives of others, slothful to amend their own}}
notary: Is that the first line?
? It's the sort of thing that would do for a first line. What do you want instead?
+ "Begin with my mother." {M}
  notary: What was her name, sir?
  You open your mouth, and find that you aren't ready to say it. It'll be nine books before you are.
+ "Begin with a question." {I}
  you: Can I ask for you before I know you? Or do I have to know you before I can ask?
  notary: I don't know, sir.
  you: No. It wasn't for you.
+ "Begin with praise." {V rec}
  notary: Whose, sir?
  you: Not mine.
.
You shut your eyes and start talking, not to the notary, and not really to the town. You're talking to somebody who knows all of it already.
=* You are great, Lord, and greatly to be praised. {{Confessions I.1.1|Magnus es, domine, et laudabilis valde|Great art Thou, O Lord, and greatly to be praised}}
=* You made us for yourself, and our heart is restless until it rests in you. {{Confessions I.1.1|Fecisti nos ad te et inquietum est cor nostrum donec requiescat in te|Thou madest us for Thyself, and our heart is restless, until it repose in Thee}}
The stylus stops. The young man is looking at what he has just written.
@note book
notary: Do you want to change that, sir?
you: No. Leave that.
You can't change what you did. It's all in there, forty-three years of it, and it won't move.
What you can change is how you tell it: what you stay with, what you ask about, and what you own up to.
You are Augustine. Start at the beginning.
@fx black

@ch one|I|One and one are two|Thagaste, 354 to 369
@aug boy
@bg thagaste
@amb birds
Thagaste, in the hills of Roman Africa. There are olives and wheat, a forum, a bath-house, and a great many opinions.
The sea's a long way off. You try to imagine it by looking into a cup of water.
@note thagaste
The very beginning you don't remember. Nobody does. You've had to work it out by watching other babies.
you*: I've seen a jealous baby. It couldn't talk yet, and it had gone pale, and it was glaring at the other one at the breast. {{Confessions I.7.11|Vidi ego et expertus sum zelantem parvulum: nondum loquebatur et intuebatur pallidus amaro aspectu conlactaneum suum|Myself have seen and known even a baby envious; it could not speak, yet it turned pale and looked bitterly on its foster-brother}}
@bg spinning
@mus village
Your mother is a Christian. She was brought up to it, and it's gone all the way through her, like the dye in good wool.
monica-young: Keep still.
She makes the sign of the cross on your forehead, and puts a grain of salt on your tongue. You aren't baptised. You've been put down for it.
Your father's a town councillor, with not quite enough land and rather too much temper. He isn't a Christian, and he has no objection to them.
patricius: He's clever, that boy. It's going to cost me money.
@note parents
@hide all
@bg steen
@sfx door
They send you to school when you're about seven. The method is that you all sing it together.
master: Unum et unum?
you*: One and one are two, two and two are four. How I hated that song! {{Confessions I.13.22|Unum et unum duo, duo et duo quattuor, odiosa cantio mihi erat|"One and one, two"; "two and two, four"}}
If you're slow, you're beaten. Grown-up people think it's funny, and that includes your mother and father, who love you.
you*: I was small, but the feeling wasn't small, when I prayed to you that I wouldn't be beaten at school. {{Confessions I.9.14|Rogabam te parvus non parvo affectu, ne in schola vapularem|praying Thee, though small, yet with no small earnestness, that I might not be beaten at school}}
It's the first prayer you can remember. You're beaten anyway.
@note beaten
? Here he comes down the row. You haven't done the lesson. You were playing ball.
+ "I was playing ball, sir." {V ball=own}
  master: Were you. And did you win?
  you: Yes, sir.
  master: Put out your hand.
+ Explain that you were ill. It was your stomach. {I ball=story}
  You do it well. You give it a beginning and a middle. He listens with real interest right up to the end, and then he beats you.
  master: That was very good. You'll go far. Put out the other one.
+ Look straight ahead, and pray. {M ball=pray rec}
  You ask for one thing, as hard as you can. His shadow goes past you, and stops, and comes back.
.
The master lost an argument with another teacher last week, over some point of grammar, and he has been sick with it ever since. You notice that nobody beats him.
@note ball
@hide all
@bg juno
What you love is Virgil. You love it so much that you forget it's a lesson.
you*: What could be sadder than a sad boy with no pity for himself, who was crying for Dido, because she died for love of Aeneas? {{Confessions I.13.21|Quid enim miserius misero non miserante se ipsum et flente Didonis mortem|what more miserable than a miserable being who commiserates not himself}}
? There's time for one more passage before the bell. Which one do you ask for?
+ Dido, dying, with her eyes looking for the light. {M love=dido rec}
  You know how it ends. You cry before he gets there, to save time.
  = I had tears ready for a queen in a poem. I didn't know yet that I'd need them.
+ The wooden horse, and Troy on fire. {V love=horse rec}
  All the boys want the horse. You want it most.
  =* It was the sweetest show there was, and there was nothing in it: a wooden horse full of soldiers, and Troy burning, and Creusa's ghost. {{Confessions I.13.22|Dulcissimum spectaculum vanitatis, equus ligneus plenus armatis et Troiae incendium atque ipsius umbra Creusae|"the wooden horse lined with armed men," and "the burning of Troy," and "Creusa's shade and sad similitude," were the choice spectacle of my vanity}}
+ "Sir, did Aeneas really come to Carthage?" {I love=true rec}
  master: The educated say no. The uneducated say that they've never heard of him.
  It's a good answer. You think about it all the way home: how to spell the name is certain, and whether he was ever there isn't.
  = I found out early that people will beat you for getting the spelling wrong, and not for getting the truth wrong.
.
And then there's Greek. Homer tells a story as well as Virgil does. But you learned your Latin from your nurses, who were joking and playing with you, and Greek was put into you with a stick.
you*: Homer weaves stories like that too, and it's all lovely nonsense, and to me as a boy he was bitter. {{Confessions I.14.23|Mihi tamen amarus erat puero|and is most sweetly vain, yet was he bitter to my boyish taste}}
=* So it's plain enough that for learning these things, free curiosity can do more than frightened necessity. {{Confessions I.14.23|Maiorem habere vim ad discenda ista liberam curiositatem quam meticulosam necessitatem|a free curiosity has more force in our learning these things, than a frightful enforcement}}
@note greek
@bg forum
@mus seikilos
@amb crowd
The day of the speeches. You have to be Juno, in a rage, because she can't keep the Trojans out of Italy. If it's good there'll be clapping. If it isn't, there'll be the stick.
? Everybody's parents have come. You're a goddess. You're also eleven.
+ Roar it. {V juno=roar}
  A dog runs out of the forum. Somebody's grandmother is heard to say, "Oh, very good."
+ Say it quietly, as if it hurt. {M juno=whisper}
  They all lean forward to hear you. You feel them do it. You'll be looking for that feeling for the next twenty years.
+ Argue it. Juno has a case. {I juno=argue}
  By the end there are people on the benches who think that the Trojans should have stayed at home.
.
They clap louder for you than for anybody. Your father looks round to see who's noticed.
=* What was it to me, all that shouting? Wasn't it all just smoke and wind? {{Confessions I.17.27|Nonne ecce illa omnia fumus et ventus|is not all this smoke and wind?}}
@amb off
@hide all
@bg sickchild
@mus village
One day something shuts tight in your chest, and you can't get your breath, and it looks as if you're going to die.
You ask for baptism. You ask so hard that your mother stops crying and starts running about to arrange it.
And then you get better. All at once, as children do. So it's put off.
monica-young: When you're older. When you've stopped falling over.
What she means is that you're bound to get dirty again, and it's a pity to waste the water.
you*: Even now you hear them say it, on every side. Let him alone. Let him do it. He isn't baptised yet. {{Confessions I.11.18|Sine illum, faciat: nondum enim baptizatus est|"Let him alone, let him do as he will, for he is not yet baptised?"}}
Nobody says of a sick man: let him have a few more wounds, he isn't cured yet.
@note deferred
? The notary has caught up with you. How will you leave it?
+ "I was ready. They weren't." {V}
  = I knew what I needed when I was a child, for about an hour.
+ "She did what she thought was best." {M}
  = She could see the waves coming, my mother, and she thought it better to risk the clay than the finished statue.
+ "Who was it better for?" {I}
  = I'd like to know, Lord, why it was good for me that the reins were let go. I ask because I still hear it said.
.
@fx black

@ch two|II|The pear tree|Thagaste, 370
@aug youth
@bg arch
You're sixteen. You have been away at school in Madauros, and now the money's run out. So you're at home for a year, with nothing to do, while your father looks for more.
patricius: Carthage. The best teachers in Africa. There are men in this town with three times my land who aren't doing it for their sons.
Everybody tells him how splendid he is. Nobody asks what you're turning into meanwhile.
you*: As long as I was a cultivated speaker. Or a desert, rather, that you hadn't cultivated. {{Confessions II.3.5|Dummodo essem disertus, vel desertus potius a cultura tua}}
In Latin that's one letter: disertus, desertus.
@note disertus
@hide patricius
Your mother takes you aside and gives you some advice about women. She's very worried, and very plain.
you*: They seemed to me like an old wife's warnings, and I'd have blushed to follow them. {{Confessions II.3.7|Qui mihi monitus muliebres videbantur, quibus obtemperare erubescerem|These seemed to me womanish advices, which I should blush to obey}}
Now you think they came from somebody else, and she was only carrying them.
@hide all
@bg evening
@amb crickets
In the evenings you go about with the others. They sit on a wall, telling each other what they've done, and the worse it is, the better they like it.
? It's your turn. They're all looking at you.
+ Make something up. {V boast=lie rec}
  You make up something dreadful. It's rather well constructed.
  =* I used to pretend I'd done what I hadn't done, so as not to look the more contemptible for being the more innocent. {{Confessions II.3.7|Fingebam me fecisse quod non feceram|I would say that I had done what I had not done, that I might not seem contemptible in proportion as I was innocent}}
+ "Nothing. I haven't done anything." {I boast=truth}
  There's a silence, and then they laugh until one of them falls off the wall. You laugh too. You make up your mind to have something to tell them next time.
  = I told them the truth once, and I was ashamed of it.
+ Ask somebody else to tell his again. {M boast=again}
  He tells it again. It has got worse since Tuesday.
  = I learned to like the sound of it before I liked the thing.
.
@hide all
@bg pears
There was a pear tree near your vineyard, loaded with fruit.
you*: It wasn't tempting, either for its looks or its taste. {{Confessions II.4.9|Nec forma nec sapore inlecebrosis|tempting neither for colour nor taste}}
You've been playing in the threshing yards, all of you, until long after you should have been in bed. It's the dead of night. Somebody says it, or nobody does.
You shake the tree. It comes down in the dark all round you like hail.
You carry off as much as you can hold, and that's a great deal, between seven of you. You take a bite or two. You have better ones at home.
Then you throw the rest to the pigs.
@pause 500
That's all of it. Nobody was hurt. It took perhaps half an hour.
@amb off
@hide all
@aug bishop
@bg rembrandt
@mus pears
The notary waits with his stylus in the air.
notary: It was only pears, sir.
@bg picking
You've told him by now about lies, and you're going to tell him about lust. You go through those at a good pace. And here you've stopped, in front of a tree.
you: Then why did I do it?
:why
? Why did you do it?
+ "I was hungry." {if:!w1 w1=1 n=1}
  You had better pears at home. And you gave these to the pigs.
  notary: I'll cross it out, sir.
  @goto why
+ "They were beautiful." {if:!w2 w2=1 n=1}
  They weren't. You've just said that they weren't.
  notary: I could put, "fairly nice".
  @goto why
+ "Somebody dared me." {if:!w3 w3=1 n=1}
  Nobody had to. That's what frightens you.
  you*: Somebody says, let's go, let's do it, and you're ashamed not to be shameless. {{Confessions II.9.17|Eamus, faciamus, et pudet non esse impudentem|when it is said, "Let's go, let's do it," we are ashamed not to be shameless}}
  @goto why
+ "Because it wasn't allowed." {if:n=1 V pear=wrong rec}
  =* It was foul, and I loved it. I loved my own ruin, I loved my fall. Not the thing I fell for: I loved the fall itself. {{Confessions II.4.9|Foeda erat, et amavi eam. amavi perire, amavi defectum meum, non illud ad quod deficiebam, sed defectum meum ipsum amavi|It was foul, and I loved it; I loved to perish, I loved mine own fault, not that for which I was faulty, but my fault itself}}
+ "Because of the others." {if:n=1 M pear=us rec}
  =* Alone I wouldn't have done it. That's how I remember my mind then: alone, I'd never have done it. {{Confessions II.8.16|Solus id non fecissem (sic recordor animum tunc meum), solus omnino id non fecissem|such was I then, I remember, alone I had never done it}}
  = What kind of friendship is that? We'd have been good company for each other at anything. And that's what we did with it.
+ "I wanted to be the one who says what's allowed." {if:n=1 I pear=god rec}
  =* I was a prisoner playing at being free, doing what I shouldn't because nobody stopped me: a dim little copy of being almighty. {{Confessions II.6.14|Faciendo impune quod non liceret tenebrosa omnipotentiae similitudine|that being a prisoner, I might mimic a maimed liberty by doing with impunity things unpermitted me, a darkened likeness of Thy Omnipotency}}
.
The notary writes it down. He looks as if he's thinking about something that he once did himself, with some figs.
notary: The pigs must have been pleased.
you: Yes. It was a very good night for the pigs.
@note pears
=* I drifted away from you, my God, and I went astray, and I made of myself a land where there was nothing to eat. {{Confessions II.10.18|Factus sum mihi regio egestatis|I became to myself a barren land}}
@fx black

@ch three|III|The frying pan|Carthage, 370 to 374
@aug young
@bg carthage
@amb crowd
you*: I came to Carthage, and all round me a frying pan of shameful loves was spitting. {{Confessions III.1.1|Veni Carthaginem, et circumstrepebat me undique sartago flagitiosorum amorum|To Carthage I came, where there sang all around me in my ears a cauldron of unholy loves}}
In Latin it's a pun. Carthago, sartago: Carthage, and a frying pan. You taught rhetoric for thirteen years, and it never altogether wore off.
@note sartago
you*: I wasn't in love yet. I was in love with being in love. {{Confessions III.1.1|Nondum amabam, et amare amabam|I loved not yet, yet I loved to love}}
@bg theatre
There's a theatre, and you're in it every day it's open. You like the sad ones. People pay to have their hearts broken, and if they aren't, they complain at the door.
? Two lovers are being parted for ever, down there, in masks. The man next to you is weeping with great enjoyment.
+ Weep too. {M stage=weep rec}
  It's lovely. You go home feeling much better, and you've done nothing for anyone.
  = I scratched where it itched, and it swelled up. But it was only the skin. I took care that it was only the skin.
+ Wonder why anybody pays to be sad. {I stage=ask rec}
  Nobody wants to suffer what they're suffering. They wouldn't miss it, though. You turn that over for years.
  = What sort of pity is it that isn't asked to help, but only to be sorry, and to clap the man who makes it so?
+ Watch the audience. {V stage=look}
  They all have the same face. You think that you'd like to be the person who can do that to them.
  = I watched them being moved, and all I wanted was to be the one who moved them.
.
@bg house
You're the best student in the school of rhetoric. You're quite sure of it, and unfortunately you're right.
There's a set there who call themselves the Wreckers.
wrecker: Who's that? Is he new? He looks new.
They pick out the first-years, the shy ones, and break them up for fun. You sit with them. You like them, on the whole. You never join in, and you never tell them to stop.
you*: The Wreckers: a vicious, devilish name, and they wore it like a badge of good breeding. {{Confessions III.3.6|Eversores (hoc enim nomen scaevum et diabolicum velut insigne urbanitatis est)|those "Subverters" (for this ill-omened and devilish name was the very badge of gallantry)}}
@note wreckers
@hide all
@bg courtyard
@mus her
@amb birds
And then there's somebody.
her: You're the one who talks.
@note her
You never write her name down. Not here, and not anywhere, in thirteen books. The notary will ask you if you've forgotten it.
? She asks you what it is you want. Not from her, she says. Altogether.
+ "To be the best speaker in Africa." {V want=speak}
  her: And when you are?
  You haven't got a speech ready for that one.
+ "To love, and to be loved." {M want=loved rec}
  her: That isn't a thing. That's just everybody.
  you: Then I want what everybody wants.
  her: You'd better come in out of the sun.
+ "I don't know. Something that isn't here." {I want=else}
  She looks round the courtyard, at the well, and the lemon tree, and her own feet.
  her: Well. I'm here.
.
The law calls it a union, and doesn't call it a marriage. A man who means to rise can't marry a woman like her. Everybody understands that. She understands it best.
you*: But there was one, only one, and I kept faith with her. {{Confessions IV.2.2|Sed unam tamen, ei quoque servans tori fidem|yet but one, remaining faithful even to her}}
Before you're nineteen, there's a son. You didn't want one.
you*: They come when they aren't wanted. And once they're born, they make you love them. {{Confessions IV.2.2|Quamvis iam nata cogat se diligi|although, once born, they constrain love}}
In Africa people like to give a child a name with God in it. You call him Adeodatus. It means, "given by God."
@hide all
@amb off
@bg reading
@mus quemadmodum
You're nineteen. Your father died two years ago. Your mother's paying for this now. In the ordinary course of the syllabus, you come to a book by Cicero.
It's called the Hortensius. It's set for its style. It says that you ought to love wisdom, whoever has it, and go after it, and hold on to it with both arms.
you*: That book changed the way I felt. It changed my prayers, and turned them towards you. All at once every empty hope I had looked cheap to me. {{Confessions III.4.7|Ille vero liber mutavit affectum meum, et ad te ipsum, domine, mutavit preces meas|But this book altered my affections, and turned my prayers to Thyself O Lord}}
@note hortensius
? It's two in the morning, and you're burning. What do you do?
+ Take down the Scriptures. {V book=bible rec}
  You last about an hour. It's in dreadful Latin. A child could read it. That's what puts you off.
  =* It didn't seem fit to be compared with the dignity of Cicero. I was swollen, and I wouldn't bend to get in at the door. {{Confessions III.5.9|Visa est mihi indigna quam tullianae dignitati compararem. tumor enim meus refugiebat modum eius|they seemed to me unworthy to be compared to the stateliness of Tully: for my swelling pride shrunk from their lowliness}}
+ Find somebody to argue with. {I book=argue}
  There's always somebody awake in Carthage. By dawn you've won, and you're hungrier than when you started.
  = I went looking for wisdom among people who liked to win. I was one of them.
+ Wake her up, and read it to her. {M book=her}
  her: Which one is wisdom? Is she a person?
  You start to say no, and then you aren't certain.
  = I read it aloud to somebody who was half asleep, and she asked me a better question than any of my teachers did.
.
There's only one thing wrong with it. The name of Christ isn't in it. You'd had that name with your mother's milk, and without it nothing could carry you away completely, however well written it was.
@hide all
@bg ports
So when some people come and say his name to you every second sentence, you go with them.
you*: Truth, they said, and truth again. They were always telling me about it, and it was nowhere in them. {{Confessions III.6.10|Et dicebant, veritas et veritas, et multum eam dicebant mihi, et nusquam erat in eis|Yet they cried out "Truth, Truth," and spake much thereof to me, yet it was not in them}}
They're the disciples of Mani. There are two kingdoms, they explain: Light and Dark. They're at war, and the war's inside you.
So when you do wrong, it isn't you. It's the Dark that does it. You can't think why nobody ever told you this before.
Their saints won't pick a fig, because a fig weeps when it's picked. You bring them their fruit, and they eat it, and set little bits of God free. You, who threw the pears to the pigs.
You'll believe it, or nearly believe it, for nine years.
@note mani
@hide all
@bg thagaste
@mus seminant
You go home, and tell your mother all about it. She won't have you at her table. She'd sooner you had died, and she's crying as if you had.
And then she sends for you.
monica: I had a dream. I was standing on a long wooden rule, and I was crying. A young man came to me, all light, and he was laughing. He asked me why I was so sad.
monica: I said, for my son. He's lost. And he told me not to worry. He said, look: where you are, there he is too. And I looked. And you were beside me, on the same rule.
? You're a professional. There isn't a sentence that you can't turn round.
+ "It means that you'll come over to where I am." {I dream=turn rec}
  you: Well, there you are. It means that you'll come over to where I am.
+ "People dream what they want, Mother." {V dream=want}
  you: People dream what they want. You want us to be in the same place, that's all. It could just as well be mine.
+ Say nothing. Eat what she's put in front of you. {M dream=eat}
  You eat. It's a long time since you sat at this table. You're thinking that it could just as well mean the other thing. She sees you think it.
.
@bg assereto
monica*: No. It wasn't said to me, where he is, there you'll be. It was, where you are, there he'll be. {{Confessions III.11.20|Non enim mihi dictum est, ubi ille, ibi et tu, sed, ubi tu, ibi et ille|it was not told me that, 'where he, there thou also'; but 'where thou, there he also'}}
She says it straight off, without stopping to think. You've beaten professors with worse than that. It shakes you more than the dream does.
@note rule
@hide all
She goes to a bishop, too, to ask him to argue with you. He was a Manichee himself when he was a boy. He won't. Leave him alone, he says. Only pray for him. He'll find it out by reading.
She won't go. She goes on asking, and goes on crying. In the end he loses patience.
He tells her: Go away, and live your life. It can't be that the son of those tears should be lost.
=* She often told me afterwards that she'd heard it as if it came from heaven: it can't be that the son of those tears should be lost. {{Confessions III.12.21|Fieri non potest, ut filius istarum lacrimarum pereat|it is not possible that the son of these tears should perish}}
=* You are good, and almighty, and you care for each of us as if there were only that one to care for, and for everybody as you do for each. {{Confessions III.11.19|O tu bone omnipotens, qui sic curas unumquemque nostrum tamquam solum cures, et sic omnes tamquam singulos|O Thou Good omnipotent, who so carest for every one of us, as if Thou caredst for him only; and so for all, as if they were but one!}}
@note tears
@fx black

@ch four|IV|Half my soul|Thagaste, about 376
@aug young
@bg forum
@mus road
You've come home to teach. Grammar first, and then rhetoric. The parents pay by the term.
you*: I was selling talk that would win, and I'd been sold already myself. {{Confessions IV.2.2|Victoriosam loquacitatem victus cupiditate vendebam|overcome by cupidity, made sale of a loquacity to overcome by}}
There's a friend.
friend: You're wrong, you know. But go on. I like it.
You grew up together. You were at school together, and you played together, and it was nothing out of the ordinary. Now you're twenty-two, and it's the best thing you have ever had.
He used to be a Christian, in the way people are who've never thought about it. You've talked him out of it. You can talk anybody out of anything.
You don't tell the notary what his name was, either. You say that you had him for scarcely a year.
@note friend
@hide all
@bg evening
@amb crickets
He gets a fever. He lies there for a long time without knowing anybody, in a sweat like a dying man's. When they give up hope they baptise him, lying there, and he doesn't feel it.
You don't mind. It's a little water on a body that's asleep. What's in his mind came from you, and you're sure it'll still be there.
And then he's better! As soon as you can talk to him, you do. You've hardly left the room.
? He's awake, and he's looking at you. You want so much to hear him laugh.
+ Make a joke about the baptism. {V joke=font rec}
  you: They've been washing you, did they tell you? You slept through your own salvation.
+ Ask him what he remembers. {I joke=ask}
  you: You won't remember a thing about it. Go on, tell me. Did you feel any holier?
+ Tell him you were frightened. {M joke=fear}
  you: I thought you were going to die. So did they, they even had you baptised! They might have waited until you could laugh at it.
.
He doesn't laugh. He looks at you as he'd look at an enemy.
friend*: If you want to be my friend, stop saying things like that to me. {{Confessions IV.4.8|Si amicus esse vellem, talia sibi dicere desinerem}}
He's never spoken to you that way before. He's hardly strong enough to sit up. And you haven't got an answer.
? You always have an answer.
+ Leave it for now. You'll have it out with him when he's stronger. {I rebuke=wait rec}
  You straighten his blanket, and talk about something else. There's plenty of time.
+ Say you're sorry. {M rebuke=sorry}
  you: I'm sorry.
  He shuts his eyes. You can't tell whether he heard you.
+ Go out, and walk about until you've stopped being angry. {V rebuke=out}
  It takes you most of the afternoon. You compose three speeches, and they're all brilliant.
.
@hide all
A few days later the fever comes back. You aren't there. He dies.
@amb off
@bg isle
@pause 900
you*: My heart went dark with it. Whatever I looked at was death. {{Confessions IV.4.9|Quo dolore contenebratum est cor meum, et quidquid aspiciebam mors erat|At this grief my heart was utterly darkened; and whatever I beheld was death}}
Your own town is a torture to you, and your father's house is a strange place. Everything that you two did together has turned into pain, now that you do it by yourself.
you*: My eyes looked for him everywhere, and they weren't given him. I hated all the places, because he wasn't in them. {{Confessions IV.4.9|Expetebant eum undique oculi mei, et non dabatur|Mine eyes sought him every where, but he was not granted them}}
They used to say to you, look, he's coming.
you*: I had turned into a great question to myself. {{Confessions IV.4.9|Factus eram ipse mihi magna quaestio|I became a great riddle to myself}}
You ask your soul why it's so sad. It doesn't know what to say.
? You tell yourself to hope in God. But the God you've got is a sort of large light, and your friend was real.
+ Go away. Go anywhere you never saw him. {V grief=run rec}
  You pack in one evening, and you're on the road to Carthage in the morning. You don't tell your mother until you've gone.
  = I ran away from my own town, since my eyes looked for him less where they weren't used to seeing him. But where could my heart run to, from my heart?
+ Ask why it is that crying helps. {I grief=ask rec}
  It does. It's the only thing that does. You'd have liked to discuss it with him.
  = Why are tears sweet to the wretched? I wept bitterly, and I rested in the bitterness. I still can't tell you why.
+ Stay for a while where he used to sit. {M grief=stay}
  People leave you alone. After some weeks the wall is only a wall, and that's worse. Then you go away, to Carthage.
  = I sat where he used to sit. I was tired of living, and terrified of dying, and I think that I was afraid he'd be altogether dead if I was.
.
you*: Somebody put it well about a friend of his: half my own soul. {{Confessions IV.6.11|Bene quidam dixit de amico suo: dimidium animae suae|Well said one of his friend, "Thou half of my soul"}}
It was Horace, about Virgil. Even here you can't help quoting. But you'd felt it, that his soul and yours were one soul in two bodies, and you hated to be alive, and to go on as a half.
@note half
=* Happy is the one who loves you, and his friend in you, and his enemy because of you. {{Confessions IV.9.14|Beatus qui amat te et amicum in te et inimicum propter te|Blessed whoso loveth Thee, and his friend in Thee, and his enemy for Thee}}
= He's the only one who never loses anybody he loves: they're all dear to him in one who can't be lost.
@fx black

@ch five|V|The night ship|Carthage and Rome, 383
@aug man
@bg aqueduct
@mus road
Carthage again, and seven years go by. You teach. You win a prize for a poem. You keep company with astrologers, until you catch them out.
And you have some questions. The books of Mani have a lot to say about the sun and the moon. The astronomers' books do as well, and the astronomers can tell you the day and hour of an eclipse years ahead, and it comes.
Wait for Faustus, your friends say. Faustus will explain everything.
You've been waiting for him for nearly nine years.
@bg house
@mus carthage
And here he is, the famous bishop of the Manichees.
faustus: You must be Augustine. I've heard so much about you.
He's delightful. He says just what the others say, and he says it so much better.
you*: But what use was it to my thirst, the most elegant of waiters, and all those expensive cups? {{Confessions V.6.10|Quid ad meam sitim pretiosorum poculorum decentissimus ministrator|what availed the utmost neatness of the cup-bearer to my thirst for a more precious draught?}}
There's always a crowd round him. It takes you weeks to get him by himself.
? Now you have him, in a room, with the door shut. What do you ask?
+ "How can Mani be right about eclipses, when the astronomers' sums come out and his don't?" {I faustus=stars rec}
  You've brought the figures. You lay them out on the table. He looks at them very politely.
+ "If it's the Dark in me that sins, why do I feel so ashamed?" {V faustus=shame}
  He opens his mouth, and you can see the smooth answer coming. And then he looks at you, and shuts it again.
+ "Are you ever afraid that none of it's true?" {M faustus=afraid}
  He laughs. You don't. After a while he stops.
.
faustus: I don't know.
faustus: I'm sorry. It isn't a thing that I know. I shouldn't like to pretend that I did.
you*: He knew that he didn't know, and he wasn't ashamed to say it. {{Confessions V.7.12|Noverat enim se ista non nosse nec eum puduit confiteri|he knew that he knew not these things, and was not ashamed to confess it}}
You've sat through nine years of people telling you things. He's the first who ever told you that. You like him better than you've liked any of them, and it's finished.
He's fond of books. So for the rest of that year you read literature with him, the two of you, as if he were one of your students.
@note faustus
@hide all
@bg sunset
You decide on Rome. The money's better there, but it isn't that, you tell everyone. It's that the students sit still.
@bg moonlight
@amb waves
The harbour at Carthage, after dark. Your mother has found out. She's come all the way down to the ships, and she has hold of your cloak.
monica: Come home. Or take me with you.
? The wind's getting up. Your boxes are on board already. So are the woman you live with, and the boy.
+ "I've a friend sailing. I'm only keeping him company until there's a wind." {V lie=friend rec}
  you: I've a friend who's sailing tonight. I'm only keeping him company until there's a wind.
  monica: What friend?
  You give him a name. You give him a mother.
+ "I'll make up my mind in the morning." {I lie=morning}
  you: I haven't decided. We'll talk about it in the morning.
  monica: You've got your good shoes on.
+ "Go and pray at Saint Cyprian's. I'll be here when you come out." {M lie=here}
  you: You're tired. Go in and pray at Saint Cyprian's, it's just there. I'll be here when you come out.
  She looks at your face for longer than you'd like.
.
She won't go home without you. But there's a chapel of Saint Cyprian close to the ship, and she agrees to spend the night there.
@hide all
you*: I lied to my mother. And to such a mother. {{Confessions V.8.15|Et mentitus sum matri, et illi matri|And I lied to my mother, and such a mother}}
@sfx door
@amb wind
you*: The wind blew, and filled our sails, and took the shore out of our sight. {{Confessions V.8.15|Flavit ventus et implevit vela nostra et litus subtraxit aspectibus nostris|The wind blew and swelled our sails, and withdrew the shore from our sight}}
@pause 700
@bg iphigenia
@mus profundis
@amb waves
In the morning she's on the beach. She's out of her mind with grief, and she says so, to God, at the top of her voice.
All night she had asked him for one thing: that he wouldn't let you sail.
=* And what was she asking you for, my God, with all those tears, except that you wouldn't let me sail? But you saw deeper. You didn't do what she was asking then, so that you could do with me what she was always asking. {{Confessions V.8.15|Non curasti quod tunc petebat, ut me faceres quod semper petebat}}
@note cyprian
@amb off
@bg rome
@mus carthage
Rome. You get off the boat, and go straight down with a fever, and nearly die.
You don't ask to be baptised this time. When you were a boy you did better.
Your mother doesn't know that you're ill. She's praying for you as usual, and has to be left to do it in the dark.
You get well. You collect some pupils. And it's quite true about the students in Rome. They don't wreck the classroom. They sit still, and take notes, and are charming; and the day before the fees are due, they all change to another teacher.
@note fees
? You taught them for a whole term.
+ Hate them. {V fees=hate rec}
  = I hated them, and it wasn't with the right sort of hatred. I dare say that I minded more about what I'd suffer from them than about the wrong they did.
+ Remember what you told your own mother. {M fees=mother}
  = They slipped away in the night, and left somebody standing there who had trusted them. I didn't care to think where I'd seen that before.
+ Work out what they owe you. {I fees=sum}
  = I did the sum twice. It came out the same. I had taught them how to argue that they needn't pay, and they had listened.
.
@bg narni
Then the city of Milan writes to the Prefect of Rome. The emperor's court is there. They want a professor of rhetoric, and they'll pay for the horses.
The Prefect is Symmachus. He's a pagan, and he's in the middle of a quarrel with the bishop of Milan. The Manichees put in a word for you, and he hears you speak, and sends you.
So you go to Milan by the public post, at the state's expense, and it is the best job in the world.
@note symmachus
= I was sent to him by you, without knowing it, so that I could be brought to you by him, knowing it.
@fx black

@ch six|VI|The happiest man in Milan|Milan, 384 and 385
@aug man
@bg theodosius
@mus redemptor
Everybody in Milan knows who runs it, and it isn't the emperor. He's about thirteen. It's the bishop.
Ambrose used to be the governor here. When the old bishop died, there was nearly a riot, and he went to calm it down. A child's voice called out "Ambrose for bishop!" and that was that. He wasn't even baptised.
You go to call on him.
ambrose: You've had a long journey. I'm glad that you've come.
you*: He took me in like a father, that man of God, and he was as kind about my travels as a bishop should be. {{Confessions V.13.23|Suscepit me paterne ille homo dei et peregrinationem meam satis episcopaliter dilexit|That man of God received me as a father, and showed me an Episcopal kindness on my coming}}
You start going to hear him preach. It isn't for what he says. You want to see if he's as good as they say he is, as you'd go to hear a flute player.
He's good. But while you're opening your heart to how well he says it, what he's saying gets in too. You can't seem to keep them apart.
@note ambrose
@hide all
@bg ambrose
You want to ask him everything. You go to his room; the door's never shut, and anyone may walk in. He's reading.
you*: When he read, his eyes went along the page, and his heart was looking for the meaning, but his voice and his tongue were still. {{Confessions VI.3.3|Cum legebat, oculi ducebantur per paginas et cor intellectum rimabatur, vox autem et lingua quiescebant|when he was reading, his eye glided over the pages, and his heart searched out the sense, but his voice and tongue were at rest}}
You've never seen anybody do that for so long. You and the others sit down, and wait.
? He hasn't looked up. He has perhaps an hour a day when nobody's asking him for something.
+ Sit there quietly. Then go away. {M ambrose=sit rec}
  You sit for a long time, and nobody dares to say anything. You tiptoe out. It happens every time.
  = I never did get to ask him. But I'd sat in a room with a man who was listening to a book.
+ Cough. {V ambrose=cough}
  He looks up at once, with his finger on the line.
  ambrose: How is your mother? You're a lucky man, to have a mother like that.
  He means it. He waits, in case there's anything else. You find that you can't put it in under an hour, and you say that she's well.
  = I had come with my soul on fire, and he asked after my mother, and I told him she was well.
+ Try it yourself, with your own book. {I ambrose=try}
  You keep your lips shut, and look at the words. It's like standing in a house after everyone has gone out. You can hear the meaning walking about upstairs.
  = I tried it myself when I got home. It was some time before I learned to be so quiet.
.
@note silent
@hide all
@bg wave
@mus profundis
@amb wind
And your mother? She got on a ship.
There was a storm. It's the sailors who are supposed to tell the passengers that they'll be all right.
you*: She was the one who comforted the sailors. She promised them that they'd get there safely, because you'd promised her. {{Confessions VI.1.1|Ipsos nautas consolabatur|she comforted the very mariners}}
@amb off
@bg house
@mus redemptor
You've some news for her. You tell her as soon as she's sat down: you aren't a Manichee any more. You aren't a Christian either. You don't think that anyone can know anything.
You expect her to jump for joy.
monica*: I believe in Christ that before I leave this life, I'll see you a faithful Catholic. {{Confessions VI.1.1|Credere se in Christo quod priusquam de hac vita emigraret me visura esset fidelem catholicum|She believed in Christ, that before she departed this life, she should see me a Catholic believer}}
She says it as you'd say that it'll be fine tomorrow. Then she asks where the kitchen is.
In Africa she always took porridge, and bread, and wine to the tombs of the martyrs. She does it here, and the doorkeeper stops her. It's not allowed; the bishop has said so.
You wait for the storm. She turns round and goes home, and she never does it again. She wouldn't have done that for anyone but Ambrose.
@note porridge
@hide all
@bg court
@mus court
The great event of your year is this. There's a speech to be made in praise of the emperor, in front of the entire court, and it's the professor of rhetoric who makes it.
you*: I was going to tell a great many lies, and people who knew that they were lies would like me for telling them. {{Confessions VI.6.9|Quibus plura mentirer et mentienti faveretur ab scientibus|wherein I was to utter many a lie, and lying, was to be applauded by those who knew I lied}}
You've gone over it so often that you can see the room. He's sitting there. He is feeding his pigeons.
@trial speech
?? - | The opening | The emperor is thirteen. You begin with his wisdom.
+ "Nestor himself, in his old age, would have been glad to sit at your feet." {clap}
  @sfx crowd
  The clapping goes right round the hall. A man who has read Homer looks at the floor.
+ "You have plenty of time to become wise, sire." {o}
  A pause. Some people clap, in case it was a compliment.
+ "They say that you're good to your pigeons." {hush}
  It's the only true thing that anybody has said to him today. He looks up. Nobody claps.
.
?? - | The family | His mother governs for him, and she's at war with the bishop. You'll have to say something about his mother.
+ "Under a mother's gentle eye, the palace and the altar live in peace." {clap}
  @sfx crowd
  They love it. Outside, her soldiers are getting ready to take a church away from Ambrose.
+ Leave her out, and hope nobody notices. {o}
  Everybody notices.
+ "It's a hard thing, sire, to have a mother who knows what she wants for you." {hush}
  You hadn't meant to say that. It isn't even in the speech.
.
?? - | The state of the nation | This year's consul is a Frankish general. He has the army. The frontier has been leaking for years.
+ "When were our enemies so afraid, or our walls so little needed?" {clap}
  @sfx crowd
  The general claps too. He has just come from the walls.
+ "The consul has a very fine horse." {o}
  This is agreed to be so.
+ "The men who keep us safe were born on the other side." {hush}
  Somebody drops a spoon.
.
?? - | The finish | It has to end on something they'll remember.
+ "The sun itself, sire, is slow to set, being unwilling to lose the sight of you." {clap}
  @sfx crowd
  They're on their feet. It's exactly what you've wanted since you were eleven. You were Juno, and they leaned forward.
+ "I thank you for listening." {o}
  Well, they've sat through worse.
+ "I was hired to say all this. You were hired to clap." {hush}
  You hear it ring off the marble. You can see every face in the room, and they all know.
.
@trial off
@note speech
@mus off
@amb crowd
@bg arches
And then you walk into a doorpost.
You're in the street. You've been talking to yourself. Your friends are with you, and nobody has clapped, because you haven't given the speech yet. That's still to come. You feel sick.
@if claps>=3
You had them cheering, in there. Every word that they cheered for was a lie, and they knew it, and so did you.
@else
You keep losing them, in there. Whenever you say something true, the clapping stops.
@end
@mus village
And there's a beggar. He's had a few drinks. He is sitting against the wall in the sun, laughing his head off.
beggar: God bless you, sir! God bless you, gentlemen! What a day!
you*: He'd got it already, with a few little coins, and begged for at that: what I was going such a long and miserable way round to look for. {{Confessions VI.6.9|Quod enim iam ille pauculis et emendicatis nummulis adeptus erat|For what he had obtained by means of a few begged pence, the same was I plotting for by many a toilsome turning and winding}}
? He wants nothing from you. He's happy.
+ Stand there, and envy him. {I beggar=think rec}
  you: Look at us. What do we want, with all this work, except to be as cheerful as he is? And he's there already. And we may never get there.
  Your friends say that it isn't real happiness. No, you say. And what's ours?
  = It wasn't true joy that he had. But I was looking for one that was much more false, and I had a worse headache.
+ Give him some money. {M beggar=coin}
  beggar: Long life to you, sir! You look as if you could do with one.
  = I gave him a coin. He'd have given me what he had, if I had known how to ask for it.
+ Laugh. {V beggar=laugh}
  You can't help it. You slide down the wall next to him in your good clothes. He moves over.
  beggar: That's it. You sit down, sir. What's it to do with us?
  = I sat down by him for as long as it takes to be missed. It was the only honest quarter of an hour I had that week.
.
He'd sleep it off that same night. You'd been going to bed with yours, and getting up with it, and you would be for how many days?
@note beggar
@amb off
@hide all
@bg reading
@mus ubi
You've got two friends from home with you, and that saves you. One is Nebridius. He's left his land and his mother and come to Milan for no other reason than to look for the truth with you.
nebridius: You've dropped a step. Go back. You said "therefore" and there wasn't one.
The other's Alypius. He was your pupil in Thagaste. He's a lawyer, and he can't be bribed, and the people who try it find that quite uncanny.
you*: There were three hungry mouths, sighing to each other about how poor we were, and waiting for you to give us our food in due season. {{Confessions VI.10.17|Ora trium egentium|the mouths of three indigent persons, sighing out their wants one to another, and waiting upon Thee that Thou mightest give them their meat in due season}}
Alypius tells a story against himself. When he was a law student in Rome he couldn't stand the gladiators. One day some friends got hold of him in the street and dragged him in.
@hide nebridius
@bg arena
@mus off
@amb crowd
alypius*: You can drag my body in there, and sit it down. You can't make my mind and my eyes look. I'll be there and not be there. {{Confessions VI.8.13|Si corpus meum in locum illum trahitis et ibi constituitis, numquid et animum et oculos meos in illa spectacula potestis intendere|Though you hale my body to that place, and there set me, can you force me also to turn my mind or my eyes to those shows?}}
He shut his eyes. He sat there with them shut, as pleased as anything. If only he could've shut his ears.
@sfx crowd
@fx shake
A man goes down. The whole place roars at once.
? {solo}
+ "Look." {}
.
You can't say that he looked, exactly. His eyes came open. When he saw the blood, he drank it in, and he couldn't look away.
you*: He wasn't the man who'd come there. He was one of the crowd that he'd come to. {{Confessions VI.8.13|Et non erat iam ille qui venerat sed unus de turba ad quam venerat|Nor was he now the man he came, but one of the throng he came unto}}
alypius: I shouted. I went back. I took other people.
You don't write that to shame him. He'll be a bishop when he reads it, and he'll have told you that you could.
@note alypius
@amb off
@bg reading
@mus ubi
? You're thirty. You've been saying "tomorrow" since you read Cicero at nineteen. What do you tell the notary?
+ "We were happy, some of the time." {M}
  = Tomorrow I'll find it. It'll be quite clear, and I'll hold on to it. That's what we said. And we were together, and we were saying it to each other.
+ "We couldn't find what we'd got wrong." {I}
  = We thought that we'd have to be as sure of things unseen as that seven and three make ten. We hadn't noticed how much we believed already: that there was such a city as Rome; whose sons we were.
+ "I was a coward." {V}
  = I was in love with the happy life, and I was afraid of it where it lived. I ran away from it, looking for it.
.
@fx black

@ch seven|VII|Torn from my side|Milan, 385 and 386
@aug man
@bg house
@mus her
Your mother has found you a wife.
monica: They're a good family. They've got connections. You could have a province, with connections like that.
The girl's still too young, by two years. So it'll be two years. Everybody's very pleased about it, and Monica most of all, because there's to be a baptism before the wedding.
? A man with a career needs a wife, and the wife can't be the woman you've lived with for fourteen years.
+ "It's what everybody does." {I match=all}
  It is. You could name twenty men who've done it. You do name them, to yourself, at night, in order of rank.
+ "Did you dream this one too?" {V match=dream rec}
  monica: I asked for a dream. I asked every day.
  She frowns. She's an honest woman.
  monica: I did see something. It wasn't the same. I can tell the difference. It has a sort of taste.
+ "What am I supposed to say to her?" {M match=her}
  Your mother looks at her hands. She's been in the house with her for months. She knows how she does the bread.
.
@note match
@hide all
@bg villa
@amb waves
She has packed already. It isn't much. She has folded everything twice.
her: The boy stays here with you.
He's thirteen. He has Latin, and he has Greek, and he'll have a father with a province. She's thought about it more than you have.
? Say something. It's the only thing that you're good at.
+ Take her hands. {M parting=hands}
  You take her hands. They're rough, from fourteen years of your washing. Neither of you says anything, and for once it's not because you're thinking how to put it.
+ "Stay." {V parting=stay}
  you: Stay.
  her: As what?
  The gulls make their noise. You never do answer that.
+ "It's for the best. You must see that." {I parting=best}
  you: It's for the best. You must see that.
  her: You're using the voice.
  you: What voice?
  her: The one for the emperor.
.
her*: I'll never know another man. {{Confessions VI.15.25|Vovens tibi alium se virum nescituram|vowing unto Thee never to know any other man}}
She doesn't say it to you. She says it past you, over your shoulder, to God.
@hide all
@bg ariadne
@pause 700
you*: She was torn from my side. And my heart, where she'd been holding on to it, was cut, and wounded, and it left blood behind it. {{Confessions VI.15.25|Cor, ubi adhaerebat, concisum et vulneratum mihi erat et trahebat sanguinem|my heart which clave unto her was torn and wounded and bleeding}}
She goes back to Africa, and that's the last we hear of her.
@amb off
@aug bishop
@bg rembrandt
The notary doesn't look up.
There's a bit more, you say. You'd better write it down. She made a promise, and she kept it. You couldn't wait two years. You took somebody else, almost at once, that you didn't even love.
? How much of this are you going to put?
+ "Put what I did." {V tell=did rec}
  = She was better than I was. She made you a promise and went away and kept it. I wasn't man enough to do what a woman had done. I got another one, to keep the sickness going.
+ "Put that it didn't heal." {I tell=wound rec}
  =* And it didn't heal, that wound of mine from when the first was cut away. It burned, and it was agony, and then it went bad; and after that the pain was a colder one, and more hopeless. {{Confessions VI.15.25|Nec sanabatur vulnus illud meum quod prioris praecisione factum erat|Nor was that my wound cured, which had been made by the cutting away of the former}}
+ "Put her name." {M tell=name}
  You get as far as opening your mouth. The notary has his stylus ready.
  you: No. Leave a space.
  He leaves a space. When he makes the fair copy, he closes it up again, because he thinks it was a mistake.
  = There was a woman I lived with. You know her name.
.
@hide all
@aug man
@bg reading
@mus splendor
That spring a man lends you some books. He's horribly conceited, and the books are translated from the Greek, and they're by the followers of Plato.
All your life you've thought of God as something very big, and spread out very thin, like light through a sponge.
The books say, go back into yourself. So you go in.
@note platonists
you*: I went in, and I saw with the eye of my soul, such as it was, above that same eye, above my mind, a light that doesn't change. {{Confessions VII.10.16|Intravi et vidi qualicumque oculo animae meae supra eundem oculum animae meae, supra mentem meam, lucem incommutabilem|And I entered and beheld with the eye of my soul (such as it was), above the same eye of my soul, above my mind, the Light Unchangeable}}
@fx flash
@bg light
It isn't the light that you see by, only more of it. It's another kind altogether. It's above you because it made you.
~* I am the food of grown men. Grow, and you'll eat me. And you won't change me into you, as you do with the food of your body. You'll be changed into me. {{Confessions VII.10.16|Cibus sum grandium: cresce et manducabis me. nec tu me in te mutabis sicut cibum carnis tuae, sed tu mutaberis in me|"I am the food of grown men, grow, and thou shalt feed upon Me}}
? It goes on for about as long as it takes to breathe in. What do you ask?
+ "Then where does evil come from?" {I light=evil rec}
  You've asked it for twelve years. And now you see it: it doesn't come from anywhere. It isn't a kingdom. It's a hole in something good.
  = I looked for what wickedness was, and I didn't find a thing. I found a will that was twisted away from you, and throwing out what was deepest in it.
+ "How do I stay here?" {V light=stay rec}
  You can't. Your own weight pulls you down again. You go crashing back into the ordinary day.
  = I was swept up to you by your beauty, and then I was torn away from you by my own weight, and the weight was what I was used to.
+ "Have you been here all this time?" {M light=here}
  There isn't an answer. It's only that it doesn't feel like a new place. It feels like the room you were born in.
  =* You were further in than the innermost part of me. {{Confessions III.6.11|Tu autem eras interior intimo meo|Thou wert more inward to me than my most inward part}}
.
@bg reading
And then it's gone, and you're holding a book.
It's all in there: that in the beginning was the Word, and that the Word was God. You read it through twice. What isn't in there is that the Word was made flesh, and lived among us, and died.
There's nothing in those pages about tears. Nobody in them says, come to me, all of you who are tired.
=* It's one thing to see the country of peace from the top of a wooded hill, and not find the road to it. It's another thing to be on the road. {{Confessions VII.21.27|Aliud est de silvestri cacumine videre patriam pacis et iter ad eam non invenire|it is one thing, from the mountain's shaggy top to see the land of peace, and to find no way thither}}
So you take down that badly written book again, the one with the low door. You start with Paul.
@note road
@fx black

@ch eight|VIII|Not yet|Milan, August 386
@aug man
@bg basilica
@mus aeterne
You know where the road is now. You stand at the end of it, looking at it. You go and see an old priest, Simplicianus, who baptised Ambrose, or as good as.
simplicianus: You've been reading the Platonists? In Victorinus's translation? Ah. I knew him very well.
He tells you about Victorinus. He was the greatest professor in Rome. There was a statue of him in the Forum. He'd read the Scriptures, and he used to say, in private, as a friend: I'm a Christian already, you know.
simplicianus: And I'd tell him, I won't believe it until I see you in church. And he'd laugh.
simplicianus*: He'd say, so it's walls that make people Christians, is it? {{Confessions VIII.2.4|Ergo parietes faciunt Christianos|"Do walls then make Christians?"}}
simplicianus: He said it quite often. He was afraid of his friends. And then one day out of nowhere he said to me, let's go to church. I want to be made a Christian.
When he stood up to say the Creed, a whisper ran through the building, everybody telling everybody: Victorinus! Victorinus!
@note victorinus
you*: I was on fire to do the same. {{Confessions VIII.5.10|Exarsi ad imitandum|I was on fire to imitate him}}
And you don't do it.
you*: The enemy had hold of my will, and he'd made a chain out of it, and tied me up. {{Confessions VIII.5.10|Velle meum tenebat inimicus et inde mihi catenam fecerat|My will the enemy held, and thence had made a chain for me, and bound me}}
A twisted will makes a craving. Give in to a craving, and it makes a habit. Don't resist a habit, and it makes a need. They hang together, like links.
@hide all
@bg house
@mus road
One afternoon a man from home comes to see you and Alypius. Ponticianus has some high post at court. There's a book on the gaming table. He picks it up, expecting something for your classes. It's Saint Paul.
ponticianus: You're reading this?
He's a Christian. He gets talking. He mentions Antony, and the monks in the Egyptian desert, and you both look so blank that he stops.
ponticianus: You haven't heard of Antony?
There's a monastery outside the walls of Milan. You could walk to it. You hadn't heard of that, either.
@bg sahara
He tells you how Antony walked into a church when they were reading the Gospel: Go, sell all you have. And he took it as if it had been said to him, and he went and did it.
Then he tells you about two friends of his, secret agents in the emperor's service, at Trier. They were out for a walk, and they went into a hut, and there was a book in it about Antony. One of them began to read, and stopped being able to stop.
ponticianus*: He said to his friend: What are we after, with all this work? Friends of the emperor, that's the most we can hope for. But a friend of God, if I want it, look: I can be one now. {{Confessions VIII.6.15|Amicus autem dei, si voluero, ecce nunc fio|But a friend of God, if I wish it, I become now at once}}
ponticianus: They both stayed. They were engaged to be married. The girls heard about it, and did the same.
@note antony
@bg house
You aren't looking at Ponticianus any more.
you*: And while he was talking, Lord, you were turning me round towards myself. I'd put myself behind my own back, so that I needn't look. {{Confessions VIII.7.16|Auferens me a dorso meo, ubi me posueram dum nollem me attendere|taking me from behind my back where I had placed me, unwilling to observe myself}}
Twelve years since the Hortensius. You remember how you used to pray, when you were a very wretched young man.
you*: Give me chastity, and self-control. But not yet. {{Confessions VIII.7.17|Da mihi castitatem et continentiam, sed noli modo}}
You were afraid that he'd hear you at once.
@note notyet
Ponticianus finishes his business, and says goodbye, and goes.
@hide ponticianus
You turn on Alypius. Your face is all wrong. You're shouting.
you*: What's the matter with us? What was that? What did you hear? People with no schooling are getting up and taking heaven by storm, and we, with all our learning and no heart, look where we are! {{Confessions VIII.8.19|Surgunt indocti et caelum rapiunt, et nos cum doctrinis nostris sine corde, ecce ubi volutamur in carne et sanguine|The unlearned start up and take heaven by force, and we with our learning, and without heart, lo, where we wallow in flesh and blood!}}
He doesn't say anything. He's staring at you.
@hide all
@bg robert
@mus garden
There's a garden behind the house. You go to the far end of it. Alypius comes after you, one step behind, and sits down when you sit.
You could walk here because you wanted to walk here. You wanted your legs to move, and they moved.
you*: The mind gives an order to the body, and it's obeyed at once. The mind gives an order to itself, and it's resisted. {{Confessions VIII.9.21|Imperat animus corpori, et paretur statim; imperat animus sibi, et resistitur|The mind commands the body, and it obeys instantly; the mind commands itself, and is resisted}}
?! You only have to want it. All the way, that's all.
+ "Now." => "Presently."
  You mean it. You say it. Nothing whatever happens.
+ "Let it be now. Let it be now." => "In a moment."
  You very nearly do it. You're standing right beside it. You can feel the air coming off it.
+ "Now!" => "Just give me a little while."
  You tear your hair. You hit your forehead. You lock your fingers round your knee. Your hands do everything you tell them.
.
you*: But "presently" never was the present, and "a little while" went on for a long while. {{Confessions VIII.5.12|Sed modo et modo non habebat modum et sine paululum in longum ibat|But "presently, presently," had no present, and my "little while" went on for a long while}}
@note modum
Behind you, something's plucking at your clothes.
you*: They were holding me back, those silliest of silly things, those old friends of mine. They tugged at my coat, the coat I'm made of, and they were whispering. {{Confessions VIII.11.26|Retinebant nugae nugarum et vanitates vanitantium, antiquae amicae meae, et succutiebant vestem meam carneam|The very toys of toys, and vanities of vanities, my ancient mistresses, still held me; they plucked my fleshy garment}}
~~* Are you sending us away? From this moment we'll never be with you again, for ever and ever. {{Confessions VIII.11.26|Dimittisne nos? et a momento isto non erimus tecum ultra in aeternum|"Dost thou cast us off? and from that moment shall we no more be with thee for ever?}}
?! They aren't even arguing. They're just asking.
+ "Yes." => "Not all of you."
  It's less than half as loud as it used to be. You'd have to turn your head to hear it.
+ "Go away." => "Not tonight."
  ~~ Do you really think that you can live without us?
+ Don't turn round. => You turn round.
  There's nothing there. There's a wall, and some oleanders. There's Alypius, waiting.
.
@bg murillo
And in front of you, on the side where you're afraid to go, there is somebody else. She isn't cold. She's smiling at you, a little as if you were being funny. She has a crowd with her: boys, and girls, and widows, and old women who've never married.
~* Can't you do what these men have done, and these women? Do you suppose they did it by themselves? Why do you stand on your own feet, and so not stand? {{Confessions VIII.11.27|Tu non poteris quod isti, quod istae? an vero isti et istae in se ipsis possunt ac non in domino deo suo|"Canst not thou what these youths, what these maidens can? or can they either in themselves, and not rather in the Lord their God?}}
~* Throw yourself on him. Don't be afraid. He won't step back and let you fall. {{Confessions VIII.11.27|Proice te in eum! noli metuere. non se subtrahet ut cadas|cast thyself upon Him, fear not He will not withdraw Himself that thou shouldest fall}}
@note continence
@bg robert
?! You have only to let go.
+ "Tomorrow." => "Tomorrow."
  You've said that before.
+ "Tomorrow." => "Tomorrow."
  You've said that before, too.
.
@mus off
It all comes up at once, from the bottom of you, and there's going to be a storm. You get up. You want to be a long way from anybody, even Alypius. He sees your face. He stays where he is.
@hide all
@bg hidalgo
@pause 900
you*: I threw myself down somehow, under a fig tree, and I let my tears go. {{Confessions VIII.12.28|Ego sub quadam fici arbore stravi me nescio quomodo, et dimisi habenas lacrimis|I cast myself down I know not how, under a certain fig-tree, giving full vent to my tears}}
you*: How long? How long? Tomorrow, and tomorrow? Why not now? Why shouldn't there be an end of my ugliness, this very hour? {{Confessions VIII.12.28|Quamdiu, quamdiu, cras et cras? quare non modo? quare non hac hora finis turpitudinis meae|How long, how long, "to-morrow, and tomorrow?" Why not now? why not is there this hour an end to my uncleanness?}}
@pause 900
@bg tolle
@sfx child
@pause 2600
From the house next door. It's a child, a boy or a girl, you can't tell which. It's singing something, over and over.
~~* Take it and read, take it and read. {{Confessions VIII.12.29|Tolle lege, tolle lege|"Take up and read; Take up and read."}}
You stop crying. You try to think of a game that children play that goes like that. You can't remember having heard it anywhere.
@sfx child
@pause 1500
? {solo}
+ "Take it and read." {}
.
@note tolle
You get up. You go quickly back to where Alypius is sitting, because that's where you left the book.
@sfx page
you*: I snatched it up. I opened it. And I read, in silence, the first passage that my eyes fell on. {{Confessions VIII.12.29|Arripui, aperui, et legi in silentio capitulum quo primum coniecti sunt oculi mei|I seized, opened, and in silence read that section on which my eyes first fell}}
@if ambrose=try
In silence. You've been practising.
@else
In silence. You saw somebody do that once.
@end
~* Not in feasting and drunkenness, not in beds and lewdness, not in quarrels and jealousy. But put on the Lord Jesus Christ, and make no provision for the flesh and what it wants. {{Confessions VIII.12.29|Sed induite dominum Iesum Christum et carnis providentiam ne feceritis in concupiscentiis|but put ye on the Lord Jesus Christ, and make not provision for the flesh, in concupiscence}}
@pause 900
@mus splendor
@amb birds
you*: I didn't want to read any further, and there wasn't any need. As soon as I came to the end of the sentence, it was as if a light had been poured into my heart, and I was certain, and all the shadows ran away. {{Confessions VIII.12.29|Statim quippe cum fine huiusce sententiae quasi luce securitatis infusa cordi meo omnes dubitationis tenebrae diffugerunt|for instantly at the end of this sentence, by a light as it were of serenity infused into my heart, all the darkness of doubt vanished away}}
@bg robert
You put your finger in the place, and shut the book, and show Alypius. He asks to see it. He reads on to the next line. You hadn't noticed that there was a next line.
alypius*: "And him that is weak in the faith, receive." {{Confessions VIII.12.30|Infirmum autem in fide recipite|him that is weak in the faith, receive}}
alypius: That's me.
He says it quite calmly. He gets up. He's coming too.
@hide all
? You go in to find your mother. She's in the kitchen. She turns round.
+ Tell her. {V found=tell rec}
  You tell her. You tell her how it happened, from the beginning. You don't leave anything out, and you don't make it any better than it was.
+ Give her the book, open. {I found=book}
  She can't read it without holding it a long way off. You watch her lips move. She gets to the end of the sentence.
+ You can't speak. {M found=mute}
  You just stand there. She looks at you, and at Alypius behind you, and at your wet face. She puts down what she's holding.
.
monica: ...
She's so happy that she has to sit down, and then she can't sit still.
=* You turned her mourning into joy. And there I stood, on that rule of faith where you'd shown me to her, so many years before. {{Confessions VIII.12.30|Stans in ea regula fidei in qua me ante tot annos ei revelaveras|standing in that rule of faith, where Thou hadst showed me unto her in a vision, so many years before}}
@note regula
@fx black

@ch nine|IX|The school in the country|Cassiciacum and Milan, autumn 386 to Easter 387
@aug man
@bg como
@mus gustate
@amb birds
You don't make an announcement. There are only three weeks to the holidays, and there's something the matter with your chest. You write and tell the people of Milan that they'll have to look for another seller of words.
A friend has lent you a farm called Cassiciacum, up near the lakes. It's you, and Alypius, and your brother, and two cousins, and your mother, who cooks for everybody and joins in.
You've brought two pupils as well, because their fathers have paid.
licentius: Is it true that we're giving up poetry?
Licentius is a poet. He's sixteen or so. He's in the middle of an epic about Pyramus and Thisbe, and he sings.
@note cassiciacum
One evening he discovers a psalm that he likes the tune of. He sings it in the privy, very loud, again and again.
monica: Not in THERE!
licentius: Suppose that an enemy had shut me up in here. Do you think God wouldn't hear me?
Your mother says that that isn't the point. You find that you can't look at either of them.
@hide all
@bg villa
@mus nightsea
@amb crickets
At night you lie awake and think. You always have done. The water in the gutter behind the baths runs loud, and then soft, and then loud again, and you wonder why.
There's a bang. It's Licentius. He's hitting the end of his bed with a stick, to frighten a mouse.
? So he's awake.
+ "Licentius. Why does the water do that?" {I mouse=water rec}
  licentius: Leaves. They fall in, and block it up, and then they get pushed through.
  It's a good answer. You ask him if it's by chance that the leaves fall. By the time that it's light, you've got a book out of it.
+ "Is it a big mouse?" {M mouse=mouse}
  licentius: It's enormous! It's sitting on Virgil!
  You all get up and look. The mouse has gone. Nobody can sleep now, and so you talk until morning about whether anything happens for no reason.
+ Lie still, and listen to him sing. {V mouse=sing}
  He sings under his breath, badly, the tune he was told off for. You think that it's one of the best things you've ever heard.
.
@note mouse
@amb off
@hide all
@bg feast
@mus gustate
The thirteenth of November. You're thirty-two. There's a lunch for your birthday, a small one, so that nobody will fall asleep. Then you all go and sit in the baths and have a conversation, and it goes on for three days.
adeodatus: Can I be in it?
He's fourteen, and he's the youngest. You tell him he can. You throw out the questions, and they throw them back.
@trial table
?? you | The first day | We all want to be happy. If a man has everything that he wants, is he happy? Whose answer do you take?
+ Your mother's: "If he wants what's good, and has it, yes. If what he wants is bad, he's wretched, and having it doesn't help." {rec M}
  you*: Mother, you've stormed the citadel of philosophy! {{On the Happy Life 2.10|Ipsam, inquam, prorsus, mater, arcem philosophiae tenuisti}}
  Cicero says the same thing, at much greater length. You tell her so. She wants to know who writes all this down.
+ Licentius's: "Obviously. Is there any more cake?" {o}
  licentius: What? It's a philosophical question.
+ Your brother's: "Nobody has everything he wants." {o}
  He's quite right. It isn't what you asked.
.
?? you | Later that day | Then to be happy, you have to have something that can't be taken away. So: who has God? Whose answer do you like best?
+ Licentius's: "Somebody who lives well." {o}
  licentius: I didn't say that I did.
+ Trygetius's: "Somebody who does what God wants." {o}
  It'll do very well. It turns out later to be the same as the others.
+ Adeodatus's: "Somebody who hasn't got an unclean spirit." {rec V}
  adeodatus*: Somebody who hasn't got an unclean spirit in him. {{On the Happy Life 2.12|Is habet Deum qui spiritum immundum non habet}}
  Everybody has gone quiet. Your mother's looking at him as if he were the birthday present.
.
?? you | Before dinner | Now, the sceptics say that nobody can ever find the truth, and that a wise man goes on looking for it all the same. Is he happy, then, this wise man?
+ Your mother's: "Who are these people?" You explain. "Oh! Then they've got the falling sickness." {rec I}
  monica*: Those people have the falling sickness! {{On the Happy Life 2.16|Isti homines, inquit, caducarii sunt}}
  She gets up and goes to see about dinner. Everybody else is lying on the floor. You were a sceptic yourself, until quite recently.
+ Alypius's: he'd like to reserve his position. {o}
  alypius: I'd like that minuted.
+ Licentius's: "He might be. I'm happy, and I haven't found anything." {o}
  You look at him for some time. You decide that he's too young for you to be cross.
.
?? you | The third day | So a happy life is to know the truth, and be glad of it, and not to need more. Who'll finish?
+ Your mother, with a line from one of Ambrose's hymns. {rec M}
  monica*: "Cherish the people who pray to you, O Trinity." {{On the Happy Life 4.35|Fove precantes, Trinitas}}
  monica: That's the happy life. And we can get there. We've got faith, and hope, and love. We're in a hurry, that's all.
  Nobody can think of anything to add.
+ You, with a summary. {o}
  You sum up, and it's very clear, and nobody will remember a word of it.
+ Adeodatus. He hasn't said a thing since breakfast. {o}
  adeodatus: I was thinking that I'd like it to go on a bit longer.
.
@trial off
@note happy
@hide all
@bg como
@mus aeterne
That winter you have such a toothache that you can't speak. You write on a wax tablet, please will everybody pray, and hold it up. You all kneel down.
It goes. It goes while you're still getting down on your knees.
adeodatus: What did it feel like?
you: Like being picked up.
He writes that down. He's fourteen, and he argues better than you did when you were twenty.
you*: He was about fifteen, and he had more in his head than many serious and learned men. {{Confessions IX.6.14|Annorum erat ferme quindecim et ingenio praeveniebat multos graves et doctos viros|He was not quite fifteen, and in wit surpassed many grave and learned men}}
? He's looking at you sideways. There is something that he's been wanting to ask you.
+ "Ask me." {I boy1=ask}
  adeodatus: Do you think she knows? About all this?
  You tell him that you don't know. You tell him that you think of it. It's the first time that either of you has mentioned her in a year.
+ "She'd be proud of you." {M boy1=proud}
  adeodatus: I know. She told me she would be.
  He goes back to his tablet. You can't see what he's writing.
+ Wait. {V boy1=wait}
  You wait. It's a thing you've been learning to do. He opens his mouth, and shuts it, and then he puts his head on your shoulder, as he used to, before he had Greek.
.
@note toothache
@hide all
@amb off
@bg maillart
@mus sicut
In spring you go back to Milan, and you put your names down. Alypius walks the whole way barefoot on frozen ground. Nobody asked him to.
Easter Eve, the night of the twenty-fourth of April, 387. All three of you: you, and your friend, and your son.
ambrose: Do you believe in God, the Father almighty?
? {solo}
+ "I believe." {}
.
You go down into the water, and come up on the other side.
@mus tedeum
=* And we were baptised, and all the worry about our past life left us. {{Confessions IX.6.14|Et baptizati sumus et fugit a nobis sollicitudo vitae praeteritae|and we were baptised, and anxiety for our past life vanished from us}}
The boy's beside you in a white robe that's too long for him. He is the same age as you are. All three of you are one night old.
you*: How I cried at your hymns and songs! The voices of your Church went into my ears, and the truth melted into my heart. The tears ran down, and I was happy with them. {{Confessions IX.6.14|Quantum flevi in hymnis et canticis tuis, suave sonantis ecclesiae tuae vocibus commotus acriter|How did I weep, in Thy Hymns and Canticles, touched to the quick by the voices of Thy sweet-attuned Church!}}
Your mother's in the crowd. She'd asked for this for so long that she had almost stopped noticing she was asking.
@note baptism
@note tedeum
@fx black

@ch ten|X|The window|Ostia, at the mouth of the Tiber, 387
@aug man
@bg ostia
@amb waves
You're all going home to Africa, to live together somehow, and serve God. You've got as far as Ostia, and you're waiting for a ship.
There's a civil war on, and there aren't many ships. So you rest. It has been a long road.
@bg scheffer
you*: We were leaning, she and I, at a window that looked on to the garden of the house where we were staying, there at Ostia. We were alone. {{Confessions IX.10.23|Incumbentes ad quandam fenestram unde hortus intra domum quae nos habebat prospectabatur|leaning in a certain window, which looked into the garden of the house where we now lay, at Ostia}}
You're talking about what it'll be like, the life that the saints have, that no eye has seen. You haven't got anything to prove. Neither has she.
You go up step by step through everything there is: the garden, and the sea, and the sky that the sun and the moon and the stars shine out of. And you get to your own minds, and you go on past them.
you*: Suppose that for somebody it all fell silent: the uproar of the body; the pictures of earth, and water, and air. {{Confessions IX.10.25|Si cui sileat tumultus carnis, sileant phantasiae terrae et aquarum et aeris|If to any the tumult of the flesh were hushed, hushed the images of earth, and waters, and air}}
? {solo}
+ "Let the sea be quiet." {}
.
@amb off
@pause 1200
Suppose the heavens fell silent, too.
? {solo}
+ "Let the sky be quiet." {}
.
@mus off
@pause 1500
And then even the soul. Suppose that it stopped thinking about itself, and went on past itself.
? {solo}
+ "Be quiet." {}
.
@fx white2
@pause 1800
@fx white3
@pause 2600
@fx clear
@bg scheffer
=* And while we were talking, and longing for it, we touched it. Only just, with one whole beat of the heart. {{Confessions IX.10.24|Attingimus eam modice toto ictu cordis|we slightly touched on her with the whole effort of our heart}}
@note window
@amb waves
You sigh. You come back to the sound of your own mouths, where a word has a beginning and an end.
@mus sea
There are gulls. Somebody's drawing water. She's got her elbows on the sill.
monica*: Son, for my part there's nothing in this life that I take pleasure in any more. I don't know what I'm still doing here, or why I'm here. {{Confessions IX.10.26|Fili, quantum ad me attinet, nulla re iam delector in hac vita. quid hic faciam adhuc et cur hic sim, nescio|What I do here any longer, and to what I am here, I know not}}
monica*: There was one thing that I wanted to stay a little longer for, and that was to see you a Catholic Christian before I died. God's given me that, and more. What am I doing here? {{Confessions IX.10.26|Unum erat propter quod in hac vita aliquantum immorari cupiebam, ut te christianum catholicum viderem priusquam morerer|One thing there was for which I desired to linger for a while in this life, that I might see thee a Catholic Christian before I died}}
? She isn't complaining. She really wants to know.
+ Put your hand over hers. {M window=hand}
  You put your hand over hers. It's a cook's hand. You both go on looking at the garden.
+ "You're waiting for a ship, Mother." {V window=ship}
  monica: Yes. I dare say that's what it is.
+ You can't remember what you answered. {I window=forgot rec}
  You've tried. You've a very good memory, and you can remember the window, and the garden, and every word she said.
.
@hide all
@amb off
@bg tristan
@mus nightsea
Five days later, or not much more, she goes down with a fever. One day she loses consciousness. You all come running. She comes round quite quickly, and looks at you and your brother.
monica*: Where was I? {{Confessions IX.11.27|Ubi eram?}}
And then, seeing your faces:
monica*: You'll bury your mother here. {{Confessions IX.11.27|Ponitis hic inquit matrem vestram|"Here," saith she, "shall you bury your mother."}}
Your brother says something about how much better it would be to die at home. She's planned that for years. She has her place ready, next to your father. She looks at him, and then at you.
monica: Listen to him!
monica*: Put this body anywhere. Don't let it trouble you at all. I only ask you this: wherever you are, remember me at the Lord's altar. {{Confessions IX.11.27|Hoc corpus ubicumque. nihil vos eius cura conturbet. tantum illud vos rogo, ut ad domini altare memineritis mei, ubiubi fueritis|this body any where; let not the care for that any way disquiet you: this only I request, that you would remember me at the Lord's altar, wherever you be}}
Some friends ask her if she isn't afraid to leave her body so far from her own town.
monica*: Nothing is far from God. {{Confessions IX.11.28|Longe est deo, neque timendum est, ne ille non agnoscat in fine saeculi unde me resuscitet|"Nothing is far to God}}
@note altar
@hide all
She died on the ninth day, in the fifty-sixth year of her life and the thirty-third of yours.
@mus off
@pause 1200
You close her eyes. It comes up in you, enormous, and it's going to run over. And you order your eyes to take it back, and they do it. You're dry as a bone.
The boy isn't so good at it. When she stops breathing, he cries out loud, and everybody hushes him.
Evodius picks up a psalter, and begins to sing. The whole house sings the answer.
~~* I will sing to you, Lord, of mercy and judgment. {{Confessions IX.12.31|Misericordiam et iudicium cantabo tibi, domine|I will sing of mercy and judgments to Thee, O Lord}}
@mus exitu
? People are watching to see how you take it. They think that you don't feel anything.
+ Talk to the visitors about something suitable. {I mourn=talk rec}
  You sit apart and talk, about whatever's proper at such a time. You do it beautifully. And in God's ear, where none of them can hear you, you're scolding yourself for being so soft.
+ Go to the baths. {V mourn=bath rec}
  You've heard that they're called baths, balneum, because the Greeks say that it drives sorrow out of the mind. You've a bath. You get out, and you're just the same as you were before, but clean.
+ Go and find Adeodatus. {M mourn=boy}
  He's behind the house. He asks you if it's wrong to cry. You ought to know that; you're his father, and a philosopher. You tell him no. You don't do it yourself.
.
@note bath
@hide all
@bg monk
@amb waves
They carry her out. You go with her, and you come back, without a tear. Not even at the prayers, when the sacrifice of our ransom is offered for her, beside the grave.
You ask God to heal you of it, and he doesn't. You think that he's teaching you something about habit.
You go to bed. You sleep. And then you wake up in the night, by yourself, and it hurts a good deal less. And some lines of Ambrose come into your head.
@mus creator
@amb off
you*: God, creator of all things, who rule the sky, and dress the day in lovely light, and the night in the grace of sleep, so that rest may give tired limbs back to their work, and lift up weary minds, and loose the knots of grief. {{Confessions IX.12.32|Deus, creator omnium, polique rector vestiens, diem decoro lumine, noctem sopora gratia, artus solutos ut quies, reddat laboris usui, mentesque fessas allevet, luctuque solvat anxios|"Maker of all, the Lord, And Ruler of the height, Who, robing day in light, hast poured Soft slumbers o'er the night}}
It's a hymn for the evening. She knew it by heart. And little by little you get her back, just as she was: how she was with God, and how good she was to you.
? {solo}
+ "Let go." {}
.
@pause 900
=* And I let the tears go that I'd been holding back. I let them run as much as they liked, and I made a bed of them for my heart, and it rested on them. {{Confessions IX.12.33|Et dimisi lacrimas quas continebam, ut effluerent quantum vellent, substernens eas cordi meo|And I gave way to the tears which I before restrained, to overflow as much as they desired; reposing my heart upon them}}
you*: If anyone thinks that it was a sin, that I cried for my mother for a small part of an hour, my mother who was dead for a while to my eyes, and who had cried for me for so many years; let him not laugh at me. {{Confessions IX.12.33|Flevisse me matrem exigua parte horae, matrem oculis meis interim mortuam quae me multos annos fleverat ut oculis tuis viverem, non inrideat|I wept my mother for a small portion of an hour (the mother who for the time was dead to mine eyes, who had for many years wept for me that I might live in Thine eyes), let him not deride me}}
@note hymn
@aug bishop
@bg rembrandt
The notary's nose is running. He says that it's the lamp.
notary: What was her name, sir?
@pause 700
=* Let everyone who reads this remember, at your altar, Monica your servant, and Patricius, who was her husband. {{Confessions IX.13.37|Meminerint ad altare tuum Monnicae, famulae tuae, cum Patricio, quondam eius coniuge|may at Thy Altar remember Monnica Thy handmaid, with Patricius, her sometimes husband}}
It's the only time that you write it.
@note name
@fx black

@ch eleven|XI|The gift of God|Thagaste and Hippo, 388 to 396
@aug man
@bg pines
@mus ubi
@amb birds
You go home to Thagaste. You give away what your father left, and keep the house, and live in it with your friends. You fast, and pray, and read, and write, and people from the town walk in all day long to ask you for advice.
You're writing a book with Adeodatus. It isn't about him, it's with him. Everything that he says in it, he really said.
adeodatus: So when I talk, something comes out of my mouth.
you: Agreed.
adeodatus: And if I say "lion"?
He waits, very politely, for the lion.
@note magistro
you: So the word isn't the thing. The word's a finger pointing. Then what is it that a teacher does?
? You ask him as if you didn't know. You're no longer completely sure that you do.
+ "He points. You see it for yourself, or you don't." {I son=point rec}
  adeodatus: Then who's doing the teaching?
  you: There's somebody inside you, who shows you that it's true. I only stand here and wave my arms.
  adeodatus: You do do that.
+ "He finds out what he thinks." {V son=finds}
  adeodatus: You didn't know what you thought about lions?
  you: Not until just now.
+ "He listens to his son." {M son=listens}
  adeodatus: That's not an argument.
  you: No. It's an example.
.
you*: You know that all the ideas there are his, that I put in the mouth of the person I'm talking to. He was sixteen. I found many other things in him, more wonderful. That talent of his frightened me. {{Confessions IX.6.14|Horrori mihi erat illud ingenium|That talent struck awe into me}}
@hide all
@amb off
@bg evening
@mus off
@pause 900
you*: You took his life from the earth early, and I'm not anxious when I remember him. {{Confessions IX.6.14|Cito de terra abstulisti vitam eius, et securior eum recordor|Soon didst Thou take his life from the earth: and I now remember him without anxiety}}
That's all you say. It's one sentence. You don't tell anyone what he died of, or when, or whether you were there.
@mus her
@aug bishop
@bg rembrandt
The notary has turned to a clean tablet, because he thinks there's going to be more.
? Is there going to be more?
+ "No. That's all." {M boy=one rec}
  = I had nothing in that boy but the sin. You had made him well.
+ "Write down what his name means." {V boy=name}
  notary: Given by God.
  you: Yes. Put that.
  = We called him Adeodatus. I thought when I was eighteen that it was only a name.
+ "Ask why." {I boy=why}
  You dictate the question. It's a short one. You leave plenty of room after it.
  = You gave him, and you took him, and he was mine for sixteen years. I asked you why, and I'm still listening.
.
@note adeodatus
@aug man
@hide all
@bg harbour
@mus aeterne
@amb waves
You've made yourself a rule. You never go to any town that hasn't got a bishop, in case they need one. A man who writes books isn't safe.
Hippo's safe. They've got a bishop. Valerius is old, and he's Greek, and he finds Latin hard work, but he's in excellent health. So you go to Hippo, in 391, to see a man about joining your monastery.
@amb off
@bg basilica
You're standing among the people, near the back, on a Sunday.
valerius: My brothers. I am old. This church, she needs a priest. A priest who can speak to you.
He looks slowly round the building. So does everybody else.
@amb crowd
@fx shake
And then there are hands on your arms, and on your back, and you're being pushed to the front, and the whole church is shouting.
? It's a perfectly ordinary way to choose a priest. It's just that it's you.
+ Weep. {M ord=weep rec}
  You weep, in front of everyone. A kind man pats you on the arm. He thinks that you're disappointed. A priest is a very good start, he says, you'll be a bishop before you know it.
+ Look for the door. {V ord=door}
  It's a big church. There are several hundred people between you and the door, and they're all delighted to see you.
+ "I'm not ready. I don't know enough." {I ord=ready rec}
  valerius: Good! This is what they all should say.
  Afterwards you write to him, and ask for a few months, only until Easter, to study the Scriptures properly. You've taught rhetoric for thirteen years, and you're afraid to open your mouth.
.
@amb off
@note hippo
In Africa a priest never preaches if there's a bishop there. Valerius doesn't care. He's Greek. He sits, and beams, and lets you do it.
And four or five years later he writes in secret to the primate at Carthage, and asks to have you as bishop beside him, before some other town can steal you.
you*: For you I'm a bishop. With you I'm a Christian. {{Sermon 340.1|Vobis enim sum episcopus, vobiscum sum Christianus}}
@hide all
@aug bishop
@bg courtyard
@mus road
So this is your life. Every morning you're a judge. People queue to have you settle who owns the olive trees. You sit there sometimes until the middle of the afternoon without any lunch.
The other church in Hippo, the Donatists, is bigger than yours. It's so near that you can hear them singing. For a while their bakers wouldn't bake for your people.
@note donatists
You all live in one house, and share one table, and there's something written on it.
you*: Whoever likes to gnaw at people behind their backs had better know that he isn't wanted at this table. {{Possidius, Life 22|Quisquis amat dictis absentum rodere vitam, hanc mensam indignam noverit esse suam}}
A visiting bishop started to, once, and you stood up, and told him that either the verse went or you did.
@note table
? There was a time when you'd planned to run away into the desert, like Antony.
+ "I'd still like to." {V flee=yes}
  = I had my bag half packed. But you wouldn't have it. You said that Christ died for all, so that people who are alive should stop living for themselves.
+ "This is the desert." {I flee=here}
  = I'd wanted a desert where I could be alone with you. You gave me one with four hundred people in it, and a lawsuit about a wall.
+ "Who'd have fed them?" {M flee=feed}
  = I'm frightened by what I am for them, and I'm comforted by what I am with them.
.
You've begun to be ill, on and off. You don't sleep.
And one night you lie on your side, and send for a notary.
@fx black

@ch twelve|XII|The palace|Hippo, the same night
@aug bishop
@bg rembrandt
@mus off
The lamp wants oil. You've told him all of it now, up to Ostia. He's run out of wax, and he's rubbing out some letters with his thumb.
notary: Is that the end, sir?
you: That's who I was. They'll want to know who I am.
You lie back. You shut your eyes, and look for him.
@hide all
@bg memory
@mus memory
you*: And I come to the fields and the wide palaces of memory, where the treasures are, the pictures of more things than I can count. {{Confessions X.8.12|Et venio in campos et lata praetoria memoriae, ubi sunt thesauri innumerabilium imaginum|And I come to the fields and spacious palaces of my memory, where are the treasures of innumerable images}}
It's all here. You can walk about in it with your eyes shut. You can tell lilies from violets, and there isn't a flower in the room.
Some things come when they're called. Some of them take a while, as if they had to be fetched from a back room. And some come rushing out in a crowd when you wanted something else:
you*: "Is it us, perhaps?" {{Confessions X.8.12|Ne forte nos sumus?|"Is it perchance I?"}}
@note memory
:hall
? Who are you looking for?
+ Your friend from Thagaste. {if:!h1 h1=1 v+1}
  @bg evening
  @amb crickets
  He's still twenty-two. That's a shock. You could be his father.
  @if joke=font
  friend: You slept through your own salvation, you said.
  you: I've stopped being funny about it.
  friend: That's a pity.
  @end
  @if joke=ask
  friend: You asked me if I felt any holier.
  you: Did you?
  friend: I felt thirsty. But I knew whose I was.
  @end
  @if joke=fear
  friend: You said that you'd been frightened. I ought to have started with that.
  @end
  @if rebuke=wait
  friend: You were going to have it out with me when I was stronger.
  you: You were right. That's what I was going to say. It took me ten years.
  @end
  @if rebuke=sorry
  you: I said I was sorry. I never knew if you heard me.
  friend: I heard you.
  @end
  @if rebuke=out
  you: I had three speeches ready.
  friend: Were they good?
  you: They were very good.
  @end
  = I looked for my friend, and he was there, and he hadn't changed his mind.
  @hide all
  @amb off
  @bg memory
  @goto hall
+ Your father. {if:!h2 h2=1 v+1}
  @bg arch
  patricius: Did it pay? Carthage?
  you: Yes. Not how you'd planned.
  patricius: I sold a field for that.
  You never thanked him. You were sixteen, and then he was dead. You hardly mention him in the book, and when you do, you aren't kind.
  He was baptised, at the end. She managed it. She never told tales of him to the neighbours, and she waited until he wasn't angry to say what she thought, and it took her years.
  patricius: I was proud of you. When you did Juno.
  @if juno=roar
  patricius: That dog!
  @end
  = I looked for my father. I'd put him behind a door, and he'd been standing there quite patiently.
  @hide all
  @bg memory
  @goto hall
+ Faustus. {if:!h3 h3=1 v+1}
  @bg house
  faustus: Did you ever find out about the eclipses?
  you: The astronomers were right.
  faustus: Ah. Good. I did wonder.
  They exiled him to an island. He wrote a book against the Catholics, and you'll write thirty-three books against his. But he told you the truth once, when it would've been easier not to.
  = I looked for a man who had been wrong about nearly everything, and I found I owed him something.
  @hide all
  @bg memory
  @goto hall
+ The beggar in Milan. {if:!h4 h4=1 v+1}
  @bg arches
  beggar: What a day!
  @if beggar=coin
  He's still got your coin. He's bought the whole street a drink with it.
  @end
  @if beggar=laugh
  He moves over. There's room.
  @end
  @if beggar=think
  beggar: You were staring at me, sir. I didn't mind.
  @end
  You never found out his name. You gave a speech that week in front of an emperor, and you can't remember one word of it, and you can still see the sun on that wall.
  = I looked for the day that I was at the top of the world, and it wasn't there. There was only the beggar.
  @hide all
  @bg memory
  @goto hall
+ Her. {if:!h5 h5=1 v+1}
  @bg courtyard
  @mus her
  @amb birds
  She's exactly where you left her: at the well, not looking round.
  @if parting=hands
  her: You didn't say anything. I was glad. I'd been afraid that you'd say something good.
  @end
  @if parting=stay
  her: You asked me to stay. It wasn't any use. But I've got it. I kept it.
  @end
  @if parting=best
  her: You're not using the voice.
  you: No. I've given it up.
  @end
  @if tell=name
  her: You left a space.
  you: He closed it up.
  her: I know. It's all right. It's still there.
  @end
  @if tell=did
  her: You wrote it all down, what you did after. You needn't have.
  you: You kept your promise. I wanted somebody to know that.
  @end
  @if tell=wound
  her: You said that it bled.
  you: Yes.
  her: Yes.
  @end
  And then she does look round.
  her: Is he tall? The boy?
  @pause 1200
  You don't know if anybody ever told her.
  = I looked for her, and she asked after our son. You must tell her, Lord. I've never been able to.
  @hide all
  @amb off
  @bg memory
  @mus memory
  @goto hall
+ Adeodatus. {if:!h6 h6=1 v+1}
  @bg pines
  @amb birds
  adeodatus: Lion!
  He looks behind him for it, and then he looks at you, to see if you're laughing. You are.
  @if son=listens
  adeodatus: It still isn't an argument.
  @end
  @if son=point
  adeodatus: I found him, you know. The one inside, who does the teaching.
  @end
  @if son=finds
  adeodatus: Have you found out what you think yet?
  you: Nearly.
  @end
  He's sixteen. He'll be sixteen when you're seventy. He has got a white robe on, and it's still too long for him.
  = I looked for my son, and I found that I wasn't afraid.
  @hide all
  @amb off
  @bg memory
  @goto hall
+ Your mother. {if:!h7 h7=1 v+1}
  @bg scheffer
  @amb waves
  She's at the window. She hasn't turned round. She knows who it is.
  @if dream=turn
  monica: Where who is, there who'll be?
  you: Where you are, there I'll be.
  monica: You see? It isn't difficult.
  @end
  @if dream=want
  monica: I dreamed what I wanted, did I?
  you: No, Mother.
  @end
  @if dream=eat
  monica: You ate that night. I remember. I thought, well, he's eating.
  @end
  @if lie=friend
  monica: That friend of yours. The one with the mother.
  you: There wasn't any friend.
  monica: I know that. I did pray for him, though. In case.
  @end
  @if lie=morning
  monica: You had your good shoes on.
  @end
  @if lie=here
  monica: You said that you'd be there when I came out.
  you: I'm here now.
  @end
  = I looked for my mother, and she'd got there before me. She always had.
  @hide all
  @amb off
  @bg memory
  @goto hall
+ God. {if:v>=3}
  You've met a good many people. You've been through every room. He isn't one of the pictures.
.
@hide all
@mus lux
you*: But what is it that I love, when I love you? {{Confessions X.6.8|Quid autem amo, cum te amo|But what do I love, when I love Thee?}}
You go outside, and ask.
@bg capebon
you*: I asked the earth, and it said: It isn't me. {{Confessions X.6.9|Interrogavi terram, et dixit, non sum.|I asked the earth, and it answered me, "I am not He"}}
@bg monk
you*: I asked the sea, and the deeps, and the creeping things that live there, and they answered: We aren't your God. Look higher. {{Confessions X.6.9|Interrogavi mare et abyssos et reptilia animarum vivarum, et responderunt, non sumus deus tuus; quaere super nos.|I asked the sea and the deeps, and the living creeping things, and they answered, "We are not thy God, seek above us."}}
You ask the wind, and the sun, and the moon, and the stars.
~* He made us. {{Confessions X.6.9|Ipse fecit nos}}
? And so where did you find him, that you were able to look for him?
+ In something that you'd forgotten. {M sought=forgot}
  Everybody wants to be happy. You must have known it once, or how would you know that this isn't it?
+ In the question. {I sought=ask}
  You turned into a great question to yourself, once, on a wall in Thagaste. It was the first true thing that you'd ever been.
+ You didn't. He found you. {V sought=found}
  You were running. You were running quite fast.
.
@fx white1
@bg champaigne
@fx clear
@mus magne
=* Late have I loved you, beauty so old and so new, late have I loved you! {{Confessions X.27.38|Sero te amavi, pulchritudo tam antiqua et tam nova, sero te amavi|Too late loved I Thee, O Thou Beauty of ancient days, yet ever new! too late I loved Thee!}}
=* And look, you were inside, and I was outside, and I was looking for you there. You were with me, and I wasn't with you. {{Confessions X.27.38|Et ecce intus eras et ego foris, et ibi te quaerebam|And behold, Thou wert within, and I abroad, and there I searched for Thee}}
=* You called, and you shouted, and you broke through my deafness. You flashed, you shone, and you put my blindness to flight. {{Confessions X.27.38|Vocasti et clamasti et rupisti surditatem meam; coruscasti, splenduisti et fugasti caecitatem meam|Thou calledst, and shoutedst, and burstest my deafness. Thou flashedst, shonest, and scatteredst my blindness}}
=* I breathed in your fragrance, and I pant for you. I've tasted you, and I'm hungry and thirsty. You touched me, and I burned for your peace. {{Confessions X.27.38|Gustavi et esurio et sitio; tetigisti me, et exarsi in pacem tuam|I tasted, and hunger and thirst. Thou touchedst me, and I burned for Thy peace}}
@note sero
@pause 900
@hide all
@bg rembrandt
@mus aeterne
Anybody else would've stopped there.
notary: Is THAT the end, sir?
you: No. They'll think that I'm cured.
? What still gets you? He's asking for the book. You might as well tell him.
+ "Music." {M still=music rec}
  =* When it happens that the singing moves me more than what's being sung, I confess that I've sinned, and I'd sooner not have heard the singer. See what I'm like! {{Confessions X.33.50|Cum mihi accidit ut me amplius cantus quam res quae canitur moveat|when it befalls me to be more moved with the voice than the words sung, I confess to have sinned penally}}
+ "Praise." {V still=praise rec}
  =* We're tried by it every day, Lord, and there's never a day off. The human tongue's the furnace that we're put in daily. {{Confessions X.37.60|Cotidiana fornax nostra est humana lingua|Our daily furnace is the tongue of men}}
  notary: It's very well put, sir.
  you: You see?
+ "Lizards." {I still=lizard rec}
  notary: Lizards.
  =* What about when I'm sitting at home, and a lizard catching flies, or a spider wrapping them up when they've run into her web, has me staring? {{Confessions X.35.57|Quid cum me domi sedentem stelio muscas captans vel aranea retibus suis inruentes implicans saepe intentum facit|What, when sitting at home, a lizard catching flies, or a spider entangling them rushing into her nets, oft-times takes my attention?}}
.
=* Give what you command, and command what you will. {{Confessions X.29.40|Da quod iubes et iube quod vis|Give what Thou enjoinest, and enjoin what Thou wilt}}
@note give
@amb birds
It's getting light. You can hear the bakers' carts. In a minute there'll be somebody at the door about an olive tree.
notary: Will people want to read this, sir?
? You think about it.
+ "They'll want to read about the pears." {V}
  notary: I did like the pears.
+ "If they do, let them read it as I would. With love." {M}
  notary: Is there any other way to read?
  you: Oh, yes.
+ "It isn't really for them." {I}
  notary: Then who's it for?
  You look at the ceiling. The young man looks as well.
.
@amb off
@fx black

@ch thirteen|XIII|The city|Hippo, 410 to 430
@aug old
@bg destruction
@mus superflumina
@amb fire
On the twenty-fourth of August, 410, the Goths take Rome. Nobody has taken Rome for eight hundred years.
The refugees come to Africa by the shipload. The rich ones ask you where the theatre is.
And they ask you something else. We had the old gods for a thousand years, and nothing like this ever happened. Now we have yours. What have you done to us?
@amb off
@bg rembrandt
You're fifty-eight when you start to answer, and seventy-two when you finish. It comes to twenty-two books. You haven't got an army, or a government, or very good eyesight. You explain what a city is.
you*: Two loves made two cities. Love of self, to the point of despising God, made the earthly one. Love of God, to the point of despising oneself, made the heavenly one. {{City of God XIV.28|Fecerunt itaque civitates duas amores duo, terrenam scilicet amor sui usque ad contemptum Dei, caelestem vero amor Dei usque ad contemptum sui}}
They're mixed up together, you say, until the end. You can't tell by looking. You can only ask people what they love.
@note city
In those years you're writing about the Trinity, and arguing with Pelagius. He'd heard somebody in Rome read out "Give what you command", and nearly hit him.
Pelagius says that people can be good if they try. You remember a garden, and three ways of saying "now".
@bg magnasco
@mus lux
There's a story about you from these years. Nobody told it until about eight hundred years later, so it probably isn't true. You were walking on the beach, and there was a child there with a shell and a hole in the sand.
Keep that story. You'll want it.
@note beach
@bg harbour
@mus nightsea
@amb waves
This one's true. It's in a letter that nobody read for fifteen hundred years. There are slave traders in the port of Hippo. They come in gangs, at night, to the farms in the hills, with weapons, and shouting, and they take whoever they find. A ship's loading in your harbour.
You're out of town. Some of your people hear about it, and they don't wait for you.
captive: They'd told us that we'd be eaten. Then the hatch came off, and it was a lot of people with lanterns, and one of them had a ladle.
About a hundred and twenty people come up off that ship, and out of the cellars where they'd been hidden.
? You come home, and your house is full. You haven't got the money to feed them, and the traders have friends in high places.
+ Go down, and ask them one by one where they come from. {M ship=ask}
  There's a girl who won't say anything at first. You sit on the floor. You ask about her mother's cooking.
  = We asked them their names. It's a small thing. The traders hadn't.
+ Write to Alypius, in Italy. He'll know what the law is. {I ship=law rec}
  Alypius is a bishop now, and still a lawyer. You send him the whole thing: the names, and the prices, and the law, and you ask him to put it in front of the emperor.
  = I wrote: if nobody stops them, there'll be nobody left in Africa. And I wrote down what that little girl said, for anyone who'd listen.
+ Sell the silver. {V ship=silver rec}
  You've done it before. You have the altar vessels broken up and melted down, and there are people who don't like it.
  = Ambrose did it too, and he got shouted at as well. The Church doesn't have gold in order to keep it.
.
@note captives
@hide all
@amb off
@bg desolation
@mus media
In 429 the Vandals cross over from Spain with their wives and children, eighty thousand of them, and come along the coast. City after city goes. By the summer of 430 they're outside Hippo.
You're seventy-five. The town's full of bishops who've lost their towns. They all eat at your table. Possidius is one of them. He was your pupil, and he's been your friend for forty years.
@bg sunset
possidius*: He said to us at table: What I'm asking God for is that he'd be good enough to set this city free; or if he sees it otherwise, that he'd make his servants strong enough to bear it; or else that he'd take me out of this world to himself. {{Possidius, Life 29|Noveritis me hoc tempore nostrae calamitatis id Deum rogare, ut aut hanc civitatem ab hostibus circumdatam liberare dignetur, aut si aliud ei videtur, suos servos ad perferendam suam voluntatem fortes faciat, aut certe ut me de hoc saeculo ad se accipiat}}
In the third month of the siege, you get a fever.
@note siege
@hide all
@bg rembrandt
@mus miserere
You ask for the psalms of David that are about being sorry. There are only a few of them. You have them copied out large, on sheets, and hung on the wall where you can see them from your bed.
You ask everybody not to come in, except when the doctor does, or when they bring you something to eat. You've ten days, and you're busy.
? Your eyes keep going back to one line.
+ "Out of the depths I have cried to you, O Lord." {V psalm=depths}
  You know those depths. You've swum in them. There was a ship, once.
+ "Have mercy on me, O God, according to your great mercy." {M psalm=mercy}
  You notice that he doesn't say, according to my small sins.
+ "Blessed are those whose sins are forgiven." {I psalm=blessed}
  It begins with the happy life. You've been asking people about that ever since you were nineteen. And here it is on the wall.
.
You read, and you cry, steadily, like somebody who's got a lot of it and no reason to hurry. You've had practice.
@pause 900
~~ In the next street a child's singing something. The Vandals are at the gates, and the child's playing.
? {solo}
+ "Late have I loved you." {}
.
@fx white1
@mus off
@pause 1600
@fx white3
@pause 2400
@fx clear
@bg coello
@mus exitu
The twenty-eighth of August, 430. We were there, says Possidius, and we saw it, and we were praying.
possidius*: He didn't make a will. He was a poor man of God, and he'd nothing to make it with. {{Possidius, Life 31|Testamentum nullum fecit, quia unde faceret pauper Dei non habuit}}
possidius: He used to tell us to take good care of the library.
The town held out for another eleven months. Then everyone left, and the Vandals burned it. Somebody had taken care of the library.
@note death
@hide all
@fx black
@if top=M
@bg pines
@mus her
@amb birds
Ostia, the summer of 1945. There's been another war.
In a yard beside the church, two boys want to put up a post for a ball game. They're digging a hole for it. They hit marble.
There's writing on it. It's Latin, so they go and get somebody.
~~* Here your most chaste mother laid down her ashes, Augustine, a second light to your deserving. {{Epitaph of Saint Monica, Ostia|Hic posuit cineres genetrix castissima prolis, Augustine, tui altera lux meriti}}
@pause 900
People had copied the words down in the Middle Ages, and lost the stone. She'd told you to put her anywhere, and not to trouble about it.
And there she was: under a children's game.
@note monica
= I remembered her at your altar. You remembered where I'd put her.
@amb off
@end
@if top=I
@bg rubens
@mus lux
@amb waves
All right: the story.
You're walking on the beach. You're trying to understand the Trinity. You've been at it for about fifteen years. There's a child, running down to the sea with a shell, and back to a hole in the sand, and pouring it in.
you: What are you doing?
~~ I'm putting the sea in here.
you: It won't go in.
~~ It'll go in here before it'll go in there.
And he points at your head.
It never happened. But you did say this, in a sermon, on an ordinary day, to some people who had come in out of the heat:
you*: If you've understood it, it isn't God. {{Sermon 117.5|Si enim comprehendis, non est Deus}}
= I asked, and I asked, and I'd be sorry to have been given anything small enough to keep.
@hide all
@amb off
@end
@if top=V
@bg moonlight
@mus nightsea
@amb waves
A harbour, at night. You've seen it before. The ships were loading then too, and there was somebody on the shore.
There are lanterns. People are running down to the water with hooks and ropes, and shouting. They're bakers, and a man who has a lawsuit about a wall. They've never done anything like it in their lives.
Everything goes to its own place, you used to tell them. A stone goes down, and a flame goes up. You drop a stone, and you don't have to tell it where to go.
you*: My weight is my love. Wherever I'm carried, that's what carries me. {{Confessions XIII.9.10|Pondus meum amor meus; eo feror, quocumque feror|My weight, is my love}}
@pause 700
captive: Who sent you?
It's a man with a ladle. He's thinking. Nobody did, as far as he can remember.
= They didn't wait for me. I've never been so proud of anyone.
@hide all
@amb off
@end
@fx black
@bg lateran
@mus magne
This is the oldest picture of you that there is. It's in Rome, on the wall of what was once the popes' library, and it was painted about a hundred and fifty years after you died. He never saw you, whoever he was. He has given you a book.
~~* The other Fathers said this and that. This man said everything, in the Roman tongue, thundering out hidden meanings. {{Inscription under the Lateran fresco|Diversi diversa patres, sed hic omnia dixit Romano eloquio mystica sensa tonans}}
@note fresco
You'd have liked it, about the thunder. You'd have confessed that you liked it.
@bg hippo
@amb birds
The road's still there. The town's called Annaba now, and there's a church on the hill with your name on it. The pears are quite good.
@bg reading
@amb off
@mus creator
Somewhere this afternoon there's a boy who doesn't like Greek, or it may be Latin. He's got a book open that he didn't choose. It's about a boy who didn't like Greek.
He's got as far as the pears.
The window's open. Somebody small is playing in the next garden, and singing the same two words, over and over.
@sfx child
@pause 2200
? {solo}
+ "Take it and read." {}
.
@fin
`;

// Notes. k: chapter. Each says what is documented, what is argued over, and what this game made up.
window.NOTES = {
  sore: ['The bishop\'s complaint', 'pro', 'In Letter 38, written about 397, Augustine tells his friend Profuturus that he is confined to bed, and that he can neither walk nor stand nor sit, because of the pain and swelling of piles. It was about this time that he began the Confessions. That he dictated the book from bed on one particular night is this game\'s invention, and so is this notary, though he did work with stenographers.'],
  book: ['The Confessions', 'pro', 'Thirteen books, written in Latin between about 397 and 401, and addressed from the first line to the last to God. Confessio means owning up to a sin, and it also means praise, and professing what you believe. A gold square after a line in this game means that he really says it. The words in English are this game\'s own translation from the Latin. Open the square to see the Latin, the place, and what E. B. Pusey made of it in 1838.'],
  thagaste: ['Thagaste', 'one', 'Now Souk Ahras, in the hills of Algeria near the Tunisian border. Augustine was born there on 13 November 354. The sea in a cup of water is his own memory, from Letter 7. His mother\'s name, Monnica, is probably Berber. He spoke Latin from the cradle, and knew some Punic.'],
  parents: ['Monica and Patricius', 'one', 'He tells us that he was signed with the cross and given blessed salt from birth (I.11.17), as was done with catechumens. Patricius was a poor man of the town council, generous and quick-tempered (II.3.5, IX.9.19). There was a brother, Navigius, and at least one sister, who later ran a convent at Hippo. Their conversation here is invented.'],
  beaten: ['The first prayer', 'one', 'I.9.14. When he was old he said that if he were offered a choice between death and being a child again, he would choose death (City of God XXI.14).'],
  ball: ['Playing ball', 'one', 'I.9.15 and I.10.16. The teacher who was sicker with envy over losing an argument to a colleague than the boy ever was over losing a ball game is Augustine\'s own observation. The three excuses are this game\'s.'],
  greek: ['Greek', 'one', 'I.13.20 to I.14.23. He never learned it well. He had enough to check a verse of Scripture, and he regretted that he hadn\'t more. The sentence about curiosity and fear has been quoted by teachers ever since. He goes on to say that God\'s law uses fear as well, to call us back.'],
  deferred: ['Baptism put off', 'one', 'I.11.17 to 18. In the fourth century many Christian families put off baptism until the dangerous years were over, because serious sins committed after it were thought to need a long public penance. Augustine thought that it had been a mistake, and as a bishop he preached for the baptism of infants.'],
  disertus: ['Disertus, desertus', 'two', 'II.3.5. Disertus means "eloquent". Desertus means "deserted", and is where we get "desert". He never could leave that kind of thing alone. The scene on the wall is II.3.7.'],
  pears: ['The pears', 'two', 'II.4.9 to II.10.18. He gives seven chapters to them. People have wondered ever since why a man with so much else to confess took so long over this. One answer is that every other sin he can think of was after something good in the wrong way, and that in this one he can\'t find what the good thing was. Another is that there was a tree, and fruit, and it was forbidden, and he wasn\'t alone. The notary\'s remarks are invented.'],
  sartago: ['Carthago, sartago', 'three', 'III.1.1. A sartago is a frying pan or a cooking pot. Pusey keeps the heat and loses the joke: "a cauldron of unholy loves." Carthage was the second city of the western empire.'],
  wreckers: ['The Wreckers', 'three', 'III.3.6. In Latin they are the eversores, the people who turn things upside down.'],
  her: ['The woman without a name', 'three', 'He lived with her for about fourteen years, and she was the mother of his son. IV.2.2 says that he was faithful to her, and VI.15.25 describes losing her. He never says her name, or where he met her. Some readers think that he was protecting her, some that he was ashamed, and some that he left it out because readers of his day would have found it odd to give it. Everything that she says in this game is invented, except for her vow. At III.3.5 he mentions that he once arranged something shameful inside a church during the service. People have guessed that this was how they met. It is only a guess.'],
  hortensius: ['Cicero\'s Hortensius', 'three', 'III.4.7 to 8. A dialogue urging the reader to take up philosophy. It is lost. About a hundred scraps survive, many of them because Augustine quoted them. The remark that the name of Christ wasn\'t in it is his. Reading it aloud to her is invented.'],
  mani: ['The Manichees', 'three', 'Mani was a prophet of the third century, from Persian Babylonia, and his followers got as far as China. Augustine was a hearer among them for about nine years. The hearers brought food to the elect, who weren\'t allowed to pick it themselves. The weeping fig is at III.10.18. The religion explained evil by making it a second power as old as God, so that a person who sinned could say that it wasn\'t he who had done it (V.10.18).'],
  rule: ['The dream of the rule', 'three', 'III.11.19 to 20. The rule is a wooden one, a regula, like a carpenter\'s ruler or a plank, and also a rule in the other sense, a rule of faith. Her answer, and how much it shook him, are both in the text. Look at the scrap of paper floating over their heads in the picture: ubi tu, ibi ille. The dream came true about nine years later, and he remembers it in the garden (VIII.12.30).'],
  tears: ['The son of those tears', 'three', 'III.12.21. The bishop isn\'t named. Vade a me, he says, ita vivas: "Go away from me, as you live." It is one of the more useful things ever said by a man who was tired of being asked.'],
  friend: ['The friend', 'four', 'IV.4.7 to IV.7.12. He isn\'t named either. The joke, the look, and the answer are in the text, though not the exact words of the joke. So is the fact that Augustine meant to have it out with him when he was stronger, and that he wasn\'t there when he died.'],
  half: ['Half my soul', 'four', 'Horace calls Virgil animae dimidium meae in Odes I.3. When he was old, Augustine reread the passage that follows, about being afraid to die in case his friend should die altogether, and he thought that it was showing off rather than a serious confession (Retractations II.6). The lines about how sweet crying is come from IV.5.10.'],
  faustus: ['Faustus of Milevis', 'five', 'V.3.3 to V.7.13. He really did say that he didn\'t know, and Augustine really did like him for it. "The modesty of a mind that admits it is a finer thing than what I was wanting to know." The other two questions are invented.'],
  cyprian: ['The night at Saint Cyprian\'s', 'five', 'V.8.15. He says that he pretended to have a friend whom he didn\'t want to leave until the wind was fair. Cyprian was the bishop of Carthage who was martyred in 258. A shrine of his stood by the harbour. He doesn\'t say whether the mother of his son was on board, but she and the boy were with him later on in Milan.'],
  fees: ['Students in Rome', 'five', 'V.12.22. "I hated them too in my heart, though not with a perfect hatred", he says, making a joke out of Psalm 138.'],
  symmachus: ['Symmachus', 'five', 'V.13.23. Quintus Aurelius Symmachus was Prefect of Rome in 384, and the best-known pagan in the Senate. That same year he asked the emperor to put the altar of Victory back in the senate house, and Ambrose stopped it. The road north went over the bridge in the picture.'],
  ambrose: ['Ambrose of Milan', 'six', 'He was governor of the province when he was chosen as bishop in 374. The story of the child\'s voice was told by his secretary Paulinus. The figure in this game is really him: it comes from a mosaic in a chapel of his own church in Milan, made within about a century of his death. Of all the people here he is the only one who is wearing his own face.'],
  silent: ['Reading without a sound', 'six', 'VI.3.3. People used to say that nobody in the ancient world read silently, and that this was the first record of it. That isn\'t so: Greeks and Romans did sometimes. What struck Augustine was that Ambrose did it with visitors in the room. At VI.2.2 he says that Ambrose used to congratulate him on having such a mother.'],
  porridge: ['Bread, porridge and wine', 'six', 'VI.2.2. Meals at the tombs of the dead were an old African custom. Ambrose forbade it, because it gave drunkards an excuse, and because it looked like the pagan feasts for the dead. The storm at sea, and her words about seeing him a Catholic, are in VI.1.1.'],
  speech: ['The speech', 'six', 'VI.6.9. He says that he was going to deliver praises to the emperor with a great many lies in them. The speech is lost. We know that he made one for the consul Bauto on 1 January 385. All the lines here are invented, although real panegyrics of the time are every bit as bad. The emperor Valentinian II was born in 371. The painting shows a different one, Honorius, who was said to have been fonder of his poultry than of Rome.'],
  beggar: ['The beggar', 'six', 'VI.6.9 to 10. It happened while he was getting the speech ready. He says that the man was drunk, joking and cheerful, and wished people luck for his wine money. What the beggar says here is invented.'],
  alypius: ['Alypius', 'six', 'VI.7.11 to VI.10.16. He came from Thagaste, a little younger than Augustine and better born, and he was his friend for nearly fifty years. The story of the arena is at VI.8.13. Paulinus of Nola had asked for the story of Alypius\'s life, and it may be that this is what set Augustine writing. Alypius was already bishop of Thagaste when the Confessions came out.'],
  match: ['The engagement', 'seven', 'VI.13.23. The girl had to be two years older before she could legally marry, and Roman law allowed that at twelve. It was a match made for money and advancement, as he says himself. Monica asked God for a dream about it, and didn\'t get one she trusted. The marriage never took place.'],
  platonists: ['The books of the Platonists', 'seven', 'VII.9.13. They were probably by Plotinus and Porphyry, in the translation by Marius Victorinus. He says that what he read there was in effect the opening of Saint John\'s Gospel, as far as "the Word was God", and then he lists what wasn\'t there. The sponge is his: he used to imagine the world as a sponge in an endless sea of God (VII.5.7).'],
  road: ['The country and the road', 'seven', 'VII.20.26 to VII.21.27. He was glad to have read the Platonists first and Saint Paul second, because it let him see the difference between people who know where they ought to go, and don\'t see how, and the road itself, which is Christ.'],
  victorinus: ['Victorinus', 'eight', 'VIII.2.3 to 5. Marius Victorinus was the most famous professor in Rome and did have a statue in the Forum. He was baptised in about 355. When the emperor Julian forbade Christians to teach literature, he gave up his chair. Augustine says that he was glad to have an excuse to be happy.'],
  antony: ['Antony', 'eight', 'VIII.6.14 to 15. Antony was the father of the Egyptian monks. He died in 356, about a hundred and five years old. The book in the hut was his life, by Saint Athanasius, in a Latin translation. The two men were agentes in rebus, who were imperial couriers and inspectors, and spies when they were wanted.'],
  notyet: ['Not yet', 'eight', 'VIII.7.17. Da mihi castitatem et continentiam, sed noli modo. He says that he had prayed it as a young man, and that he had been afraid God would hear him straight away.'],
  modum: ['Modo, modo', 'eight', 'VIII.5.12. Another pun: modo is "now" or "in a minute", and modus is a limit. His "in a minute" had no limit to it. The passage about the mind giving orders to itself is VIII.8.20 to VIII.9.21. The buttons behave as his will did.'],
  continence: ['Lady Continence', 'eight', 'VIII.11.27. He sees her as a person, calm and cheerful, with people of every age around her. The picture is of two women martyrs from Spain, by a painter who gave them the calm, and very nearly the smile.'],
  tolle: ['Take it and read', 'eight', 'VIII.12.29. Nobody has ever found out what the children were playing. The oldest manuscript, copied in the sixth century, doesn\'t say that the voice came from the house next door, vicina, but from the house of God, divina. It may be a slip of the pen. The passage he read is Romans 13:13 to 14.'],
  regula: ['On the same rule', 'eight', 'VIII.12.30. He puts the wooden rule of the dream and the rule of faith into one phrase: stans in ea regula fidei. It was August 386, and he was thirty-one.'],
  cassiciacum: ['Cassiciacum', 'nine', 'IX.3.5 to IX.4.8, and the three dialogues he wrote there: Against the Academics, On the Happy Life, and On Order. The place may have been Cassago in Brianza, north of Milan. Licentius\'s poem about Pyramus and Thisbe, the psalm in the privy, and both sides of the argument are in On Order I.3 and I.8.'],
  mouse: ['The mouse', 'nine', 'On Order I.3.6 to 9. The sound of the water, the leaves, and Licentius banging to frighten a mouse are all there, and the conversation went on until daylight. The remark about Virgil isn\'t there.'],
  happy: ['Three days of talk', 'nine', 'On the Happy Life, 386. It was his birthday, 13 November, and he says that the lunch was so slight that nobody\'s wits were dulled by it. The answers marked in gold are given in the dialogue by the people who give them here. Monica worried that women weren\'t supposed to be in books like that. He told her that there had been women philosophers in the old days, and that he liked her philosophy very much (On Order I.11.31).'],
  toothache: ['The toothache', 'nine', 'IX.4.12. He was frightened, he says, because nothing like it had ever happened to him since he was born. The conversations with Adeodatus in this chapter are invented.'],
  baptism: ['Easter 387', 'nine', 'IX.6.14. Ambrose baptised them during the Easter vigil, on the night of 24 to 25 April. The foundations of the eight-sided pool can still be seen under the square in front of Milan Cathedral. Alypius\'s bare feet on the frozen ground are in the text. The candidates answered "Credo" three times, and went under the water three times.'],
  tedeum: ['A legend about a hymn', 'nine', 'A story from the early Middle Ages says that when Ambrose had baptised Augustine, the two of them made up the Te Deum on the spot, a line each in turn. It isn\'t true. It was believed for about a thousand years. The Te Deum is probably of about their time, though, and may be by Nicetas of Remesiana.'],
  window: ['The window at Ostia', 'ten', 'IX.10.23 to 26. He is careful to say that they may not have used those exact words. Most mystics describe what happens to one person who is alone. This happened to two people, in the middle of a conversation.'],
  altar: ['"Remember me at the altar"', 'ten', 'IX.11.27 to 28. It is one of the oldest and plainest pieces of evidence for the custom of praying for the dead at Mass. She had set her heart for years on being buried beside her husband. Augustine hadn\'t known that she no longer minded.'],
  bath: ['Baths', 'ten', 'IX.12.32. The Greek for a bath is balaneion, and somebody had told him that it came from ballein, "to throw", and ania, "sorrow". It doesn\'t. He tried it anyway, and confesses that it didn\'t work.'],
  hymn: ['Deus creator omnium', 'ten', 'IX.12.32 to 33. The hymn is by Ambrose, for the lighting of the lamps. The music that is playing is a chant for the same words, from a later book. How it was sung in Milan in 387 we don\'t know.'],
  name: ['Her name', 'ten', 'IX.13.37. It is the only place in the thirteen books where he gives the names of his mother and father, and he does it so that strangers will pray for them. The manuscripts have Monnica, with two n\'s.'],
  magistro: ['On the Teacher', 'eleven', 'De Magistro, 389. A conversation between the two of them about what words do. The joke about the lion is in it (8.23). It ends with the idea that a teacher only points, and that whatever is learned is learned from the truth within, which is Christ. The second and third answers here are invented.'],
  adeodatus: ['Adeodatus', 'eleven', 'IX.6.14. "Given by God." He died at about sixteen or seventeen, not long after they got back to Africa. This is all that is known. The other thing that Augustine says of him, near the end of his own life, is a quotation from Cicero: that a son is the only man whom a father would wish to be better than he is in everything.'],
  hippo: ['Caught', 'eleven', 'From the Life by his pupil Possidius (chapters 3 to 5, and 8), and from Sermon 355. The man who misunderstood his tears is there. So is the rule about never visiting a town that had no bishop. The letter to Valerius asking for time to study is Letter 21. He was ordained priest in 391, and bishop in 395 or 396.'],
  donatists: ['The other church', 'eleven', 'The Donatists had broken away after the persecution of 303 to 305, because they thought that clergy who had given up the Scriptures to be burned could no longer give valid sacraments. In much of Africa they were the majority. Augustine answered that it is Christ who baptises, whoever the minister is. For years he held that people should be won over only by argument. After about 405 he came to defend the use of the state\'s laws and fines against them, and quoted "compel them to come in." He begged the judges not to put anybody to death. It is the part of his work that has done the most harm in other hands.'],
  table: ['The table', 'eleven', 'Possidius, Life 22. He says that he saw it happen, when some of the guests were fellow bishops. The house at Hippo, where priests lived in common without property of their own, was the beginning of the Rule of Saint Augustine, which many orders still follow.'],
  memory: ['The palace of memory', 'twelve', 'X.8.12 to X.27.38. Orators were trained to remember a speech by walking through an imaginary building. Augustine walks through his, looking for God. The people he meets here, and what they say, are this game\'s idea. The things that come rushing out when he wanted something else are his.'],
  sero: ['Late have I loved you', 'twelve', 'X.27.38. All five senses are in it: he hears, and sees, and smells, and tastes, and is touched. Sero means "late", and also "too late", which is how Pusey took it.'],
  give: ['Give what you command', 'twelve', 'X.29.40, and three times more. When Pelagius heard a bishop in Rome repeat this line, he couldn\'t bear it, and nearly came to blows (On the Gift of Perseverance 20.53). The lizard and the spider are at X.35.57, and the music at X.33.49 to 50. His first readers must have expected a book by a bishop to end with him in perfect health.'],
  city: ['The City of God', 'thirteen', 'Begun in 413, finished about 426. The sack of Rome lasted three days. The refugees who went straight to the theatre are at I.33. The two cities aren\'t the Church and the State. They run through both, and through each person.'],
  beach: ['The child on the beach', 'thirteen', 'The story was first told of an unnamed theologian, early in the thirteenth century, and soon afterwards it was told of Augustine. Painters loved it. In Rubens the child has a shell.'],
  captives: ['The slave ship', 'thirteen', 'Letter 10*, written to Alypius in about 428. It is one of some thirty letters by Augustine that Johannes Divjak found in two French manuscripts, and printed in 1981. The numbers are his. So is the girl whom he questioned himself, who had been carried off from her home by night. The words that the captive speaks here are invented, and so is the ladle. That he had church plate melted down to ransom prisoners is in Possidius, Life 24.'],
  siege: ['The siege', 'thirteen', 'Possidius, Life 28 to 29. He was there, and ate at that table. The Vandals under Gaiseric reached Hippo in the late spring of 430. The figure of eighty thousand is from Victor of Vita, and may include everybody.'],
  death: ['28 August 430', 'thirteen', 'Possidius, Life 31. The psalms on the wall, the tears, and the ten days of being left alone are all there. He was seventy-five. Which psalms they were isn\'t said, but by tradition they were the ones the Church calls the penitential psalms. The child in the next street is invented. His library did survive. So did nearly everything he wrote, and that is more than we have from any other writer of the ancient world.'],
  monica: ['The stone', 'thirteen', 'The epitaph was composed by a nobleman called Bassus, and was known from copies in medieval manuscripts. In 1945 a piece of the stone itself was found next to the church of Sant\'Aurea at Ostia Antica, by boys who were digging a hole for a post, for a game. Some accounts say that it was football and some say basketball. It is now inside the church. Monica\'s body had been taken to Rome in 1430, and is in the church of Sant\'Agostino.'],
  fresco: ['The oldest portrait', 'thirteen', 'A fresco from the sixth century, found in 1900 underneath the Sancta Sanctorum at the Lateran in Rome. The name isn\'t on it, but the inscription fits nobody else. It is an elegiac couplet.'],
};
