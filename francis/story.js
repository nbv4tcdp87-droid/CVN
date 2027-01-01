// The script. "@ch key|number|title|subtitle" starts a chapter; "@bg", "@mus", "@amb", "@sfx" change the picture, music, background and effects.
// "@francis young|friar|sick" says which of his faces he is wearing. "@at place" moves the pin on the map. "@give id" is something he gives away. "@lauda id" adds a verse to the Canticle.
// "@foot key" puts a footnote on the next line. "name: words" is speech, "~" is a voice, "~~" a whisper, "=" is what Leo writes, and "*" after any of them means that it's in the old books. {{ref}} opens the original.
// "?" is a choice. In braces: what it leans towards (P poverty, S simplicity, C charity) and whether it's recorded (rec). "?!" is a choice that changes under your hand. "?#" is a question about what happened next.
window.STORY = String.raw`
@ch pro||The bishop's spare room|Assisi, September 1226
@francis sick
@at palace
@bg deathbed
@mus lamp
@amb crickets
There are soldiers outside the door, and they're here because of you.
They aren't here to keep you in. They're here in case somebody steals you. You're going to die soon, and Perugia would like to have you when you do, and so would one or two other places, and Assisi has let it be known that it will fight for you.
@note guards
You've never owned anything that was worth guarding. It makes you want to laugh, and laughing hurts.
You are forty-four. You can't see. Last year somebody put a hot iron to the side of your face, to cure your eyes, and it didn't cure them. Your stomach's ruined, and your liver, and your spleen, and your legs have swelled up like wineskins. There are holes in your hands and your feet, and you don't discuss them.
And you're lying in a palace, on a feather pillow. That's the part that really bothers you.
leo: Are you awake?
That's Leo. He's your secretary, and your confessor, and the only one who can change the bandage on your side without hurting you. You call him the little lamb of God. He's a good deal bigger than you are.
@note leo
you: What's the weather doing?
leo: It's fine. It's nearly evening. It's gone pink over Perugia.
you: They don't deserve it.
leo: No, Father.
There's a doctor here too, from Arezzo. His name's Bongiovanni, which means Good John, and you won't call him that, because nobody is good but God. You call him something else, and he has got used to it.
@note doctor
you: Tell me the truth about it. You won't frighten me.
You hear him put his bag down. You hear him wondering whether to lie. And then he tells you, like a decent man, and he gives you the date. The end of September, he thinks, or else the fourth of October.
? It's a strange thing to be told. It's like hearing that somebody's on the road, and has asked the way to your house.
+ "Welcome, my sister Death." {C rec}
  @foot soror
  you*: Welcome, my sister Death. {{bene}}
  You hold your hands out when you say it, as you would to a guest. The doctor's a practical man, and he looks behind him.
  = He wasn't afraid of her. He said that he had been rude about her when he was young, and it was time that they were introduced.
+ "October? I'll hardly have time to get ready." {S}
  doctor: I could be wrong by a day or two.
  you: Don't be. I've never been on time for anything in my life.
  = When they told him that he was dying he asked what day it was. Then he asked what there was for supper.
+ "Then get me out of this palace." {P}
  you: I can't die on a feather pillow. Whatever would I say, when I got there?
  = He asked to be carried out of the bishop's house. He said that he'd come into the world with nothing, and he wasn't going to leave it with a cushion.
.
Then you send for Leo and Angelo, and you ask them to sing. They know the song. You wrote it. They stand one on each side of the bed, and they get through it, more or less, with the tears running down into their beards.
And when they've finished you ask for it again. You have it in the morning, and after dinner, and in the middle of the night, when there's nobody to hear it but the soldiers.
elias: Father. Might I have a word?
That's Elias. He runs the Order. He builds things, and he finds the money for things, and he gets up early. There are five thousand brothers now, and somebody has to know where they all are, and it was never going to be you.
@note elias
elias*: It does me good to hear it, Father. But there are men standing guard down there, and they all think that you're a saint. I'm afraid they'll say, how can he sing like that, when he's going to die? He ought to be thinking about his death. {{mir121a}}
? He isn't being unkind. He's thinking of what people will say. He's always thinking of it, so that you don't have to.
+ "Let me sing, Brother." {S rec}
  you*: Let me be glad in the Lord, Brother, and sing to him, and in my illness too. By the grace of the Holy Spirit I'm so close to my Lord that I can very well be cheerful. {{mir121}}
  You hear Elias breathing through his nose. Then you hear one of the soldiers, down in the yard, trying out the tune.
  = Brother Elias asked him whether it was suitable. He said that he had looked into it, and it was.
+ "I am thinking about it. That's what the song's about." {C}
  elias: There's nothing about death in it.
  you: There isn't, is there? Leo, get the pen. We've left somebody out.
  = There was one verse missing, and he knew which one. He said that it would come when she did.
+ "Then take me somewhere where nobody's listening." {P}
  elias: There isn't anywhere, Father. There hasn't been for years.
  = Everybody was listening to him by then. He said that it was like living in a shop window.
.
@bg title
@mus assisi
@amb birds
So they carry you down. They've got you on a litter, and the soldiers go with it, in front and behind, in case of Perugia. It's two miles down to the plain, where the little church is, and the huts. It's where you started. You'd like to stop there too.
Halfway down there's the hospital where the lepers live. You know it by the smell of the lime trees, and by another smell, and you ask them to put you down.
you: Turn me round. I want to be facing the town.
leo: Father, you can't see it.
you: I know where it is.
So they turn you, and hold you up, and you lift one hand towards the whole of it, the walls and the towers and the roofs, and the olives underneath. There are people up there who threw mud at you. Some of them were related to you.
you*: Lord, they say that this was a wicked place once. And you were so kind as to choose it, all the same, and to let them know your name here. Don't look at how ungrateful we are. Be good to this town for ever. {{mir124}}
@note blessing
Nobody says anything. They pick up the litter, rather carefully, and go on down.
@fx black
@bg cross
@mus portiuncula
@at portiuncula
It's a church that would fit inside another church's porch. Saint Mary of the Angels, the Little Portion. There's a hut next to it, with a mud floor, and they put you on that, and for the first time in a month you're comfortable.
And Leo gets his board on his knees, and his ink, and he sharpens the pen. You can hear him doing it. He's been wanting this for weeks.
leo: They'll ask me, Father. All the ones who never met you. There are brothers in Germany, and England, and they'll say, what did he want us to do?
you: I've written them a Rule. Twice.
leo: They'll say, what was he like?
You think about that. You've been lied about a good deal, and some of it was very flattering. There's a story going about already that you were born in a stable.
you: I'll tell you what happened. Then you can write down what I want them to have, and leave out the rest.
leo: How will I know which is which?
you: I'll tell you when to write.
What happened is over, and you can't change any of it. What you can still change is what you say about it, and what you leave them. They're going to have to live on it for a long time.
@foot incipit
=* The Lord gave it to me, Brother Francis, to begin to do penance in this way. When I was in my sins, it seemed to me too bitter even to look at lepers. {{test1}}
leo: That's how it starts? With the lepers?
you: No. It starts with a shop.
@fx black
@ch c1|I|The King of the Feasts|Assisi, 1181 to 1202
@francis young
@at assisi
@bg tailor
@mus shop
@amb crowd
It starts with cloth. Scarlet from Flanders, and green from Florence, and a blue from nobody knew where, that your father kept at the back, and only brought out for people who had already sat down.
You could tell them apart in the dark before you could read. You can still tell. Somebody gave you a blanket last winter, and you knew where it had been woven, and what they'd paid, and that it was too much.
@bg birth
When you were born your father was away in France, at the fairs, buying. So your mother had you christened without him.
@bg baptism
@note born
pica: John. After the Baptist.
And then he came home, with two mules and a great many bales, and looked into the cradle, and heard about it.
pietro: John? Out in the desert, in a camel's skin? Eating insects? I won't have a son of mine called after a man with no proper clothes.
@note francesco
So he called you Francesco. The Frenchman. Nobody had been called that before, or nobody in Assisi, and people used to say it over in the street, to see what it felt like. He'd had a very good year in France.
@bg tailor
You grew up in the shop. You learned some Latin from the priests at San Giorgio, enough to get into difficulties. You learned French from the songs. And you learned how to sell a man four yards when he had come in for three, and have him go out whistling.
@note school
You were good at it. Your father used to stand behind the counter and listen to you, with his eyes shut, like somebody at a concert.
pietro: He gets it from me.
pica: And who does he get the other thing from?
The other thing was that you could not keep hold of money. It ran straight through you. You'd make it all day, and every penny was gone by the morning, and there'd be half a dozen young men asleep under the table.
@bg feast
@mus kalenda
You had the best clothes in the town, and you paid for the best dinners. So they made you king of it. They gave you a stick for a sceptre. And you'd go through the streets at two in the morning, at the head of the whole pack, singing in French, and there were respectable people who used to throw things.
@note feasts
~* He was very rich, and he wasn't a miser. He was a spendthrift. He didn't pile up money, he scattered it. {{1cel2}}
That's how Brother Thomas puts it. He's the one who'll write your life. He never met you in those days, and he makes it sound worse than it was, out of piety. But he had that from somebody who had seen the bills.
@note celano
? Leo has stopped writing. He's looking at you, and you can tell, even so. He had no idea.
+ "I had a wonderful time. Write that." {S}
  leo: I don't think I can put that.
  you: Well, I did. I was as happy as a dog in a cart. I only noticed afterwards that it hadn't touched the sides.
  = He told me that he'd been very happy when he was a sinner. He said it would be a lie to leave that out, and it would only annoy the ones who still were.
+ "It was my father's money." {P}
  you: I gave it away with both hands, and everybody said how generous I was. It had never cost me anything. I'd never had to ask anybody for a piece of bread.
  = He said that he had been praised for giving away what wasn't his. He said to be careful of that.
+ "I was in my sins. That's all they need." {C rec}
  It's the truth, and it's what goes in. He sounds relieved.
  = He only ever said that he was in his sins. He wouldn't say which ones, and he looked at us so kindly that we stopped asking.
.
@bg isabella
And all of them liked you. That's the thing. You never said a rude word to anybody. You had that from your mother, who had nice manners, and was supposed to have some French blood in her, and used to look at you sometimes in a thoughtful way.
pica: You spend it like a prince. Nobody would think that you were his.
And the neighbours used to ask her about it, over the wall, in the way that neighbours do. What's going to become of him, that boy of yours?
pica*: What do you think he'll turn out to be? I'll tell you. He's going to be a child of God. {{2cel3}}
@note pica
They thought that she was being sarcastic.
@bg cloak
@amb crowd
There was a man in the town who was simple. You never found out his real name. Whenever you came across the piazza he used to take his cloak off, and run, and spread it out on the ground in front of you. And he'd stand there bowing, while you stepped on it.
~* Whatever Francis does, he ought to be honoured. He's going to do great things before long, and everybody in the world will speak well of him. {{bon1}}
@note simple
? It was quite a good cloak, too. Everyone's watching. What do you do?
+ Walk on it, with your nose in the air. {S rec}
  You got a round of applause. You went back and did it again. You gave him something for the cleaning.
  = There was a fool who used to honour him in the street, and everybody laughed. He said that it was the only time the whole town was ever wrong about which of them was the fool.
+ Pick it up, and put it back on him. {C}
  You did it up under his chin for him. He was shaking, and it wasn't cold. He looked at you as if he could see somebody standing behind you, and was wondering when you'd turn round.
  = A simple man put his coat down for him. He told me that he had been trying to do the same for other people ever since.
+ Feel the cloth. {P}
  Local wool, a loose weave, and mended by somebody with bad eyes. You could have told him to the penny. It took you years to stop doing that to people.
  = He could look at any man alive, and say what he was wearing, and what it had cost. He said that it was a terrible thing to be able to do. You could go for a week without seeing anybody's face.
.
@bg tailor
@mus shop
@amb off
And then there was a day in the shop. It was market day, and there was a queue. You were showing a lady the green, and you had it over your arm, and you were just getting to the part about the emeralds.
Somebody said, for the love of God.
He was in the doorway. He didn't smell very nice. He wanted something, anything, for the love of God, and he had his hand out, and it was between you and the green.
?# shop|At the counter|He isn't rude, and he isn't drunk. He has just come at a bad moment. What did you do?
+ You gave him the cloth {no}
  You'd have liked to have been that person. It took a few more years.
+ You sent him away with nothing {ok}
  Yes. You told him to get out. You were busy.
+ You gave him your shoes {no}
  Not yet. You were very fond of those shoes.
+ You had him thrown out by the servants {no}
  Nearly. You did it yourself.
.
And you turned round again to the lady, and smiled at her, and opened your mouth to say emeralds. And nothing came out.
you*: If he had asked you for something in the name of a count, or a baron, you'd have given it to him. {{3soc3}}
You said it to yourself. It wasn't anybody's voice but your own. But you put down the green in the middle of a sale, and you went out past all of them, and ran down the street after a beggar with your hands full of money. It had never happened in the shop before.
@give purse
@note beggar
pietro: Where did he go? He had her! She was going to take the whole bolt!
And you promised God, standing there in the street with your heart banging, that you'd never again say no to anybody who asked for his sake. You were about twenty. You had no idea what you'd signed.
@francis sick
@bg cross
@mus portiuncula
@amb crickets
leo: And did you? Ever say no?
you: I've tried not to. I've lost a great many coats.
He's writing that down. You hear the pen stop, and then go on.
leo: What did you want, Father? When you were twenty?
You don't even need to think about it. You wanted a horse, and a shield with something painted on it. You wanted to be somebody that they made up songs about.
@fx black
@ch c2|II|The bridge|Collestrada and Perugia, 1202 to 1204
@francis young
@at assisi
@bg procession
@mus drums
@amb crowd
You couldn't be a knight. Knights were born. Your father could have bought half of them up before breakfast, and he still had to take his hat off to them in the street.
And then there was a revolution. You were sixteen, or thereabouts. The Emperor's castle stood on top of the hill, and looked down everybody's chimneys, and one day the whole town went up there and pulled it to bits with their hands. Then they used the bits to build a wall round the town. You carried stones for it. It's the first time that you ever built anything.
@note rocca
And after that they started on the nobles, and burned down their towers, and the nobles ran away to Perugia and asked for help. Perugia was fourteen miles off, and had been waiting for an excuse for about a hundred years.
pietro: There's going to be a war. I've doubled the price of the red.
@bg legnano
@at collestrada
@mus battle
So that was how you got your horse. There weren't enough gentlemen left in Assisi to fight a war with, and so they took anyone who could pay for the equipment. You rode out with the cavalry in November, in all the best of everything, over the bridge at the bottom of the plain. The sun was shining. You were singing.
@note collestrada
It lasted for about as long as it takes to hear Mass.
You'd thought that it would be like the songs, and that there'd be two of you, with a space round you. There wasn't any space. It was like being in a crowd trying to get out through a door, and everybody in the crowd had an axe.
@fx shake
There was a boy who used to sleep under your table. He had one of your hats on. You saw the hat go down.
? There's nobody left round you who's on your own side. There's a Perugian with a big yellow beard, and he has got hold of your bridle.
+ Hit him. {S}
  You did hit him. He seemed quite surprised. Then somebody behind you hit you, and that was the end of your military career.
  = He said that he had once hit a man with a yellow beard, and that he prayed for him by that name, because he'd never found out the other one.
+ Give him your sword. {P}
  He looked at it, and he whistled. It was a very good sword. And then he looked at the saddle, and your boots, and you saw him adding it up.
  = They didn't kill him, because of what he was wearing. He told me that his clothes had saved his life, and that it was the only good turn they ever did him.
+ Look for the boy with your hat. {C}
  You got off the horse, in the middle of it. It's a stupid thing to do. You got as far as the hat.
  = He went to look for his friend, and he found him. He told me the name. He asked me not to write it down, in case the mother was still living.
.
They killed a good many that day, and hunted the rest through the woods. But they looked at your boots, and they looked at your saddle, and they put you in with the gentlemen.
@fx black
@bg perugia
@at perugia
@mus prison
@amb off
Perugia's very beautiful. You could tell that from the smell. You didn't see it, because you were underneath it.
It was a cellar, a very old one. People said that the Etruscans had built it. There were a lot of you, all knights except one, and there was one window, the size of a loaf. You were there for a year.
@note prison
They were good fighters, and brave men, and by Christmas they'd stopped talking. They sat against the wall and looked at their feet. They were thinking about their fathers, and the ransom, and whether their fathers had been angry with them when they left.
And you sang. You couldn't help it. You sang all the ones from the street, and you did the voices. You made jokes about the soup.
~ Are you out of your mind? We're in prison!
~ What in the name of God have you got to be cheerful about?
?# laugh|In the cellar|One of them has got up, and he's standing over you with his fists shut. What did you tell him?
+ That a rich man was going to pay for everybody {no}
  Your father was certainly the richest man in it. It didn't cross his mind, or yours.
+ That you had found a way out {no}
  There was no way out. You'd looked.
+ That one day you'd be worshipped all over the world {ok}
  Yes. You did say it. You have no idea why.
+ That singing kept the rats off {no}
  It kept nothing off.
.
@foot adorabor
you*: What do you take me for? I'm going to be honoured as a saint, all over the world. {{2cel4}}
@note adorabor
There was a silence. And then they all laughed, every one of them, until it echoed. They hadn't laughed for two months. It had come out of your mouth all by itself, like a hiccup.
? You didn't believe it either. Did you?
+ "I said it to annoy them." {S}
  leo: But it was true!
  you: That's what's so annoying about it.
  = He said it as a joke, and it was true. He told me to watch out for jokes.
+ "I meant that I'd be a great prince." {P}
  you: I thought that somebody was going to give me something. I'd had the feeling since I was small. I never thought that it was going to be the opposite.
  = He always knew that something great was going to be given him. He had got everything right about it, except the word "given".
+ "I don't know who said it." {C rec}
  You've wondered since. There was somebody in that cellar who was a good deal more cheerful than he had any right to be, and it can't have been you, because you were frightened the whole time.
  = He told me that there was a joy in him before he had any reason for it. He said that the reason came along later, and caught up.
.
There was one of them that nobody would sit next to. He was proud, and he was bitter, and he had insulted every single man in the room. So they'd all stopped speaking to him, and he sat in a corner by himself.
You went and sat in the corner. You had nothing else to do. You put up with him, and after a while he could be put up with, and by Easter they were all speaking to him again.
@note bitter
You didn't think anything of it. But it's the first thing you did in your life that you'd do again in exactly the same way.
@fx black
@bg perugia
@at assisi
@mus narni
@amb birds
Then your father paid, and you went home, and you were ill.
You were ill for a year. It was the cellar, they said, the damp had got into you. You lay and looked at the ceiling, and your mother sat with you, and downstairs you could hear him selling.
pica: You're as thin as a nail. Eat this.
you: What is it?
pica: It's what you liked when you were six.
And then one morning, in the spring, you got up, with a stick, and went outside. You'd been looking forward to it for months. You went out at the gate, and stood on the road, and there it all was.
@bg narni
The whole of the valley, with the river in it, and the mist coming up off the river, and every leaf with the light coming through it. The vines were out. Somebody was ploughing. There was a bird going up, singing, as if it had been thrown.
You waited.
?# view|Outside the gate|It's the most beautiful valley in Italy, and you had nearly died without seeing it again. What did you feel?
+ Nothing at all {ok}
  Nothing. It was like looking at a plate.
+ That God had made it for you {no}
  That came later. About twenty years later, and by then you were blind.
+ That you ought to be a painter {no}
  You'd have been a bad one. You'd have run out of blue.
+ That you wanted your dinner {no}
  You didn't even want that.
.
~* The beauty of the fields, and the pleasant vineyards, and anything that's lovely to look at: none of it could give him any delight. {{1cel3}}
@note valley
You stood there on your stick, and you tried. You looked at each thing in turn. You'd sold people cloth that was the colour of that hill, and told them that it was the colour of that hill, and they'd cried.
It was all still there. It was only that the thing in you that used to go out and meet it had gone out some time ago, and hadn't come back.
? You didn't tell anyone. You're telling Leo now.
+ "I thought that it was the fever." {S}
  you: I thought, it'll pass, when I've had some wine. And I had some wine.
  = When he was twenty-two he went to look at the world, and it had stopped working. He supposed that it must be something that he'd eaten.
+ "I'd always thought that it was mine." {P}
  you: I used to look at it as you'd look at stock. And that morning somebody had taken the price off everything, and I couldn't see what it was for.
  = He said that you can't be given a thing until you've stopped owning it. He said that he had stopped owning the valley that morning, and nobody gave it back to him for twenty years.
+ "I missed somebody, and I didn't know who." {C rec}
  you: You know how it is at a party, when it's all going on, and the one person isn't there.
  = He said that it was like a feast where the chief guest hadn't come, and that he was the only one in the whole valley who had noticed.
.
So you went home. And your father looked up from his book, and was pleased to see you on your feet, and said that there was a man going down to Apulia to fight for the Pope, and that he was taking volunteers.
pietro: They're making knights down there. Out of anybody. Out of people like us.
And the thing that had gone out of you turned round, a long way down the road, and looked back.
@fx black
@ch c3|III|The servant or the lord|Assisi and Spoleto, 1204 to 1205
@francis young
@at assisi
@bg vigil
@mus knight
@amb off
Count Walter of Brienne. He was winning a war in the south with about forty men and a good deal of nerve, and he was the most talked-of knight in Italy. They had songs about him already. You knew all of them.
@note walter
You ordered the armour. You ordered the cloak to go over it, and a squire, and a shield. It was all so magnificent that the nobleman you were going with looked rather shabby beside you, and he was a count, or somebody who knew one.
pietro: I've never spent so much on anything in my life. Turn round. Dear God. Turn round again.
He was so proud that he could hardly speak. You've thought about that, since. You only ever made him proud of one thing, and it was something that you were going to take off.
@bg cape
@amb birds
And a day or two before you left, you met a man on the road. You knew who he was. He was a knight, a real one, from an old family, and he was wearing something that you wouldn't have used to dry a horse.
He didn't ask for anything. He was looking at your cloak. Then he saw that you'd noticed, and he looked at the hills instead.
@note knight
?# coat|On the road|You've had that cloak for two days. What did you do about the knight?
+ You gave him some money {no}
  You thought of it, and then you looked at his face. You can't tip a knight.
+ You gave him everything you had on {ok}
  The lot. You went home in his.
+ You asked him to be your squire {no}
  It would have been the end of him.
+ You rode past, and were sorry afterwards {no}
  You'd promised, in the street outside the shop. It had begun to catch.
.
@give armour
You did up the buckles for him. He was taller than you, and it was all too short, and he looked like a king. He didn't say thank you. He couldn't.
pietro: Where is it?
you: I gave it to somebody.
pietro: You gave it. To somebody.
? He isn't shouting. You'd have found it easier if he were shouting.
+ "He needed it more than I did." {C rec}
  pietro: Of course he needed it more than you did! Everyone needs it more than we do! That's what it is to have something!
  = He clothed a poor knight, and it was for love, he said, and not for show. Then he owned up that there might have been a little bit of show.
+ "It looked better on him." {S}
  And that was the first time you ever saw your father not know what to say about a piece of clothing.
  = He said that it had looked better on the other man. He had been in the trade, and he would know.
+ "I'll pay you back." {P}
  You never did. It's one of the things you lie awake over. You've got a list, and he's on it eleven times.
  = He owed his father for a suit of armour. He told me so on the day that he died. He asked me whether I thought that it still counted.
.
@fx black
@bg palace
@mus dream
@amb off
That night you dreamed about your father's house. You went in at the door, and the bales had gone. There wasn't any cloth. All the way up the walls, and through all the rooms, and up the stairs, there were saddles, and shields, and spears, and every one of them had a cross on it.
And there was somebody with you, and he called you by your name.
you: Whose is it all?
~* All of it's for you and your knights. {{1cel5}}
@note armsdream
You woke up laughing. They asked you what you were so happy about, and you told them that you were going to be a great prince. You told the boy who brought the water. You told the horse.
@bg spoleto
@at spoleto
@mus knight
@amb birds
So you rode south, with the sun on your right hand, and you got as far as Spoleto. It's twenty-five miles. It's the longest campaign that you ever fought.
You weren't well. It was the old fever, coming back. They put you to bed at an inn, and the rest of them were downstairs, being loud, and you lay there in the dark with your teeth knocking together. You weren't asleep, and you weren't altogether awake.
~* Francis. Where are you going? {{2cel6a}}
It was the same voice. You were pleased. You told him all about it, and the Count, and the knights, and how it was all going to come true, just as he'd said.
@foot servus
~* Who can do better for you? The servant, or the lord? {{2cel6}}
you*: The lord. {{2cel6}}
~* Then why are you leaving the lord for the servant? {{2cel6}}
@note servant
You lay quite still. Somebody downstairs had begun on one of the songs about Count Walter.
?! You could still go. It's a fine army, and it leaves at six.
+ Go to Apulia. => Go to Apulia for what?
  For a shield. You had one. You gave it to the other man, and you bought another.
+ Go, and be made a knight. => Go, and be made a servant's servant.
  The Count served the Pope, and the Pope served somebody. You had never thought of walking past all of them, and knocking at the other door.
+ Go, and ask him again when you get there. => Ask him now.
  It was the only sensible thing that you'd thought of all night.
.
you*: Lord, what do you want me to do? {{2cel6}}
~* Go back to where you were born. You've understood it wrong. I'll make it all come true for you, in another way. {{2cel6}}
It's the same thing that Saint Paul said, when he was lying in the road. You didn't know that. You only thought that it was a civil question.
And in the morning you told them that you were going home. You didn't look at their faces. You've done a number of brave things since, and some of them were with lepers, and none of them was as hard as riding back in at that gate, on a Thursday, in all those clothes.
@give knighthood
@bg isabella
@at assisi
@mus shop
@amb crowd
pietro: You've been gone for two days.
There was a good deal of laughing. They laughed in the piazza, and they laughed in the shop, and then they forgot about it, because it was only you, and you'd always been like that. They asked you what you were going to do for an encore.
? Twenty-five miles. Somebody asks you whether you won.
+ "I was given different orders." {C rec}
  Which was true, and it made them laugh harder than anything.
  = He came home from the war in two days, because he'd been sent for. They asked him who by. He said that he was still trying to find out.
+ "I lost. To a voice in an inn." {S}
  They thought that was marvellous. They told it all that week. It was the truest thing that you'd ever said to them, and you said it to get a laugh.
  = He used to tell people the exact truth, and they'd hold on to each other laughing. He said that it was the best way to keep a secret that he knew.
+ "I sold the horse on the way. Ask me what I got for it." {P}
  Your father heard that. He came the whole way out from behind the counter to ask.
  = He sold his second suit of armour at Foligno, and gave the money away before he got home. His father asked how much. He said that he hadn't counted it, and his father had to sit down.
.
@bg feast
@mus kalenda
@amb crickets
So they gave you a party. Or you gave it, as usual. They made you king again, and put the stick in your hand, and when it was over you all came out into the street, and there was singing, and torches. It was summer.
And you dropped back. You let them go on ahead, round the corner, with the noise. You were thinking of something, or you'd been about to think of something, and you stopped, to let it come.
@bg stars
@mus sweetness
@amb crickets
~* And suddenly the Lord touched him, and his heart was filled with so much sweetness that he couldn't speak, or move, or feel anything else or hear it. {{3soc7}}
You've tried to tell people what it was. You always start off well.
If they'd cut you to pieces there in the road, you said once, you couldn't have moved. But it wasn't like being held. It was like standing in a river that was all going the same way, and it was warm, and it knew you.
@note sweetness
@amb crowd
~ Francesco! Francesco, where've you got to?
~ Look at him! He's in love! Who is it?
~* Are you thinking of getting married? {{3soc7}}
?# bride|In the street|They've got the torches in your face, and they're all grinning. What did you say?
+ That you'd been counting the stars {no}
  You'd have been there all night.
+ That you were going to marry somebody nobler than any of them had ever seen {ok}
  Yes, and they cheered. They all wanted to know who her father was.
+ That you felt sick {no}
  You let them think so afterwards.
+ That you were going to be a monk {no}
  You had nothing against monks. It had never crossed your mind.
.
@foot sponsa
you*: I'm going to marry somebody nobler and lovelier than you've ever seen. She's more beautiful than all the others, and she's wiser. {{1cel7}}
@note bride
~ What's her name?
You didn't know. You could feel your mouth open, to say it, and it wasn't there. All you knew was that you'd just seen her go past the end of the street. And she'd had nothing on her feet.
@francis sick
@bg cross
@mus portiuncula
leo: It was Lady Poverty.
you: You always want to get to the end before I do.
leo: Well, it was.
you: I only thought of her name when I'd been married to her for three years.
@fx black
@ch c4|IV|The leper|Rome and the plain of Assisi, 1205
@francis young
@at assisi
@bg cave
@mus sweetness
@amb wind
You began to go out of the town. You had a friend you used to take, somebody of your own age, and you told him that you'd found a treasure. You'd leave him sitting outside a cave, and go in, and he'd wait for an hour or two, and then you'd come out again. He never asked to see it. He had very good manners.
@note cave
You don't know what he thought was in there. What was in there was you, on your face, asking the same question that you'd asked at the inn.
Nobody answered. You'd come out quite grey, and blinking, and he would look at you, and offer you half an apple.
There was an old woman in Assisi who had a hump. It was a terrible one, you used to cross the road. And it was put into your mind, in there, that if you went on with all this, you'd get to be like her.
@note hump
~* Francis, if you want to know what I want, you'll have to hate what you used to love. What tasted bitter to you is going to turn sweet. {{2cel9}}
You thought, well, that's clear enough. It wasn't, but it was the first thing that had been said for weeks.
@bg pines
@at rome
@mus road
@amb birds
So you went to Rome, on a pilgrimage. It's what you do, when you don't know what to do.
And you stood in Saint Peter's, at the grating over the tomb, and watched people throwing their offerings in through the little window. They were throwing coppers. You were shocked. You'd been brought up in a shop, and you knew what a prince of the apostles ought to get.
you*: The prince of the apostles ought to be honoured like a prince! Why do they give him such small change, in the church where his body is? {{2cel8}}
@sfx coins
So you took out everything that you had, in both hands, and flung it in at the window. It made a noise like a cart going over. Everybody turned round and looked at you. It was exactly the kind of thing that you'd always done, and you were delighted with yourself.
And then you came out on the steps, and there they were.
@bg steps
@mus beggars
@amb crowd
The beggars of Saint Peter's. It's a profession, they have their own places. They'd heard the noise, and they all looked up, with great respect.
?# rome|On the steps|You haven't got a penny left. It went in at the window. What did you do next?
+ You went back to the inn {no}
  Your horse was there, and your dinner. You looked at the road that went to it.
+ You changed clothes with one of them, and sat down {ok}
  Yes. You got behind a pillar and did it. He's probably still telling people.
+ You preached to them {no}
  You had nothing to tell them. That was the trouble.
+ You asked Saint Peter for your money back {no}
  You'd have needed longer arms.
.
@give suit
He had your good French broadcloth on, and he was stroking the sleeve. And you had on something that was mostly string. And you sat down between a blind man and a woman with three children, and put your hand out.
It went up quite easily. That was a surprise. You'd thought that it would be much heavier.
You asked in French. You always did speak French when you were happy. And then somebody gave you something. It was half a bread roll, and it had been sat on.
? You've eaten at the best tables in Umbria, and they were yours. What did it taste of?
+ Of nothing that you'd ever had to pay for. {P rec}
  Somebody had just handed it to you. You hadn't sold him anything. You looked at it, and you turned it over, and you couldn't find out where the price was.
  = He begged for his bread in Rome, in another man's clothes, and he said that it was the first present he'd ever had.
+ Of bread. {S}
  You'd had no idea that it tasted of that.
  = He told me that up to then he had only ever tasted the butter.
+ Of whoever had been sitting on it. {C}
  You thought about him while you were eating it. It was a warm day. You hoped that he had somewhere to get to.
  = Half a loaf, he said, and a whole man on the other side of it. He'd never noticed before that there was always somebody on the other side.
.
@note rome
You stayed there the whole day. You'd have stayed longer, but he wanted his clothes back. He said that yours made him feel nervous.
You thought that you'd done it. You rode home up the valley, and you thought, that's that, then, I've been poor.
@bg pines
@at plain
@mus leper
@amb wind
You've left one thing out. Leo knows, and he's waiting.
There was something that you couldn't do. You had been like it all your life. If you saw one of them two miles away, across the plain, you used to hold your nose. If you were giving alms to them, you sent it by somebody, and you turned your head.
They lived down there, near the road, in a house by themselves. They had to ring a bell, or a clapper, so that you'd know. They'd had the funeral service read over them while they were standing up. Some of them hadn't got faces.
@note lepers
@sfx clapper
You were riding across the plain, by yourself, and you heard the clapper.
@bg leper
@amb off
He was in the middle of the road. He hadn't got out of the way in time. He'd got his hand out, or what there was of it.
you*: When I was in my sins, it seemed to me too bitter even to look at lepers. {{test1}}
The horse didn't like it either.
?! There's room to go round. There's always been room.
+ Turn the horse. => You turn the horse, and it goes round in a circle, and there he still is.
  It was a good horse, and it did what you told it. You've never been sure what you told it.
+ Throw him some money. => You've got the coin in your hand, and your hand won't throw.
  You'd thrown a whole purse in at a window last week, in front of everybody. This was one penny, and there was nobody looking.
+ Shut your eyes. => You shut your eyes, and you get down off the horse.
  It's a long way down. You'd never noticed before how high up you had been.
.
You had him by the hand. It was wet. You put the money into it, and you put your mouth to it, and then, because you'd started, and couldn't think how you would ever start again, you put your arms round him.
He smelled like the end of the world. And he was so surprised that he stopped breathing. And then he gave you the kiss of peace, very carefully, with what he'd got.
@mus sweetness
And then it was just a man. He was about your father's age, with somebody's old hat on. He'd been standing in the road.
=* And the Lord himself led me in among them, and I did mercy with them. {{test2}}
@give disgust
@note kiss
You got back up, somehow, and turned round to wave to him. It's a plain. There isn't a tree on it for a mile.
And there was nobody there.
@note vanished
? You've told that to a good many people, and they always want to know who it was.
+ "It was a leper." {C rec}
  leo: But he'd gone, Father.
  you: I went to see them the next day. There were thirty of them. They were all lepers, and every one of them was him.
  = People used to ask him if it was really the Lord. He said that it was really a leper, and he didn't see why it had to be only one.
+ "I didn't ask him. I was too busy not being sick." {S}
  It's the truth, and the young ones never like it. They want there to have been a light.
  = He told me that he had very nearly been sick on him. He said that if the angels are going to go about looking like that, they'll have to take us as they find us.
+ "I know who I was, and I left him there." {P}
  you: There was a boy from a good family, who couldn't bear it. I got down, and he stayed up on the horse. I suppose he's still riding.
  = He gave something away on the road that day, and he was never able to say what it was. He said that he'd had it since he was born, and he'd thought that it was part of him.
.
And you went back. You took money, and then you took bread, and then you stopped taking things, and just went. You learned to wash them. There's a way of doing it, you start with the feet. You lived with them for a time, and it's the best school that you were ever at, and it was where the whole of your Order came from, though nobody puts that on the seal.
@foot dulcedo
=* And when I came away from them, what had seemed bitter to me had been turned into sweetness, in my soul and in my body. {{test3}}
@francis sick
@bg cross
@mus portiuncula
@amb crickets
He has stopped writing, and he's blowing his nose.
leo: "And after that I waited a little, and I left the world." Do I put that here?
you: Yes. How long was it?
leo: About a year, I think, Father.
you: It was a little less than that. And he never took his eyes off me.
leo: Who didn't?
you: I'm coming to him.
@fx black
@ch c5|V|A house in ruins|San Damiano, 1205 to 1206
@francis young
@at sandamiano
@bg blechen
@mus road
@amb birds
It's a little way outside the walls, down the hill, through the olive trees. It was dedicated to Saint Damian. He was a doctor who didn't charge, and nobody had paid him any attention for years.
The roof was coming in. There was a fig tree growing out of the wall. There was a priest, an old man, and very poor, who said Mass there for anybody who came, and nobody came. He had a cough, and a lamp, and not enough oil to put in the lamp.
You were just passing. You went in to get out of the sun.
@bg crucifix
@mus crucifix
@amb off
It was dark, and it smelled of bats. And over the altar there was a cross.
@bg icon
You'd seen plenty of crosses. This was an old one, painted on linen and wood, by somebody from Syria or who'd been taught by somebody from Syria. It was covered with little people. And he wasn't dead. He was standing there, in front of it, with his arms out, as you do when you're asking somebody to come in. His eyes were wide open.
@note icon
You got down on your knees. You didn't know what to say. You'd been saying the same thing for a year, in a hole in the ground, and so you said that.
@foot illumina
you*: Most high, glorious God, light up the dark in my heart. {{oratio}}
you*: And give me a right faith, and a certain hope, and a perfect love. Give me sense, Lord, and the wits to know it, so that I do what you really want. {{oratio}}
@note oratio
You looked at him, and he looked at you. He had been looking at you since you came in. It's very quiet there. You could hear the bees in the wall.
@pause 900
And his lips moved.
@foot vade
~~* Francis, go and repair my house. You can see that it's all falling down. {{2cel10}}
@note vade
@sfx bell
? You were shaking so much that you had to hold on to the floor.
+ "I'll do it, Lord. I'll do it gladly." {C rec}
  you*: Gladly, Lord. I'll do it. {{3soc13}}
  You would have said that to anything. He'd said your name.
  = The Lord asked him to do something, and he said that he would, and then he went outside to find out what it was.
+ Look up at the hole in the roof. {S}
  Well, he was right. You could see the sky through it. There were at least forty tiles gone, and one of the beams had shifted. You began to count.
  = The Lord told him to repair his house, and he looked up, and saw that it needed doing. He told me that he was very glad it was something simple.
+ "With what?" {P}
  Nobody said anything more. He just kept on looking, with his hands out, and there was nothing in them.
  = He asked what he was supposed to do it with. He said that he only saw the answer years later, and it had been right in front of him. The hands were empty.
.
You thought that he meant the building. Everybody laughs at that now. They tell you, kindly, that it was the whole Church that was falling down, and that he wanted you to put your shoulder under that.
you: But he said the house, Leo. There was a hole in the roof. What else was I supposed to think?
Brother Thomas says that from that hour your heart was wounded, and it melted, when you thought about the Passion. That's true. It's the first of the five.
You gave the old priest all the money that you had on you. You said that it was for oil, for the lamp, and that he wasn't ever to let it go out.
And then you ran home up the hill. You could see exactly what you had to do. You'd been in business for ten years.
@bg spoleto
@at foligno
@mus knight
@amb crowd
@sfx hooves
You took the best of the scarlet, the bales from the back. You made the sign of the cross on yourself first, so that it would be all right. You loaded them on the horse, and rode to Foligno, where it was market day. And you'd sold the lot by noon, and got a very good price.
And then you sold the horse.
@give cloth
@give horse
@note foligno
It was ten miles home, on foot, with a great bag of gold. You'd never felt so clever in your life.
@bg crucifix
@at sandamiano
@mus crucifix
@amb off
You kissed the priest's hands, and you gave him the bag.
?# gold|At San Damiano|It was enough to put a new roof on a cathedral. What did the old priest do with it?
+ He wept, and blessed you {no}
  He did weep a bit, later on. That was the cough.
+ He sent to the bishop, to ask {no}
  He should have done. It would have saved everybody a great deal of trouble.
+ He wouldn't take it {ok}
  He wouldn't touch it. He was frightened of your father.
+ He bought a bell {no}
  He'd have loved a bell.
.
He thought that it was a joke. He had seen you about three nights before, at the head of your pack, with a stick. He was an old man, and he'd been laughed at before.
And then he saw that you meant it, and that was worse. Because it was Pietro Bernardone's scarlet, and Pietro Bernardone's horse, and everybody knew Pietro Bernardone.
@note gold
? You're standing there, with a bag of gold that nobody wants. It's extraordinary how heavy it is.
+ Throw it on the windowsill. {P rec}
  You slung it into the corner of the window, as you'd throw out a dead mouse. And it lay there in the dust. You found that you didn't mind at all. It had been gold all the way from Foligno, and now it was something that was lying in a window.
  = He threw it in the window, and never looked at it again. He told me that he had been in the trade all his life, and that was the day he found out what money weighs.
+ Ask if you can stay, at least. {C}
  He looked at you for a good while. And then he moved over on the bench, and gave you half of his soup. It was turnip.
  = The priest wouldn't have the gold, so he asked him if he'd have the boy. He said that he was much harder to look after, and gave less trouble to the conscience.
+ "I could give it back to the horse." {S}
  He laughed until he coughed, and then he had to sit down, and you had to hit him on the back. It was all right, after that.
  = They got on very well, in the end. The priest said that he had been praying for a roof, and God had sent him a clown.
.
So you stayed. You slept there, on the floor, underneath him. It was the first time in your life that you'd ever been in the right place.
And then somebody told your father.
@bg father
@mus father
@amb crowd
He came down through the olives with half the street behind him, and he was shouting. And you heard him.
You had faced the whole cavalry of Perugia. And you got up, and ran, and hid in a hole.
@note pit
You'd dug it, specially. It was under the house, and only one person knew about it, and he used to bring you something to eat. You were down there for a month. You were twenty-four years old. You cried most of the time, and you asked God to get you out of it, and not to let you be so frightened of a cloth merchant.
And then one day you noticed that you weren't. It had gone. You were standing in a hole in the ground, in the dark, with mud on your face, and you were so happy that you started to laugh.
So you climbed out, and went up into the town.
@bg father
~ Look at him!
~ It's Bernardone's boy! He's gone mad!
@sfx crowd
You hadn't washed for a month. You were as white as a root. They began with mud, and then they went on to stones, and all the children came running, because there's nothing like it for children. You knew all their names.
~* He's mad! He's out of his wits! {{1cel11}}
And the noise came down the street to the shop. And your father heard it, and heard the name.
pietro: No. No, no, no.
He came out of the door like a wolf coming after a sheep. That isn't you, it's Brother Thomas. But he had it from somebody who was there.
@note wolffather
? He had you by the hair. You could see his face. You had never seen him look like that, and you had seen him when a ship went down.
+ Say nothing. {P rec}
  You let him. It was his house, and his hair too, very likely. He'd paid for all of it.
  = His father dragged him home in front of everybody, and he didn't say a word. He said that he was listening. He thought that there might be something in it.
+ "Good morning, Father." {S}
  It was the worst thing that you could have said. You didn't mean it to be.
  = He said good morning to him. He told me that he hadn't been trying to be funny. He was really very pleased to see him.
+ Look at him, and see that he's crying. {C}
  Nobody puts that in. He was hitting you, and there were tears running down into his beard. He'd have given the whole shop to have you back as you were. You'd have given it to him, if you had known where to look.
  = He told me that his father wept. He said that I was to be sure to write it down, because nobody else was going to.
.
@bg prison
@mus prison
@amb off
He put you under the stairs, in the dark, with a chain on. It was where he kept the good brandy. You were there for some days, and he used to come and shout at you through the door, and then he would just stand there. You could hear him standing there.
And then he had to go away. He had a business to run. And your mother came down, with a candle, and a man who had a hammer.
pica: Is it true, what they're saying?
you: I expect so. What are they saying?
pica: That you've gone mad, for God.
?# chain|Under the stairs|She has to live with him afterwards. She has looked at you for a good long time. What did she do?
+ She begged you to say that you were sorry {no}
  She did try that first. She tried it for about a minute.
+ She undid the chain, and let you go {ok}
  She broke it. She'd brought the man specially.
+ She brought you some soup, and went away {no}
  There was soup as well.
+ She sent for a doctor {no}
  She'd already asked herself whether you were ill. She knew what you looked like when you were ill.
.
pica: I said that you'd be a child of God. I was making conversation.
She kissed you on the forehead, and held the door. You went up past her, out into the street, and the sun was so bright that you couldn't see her face when you turned round.
@note mother
You don't know what he did to her, when he came home. Yes, you do.
you: Put her in, Leo. I don't care what it holds up.
= His mother broke the chain. He said that everything he was ever able to do for God, he did with his hands free, and that it was her doing. Nobody ever asked him about her, and he used to wait for somebody to ask.
@francis sick
@bg cross
@mus portiuncula
@amb crickets
@fx black
@ch c6|VI|Our Father|The bishop's court, and Gubbio, 1206
@francis young
@at palace
@bg bishop
@mus father
@amb crowd
He took you to court. He went to the consuls first, in his blue robe, and told them that his son had robbed him. And they sent a man down to San Damiano with a summons, and you told him, very politely, that you weren't under the consuls any more. You belonged to God.
@note court
So they sent your father on to the bishop. They were glad to.
It was winter, and there was snow. They held it out of doors, in front of the bishop's house, because the whole town wanted to come.
guido*: Your father's very angry with you, and scandalised. If you want to serve God, give him back the money that you've got. It may have been come by wrongly, and God doesn't want you to spend it on the Church. {{3soc19}}
That was Bishop Guido. He had a temper, and a great deal of property, and he was in the middle of four lawsuits. You never had a better friend.
@note guido
guido*: Trust in the Lord, my son. Be a man, and don't be afraid. He'll help you. {{3soc19}}
pietro: I want what's mine. That's all I want.
He had the account book with him. He'd got his finger in the page. And you looked at him, across the snow, and you saw that he was right. It was all his. There was nothing on you that he hadn't bought.
you*: My lord, I'll give him back the money, and gladly. And I'll give him the clothes too. {{3soc20}}
And you went in at the bishop's door.
?# trial|In the bishop's house|Everybody's waiting outside. You came out again a minute later. What had you done?
+ You'd put on a monk's habit {no}
  Nobody had offered you one.
+ You'd taken off everything that you had on {ok}
  All of it. It was January.
+ You'd fetched the gold from the window {no}
  You had that as well. It was on top.
+ You'd run out by the back door {no}
  That was the old you, with the hole. He'd gone.
.
@sfx gasp
You had it all in a pile, folded. You always did fold things properly. And the money was on the top. And you walked out, through the whole of Assisi, without a stitch on, and put it down in the snow in front of his feet.
@give clothes
@note naked
Nobody laughed. You could hear a dog, somewhere, up by the gate.
@bg bishop
@mus pater
@foot pater
you*: Listen to me, all of you. Up to now I've called Pietro Bernardone my father. Now I've given him back his money, and all the clothes that I had from him. So now I can say it freely: our Father, who art in heaven. And not, my father, Pietro Bernardone. {{2cel12}}
@give father
@note pater
? You've said that a thousand times, and they love it. It's the best thing you ever said. But he was standing there, six feet away.
+ "I meant every word of it." {P}
  you: I had to cut it, and I cut it. If I'd stopped to be kind, I would be selling cloth today. I'd be very good at it.
  = He gave his father back everything, and his father's name was part of it. He said that it was like having a tooth out. You don't do it slowly.
+ "He picked the clothes up." {C}
  you: Nobody ever tells that part. He bent down, and picked them up, one at a time. He put them over his arm. He shook the snow off the shirt. And then he went home with them.
  = He told me that his father took the clothes away with him. He said, "What did he do with them, Leo? Where do you think that he put them?" I didn't know what to say.
+ "I was freezing, and I wanted to get to the end." {S}
  leo: I can't possibly write that.
  you: You could have hung a hat on me.
  = It was the greatest thing that I ever heard of anybody doing, and when I told him so, he said, "Brother, you've no idea how cold it was."
.
And some of them had begun to cry. And then it went dark, and warm, and you thought that you'd fainted, but it was the bishop. He had come down the steps, and opened his cloak, and put it round the two of you.
@note mantle
He didn't say anything. He had his hand on the back of your head. You could hear his heart going. He had a cold.
@bg bishop
Then somebody found you a tunic. It belonged to the bishop's gardener. And you got a piece of chalk, and drew a cross on the back of it. And you walked out of the town, at the top gate, into the snow.
@bg robbers
@at road
@mus herald
@amb wind
You had nothing. You hadn't got a father, or a trade, or a penny, or a pair of drawers. You went up through the woods on the mountain, with the snow coming down through the branches, singing at the top of your voice, in French.
@sfx shout
And they came out from behind the trees. There were about six of them. They were robbers. It must have been a slow day.
~ Who are you?
@foot praeco
you*: I'm the herald of the great King. What's it to you? {{1cel16}}
They looked at you. They turned you round, and they saw the chalk. You could see them trying to work out what there was to take.
@note robbers
@sfx thud
~* Lie there, then, you clown! Herald of God! {{1cel16}}
It was a ditch, and it was full of snow. It went over your head.
? You can hear them going off through the trees. One of them's laughing. It's extremely cold.
+ Climb out, shake yourself, and go on with the song. {S rec}
  You started again from the verse where you'd been interrupted. It was better. You'd got the echo.
  = They threw him in a ditch, and he said that it was the first time he had been properly announced.
+ Lie there for a minute, and look up. {P}
  There were the branches, and the snow coming down, very slowly, out of nothing. You had nothing in the world, and so there was nothing between you and it. You were so happy that it frightened you.
  = He said that nobody ever really saw the sky who hadn't been thrown into a ditch to look at it.
+ Call after them that you're sorry. {C}
  They'd hoped for something, and you'd only had a song. You thought of that bag of gold, that you'd just given back to a man who didn't need it.
  = He was always sorry that he'd had nothing for the robbers. When we had robbers at the hermitage he made us run after them with the bread.
.
@fx black
@bg monastery
@mus kitchen
@amb off
There was a monastery, over the other side. You knocked, and they let you in, and put you to work in the kitchen. You had a shirt and nothing else, and you asked if you might have something old to put on, and they said that they'd see. They gave you broth. It was the water that they'd washed the pans in, or it might as well have been.
@note kitchen
They weren't wicked. They didn't know who you were. The prior came to find you, years afterwards, when you were famous, and he was so sorry that he couldn't look at you.
?# prior|Years afterwards|He's come forty miles to apologise. What did you tell him?
+ That you had forgotten all about it {no}
  You'd have been lying. You remembered the broth.
+ That it was the happiest few days you'd had for a long while {ok}
  You did tell him so, and it was true, and he cried more than ever.
+ That he ought to be ashamed {no}
  He was. He'd walked forty miles.
+ That the broth had been very good {no}
  You have never been able to go as far as that.
.
But you couldn't stay there in a shirt. So you went on, down to Gubbio, where there was a man that you'd known in the old days. He'd been one of the ones under the table. He opened the door, and he looked at you, and he didn't ask you anything at all. He went and got a tunic, and a belt, and a pair of shoes, and a stick.
@note gubbio
you: I can't pay you for it.
He said that you'd paid for a good many dinners.
@bg leper
@at gubbio
@mus sweetness
And there were lepers at Gubbio, too. So you went there, and lived with them, and washed their feet. And their sores, and bound them up. And you weren't sick, or only once.
~* And he served them all, for God's sake, with the greatest care. {{1cel17}}
It was spring, by the time that you thought about the roof.
He'd asked you to do something. It was the only thing that he ever had asked you, in so many words, and it had gone straight out of your head, with one thing and another. You had been so busy giving up the world that you'd left it all over the floor.
@francis sick
@bg cross
@mus portiuncula
@amb crickets
leo: You'd better have a rest, Father.
you: What's that noise?
leo: It's the crickets.
you: They're late this year. They ought to have gone in by now.
leo: They're waiting to hear about the roof.
@fx black
@ch c7|VII|Stones|San Damiano and the plain, 1206 to 1208
@francis friar
@at sandamiano
@bg repair
@mus stones
@amb birds
You had no money, and no tools, and you didn't know how to build a wall. You did know how to sell.
So you went up into the town, into the piazza, and sang, until you had a crowd. And then you told them your prices.
you*: Give me one stone, and you'll have one reward. Give me two, and you'll have two rewards. And three for three. {{3soc21}}
@note stones
Some of them laughed, and some of them cried, and a surprising number of them went home and came back with a stone. You carried them down the hill on your shoulders. You'd been brought up on feather beds, and you weighed about as much as a wet cat, and by the end of the first week you couldn't stand up straight. You never really have since.
@bg stone
The old priest used to watch you from the step. He started putting aside the best of what he had for your supper. He had a little bit of meat once. He'd sold something.
? It's hot, and it smells wonderful, and he has gone without so that you can have it. What did you do about it?
+ Eat it, and thank him. {C}
  You ate it. You couldn't have hurt him for the world. But you lay awake, and you thought, is there going to be somebody like this everywhere you go?
  = He ate what was put in front of him. It's in the Gospel, he said, and it's harder than fasting.
+ Take a bowl, and go round the doors. {P rec}
  You said to yourself, this isn't what you chose. You got up from the table, and you took the bowl, and you went up the hill, at dinner time, and knocked at the first door.
  = He had a good dinner every night at San Damiano until he noticed. Then he took a bowl, and went out and begged for a bad one.
+ Ask him what he sold. {S}
  It was his other shirt. You had been eating it.
  = There was a priest who sold his shirt to give him a supper. He always said that it was the best meat that he ever had, and the toughest.
.
They put in whatever they had left. Bean skins, and a bit of fish, and half a turnip, and what had been at the bottom of the pan. It all went in together. And you sat down on a doorstep, and you looked at it.
?# bowl|On a doorstep|It was all one colour. It was still moving slightly, from being walked with. What happened?
+ You couldn't do it, and gave it to a dog {no}
  The dog had come over to look at it, and gone away again.
+ You felt sick, and ate it, and it was delicious {ok}
  Yes. You'd never had anything so good in your life. You've never been able to explain it.
+ You picked out the fish {no}
  You'd have had to find it.
+ You said grace, and it turned into something else {no}
  It stayed exactly what it was. It was you that turned.
.
@note scraps
And you went back, and told the priest that he wasn't to cook for you any more. You said that you'd found somebody who did it better.
@bg repair
Your father used to see you about. It's a small town. You'd be coming up the street with a beam on your shoulder, in the gardener's tunic, all bones, and there he'd be, on his way to the shop, with his friends. And he would stop, and curse you.
pietro*: God damn you! {{3soc23}}
It was every time. He couldn't help it. He loved you so much that he'd got to the point of being ashamed to be alive. And you'd always been able to bear anything except that.
@note curse
?# curse|In the street|You couldn't make him stop. You couldn't walk past it, either. What did you do?
+ You went round by the other street {no}
  You tried it. He seemed to have thought of that.
+ You got an old beggar to come with you, and bless you {ok}
  Yes. You found one called Albert, and you offered him half of everything you got.
+ You cursed him back {no}
  You went quite cold when you thought of it.
+ You told the bishop {no}
  The bishop had enough lawsuits.
.
you*: When you see my father cursing me, I'll say to you, bless me, Father. And then you make the sign of the cross over me, and bless me, instead of him. {{3soc23}}
So that's how it went. Your father would curse you, and the old man would put up his hand, and bless you, and you'd say thank you, and go on with your beam.
you*: You see? God can give me a father to bless me, too. {{3soc23}}
? It was quite funny, for the people who were watching. Leo isn't laughing.
+ "It worked, though." {S}
  you: He never did it again with the old man there. It put him off.
  = He hired himself a father. It cost him half a loaf a day, and he said it was the best bargain that he ever made.
+ "I'd have given anything for it to have been him." {C}
  leo: Did he ever? At the end?
  You don't answer that. You haven't got an answer. You listened for it every single day, for years, in every crowd.
  = We don't know what became of his father. I asked him. He said, "I don't know either, and I've asked everybody."
+ "I shouldn't have said it the way I did." {P}
  you: In front of the bishop. I said, not my father Pietro Bernardone. I needn't have said "not".
  = He told me that there was one word he'd take back, out of all the words that he'd ever said. It was a very short one.
.
And you had a brother. He was older than you, or younger, nobody remembers now. His name was Angelo, and he was in the business. He came by, one morning that winter, when you were in church, in the gardener's tunic, and blue with cold. He had a friend with him, and he said to the friend, good and loud:
~* Ask Francis if he'll sell you a pennyworth of his sweat. {{2cel12b}}
@note angelo
you*: I'm going to sell it to my Lord, and I'll get a very good price. {{2cel12b}}
You said that in French. It was quite a good line, and you were pleased with it all day, and then you thought, he only said that because he was cold for me.
@bg repair
@mus stones
You finished San Damiano. It took two years. And you used to shout, up on the scaffolding, at the people going past on the road, that they ought to come and help, because there were going to be ladies living there one day, and everybody would hear of them.
@note prophecy
You had no idea what you were talking about. You'd just said it, as you might say that it was going to rain.
And then there was nothing left to do to it, and so you went and did another one. That was Saint Peter's. And when that was finished you went down to the plain, into the woods, and there was one there that hardly anybody remembered. It belonged to the monks up on the mountain. They were using it for hay.
@bg cross
@at portiuncula
@mus portiuncula
@amb birds
It was called the Little Portion. It was about as big as a cart. And people said that you could hear the angels there, some nights, singing, and so it was called Saint Mary of the Angels as well.
@note portiuncula
You cleared out the hay. And there was the floor, and there was a picture of Our Lady's face on the wall, with a swallow's nest over her like a hat. You left the nest. You put the roof on round it.
You loved that place better than anywhere in the world. You still do. You're lying forty feet away from it.
@bg basilica
@mus gospel
@amb off
And there was a morning in February. It was Saint Matthias. A priest had come down to say Mass there, and it was just you, and him, and a boy, and your breath smoking. And he read out the Gospel. It was the one where the Lord sends them off, two by two.
@note matthias
You didn't follow all of it. So you waited for him, afterwards, while he was folding things up, and asked him if he'd mind going through it again, slowly.
He didn't mind. He told you what it said. Don't take any gold, or any silver, or any money in your belts. Don't take a bag for the road, or two coats, or shoes, or a stick.
It was like being measured for something.
@foot volo
you*: That's it! That's what I want. That's what I've been looking for. That's what I want to do, with everything I've got in me. {{1cel22}}
@note volo
You had a pair of shoes on, at the time. And a belt with a buckle, and a stick. It was the man at Gubbio who'd given them to you.
?# shoes|After Mass|The priest was still talking. What did you do?
+ You asked him what the Lord meant by it {no}
  You'd just asked him. He'd told you.
+ You took your shoes off, there and then {ok}
  Yes. You threw the stick away too. It went quite a long way.
+ You asked if you could start at Easter {no}
  It was very cold. It would have been the sensible thing.
+ You went to ask the bishop {no}
  You thought of him when you were halfway down the road.
.
@give shoes
You got hold of a bit of rope, and tied it round your middle. And you made yourself a tunic, out of the sort of stuff they wrap round trees. You cut it in the shape of a cross, so that it would put the devil off. And it was so ugly, and so rough, that nobody in the world would ever want to have it.
You'd spent your whole life in cloth, and that's the only thing you ever designed.
@note habit
? It itched so much that you couldn't think about anything else.
+ "I'd waited two years for somebody to tell me what to do." {C rec}
  = Nobody had ever shown him what he ought to do. Then somebody read it out to him, at a Mass, on a cold day, and he took it that it was meant for him.
+ "It didn't say, unless it's February." {S}
  The priest had said that there were various ways of understanding it. You said that you were sure there were.
  = Other people read the Gospel and ask what it means. He read it and asked where he could put his shoes.
+ "I had thought that I was poor already." {P}
  And all the time you'd had a stick, and a buckle.
  = He had believed that he owned nothing. He said that there's always something else, if you look down.
.
And you went up the road to Assisi, in the slush, with nothing on your feet. And the first man you met, you opened your mouth, and out it came. You'd never said it before. Nobody had.
@foot pax
you*: The Lord give you peace! {{test23}}
@note peace
He looked at your feet, and then at your face. And then he looked behind him, in case you were talking to somebody else.
@fx black
@ch c8|VIII|The Lord gave me brothers|Assisi and the March, 1208 to 1209
@francis friar
@at assisi
@bg market
@mus brothers
@amb crowd
You never asked anybody to come. People think that you had a plan. You thought that it would be you, and the swallow.
You used to stand in the piazza, and say a few things. They were quite short. You only ever had one or two ideas. You told them to be at peace, and to be sorry, and to do something about it. You'd known most of them since you were four. Half of them had thrown something at you.
And there was a man who used to come and stand at the back. He was one of the richest in the town. He was a lawyer, and he was careful, and he wore a very good grey. His name was Bernard, and he never said anything, he just looked at you, with his head on one side, as if you were a contract.
@note bernard
@bg supper
@mus night
@amb crickets
bernard: I wonder if you'd care to have supper with me.
And he gave you a bed in his own room. There was a lamp in there that burned all night. You lay down, and waited till he was asleep. He was snoring very loudly. And then you got up again, and got on to your knees.
you*: My God! My God! {{fio2}}
You didn't say much else. You'd meant to say a good many things, and you never got any further than that. You said it until it got light.
@note spying
And in the morning he was sitting on the edge of his bed, with his boots on. He'd been crying.
?# snore|At Bernard's house|He hadn't been asleep at all. Why had he been snoring?
+ To see what you did when you thought nobody was looking {ok}
  Yes. He was a lawyer. He wanted to see the document.
+ He always breathed like that {no}
  Giles did. Giles sounded like a mill. Bernard slept like a mouse.
+ To keep you awake {no}
  It did do that.
+ Because he was embarrassed {no}
  He was embarrassed afterwards, when he told you.
.
bernard*: If somebody had been keeping a great many things for his lord, for years, and didn't want them any more, what would be the best thing to do with them? {{3soc28}}
you*: Give them back to the lord that he had them from. {{3soc28b}}
@bg basilica
@at assisi
@mus gospel
@amb off
Neither of you knew how you were supposed to go about it. So you went to church. There was another man who'd come along, Peter, he was a lawyer too. That made two lawyers and a draper.
There was the book, on the altar, at San Nicolò. You asked God to show you, and you shut your eyes, and you opened it. And you got the priest to read it out, because you wanted to be sure.
@note book
~* If you want to be perfect, go and sell everything that you have, and give it to the poor. {{mt19}}
It seemed clear. But you did it three times, for the Trinity.
~* Take nothing with you for the road. {{lk9}}
~* If anybody wants to come after me, let him say no to himself. {{mt16}}
@note tres
you*: Brothers, this is our life, and our Rule, and it's for anybody who wants to join us. Go, then, and do what you've heard. {{3soc29}}
bernard: Today?
you: Was there anything in it about tomorrow?
@bg bernard
@at assisi
@mus brothers
@amb crowd
@note bernardgold
He did it properly. He brought it all down to the piazza of San Giorgio, in bags, and he sat on a wall, and called out to people. And you stood next to him with your lap full of money, and gave it to anyone who put his hand out. You'd never enjoyed anything so much in your life.
There was a priest who was watching. His name was Sylvester. You'd had some stones from him, for San Damiano, at a very low price.
~* Francis, you never paid me properly for those stones. {{3soc30b}}
?# sylvester|In the piazza|He had seen all that money going, and it had been too much for him. What did you do?
+ You told him that he ought to be ashamed of himself {no}
  He was going to work that out on his own. It took him three days.
+ You gave him two great handfuls, without counting it {ok}
  Yes. You asked him if that was enough.
+ You offered him the stones back {no}
  They were in the wall.
+ You asked to see his receipt {no}
  Bernard would have done. You got there first.
.
you*: Have you got it all now, Father? {{3soc30}}
He said that he had. He went home with it. And you heard later that he hadn't been able to sleep. He was an old man, he thought, and here he was, running after money, and there was a boy who was giving it away. And about a year afterwards he came down to the plain, and asked if there was room.
@note sylvester
? That was Bernard, and Peter. And eight days later there was Giles. You didn't know what to do with them.
+ "I hadn't asked for them." {C rec}
  =* And when the Lord had given me some brothers, nobody showed me what I ought to do. But the Most High himself showed me that I should live in the way that the holy Gospel says. {{test14}}
+ "I hoped that they'd know." {S}
  They thought that you did. They used to look at you in the mornings, all three of them, like hens.
  = They came and asked him what they were to do next, and he said that he'd been hoping they would tell him.
+ "I thought, now there are four of us to have nothing." {P}
  It goes a good deal further with four.
  = He said that when he was poor on his own, it was only an adventure. It took other people to make a life of it.
.
@bg company
@at portiuncula
@mus brothers
@amb birds
Giles was a farmer's boy. He'd got up early, to come and find you, and there was a fork in the road, and he didn't know which way to go. So he prayed, and you walked out of the wood.
giles: I want to come and live with you.
you*: Dearest brother, if the Emperor came to Assisi, and made one of the citizens his knight, don't you think that he'd be pleased? Well then. {{giles1}}
@note giles
You took him up the hill to find some cloth for a tunic. And on the way there was a woman begging, and you hadn't got anything, and you turned round to him, with a face like an angel, and said, let's give her your cloak. And he had it off before you'd got to the end of the sentence. And you saw it go up, straight up, he said. The cloak. He saw it go up to heaven.
You've had five thousand since. You've never had a better.
@bg rome
@at road
@mus road
And then you went out, two by two, along the roads. You went with Giles, up into the March, and the two of you sang.
@note march
People didn't know what you were. You didn't know either. Some of them thought you were savages. They'd see you coming, and bolt the door.
~ Where are you from?
~ What Order do you belong to?
You used to say that you were penitents, from Assisi. It didn't help. Women ran away. Children were told that you'd come for them. They set the dogs on Bernard, in Florence, and somebody pulled him about by the hood, and somebody else gave him a pair of dice, and told him to have a game.
giles: There was a man who wanted my tunic. So I gave it to him.
you: What did you do then?
giles: I was cold. And then he brought it back.
? They told you about it when they came home. They'd all been knocked about, and they'd all been hungry, and they all talked at once. What did you tell them?
+ "It'll be easier next time." {S}
  It wasn't. But they'd stopped minding. They used to compare bruises.
  = We were called savages, and swindlers, and fools. He said that it was going very well.
+ "Don't be afraid that we're so few." {C rec}
  you*: Don't be afraid because we look so small, and so silly. I've seen a great crowd of them coming to us. I can still hear the sound of their feet. The French are coming, and the Spanish are running, and the Germans, and the English. {{1cel27}}
  = There were eight of them, and he told them that he could hear the whole world coming down the road. I've been in the hut when he listened for it.
+ "What have you got to be robbed of?" {P}
  They thought about it. Giles turned his sleeves inside out, to look.
  = He told the bishop that if we had anything, we'd need weapons to look after it. The bishop had five lawsuits. He said that he quite saw the point.
.
The bishop had been worried about that.
guido*: It seems to me that your life's very hard, and very rough, when you don't own anything at all. {{3soc35}}
you*: My lord, if we had possessions, we'd have to have weapons to protect them. That's where the lawsuits come from, and the quarrels. {{3soc35}}
He was quiet for a bit. And then he said that he would take it into consideration.
@bg cave
@at poggio
@mus sweetness
@amb wind
You ought to tell him about Poggio Bustone. It's a cliff, really, above the Rieti valley. You'd gone up there by yourself.
You'd been thinking about the time before. You'd been giving away other people's money for years, and being a joy to everyone, and there were things that you'd done, and you couldn't put them right. Some of the people were dead. And it came down on you, like a roof.
you*: God, be merciful to me, a sinner. {{1cel26}}
You said that for hours. You'd stopped expecting anything.
@pause 700
And it went. You didn't push it. It just went out of you, and there was a great light, and such a quiet. And you knew that they'd all been forgiven, every one of them, down to the last penny. It was the whole lot. Somebody had settled it.
@note poggio
? You came down off that mountain, and everybody saw that something had happened to you.
+ "I'd been forgiven. I never got over it." {C rec}
  = Everything else that he did came after that. He told me that people thought he was paying something off. He said, "No, Brother. I've been let off. It's completely different."
+ "You could have knocked me over with a straw." {S}
  You laughed the whole way down. You frightened some goats.
  = He came down the mountain laughing. He said that he had been carrying something for twenty years, and he had just been told that it was the wrong house.
+ "It was the biggest thing that I ever had for nothing." {P}
  You'd been in business all that time, and you had thought that you'd have to pay.
  = He used to say that he had been given one thing in his life that he could never give away. He'd tried to, every day.
.
@francis sick
@bg cross
@mus portiuncula
@amb crickets
leo: Is that in the Rule? About being forgiven?
you: It's what the Rule's for.
@fx black
@ch c9|IX|The Pope's dream|Rome, 1209
@francis friar
@at road
@bg rome
@mus road
@amb birds
When there were twelve of you, you counted, and you thought, that's enough. Somebody had better ask.
So you wrote it down, very short, mostly out of the Gospel. And you all set off to see the Pope. You made Bernard the leader, for the journey. You did whatever he told you, all the way to Rome, and it was the most restful fortnight that you ever had.
@note primitive
Bernard was worried. He kept looking at the thing that you'd written.
bernard: It's only got about four sentences in it.
you: Which one would you take out?
@bg popedream
@at rome
@mus lateran
@amb off
There had never been a Pope like him. He was called Innocent, and he was forty-eight. He'd been the cleverest lawyer in Italy. Kings used to send him their crowns, and he'd send them back, with conditions.
@note innocent
He had half of the south of France going over to the heretics. He had bishops who kept hawks, and priests who couldn't say the Our Father. And every month or so somebody turned up in bare feet, with a beard, and told him that the Church ought to be poor. Most of them had ended up by deciding that it ought to be somebody else's.
So you can't blame him. You got in by a side door. He was walking up and down in a gallery that they call the Mirror, thinking, and he looked up, and there was something standing in front of him, with straw in its hair.
innocent: Who let this in?
@note pigs
?# pigs|At the Lateran|There's an Englishman who tells this, and he swears that it's true. The Pope looked you up and down. What did he tell you to do?
+ To go and have a wash {no}
  He may have thought so. It isn't in the book.
+ To go and preach to the pigs {ok}
  So they say. And you went and found some.
+ To go back to Assisi, and sell cloth {no}
  He didn't know about the cloth. He'd have been interested.
+ To come back on Thursday {no}
  You'd have come back on Thursday.
.
You don't remember any pigs. But it's just the sort of thing that you would have done. You'd have rolled in it, and preached to them till it was dark, and come back in the morning, and said, my lord, I've done what you said, now will you do what I asked?
leo: Shall I put that in?
you: Put that the Lord Pope was busy.
@bg hugolin
@mus lateran
It was Bishop Guido who saved you. He was in Rome, about one of the lawsuits. He was horrified to see you. He thought that you were leaving him. And then he took you to see a friend of his, who was a cardinal, John of Saint Paul.
@note cardinal
He was a good man. He had you to stay, and he watched you, for some days, and he tried to talk you round. There were plenty of Orders already. There were very good ones. Had you thought of being a hermit? Had you thought of being a monk?
? You're very fond of him. And it's a serious question.
+ "I've nothing against monks." {C}
  cardinal: But?
  you: They've all got a wall round them, and I'd only be looking over it.
  = The cardinal asked him why he wouldn't be a monk. He said that the Lord hadn't told him to go inside.
+ "The Lord asked me to be a new kind of fool." {S rec}
  You told them so again, years later, at a Chapter, and made a cardinal go quite white. God had called you by the way of simplicity, you said, and he didn't want them quoting any other rule at you.
  =* The Lord told me that he wanted me to be a new kind of fool in the world. {{mir68}}
+ "It doesn't say to keep a bit back, for emergencies." {P}
  He looked round at the room. There was a good deal in it. He sighed.
  = A cardinal asked him if it wasn't all rather too hard. He said that it was exactly as hard as it was. He hadn't made it up.
.
And he couldn't. So he took you to the Pope, and said so.
cardinal: I've found a man who's quite perfect. He wants to live as the holy Gospel says.
innocent*: My dear sons, your life seems to us too hard. We can see that you're on fire with it, and we don't doubt you. But we have to think about the ones who'll come after. {{3soc49}}
And one of the others said, it's beyond anybody's strength.
cardinal*: If we turn him down, because it's new, or because it's too hard, then we're saying that the Gospel can't be lived. And that would be a blasphemy against Christ, who wrote it. {{bon3}}
You could have heard a mouse.
innocent: Go and pray, my son. Ask Christ to show us what he wants.
@note cardinalspeech
@bg pines
@at rome
@mus sweetness
@amb crickets
So you did. And he told you a story. You were rather surprised, he doesn't often. And you went back, and told it to the Pope, just as you'd had it.
@bg approval
@mus lateran
@amb off
you*: There was a woman who lived in the desert, and she was poor, and very beautiful. And a great king fell in love with her. And he married her, and she had sons, and they were as handsome as could be. {{2cel16a}}
you*: And when they were grown up, their mother said to them: Don't be ashamed, my loves. You're the king's sons. Go to his court, and he'll give you everything that you need. {{2cel16b}}
you: So off they went. And the king looked at them, and saw his own face looking back at him, and he said, whose sons are you? And they said, we belong to the poor woman in the desert.
you*: And he threw his arms round them, and said: Don't be afraid. You're my sons. If strangers eat at my table, how much more will you! {{2cel16}}
@note parable
Nobody said anything.
you*: My lord, I'm the poor woman. {{3soc51}}
? You're standing in front of the most powerful man in the world, and you've just told him that you're a girl in the desert, and that the two of you have children.
+ Wait for him to laugh. {S}
  He didn't. He was looking at you in the oddest way. It was the way people look when they've seen you before somewhere, and can't think where.
  = He told the Pope a story, like a nurse. I think that nobody had told him one since he was five.
+ "If God feeds sinners, he'll feed us." {P rec}
  He feeds the ones who hate him, you said, and gives them children, and a good harvest. He's hardly going to let you die of hunger for doing what he told you to.
  = He said that the King of Heaven had promised to look after his own sons, and that he didn't see how he could be more certain of a thing than that.
+ Tell him that you'd love the Church, whatever he said. {C}
  And you would have. You'd have gone down those stairs, and out at the door, and cried, and done as you were told.
  = He would have obeyed, if the Pope had said no. Other men with bare feet had been to see the Pope, and that was the difference.
.
And the Pope had gone rather pale. And then he told you.
@bg popedream
@mus dream
@amb off
He hadn't been sleeping. And a few nights before he'd had a dream. He was in the Lateran, in his own church, the mother of all the churches in the world, and he saw that it was coming down. There was a crack going up the wall. The whole of it was leaning.
@sfx rumble
@foot lateran
innocent*: And there was a man there. He was small, and poor, and nobody would have looked at him twice. And he had put his own back under it, and he was holding it up, so that it wouldn't fall. {{2cel17}}
@note lateran
innocent*: And it's true. This is the man. He's going to hold up the Church of Christ. {{2cel17}}
You thought of the beam at San Damiano. It had taken the skin off your shoulder. You'd thought that it was for practice.
? You had no idea what to say to him.
+ "I'd been told that it was a small house." {S}
  innocent: So had I.
  = The Lord had told him to repair a house, and he'd done three. That was when he found out that they had only been the samples.
+ "It won't be me that's holding it." {C rec}
  You've said it ever since. God was looking for somebody to do it with, and he looked all over the world, and he couldn't find anybody smaller, or sillier, or a worse sinner. So he took you. Otherwise people might have thought that it was somebody's own work.
  = He said that God had picked the feeblest creature he could find, so that nobody would be confused about who was doing it.
+ "I'll need some stones." {P}
  And he laughed. He'd a very nice laugh, and it was obvious that nobody had heard it for some time. Two cardinals turned round.
  = He told the Pope that he would need some stones. The Pope told him that he could have as many as he could carry.
.
@bg approval
@mus approval
And he stood up, and put his arms round you.
innocent*: Go with the Lord, brothers, and whatever he's pleased to put into your hearts, preach penance to everybody. And when almighty God has made more of you, come back and tell me, and I'll give you more than this, and trust you with bigger things. {{1cel33}}
@note verbal
He never wrote it down. He only said it. Bernard nearly died. He asked you about it all the way down the stairs.
bernard: We ought to have had it in writing!
you: He looked as if he meant it.
And they gave you all a haircut. They took the tops off. It meant that you were under the Pope, and nobody could say that you were a heretic, or not before asking. Giles kept putting his hand up to feel where it had been.
@note tonsure
And then you went and said your prayers over Saint Peter, and you went home. You didn't stop for dinner. There was no dinner.
@bg narni
@at road
@mus road
@amb birds
It was a hot day, and you walked up the valley of the Tiber with nothing to eat. And about three o'clock you couldn't go any further. You were in the middle of nowhere, and there wasn't a house. And a man came along, and gave you some bread. Nobody had ever seen him before. He just went on round the corner.
@note orte
= When they came away from the Lord Pope they had everything that they had ever wanted, and nothing to eat. And somebody gave them some bread, and they never found out who.
@francis sick
@bg cross
@mus portiuncula
@amb crickets
You never saw him again but once. It was seven years after, at Perugia. It was July. He'd died in the night, and they had laid him out in the cathedral, in his vestments. And somebody had got in before morning, and stripped him.
He was lying there, on the stones, nearly naked, and already beginning to smell. He had been the greatest man in the world on the Saturday.
@note perugiapope
You went and found something to put over him.
leo: You never told me that.
you: I had to take it off. Somebody must have given it to me.
@fx black
@ch c10|X|Brother Ass and Brother Fly|Rivotorto and the Portiuncula, 1209 to 1215
@francis friar
@at rivotorto
@bg chariot
@mus shed
@amb rain
There was a shed, at a place where the stream bends. It had been a cowhouse, or something for lepers. It had a roof, more or less. And there were twelve of you in it.
It was so small that there wasn't room for everybody to sit down at once. So you took a piece of chalk, and wrote each one's name on the beam, over his place. And if anyone wanted to pray, or to lie down, he could look up, and there he was.
@note rivotorto
giles: What does mine say?
you: It says Giles.
giles: It's long, isn't it?
You lived on turnips. You'd beg for bread, and there wasn't any. It rained the whole winter, and the stream came in at one door and went out at the other. You've been in the Pope's palace, and in the Sultan's tent, and you've never been so happy anywhere as you were under that beam.
@note chariot
And one night when it was pitch black, and everybody was lying there in the wet, one of them began to cry out.
~* I'm dying! Brothers, I'm dying! I'm dying of hunger! {{2cel22}}
@amb off
It was one of the new ones. He'd been fasting. He'd wanted to do it better than anyone else. And everybody was awake now, and nobody said anything, and you could feel him in the dark, wishing that he actually was dead.
?# hungry|In the shed|It was the middle of the night, in Lent. What did you do?
+ You told him to offer it up {no}
  He'd been offering it up. That was what he'd been shouting about.
+ You had a prayer said for him {no}
  You did say one. It was grace.
+ You got everybody up, and you all had something to eat {ok}
  Every one of you. So that he wouldn't have to eat by himself.
+ You sent him home to his mother {no}
  She'd have fed him. But no.
.
@bg refectory
You lit the lamp. And you laid the table, or the plank, and you put on it whatever there was, and you started first. You had quite a lot. And the rest of them came and sat down, one after another, and had some. It was the best party since the old days.
you*: Brothers, everybody has to take his own nature into account. One of you can manage on less than another. And I don't want the one who needs more to try and copy the one who needs less. {{mir27}}
@note hungry
? He was looking at his bread. He had gone as red as a beetroot.
+ Ask him to pass the turnip. {C rec}
  He passed it. And nobody ever mentioned it again, except you, because he made you promise to, once he was old enough to think that it was funny.
  = When one of them was hungry, he got up in the night and ate with him. He said that the Lord wants mercy and not sacrifice, and that it's a mercy to be able to have a second helping.
+ "Brother Ass has to have his hay." {S}
  That's what you called it. Your body. You were hard on it, harder than you'd ever have let anyone be on a real one.
  = He called his body Brother Ass, because it had to carry things, and be beaten, and live on very little. I'll put down later what he said to it at the end.
+ "I've been starving too. I hadn't liked to say." {P}
  And then about six of them said that they'd been starving as well.
  = It turned out that they'd all been starving, and every one of them had thought that he was the only one. He said that it was often like that, and not only with turnips.
.
@bg procession
@at road
@mus drums
@amb crowd
And the Emperor went by. The actual Emperor, Otto. He was on his way to be crowned, with about two miles of people on horses. And it all went past the end of your lane.
@note otto
You wouldn't let anybody go and look. You sent one of them, just one. And he had to walk along next to the Emperor's horse, and call up to him that it wasn't going to last.
It lasted for about a year.
@bg chariot
@at rivotorto
@mus shed
@amb rain
And then one day you were all in there, praying, and it was perfectly quiet, and there was a noise at the door. And it was a man, with a donkey.
~* In you go! Go on, get in! We'll be doing this place a favour! {{1cel44}}
@note donkey
He said that to the donkey, and he was looking at you.
?# donkey|In the doorway|He'd decided that you were going to settle there, and take it over, and he wanted it for himself. What did you do?
+ You showed him the names on the beam {no}
  He couldn't read.
+ You gave the donkey some hay, and him a talking-to {no}
  You did like the donkey.
+ You got up, all of you, and left {ok}
  In about a minute. There wasn't much to pack.
+ You prayed for patience {no}
  You did that while you were walking.
.
@give shed
you*: I know, brothers, that God hasn't called us to get a donkey's lodging ready. {{3soc55}}
And you were on the road, all twelve of you, in the rain. And you started to laugh. It was the donkey's face.
@bg fish
@at portiuncula
@mus portiuncula
@amb birds
So you went up to the monks, on the mountain, and asked the Abbot if he'd got a church that he didn't want. He was very kind. He gave you the Little Portion. He meant it as a present, for ever.
And you wouldn't have it.
@note rent
you: We can't own it, my lord. We'll rent it. What would you say to a basket of fish?
They were the little ones, out of the river. You sent them up every year, and the Abbot would send you back a jar of oil. He thought that it was very funny. It's the best lease that anybody ever had, and Brother Elias keeps a copy of it.
@bg company
@mus brothers
So that was where you lived. They made huts round it, of mud and sticks, and planted a hedge. And people kept coming. And you'd look at them, some of them, and you'd think, Lord, where did you get this one?
@bg stone
masseo: Why you?
That was Masseo. He was six feet tall, and he'd a beautiful voice, and manners, and when you went out begging together he used to get great pieces of fresh loaf, and you'd get the crusts. You were small, and you'd got ears.
@note masseo
@foot perche
masseo*: Why you? Why you? Why you? {{fio10}}
you*: What do you mean? {{fio10}}
masseo*: I mean, why does the whole world come running after you, and everybody wants to see you, and listen to you, and do what you say? You're not handsome. You're not very clever. You're not noble. So why you? {{fio10}}
He'd been saving that up. He'd met you coming out of the wood, and he had planned it, to see if you were really as humble as all that.
? It's a very good question. You'd often wondered.
+ "You want to know why me?" {C rec}
  You were so pleased that you went down on your knees, and looked up at the sky for about ten minutes. Masseo told you later that his foot had gone to sleep.
  you*: It's because those holy eyes didn't see anybody, among all the sinners, who was viler than me, or more useless. And so he chose me, to put to shame all the nobility, and the greatness, and the strength, and the beauty, and the cleverness of the world. {{fio10b}}
+ "It's the ears." {S}
  And he laughed so much that he forgot to be impressed with the answer. So you had to give it to him again the next day.
  = Brother Masseo asked him why everybody ran after him. He said that they'd heard there was somebody who looked like that, and they wanted to see.
+ "They think that I've got something." {P}
  you: And they come all that way, and I turn out my sleeves for them, and there's nothing there. And it seems to do them good.
  = He thought that people came to see him because he hadn't got anything. He said that there were very few places left where you could go and look at it.
.
@bg garden
@mus juniper
@amb birds
And there was Juniper.
You don't know how to tell people about Juniper. He'd have given you his skin. He did give his tunic away, so often that they ordered him to stop. So he used to say to people: I'm under obedience not to give it to you. But if you were to take it, I shouldn't stop you.
@note juniper
There was a brother who was ill, at the Little Portion. And Juniper asked him if there was anything that he fancied. And he said, in a faint voice, that he thought he might manage a pig's foot.
juniper: Leave it to me.
He got the kitchen knife. And he went out to the wood, and there was a herd of pigs there. They belonged to somebody.
?# trotter|In the wood|He was back in half an hour, looking like a man who has had a wonderful idea. What had he done?
+ Bought a pig {no}
  With what?
+ Cut the foot off one, and left it there {ok}
  Yes. He was very surprised that anybody minded.
+ Asked the pig {no}
  That's what you'd have done.
+ Begged for one at the butcher's {no}
  That was what he told you that he ought to have done. He told you on the following day.
.
And he washed it, and cooked it, with great care, and the sick man had it, and felt much better. And then the owner arrived.
@sfx shout
You'd never heard such language. You sent for Juniper. And he listened to it all, with his mouth open, and his face lit up, because he thought that the man had come to thank him.
juniper: But it was for a brother! He was ill! Don't you see?
And when he did at last understand that the man was angry, he was so sorry for him that he ran after him, all the way home, and threw his arms round his neck, and explained it again from the beginning. He told him that it was practically God's pig. And the man sat down on a stone, and began to cry. And he had the rest of it killed, and roasted, and sent it over to you with his love.
you*: I wish to God, brothers, that I had a whole forest of junipers like that. {{jun1}}
? You had to do something about it. He couldn't be allowed to go round cutting pieces off people's pigs.
+ Tell him off, and then go behind the hedge and laugh. {S rec}
  You had to go a long way behind the hedge.
  = There was a brother who cut off a pig's foot for a sick man. He told him off for it. I was there, and he had to keep stopping.
+ Go and see the pig. {C}
  Well, somebody had to.
  = He told the brother that it had been a charity to the sick man, and that there had been somebody else in the wood that day to whom it hadn't been.
+ Tell him that it wasn't his to give. {P}
  He frowned. He was trying hard. "But nothing is, Father," he said.
  = He explained to Brother Juniper about other people's property. Brother Juniper said that he hadn't known that they had any.
.
@bg mules
@mus brothers
Not everybody was Juniper. There was one that you called Brother Fly. He never prayed, and he never worked, and he never went out begging, and he was always the first to sit down.
@foot musca
you*: Off you go, Brother Fly. You want to eat your brothers' sweat, and be idle in God's work. {{2cel75}}
He went, too. He didn't even say that he was sorry. And you felt bad about it for a month.
@note fly
And there were the ones who wanted to be like you. That was worse. There was one called John, and he was simple, and he'd thought it out: if he did everything that you did, he'd be bound to get to heaven. So if you coughed, he coughed. If you put your hands up, he put his up. If you sighed, you'd hear him sighing, just behind you. You told him to stop, and he said that he'd promised God.
@note johnsimple
He died very young. You used to call him Saint John. You still catch yourself looking round, when you cough.
@francis sick
@bg cross
@mus portiuncula
@amb crickets
leo: You've never said what you thought of me. When I came.
you: I thought, there's a big one.
leo: Is that all?
you: I thought, he's going to worry. He'll worry about me, and he'll worry about himself, and he'll write it all down. And I thought, thank God. I'd been losing things.
@fx black
@ch c11|XI|Clare|Assisi, 1211 to 1212, and afterwards
@francis friar
@at assisi
@bg gift
@mus clare
@amb birds
She was eighteen. She lived in the biggest house on the piazza of San Rufino. There were seven knights in the family, and they all lived there as well, with the horses.
You'd been throwing things at people like that, when you were sixteen. They'd had to go and live in Perugia, and she'd grown up there. She would have been about seven.
@note clare
She used to put aside the nicest things from her plate, and send them down to you at the Little Portion. She never said who it was from. And she heard you preach, in Lent, and after that she used to come and see you, with a friend, in secret. You'd bring Brother Philip. And you'd all four of you stand about under a tree.
clare: They've found me another husband.
you: What's wrong with him?
clare: There's nothing wrong with him. That's what I can't make them see.
You'd never met anybody like her. She was perfectly quiet, and she looked straight at you, and she wanted what you wanted, only she'd thought about it. You used to come away feeling as if somebody had tidied you up.
? She's asking you to take her away from her family, and cut off her hair, and give her nothing. They'll kill you, quite possibly.
+ "Are you sure?" {S}
  clare: Were you?
  you: No.
  clare: Well, then.
  = She was sure. I've known a good many holy people, and she was the only one that I ever met who was sure and was also right.
+ "You'll have nothing at all. Ever." {P rec}
  clare: Yes. That's the part I want.
  And it was. She's had to fight two popes for it already. They will keep trying to give her things.
  = He warned her that there would be nothing. She's been the only one of us, since then, who never once asked for a little bit of something, to be on the safe side.
+ "What about your mother?" {C}
  She was quiet at that. It was the only time that you ever saw her look away.
  clare: She'll understand. She'll be furious, and then she'll understand.
  She has come too, in the end, the mother. She's down there now. She does the vegetables.
  = Her sister went after her, and now her mother has. He had only asked for the one, he said, and the Lord's sending round the whole house.
.
@bg palms
@at assisi
@mus palms
@amb crowd
You fixed it for Palm Sunday. You told her to put on everything that she had. And she came to Mass at the cathedral, with her whole family, in red, with pearls in her hair.
@note palm
And when everybody went up to get their palms, she didn't go. She stood there, in her place. She'd turned shy, or else she was saying goodbye to it.
?# palm|In the cathedral|Everybody had a palm but her. And then something happened, and you've never known whether anybody had told him. What was it?
+ She fainted {no}
  She never fainted in her life.
+ The bishop came down the steps, and put it in her hand {ok}
  Bishop Guido did. He came down, past everybody, and gave it to her himself.
+ You came in, and gave her one {no}
  You were down in the woods, sweeping.
+ A little boy gave her his {no}
  That would have been nice, too.
.
@bg night
@at portiuncula
@mus night
@amb crickets
And that night she got out. There was a door at the side of the house that they never used, only for taking out the dead. It was blocked up, with beams, and great stones, and it would have taken three men to shift them. She did it with her own hands. She told you that she'd hardly noticed.
@note deaddoor
And you were waiting, all of you, in the trees, with torches. You'd been out there since it got dark. Nobody had said a word for an hour, not even Juniper. And then somebody saw something white, coming down through the olives, very fast.
clare: I'm not late, am I?
@bg hair
@mus vows
@amb off
You took her into the Little Portion. It was full of light. And she knelt down in front of Our Lady, and took off the red, and the pearls, and there she was. She put on the sort of thing that you wear. And you got the scissors.
She'd very long hair. It was fair. It fell all round the two of you, on the floor. They've kept it. You told them not to.
@note hair
? You'd cut it, and it was done. You weren't a priest, or a bishop, and you hadn't any right to do it at all.
+ "Do you know what you've done?" {S}
  clare: Yes. You've cut it crooked.
  = He cut her hair himself, and made a mess of it. She says that he was crying, and couldn't see. He says that it was the scissors.
+ Put the hair somewhere safe. {P}
  You didn't know what to do with it. You'd got it in your hands. It was the last thing that anybody in that church possessed.
  = She gave away the red dress, and the pearls, and the house, and the hair. He told me that it was the hair that he had felt the weight of.
+ "Welcome, sister." {C rec}
  You'd had a great many brothers. And you hadn't noticed till that minute that it was only half of a family.
  @foot clara
  ~* Clare by name, and clearer in her life, and clearest of all in the way that she lived it. {{1cel18}}
.
@bg hair
@at assisi
@mus drums
@amb crowd
You took her that same night to the nuns at San Paolo. And in the morning all seven of the knights arrived.
~ She's coming home!
~ She's a disgrace to the family! Take hold of her!
@note knights
?# altar|At San Paolo|They'd got swords, and they were all shouting, and she had backed up against the altar. What did she do?
+ She pulled off her veil {ok}
  And there was her head. All cropped, and sticking up. And they stopped.
+ She sent for you {no}
  You wouldn't have been any use. There were seven of them.
+ She went home, and came back later {no}
  She never went home again in her life.
+ She told them that the Pope had said that she could {no}
  Nobody had asked him yet.
.
She held on to the altar cloth with one hand. And they looked at her for quite a time. You can't marry off somebody with a head like that. And they went away.
And two weeks later her sister ran away and joined her. She was fifteen. Twelve of them came that time. They dragged her down the mountain by the hair, and then they found that they couldn't lift her. They all had a try. She'd got as heavy as lead.
@note agnes
@bg refectory
@at sandamiano
@mus clare
@amb birds
So then you gave her San Damiano.
You'd said that there'd be ladies there. You'd shouted it from the scaffolding, years ago, with a mouthful of nails. She's been there ever since, fourteen years, and there are fifty of them. He's still over the altar. He hasn't said anything else, as far as you know. She says that he doesn't need to.
@note sandamiano
And you hardly went to see them. People noticed. You thought that it was better. You'd told everybody else not to go.
leo: You hurt her, you know.
you: I know I did.
@bg supper
@at portiuncula
@mus night
@amb crickets
She asked to have a meal with you. Just one. She kept on asking, and you kept on saying no, and in the end the brothers were quite cross with you about it.
~* Father, it doesn't seem to us that this is how God's charity does things. Not to do such a little thing for Sister Clare! And she gave up the world because she heard you preach! {{fio15a}}
@note supper
So she came down here. She hadn't been out of San Damiano since the day that she went into it. And you had it on the ground, on a cloth, as you always did. You and she, and a sister, and the brothers all round. And with the first course you started to talk about God.
@bg supper
@mus sweetness
@pause 600
@amb off
Nobody ever got to the second course.
@sfx crowd
And the people in Assisi looked down, and saw that the whole wood was on fire. The church, and the huts, and the trees. You could see it from Bettona. And they all came running down the hill with buckets.
?# fire|In the wood|They got to the door, and there wasn't any smoke. What did they find?
+ A candle had fallen over {no}
  There's always somebody who says so.
+ Everybody had run out into the fields {no}
  Nobody had moved.
+ You were all just sitting there, round a cloth, with nothing burning {ok}
  Nothing that they could have put a bucket on.
+ The brothers had lit a bonfire, for a joke {no}
  That was a different time.
.
~* And then they saw that it had been a fire from God, and not one that burns wood. {{fio15}}
And then you all came to, and looked at the food, and nobody wanted it. They went home with their buckets. She went back up the hill, and you didn't see her for another year.
? Leo's fond of that story. He tells it in the winter. What does he want to hear?
+ "I ought to have said yes the first time." {C rec}
  you: Three times she asked me, and I was being careful. God had been sitting there, with the table laid.
  = He told me that he'd made one mistake with Sister Clare, and that was to be afraid of how much good it did him.
+ "The beans were burnt." {S}
  leo: Father!
  you: Somebody had gone off and left them. Well, they were on fire. What did you think it was?
  = He told me that it was the beans. I have never known when to believe him.
+ "Neither of us had anything to say for ourselves." {P}
  you: So there was room.
  = There was nothing on that cloth but bread. He said that people always think that you have to bring something.
.
@bg birds
@at portiuncula
@mus question
@amb birds
There was something that she did for you, and it was more than you ever did for her.
You didn't know whether you ought to go on. You wanted to stop. You wanted to go up a mountain, and shut the door, and never have to talk to anybody again but God. You'd found a place. You couldn't tell if it was him that was asking you, or if you were just tired.
@note doubt
? It's a terrible thing, when you can't tell. You'd been so sure of everything.
+ Ask somebody else. {P rec}
  You didn't trust yourself with it. So you sent Masseo, to ask two people. One was old Sylvester, up on the mountain, and the other was her.
  = He didn't know what God wanted, so he gave away the question. He sent it to a priest in a cave, and a girl in a convent, and told them that he'd do whatever they said.
+ Spin round until you fall over. {S}
  You'd done that, with Masseo, at a crossroads. You made him turn round and round until he was sick, and wherever he was facing, that was where you went. It was Siena. But this was something else. So you sent him to Sylvester, and to her.
  = He had his own ways of finding out what God wanted. Brother Masseo used to get very giddy.
+ Ask the Lord again. {C}
  You had. He'd been asking you what the matter was. So you sent to Sylvester, and to her.
  = He said that God answers people through other people, mostly, so that they'll have to talk to each other.
.
When Masseo came back you washed his feet, and gave him his dinner. And then you took him into the wood, and knelt down in front of him, with your hood off, and your arms crossed.
you*: What does my Lord Jesus Christ want me to do? {{fio16a}}
masseo*: This is what he's told Brother Sylvester, and it's what he's told Sister Clare. He hasn't called you only for your own sake. He wants you to go out through the world, and preach. {{fio16b}}
They'd both said the same thing. Word for word.
@give wish
And you were on your feet before he had finished. You didn't even go back for your bread.
you*: Then let's go, in the name of God. {{fio16c}}
@francis sick
@bg cross
@mus portiuncula
@amb crickets
leo: She's ill, Father. Did they tell you? She's afraid that she'll die before you do, and never see you again.
you: Tell her that she will see me.
leo: Will she?
you: I promise. I don't say how.
@fx black
@ch c12|XII|My brothers the birds|The Spoleto valley, and Gubbio, 1213 and after
@francis friar
@at bevagna
@bg flock
@mus flockm
@amb birds
You were going so fast that Masseo couldn't keep up. You were shouting. You hadn't a plan. You were just going to preach to the first thing that you met.
It was the road to Bevagna. And there were some trees, on the right-hand side, and the ground under them, and every branch on them was covered with birds. You'd never seen so many. There were doves, and crows, and those little ones with the grey heads that don't belong to anybody.
@note birds
you: Wait for me here. I'm going to go and talk to my sisters.
masseo: Which sisters?
?# birds|Under the trees|You ran straight at them across the field. What did they do?
+ They flew away {no}
  They should have done. That's what birds do.
+ They stayed where they were, and looked at you {ok}
  Every one of them. So you said hello to them, as you would to anybody.
+ They all began to sing {no}
  That was at the end.
+ They went on eating {no}
  Some of the crows did. Crows are like that.
.
You were so surprised that you didn't know what to say. You'd run all that way. So you asked them, quite humbly, whether they'd like to hear the word of God.
@bg birds
@mus flockm
@foot volucres
you*: My brothers the birds, you ought to praise your Maker very much, and always love him. He's given you feathers to wear, and wings to fly with, and everything that you need. {{1cel58}}
you*: God has made you noble among his creatures, and given you the clean air to live in. You don't sow, and you don't reap, and still he looks after you, and you never have to worry about a thing. {{1cel58}}
And they stretched out their necks. They put their wings out, and opened their beaks, and looked at you. And you walked up and down in the middle of them, and your tunic was brushing their heads, and not one of them moved.
? You were only talking. You've thought about it since. What was it that you were telling them?
+ What you'd have liked somebody to tell you. {P}
  They hadn't got a barn, or a bag, and they'd got up that morning and sung.
  = He told the birds that they had no barns, and that God would feed them. I think that he wanted to see what it looked like when somebody believed it.
+ How beautiful they were. {C rec}
  Nobody had ever told them. You can always tell.
  = He told them what God had given them. He said that it's the only sermon there is, and that he had been making it far too complicated.
+ You'd no idea. You just kept going. {S}
  You told them that they were very well dressed. You noticed that. It was the trade, coming out.
  = He told the birds that they had lovely clothes. He could never quite leave off.
.
And then you gave them your blessing, and told them that they could go. And up they went, all together, and it was like somebody shaking out a cloth with the whole sky on it.
@sfx wings
You stood there. And then you started to scold yourself. You were cross about it the whole way to Bevagna.
you: All these years! And it never crossed my mind to ask them!
masseo: Ask who?
you: Anybody! I've been walking straight past them!
@note negligent
@bg spoleto
@at alviano
@mus flockm
@amb swallows
After that there was no stopping you. At Alviano you were trying to preach in the piazza, and there were swallows nesting all over the castle wall, and they were making such a row that nobody could hear a word.
@foot hirundines
you*: My sisters, the swallows, it's my turn to talk now. You've said quite enough. {{1cel59}}
@amb off
And they shut up. They stayed exactly where they were until you'd got to the end. And there was a great gasp, from everyone in the square, and then the whole village wanted to come with you, and leave their houses, and their wives. You had to ask them to wait.
@note swallows
@bg lamb
@at greccio
@mus creatures
@amb birds
There was a rabbit at Greccio. It had been caught in a snare, and one of them brought it to you, alive.
you*: Brother rabbit, come here to me. Why did you let yourself be taken in like that? {{1cel60}}
And it ran and hid in your lap. You let it go, and it came back. You let it go again. You had to have it carried out into the wood in the end, and it kept turning round.
@note creatures
There was a fish that somebody gave you, on the lake at Rieti. You put it back in the water, and it played about beside the boat till you had finished your prayers. You picked up worms off the road, so that nobody would step on them. You had wine and honey put out for the bees in the winter.
?# worm|On the road|People thought that you'd gone soft in the head. Why did you pick up the worms?
+ Because they were useful to farmers {no}
  Giles told you that. It hadn't occurred to you.
+ Because you were afraid of hell {no}
  You were, sometimes. Not because of worms.
+ Because of something that it says about the Lord, in a psalm {ok}
  Yes. "I'm a worm, and not a man."
+ Because you couldn't bear to see a mess {no}
  You'd lived with Juniper.
.
And it wasn't only the ones with faces. You wouldn't put a candle out. You walked carefully on rocks. You told the brother who cut the wood that he had to leave the bottom of the tree, so that it could have another try. And he wasn't to dig up the whole of the garden. He was to leave a bit round the edge, for the flowers, so that they could say who'd made them.
@note garden
? Brother Elias did once ask you what the use was of all this.
+ "He made them. I'm just being civil." {S}
  = He said "Brother" to everything. He said that they'd got the same Father, and it would have been rude not to.
+ "They do what they were made for. I don't." {P rec}
  It's the truth. Not one of them had ever crucified anybody.
  = He told us that all the creatures under heaven serve their Maker, and know him, and do what he says, better than we do.
+ "I can see him in them." {C}
  He was in the lamb, because he'd been called a lamb. And the rock, and the light, and the tree. You couldn't go for a walk without running into him.
  = Everything reminded him of somebody. He told me that the world was like a house where the person that you love has just gone out of the room.
.
@bg gubbio
@at gubbio
@mus wolf
@amb wind
And there was the wolf.
Leo isn't sure about the wolf. It isn't in Brother Thomas. They tell it at Gubbio. They tell it with their hands.
@note wolf
There was a wolf, a very big one. It had been a hard winter. It had begun with the sheep, and it had gone on to the shepherds, and by the time that you got there nobody would put a foot outside the walls, or not without a pitchfork. They had the gates shut. You could see them all up there, looking over.
So you made the sign of the cross, and you went out.
~ Father! Don't! It'll eat you!
It came out of the trees with its mouth open. It was running.
?# wolf|Outside the walls|It was about twenty yards away. What did you say to it?
+ "In the name of God, be gone!" {no}
  And where was it supposed to go? It was starving.
+ "Come here, Brother Wolf." {ok}
  Yes. And you made the sign of the cross at it, and it shut its mouth.
+ "Nice dog." {no}
  It wasn't a nice dog.
+ You didn't say anything. You were running {no}
  You'd done with running. You did it all in one go, when you were twenty-four.
.
@foot lupo
you*: Come here, Brother Wolf. I order you, for the sake of Christ, not to hurt me or anybody else. {{fio21a}}
And it came, as quiet as a lamb, and lay down on your feet. It weighed about the same as Masseo.
you*: Brother Wolf, you've done a great deal of harm round here. You've killed God's creatures without his leave. And it isn't only the animals. You've had the nerve to kill people, who are made in God's image. And so you ought to be hanged, like any other murderer. Everybody's shouting about you, and the whole town's your enemy. {{fio21}}
It knew. You could see it in the ears.
you*: But I want to make peace between you and them, Brother Wolf. So you won't hurt them any more, and they'll forgive you for everything that you've done. {{fio21}}
? And there are four hundred people up on that wall. They want a skin.
+ "It was hungry. You know that it was." {C rec}
  you*: I know very well that it was hunger that made you do all this. So I'm going to get them to promise you that you'll be fed, every day, for as long as you live. {{fio21b}}
  And there was a silence, up there. It was a new idea to them. They'd never thought of asking it.
+ "Which of you has never bitten anybody?" {P}
  There was a family up there who hadn't spoken to the people next door for thirty years. You saw them both look at their feet.
  = He told them that the jaws of hell were a good deal wider than that wolf's. They'd been so afraid of it that they hadn't noticed what else they had let in.
+ "Shake hands." {S}
  They did think that you'd gone mad.
  = He made peace between a town and a wolf. He said that the wolf had been much the more reasonable of the two.
.
And you held out your hand. And it lifted up its right foot, and put it in your palm.
@bg wolf
@mus wolftown
@amb crowd
And you walked back in at the gate with it beside you, like a lamb. And it did it again, there, in the middle of the market, in front of everybody. It gave its word.
@note wolftown
It lived there for two years. It used to go round from door to door, and they gave it its dinner, and not one dog ever barked at it. And then it got old, and died, and they were terribly sad. Because whenever they'd seen it going quietly by, they had remembered.
leo: Did that happen, Father?
? He really wants to know. He's holding the pen up off the page.
+ "Go and ask them at Gubbio." {S rec}
  leo: I did. They showed me where it's buried.
  you: Well, then.
  = I asked him about the wolf of Gubbio. He said that I should ask the people there, because they were the ones who'd had to forgive it.
+ "There was something there with teeth." {P}
  you: I've made peace at Arezzo, and at Siena, and at Bologna. There's always something outside the wall, and somebody has always been feeding it.
  = He told me that every town he'd ever been to had a wolf. He said that it very often had a house there.
+ "I hope so. I was fond of him." {C}
  He thinks that over for some time. Then he writes down something quite short.
  = I don't know if it's true about the wolf. But I know that he would have gone out to it.
.
@bg fishes
@at road
@mus creatures
@amb birds
They'd do as you told them, the animals. It was only people who ever gave you any trouble.
@francis sick
@bg cross
@mus portiuncula
@amb crickets
@fx black
@ch c13|XIII|Perfect joy|The road from Perugia, one winter
@francis friar
@at road
@bg snow
@mus snow
@amb wind
This is Leo's favourite. He's in it.
It was winter, and the two of you were coming home from Perugia to the Little Portion. It's about ten miles. It was snowing, and then it was raining, and then it was something in between. Leo was walking in front, to break the wind. You couldn't feel your feet, and after a while you couldn't feel his.
@note joy
@foot letizia
you*: Brother Leo! Even if the Friars Minor were a great example of holiness in every country in the world, write this down, and note it well: that isn't where the perfect joy is. {{fio8a}}
leo: Yes, Father.
He'd nothing to write with. He nodded.
And you went on a bit. And then you shouted again.
you*: Brother Leo! Suppose that a Friar Minor could make the blind see, and the lame walk, and raise the dead after four days. Write down that the perfect joy isn't in that. {{fio8b}}
leo: No, Father.
You could only see his back, and it had icicles on it.
you*: Brother Leo! If he knew all the languages, and all the sciences, and everything that's written. If he could tell you the future, and the secrets of people's hearts. That isn't where the perfect joy is! {{fio8c}}
@sfx gust
And a bit further on.
you*: O Brother Leo, little lamb of God! If he could speak with the tongue of an angel, and knew the ways of the stars, and what the herbs are good for. If all the treasures of the earth were shown to him, and he knew about the birds, and the fishes, and the trees, and the stones, and the water. Write it down! That's not the perfect joy. {{fio8}}
It went on for two miles.
? He's being so patient. You can hear him trying not to ask.
+ Give him another one. {S}
  you*: Brother Leo! If he could preach so well that he converted every single person in the world! {{fio8d}}
  leo: That isn't it either.
  you: No!
  = He shouted it at me for two miles, in the snow, and I kept count. There were five things that weren't the perfect joy, and I'd have been happy with any of them.
+ Wait for him. {C rec}
  You could feel it coming. He slowed down. And he turned round, with his face all wet.
  leo*: Father, I beg you, for the love of God, tell me where the perfect joy is! {{fio8e}}
  = I asked him where it was. I was so cold that I'd have gone to wherever he told me.
+ Ask him what he'd like it to be. {P}
  leo: A fire.
  you: Well, listen, then.
  = He asked me what I thought that perfect joy was. I said that it was a fire. He said that we were getting warmer.
.
you*: When we get to Saint Mary of the Angels, wet through like this, and frozen, and covered with mud, and starving, and we knock at the door. And the porter comes, and he's angry, and he says, who are you? {{fio8f}}
you*: And we say, we're two of your brothers. And he says, you're liars. You're two rogues, who go about tricking people, and stealing what belongs to the poor. Go away! {{fio8g}}
leo: Which porter, Father?
you: Any porter.
leo: Brother Angelo wouldn't say that.
you*: And he won't open the door. And he leaves us standing out there, in the snow and the wet, cold and hungry, until it's night. And if we put up with all that, and we don't mind, and we don't say anything against him. And if we think that he really knows us, and that it's God who's making him say it. {{fio8h}}
you*: O Brother Leo, write this down. That's where the perfect joy is. {{fio8}}
@note porter
? He's standing there, in the snow, with his mouth open.
+ "And then he comes out with a stick." {S rec}
  You hadn't finished. There was a stick, with knots on it. He gets you by the hood, and rolls you in the snow, and you get hit by every knot there is.
  leo: And that's the joy?
  you*: If we take it gladly, and think about what Christ suffered. Then write it down, Brother Leo! {{fio8i}}
  = I said that I supposed I saw. He said that I didn't, and nor did he, but that it was true.
+ "Everything else belongs to somebody." {P}
  you: If I can preach, that's his. If I can raise the dead, it's all his. I can't be proud of it. It isn't mine. There's only one thing that's really ours, to give him. And it's that.
  = He told me that all the gifts are God's, and we can't boast about them. The only thing that we have that's our own is what we do when the door's shut.
+ "You're cold. Put your feet in my steps." {C}
  He's twice your size. He'd been walking in front for your sake, and you went round, and walked in front for his. It didn't make any difference at all. But he still talks about it.
  = He walked in front of me for the last mile. He came up to about my elbow.
.
leo: What did happen? When we got here?
you: Don't you remember?
leo: I remember the snow.
@bg stone
@mus portiuncula
@amb fire
?# porter|At the door|You got there at last. You knocked. What did happen?
+ He threw you out {no}
  That was what you'd told Leo to hope for. It's a good deal to hope for.
+ Brother Angelo opened the door, and there was soup {ok}
  There was soup. It was rather a let-down. You both had two bowls.
+ Nobody was in {no}
  There were about forty people in. You could smell them.
+ You'd come to the wrong house {no}
  In that weather, you might have done.
.
And it did come. You didn't tell Leo that. It was some years after, and it was your own brothers. And they didn't use a stick. They were all extremely polite.
@bg dominic
@at portiuncula
@mus brothers
@amb birds
You met Dominic about then. There was a great Council, in Rome, and everybody was there. He'd been to sleep, and he'd had a dream about you, and he came running up to you in a church, and kissed you, and said, we'll go together, and nobody will be able to stand up to us.
@note dominic
He wanted to make it all one Order. He had his own. They were very clever, and they all had books. He asked if he could have your bit of rope, and he wore it underneath, where nobody could see.
? He was a great man, and he asked you straight out. One Order, both of you together.
+ "Let them race." {S}
  You've always thought that it did them good. They can't abide each other, and they've both got twice as far.
  = They wouldn't join the two Orders. But he said that they ought to try to beat each other at being kind, and that they might as well start now.
+ "Yours have got books." {P}
  He said that you needed books to argue with heretics. You said that you supposed you did. You gave him the rope.
  = Brother Dominic's friars had books, and ours had holes in their sleeves. He told me that the Church had need of both.
+ "I'd only slow you down." {C rec}
  He laughed, and then he saw that you meant it. He held your hand for some time.
  = When he told me about Brother Dominic he said that he'd never met anybody who loved the Lord so sensibly.
.
@bg perdono
@at portiuncula
@mus perdono
@amb off
And there was the Pardon. It was the summer that Innocent died. You'd seen what you'd seen, at Perugia, on those stones. And there was a new Pope now, and he was an old man, and very gentle. And you went and asked him for something.
you*: I want to send everybody to heaven. {{pardona}}
@note pardon
That's what it came to. You wanted anybody who came down here, to this little church, and was sorry, to have the whole of it wiped out. Everything. You could only get that by going to Jerusalem with a sword. You wanted them to be able to have it for nothing.
The cardinals had a fit. It would ruin the crusade. And the Pope said, well, one day a year, then. And you thanked him, and bowed, and walked off down the room.
~* Where are you going, you simpleton? You haven't got anything in writing! {{pardon}}
you*: If it's from God, he'll see to it. I don't need a paper. Let the Blessed Virgin be the paper, and Christ the notary, and the angels the witnesses. {{pardon}}
Bernard has never got over that, either.
@bg maidens
@at road
@mus ladies
@amb birds
There's one more, and then you'll have a rest. It was on a road too. It was the plain below Campiglia, and you were going to Siena, to see another doctor about your eyes. There was a doctor with you, and he saw it as well.
There were three women standing by the side of the road. They were poor. And they were all exactly alike. They were the same height, and the same age, and they had the same face.
@note ladies
@foot paupertas
~* Welcome, Lady Poverty! {{2cel93}}
They all bent their heads, when they said it. They said it to you. They called you by her name.
You'd never been so happy. Nobody could have said anything to you that you would have liked better. You asked the doctor to give them something, and he got down off his horse, and gave them each a coin. And you rode on, and looked round, and there was the road, and the plain, and there wasn't anybody on it.
? Who do you think that they were? Leo has a theory.
+ "Poverty, and two of her friends." {P rec}
  leo: I think that it was Poverty, Chastity and Obedience.
  you: They all called me Poverty. So perhaps they were being polite.
  = He met three women on the road, and they called him by his lady's name. People say that when you've been married for long enough you get to look like each other.
+ "Wisdom, and Poverty, and Love, and each of them has a sister." {C}
  He'd written something about that. It's a sort of greeting. Hail, Queen Wisdom, and the Lord keep you, with your sister, Holy Simplicity. And Lady Poverty, with her sister, Humility. And Lady Charity, with her sister, who's Obedience.
  = He used to greet the virtues, like ladies that you meet in the street. He said that if you had one of them, and didn't hurt the others, you had them all.
+ "Three poor women, standing by a road." {S}
  leo: But they vanished!
  you: I can't see, Leo. Everybody vanishes.
  = I said that they must have been angels. He said that he hoped they'd spent the money on something nice.
.
@note virtues
@francis sick
@bg cross
@mus portiuncula
@amb crickets
It's got cold. He's putting something round your shoulders. It's sackcloth, and it scratches, and you know by the smell that it's his.
you: That's yours.
leo: I'm not using it.
@fx black
@ch c14|XIV|The Sultan|Damietta in Egypt, 1219
@francis friar
@at sea
@bg ship
@mus sea
@amb waves
There was a war on. It was the fifth of them. The whole of Christendom had gone to Egypt, to take it away from the Sultan, and give it back to God, who hadn't said anything about it.
You'd tried twice to get there. The first time there was a wind, and you finished up in Dalmatia. The second time you got as far as Spain, and were ill. So this was the third. You sailed from Ancona on Saint John's Day.
@note voyages
Everybody wanted to come with you. You couldn't choose between them. So you got a small boy, on the quay, who didn't know any of them, and you told him to point.
?# crusade|On the ship|Everyone else on board had a sword. What were you going for?
+ To fight {no}
  You'd been in one battle. You'd been no help.
+ To look after the wounded {no}
  You did that as well. There were plenty.
+ To talk to the Sultan {ok}
  Yes. It seemed to you that somebody ought to.
+ To see the Holy Places {no}
  That was afterwards.
.
@bg damietta
@at damietta
@mus crusade
@amb waves
They were camped on the Nile, outside Damietta. They'd been there for a year. There was a tower in the middle of the river, and a chain. It was August, and the water stank, and a fifth part of them had died already, and it was mostly of their own drains.
@note crusade
There were a great many knights. You'd have given your teeth to be one of them, when you were twenty. They drank, and they gambled, and quarrelled about who was going to have which bit of Cairo. And there was a cardinal in charge, called Pelagius. He was from Spain. He wore red from top to toe, and so did his horse.
@bg thirst
@mus crusade
@amb crowd
And at the end of the month they decided to attack. And you had been praying, and you knew. It was as plain to you as if it had already happened.
you*: The Lord has shown me that if they fight today, it'll go badly for them. But if I tell them that, they'll think I'm a fool. And if I say nothing, I'll have it on my conscience. What do you think I should do? {{2cel30}}
@note prophecywar
? You asked Illuminato. He's not a talkative man.
+ "You've been thought a fool before." {S rec}
  He did say it. "It wouldn't be the first time, Father."
  = The brother told him that it wouldn't be the first time he'd been taken for a fool. He said that it was the best advice he had in the whole of that war.
+ "Tell them. Somebody's got a mother." {C}
  You thought of a hat that you once had.
  = He told them not to fight, and they laughed at him. He had been in a battle, and hardly any of them had.
+ "They won't listen. They've paid to come." {P}
  It's true. It's very difficult to tell anything to a man who has sold his farm for it.
  = He said that they'd all given up everything that they had to come and take something.
.
So you went round all the tents, and told them. Don't go. Not today. And they fell about laughing. It did them good, I suppose. It was the last laugh that some of them had.
They lost six thousand men, between breakfast and supper. You stood on the bank with Illuminato, and kept sending him up to look. He came back three times. And the third time he said that they were all running, and the river was the wrong colour.
@note august
You cried for the Spaniards most of all. They hadn't run.
@fx black
@bg desert
@at damietta
@mus desert
@amb wind
And then there was a truce, for a few weeks, while both sides buried people. And you went to see the cardinal, and asked him if you could go across.
~ You'll be killed.
you: I don't think that I'll be any use here.
~ If you go, I didn't send you. Do you understand me? I don't know whether you're from God or the devil.
He meant it kindly. He'd got enough letters to write.
?! It's about two miles. They say that the Sultan's giving a gold piece for every Christian head.
+ Say goodbye to everybody, in case. => Say hello to everybody, in case.
  Nobody over there was going to speak Italian. You practised on Illuminato.
+ Take something to defend yourself with. => Take something to sing.
  You sang the psalm. "Though I walk in the middle of the shadow of death." It was extremely sunny.
+ Look back. => Look, there are two sheep.
  There were. Two little lambs, by the side of the road, in the middle of a war.
.
you*: Be glad, Brother, and trust in the Lord. Look, it's the Gospel, come true for us: I'm sending you out like sheep among wolves. {{bon9}}
@note lambs
And the wolves came over the hill.
@sfx hooves
You didn't know any of their language. You'd only got the one word. So you shouted it, as loud as you could, while they were hitting you.
you*: Sultan! Sultan! {{jor10}}
They stopped. They looked at each other. They put a chain on the two of you, and took you to see him. They thought that you must be a message.
@bg sultan
@at tent
@mus sultan
@amb off
@note kamil
You'd expected a monster. There'd been sermons.
He was sitting on a carpet. He was your age, more or less. He'd got a tired face, and beautiful hands, and he was Saladin's nephew. He'd been fighting this war for a year, and his brothers wanted his throne, and the Nile hadn't come up properly, and his people were hungry. He had offered the Christians Jerusalem, if they'd only go home. And they'd said no.
sultan*: Who sent you? Have you come with a message? Or do you want to become Saracens? {{ernoul}}
@foot nuntii
you*: We're never going to be Saracens. But we have come with a message. It's from the Lord God. We want to give you back your soul. {{ernoul}}
Somebody translated that. There was a pause while he did it. You saw the Sultan's eyebrows go up.
? He has a good many wise old men round him, with beards, and they're all telling him to cut your head off. It's the law. He puts up one hand, and they stop.
+ Tell him about Jesus. {C rec}
  You told him. You had nothing with you, no books, and you weren't clever. You just told him, as you'd tell somebody about your brother. You forgot about the interpreter. You were walking up and down.
  = He told the Sultan about the Lord, for several days, and the Sultan listened. He said that he'd had much worse audiences at Assisi.
+ Ask him how his people are. {S}
  He looked at you for quite a time. Nobody had asked him that since the spring.
  = The first thing that he asked the Sultan was how he was. He told me that the man had looked so tired.
+ Turn out your sleeves. {P}
  They'd searched you already. There'd been nothing to find. But he leaned over, and had a look for himself, and you saw him begin to be interested. He'd never met a Christian before who didn't want any of it.
  = He had nothing to give the Sultan, and there was nothing that he wanted from him. So they were able to talk.
.
@bg sultan
@mus sultan
You were there for days. They gave you a tent. They brought you lovely things to eat, with almonds in. He used to send for you in the evening, when he'd finished with the generals.
@note days
He liked to tease you. He had a carpet put down once, and it had crosses woven all over it. And he said to them, if he walks on it, I'll tell him that he's insulting his God, and if he won't, I'll say that he's insulting me. And you walked straight across it.
sultan: You Christians worship the cross. And you've just put your feet on it.
?# carpet|On the carpet|They were all leaning forward. What did you tell him?
+ That you hadn't noticed {no}
  You'd noticed. It was beautiful work. Persian, double knot.
+ That there had been thieves crucified too {ok}
  Yes. "We've got the true one. We left you the other two."
+ That God doesn't mind about carpets {no}
  He probably doesn't. But it wouldn't have been nearly as funny.
+ That you were sorry {no}
  You nearly did. You'd seen his face, though, and he was hoping that you'd do better.
.
@note carpet
He laughed till he had to hold on to somebody.
@bg fire
@mus ordeal
@amb fire
And you told him that you'd walk into a fire.
It was quite simple. They should light a big one. And you'd go in, and his holy men could go in with you, and they'd all see whose faith was the true one. And there was a very old one, with a white beard, who'd been standing next to him, and when you looked round he had gone.
@note ordeal
sultan: I don't think that any of my priests would care to.
you*: Then I'll go in by myself. If I'm burned, put it down to my sins. And if I'm not, then you'll know that Christ is the power of God, and the wisdom of God. {{bon9}}
sultan: I can't. There'd be a riot.
? You meant it. You'd been looking at the fire. He saw you looking.
+ "I'd have done it." {P}
  leo: I know you would.
  you: I was quite disappointed. I'd got my sleeves rolled up.
  = He would have walked into the fire. The Sultan saw that, and so did everyone who was there, and I think that it was why they let him go.
+ "I don't think I'd have liked it." {S}
  And you've had it done to you since. You didn't like it.
  = He told me that he had offered to walk into a fire, and that he was never so grateful to anybody in his life as he was to the man who wouldn't let him.
+ "I wasn't trying to win." {C rec}
  you: I couldn't think of any other way to show him. If you love somebody, and you've only got one thing to give them, you don't want them to think that it's only an opinion.
  = People say that he wanted to be a martyr. He did, once. But he told me that when he got there he had found a man, and he wanted the man to live.
.
@bg sultan
@mus sultan
@amb off
And he tried to give you presents. There was a whole heap of it, gold, and silks. You knew what the silks were worth. You told him, and he was impressed.
You wouldn't have them. He asked you to take it for the poor, then, or for your churches. You said that you couldn't. And he was more struck with that than by anything else that you'd said.
@note presents
There was only one thing that you took. It was a horn, an ivory one. It was for calling people to prayer. You'd heard them do it, five times a day, from the top of a tower, and all those people stopped whatever they were doing, in the road, in the market, and got down on their faces.
@note horn
You'd never seen anything like that at home.
sultan*: Pray for me. Ask God to show me which law, and which faith, pleases him best. {{vitry}}
@foot ora
@note prayforme
He said it very low, so that the beards shouldn't hear. And then he gave you an escort, and sent you back to the camp, with every kind of honour.
? You hadn't converted him. You hadn't been killed. And you hadn't stopped the war. What had you done?
+ "I made a friend." {C rec}
  leo: Brother Elias says that it was a failure.
  you: Brother Elias wasn't there.
  = He went to convert the Sultan, and he didn't. He prayed for him every day till he died, by name. I've gone on with it.
+ "I had a very good dinner." {S}
  You did, too. There was a thing with apricots.
  = We asked him what he'd brought back from the Sultan. He said that it was a horn, and a recipe, and he had forgotten the recipe.
+ "Nothing. I came away with just what I went with." {P}
  And so did everyone else, in the end. They took Damietta, and they lost it, and they all went home.
  = Nobody got anything out of that war. He was the only one who hadn't gone to get something.
.
@bg nile
@at damietta
@mus desert
@amb waves
The Christians broke into Damietta in November. There'd been eighty thousand people in it, and there were three thousand left. Nobody had buried them. And you saw what the knights did when they got in, and you never talk about it.
@note damiettafall
And that was where you got the thing in your eyes. It was the dust, or the flies, or the light. They'd begun to water in the evenings. You didn't take any notice.
@give sight
They tell another story, about an inn, and a woman, and a bed of hot coals.
@bg embers
leo: I was going to ask you about that.
you: Leave it out.
@note embers
@francis sick
@bg cross
@mus portiuncula
@amb crickets
leo: I've got as far as "Nobody showed me what I ought to do."
you: What's next?
leo: You were going to say something about the brothers.
you: I've been putting it off.
@fx black
@ch c15|XV|Who took them away from me?|Syria, Bologna and the Portiuncula, 1220 to 1223
@francis friar
@at sea
@bg nile
@mus letter
@amb waves
You were in Syria, having your dinner, with Peter. It was meat. And it was a Monday. And a lay brother arrived, out of breath. He'd got no business to be there. He had run away, and taken a ship, without asking anybody, and he'd come a thousand miles to find you, with a piece of paper.
@note stephen
It was from the two that you had left in charge. They'd had a Chapter, and made some improvements. The brothers weren't to eat meat on Mondays now. Or to go and look for any.
You read it out. You looked at your plate. And then you looked at Peter.
you*: My lord Peter, what shall we do? {{jor12}}
Peter was a doctor of laws, and you always called him "my lord", because you thought that learning ought to be respected. He called you "my lord" too, out of politeness.
~* Ah, my lord Francis. Whatever you like. It's you who has the authority. {{jor12}}
?# meat|At dinner|It was a perfectly proper document, with a seal on it. What did you do?
+ You ate your dinner {ok}
  Yes. "Then let's eat what's been put in front of us, as the Gospel says."
+ You gave it to the dog {no}
  The dog was hoping so.
+ You wrote back, and told them off {no}
  You'd no paper. You had some gravy.
+ You sent it back to the kitchen {no}
  It would have been very hard on the cook.
.
And it was very good. And you couldn't taste it.
@bg hugolin
@at bologna
@mus letter
@amb off
So you went home. You got off the boat at Venice, and it was worse than he'd said. They'd been making rules. They'd got privileges from the Pope, in case anybody was rude to them. One of them was starting an Order of his own, for lepers. Somebody had been telling everyone that you were dead.
@note returned
You were on your way to Bologna, and you asked somebody the road. And he said, oh, you'll be wanting the friars' house.
you: The what?
It had a good roof. It had a library, and a professor. And it was theirs. It was called that. The friars' house.
@bg supper
@mus shed
?# bologna|At Bologna|There were sick men in there, in the beds. What did you do?
+ You went in, and had a look at the library {no}
  You never saw the library. You were shouting.
+ You told them all to get out {ok}
  Every one of them. And the sick ones. They had to be carried.
+ You burst into tears, and went away {no}
  You did the one and then the other.
+ You asked if you might have a room {no}
  You'd have slept in the street.
.
One of the ones who were put out of bed has told me about it. He was running a fever. He's never held it against you. He says that he'd never been thrown out by a saint before.
? You were wrong about that, perhaps. You've gone over it, at night.
+ "They were ill, and I put them in the street." {C}
  you: I was so frightened for the one thing that I forgot the other one. You can do anything, when you're frightened for the right reasons.
  = He told me that he'd once been so angry for the sake of Lady Poverty that he was rude to Lady Charity. He said that they're sisters, and you can't please one by hitting the other.
+ "It said 'the friars' house.'" {P rec}
  you: It begins like that. First it's a house. And then you need a lock.
  They went back, in the end. The cardinal stood up in a pulpit, and said that the house belonged to him. So that was all right. Everything was going to be all right like that, from now on.
  = He wanted us to live in houses as strangers, and to be able to walk out of them. He said that if you can't leave a place tonight then you don't live there. It lives in you.
+ "I had a Sultan's manners for a month, and I'd lost them by Bologna." {S}
  He'd never once raised his voice.
  = He had been very patient with the Sultan. He told me that it's always much easier with other people's.
.
@bg hugolin
@at rome
@mus lateran
@amb off
So you went to see the Pope, and you asked him for somebody to hold on to. He gave you Cardinal Hugolin.
@note hugolin
You love him. He used to come and visit you all at the Little Portion, and when he saw how you slept, on straw, on the ground, all in a heap like puppies, he burst into tears in front of all his knights. He puts on a habit sometimes, when he's here, and takes his shoes off. And he's the cleverest man in the Curia, and he thinks that you're a saint, and that you couldn't organise a dog-fight.
hugolin: There are five thousand of them, Francis. You can't keep five thousand men in your head.
you: I used to know all their names.
hugolin: I know you did.
He wanted you to preach in front of the Pope. He'd made you learn it off by heart, so that there'd be no accidents. And you got up, and opened your mouth, and the whole thing had gone.
@bg approval
@mus approval
?# sermon|In front of the Pope|There were thirty cardinals, and it was absolutely quiet. Hugolin had his eyes shut. What did you do?
+ You sat down again {no}
  Hugolin would have given you a bishopric for it.
+ You said whatever came into your head, and you danced {ok}
  Your feet were going. You couldn't keep them still. You weren't being funny. It was like fire.
+ You read it out {no}
  You'd left it at the inn.
+ You sang it {no}
  Very nearly. You'd got to the point where the next thing would have been singing.
.
@note dancing
And nobody laughed. That was the strange thing. They cried, a lot of them. And Hugolin had been praying the entire time, with his lips moving, that they wouldn't think it was ridiculous.
@fx black
@bg chariot
@at portiuncula
@mus hen
@amb rain
You had a dream about a hen.
She was small, and black, and she had feathers all down her legs, like a pigeon. And she'd got so many chicks that she couldn't get them underneath her. They kept running round and round her, and the ones at the edge were out in the cold.
You woke up, and you lay there.
@foot gallina
you*: I'm the hen. I'm small, and I'm dark. And the chicks are the brothers, and there are so many of them that I can't keep them from being hurt. {{2cel24}}
@note hen
@bg mats
@at portiuncula
@mus chapter
@amb crowd
So at Michaelmas you stood up in front of them all.
@foot mortuus
you*: From now on I'm dead to you. Here's Brother Peter of Catanio. Let's all obey him, you and me. {{2cel143}}
@give order
And you knelt down in front of Peter, and promised him that you'd do whatever he told you. You could hear them starting to cry. They were like children when somebody has gone out of the door with a bag.
@note resign
you*: Lord, I give you back the family that you gave me. I can't look after them any more, dear Lord, because I'm ill, you know that I am. I'm giving them to the ministers. {{2cel143}}
? You'd made it. You'd been the whole of it, once, you and a swallow. And you'd just handed it to a lawyer.
+ "It was never mine. I'd only been minding it." {P rec}
  = He gave everything away, in the end, and we were the last thing. I don't think that any of us knew what it had cost, because he told us how light he felt.
+ "I couldn't love five thousand people properly." {C}
  you: I tried. I used to go through them, at night. I'd fall asleep somewhere in the H's.
  = He said that he used to lie awake, and count us.
+ "I was no good at it. Somebody had to say so." {S}
  leo: That isn't true!
  you: Leo, I gave a house back to a donkey.
  = He resigned because he couldn't do it. He's the only man I ever heard of who did that, and told people the reason.
.
And six months afterwards Peter died. And they gave it to Elias. He was good at it. He'd been good at it all along.
@bg mats
@mus chapter
@amb crowd
There was a Chapter at Whitsun, and they all came. They didn't fit. They slept in the fields, on mats, for miles. There were five thousand of them, they said, and nobody had thought about food.
@note mats
@bg mules
And then the whole valley turned up with it, on donkeys. Cheese, and beans, and jugs. There were knights, and they'd got their sleeves rolled up, and they were waiting at table. Hugolin came, and stood there, and wept again. You'd brought Dominic over to have a look. He went home, and told his lot to get rid of their property.
And you were sitting on the ground, at Elias's feet, because you'd got a fever. And when you wanted to say something you pulled at the hem of his tunic, and he would bend down. And then he'd stand up, and say to everybody: Brothers, the Brother says this.
@note hem
elias: He says that there are some in Germany who'd like to see you. He says, is anybody willing to go? He wouldn't want to order it. The last ones got beaten.
@bg repair
@mus stones
And there was the house. You'd been away, and the town had built it for the Chapter, as a surprise. It was stone. It was right beside the Little Portion, and it was twice as big. You took one look at it, and then you went up a ladder.
?# tiles|On the roof|They all came running out to see. What were you doing up there?
+ Mending it {no}
  It didn't need mending. It was a very good roof.
+ Throwing the tiles down {ok}
  Yes. And then you told the others to come up and help you with the walls.
+ Praying {no}
  You might have been, in a way.
+ Looking for Perugia {no}
  Too hazy.
.
~* Brother! This house belongs to the town! It isn't the friars'! {{mir7}}
That was the knights. They'd had to come and shout it. So you stopped. You had a tile in your hand.
you*: Well, if it's yours, I won't touch it. {{mir7b}}
@note housetiles
You came down. It's the only thing that you ever tried to pull down in your life, and it's still there.
@bg tempted
@at portiuncula
@mus dark
@amb off
And then it got dark. Leo knows. He was there. Nobody else has been told how long it was.
They were all so reasonable. That was what you couldn't fight with. They came and explained it to you. They were educated people, and they wanted to be allowed to study, and how can you study if you haven't got a book?
There was a novice, a nice boy. He'd got leave from the Minister to have a psalter, and he came and asked you about it, and he kept on asking.
@note psalter
you*: And when you've got a psalter, you'll want a breviary. And when you've got a breviary, you'll sit in a big chair, like a great prelate, and say to your brother, "Fetch me my breviary!" {{mir4}}
And you got some ash out of the fire, and you put it on your own head, and rubbed it round, as if you were washing your hair.
you*: I want a breviary! I want a breviary! {{mir4}}
He was so ashamed that he didn't know where to look. And you were ashamed too. He'd only wanted to say his prayers.
You told him that you'd been tempted to have books as well. And then you told him that he'd better do what the Minister said. And then you ran after him down the road, and said that it was wrong of you, and nobody who wanted to be a Friar Minor should have anything but his tunic. You didn't know what you thought.
? They had one book, at the Little Portion. It was a New Testament. And an old woman came to the door, who'd got two sons in the Order, and hadn't got anything to eat.
+ Give her the New Testament. {P rec}
  @give testament
  you*: Give our mother the New Testament, so that she can sell it. It tells us in there to help the poor. I think that God will like that better than having us read it. {{2cel91}}
  = It was the first Testament that we ever had in the Order, and he gave it to an old woman to sell. He said that it had told him to.
+ Call her Mother, and ask her in. {C}
  You always did call them that. If somebody had a son in the Order, she was everybody's mother. And then you gave her the book to sell.
  @give testament
  = She'd given us two sons, he said, and we could hardly tell her that we hadn't got anything in the house. So he gave her the Gospel. I had been in the middle of Saint Luke.
+ "Who's read it?" {S}
  Everybody had read it. "Then she can have it," you said.
  @give testament
  = We had only the one book. He asked if we had all finished with it.
.
@note testamentbook
And you'd got ill. It was your eyes, and your stomach, and it was the brothers. You kept away from them. You were afraid that they'd see your face.
@bg tempted
@foot rapuerunt
you*: Who are they, those people who've snatched my Order, and my brothers, out of my hands? {{2cel188}}
You sat straight up in bed, and said that, in the middle of the night. And then you lay down again.
@note snatched
You couldn't pray. You'd open your mouth, and it was like the cellar. It was the thing that had gone out of you on the road, when you were twenty-two, looking at the valley. You'd thought that you would never have to see it again.
~~* Poor little man. Why are you so sad? {{mir99}}
~~* Tell me. Who was it that made you a friar? Who is it that plants them, and keeps them? I chose you for it because you're so simple, so that they'd know it was me. {{mir99b}}
~~* So don't worry so much. If there were only three of them left, it would still be my Order. {{mir99c}}
@note temptation
? It went on for two years. Leo says that it was more. What was the matter with you?
+ "I thought that they were mine." {P rec}
  you: And I'd given up everything. I'd been round the house, and looked in all the cupboards.
  = He told me that he had held on to one thing, and it was us. He said that it took God two years to get his fingers open.
+ "I was right, and it was making me horrible." {S}
  you: There's nothing worse than being right, Leo. It's like having a bad tooth.
  = He was right about the houses, and the books, and the privileges. He said that he'd never been so unhappy, or such poor company.
+ "I couldn't stop loving them, and I couldn't bear to look at them." {C}
  you: And they loved me. They kept on telling me so. They'd had a picture done.
  = He loved us so much that he couldn't watch. He thought that we were breaking it. I don't know, even now, whether we were.
.
@bg weary
@at fontecolombo
@mus mountain
@amb birds
So you went up to a cave, above Rieti, with Leo, and a lawyer, and you wrote the Rule again. You ate bread and water, and you prayed, and told Leo what to put. And you gave it to Elias to look after, and he lost it.
@note lostrule
leo: He said that it had been an accident.
you: Well, he's a very tidy man.
So you went back up, and did it again. And then they all came, the ministers, and stood about at the bottom of the rock. They'd got Elias to go in front.
elias: Father, they're afraid that you're making it too hard. They say they won't be bound by it. They say that you can make it for yourself, and not for them.
And you turned your face up to the sky, and you spoke to him.
you*: Lord! Didn't I tell you that they wouldn't believe you? {{mir1}}
@sfx boom
~~* Francis, there's nothing of yours in the Rule. Everything in it is mine. And I want it kept like this: to the letter, to the letter, to the letter. And without a gloss, without a gloss, without a gloss. {{mir1}}
@note gloss
?# ministers|At the bottom of the rock|They'd all heard it. What did they do?
+ They asked if it could be put in writing {no}
  Bernard would have.
+ They went away, very quietly, and rather fast {ok}
  They'd got quite muddled up with each other, going down the path.
+ They all signed {no}
  Nobody had brought a pen.
+ They said that it was you, doing a voice {no}
  One of them did say so. He said it when he was a good way down.
.
It was approved, in November. The Lord Pope put his seal on it. They had made it a bit shorter, and taken out some of the bits that you liked best. There'd been something in it about taking nothing for the road. It was the first thing that you ever heard. They told you that it was understood.
@note bull
@give rule
@foot regula
~* The Rule and life of the Friars Minor is this: to keep the holy Gospel of our Lord Jesus Christ. {{reg1}}
They'd left that in.
@francis sick
@bg cross
@mus portiuncula
@amb crickets
You've got to put something down here. It's what they'll look at first. And you can't tell them all that.
@foot glossa
=* And I order all my brothers, clerics and lay, under obedience, not to put glosses on the Rule, or on these words, and say: this is how they're meant to be understood. But as the Lord gave it to me to say them, and write them, plainly and simply, understand them plainly, and do them, till the end. {{test38}}
leo: They will, you know. Put glosses on it.
you: I know they will. I'd like them to feel bad about it.
@fx black
@ch c16|XVI|The crib|Greccio, Christmas 1223
@francis friar
@at greccio
@bg snow
@mus greccio
@amb wind
You were on your way back from Rome, with the seal still soft on it. It was the first week of Advent. And you were so tired of being a founder.
You'd like to have been about six. You told that to John of Greccio. He was the lord of the place, and he had an enormous stomach, and a good heart, and you'd been friends for years.
@note john
@bg cave
@mus greccio
There was a cliff opposite the village, with a wood on top, and a hole in it. You used to live in the hole. You'd been to Bethlehem, or people said that you had, and there was something about the rocks.
@foot puer
you*: John, if you want us to have Christmas at Greccio, go on ahead, and get ready what I tell you. I want to make a memory of the Child who was born in Bethlehem. I want to see it with my own eyes, how he hadn't got anything that a baby needs. How he lay in a manger, in the hay, with the ox and the ass standing by. {{1cel84}}
@note crib
john: A real ox?
you: I don't want a picture of one.
He thought about it. He was counting on his fingers.
john: I've got an ox.
?# crib|In the cave|You'd thought of everything, and it was going to be wonderful. Only you had to ask somebody first. Who was it?
+ The ox {no}
  He'd been spoken to.
+ The Pope {ok}
  You'd only just left him. You didn't want anyone to think that it was a novelty.
+ The mayor {no}
  John was the mayor, near enough.
+ Brother Elias {no}
  You thought it would be a nice surprise for him.
.
? It had never been done. There'd been plays, with people dressed up. Why did you want to see it?
+ "I'd been thinking about rules for three years." {S}
  you: And he wasn't a rule. He was about this long.
  = He had just finished writing the Rule, and he wanted to look at a baby.
+ "There wasn't a bed for him." {P rec}
  He could hardly ever talk about that without crying. Somebody mentioned it, at dinner once, how poor she was that day, his mother. And you got up from the table, and sat on the bare floor, and finished your bread down there.
  = He used to say that poverty was a royal virtue, since a King and a Queen had had it. He wanted to see the stable, and to be sure that there was nothing in it.
+ "I wanted him to be real to them." {C}
  you: They're mountain people. They know about hay. I wanted them to be able to smell it.
  = He said that we had got used to it. He wanted to see what it would look like to somebody who'd just come in out of the snow.
.
@bg stars
@at greccio
@mus night
@amb wind
And it was the night. It was very clear. They'd all been making torches, and candles, out of anything that they could find. And you stood at the mouth of the cave, and looked down, and there was a light in the village, and then there were two. And then there was a whole string of them, coming out at the gate, and going down the hill, and across the bottom, and starting up on your side.
~* And the night was lit up like day, and it was a delight to men and to animals. {{1cel85}}
@bg greccio
@mus puernatus
@amb crowd
And they sang. And the woods answered them, and the rocks. They'd got the ox in, and he was breathing all over everything. There was the ass. There was the manger, with the hay in it. And there was a priest, and he said Mass, over the manger, and he'd said it all his life, and he told you that he had never heard it before.
@foot bethleem
~* Simplicity was honoured there, and poverty was lifted up, and humility was praised. And out of Greccio there was made a sort of new Bethlehem. {{1cel85}}
@note newbethlehem
You sang the Gospel. You're a deacon, people forget that. You'd got all the things on. And then you had to preach, and you couldn't say "Jesus". You got so far, and you had to stop, and lick your lips.
@note deacon
you*: The Child of Bethlehem. {{1cel86}}
And when you said "Bethlehem" it came out like a sheep. Beeeth-lehem. You didn't do it on purpose. It was the "eh" in the middle. All the children turned round, to look for the lamb.
@bg shepherds
@mus puer
@amb off
And John was kneeling at the front. He'd taken his hat off. And he told you afterwards what he had seen.
There was a baby in there, he said. It was lying in the hay, and it wasn't alive. And then you went up to it. And you bent over, and it was as if you were waking somebody from a deep sleep.
@note vision
?# baby|At the manger|There was nothing in the manger. You all knew that, you'd put the hay in yourselves. And then what?
+ The ox ate the hay {no}
  He did have some of it.
+ He saw you pick the baby up, and it opened its eyes {ok}
  John did. He swore to it. He was a soldier, and he'd no imagination at all.
+ A woman came and put her own baby in it {no}
  It would have been a good idea.
+ It began to snow on it {no}
  You were under a rock.
.
Brother Thomas says that it was quite true, what he saw. Because the Child had been forgotten in a great many hearts, and he'd been brought back to life in them.
? You never saw anything. You've been asked.
+ "I saw some hay." {S rec}
  leo: But he did, Father! John did!
  you: John was looking at the right thing.
  = John of Greccio saw the Child, and he told everybody. Father told me that he himself had only seen the hay. But I was behind him, and I saw his arms. He was holding them as you would if there was something in them.
+ "I saw them all looking." {C}
  There were two hundred people in that hole, with the light on their faces. You'd never seen anything like it.
  = I asked him what he had seen that night. He said, "Everybody."
+ "There wasn't anything there. That was what was so beautiful." {P}
  = An ox, and an ass, and an empty manger. He said that it was the best place he could think of for God to be.
.
And they all went home singing. And they came back for the hay. They'd got sick cows. And it worked, as well. You always did say that there was nothing that you couldn't do with hay.
@bg refectory
@mus greccio
@amb crowd
You liked it better than any other day in the year. It was the feast of feasts. One year it was on a Friday, and somebody asked you whether they ought to keep the fast.
you*: It's a sin, Brother, to call the day when the Child was born to us a Friday! I'd like even the walls to eat meat today! And if they can't, then rub some on the outside! {{2cel199}}
You meant to speak to the Emperor about it. You'd got it all worked out. Everybody ought to have to throw corn out on the roads, at Christmas, for the birds. For the larks specially. And double rations for the oxen.
@note walls
And there was another time, at Greccio, when they'd laid the table on a platform, with a white cloth, and glasses. You saw it, through the door. So you got a beggar's hat, and a stick, and you waited till they'd begun. And you knocked.
you*: For the love of the Lord God, give something to a poor sick pilgrim! {{2cel61}}
They knew who it was. Nobody dared to say. They gave you a bowl, and you sat down by yourself on the floor, in the ashes.
you*: Now I'm sitting like a Friar Minor. {{2cel61}}
@note hat
leo: They still do it, Father. The crib.
you: Who do?
leo: Everybody. They did it at Assisi last year, and Rieti. There was one in Germany.
? You hadn't known.
+ "With a real ox?" {S}
  leo: At Rieti it was a cow.
  = They're making cribs now everywhere. He asked me if they had real oxen. I said that mostly they were made of wood. He said that it was all right, as long as they were warm.
+ "Is there room in it?" {P}
  leo: In what?
  you: The manger. You mustn't put too much in. You've got to leave it so that somebody could get into it.
  = He told me to say to everyone that the manger has to be empty until the night.
+ You don't say anything. {C rec}
  He can see your face, and he goes on with his pen.
  = I told him that they're making cribs, in all sorts of places. He didn't say anything. He put his arms out, in front of him, like that, and then he put them down again.
.
@francis sick
@bg cross
@mus portiuncula
@amb crickets
@fx black
@ch c17|XVII|The mountain|La Verna, August and September 1224
@francis friar
@at laverna
@bg laverna
@mus mountain
@amb wind
You'd had it given to you. A mountain. It was eleven years before, and you had been passing a castle, and there was a party going on, with flags. So you went in, and got up on a wall, and you gave them two lines of a song, a love song, one of the old ones. And you preached on that.
you*: So great is the good that I'm looking forward to, that every pain's a pleasure to me. {{fioc1}}
And there was a count there, Orlando, and he came up to you afterwards, and he was in a state. He wanted to talk to you about his soul.
?# count|At the castle|He'd got guests, and they were all waiting to sit down. What did you tell him?
+ To leave them all, and come with you now {no}
  You'd have said that to Bernard.
+ To go and have dinner with his friends first {ok}
  Yes. "They've come to see you. Go and honour them, and we'll talk about it afterwards."
+ To give you some money {no}
  As if you would.
+ To sell the castle {no}
  He did offer.
.
So he did. And after dinner he gave you a mountain. He said that it was very good for anyone who wanted to be by himself. There was nothing on it but rocks.
@note orlando
@bg grotto
@at laverna
@mus mountain
@amb birds
You went up there in August, with Leo, and Masseo, and Angelo. You were too ill to walk. They borrowed a donkey from a farmer, and he came along with it, and he walked next to you the whole way, thinking. And then he said:
~* Are you Brother Francis of Assisi? {{fioc1}}
you*: I am. {{fioc1}}
~* Well, you want to try and be as good as everybody thinks you are. Because a lot of people have put their trust in you. {{fioc1}}
@note farmer
? It's a hot day, and you've got a fever, and a man that you've never met has just told you to behave yourself.
+ Get down, and kiss his feet. {P rec}
  You got down off the donkey. It took some time. And you kissed his feet, and thanked him. You'd been waiting for somebody to say that for about ten years.
  = There was a farmer who told him to be as good as people thought he was. He said that it was the best advice he'd had since the Pope's.
+ "I'll do my best." {S}
  you: I'm not, you know.
  ~ No. I didn't think that you could be.
  = He told the farmer that he would do his best. The farmer said that nobody could say fairer than that.
+ Ask him what his name is. {C}
  He told you, and he told you about his wife.
  = A man gave him a telling-off on the way up the mountain. They were friends by the time that they got to the top.
.
And then you sat down, under an oak tree, to get your breath. And the birds came. They came from all over the mountain, and sat on you. There was one on each shoulder, and one on your head, and your arms were covered.
you*: I think that our Lord must be pleased about us living here, my dear brothers. Our sisters the birds are so happy that we've come. {{fioc1b}}
@note oak
@bg grotto
@mus mountain
It's a strange place. It's all split, as if somebody had taken hold of it and broken it in two. There are great rocks hanging over nothing. They say that it happened on Good Friday, when they all split, all over the world.
You were keeping a Lent there, for Saint Michael. You asked them to leave you alone. There was a crack, and it went down a hundred feet, and they put a log across it for you. And nobody was allowed over but Leo, and him only twice, once in the day, with some bread and water, and once at night, for Matins.
@note bridge
leo: And I had to say, "Lord, open my lips," when I got to the log. And if you didn't answer I was to go home.
you: And did you go home?
leo: Nearly always.
@bg vision
@mus falcon
@amb wind
There was a falcon that had its nest by the hut. He used to wake you up. He'd come and beat his wings on the wall, every night, when it was time. And if you were ill he'd let you sleep in.
~* And there was nothing that the holy man liked better. {{2cel168}}
@note falcon
@bg novice
@mus sweetness
@amb crickets
And there was a night when Leo got to the log, and said his piece. And there was no answer. There was a moon.
leo: I thought that you might be ill.
you: Is that what you thought?
leo: No.
He came over. He went along on the tips of his toes. He's a big man, and there were leaves. And he heard you, before he saw you. You were on your knees, in the moonlight, with your face turned up, and you were saying something. You were saying the same thing, over and over.
@foot quis
you*: Who are you, my dearest God? And what am I? {{fioc3}}
@note whoareyou
? He saw you. He's never been sure what it was that he saw. There was something like a flame, he said, and it came down. And then he trod on a twig.
+ "Who's there?" {S}
  leo*: It's Brother Leo, Father. {{fioc3c}}
  you: Didn't I tell you, little lamb, not to come spying on me?
  He wanted the ground to swallow him. He's told me that if it had opened he'd have jumped in, sooner than have you angry with him. You couldn't have been angry with him if you had tried.
  = I spied on him, and he caught me. I've never been sorry for it.
+ Tell him what you were saying. {C rec}
  You told him. You'd been shown two lights, and in one you could see who he was, and in the other you could see who you were.
  = He told me that he'd had two lights in him, that night. In one of them he saw the Maker of everything, and in the other he saw himself. He said that he had been looking from one to the other, and he couldn't get over it.
+ "He asked me to give him something." {P}
  you*: I said, Lord, you know that I've only got the tunic, and the cord, and the breeches, and they're yours. And he said, put your hand inside. {{fioc3}}
  And there was a ball of gold there. And you gave it to him. And he said, do it again. And there was another one. It was three times.
  = God asked him for a present, and he hadn't got one, and when he put his hand in his tunic it was there. He said that it's how it's always done.
.
@bg ecstasy
@mus passion
@amb wind
And then it was the middle of September. It was the feast of the Holy Cross. It was the morning, before the light.
You were kneeling outside the hut, with your face to the east. And you asked him for two things.
@foot duo
you*: My Lord Jesus Christ, I beg you to do me two favours before I die. The first is that I might feel, in my soul and my body, as much as I can, the pain that you went through, in the hour of your most bitter Passion. {{fioc3b}}
you*: And the second is that I might feel in my heart, as much as I can, that love that you were on fire with, and that made you willing to go through so much for us. {{fioc3b}}
@note twograces
You'd been asking for the same thing for nineteen years. Ever since the roof.
@pause 900
@mus seraph
@bg stigmata
@amb off
@fx flash
~* And he saw, in a vision from God, a man above him, like a seraph with six wings, with his hands stretched out, and his feet together, fixed to a cross. {{1cel94}}
@foot seraph
It came down very fast. It was on fire. There were two wings over its head, and two of them stretched out to fly, and two were folded round its body. And it had a face.
@note seraph
?# seraph|On the mountain|You'd never seen anything so beautiful, and it was looking at you. What did you feel?
+ Joy {ok}
  Yes. And the other thing, at the same time. He was nailed up.
+ Terror {no}
  There was some of that. It wasn't what you remembered.
+ Nothing at all {no}
  That was the valley.
+ That you had gone mad {no}
  People had been telling you that since you were twenty-four. You'd stopped thinking about it.
.
~* He was very happy that it was looking at him so kindly, and it was lovelier than anyone could think. But he was terrified to see it fixed to the cross, and to see how much it was suffering. And he got up, if I may say so, sad and glad. {{1cel94c}}
It was the eyes. You knew them. You'd been knowing them since San Damiano.
? You've never told anybody what he said to you. He did say something.
+ "No. And I'm not going to now." {P rec}
  leo: No, Father.
  you: There's one thing that I've kept. You can put that.
  = He said that there were things said to him that he'd never tell to anybody, for as long as he lived. It was the only thing that I ever knew him to keep.
+ "He said my name." {C}
  He had said it the first time, too.
  = I asked him what the Lord had said. He told me that it began with his name, and that he'd never got past that.
+ "He asked me if I'd finished the roof." {S}
  leo: He didn't!
  You don't say anything. You're smiling, though, and he can't tell.
  = He told me that the Lord had asked him about the roof. I don't know if that's true. He laughed, and then he was quiet for a good half an hour.
.
@bg laverna
@mus seraph
@amb birds
And there were some shepherds, down in the valley. They saw the whole top of the mountain go up in flames, and it lit up all the hills. There were some men with mules, who were sleeping at an inn. And the light came in at the window, and they got up, and saddled, and started off down the road. And then the real sun came up.
@note mountainfire
@fx black
@bg descent
@mus wounds
@amb wind
And when it had gone you got up, and tried to walk, and you couldn't think what was the matter.
~* And while he couldn't make out what it meant, the marks of the nails began to appear in his hands and his feet, just as he had seen them a little while before in the man on the cross above him. {{1cel94b}}
@give body
@note stigmata
There were the heads, in the palms. They were round, and black. And on the other side there were the points, and they were bent over. They weren't holes. They were nails, made out of you. And there was your side, and that bled.
?# hide|In the hut|You'd been given the greatest thing that anybody had ever been given. What did you do?
+ You ran to show them {no}
  You hid your hands in your sleeves.
+ You tried to hide it {ok}
  You thought that you could. It lasted for about a day.
+ You asked for a doctor {no}
  You had never cared for doctors.
+ You thought that you were dying {no}
  You were. It was a very slow way of doing it.
.
You asked them, in a roundabout sort of way, whether a man ought to tell people about it, if God had been good to him. You were hoping that they'd say no. And Illuminato looked at you, he could see that you were dazed with something, and he said:
~* Brother, if God shows you his secrets, it isn't only for your sake. It's for other people. {{bon13}}
@note tell
So you told them a bit of it. And you never let anybody see, if you could help it. You had your sleeves made longer. Elias saw it, once. And Rufino put his hand there, pretending to scratch your back, and you screamed.
And Leo does the bandages.
@bg chartula
@mus letter
@amb fire
He was having a bad time, up there. Leo. He'd got something on his mind, and he couldn't tell you what it was. And he thought that if he could only have something from you, in your own writing, it would go away. And he was too shy to say so. He just stood about, sighing.
@note chartula
you*: Bring me some paper, and some ink. I want to write down some words of the Lord, and praises. {{2cel49}}
?# pen|In the hut|You had nails in both your hands. What did you do about writing it?
+ You told him what to put {no}
  He'd have been so disappointed.
+ You wrote it yourself {ok}
  Every word. It's terrible writing. You made eleven mistakes.
+ You drew him a picture {no}
  There is a picture. It's at the bottom.
+ You said that you'd do it when you were better {no}
  You had an idea that you wouldn't be.
.
@foot tues
=* You are holy, Lord, the only God, and you do wonders. You are strong. You are great. You are the most high. You are good, all good, the highest good. {{laudes}}
=* You are love. You are wisdom. You are humility. You are patience. You are beauty. You are rest. You are joy. You are our hope. You are all our riches, and you're enough. {{laudes}}
It's all you could think of. It was just "You are", and then you'd look at him again, and there was something else. He's humility. Nobody ever put that in before.
And you turned it over. There was a bit of room on the back.
@foot leo
you*: The Lord bless you and keep you. May he show you his face, and have mercy on you. May he turn his face to you, and give you peace. {{benleo}}
you*: The Lord bless you, Brother Leo. {{benleo}}
@note blessingleo
You put it in so that the cross went through the middle of his name. And there was a head under it, with its tongue out, or that's what it looks like. You were never any good at heads.
you*: Take this, and look after it very carefully until the day you die. {{2cel49}}
? He's stopped writing. You can hear him feeling for something, inside his habit, on the left.
+ "You've still got it?" {S}
  leo: I sleep on it.
  you: You'll have creased it, then.
  = I've got it here. It's folded in four. He told me that I'd have creased it, and I have.
+ "I had nothing else to give you." {P rec}
  leo: I didn't want anything else.
  = He had nothing in the world, and he was in such pain that he couldn't stand. And he sat down, and wrote it out for me himself. I had been sulking.
+ "Did it work?" {C}
  leo: It went the minute that you gave it to me.
  = It went away, the moment I had it in my hands. And I've never been able to tell him what it was. I think that he knew.
.
@bg descent
@at laverna
@mus wounds
@amb wind
And you came down. It was the last day of September. They had you on the donkey. You stopped, when you got to the turn in the road, and looked back at it.
You knew that you'd never see it again. It was getting hard to see anything.
@bg crowd
@at road
@mus road
@amb crowd
People came out, at all the villages. They'd heard. They had branches, and they were ringing the bells. They cut bits off your tunic. You went through the middle of Borgo San Sepolcro, and they were pulling you about, and shouting, and it's quite a large town. And about an hour afterwards you asked when you'd be getting to Borgo.
@note borgo
@francis sick
@bg cross
@mus portiuncula
@amb crickets
@fx black
@ch c18|XVIII|Brother Sun|San Damiano, Rieti and Siena, 1225 to 1226
@francis sick
@at sandamiano
@bg hut
@mus mice
@amb wind
You went to say goodbye to Clare, on the way to the doctor. And you couldn't go any further. So she had them build you something, against the wall of the house, out of mats. It was just big enough to lie down in.
@note hutnote
It was spring. You were there for fifty days and more, and you never saw it. You couldn't bear the light in the daytime, and you couldn't bear a candle at night. You had to have it pitch dark. It was like having sand in your eyes, and the sand was on fire.
And there were the mice.
@sfx squeak
You love all God's creatures. You want to have that written down. There were hundreds of them. They ran all over you. They ran over your face when you were praying. They got up on the table, and ate off your plate while you were eating off it. Everybody thought that they'd been sent by the devil.
@note mice
? It was about the fortieth night. You hadn't slept. And there was one sitting on your chest.
+ "Good evening, Brother Mouse." {S}
  He washed his whiskers. He'd got relations coming.
  = He called them Brother Mouse. He told me that it was very nearly the hardest thing that he'd ever had to say.
+ "Lord, look at me, and help me." {C rec}
  you*: Lord, hurry up and help me. Look how ill I am. Help me to be able to bear it patiently. {{mir100a}}
  You were sorry for yourself. You'd like that put in, as well. You lay there, and you were as sorry for yourself as you could be.
  = He told me that he'd been sorry for himself. He said that I should write it down, for the ones who were going to be ill.
+ "You can have it. There's nothing left." {P}
  You had thought that you'd given everything away. And here was somebody going through your pockets.
  = He said that the mice had come for what was left.
.
And somebody spoke.
@amb off
@mus dream
~~* Tell me, Brother. Suppose somebody gave you, in exchange for all this, a great treasure. Suppose that the whole earth was pure gold, and the stones were jewels, and the water was balsam. And you thought nothing of any of it, next to this treasure that you were going to have. Wouldn't you be happy? {{mir100}}
you*: Lord, it would be too great, and I couldn't even ask for it. {{mir100b}}
~~* Then be happy, Brother, and sing. Because it's as sure as if you were in my Kingdom already. {{mir100c}}
@note certain
You lay there, in the dark. And the mice went on running about. And you began to laugh.
@bg sun
@mus canticle
@amb birds
?# morning|In the hut|It was morning. You'd had no sleep, and you were blind. And you sat up, and called for the others. What did you want?
+ A cat {no}
  It had been suggested.
+ A doctor {no}
  You were on the way to one. You'd find out about that.
+ To tell them a song {ok}
  Yes. You'd made it up in the night. You had the tune, and everything.
+ Something to eat {no}
  The mice had had it.
.
you*: If the Emperor gave somebody the whole of his empire, wouldn't he be happy? And God's been so good to me that he's promised me the Kingdom, and I'm still here, and I'm still alive. So I want to make him a new song, about his creatures. We use them every day, and we can't live without them, and we never say thank you. {{mir100d}}
And it wasn't in Latin. It was just how people talk.
@foot altissimu
you*: Most high, almighty, good Lord, yours are the praises, and the glory, and the honour, and every blessing. They belong to you alone, Most High, and nobody is fit to say your name. {{cant1}}
@lauda altissimu
@bg sun
you*: Be praised, my Lord, with all your creatures, and first of all my lord Brother Sun. He's the day, and you give us light by him. And he's beautiful, and he shines, and he's splendid, and he means you, Most High. {{cant2}}
@lauda sole
@note sole
You hadn't seen him for two months. You couldn't have him in the room.
? You were lying in the pitch dark, and you'd started with the sun.
+ "I knew that he was there." {C rec}
  = He hadn't been able to look at the sun for two months, and he called him "my lord". It's the only one of them that he calls that.
+ "You don't notice till it's gone." {S}
  = He told me that while he could see the sun he hardly ever mentioned it.
+ "I'd given him back. So I could have him." {P}
  It was the valley, and the river, and the vines. It had all been switched off for you, one morning, when you were twenty-two. And here it was, every bit of it, in the dark, with the lights on.
  = When he was young he'd looked at the whole world, and it gave him nothing. And when he couldn't see it any more he was given it back.
.
@bg stars
@mus canticle
@amb crickets
you*: Be praised, my Lord, for Sister Moon, and the stars. You made them in the sky, clear, and precious, and beautiful. {{cant3}}
@lauda luna
@bg wind
@amb wind
you*: Be praised, my Lord, for Brother Wind, and for the air, and the clouds, and the clear sky, and every sort of weather. It's how you look after your creatures. {{cant4}}
@lauda vento
leo: Every sort?
you: You remember that day from Perugia.
@bg velino
@amb waves
you*: Be praised, my Lord, for Sister Water. She's very useful, and she's humble, and precious, and chaste. {{cant5}}
@lauda acqua
@bg fire
@amb fire
you*: Be praised, my Lord, for Brother Fire. You light up the night with him. And he's beautiful, and he's cheerful, and sturdy, and strong. {{cant6}}
@lauda foco
@bg earth
@amb birds
you*: Be praised, my Lord, for our sister, Mother Earth. She feeds us, and she keeps us in order, and she brings out all kinds of fruit, and flowers of every colour, and grass. {{cant7}}
@lauda terra
@note canticle
And you taught it to them. And you thought of something. You'd send them out, with Brother Pacifico. He used to be the King of Verses, before he met you, he'd been crowned for it, by the Emperor. One of them would preach, and then they'd all sing it, and then they'd say, we're God's minstrels, and we'd like to be paid. And what we'd like is for you to be happy, and be sorry.
@note minstrels
@bg canticle
@at sandamiano
@mus canticle
@amb off
You sang it for the sisters, too. They brought you in, and they put you at the end of the table. You could hear that they'd all stopped eating.
clare: Is that all of it?
you: I think so.
clare: There aren't any people in it.
? She's got a way of putting her finger on things.
+ "They don't do what they're told." {P}
  clare: No.
  you: The water does. And the fire does.
  = She said that there weren't any people in it. He told her that he was waiting for one who was fit to go in with the others.
+ "I'll see if I can find a good one." {S}
  = Sister Clare told him that he'd left out the people. He said that it was difficult to know where to start.
+ "There's going to be." {C rec}
  You hadn't known that until you said it.
  = She told him that there weren't any people in it. And it was about a month later that he put some in.
.
@bg assisi2
@at palace
@mus quarrel
@amb crowd
Because they were fighting, up there. The bishop and the mayor. It was your own Bishop Guido. He had excommunicated the mayor. And so the mayor had it cried through the streets that nobody was to sell the bishop anything, or buy anything from him. It had been going on for months. And everybody had taken sides, and nobody had done anything about it.
@note quarrel
you*: It's a great shame on us, that the bishop and the mayor hate each other like that, and nobody even tries to make peace between them. {{mir101}}
So you did another verse. It took you about a minute.
@foot perdonano
you*: Be praised, my Lord, for the people who forgive, for love of you, and who put up with sickness and trouble. They're happy if they bear it in peace. Because you, Most High, are going to give them a crown. {{cant8}}
@lauda perdono
And you sent one of them to the mayor, to ask him to come to the bishop's yard, and bring everybody. And you sent two others to go and sing it.
@bg assisi2
@mus canticle
?# mayor|In the bishop's yard|It was the same yard. You weren't there, you were on your back in a hut. They sang it, all the way through. What happened?
+ The bishop said that it didn't scan {no}
  It doesn't.
+ The mayor got up, and folded his hands, and began to cry {ok}
  He'd been a friend of yours since the beginning. He stood up as you do for the Gospel.
+ They both went home {no}
  They'd been doing that for months.
+ There was a fight {no}
  Everybody had rather been hoping for one.
.
~* I'll tell you the truth. I'd forgive a man who had killed my own brother, or my son. {{mir101b}}
And he went down on his knees in front of the bishop.
guido*: My office requires me to be humble. And I've got a bad temper by nature. You'll have to forgive me. {{mir101}}
And they kissed each other. And somebody started it up again from the beginning, and this time the whole yard sang.
@note reconciled
@bg angels
@at rieti
@mus lute
@amb crickets
They took you to Rieti, to the doctor. The Pope was there, and all the best doctors were there too. And you were lying awake, and you wanted some music. You asked one of them, he used to play the lute, before. You asked him if he could borrow one.
?# lute|At Rieti|He blushed. You could hear it. What did he say?
+ That he'd forgotten how {no}
  You don't forget.
+ That people would be shocked {ok}
  He was afraid that they'd think he'd gone back to his old ways. So you told him not to bother.
+ That it was the middle of the night {no}
  It was. That was why you wanted it.
+ That he'd do it for money {no}
  He had been a professional. But no.
.
And the next night you were awake again. And there was somebody under the window, with a lute. And it went away, down the street, and it came back. It was better than anyone that you ever paid for.
~* You see, Brother, I couldn't hear it from a man, and the Lord, who comforts the sad, has never left me without comfort. And I've been given something much better to listen to. {{2cel126}}
@note lute
@bg fire
@at fontecolombo
@mus ordeal
@amb fire
And then there was the iron.
It was Elias who'd made you promise. And the cardinal. They meant it so kindly. He was going to burn you, from the ear to the eyebrow, and open up the veins. And it was going to stop the water getting into your eyes.
@note cautery
You heard him put it in the fire. You could hear it start to tick.
And you were frightened. You want to have that in as well.
@foot ignis
you*: Brother Fire, the Most High made you strong, and beautiful, and useful, and everybody else envies you. Be kind to me now. Be courteous. I've always loved you, in the Lord. {{2cel166}}
you*: And I'm asking the great Lord who made you to cool you down a little, so that I can bear it, if you burn me gently. {{2cel166}}
You made the sign of the cross over it. And you heard them all get up, your brothers, and run out of the room.
@sfx hiss
@fx shake
@pause 700
?# burned|At Fonte Colombo|They came back in when it was over. They could hardly look. What did you tell them?
+ That it had been agony {no}
  They'd have felt better, perhaps.
+ That they were cowards, and you hadn't felt it {ok}
  Yes. "You cowards! You've got so little faith! Why did you run away?"
+ That you forgave the doctor {no}
  He was trembling. You patted him.
+ Nothing. You'd fainted {no}
  He'd been expecting you to.
.
you*: I'm telling you the truth. I didn't feel the fire, and I had no pain at all. {{2cel166b}}
you*: And if it isn't cooked enough, put it back in. {{2cel166b}}
And it didn't do any good. Another one said that it was all wrong, and he pierced both your ears with a red-hot needle. And that didn't either.
@note notcooked
? That was Brother Fire. You'd put him in the song, and then you had to meet him.
+ "He was very civil." {S}
  = I was one of the ones who ran. He told us that Brother Fire had been extremely polite, and that it was more than he could say for us.
+ "I'd have let him have it in any case." {P}
  Your other tunic caught fire once, and you were cross with the one who put it out. "Don't hurt Brother Fire," you said.
  = A fire took hold of his clothes once, and he wouldn't let us put it out. He said that we shouldn't take away what it was eating.
+ "You can talk to anything, if you've been kind to it first." {C rec}
  = He talked to the fire as if it was a knight, and asked it for its courtesy. And I've thought since that nobody had ever asked it before.
.
@bg weary
@at siena
@mus lamp
@amb off
They moved you about. It was Siena, in the spring, and you brought up so much blood that they thought you were going then. And somebody asked you whether you thought that your body had done its duty by you.
You thought about that for a good time.
you*: I can say for him, my son, that he's always done as he was told. He never spared himself. There was never any work that he ran away from. He and I have always got on very well about that. {{2cel211}}
~* Then where are your manners, Father? Is that how you treat a faithful friend? When he was well, he carried you everywhere. Who's looking after him now? {{2cel211b}}
It was true. And you'd never once said thank you to him.
you*: Be happy, Brother Body, and forgive me. From now on I'll gladly do what you want. {{2cel211}}
@note brotherass
? It was rather late. You'd starved him, and beaten him, and rolled him in the snow. And he'd carried you to Egypt.
+ "What would you like?" {C rec}
  He wanted parsley. Nobody could find any. It was the middle of the night.
  = He begged his own body's pardon. He told me that he'd sinned a great deal against Brother Ass.
+ "I'm sorry about the ditches." {S}
  = He apologised to Brother Ass for the ditches, and the rosebushes, and the sea. He said that Brother Ass had been very decent about it.
+ "I thought that you were mine." {P}
  And he wasn't. He'd been lent to you. You ought to have taken better care of him.
  = He told me that he had been careful with everything that he was ever lent, except one.
.
And then they brought you home, a little at a time, with the soldiers. And it was September. And somebody had a feather pillow ready.
You'd been lying there, and listening to them all whispering. And you sat up.
@foot incipiamus
you*: Brothers, let's begin to serve the Lord God. Because up to now we've hardly done anything. {{1cel103}}
@note begin
@fx black
@bg cross
@at portiuncula
@mus portiuncula
@amb crickets
leo: And that's the whole of it.
you: No. There's a verse missing.
@fx black
@ch c19|XIX|Sister Death|The Portiuncula, 1 to 3 October 1226
@francis sick
@at portiuncula
@bg hut
@mus portiuncula
@amb birds
It's Thursday. Leo's read it all through to you, and he only cried twice. And you've put in some more. You told them to respect priests, even the bad ones, because of what they've got in their hands. You told them that you've always worked with your own, and that you want them to. And you told them not to go asking the Pope for privileges.
@note testament
=* And I worked with my hands, and I want to work. And I want all the other brothers to work, at something honest. And the ones who don't know how should learn. {{test20}}
elias: It can't be a Rule, Father. There's already a Rule.
you*: It isn't another Rule. It's a reminder, and a warning, and it's my testament. I'm making it for you, my blessed brothers, little Brother Francis. {{test34}}
He's going to have trouble with it. You can hear him seeing how much.
@bg refectory
@mus clare
Clare has sent somebody. She's too ill to come. She's been crying for days.
you: Have you got the pen?
You send her a blessing, in writing. And you tell the brother who's taking it to say that she isn't to be sad. She's going to see you again, and all the sisters are, before they die. You don't tell him how.
@note promise
@bg rome
@at portiuncula
@mus jacoba
@amb crowd
And you want to see Jacoba.
@note jacoba
She's a Roman. Her husband had half of the Forum. He died when she was young, and left her with two boys, and she's been feeding you all ever since. You gave her a lamb once, and it goes to church with her. It butts her, if she's late getting up. You call her Brother Jacoba, because there's a rule about women.
you*: You know how fond she is of me. She'll be upset, if I go and nobody has told her. Write to her, and ask her to come quickly. And she's to bring some cloth for a tunic, the kind that's the colour of ashes, and candles. And some of those sweets that she used to make me, when I was ill in Rome. {{mir112}}
Almonds, and sugar, and something else. They call them mostaccioli. Leo's writing it all down. He spells it three different ways.
?# door|At the Little Portion|He'd got it written, and they'd found a brother to take it, and he was just going out. What happened?
+ There was a noise of horses at the gate {ok}
  It was her. She was already here.
+ It began to rain {no}
  It was lovely weather.
+ You changed your mind {no}
  About the sweets? No.
+ Elias said that it wasn't suitable {no}
  He was just about to.
.
@sfx hooves
leo: It's her! It's Lady Jacoba! And both her sons, and there's a whole crowd!
elias: We can't let a woman in here. It's in the constitutions.
you*: We don't have to keep the rule for her. It's her faith that has brought her all this way. She can come in. {{3cel37}}
@bg hut
@mus jacoba
@amb off
jacoba: I was praying, and somebody said to me, go to Assisi, and be quick, or you'll be too late. And take this, and this, and this.
She'd brought the cloth. She'd brought the candles. There was incense. And she'd been up half the night, with an apron on, in the biggest kitchen in Rome.
@note cakes
? She's put one in your hand. You can smell it.
+ Eat it. {C rec}
  You had a little bit. You couldn't manage any more than that. You told her that it was perfect. And you asked her to give some to Bernard, because he'd like it.
  = He had a little of what she had made. It was very nearly the last thing that he ate. Brother Bernard had the rest, and he cried all over it.
+ Give it to somebody. {P}
  Leo got it. He said that he couldn't possibly. He'd got sugar in his beard for the rest of the day.
  @give cake
  = She came a hundred miles with it, and he gave it to me. I ate it. I couldn't think what else to do.
+ "You've put cinnamon in." {S}
  jacoba: I have not.
  you: You have. You did it in Rome, as well.
  = They had an argument about cinnamon. He was going to die on the Saturday. I thought that it was the most wonderful conversation I'd ever heard.
.
@bg cross
@mus lamp
@amb crickets
It's Friday. You've asked them to take you off the bed.
you: On the ground. And take this off me.
leo: Father, it's cold.
you: I came in without one.
So they've laid you on the bare earth. You've got one hand over your side, so that they won't see. It's the last thing that you've got to hide. And it's very quiet. You can feel the cold coming up out of the ground. It doesn't feel unfriendly.
@give habit
@note ground
@foot feci
you*: I've done what was mine to do. May Christ teach you what's yours. {{2cel214}}
They're all crying. And then you can hear somebody running. It's your guardian. He's the brother that you have to obey. He's been to fetch something.
~* I'm lending you this tunic, and these breeches, and the cap. You aren't to think that they're yours. And I forbid you to give them to anybody. {{2cel215}}
@note lent
? You could have kissed him. He'd understood. There wasn't another man in the world who'd have thought of it.
+ "Lent?" {P rec}
  ~ Lent, Father.
  You'd done it. You'd kept faith with her, right up to the end. Everything that you had on belonged to somebody else.
  = He died in borrowed clothes. He was so happy about it that he put up his hands, to heaven, and thanked God that he'd been able to come to him free.
+ "You'd better have it back by Sunday." {S}
  ~ Whenever you've finished with it.
  = The guardian lent him a tunic to die in. He promised that he wouldn't wear it out.
+ "Who's going without it?" {C}
  Nobody would say. But you could hear somebody's teeth, over by the door.
  = He asked whose it was. We told him that it was a spare one. It was the first lie that I had told him in sixteen years.
.
@bg deathbed
@mus lamp
@amb crickets
It's getting to be evening. You want to see them all. That's how you put it. So they come in, a few at a time, and kneel down, and you put your hand on each of them.
You've got Bernard here. And Giles has come, he walked. There's Angelo, and Rufino, and Masseo, and he's got to bend nearly double. You feel for the head, and you say the name. You've never got one wrong.
elias: It's me, Father.
you: Who's me?
elias*: It's Elias. {{1cel108a}}
you*: I bless you, my son, in all things, and through all things. The Most High has made my sons many, in your hands. I bless you as much as I can, and more than I can. {{1cel108}}
@note blesselias
? He isn't easy to love. He lost your Rule, and he's going to build you something enormous. And he has hardly slept for a year, looking after you.
+ "Thank you for the roof." {S}
  elias: Which roof?
  you: The next one.
  = He blessed Brother Elias. He told him that he was very grateful to him, and that he wasn't to go mad.
+ "Be good to them." {C rec}
  You can feel him nod. His head's shaking. You've never known him cry before, and he does it as if it was against the regulations.
  = He told Brother Elias to be good to us. I've tried to remember that he was the one who was blessed with the right hand.
+ "You've got so much to carry." {P}
  And you've got nothing. You'd help him with it, if he would only put some of it down.
  = He was sorrier for Brother Elias than he was for anybody. He said that he had never met a man with so much luggage.
.
And then you ask for some bread. You can't eat it. But you bless it, and break it up, and there's a bit for everybody. You thought that it was Thursday. They don't tell you.
@note bread
@bg title
@at portiuncula
@mus canticle
@amb birds
And it's Saturday. It's the third of October. There's sun coming in at the door, you can feel it. It's on your feet.
you: Leo. And Angelo. Have you got your voices?
leo: Yes, Father.
you: There's another verse.
You'd known that there would be. You've been looking for it ever since the doctor told you. You've had all of them, all round the house, the whole family. And somebody has been standing outside the gate this whole time, very patiently, in case you wanted her.
@bg stars
@mus sister
@foot morte
you*: Be praised, my Lord, for our sister, the death of the body. Nobody living can get away from her. {{cant9}}
@lauda morte
you*: It's bad for the ones who die in mortal sin. But they're happy, the ones that she finds doing what you want, because the second death isn't going to hurt them. {{cant9}}
@note sistermorte
And they sing it. They've got it straight off. It goes perfectly well with the rest.
@bg transit
@mus voce
@amb off
And when it's nearly dark you ask somebody to read you the Gospel. "Before the feast of the Passover." He hadn't said which one he wanted, he just opened the book, and that was where it was.
@note gospel
And then you start on a psalm. You haven't got much voice. It's the hundred and forty-first.
@foot voce
you*: With my voice I've cried to the Lord. With my voice I've prayed to the Lord. {{ps141}}
They all take it up, very quietly.
you*: Bring my soul out of prison, so that I can thank your name. {{ps141}}
It's gone dark. Or else they've put the lamp out.
@bg maidens
@mus ladies
@amb birds
@hide all
It's a road. It's in the plain. It's early in the morning, and there's a mist, and you can see it. You can see it perfectly well.
There's the river. And the vines are out, and there's a hill, and it's exactly the colour that it always was. And there's a bird going up, singing, as if somebody had thrown it.
And there are three women standing at the side of the road. They're all alike. They're all the same height, and they have the same face. And you've got nothing at all on your feet.
@if top=P
And it's the one in the middle who comes up to you first. Her dress is all patches. You know every one of them. You could tell her where they came from.
~ You're late.
you: I got held up. People kept giving me things.
She looks at your hands. She turns them over. There's nothing in them but the holes, and the light's coming through.
~ Is that everything?
you: That's everything. The tunic was only lent.
~ Then come in.
@end
@if top=S
And it's the smallest one who comes up to you first. She looks about six. She's got straw in her hair, and she's trying not to laugh.
~ What did you do with your hat?
you: I gave it to somebody.
~ And your coat?
you: I gave that to him too.
~ You do know that you've got mud on your nose?
And you put up your hand to feel. And you find that you're laughing, both of you, you can't stop. You haven't laughed like that since the cellar, and it doesn't hurt you anywhere.
~ Come on. They've been waiting for you to come and start the singing.
@end
@if top=C
And it's the tallest one who comes up to you first. And then you see that she isn't tall, it's only how she's standing. She puts both of her arms round you. She smells of lime trees, and of something else.
~ Do you know who I am?
You do. You'd know her anywhere. You got down off a horse for her, once.
you: I didn't know that it was you. I'm so sorry. I was nearly sick.
~ I know you were. You got down, though.
And she kisses you, very carefully, on the mouth.
~ There's somebody who wants to see you. He's been looking at you since you came in.
@end
And they stand aside, and behind them there's a door. It's only a small one. There's a hole in the roof.
And his arms are out.
@bg icon
@mus sister
@pause 1400
@foot iusti
~* The just are waiting for me, until you reward me. {{ps141b}}
@fx white1
@fx white2
@fx white3
@ch epi||Larks|Assisi, 1226, and afterwards
@francis none
@at assisi
@bg dead
@mus sister
@amb larks
@fx clear
It was about an hour after sunset. And there was a great noise on the roof.
It was larks. Larks don't fly at night. They like the light, and they go to bed when it goes. And there was a whole flock of them over the hut, hundreds, going round and round in the dark, and singing.
@note larks
Leo had put the pen down. He had still got the board on his knees.
leo: He always liked those. He said that they'd got hoods, like us. And that they were the same colour as the earth.
And nobody had to hide anything any more. They got a lamp. And they looked at his hands, and they looked at his side, and it was like a rose. He'd been a small dark man, and worn out. And he was as white as a child.
@bg jacoba
@mus jacoba
@amb off
Elias sent for Jacoba. He took her in by herself. And he picked up the body, and put it in her arms.
elias*: There. You loved him when he was alive. Hold him now. {{3cel39}}
He wasn't such a dry stick as they say.
@note elias2
She'd brought everything for the funeral. She had just thought that she was bringing some cloth.
@bg translation
@at sandamiano
@mus paradisum
@amb crowd
@sfx bell
And in the morning the whole town came down with branches and candles, and took him up the hill. They were very happy, and they were watching the road from Perugia. And they went a bit out of the way, and stopped at San Damiano.
There was a little window there, with an iron grating, where the sisters had Communion. They took the grating off. And the brothers lifted him up, and held him in their arms, at the window, for as long as she wanted.
@note window
clare: You said that I'd see you.
He had said so. He hadn't said how.
@if top=P
She looked at the tunic. It was patched, and it wasn't his. "Whose is that?" she said. And when they told her she smiled, for the first time in a week. She had twenty-seven years more of it to go. The popes came, one after another, and tried to give her an income, and she saw them all off. She got it in writing in the end, with a seal on it, that nobody could ever make her own anything. It came two days before she died. They found it sewn into her dress.
@end
@if top=S
She tried to get one of the nails out. It was for a keepsake. She took hold of it, and pulled, and it wouldn't come. Of course it wouldn't, it was him. And she began to laugh, and she put her veil over her mouth. And then she wept. "I did tell you that you'd cut it crooked," she said.
@end
@if top=C
She kissed his hands. She kissed both of them, on the palms. And then all of the sisters did, one after another, through the window, there were fifty of them, and nobody told them to hurry. It was getting quite late. And Leo was holding the head, and he could feel his arms beginning to go, and he thought, I don't mind if this takes all day.
@end
@note clare2
@bg basilica
@at assisi
@mus basilica
@amb off
And they made him a saint. It took less than two years. It was Hugolin who did it, he was Pope by then. He came to Assisi himself, and he couldn't get through the speech. And Brother Thomas had been told to write the Life.
@note canonised
And on the day after that Elias laid the first stone.
It was on the hill outside the gate where they used to hang people. They'd called it the Hill of Hell. And he built a church there, and then he built another church on top of it. It's the most beautiful thing in Italy. They got Cimabue, and Giotto. It's blue, and gold, from top to bottom, and the whole of it's about a man who didn't want there to be a roof.
@note basilicanote
You can laugh, if you like. Leo did, in the end.
He didn't at the time. They'd put out a big marble bowl, in front, for people to throw money in. And Leo went down there one night with a hammer.
@note bowl
@sfx thud
Elias had him whipped for it, and run out of the town. He was quite an old man before he would talk about it, and then he'd show you how he had swung it.
@bg blechen
@mus brothers
@amb birds
They didn't keep to it, of course. What he'd left them. It was only four years before the Pope said that the Testament wasn't binding. They've argued about it ever since. They've split up over it. There've been brothers who were burned for it, and brothers who did the burning. And there are always some, in every century, who read it, and look down at their feet.
@note quoelongati
@bg chartula
@at assisi
@mus letter
And Leo lived to be very old. He was the last one left, nearly. He wrote it all down, on bits of parchment, in rolls, and he gave them to Clare's nuns to look after, because he didn't trust anybody else. And he kept the other thing inside his habit, on the left, folded in four. He had it for forty-seven years.
@note leo2
He'd written on it himself, in red, in the gaps, in his small tidy hand. So that people would know what it was. "Blessed Francis wrote this blessing with his own hand, for me, Brother Leo."
@note rubric
It's still there. You can go and see it. You can see where it was folded.
@bg douffet
@at assisi
@mus basilica
@amb off
And nobody knew where he was. That was Elias's doing. They'd moved him into the new church, in 1230, and there was going to be a procession. And then there was some sort of scuffle, and a door was shut. And when they opened it he was buried, and nobody was allowed to say where. It was in case of Perugia.
@note hidden
There were stories. They said that he was standing up, down there, in the dark, with his eyes open.
It was December, in 1818. They'd been digging for fifty-two nights, in secret. And they got down through the rock, and there was an iron grating, and a stone box. And there he was. He'd got a stone for a pillow. And there were some silver coins in there with him, that somebody had thrown in.
@note found
He wouldn't have liked the coins.
@bg assisi2
@at assisi
@mus canticle
@amb birds
It was eight hundred years in October of 2026. They took him out, that spring, and put him in front of the altar, in a glass box, for a month. He's very small. People had come from everywhere, and they went past, and they didn't say anything. Most of them had taken their hats off.
@note eight
They've made it a holiday, in Italy. Your father would be able to shut the shop.
@bg glory
@mus lasst
@amb birds
He'd given it all away. There'd been a purse, and a suit of armour, and a horse, and a father. And his shoes, and a shed, and five thousand brothers, and the sun. He'd got rid of every single thing that anybody ever gave him, and he died in somebody else's shirt.
And you can't go anywhere without it. There's a crib in the window. There's a bird bath. There's somebody, who's never heard of him, who has just stopped the car to move a tortoise.
@if top=P
And there are still people who go and live in a shed. They get up one morning, and look round at it all, and they can't see where the price is. They're never quite able to explain it. They say that it was like putting down something heavy.
@end
@if top=S
And there are still people who talk to the cat, and say good morning to the sun, and laugh in church. They've no idea where they got it. It isn't very dignified. He'd have known them at once.
@end
@if top=C
And there are still people who see something coming towards them, along the road, that they'd give anything not to have to look at. And they stop the horse. And they get down.
@end
@note today
@bg title
@mus lasst
@amb larks
@foot benedictio
=* And whoever keeps to this, let him be filled in heaven with the blessing of the most high Father, and on earth with the blessing of his beloved Son. And I, little Brother Francis, your servant, as much as I can, confirm to you, inside and out, this most holy blessing. {{test40}}
leo: Amen.
@fin
`;
// Historical notes: [title, chapter, text, sources]. The sources are short codes, and the list of them is in politics.js
window.NOTES = {
  guards: ['The guards', 'pro', 'It happened. A saint\'s body brought pilgrims, and pilgrims brought money, and the towns of Umbria were afraid of losing him to each other. When he was brought home ill in 1226 the people of Assisi sent armed men to fetch him by a roundabout road, so as to keep clear of Perugia. They put a guard on the bishop\'s palace at night.', ['as:96', 'as:99', 'c2:77']],
  leo: ['Brother Leo', 'pro', 'He was a priest from Assisi, and joined in about 1210. He was Francis\'s secretary and confessor, and was with him on La Verna. Francis called him pecorella di Dio, "little sheep of God". His own memories are the main source for the last years. That he wrote the Testament down is a guess. Nobody says who held the pen.', ['bo:XI.9', 'c2:49']],
  doctor: ['Good John', 'pro', 'He was a friend, and a doctor from Arezzo. Francis wouldn\'t call anybody "good", because of the Gospel: "Nobody is good but God alone." So he had another name for him. The Mirror of Perfection doesn\'t explain it, but the manuscripts at Assisi do. The two dates are in both.', ['mi:122', 'as:100']],
  elias: ['Brother Elias', 'pro', 'He had been a mattress maker and a schoolteacher, and he was the best organiser that the Order ever had. He led it from 1221 to 1227, and again from 1232 to 1239. Then he was deposed, went over to the Emperor, and was excommunicated. He was reconciled on his deathbed. The early sources are kind about him, and the later ones are not.', ['c1:95', 'c1:108', 'ce:Elias of Cortona']],
  blessing: ['The blessing of Assisi', 'pro', 'They stopped at the leper hospital, and he asked to be turned towards the town. The words here are shortened from the Mirror of Perfection. The picture is by Léon Bénouville, and shows exactly this. The place is still called the Casa Gualdi.', ['mi:124', 'as:5']],
  born: ['John', 'c1', 'He was born in 1181 or 1182. His mother was called Pica, and his father was Pietro di Bernardone, a cloth merchant. It was Pica who had him christened John, while his father was away in France. That he was born in a stable, like Christ, is a story from the fourteenth century. The painting shows it, and so does the note on the wall at Assisi.', ['c2:3', 'so:2']],
  francesco: ['Francesco', 'c1', 'Francesco means "French", or "the Frenchman". It was very rare as a name. People have thought since then that it was a compliment to Pica, who may have come from Provence, or to the trade. Whatever it was, about a third of the Christian world has an uncle called after that business trip.', ['so:2', 'c2:3']],
  school: ['What he knew', 'c1', 'He learned to read from the priests of San Giorgio. He could write Latin, badly. Two pieces of parchment in his own hand still exist, and there are mistakes in both. He called himself ignorant and an idiot, which in his Latin meant a man without schooling.', ['c1:23', 'te:19']],
  feasts: ['The king of the feasts', 'c1', 'The young men of Italian towns had dining clubs, called tripudianti, with a king and a sceptre. The Three Companions say that he spent so much on them that his parents told him he was behaving like a prince\'s son, not theirs. They let him, because they loved him.', ['so:2', 'c1:2']],
  celano: ['Brother Thomas', 'c1', 'Thomas of Celano joined in about 1215. He wrote the first Life in 1228, by order of the Pope, and a second in 1247, from what the companions sent in. He was there for some of it. He may have written the Dies irae as well.', ['c1:56', 'ce:Thomas of Celano']],
  pica: ['What his mother said', 'c1', 'Celano puts it in his second Life: "What do you think this son of mine will turn out to be? You shall know that by merit he shall be a son of God." It sounds like something that was remembered afterwards. The Three Companions have it too.', ['c2:3', 'so:2']],
  simple: ['The man with the cloak', 'c1', 'It is in Saint Bonaventure\'s Life, which was written in 1260 to 1263, and not in the earlier ones. Giotto\'s workshop painted it first in the series at Assisi. The choices here are invented.', ['bo:I.1']],
  beggar: ['The beggar in the shop', 'c1', 'All the early Lives have it. Celano says that it was against his usual manners, because he was very polite. The green cloth, the lady, and the emeralds are made up.', ['c1:17', 'so:3', 'bo:I.1']],
  rocca: ['The Rocca', 'c2', 'In the spring of 1198 the people of Assisi pulled down the castle where the Emperor\'s governor, Conrad of Urslingen, had lived. Then they attacked the nobles. It is only likely, and not recorded, that Francis took part. He was sixteen, and it would be strange if he hadn\'t. The castle that you see there now is from the fourteenth century.', ['cu']],
  collestrada: ['Collestrada', 'c2', 'It was fought in November 1202, near the bridge of San Giovanni over the Tiber. Assisi was badly beaten. A poem about it from Perugia enjoys every detail. The boy with the hat is invented, and so is the man with the yellow beard.', ['so:4', 'cu']],
  prison: ['A year in Perugia', 'c2', 'He was put in with the knights, because of how he lived. Where the prison was isn\'t known. He was let out in 1203, either because he was ill or because peace was made.', ['so:4', 'c2:4']],
  adorabor: ['"I\'m going to be honoured"', 'c2', 'In Celano it is "adhuc sanctus adorabor per saeculum totum", and he adds, "And so it is. Everything that he said has been fulfilled." The Three Companions give it slightly differently. They don\'t say what the others answered.', ['c2:4', 'so:4']],
  bitter: ['The one in the corner', 'c2', 'Celano mentions him. He was a proud knight, whom nobody could stand, and the rest avoided him. Francis put up with him, and got the others to make it up.', ['c2:4', 'so:4']],
  valley: ['The valley', 'c2', 'It is one of the strangest things in Celano, and nobody would have made it up. He got better, went out on a stick to look at the fields, and felt nothing. Chesterton and others have thought that it was the real beginning. The Canticle, twenty-one years later, is made of the same things.', ['c1:3']],
  walter: ['Walter of Brienne', 'c3', 'He was a French knight who was fighting in the south for Pope Innocent, and for his own wife\'s claim to Taranto. He was killed in June 1205. If Francis had gone on he would have got there just in time for that.', ['c1:4', 'so:5', 'cu']],
  knight: ['The poor knight', 'c3', 'Celano compares it with Saint Martin, who cut his cloak in half, and says that Francis did better, because he gave the whole. His father\'s reaction is invented, but the sources do say how much had been spent.', ['c2:5', 'so:6']],
  armsdream: ['The palace full of arms', 'c3', 'In the first Life it is his father\'s house, and in the second it is a splendid palace with a beautiful bride in it. He took it to mean that he would be a great prince. The fresco has been said to be by Giotto since the fourteenth century, and people are still arguing about it.', ['c1:5', 'c2:6', 'so:5']],
  servant: ['At Spoleto', 'c3', 'The question is the same in all the sources: "Who can do better for you, the lord or the servant?" His answer is Saint Paul\'s, on the road to Damascus. He was half asleep. He rode home the next morning.', ['c2:6', 'so:6', 'bo:I.3']],
  sweetness: ['In the street', 'c3', 'The Three Companions tell this best. He said afterwards that if he had been cut to pieces at that moment he couldn\'t have moved from the spot. It seems to have been in the summer of 1205.', ['so:7', 'c2:7']],
  bride: ['The bride', 'c3', 'Celano says that the bride was "the true religion that he embraced". By the next century everybody knew that she was Lady Poverty. Dante tells it as a wedding in Paradiso XI. The bare feet are the game\'s.', ['c1:7', 'so:7', 'pa']],
  cave: ['The cave', 'c4', 'There was a friend, of his own age, whom he used to take along. Celano doesn\'t name him, and nobody knows who he was. He told him that he had found a treasure. The half an apple is invented.', ['c1:6', 'so:12']],
  hump: ['The old woman', 'c4', 'The Three Companions say that the devil threatened to make him as crooked as her if he went on. He took no notice. Then he was told that what had been sweet to him would become bitter, and the other way round.', ['so:12', 'c2:9']],
  rome: ['On the steps', 'c4', 'He was so ashamed for Saint Peter at the small offerings that he threw in a handful of money. Then he changed clothes with a beggar, and begged, in French. All of the early sources say that he spoke French when he was happy.', ['c2:8', 'so:10']],
  lepers: ['Lepers', 'c4', 'There were several leper houses near Assisi. The nearest was San Salvatore, on the plain between the town and the Portiuncula. Lepers had to live outside, and wear a grey cloak, and carry a clapper. In many places the burial service was read over them when they were sent away.', ['so:11', 'cu']],
  kiss: ['The kiss', 'c4', 'He put it first, when he told his own story. It is how the Testament starts. He doesn\'t mention the crucifix there, or his father, or the Pope\'s dream. He says that he had been in his sins, and that the Lord led him among the lepers.', ['te:1', 'so:11', 'c2:9']],
  vanished: ['He looked round', 'c4', 'That the leper disappeared is in Celano\'s second Life, and in Bonaventure. It isn\'t in the Three Companions, or in the Testament. They only say that he went to the leper house a few days later, with money, and kissed all their hands.', ['c2:9', 'bo:I.5', 'so:11']],
  icon: ['The crucifix of San Damiano', 'c5', 'It was painted in Umbria in about 1100, in the Syrian style, on linen glued to walnut. The figures round him are Mary, John, Mary Magdalene, Mary of Clopas and the centurion. The Poor Clares took it with them when they moved into the town in 1257. It hangs in Santa Chiara now.', ['ce:St. Francis of Assisi']],
  oratio: ['The prayer', 'c5', 'It is the earliest thing of his that we have. He said it in Italian, and the Latin is a translation. Several old manuscripts say that it was what he prayed in front of the crucifix.', ['wr']],
  vade: ['"Repair my house"', 'c5', 'The speaking crucifix is in the Three Companions, and in Celano\'s second Life, but not in his first. Francis never mentioned it in writing. He did take it literally, and for about two years he was a builder. Benedict XVI said that the ruined church stood for the state of the whole Church at the time.', ['c2:10', 'so:13', 'b16']],
  foligno: ['Foligno', 'c5', 'It had one of the biggest markets in the valley. He sold the cloth, and then the horse, and walked back. It is ten miles.', ['c1:8', 'so:16']],
  gold: ['The gold on the windowsill', 'c5', 'Celano says that he threw it into the window, "and cared no more for it than for dust". The priest was afraid of his family, and didn\'t believe him, because he had seen him only the other day, living riotously.', ['c1:9', 'so:16']],
  pit: ['The hole', 'c5', 'He hid there for a month. Celano says that he hardly dared to come out, even when he had to, and that one person knew, and brought him food. Then, in the dark, he was filled with a joy that he had never felt before, and he climbed out.', ['c1:10', 'so:16']],
  wolffather: ['"Like a wolf"', 'c5', '"He rushed on him like a wolf on a sheep," says Celano, and dragged him home, and shut him up in the dark for several days. All the sources are hard on Pietro. He had lost a great deal of cloth, and his son. That he was crying is invented.', ['c1:12', 'so:17']],
  mother: ['His mother let him go', 'c5', 'She waited until her husband was away. Then she tried to persuade him, and when she saw that it was no use she broke the chains. When Pietro came home he turned on her. We don\'t hear of her again.', ['c1:13', 'so:18']],
  court: ['The court', 'c6', 'Pietro went to the consuls. Francis answered that he was free of them, as a servant of God, and the consuls were glad to leave it to the bishop. He was wearing blue, according to the man who painted it.', ['so:19', 'c1:14']],
  guido: ['Bishop Guido', 'c6', 'Guido was Bishop of Assisi from about 1204, and he is usually taken to be the same one in all the stories. He owned half the town, and he went to law about the rest. Pope Innocent had to write to him about it. He looked after Francis from the beginning to the end.', ['so:20', 'so:35', 'mi:101']],
  naked: ['Naked', 'c6', 'He went into a room in the bishop\'s house, and came out without anything on. Celano says "not even keeping his breeches". Underneath they had found a hair shirt. It was in the early months of 1206, and there was snow.', ['so:20', 'c1:15', 'c2:12']],
  pater: ['"Our Father"', 'c6', 'The speech is in the second Life, and in the Three Companions. The bishop\'s lawyers may have noticed that it was also a legal act. He gave up his inheritance, in front of witnesses.', ['c2:12', 'so:20']],
  mantle: ['The bishop\'s cloak', 'c6', 'He covered him with it himself. Celano says that the bishop understood that there was something behind it. People have taken it since to mean that the Church had taken him in. It was also very cold.', ['c1:15', 'so:20']],
  robbers: ['The robbers', 'c6', 'They asked who he was, and he said, in a loud voice, "I am the herald of the great King." They threw him into a ditch full of snow. He waited until they had gone, jumped out, and went on singing.', ['c1:16', 'bo:II.5']],
  kitchen: ['In the kitchen', 'c6', 'The monks let him work there for a few days, in a shirt, and wouldn\'t give him anything to wear. The prior came to say that he was sorry, when Francis was famous. It was probably San Verecondo, near Gubbio. What Francis said to him isn\'t recorded, only that he was forgiven.', ['c1:16']],
  gubbio: ['The friend at Gubbio', 'c6', 'Celano says only that he got a tunic there from an old friend. Later tradition calls him Federico Spadalunga. There\'s a church of Saint Francis in Gubbio where his warehouse is supposed to have been.', ['c1:16', 'bo:II.6']],
  stones: ['The stones', 'c7', 'The Three Companions have the words. People thought that he was mad, they say, and some of them wept, because he had come so fast from so much pleasure to so much love of God.', ['so:21']],
  scraps: ['The bowl', 'c7', 'When he saw the mess in the bowl he was horrified. Then he began to eat, and it seemed to him that he had never enjoyed anything so much. He thanked God for turning what was bitter into sweet. The dog is invented.', ['so:22', 'c2:14']],
  curse: ['Pietro\'s curse', 'c7', 'He cursed him whenever he met him, because he was so ashamed of him, and so sorry. The beggar\'s name was Albert, and one of the sources gives it. Nobody says what happened to Pietro. There\'s no record that they were ever reconciled, or that they weren\'t.', ['so:23', 'c2:12']],
  angelo: ['His brother', 'c7', 'He had at least one brother, called Angelo, whose sons and grandsons are in the town records. The joke about the sweat is in Celano\'s second Life. So is the answer, which he gave in French.', ['c2:12', 'so:23']],
  prophecy: ['"There are going to be ladies"', 'c7', 'Saint Clare wrote it down in her own Testament, years later. He climbed on the wall, and called out in French to some poor people, "Come and help me, because there are going to be ladies here." He had no brothers yet, she says.', ['ct', 'so:24', 'c2:13']],
  portiuncula: ['The Little Portion', 'c7', 'The Portiuncula belonged to the Benedictines of Monte Subasio. It measures about 13 feet by 23. In the sixteenth century they put up an enormous basilica over it, and it stands in the middle of the floor, like something that somebody has left behind. The hay and the swallow\'s nest are invented.', ['c1:21', 'so:32', 'mi:55']],
  matthias: ['The day it was', 'c7', 'It is usually said to have been the feast of Saint Matthias, 24 February 1208, because the Gospel was read on that day. It is also read on Saint Luke\'s day, in October. Celano doesn\'t say.', ['c1:22', 'so:25']],
  volo: ['"That\'s what I want"', 'c7', 'The Latin has three steps: "Hoc est quod volo, hoc est quod quaero, hoc totis medullis cordis facere concupisco." This is what I want, this is what I\'m looking for, this is what I long to do with the whole marrow of my heart. Then he took his shoes off.', ['c1:22', 'so:25']],
  habit: ['The habit', 'c7', 'He made it in the shape of a cross, so as to drive off the devil, and very rough, and so poor that nobody would ever want it. Several old habits are kept as his, at Assisi, La Verna, Florence and Cortona. Some of them were tested in 2007. The one at Cortona is the right age.', ['c1:22']],
  peace: ['"The Lord give you peace"', 'c7', 'He said in the Testament that the Lord had shown him this greeting. In the early days people were surprised by it, and some of them were annoyed. It was something that only priests said.', ['te:23', 'c1:23', 'so:26']],
  bernard: ['Bernard of Quintavalle', 'c8', 'He was the first. He was rich, and may have been a lawyer, and was certainly careful. Francis called him his firstborn. He led the journey to Rome, and founded the house at Bologna. He died in about 1241.', ['c1:24', 'c2:15', 'so:27']],
  spying: ['Pretending to be asleep', 'c8', 'It is in the Little Flowers, where Francis says nothing but "My God, my God" until the morning. Later on people made it "My God, and my all", and that is the Franciscans\' motto. Celano says more quietly that Bernard had noticed him praying at night, and sleeping very little.', ['fi:2', 'c1:24']],
  book: ['The book', 'c8', 'There is a missal in Baltimore, in the Walters Art Museum, that was made for the church of San Nicolò in Assisi at about this time. All the three passages are in it. It may be the very one. It was April.', ['so:28', 'c2:15']],
  tres: ['Three times', 'c8', 'Matthew 19:21, Luke 9:3, and Matthew 16:24. Opening the Gospel at random was a common thing to do, though the Church frowned on it. The Three Companions say that he did it three times because he had a great devotion to the Trinity.', ['so:29', 'c2:15']],
  bernardgold: ['In the piazza', 'c8', 'It was 16 April 1208. Peter of Catanio gave his things away too, but there weren\'t so many. Four of the sources tell it, and the numbers of the poor go up each time.', ['so:29', 'c1:24']],
  sylvester: ['Sylvester', 'c8', 'He was a priest who had sold him stones. He went home with the money, and after some nights he was ashamed of himself, and had a dream about a dragon and a golden cross. He was the first priest in the Order.', ['so:30', 'c2:109', 'bo:III.5']],
  giles: ['Giles', 'c8', 'He came on Saint George\'s day, 23 April 1208. He was a farm worker, and he went on working for his keep wherever he was, in Rome, and at Jerusalem. His sayings were collected. He was called Blessed almost before he was dead. He said that he had died four times already.', ['gi', 'c1:25', 'so:32']],
  march: ['On the road', 'c8', 'The Three Companions have all of this: the hoods, and the dice, and the people who thought that they were wild men from the woods. They said that they were penitents, from the town of Assisi.', ['so:33', 'so:37', 'so:40']],
  poggio: ['Poggio Bustone', 'c8', 'Celano doesn\'t say where it was. Tradition puts it in a cave high above the village of Poggio Bustone, in the valley of Rieti. He was told for certain that all his sins had been forgiven. It was in about 1208.', ['c1:26']],
  primitive: ['The first Rule', 'c9', 'It hasn\'t survived. It was very short, and mostly made of sentences from the Gospel. He said himself that he had had it written down "in few words, and simply". The journey was in 1209, or perhaps in 1210.', ['c1:32', 'te:15', 'so:46']],
  innocent: ['Innocent III', 'c9', 'Lotario dei Conti di Segni was elected at thirty-seven. He was the most powerful Pope of the Middle Ages, and he knew very well that the Church was in trouble. He had already brought two groups of wandering preachers back into it.', ['c1:33', 'b16', 'ce:Pope Innocent III']],
  pigs: ['The pigs', 'c9', 'It is told by Roger of Wendover, and then by Matthew Paris, at Saint Albans, about twenty-five years later. None of the brothers mentions it. Bonaventure does say that the Pope sent him away the first time.', ['ma', 'bo:III.9']],
  cardinal: ['John of Saint Paul', 'c9', 'He was a Benedictine, a cardinal and a doctor, and a good man, and he was Bishop Guido\'s friend. He advised Francis to become a monk or a hermit. When he couldn\'t persuade him he spoke up for him.', ['so:47', 'c1:32']],
  cardinalspeech: ['The argument', 'c9', 'In Bonaventure it is John of Saint Paul who says it: if we refuse this, then we are saying that there is something in the Gospel that is impossible. The other cardinals had thought that the Rule was too hard for human strength.', ['bo:III.9', 'so:49']],
  parable: ['The woman in the desert', 'c9', 'He said that the Lord had given him the story when he was praying. It is in the second Life, the Three Companions and Bonaventure. Celano explains that the poor woman is Francis. An English preacher was telling it in 1219, when Francis was still alive.', ['c2:16', 'so:50', 'bo:III.10']],
  lateran: ['The dream', 'c9', 'The Lateran was the Pope\'s cathedral. It is in Celano\'s second Life. The same dream was told about Saint Dominic at about the same time. Benedict XVI noticed that it isn\'t the Pope who holds the church up in it, but somebody small, whom the Pope knows when he sees him.', ['c2:17', 'so:51', 'b16']],
  verbal: ['Nothing in writing', 'c9', 'Innocent approved the Rule by word of mouth, and it stayed like that for fourteen years. A Council in 1215 said that there weren\'t to be any new Rules. So it mattered a good deal that he had really said it.', ['so:51', 'c1:33']],
  tonsure: ['The haircut', 'c9', 'They were all given small tonsures, so that they could preach. They were to preach about being sorry, and not about doctrine. It was perhaps then that Francis was made a deacon.', ['bo:III.10', 'so:52']],
  orte: ['The man with the bread', 'c9', 'Celano says that it was in a deserted place on the way home, and that the man vanished. They stayed near Orte for about a fortnight.', ['c1:34']],
  perugiapope: ['Perugia, July 1216', 'c9', 'Innocent died there on 16 July. Jacques de Vitry got there the next day, and he found that thieves had stripped the body in the night. He wrote it in a letter, and said how short and empty the glory of this world is. Thomas of Eccleston says that Francis was in Perugia when the Pope died. That he covered him is the game\'s idea.', ['vi', 'th']],
  rivotorto: ['Rivotorto', 'c10', 'It means "the twisted stream". They were there for about two years, or for some months, in 1209 and 1210. Celano says that it was so cramped that they could hardly sit down, and that he wrote their names on the beams.', ['c1:42', 'c1:44', 'so:55']],
  chariot: ['The chariot', 'c10', 'The painting is of something else that happened here. He was away, praying in the town, and at midnight a fiery chariot came in at the door of the shed and went round it three times, with something like the sun on it. They took it that it was his soul, come to see how they were.', ['c1:47', 'bo:IV.4']],
  hungry: ['The hungry brother', 'c10', 'The Mirror says that it was at Rivotorto, when they were all still new. Francis ate with him, so that he wouldn\'t be ashamed. Then he told them not to go further than they could, and said that the Lord wants mercy and not sacrifice.', ['c2:22', 'mi:27', 'as:50']],
  otto: ['The Emperor', 'c10', 'Otto IV passed by in September 1209, on his way to be crowned at Rome. By the end of 1210 he had been excommunicated.', ['c1:43']],
  donkey: ['The donkey', 'c10', 'Celano and the Three Companions both have it. The man was afraid that they meant to stay, and add to the building. Francis left at once. He was sorrier about what the man had said than about the shed.', ['c1:44', 'so:55']],
  rent: ['The rent', 'c10', 'The abbot gave it to them for nothing. Francis sent him a basket of little fish, called lasche, every year, so that it would be clear whose it was, and the abbot sent back a jar of oil. The friars still take the fish up to the monks.', ['mi:55', 'as:56']],
  masseo: ['Masseo', 'c10', 'He came from Marignano, near Assisi. He was tall, and handsome, and spoke well. He is in most of the best stories in the Little Flowers. He died in about 1280, when he was very old.', ['fi:10', 'fi:13', 'mi:85']],
  juniper: ['Juniper', 'c10', 'He had a Life of his own, in fourteen chapters, and all of them are like this. Saint Clare called him the plaything of God. He was with her when she died. The story of the pig\'s foot is the first chapter.', ['ju', 'mi:85']],
  fly: ['Brother Fly', 'c10', 'It is in Celano\'s second Life. He compares him to a drone, that won\'t work but wants to eat the honey first.', ['c2:75', 'mi:24']],
  johnsimple: ['John the Simple', 'c10', 'He had been ploughing, and left the ox standing there. Francis gave the ox back to the family, because they cried so much. He copied everything that Francis did. When he died Francis used to call him Saint John.', ['c2:190', 'mi:57']],
  clare: ['Clare', 'c11', 'Chiara di Favarone was born in 1193 or 1194. Her family were some of the nobles who had been driven out of Assisi, and she lived in Perugia as a child. It is from the evidence at her canonisation that we know about the food, and the secret meetings. What they say to each other here is invented.', ['cl', 'ct', 'ce:St. Clare of Assisi']],
  palm: ['Palm Sunday', 'c11', 'It was 18 March 1212, or 27 March 1211. The Legend says that she stayed in her place, out of shyness, and that the bishop came down the steps and put the palm in her hand. He may have known what was going to happen that night.', ['cl']],
  deaddoor: ['The door', 'c11', 'In some old houses in Umbria there is a narrow second door, high up, which is called the door of the dead. It is the one that she opened, according to the Legend, and she was amazed at her own strength.', ['cl']],
  hair: ['The hair', 'c11', 'It is kept in a glass box at Santa Chiara, and it\'s fair. Francis was not a bishop, or even a priest, and he had no right to receive anybody\'s vows. Bishop Guido never said a word about it.', ['cl', 'ct']],
  knights: ['Her family', 'c11', 'It was at the convent of San Paolo delle Abbadesse, at Bastia. She showed them her head, and held on to the altar cloth. They tried for several days.', ['cl']],
  agnes: ['Her sister', 'c11', 'Her name was Catherine, and Francis called her Agnes. She came sixteen days later, and twelve men went after her. It was her uncle Monaldo who had his hand up to hit her, and the arm stayed like that, and hurt him.', ['cl']],
  sandamiano: ['The Poor Ladies', 'c11', 'They moved into San Damiano that summer, and Clare never left it until she died, in 1253. Benedict XVI pointed out that there was a real friendship between her and Francis, and that people who become saints make each other better.', ['cl', 'c1:18', 'ce:St. Clare of Assisi']],
  supper: ['The supper', 'c11', 'It is only in the Little Flowers, written more than a hundred years later, and people doubt it, since Clare never went out. But Celano does say that Francis kept away from San Damiano, and that the brothers were surprised at him.', ['fi:15', 'c2:205']],
  doubt: ['The question', 'c11', 'Bonaventure and the Little Flowers both have it. He wanted to know whether he ought to pray, or to preach. He sent to Clare, and to Sylvester, and they both gave the same answer.', ['bo:XII.2', 'fi:16']],
  birds: ['The birds', 'c12', 'Celano heard it from him, or from the ones who were there. It was near Bevagna. "As he told it himself," he says, "and the brothers who were with him." The stone that he stood on is in the church of San Francesco at Bevagna.', ['c1:58', 'fi:16', 'bo:XII.3']],
  negligent: ['He was cross with himself', 'c12', 'It is in Celano. He began to accuse himself of negligence, because he hadn\'t preached to birds before. And from that day on he used to speak to all living things, and to things that weren\'t alive too.', ['c1:58']],
  swallows: ['The swallows', 'c12', 'It was at Alviano, in the south of Umbria. The Little Flowers says that the whole village wanted to come with him, and that it was there that he first thought of the Third Order, for people who have families.', ['c1:59', 'fi:16', 'bo:XII.4']],
  creatures: ['Rabbits and fish', 'c12', 'They are all in the first Life, written two years after he died: the rabbit at Greccio, another one on an island in Lake Trasimeno, the fish at Rieti, the worms, and the bees in winter.', ['c1:60', 'c1:61', 'c1:80']],
  garden: ['The garden', 'c12', 'Celano says that he told the brothers who cut wood not to cut down the whole tree, and told the gardener to leave the edges for wild flowers. He picked up scraps of writing too, even by pagans, because the letters could be used to spell the name of God.', ['c2:165', 'c1:82', 'mi:118']],
  wolf: ['The wolf', 'c12', 'It is in the Little Flowers, in about 1330, and nowhere earlier. A chronicle of San Verecondo does say that wolves were a danger near Gubbio, and that the peasants there warned Francis about them. In 1872 somebody found the skeleton of a large wolf under a chapel in Gubbio.', ['fi:21']],
  wolftown: ['The wolf in the town', 'c12', 'The picture is by Luc-Olivier Merson, who painted it in 1877. It is some time after the treaty. The butcher\'s giving the wolf a piece of meat, and it has a halo.', ['fi:21']],
  joy: ['Perfect joy', 'c13', 'It is the eighth chapter of the Little Flowers. There is also an older version, in Latin, short and much harsher, which Brother Leonard of Assisi said that he had from Francis himself. In that one it is very late, and icicles have formed on the edge of his tunic, and cut his legs.', ['fi:8', 'wr']],
  porter: ['The porter', 'c13', 'In the old Latin version the brother at the door says, "Go away. You are a simpleton, and uneducated. You can\'t come in here again. There are so many of us now, and such good ones, that we don\'t need you." He was thinking of something that had really happened to him, or very nearly.', ['wr', 'fi:8']],
  dominic: ['Dominic', 'c13', 'They probably met at Rome, in 1215 or in 1221. The embrace, and the rope, are in the early sources of both Orders. Every year, on the feasts of the two saints, the Dominicans and the Franciscans still have dinner together.', ['c2:148', 'c2:150', 'mi:43']],
  pardon: ['The Pardon of Assisi', 'c13', 'The indulgence can be gained on 2 August. The earliest full account is from 1310, and no Pope\'s letter about it has been found, which is just what the story says. Its words here are from that account. Honorius III was elected at Perugia two days after Innocent died.', ['ca', 'ce:Portiuncula']],
  ladies: ['Three women', 'c13', 'It is in Celano\'s second Life, and he says that he can vouch for it. It was below Campiglia, on the way from Rieti to Siena, in the spring of 1226, so the story has it out of order. Bonaventure thought that they were Chastity, Obedience and Poverty.', ['c2:93', 'bo:VII.6']],
  virtues: ['The virtues and their sisters', 'c13', 'It is from a short prose poem of his, the Salutation of the Virtues: Wisdom with her sister Simplicity, Poverty with her sister Humility, and Charity with her sister Obedience. They are the three that this game keeps count of.', ['wr']],
};
Object.assign(window.NOTES, {
  voyages: ['Three tries', 'c14', 'He set out for Syria in about 1212, and was blown on to the coast of Dalmatia. Soon after that he walked to Spain, to get to Morocco, and was so ill that he had to turn back. The third time he sailed from Ancona, on 24 June 1219. The small boy who did the choosing is from a later account.', ['c1:55', 'c1:56', 'bo:IX.5']],
  crusade: ['The Fifth Crusade', 'c14', 'It had been called by Innocent III. The idea was to take Egypt, and exchange it for Jerusalem. The army had been outside Damietta since May 1218. A great many had died of disease. Cardinal Pelagius was the Pope\'s legate.', ['cu', 'ce:Crusades']],
  prophecywar: ['"They\'ll think I\'m a fool"', 'c14', 'Celano tells it in the second Life, and doesn\'t name the companion. His answer there is, "Then count it as nothing to be judged by men. It isn\'t the first time that you\'ve been thought a fool."', ['c2:30', 'bo:XI.3']],
  august: ['29 August 1219', 'c14', 'The Crusaders attacked the Sultan\'s camp, and were drawn into the desert, and broke. Celano says that six thousand were killed or taken. He sent his companion up to look three times. He grieved most for the Spaniards, because they had been the bravest.', ['c2:30']],
  lambs: ['Two lambs', 'c14', 'It is in Bonaventure, who had it from Illuminato himself. They met two lambs on the way, and Francis was delighted. Then they met the soldiers.', ['bo:IX.8']],
  kamil: ['Al-Malik al-Kamil', 'c14', 'He was Sultan of Egypt from 1218 to 1238, and he was the nephew of Saladin. Christian writers say that he was just, and merciful. He had offered to give back Jerusalem. Ten years later he did give it, to the Emperor Frederick, without a battle. His face in this game is a man whom Rembrandt dressed up.', ['c1:57', 'er', 'vi']],
  days: ['How long he was there', 'c14', 'Jacques de Vitry, who was in the camp, says that he preached to the Saracens for several days. Everybody agrees that the Sultan was courteous. An inscription on the tomb of his adviser Fakhr al-Din al-Farisi, at Cairo, speaks of a well-known affair with a monk. That may be Francis.', ['vi', 'c1:57']],
  carpet: ['The carpet', 'c14', 'It comes from a collection of stories for preachers, and is said to have been told by Illuminato. The answer is there too: "Thieves were crucified along with our Lord. We have the true cross, and you have been left with the crosses of the thieves."', ['il']],
  ordeal: ['The fire', 'c14', 'Bonaventure is the first to tell it. Giotto\'s workshop painted it, with the old man leaving. The Sultan said that he didn\'t think any of his priests would want to do it, because he had seen one of them, a very old and important man, slip away when he heard.', ['bo:IX.8', 'pa']],
  presents: ['The presents', 'c14', 'Celano says that the Sultan was overcome with admiration, because he treated it all like dung, and that he thought he was unlike anybody else in the world.', ['c1:57', 'bo:IX.8']],
  horn: ['The horn', 'c14', 'An ivory horn is kept at Assisi, in the treasury of the basilica. They say that he used it to call people to sermons. In a letter to the rulers of the world, written in about 1220, he asks them to have a signal given every evening, so that everybody will stop and give praise to God. He hadn\'t written anything like that before he went to Egypt.', ['wr']],
  prayforme: ['"Pray for me"', 'c14', 'It is in Jacques de Vitry\'s Historia Occidentalis, which was written while both of them were still alive. Later stories say that the Sultan was secretly baptised on his deathbed. There is no evidence for it at all.', ['vi', 'fi:24']],
  damiettafall: ['The fall of Damietta', 'c14', 'The Crusaders got in on 5 November 1219, and found that the plague had been there first. A French chronicle says that Francis saw the sin that was beginning to grow in the army, and was sorry, and went away. They lost the city again in 1221.', ['er', 'vi']],
  embers: ['The woman and the coals', 'c14', 'In the Little Flowers a woman at an inn asks him to go to bed with her, and he takes off his clothes, and lies down on the fire, and asks her to come too. She is converted. The painter put it in a kitchen. There is nothing like it in the early Lives.', ['fi:24']],
  stephen: ['The piece of paper', 'c15', 'It is told by Jordan of Giano, a cheerful man from the next valley, who wrote his memories down in 1262. The two vicars were Matthew of Narni and Gregory of Naples. The lay brother had come without leave, because he was so worried.', ['jo:11', 'jo:12']],
  returned: ['What he found', 'c15', 'Jordan says that there had been a rumour that he was dead, and that the brothers at home were in confusion. John of Capella had collected a lot of lepers, and wanted to start an Order of them. Brother Philip had got letters from the Pope to protect the Poor Ladies. Francis disliked both.', ['jo:13', 'jo:14']],
  hugolin: ['Cardinal Hugolin', 'c15', 'Ugolino dei Conti di Segni was a relation of Innocent III. He became Pope Gregory IX in 1227, when he was about sixty, or a good deal more. He loved Francis, and changed a great deal. Celano says that he used to put on the habit and go barefoot when he visited them.', ['c1:73', 'c1:99', 'so:61', 'ce:Pope Gregory IX']],
  dancing: ['He danced', 'c15', 'Celano heard it from somebody who had been there. "He was not playing about, but on fire with the love of God, and so he made them not laugh, but weep." The cardinal had been praying the whole time that nobody would despise him. Bonaventure has the part about the speech that he forgot.', ['c1:73', 'bo:XII.7']],
  hen: ['The black hen', 'c15', 'It is in the second Life and the Three Companions. He said that he had to put them under the wing of the Roman Church. That is how he came to ask for Hugolin. The order of things in this chapter is a little changed.', ['c2:24', 'so:63']],
  resign: ['"I\'m dead to you"', 'c15', 'It was at the Chapter of Michaelmas, 29 September 1220. Peter of Catanio died on 10 March 1221. He was buried at the Portiuncula. They say that there were so many miracles at his grave that Francis went and told him, under obedience, to stop.', ['c2:143', 'mi:39']],
  mats: ['The Chapter of Mats', 'c15', 'It was probably at Pentecost in 1221. Jordan says that there were three thousand, and others say five. Jordan was there. He remembered that they ran out of brothers to eat the food, and not the other way about, and had to stay on two days longer to finish it.', ['jo:16', 'fi:18', 'mi:68']],
  hem: ['"The Brother"', 'c15', 'It is Jordan again. Francis was too weak to speak up, so he sat at Elias\'s feet and pulled his tunic. They asked for people to go to Germany, where the first ones had been beaten. Ninety volunteered, because they thought that they were going to be martyrs.', ['jo:17', 'jo:18']],
  housetiles: ['The house on the plain', 'c15', 'The people of Assisi had put it up while he was away. He climbed on the roof, and threw the tiles down, and told the brothers to help. The knights stopped him, by telling him that it belonged to the commune.', ['c2:57', 'mi:7']],
  psalter: ['The psalter', 'c15', 'It is one of Leo\'s stories. The novice had already got permission from the minister. Books cost as much as a house. "There are so many who are glad to go up to knowledge," Francis said, "that the man will be blessed who makes himself barren of it for the love of God."', ['mi:4', 'as:103']],
  testamentbook: ['The New Testament', 'c15', 'It was the first that they had had, and they used it for the readings at Matins, since there weren\'t any breviaries. It was for the mother of two of the brothers. Peter of Catanio was still in charge, and it was he who was told to give it.', ['c2:91', 'mi:38']],
  snatched: ['"Who are they?"', 'c15', 'It is in the second Life. He said it when he was very ill. Somebody had asked him why he had given up the care of the brothers, as if they didn\'t belong to him.', ['c2:188', 'mi:41']],
  temptation: ['The great temptation', 'c15', 'Leo says that it went on for more than two years, and that he kept away from the brothers because he couldn\'t be cheerful with them. What the voice said is put together from two places in the Mirror.', ['mi:99', 'mi:81', 'as:63']],
  lostrule: ['The lost Rule', 'c15', 'Bonaventure says only that the vicar lost it "through carelessness". The friars who disliked Elias thought otherwise. The lawyer was Brother Bonizo of Bologna.', ['bo:IV.11', 'mi:1']],
  gloss: ['"Without a gloss"', 'c15', 'A gloss is a note in the margin that explains what the text means, and often that it doesn\'t. The story opens the Mirror of Perfection. Serious historians don\'t believe it. It does say what Leo thought.', ['mi:1', 'as:17']],
  bull: ['The Rule of 1223', 'c15', 'Honorius III approved it on 29 November 1223. The original is at Assisi. The sentence "When the brothers go through the world, let them take nothing for the road" had been in the Rule of 1221. It isn\'t in this one.', ['ru', 'ce:Rule of Saint Francis']],
  john: ['John of Greccio', 'c16', 'Celano says that he was a man of good family, who thought nothing of it, and had sought to be noble in his soul. Tradition gives him the surname Velita. His stomach is traditional as well. They say that he was too fat to climb the rock, and so he gave Francis a place nearer to the village.', ['c1:84']],
  crib: ['The first crib', 'c16', 'There had been plays at Christmas in some churches, with a manger. It was new to have a real one, with hay and animals, outdoors, in a place where people lived. Bonaventure says that he asked the Pope first, so that it shouldn\'t be thought a novelty.', ['c1:84', 'bo:X.7', 'sig']],
  newbethlehem: ['A new Bethlehem', 'c16', 'The Latin is full of sound: "Personat silva voces, et iubilantibus rupes respondent." The wood rings with voices, and the rocks answer. The cave is a chapel now, and the frescoes in it are of this night. Pope Francis signed his letter about the crib there, in December 2019.', ['c1:85', 'sig']],
  deacon: ['The Gospel', 'c16', 'He was a deacon, and he sang it in the vestments of one. Celano says that his voice was strong, and sweet, and clear. He said "Bethlehem" like a sheep bleating, and when he said the name, or "Jesus", he licked his lips, as if he could taste it.', ['c1:86']],
  vision: ['What John saw', 'c16', 'Celano says that it was "a man of virtue" who saw it. Bonaventure says that it was John. The hay cured animals all round the district, and women in labour.', ['c1:86', 'bo:X.7']],
  walls: ['Meat for the walls', 'c16', 'The brother was called Morico. The part about the Emperor, and the corn for the larks, is in the same chapter of the second Life. Leo has it too, and adds the oxen and the asses.', ['c2:199', 'mi:114']],
  hat: ['The pilgrim\'s hat', 'c16', 'The second Life puts it at Easter, and Leo puts it at Christmas, for the visit of one of the ministers. Celano says that he was teaching them that they ought to be as strangers and pilgrims.', ['c2:61', 'mi:20']],
  orlando: ['Count Orlando', 'c17', 'Orlando Cattani of Chiusi gave him the mountain on 8 May 1213, at the castle of San Leo. His sons put it in writing in 1274. They gave back at the same time some of Francis\'s belongings, and the table that he had eaten at.', ['co:1']],
  farmer: ['The farmer', 'c17', 'It is in the second Life, and in the Little Flowers. Celano says that he was "greatly astonished that a peasant should give him such advice", and that he got off the donkey, and kissed his feet.', ['c2:142', 'co:1']],
  oak: ['The oak', 'c17', 'It stood by the path until 1602. There is a chapel there now, called the Chapel of the Birds.', ['co:1', 'bo:VIII.10']],
  bridge: ['The bridge', 'c17', 'The split in the rock is there, and very deep. There is a proper bridge. The arrangement about "Lord, open my lips" comes from the Considerations on the Stigmata, which are usually printed with the Little Flowers.', ['co:2']],
  falcon: ['The falcon', 'c17', 'Celano tells it first, and Bonaventure says that it was on La Verna. When he was ill it let him sleep until the day was breaking, and then made its noise more gently.', ['c2:168', 'bo:VIII.10', 'co:2']],
  whoareyou: ['"Who are you?"', 'c17', 'It is in the Considerations. Leo had crossed over, against orders. Francis told him about the two lights, and about the three balls of gold, which were poverty, chastity and obedience. The picture is of a different night, when a boy who was a novice did the same thing.', ['co:3', 'fi:17']],
  twograces: ['Two favours', 'c17', 'The prayer is in the Considerations, more than a century later. It wasn\'t written down by anybody at the time. But it agrees with everything that we know that he did write.', ['co:3']],
  seraph: ['The seraph', 'c17', 'Celano wrote it four years afterwards. Seraphs are in Isaiah 6, and the word means "the burning ones". It was about the feast of the Exaltation of the Cross, 14 September 1224.', ['c1:94', 'bo:XIII.3']],
  mountainfire: ['The light on the mountain', 'c17', 'It is in the Considerations: the shepherds in the country round about saw it, and were afraid, and some muleteers on their way to Romagna got up, and loaded their animals, and then saw the light go out and the sun come up.', ['co:3']],
  stigmata: ['The wounds', 'c17', 'Nobody had ever heard of such a thing. Celano describes them carefully. They were not holes, but "nails formed out of his own flesh", and black like iron. Elias wrote about them to the whole Order as soon as he was dead. More than twenty people are known to have seen them.', ['c1:95', 'c3:4', 'bo:XIII.3']],
  tell: ['Telling them', 'c17', 'He asked in general terms. It was Illuminato, "whose name means enlightened", who answered. He told them something, "with much fear", and added that there were things said to him that he would never tell to anybody.', ['bo:XIII.4', 'c1:96', 'c2:135']],
  chartula: ['The parchment', 'c17', 'It is about five inches by four. It is at Assisi, in the basilica. The picture is from a book of 1906, when it was still in its old silver frame. On one side there are the Praises of God, and on the other is the blessing. The ink has nearly gone on the first side, because Leo wore it against his body.', ['c2:49', 'bo:XI.9', 'wr']],
  blessingleo: ['The blessing', 'c17', 'The words are Aaron\'s, from the Book of Numbers, 6:24 to 26. The sign is a tau, a T, which he used as his signature. It goes through the letters of Leo\'s name. What is underneath it is a head, and perhaps it is Adam\'s, as at the foot of a crucifix. Or else it is a mountain.', ['wr', 'c2:49']],
  borgo: ['Borgo San Sepolcro', 'c17', 'Celano tells it in the second Life, as an example of how deep his prayer was. They had gone right through the town. "When shall we be at Borgo?" he said.', ['c2:98', 'bo:X.2']],
  hutnote: ['The hut', 'c18', 'It was made of reed mats, next to the house of the brothers who looked after San Damiano. Leo says that he was there for more than fifty days, in the spring of 1225. He had trachoma, or something like it, and perhaps glaucoma.', ['mi:100', 'as:83']],
  mice: ['The mice', 'c18', 'Leo was there. "There were so many of them, running about over him, that he couldn\'t rest, and at the time of meals they climbed on the table." In the next line he is promised the Kingdom of God.', ['mi:100', 'as:83']],
  certain: ['"As sure as if you were there"', 'c18', 'It is very close to what Leo wrote. The Canticle is a thank-you letter for this, and not for the spring.', ['mi:100', 'c2:213', 'as:83']],
  sole: ['My lord Brother Sun', 'c18', 'He says "messor lo frate sole". It is the only one that he calls "my lord". Leo says that he used to say that everybody ought to praise God for the sun in the morning, and for fire at night, because we are all as good as blind, and the Lord gives light to our eyes by these two.', ['mi:119', 'wr']],
  canticle: ['The Canticle', 'c18', 'It is the oldest poem in Italian by anybody whose name we know. It is in the dialect of Umbria. There is a space for the tune in the manuscript, and nobody ever wrote it in. Scholars argue about "per". It could mean "for", or "by", or "through", and very likely it means all of them.', ['wr', 'lev']],
  minstrels: ['God\'s minstrels', 'c18', 'Brother Pacifico had been crowned "King of Verses". Francis wanted them to go round and sing it, and then ask for their wages. "What are the servants of God," he said, "if not his minstrels, who ought to stir people\'s hearts, and lift them up to gladness?"', ['mi:100', 'c2:106']],
  quarrel: ['The bishop and the mayor', 'c18', 'The mayor, or podestà, was called Oportulo. His daughter Agnes was one of Clare\'s sisters. It was in June 1225, or the year after.', ['mi:101', 'as:84']],
  reconciled: ['In the yard', 'c18', 'It is Leo\'s, and he was very likely one of the two who sang. He says that everybody took it for a miracle, since there had been such hard words, and nobody mentioned them again.', ['mi:101', 'as:84']],
  lute: ['The lute', 'c18', 'It was at Rieti, in the house of a canon called Teobaldo. The brother was afraid of what people would think. The picture shows several angels, but in Celano he heard it, and didn\'t see anyone.', ['c2:126', 'bo:V.11']],
  cautery: ['The hot iron', 'c18', 'It was at Fonte Colombo, in the summer of 1225. Elias had wanted to be there, and couldn\'t, and Francis waited for him for a long time. The idea was to burn through the veins between the jaw and the eyebrow.', ['c2:166', 'mi:115', 'as:86']],
  notcooked: ['"Put it back in"', 'c18', 'It is in Celano. The doctor said that he had been afraid to do such a thing even to a strong man. Leo says that another one pierced both his ears, which was no good either.', ['c2:166', 'mi:115']],
  brotherass: ['Brother Ass', 'c18', 'He told a brother that he had worries about being too soft with his body. It was the brother who spoke up for it. Then he begged his body\'s pardon. The Three Companions say that he confessed on the day that he died that he had sinned greatly against Brother Ass.', ['c2:211', 'so:14']],
  begin: ['"Let\'s begin"', 'c18', 'Celano says that even when he was worn out with illness he didn\'t think that he had got there yet. He wanted to go back to serving the lepers, and to be despised, as he had been at first.', ['c1:103']],
  testament: ['The Testament', 'c19', 'He dictated it in the last weeks. It isn\'t a long thing, and takes about five minutes to read. The lines with a mark, in the book, are from it, or else are other words of his. The rest of what Leo writes in this game is invented.', ['te', 'mi:87']],
  promise: ['The message to Clare', 'c19', 'She was very ill, and was afraid that she would die first. Leo says that he sent her a blessing in writing, and a promise that she and her sisters would see him.', ['mi:108', 'as:13']],
  jacoba: ['Lady Jacoba', 'c19', 'Giacoma dei Settesoli was the widow of Graziano Frangipane. His family had turned the ruins of the Forum into a castle. She was about thirty-six. She is buried in the lower church at Assisi, close to Francis, and it says on her tomb, in Latin, "Here lies Jacoba, a holy and noble Roman lady."', ['c3:37', 'mi:112', 'bo:VIII.7']],
  cakes: ['The cakes', 'c19', 'Leo says that they were made of almonds, and sugar, and other things. The Romans called them mostaccioli. He says that Francis ate very little of them, and mentions that he said that Brother Bernard would like some. They still make them, for 4 October.', ['mi:112', 'c3:37']],
  ground: ['On the ground', 'c19', 'He wanted to die naked, on the bare ground. He covered the wound in his side with his left hand. Dante, who was born forty years later, ends his story with it: he wouldn\'t have any other bier for his body.', ['c2:214', 'pa']],
  lent: ['On loan', 'c19', 'The guardian was the superior of the house. Celano says that Francis was overjoyed, because he had kept faith with Lady Poverty to the very end. He asked for the habit to have sackcloth patches on it.', ['c2:215']],
  blesselias: ['The blessing of Elias', 'c19', 'It is in the first Life, which was written when Elias was in favour. In the second Life it is only "his vicar", and in the Little Flowers it is Bernard who is blessed with the right hand. The first is the nearest to the time.', ['c1:108', 'c2:216', 'fi:6']],
  bread: ['The bread', 'c19', 'He had it blessed, and broken, and gave a piece to each of them. Celano says that he was remembering the Last Supper. Leo says that he thought it was Thursday. One of the brothers kept his piece, and sick people were cured with it.', ['c2:217', 'mi:88']],
  sistermorte: ['The last verse', 'c19', 'Leo says that he made it in the bishop\'s palace, when the doctor told him. The story keeps it back until now. "The second death" is from the Apocalypse, and means being lost for ever.', ['mi:123', 'as:7']],
  gospel: ['The Gospel', 'c19', 'It was John 13, the washing of the feet. He had asked for that one. Celano says that the minister had already been going to read it, before he was asked, and that it was the first place that he opened the book at.', ['c1:110']],
  larks: ['The larks', 'epi', 'Celano has it in the Treatise on the Miracles, and Leo was there. "The larks are birds that love the light, and dread the dusk." He used to say that Sister Lark had a hood, like a friar, and clothes like the earth, and that she was humble, and went about the roads looking for a grain of corn.', ['c3:32', 'mi:113', 'bo:XIV.6']],
  elias2: ['Elias and Jacoba', 'epi', 'It is in the Treatise on the Miracles. She wept over him, and saw the wounds. It was she who advised that they shouldn\'t be kept secret any longer.', ['c3:39']],
  window: ['The window', 'epi', 'It is in the first Life. The coffin was opened, and "he was held in their arms". The little window was where the sisters received Communion. It was the promise that he had made.', ['c1:116', 'c1:117', 'mi:108']],
  clare2: ['Clare afterwards', 'epi', 'She died on 11 August 1253, with the bull of Innocent IV approving her Rule in her hands. It was the first Rule that a woman ever wrote. It was found in her tomb in 1893, wrapped in her habit. The nail is from a later source. The rest of these three endings is invented.', ['cl', 'ct', 'ce:St. Clare of Assisi']],
  canonised: ['16 July 1228', 'epi', 'Celano was there. He says that the Pope wept, and that a cardinal read out the miracles and was in tears as well. It was less than two years. The Life was finished by the following February.', ['c1:125', 'c1:126']],
  basilicanote: ['The basilica', 'epi', 'The land was given on 29 March 1228, before he had even been canonised. It was called the Colle dell\'Inferno, and is now the Colle del Paradiso. Dr Elizabeth Lev says that the stories painted there were where the Renaissance began, because you couldn\'t paint a man like that without a landscape, and a room for him to stand in.', ['lev']],
  bowl: ['The marble bowl', 'epi', 'It is a fourteenth-century story, told by the friars who were on Leo\'s side. They say that Giles had told him to leave it alone, unless he was ready to die for it. It is the sort of thing that he would have done once.', ['le']],
  quoelongati: ['What became of it', 'epi', 'Gregory IX said in the bull Quo elongati, on 28 September 1230, that the Testament wasn\'t binding. In 1318 four friars were burned at Marseilles, for refusing to give up their short habits and empty barns. The Capuchins, and several others, started by wanting to go back to it.', ['gr', 'ce:Order of Friars Minor']],
  leo2: ['Leo afterwards', 'epi', 'He died in November 1271. He gave his writings to the nuns of Santa Chiara. They went astray, and have been pieced together since from copies. Nearly everything in this game about the last years is his.', ['mi:1', 'ce:Brother Leo']],
  rubric: ['In red', 'epi', 'It is still there, on the parchment, and in Leo\'s hand: "Beatus Franciscus scripsit manu sua istam benedictionem mihi fratri Leoni." He also wrote down when the Praises were made, and that it was after the vision of the seraph.', ['wr']],
  hidden: ['25 May 1230', 'epi', 'There was a riot, and the body was buried before the bishops could get near it. The Pope was furious. The story that he was standing up, and looking at heaven, was widely believed. The painting, by Gérard Douffet, shows Pope Nicholas V being taken down to see, in 1449.', ['ce:St. Francis of Assisi']],
  found: ['12 December 1818', 'epi', 'They dug under the high altar for fifty-two nights. In the coffin there were silver coins from Lucca, and some beads, and a ring, which may have been Jacoba\'s. Pius VII declared in 1820 that it was him.', ['ce:St. Francis of Assisi']],
  eight: ['Eight hundred years', 'epi', 'The bones were shown to the public for the first time from 22 February to 22 March 2026. The fourth of October is a national holiday in Italy again, from the same year.', ['vn']],
  today: ['What isn\'t his', 'epi', 'The prayer that begins "Lord, make me an instrument of your peace" is not by him. It was first printed in a small French magazine in December 1912, without a name on it. He would have liked it. It has the word "I" in it rather a lot, for him.', ['pr']],
});
