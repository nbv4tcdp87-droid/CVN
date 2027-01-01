// The script. "@ch key|number|title|subtitle" starts a chapter; "@bg", "@mus", "@amb", "@sfx" change the picture, music, background and effects.
// "@thomas boy|novice|master|last" says how old he is. "@at place" moves the pin on the map. "@give id" is something he gives up, and "@work id" is something he writes. "@part" opens a part of the book.
// "@art id|title" to "@art end" is a question argued the way that he did it: "= label ¦ text". "name: words" is somebody speaking, "=" is what Reginald writes down, "~" is an old book. A star means that it is documented, and {{key}} is the line in verse.js.
// "?" asks the reader to choose, "?!" is a choice that changes in your hand, and "?# id|place|question" asks what happened. W, H and B are wholeness, harmony and brightness.
window.STORY = String.raw`
@ch pro||Straw|The abbey of Fossanova, February 1274
@thomas last
@at fossanova
@bg fire
@mus marshes
@amb fire
The monks are bringing in firewood, and it's for you.
They've been up to the forest for it. They carried it down themselves, on their backs, in the rain, because they wouldn't hear of sending the mule. There's enough in the room now to roast an ox.
@foot ligna
you*: How do I come to this? That the servants of God should wait on a man, and carry a load like that from so far away? {{ligna}}
@note wood
They look very happy. They go out to get some more.
You're in the Abbot's own room, in the Abbot's own bed. It's the largest in the house, and your feet still come out at the end. You're forty-nine years old. You're tall, and extremely fat, and you have a big head that's going bald at the front. Nobody has ever had to ask which one you were.
@note looks
You were on your way to Lyon, because the Pope had sent for you. You got about eighty miles.
@bg marsh
@amb frogs
It's a white church in a swamp. There's a river, with a wheel in it that lifts the water up to the garden, and at night there are so many frogs that the monks have to sing over them.
@bg crypt
reginald: Is the pillow all right?
you: It's a very good pillow.
That's Brother Reginald. He has been your companion for fifteen years. A friar has to have one, to keep him out of trouble. Yours has to remind you that it's dinner time, and sit next to you, and move things, because you'd eat whatever happened to be in front of you, and it wouldn't always be food.
@note reginald
He comes from Piperno, which is about three miles up the road. He has hardly been home in twenty years. His mother has sent a cheese.
@bg writing
He's got a board on his knees. He's got ink, and a pen that he has just cut, and a pile of clean parchment. He doesn't say what it's for. He only makes sure that you can see it.
reginald: We'd got as far as penance.
you: I know where we'd got to.
reginald: Part Three, question ninety. You'd finished article four. You only had confession to do, and marriage, and the end of the world.
You were writing a book. You had been at it for eight years, and it has two and a half thousand questions in it, and he wrote down a good many of the answers. And one morning in December you hung up your pen like a man who's come home from work. You haven't touched it since.
@note organa
reginald*: Father, how could you give up such a great work? You began it for the glory of God, and to bring light to the world. {{opus}}
He asked you that in December. He has asked you nearly every day since.
you*: Reginald, I can't. {{possum}}
And he looked at you so hard, the first time, that you told him a bit more.
@foot palee
you*: I can't. Everything I have written looks like straw to me. {{palee}}
@bg stacks
@amb wind
@pause 700
@bg writing
@amb frogs
He thinks that you've gone out of your mind. He's too polite to say so. He thinks that you read too much, and something gave way. He's been asking the doctor about it, outside the door, and you're ill, you aren't deaf.
@note amentia
reginald: I've brought you some soup.
you: I'm not hungry.
reginald: You weren't hungry yesterday.
You look at the soup. And then you look at him. He's forty or so, and as thin as a rake, and he hasn't slept since Christmas.
you: Have you got the pen?
You've never seen anybody move so fast.
you: Write this at the top. Whether Brother Thomas ought to have some soup.
He's written half of it before he sees what it says.
@art a0|Whether Brother Thomas ought to have some soup
= It seems that not ¦ He isn't hungry. And nobody ought to eat unless he's hungry, or how would he know when to stop?
= Moreover ¦ It's turnip.
reginald: It's leek.
= Moreover ¦ It's leek.
= On the contrary ¦ Saint Paul says to Timothy, "Don't go on drinking only water. Have a little wine, for the sake of your stomach."
reginald: That's wine.
you: It's the principle.
? That's how it goes. First you say everything that there is to be said on the other side, and you say it as well as they would. Then you say, on the contrary. And then you have to answer. He's holding the spoon.
+ "A man can't be half looked after." {W}
  = I answer that ¦ The body belongs to him just as much as the soul does, and they're one thing and not two. If he starves the one he starves the other. So he had better have the soup.
+ "It would be unkind to the cook." {H}
  = I answer that ¦ He could do without it. But there's a brother holding the spoon, who will not eat either until he does. So it's really a question about two people.
+ "I can't think on an empty stomach." {B}
  = I answer that ¦ A man sees better when there's something in the lamp. So he had better have the soup.
.
@art end
You have four spoonfuls. He counts them.
reginald: You see? You can still do it.
you: I can do it in my sleep. You've seen me do it in my sleep.
@note dormiens
So that's what he wants. And you can't give it to him. And he has cut up your meat for fifteen years, and he has never asked you for anything.
you: I'll tell you why I stopped. But I shall have to begin a long way back.
reginald: I've got plenty of ink.
you: You won't put it in the book.
reginald: No, Father.
you*: And I ask you, by the living God, and by the faith that you owe to our Order, and by the love that you have for me. What I tell you, you won't tell anybody else as long as I'm alive. {{adiuro}}
@note secret
He promises. He's crying already, and you haven't started.
reginald: Is it sad?
you: No. It's rather funny. I spent my whole life trying to find out one thing.
reginald: What thing?
you: I asked it when I was five. I'll get to that. First there was a thunderstorm.
@fx black
@ch c1|I|The Storm|Roccasecca, 1225 to 1230
@part I|It seems that not
@thomas boy
@at roccasecca
@bg rocca
@mus nanna
@amb birds
There's a rock with a castle on it, halfway between Rome and Naples. It's called Roccasecca, which means the dry rock, and it was well named. You were the youngest boy. There were four of you, or it may have been five, and the girls, and there was always somebody on the stairs.
@note family
@bg liri
You could see the whole valley. There was a river in it, and there were two roads, and both of them belonged to somebody. The Pope had everything to the north of you. The Emperor had everything to the south. And when they had a quarrel they used to have it in your garden.
@note border
Your father was for the Emperor. Your mother was for your father. And your brothers were taught to ride as soon as they could sit up.
They used to play at it, in the yard. Somebody was the Emperor, and that was Rainald, because he had a red blanket. And somebody had to be the Pope. Nobody wanted to be the Pope. He had to sit on the mounting block, and say that he excommunicated them, and then they all rushed at him. So they used to put you there. You were about two. You were very good at sitting.
rainald: Say it, Thomas. Say, I excommunicate you.
And you'd look at him. And you'd hold your arms out, to be picked up.
theodora: That isn't how it goes.
rainald: I know it isn't. He never gets it right.
@bg vhermit
@mus hermit
@amb off
But you weren't for anything like that. That had been settled before you were born.
There was an old hermit, up on the mountain, whose name was Brother Good. And he came down to the castle one day and asked for the lady.
~* Be glad, lady. You're going to have a son, and you'll call him Thomas. You and your husband mean to make a monk of him at Monte Cassino, and you've got your eye on the income. But God has other plans. He'll be a friar, of the Order of Preachers. And there won't be anyone like him in the world in his time. {{bonus}}
@note hermit
theodora*: I'm not worthy to have a son like that. Let God do as he pleases. {{digna}}
She told you about that, years later. She told you what he'd said about the friars, and the learning. It was some time before she told you that he'd mentioned the income.
? Reginald has stopped writing. He wants to know if you believe it.
+ "I believe that my mother did." {W}
  you: She remembered it when it suited her, and she forgot it when it didn't. She once locked me up for a year, for doing what the hermit said.
  = He said that his mother had it from a hermit. He said that she was the most truthful woman he ever knew, and it cost her a great deal.
+ "He was an old man who was fond of her." {H}
  you: He had walked down a mountain to tell her something nice. I think that God would have been in that, whatever he'd said.
  = There was a hermit who said that he would be a friar. He wouldn't talk about it. He only said what a long way it was for an old man to come down.
+ "God could have told him. Why wouldn't he?" {B}
  you: He knows it all at once. It isn't difficult for him. It's only odd that he should tell Brother Good, and not the Pope.
  = He said that what is going to happen is quite plain to God, as if it was there in front of him. So it's nothing to him to show somebody else a bit of it.
.
@bg rocca
@mus nanna
@amb birds
So you were a fat baby, and you were going to be an abbot.
You'd been lying in your cradle looking at the ceiling for about a year. And that's a thing that people forget. You start as a baby. Everybody does. They can't walk, and they can't talk, and they've no idea which of the feet are theirs.
reginald: You wrote about that.
you: What did I say?
?# babies|In Paradise, before the Fall|Nothing had gone wrong yet. Nobody had sinned. If Adam and Eve had stayed there, would babies have been able to walk as soon as they were born?
+ Yes. Everything was easy in Paradise {no}
  It was. But it wasn't peculiar.
+ No. A baby would still have been a baby {ok}
  They've got a very large brain, and it's damp. So their legs don't work yet. That's how babies are made, and there wasn't anything wrong with it.
+ Yes, and they could have recited the Psalms {no}
  You did ask that one as well. They'd have had to learn them.
+ You can't know, and it's wrong to ask {no}
  You never said that about a question in your life.
.
@note babies
you: It's in the First Part. Somebody wanted to know.
reginald: I wanted to know.
you: Did you? I thought that it was a good question.
@bg storm
@mus thunderm
@amb rain
@sfx boom
@fx flash
There was a tower. The nurse slept there, with you, and your little sister slept there too. You had a sister who was a bit older than you were.
And there was a storm one night, all of a sudden, and it was the worst that anyone could remember. And the lightning came down on the tower.
It killed the horses, in the stable underneath. And it killed her. She was in her bed. She was as near to you as that cupboard.
@note lightning
Your mother came running up the stairs, in the dark. And she didn't go to your sister. She went straight to you.
~* She was more worried about the boy than she was about the girl. She came trembling to the bed, where the nurse was asleep with him, and she found him safe. {{fulgur}}
It says so. It's a strange thing to have written down about you.
@bg rocca
@mus nanna
@amb wind
You were too small to remember it. That's what people say. But there's something that you do whenever it thunders, and you've done it for as long as you've known how. You make the sign of the cross, and you say it out loud.
@foot carnem
you*: God came in the flesh. God died for us. {{tempestas}}
@note thunder
reginald: I've seen you. You do it at the slightest rumble.
? He's never asked you about it. He's asking now, by not asking.
+ "I'm frightened of it." {W rec}
  you: I'm forty-nine, and I'm a master of theology, and I'm frightened of thunder. You may as well have that too.
  = He was afraid of thunder all his life. I had thought that it was a devotion. It was that as well.
+ "I'm saying hello to her." {H}
  It comes out before you've thought about it. You've never said that to anyone. You hadn't known it.
  = He had a sister who was killed by lightning. He crossed himself whenever it thundered. He said that it was manners.
+ "It's the shortest answer that I know." {B}
  you: It asks you a question, doesn't it? It says, is there anything that can't be knocked down? So I tell it.
  = In thunder he used to say, God came in the flesh, God died for us. He said that you ought to have something short ready.
.
@bg vpaper
@mus nanna
@amb crowd
And there was the paper. Your mother's family came from Naples, and she went there to take the baths, with some other ladies, and the nurse had you under her arm. She put you down on the floor.
And when she came to undress you, you'd got something in your fist. It was a scrap of parchment. You'd found it on the ground. She tried to open your hand, and you screamed the place down, so she washed you with your fist shut, and dried you, and dressed you, and carried you home like that.
And your mother got your fingers open, one at a time. And it said Ave Maria. That was all it said.
@note paper
?# paper|At home, in Naples|She took it away from you, and you howled. So she gave it back. What did you do with it?
+ You read it out loud {no}
  You were about one.
+ You held it up, and blessed everybody {no}
  Nobody would have believed that. Not even the people who believed the other thing.
+ You ate it {ok}
  You put it straight in your mouth. After that it was the only thing that would stop you crying. They used to have to keep one by.
+ You threw it in the bath {no}
  You never threw away a piece of writing in your life. You had to stop somebody else from burning it, more than once.
.
~* They could see from that how well he was going to chew on the Scriptures. {{ruminatio}}
you: They could see that I was hungry.
@note chewing
And that's all there is, about being small. There was a storm, and a piece of paper. Somebody you loved was taken out of the next bed in the night, for no reason, and there was something in your hand, with writing on it, and you wouldn't let go.
= He said that I could make a sermon out of that if I liked. He said not to do it while he was there.
@give fist
@fx black
@ch c2|II|What Is God?|Monte Cassino, 1230 to 1239
@thomas boy
@at cassino
@bg maurus
@mus telucis
@amb off
When you were five they gave you away.
It was quite usual. If you had too many boys you gave one of them to God. They dressed you up, and there was a procession, with the nurse in it, and you went along the valley to the mountain. Monte Cassino is the oldest monastery there is. Saint Benedict's buried in it. And your family had been on the other side from it in the last war.
@note oblate
So it was partly to say that he was sorry. He sent twenty ounces of gold along, to mend the mills with.
@note gold
@bg cassino
They took your hand, and wrapped it in the cloth from the altar. That's how it was done. And from then on you belonged to the place, like the bell.
And the Abbot was called Landulf, the same as your father. People said that he was a relation. And your mother looked at the buildings, and the vineyards, and the seven towns that they collected the rent from. And you could see her working it out.
theodora: Be good. Do what they tell you. And sit up straight, Thomas, they'll be looking at you.
And she kissed you. She went back down the hill, with the nurse. You watched them until they got to the bend, and then you went on watching the bend.
@bg choir
@mus telucis
It was cold, and there was a great deal of singing. They got you up in the middle of the night for it. There were other boys, and they came from good families, and they ran about. You didn't run about. You'd go off by yourself, with your bit of parchment, with the alphabet on it, and look at it.
~* He wasn't a chatterer. He was quiet already, and he'd started to think things over by himself. {{garrulus}}
@note quiet
And at night it was very dark. There were twelve of you in the one room, and there was a boy called Roger, who told you that there was a dead monk in the chimney.
And you lay there and thought about it. You thought that if there was a dead monk in the chimney, he'd be a monk. He would be saying his prayers. And he'd be up there all by himself. So you said some with him. And you went to sleep.
reginald: So you were always like that.
you: I was always large. If you're large, and you keep still, they think that you're deep.
@bg scolastica
@mus quid
@amb wind
And you had a master, an old monk, who taught you to read. He had a stick, and he hardly ever used it. And one day, in the middle of the letters, you put your hand up.
@foot quidest
you*: What is God? {{quid}}
@note quidest
He told you. He was a good man, and he'd been saying his prayers for fifty years. He said that God is a spirit, who made heaven and earth.
And the next day you asked him again.
~* He went to his master anxiously, and often, and asked him, what is God? {{quid}}
He gave you a different answer. And you learned it by heart. You learned all of them by heart, they were very good.
He said that God is the one who was there before there was anything. He said that God is the one who doesn't need us, and came all the same. He said that God is why it's wrong to hit Roger. On Saint Martin's day he said that he'd been thinking about it in the night, and it was like the smell of bread, when you come in out of the cold, and you can't see where it's coming from.
You've read Saint Augustine on it, and Saint John of Damascus, and Dionysius. You've never come across that one anywhere else. And on the day after that you put your hand up.
monk: Yes, Thomas.
you: What is God?
monk: What was wrong with yesterday's?
?# master|In the schoolroom|You'd asked him every day for a month. He put his stick down. What did he do?
+ He hit you with it {no}
  He thought about it. You could see him thinking about it.
+ He went on trying to answer {ok}
  He answered you every time. He'd lie awake getting them ready. Nobody has ever been so kind to you, and you didn't notice until you were forty.
+ He told you not to ask {no}
  He was the only person you ever met who'd have been within his rights.
+ He wrote to your father {no}
  Your father wouldn't have known what the word was for.
.
? You were only five. What was it that you wanted him to say?
+ "I wanted the whole of it." {W}
  you: He kept telling me things about God. That God is good, and God is strong. It was like asking somebody what an ox is, and being told that it's brown.
  = When he was a child he asked what God is, and they told him what God is like. He said that he had never got over it.
+ "I wanted him to go on talking about it." {H}
  you: He had a particular voice, when he talked about God. He didn't have it for anything else. I'd have asked him anything, to hear him do that.
  = He asked his master the same question every day. I asked him if that was because the answers were no good. He said no, it was because they were.
+ "I wanted to see." {B}
  you: I thought that he was hiding it. I thought that there'd be a door, and he had the key, and he was waiting until I was older.
  = He told me that he thought somebody knew. He said that it's a shock to a child to find out that they're all only looking in through the same window.
.
And it was the only thing that you ever wanted to know. You've asked ten thousand other questions, and they were all that one, in different hats.
reginald: And you found out. You wrote it down. It's in the First Part.
you: What did I write, in the First Part? Right at the beginning. Before I said anything else.
He doesn't have to look it up.
@foot quidnonsit
reginald*: That we can't know what God is. Only what he isn't. {{nonsit}}
you: Well, then.
@note apophatic
@bg choir
@mus telucis
@amb off
You were happy there. You ought to say that. You got up in the dark, and sang, and there was bread, and you were allowed in the library. You thought that you'd be there till you died, and then they'd bury you under the floor, next to somebody else who'd sat up straight.
reginald: Did they feed you properly?
you: There wasn't any meat.
reginald: You wrote about that too.
?# meat|A question from the floor, in Paris, 1269|Saint Benedict told his monks not to eat meat. So if a monk does eat some, is it a mortal sin?
+ Yes. A rule's a rule {no}
  Then every line of the Rule would be a trap. You'd have a house full of damned men by Thursday.
+ No, unless it's one of the things that he actually vowed {ok}
  He promises to live by the Rule. He doesn't promise every word of it. If he had, it'd be a snare, and not a way of life.
+ It depends how good it was {no}
  It was mutton.
+ Only if the abbot sees {no}
  That's a different sin.
.
@note meat
@bg frederick
@mus eagle
@amb crowd
And then it was the Pope and the Emperor again. The Pope had excommunicated the Emperor, for the second time. And you were on top of a hill that had a view of the road.
@note excommunicated
The Emperor was Frederick. They called him the Wonder of the World. He spoke six languages, and he had an elephant. He'd written a book about hawks. He kept Saracens, and astronomers, and it was said that he had once shut a man in a barrel to see if his soul would come out through the hole. And he was your father's cousin, more or less.
@note frederick
@bg olevano
@mus eagle
@amb wind
He sent his soldiers up to the monastery, and they turned it into a fort. He threw out the monks. He left eight of them, to ring the bell.
@sfx rumble
monk: This boy oughtn't to stay here. He ought to be at a university.
He had gone to see your father about it, the old man, with his stick. He'd walked. He had never asked you why you wouldn't stop.
monk: I've told him everything I know. He's very nice about it.
And then he stood with you at the gate, while they loaded up the mule. There were soldiers in the schoolroom. You were fourteen.
monk: Thomas. That question of yours.
you: Yes, Father?
monk: If anybody tells you, you will write to me?
@pause 900
You never did write to him. That's what you were thinking about last month, on the road. You'd gone right past the bottom of the hill.
@note letterlater
= There was an old monk at Monte Cassino who taught him his letters, and he couldn't remember his name. He was very much upset by it. I said that God would know, and he said yes. He said that it was just like God, to be the only one who did.
@give question
@fx black
@ch c3|III|Naples|Naples, 1239 to 1244
@thomas boy
@at naples
@bg naples
@mus saltarello
@amb crowd
And so you went to Naples, and it was full of people shouting about fish.
You'd come out of a house where nobody raised his voice. And there were ships in from Tunis and Acre, and there was a mountain with smoke coming out of it, and everyone had an opinion. You were fourteen, and you'd got your hands over your ears, and you thought that it was the best place you'd ever seen.
@note naples
@bg lecture
The Emperor had made a university there. He'd done it all himself, with a charter. Every other university in the world had been started by teachers, or by students, or by the Pope, and he wanted one that had been started by him. He wanted lawyers. And he didn't want anybody going off to Bologna to get them.
@note university
~* We have arranged that those who are hungry for knowledge shall find in our own Kingdom the means to satisfy it, and shall not have to go begging in other countries. {{fredericus}}
You had a master for grammar, called Martin. And you had one for everything else, and he was from Ireland.
@note ireland
@bg aristotle
@mus philosopher
@amb off
Nobody knew how he had got there. He was called Peter. And he had Aristotle.
You have to understand about Aristotle. People had had a bit of him for centuries, the bit about logic, and it was like owning somebody's gloves. And now the rest had started to arrive. It came from Spain, and from Sicily. It had been Greek, and then it was in Syriac, and then it was in Arabic, and then somebody in Toledo had put it into Latin. And there was everything in it. There were stars, and animals, and the weather, and what a soul is, and how to run a town. He'd just sat down, more than three hundred years before Christ, and looked at everything there was, and written down what he saw.
@note aristotle
It was forbidden in Paris. You could be excommunicated for reading it out.
@note ban1210
In Naples they'd put it on the timetable.
? Peter of Ireland has opened it on the desk. It's the one about nature. You're allowed to touch it.
+ Start at the beginning. {W}
  You read every line. You read the ones about eels. You've never since been able to read only the part of a book that you needed.
  = He read all of Aristotle, before he was twenty. He said that you couldn't borrow a man's conclusions without the man.
+ "Can you be a good Christian, and like him this much?" {H}
  It was a real question. You were quite frightened. And Peter of Ireland said that you'd have to ask somebody cleverer than he was, and that he had an idea it might end up being you.
  = He told me that the first time he read Aristotle he felt as if he'd made friends with somebody who was going to get him into trouble.
+ "He's just looking at things." {B}
  Nobody had told you that you were allowed to do that. At Monte Cassino the world was a sort of picture book, and everything in it meant something else. And here was a man who wanted to know about a fly because it was a fly.
  = He said that it was like somebody opening a shutter. He said that the world had been there the whole time.
.
He took you all down to the harbour, one day, Peter of Ireland did. He made you stand on the steps, in a row, with the fishermen laughing at you. He asked you why the sea's salt.
~ Because God made it salt.
~ That's who. I asked you why.
And nobody knew. And he said that Aristotle had asked that too, and he'd tasted it. So you all had to get down on your stomachs and taste it. And you've thought since that there are people who believe that God's honoured if you say his name and stop there. And there are people who'll get their faces wet.
Because there are two ways of being wrong about the world. You can say that it's all there is. Or you can say that it hardly counts. And you were seventeen, and you could see that Aristotle had never met God, and you could see that he was telling the truth, and you couldn't see how both of those could be the case.
reginald: And what did you decide?
?# verum|Anybody, anywhere|Suppose that a pagan says something true. He's never been baptised. He doesn't believe in anything that you do. Where did he get it?
+ He stole it from Moses {no}
  A lot of people thought so. They'd worked out how he could have done it.
+ From the devil, as bait {no}
  The devil hasn't got any of his own.
+ From the Holy Spirit {ok}
  All of it. Whoever says it. There's only the one place where it comes from.
+ It can't really be true {no}
  Then twice two would depend on who was doing the sum.
.
@foot verum
you*: Everything that's true, no matter who says it, is from the Holy Spirit. {{verum}}
@note verum
@bg lecture
@mus saltarello
@amb crowd
They'd make you stand up at the end, and repeat the lesson. Everybody had to. And when you did it, it came out longer than it went in.
~* He repeated the lectures in a way that was deeper, and clearer, than they'd been when he had heard them from his teachers. {{repeteret}}
The others used to copy it down from you. They were friendly about it. You were the big one at the back, who never came to the tavern.
@bg vhabit
@mus salve
@amb off
@sfx bell
And then there were the friars.
You'd seen them in the street. There were two of them, in the whole city, to begin with. They wore white, with a black cloak on top. They had no horses, and no land, and they begged for their dinner. And they'd been to Paris. They preached on a box, in the market, in between the fish, in words that the fishwives could follow. And then they went home and read until two in the morning.
@note dominicans
john: You've been standing there for three days.
That was Brother John. He came from San Giuliano. He was old, and he had been in it nearly since the start, when Dominic was alive. He was the sort of man who's very quiet, and you find that you've told him everything.
@note john
you: What's it for? What you do.
@foot contemplata
john: We think about God, and then we go out and tell people what we thought.
you: Is that all?
john: It takes all day.
@note contemplata
You had been going to be an abbot. You'd have had a ring, and a horse, and seven towns. And you went back to your lodgings, and lay on the floor, and looked at it.
? It was all arranged. All you had to do was sit still. Why didn't you?
+ "Because they hadn't got anything." {W}
  you: I'd always been given to God with something attached. There was the gold, and the abbey. I wanted to see if he'd take it without.
  = He said that he'd been given to God once already, with money. He wanted to do it again properly.
+ "Because they went out and told people." {H}
  you: It's a fine thing to be a lamp. But I thought of that old man, and what it cost him, every morning, to have something to say to me. It's better to give light than only to have it.
  = He said that it's better to light things up than just to shine. I've got that somewhere. He put it in the Second Part.
+ "Because they wanted to know the same thing that I did." {B}
  you: There were a dozen of them, and they'd all been asking it. They got up in the night and asked it. I'd thought that there was something the matter with me.
  = He had thought that he was the only one. And then he went into the friars' house, and they were having an argument about it over the washing-up.
.
~* A brother there saw a vision about him, three times. It was as if light was coming out of his face, like the sun, and everybody was lit up by it, a long way off. {{splendor}}
@note vision
you: He might have mentioned it.
reginald: He told everybody else.
You were nineteen. It was April. They cut your hair off in a ring, and they put it on you, over your head, the white wool. It was very heavy, and it smelled of somebody else. And you thought, that's that, then. Nobody will ever bother about me again.
@thomas novice
@note habit
?# hearsay|At the castle|The farmers heard about it first. They came in from the fields and told your mother, and some of them were weeping. What did she do?
+ She wept too {no}
  She didn't do that until afterwards. She never did it in front of people.
+ She sent for her horse {ok}
  She was on the road by noon, with everybody in the house who could ride.
+ She said that the hermit had been right {no}
  She did think of it. She thought of it all the way to Naples.
+ She wrote to the Pope {no}
  That was the second thing that she did.
.
@bg vmother
@mus chase
@sfx hooves
@amb wind
john: Thomas. Have you got your shoes on?
@fx black
@ch c4|IV|The Spring|Naples to Acquapendente, 1244
@thomas novice
@at terracina
@bg terracina
@mus chase
@amb birds
They took you out by the back. There were four of them, and you, and it was a thousand miles to Paris. You were walking along the sea at Terracina, in white, and you could be seen from anywhere.
@note flight
john: She says that she only wants to talk to you.
you: She may do.
john: She has brought thirty men.
~* She came to Naples rejoicing. She meant to comfort her son, and strengthen him in what he'd chosen. But the brothers didn't know what was in the good mother's mind. {{consolari}}
@note motive
You've read that. It was Brother William who said so, and he's a kind man. And she used to say so too, later on. You never argued with her about it.
@bg courtyard
@at rome
@amb birds
So you got to Rome, to Santa Sabina, up on the hill. And you were there for two days. You had just been shown the orange tree that Saint Dominic planted, when somebody came running up to say that there was a lady at the gate.
@note orange
theodora: I want to see my son.
~ He's at prayer, my lady.
theodora: He's been at prayer since Terracina. Tell him that it's his mother.
And you were standing behind the door. You could hear her. You could hear her breathing.
? She hadn't come all that way to hurt you. She'd come all the way from Naples on a horse, and she was fifty. There was about an inch of wood between you.
+ "I put my hand on the door." {W}
  you: I didn't open it. I'd like you to put that. I've never told anybody that I was there.
  = He was behind the door, and she asked for him, and he didn't say anything. He told me to write it just like that, and not to say why.
+ "I asked them to take her some water." {H}
  They took it out to her, in a good cup. She sent it back. And then she drank it after all.
  = His mother came as far as Rome. He didn't see her. He had them take her something to drink.
+ "I knew that if I saw her I would go." {B}
  you: People say that I was brave. I was nineteen, and I knew exactly what would happen if she cried.
  = He said that there are some arguments that you can't answer, so you have to not be there.
.
~* She'd followed him, out of a mother's love, all the way to Rome. And she went without the reward of it, which was to see him. {{privatur}}
So she got back on her horse. And she wrote a letter.
@bg frederick
@at acquapendente
@mus eagle
@amb crowd
Your brothers were with the Emperor. He was in Tuscany that spring, with the army, in the country near Acquapendente. You had a brother called Rainald, who was a knight. He wrote poems, too, about ladies. You were fonder of him than of anyone.
@note rainald
And the letter came, in the middle of everything, with your mother's seal on it.
~* As they valued their mother's blessing, they were to get hold of Thomas, their brother, whom the Friars Preachers were smuggling out of the Kingdom, and send him home to her under a good guard. {{captio}}
They showed it to the Emperor. He thought that it was very funny. He said yes.
rainald: He's about this high, and about this wide. He'll be the one reading.
So they put men on all the roads.
@bg fountain
@mus spring
@amb birds
And it was a hot day, in May. You'd been walking since it got light. And there was a spring, with some trees, and the five of you sat down, and you took your shoes off.
You were perfectly happy. You had your feet in the water. Brother John had a piece of bread, and he was dividing it into five, and being fair about it.
@note spring
@bg vseized
@mus seizure
@amb crowd
@sfx hooves
And then there were horses all round you.
rainald: Hello, Thomas.
you: Hello, Rainald.
rainald: You look ridiculous. Take that off, and we'll say no more about it.
~* They came at him as if they were enemies, and not his brothers. {{irruerent}}
?# habit|By the spring|Two of them had got you by the arms. They were going to have the habit off you, there and then, and put you in something decent. What did you do?
+ You fought them {no}
  You were a good deal bigger than any of them. It never crossed your mind.
+ You wrapped it round yourself, and held on {ok}
  You just held on to it. They pulled, and you didn't say anything. They couldn't get it off you without breaking your arms, and your brother told them to stop.
+ You let them have it {no}
  You gave away a good many clothes in your life. Not that one.
+ You quoted Aristotle {no}
  You thought of something, and it was rather good. You decided that it wasn't the time.
.
@note gripped
It was the parchment all over again. Somebody had put something in your hand, and you'd shut your fist.
rainald: All right. All right! He can come in his nightshirt.
They let the others go. Brother John was standing in the road with the bread. And they put you up on a horse, and it sighed.
@note fiveprisoners
= I asked if he had been angry with his brother. He said no. He said that Rainald kept looking round at him the whole way home, and he'd got his jaw stuck out, and he was nearly crying. He said that he had never seen anyone so ashamed of doing what his mother told him.
@give shoes
@bg castle
@at montesangiovanni
@mus seizure
@amb wind
And it was four days, south, past everybody's fields. People came out to look.
He wouldn't look at you, the first day. He rode in front. He had his back very straight.
And the second night it rained, and they put you in a barn, with a man on the door. And he came in, with a lantern, and he stood about. He had brought you some cheese.
rainald: I'm still writing, you know.
you: Are you? Say one.
rainald: You won't like it. It's about a girl.
you: I've heard of them.
He sat down in the straw, and he said it. It was about a lady, who wouldn't look at him, and he was going to die of it. It was rather long. And he forgot a line, near the end, and he shut his eyes and tried to get it back. And you could see just what he'd looked like when he was seven, with the blanket on.
@note rainaldpoet
? He'd opened his eyes. He wanted to know what you thought. He had just arrested you.
+ "I don't think that she's listening." {W}
  rainald: No. I don't think so either.
  He laughed. He said that he'd known you would say what was wrong with it. He said that it was why he had asked.
  = His brother read him a poem, on the way to prison. He said that it wasn't good, but it was finished, and there are a great many people who can't say that.
+ "I liked the part with the window." {H}
  rainald: Did you? I nearly took that out.
  And he told you how he'd come to think of it. It took him about an hour. The man on the door had gone to sleep.
  = His brother sat up with him, in a barn, and told him about a girl. He says that it was the last time that they ever talked. He has never forgotten the part with the window.
+ "You don't want her. You want what you see in her." {B}
  rainald: And what's that?
  you: I don't know. But you won't die of it.
  He looked at you for a bit. He said, you're going to be very hard to talk to, when you're old.
  = He told his brother, in a barn, that there's no one in the world that you could love that much. He said that it must be for somebody else, and it's been handed in at the wrong house.
.
you: I'm in the Order of Preachers, Rainald. I've promised.
rainald: You promised before that. We all saw you. You were five. You had a little hat on.
It was actually quite a good point. You thought about it as far as Anagni.
@fx black
@ch c5|V|The Tower|Monte San Giovanni and Roccasecca, 1244 to 1245
@thomas novice
@at montesangiovanni
@bg vprison
@mus tower
@amb wind
@sfx thud
It was your own family's castle. So it was a very comfortable sort of prison. There were rugs.
@note tower
theodora: There you are.
She looked at you for a long time. She had been chasing you for a month, and now that she'd got you she didn't know where to start. So she did up your collar.
theodora: You've got thin.
you: No, Mother.
theodora: You'll stay here until you've thought about it.
you: I have thought about it.
theodora: Well, you can think about it again.
And she went out, and you heard the key. And then you heard her stop on the stairs. She was there for some time. And then she went down.
@bg stair
@amb off
You'd asked for one thing. You'd asked the brothers to let you have a Bible, and a breviary, and somebody got them to you. So you sat down by the window, and you opened it at the beginning. In the beginning.
@note bible
~* He read the whole of the Bible there. And he learned the text of the Sentences. {{carcer}}
You didn't only read it. You ate it. By the time that you got out there were only a few verses in the whole thing that you'd have had to look up.
@note bymemory
They used to send people up. There was one every day, like a remedy. They sent the priest. They sent an uncle, who cried. They sent the man who looked after the horses, because you'd always liked him.
@mus marottam
And they sent your sister.
marotta: They say that I'm to talk you out of it. They say that you listen to me.
you: I do listen to you.
marotta: Then put on some proper clothes, and come down to dinner.
That was Marotta. She was the eldest. She was beautiful, and she knew it, and it bored her. She'd have run the whole Kingdom rather well, if anyone had thought of asking.
@note marotta
And she sat down on the chest, with all her skirts, and looked at the book. She couldn't read the Latin.
marotta: What does it say?
?# sister|In the tower|She had been sent to change your mind. She came back the next day, and the day after. What happened?
+ You came down to dinner {no}
  They kept it hot for you. They kept it hot for a year.
+ She stopped speaking to you {no}
  It would have been quieter.
+ She became a nun {ok}
  A Benedictine. She ended up as the abbess of Santa Maria in Capua. Your mother had sent her up to get one of you back, and now she was down two.
+ She helped you to escape {no}
  That was later. And it was another sister who got the blame.
.
@bg vsister
~* He started to bear fruit there, by teaching. He talked to the sister that they had sent to lead him astray, and she came to love God, and to think very little of the world. {{soror}}
you: I only translated it for her. She did the rest.
@bg stair
@mus marottam
@amb crickets
And there was one evening when she'd got the book herself, and she'd let it fall open. She had started to be able to pick out the words.
marotta: Thomas. What's this one?
you: That's the Song of Songs.
marotta: It says, kiss me.
You went and looked. It did say that.
marotta: It says that his hair's as black as a raven. It says that she went round the town looking for him, in the middle of the night, and the watchmen hit her. Is this really in the Bible?
you: It's right in the middle.
marotta: What's it doing there?
And you didn't know. You said that it was about the soul, and God. You'd read that somewhere. And she gave you a look.
marotta: I've had eleven people ask to marry me. Not one of them ever talked to me like that.
you: I'll look it up. I'll tell you when I've found out.
And she went on reading it, by herself, with her finger under the line. And she'd got a colour in her face. And she cut her hair off on the Friday.
@note songtower
@bg stair
@mus tower
@amb crickets
So your mother came herself.
theodora: I can't send anybody else. I've only got so many daughters.
She'd brought her sewing. She sat where the light was. And she didn't shout. You'd been ready for shouting.
theodora: I had nine of you. I've buried some. I'm not asking you to be a soldier, Thomas. I said that you could be a monk. I said that you could be an abbot! I only ask you not to be a beggar. Is that so much? People stop me. They say, we saw your boy, he was asking for bread.
You didn't know what to say. She was your mother, and God says to honour her. He says it in stone.
reginald: I'd like to do this one, Father. Shall I do it?
you: You do the objections. You've got a mother.
@art a1|Whether he ought to be a friar when his mother had said no
= It seems that not ¦ "Honour your father and your mother" is a commandment. Nobody's commanded to be a friar. So he ought to do the thing that he was told to, first.
= Moreover ¦ A slave can't run away and be a monk unless his master lets him. And a son owes more to his mother than a slave owes to anyone.
= Moreover ¦ She'd only just got him back.
reginald: That isn't in the book.
you: It's the best of the three.
@foot retia
= On the contrary ¦ James and John were mending their nets, and he called them. They left their nets, and their father. He was sitting in the boat.
? And now you have to answer. She's still sitting there, with her needle, and it's thirty years ago.
+ "If she had needed me, I couldn't have gone." {H rec}
  = I answer that ¦ If they've nobody else to look after them, he mustn't leave them, and he can't call it God. It would be a sin. But if they aren't in want, and it's only that they wish he wouldn't, then he may go.
+ "I don't belong to her. She doesn't belong to me." {W rec}
  = I answer that ¦ A slave belongs to his master. A son doesn't belong to anybody. He's a whole person, once he's grown, and he's free to hand himself over to whom he likes. She gave him everything except himself. She couldn't. It wasn't hers.
+ "It depends whose voice it is." {B rec}
  = I answer that ¦ It isn't that one commandment's bigger than another. It's that we ought to listen to the Father of spirits, and live. If you can hear two people calling you, and one of them's God, you aren't being rude to the other one.
.
= To the third ¦ That's true.
@art end
@note article1
You did write it, in the end, in the Second Part. Question one hundred and eighty-nine. You made it as clear as you could. And while you were doing it you had that window in front of you, and her head bent down, and she was biting off the thread.
reginald: What did you say to her, really?
you: I said that I was sorry about the shirt. She'd been mending my shirt.
@bg vprison
@mus seizure
@amb wind
And then your brothers came back from the army.
They'd been told that it was all going very nicely. And there you were, still in it, and your sister had cut her hair.
@sfx shout
They tore it off you. They weren't gentle this time. They tore it right down the front, so that you'd be ashamed to be seen in it, and you'd have to ask them for something else.
~* He put up with it very patiently. And he wrapped himself in the rags. {{semicintiis}}
@note torn
you: It was warmer than it looked.
And Rainald laughed. He couldn't help it. And then he stopped laughing, and he looked at you as though you were a castle.
@bg stair
@mus night1
@amb crickets
So they tried one more thing. And they were young men, and soldiers, and it was the only other thing that they could think of.
It was late, and it was winter. You'd got a good fire. And the door opened, and it was a girl.
She was very beautiful. She'd been dressed for it. She'd come up from the town, and somebody had given her some money, and told her that there was a young man who was lonely.
@note girl
~* They sent this against him, when he was by himself. Towers have been shaken by it, and rocks have gone soft, and cedars of Lebanon have come down. {{turres}}
And you were nineteen. And you aren't made of wood. You looked at her, and you felt all of it, every bit, like a horse getting up.
?! It's very warm in here. She's shut the door behind her.
+ Explain the position to her. => Explain it to her from the other side of the room.
  You did think of it. There was a distinction that you could have made. You could hear it beginning to take a very long time.
+ Look at the floor. => Look at the fire.
  There was a log in it that was burning at one end.
+ Say a prayer. => Pick up the log.
  It was nearest.
.
@bg vbrand
@mus brand
@sfx gasp
@fx shake
You went at her with it. You were an enormous young man in rags, with your eyes sticking out, waving a burning log. She went down those stairs without touching them.
@note brand
And you slammed the door. And you took the end of the log, where it was black, and you drew a cross on the wall with it, a big one. And then you went down on your knees, and you shook.
? He's put the pen down. He wants to know if you hated her.
+ "I was never angry with her. Not for a minute." {H}
  you: She was cold, and somebody had paid her. I've prayed for that girl every day since. I never knew what she was called.
  = He never knew her name. He has prayed for her for thirty years. I asked him what he called her, when he did it, and he said "that lady".
+ "I wasn't driving out a girl." {W}
  you: I'd have gone in two pieces, Reginald. There'd have been one of me that had promised, and one that had changed his mind. I wasn't fighting her. I was trying to stay one man.
  = He said that being chaste isn't about having nothing in you. He said that it's all in there, and the thing is to have it all going the same way.
+ "I was wide awake. That's all I remember." {B}
  you: They say that it's a passion, and it clouds the mind. It didn't feel like a cloud. I could see every stone in that wall.
  = He told me that he'd never been so frightened, before or since, except by thunder.
.
@bg temptation
@mus girdlem
@amb off
@fx white1
You must have gone to sleep there. You'd been crying, and you were on the floor. And there were two of them, one on each side.
@foot girdle
~* We've come from God. We put this on you, this belt of chastity, that you asked him for. And nothing will ever break it. {{cingulo}}
@bg vgirdle
And they pulled it tight.
It hurt so much that you woke up yelling, and people came. And they asked you what it was. And you said that it was nothing.
@note girdle
You've told Reginald about that, and nobody else. You made him promise.
reginald: I didn't tell a soul.
you: You told William.
reginald: He asked me, Father.
@bg girdle
It was like being picked up. You'd been holding on, ever since the spring, and your hands had gone numb. And somebody had come up behind you, and tied it in a knot.
~* After that he never felt the thing break, until he died. {{fractura}}
And then it got light, and there was a black cross on the wall. They never managed to scrub it off.
@note wallcross
= He told me this before, when we were in Rome. I said then that it was because he was so holy. He said that it was because he was so frightened, and God is sorry for people.
@work fallacies
@fx black
@ch c6|VI|The Rope|Roccasecca, 1245
@thomas novice
@at roccasecca
@bg castle
@mus rope
@amb birds
You were there for more than a year. They moved you back to Roccasecca, where it was easier to do the cooking.
@note howlong
And Brother John used to come and see you.
He'd walk up from Naples. It's seventy miles. He said that he was visiting the chapel, and your mother gave him a drink, and they talked about the harvest. And she always remarked on what a stout man he had got to be, for somebody who lived on alms.
@note johnvisits
?# john|In your room, with the door shut|He came in, and he sat down, and he was perspiring. What was he up to?
+ He'd got a rope round his waist {no}
  Not yet.
+ He was wearing two habits {ok}
  One was his, and one was for you. He took the top one off and left it there. You went through a good many.
+ He had books in his sleeves {no}
  He did have one or two. But that wasn't why he was hot.
+ He had been eating {no}
  He never ate. It was very bad for the disguise.
.
~* He put the habits on, and took them off again in the room, and left them, so that the young man shouldn't go without. {{tunicas}}
reginald: Wasn't that a lie, though?
?# lie|In the Second Part|Your mother says to him, what a stout man you are, Brother John. He knows perfectly well why. He's wearing two habits. Is he allowed to say, it's the good food here, my lady?
+ Yes. It's for a good reason {no}
  You'd have liked to say so. A lot of people do say so. You never would.
+ Yes. She's in the wrong herself {no}
  Two wrongs make two.
+ No. But he needn't say anything {ok}
  He can't tell her a lie. Not for you, and not for anybody. But he hasn't got to tell her everything that he knows. He can drink his wine, and look at the view.
+ No. He has to tell her {no}
  You may cover up the truth. You just can't swap it for something else.
.
@note lies
And he did look at the view. She said something about it every time, and he'd say that it was a very fine valley.
@bg stair
@mus marottam
@amb crickets
You taught your sisters. You taught them out of the Bible, in the evenings, in the window. Your mother used to come and stand at the door. She said that it was to see about the lamp.
And it was the younger ones too, by then. There was Theodora, who'd been called after your mother. She was about fifteen, and she used to argue.
@note theodora2
countess: But why didn't he just make us so that we couldn't go wrong?
you: What do you think?
countess: I think that he didn't want a lot of spoons.
It was the best answer that you ever had to that. You've never been able to fit it in.
@bg vrope
@mus rope
@amb crickets
And then your mother had had enough.
She didn't say so. She couldn't. She'd told everybody that you would never set foot outside until you'd changed your mind, and she was not a woman who'd been wrong before. But things had altered. The Pope had put the Emperor out of the Church again, and out of his crown. Your brothers had begun to wonder which side they were on.
@note deposed
And one night the man who was supposed to be outside your door had gone to have his supper. And the window was open. And there was a rope.
theodora: I'm going up to bed. I've got a headache. I don't want to be disturbed by anybody. Whatever they hear.
~* His mother prudently took no notice. She let him be let down from the window of the castle on a rope. {{fenestra}}
@note rope
?! It's a good thick rope. It's about forty feet. You have a look at it, and then you have a look at yourself.
+ Trust in God. => Trust in God, and use both hands.
  The one doesn't get in the way of the other. You've always said so.
+ Wait for a basket. => There's a basket.
  Your sister had thought of it. She'd had a good look at you too.
+ Say goodbye to your mother. => There's a light on, in the window underneath.
  It was hers. You went past it. She was standing there, with her back to you, and she'd got one hand flat against the glass.
.
@sfx squeak
john: Steady. Steady! There are only four of us.
You came down like a load of wheat. They all got hold of you. You had a Bible on a string round your neck, and it hit Brother John on the head.
~* They took him with joy, and brought him to Naples, exulting in the Lord, as though they'd got Joseph back. {{ioseph}}
@bg rocca
@mus nanna
@amb crickets
You looked back, when you'd got to the road. There was still a light on. And then there wasn't.
? She'd let you go. And she'd never say so, and you would never be able to thank her for it.
+ "I ought to have gone back up, and said it." {W}
  you: I wrote it in a book instead. I said that we owe our parents more than we can ever pay them. I don't suppose that she saw it.
  = He said that there are three debts that nobody can ever pay back. There's God, and your mother and father, and whoever taught you.
+ "I think that she knew." {H}
  you: I'd left my shirt on the bed. I'd folded it.
  = His mother let him out herself, and she pretended that she hadn't. He pretended too. They were both very pleased with themselves for the rest of her life.
+ "It was the only lie that she ever told." {B}
  you: And she told it so that I could go and do what the hermit said. I've never known where to put that.
  = He said that his mother never told a lie, except once, with a headache.
.
~* She'd seen that it was going to come true in her son, all that the hermit had foretold. And she didn't want to look as if she was fighting against the providence of God. {{impugnare}}
@note motherend
= I said that I thought she must have been a very hard woman. He looked at me. He said that she'd held on to him with both hands for a year and a half, and then she opened them. He said that he'd only ever managed the first part.
@thomas novice
@bg pass
@at alps
@mus snowroad
@amb wind
And so you were twenty. And they took you to Rome, and the Master of the Order looked at you, and he said that it might be a good idea to have you a bit further away from your family. About a thousand miles.
@note north
It was October. You walked over the Alps in sandals.
john: You don't say very much, do you?
you: I was thinking.
john: What about?
You'd seen what God wasn't, for a year, through a small window. He wasn't a castle. He wasn't an abbey, with seven towns. He wasn't even your mother, and you had thought for some time that he might be.
you: I was wondering what was for dinner.
He laughed so much that he had to sit down. And it was quite true, too.
@fx black
@ch c7|VII|The Dumb Ox|Cologne, 1248 to 1252
@part II|On the contrary
@thomas novice
@at cologne
@bg domhof
@mus meienzit
@amb crowd
They kept you in Paris for three years, to finish you off. And then you went on to Cologne, because there was a man there.
@note route
It was raining. It's a big grey town on a big grey river. They were just going to start on a cathedral, and there was a hole in the ground for it, and it was the largest hole that you had ever seen.
And you asked at the friary for Master Albert. They said that he was in the yard, and he was on his knees.
@bg maubert
@mus albertm
@amb off
You thought that he was praying. So you waited.
albert: Don't come any closer. You'll tread on them.
It was ants. He'd got a straw in his hand, and he was taking the antennae off one of them, to see what it would do.
@note ants
albert: It can't find the others. Look at that! It doesn't know where it is. So that's what they're for. Write that down. Who are you?
you: I'm Thomas, Master. They've sent me.
albert: Are you any good?
You thought about it.
you: I don't know, Master.
albert: No. Well, stand out of the light.
@note albert
He was a Swabian, about fifty. He was small, and he walked everywhere. He had walked across most of Germany, and he used to stop and look at things, and it took him a very long time to get anywhere. And there was nothing that he wasn't interested in. He used to ask fishermen about dolphins. He had offered some iron to an ostrich.
@note ostrich
?# ostrich|In the yard at Cologne|It says in all the old books that an ostrich can digest iron. So he got hold of an ostrich. What happened?
+ It ate a horseshoe {no}
  That's in the old books too.
+ It wouldn't touch it {ok}
  He tried several ostriches. He cut it up small. And he put in his book, they say that it eats iron, but it didn't when I gave it some. Everybody else in Europe had been copying that down for a thousand years.
+ It kicked him {no}
  He'd have been pleased. He'd have asked it to do it again.
+ It died, and he was sorry {no}
  He was fond of them. He would have kept one, if the Prior had let him.
.
@bg lesson
@mus albertm
And there he was, the next morning, and he was lecturing on God. It was the same voice.
You'd been waiting all your life for somebody like that. He didn't think that there were two lots of things, and you had to choose. He'd go straight from the Holy Trinity to what was the matter with the hens.
~* The boy was glad to have found what he was looking for, so soon. And since he was thirsty, he wanted to drink. {{siliret}}
And so you didn't say a word. You didn't want to miss any.
@bg bull
@mus ox
@amb birds
Nobody had ever seen a student like you. You were bigger than the door. You never asked anything. You never answered anything. You sat there on the end of the bench, and you wrote it all down, in a hand that no one could read, and when they said good morning you went red.
So they had a name for you.
@foot bos
~* The dumb ox. That's what they used to call him. {{bos}}
@note ox
It wasn't meant unkindly. Well, it was. It was meant the way that young men mean things.
@bg maubert
@amb crowd
~ Brother Thomas! Quick! Come and look! There's an ox flying past!
?# flying|At the window|They were all at the window, pointing. What did you do?
+ You went on reading {no}
  You did want to go on reading.
+ You went and had a look {ok}
  You got up, and you went over to the window, and you put your head out. They were lying on the floor.
+ You explained why it couldn't {no}
  You'd have been there until supper.
+ You threw something {no}
  You only ever did that the once.
.
? They laughed until they were crying. And you stood there, and waited until they'd finished.
+ "I thought it likelier than a friar telling a lie." {W}
  That was the end of the laughing. You hadn't meant it to be. You were only telling them how you had worked it out.
  = They told him that an ox was flying. He said that he'd have been less surprised to see an ox fly than to hear a friar tell a lie. They say that he said that. I asked him, and he went red.
+ "You were all enjoying it so much." {H}
  And you smiled at them. It hadn't struck them that you might have been able to see it from where you were sitting.
  = I asked him if he had known that there wasn't an ox. He said that they'd gone to a lot of trouble.
+ "I've never seen one. I didn't want to miss it." {B}
  And that was true as well. You were still looking.
  = He said that there was only a small chance of it. But it would have been such a pity not to have looked.
.
@note flying
?# mirth|In the Second Part|Is it a sin to have no sense of humour?
+ No. It's a cross to be borne {no}
  By the others.
+ Yes {ok}
  A small one. It's against reason to be a burden to people. If a man never says anything funny, and he can't bear it when somebody else does, he's spoiling it for them, and he ought to stop.
+ No. It's better to be solemn {no}
  You had that from several people. You gave it as the first objection.
+ Only on feast days {no}
  It's worse on feast days.
.
@note mirth
@bg stair
@mus albertm
@amb rain
And there was one of them who was sorry for you. He was a nice boy. He came and sat by you one evening, when it was wet, and he asked you if you were finding it difficult. It was Dionysius, on the Names of God. Everybody was finding it difficult. He said that he'd go through it with you.
You said that it was very good of him. And it was.
So he started. And he was doing very well. And then there was a place where he went wrong, and then he went wrong again, trying to get back. And he stopped, and he'd got his finger on the page.
?! You don't want to hurt his feelings. And it's raining, and there's nobody about.
+ Say nothing. => Say, could it possibly mean this?
  And it did mean that. And then there was the next bit, which followed from it.
+ Nod. => Say, and I think that he says somewhere else...
  He had let go of the book by now.
+ Thank him, and go to bed. => Go right through to the end.
  And you put in several things that Master Albert had left out.
.
~* He repeated the lesson to him clearly. And he added a good many things that the Master hadn't said. {{supplevit}}
He didn't say anything for a minute. And then he asked you if you'd mind helping him, instead. And you said yes. And you made him promise that he wouldn't tell anyone.
@note helper
@bg books
@amb off
It lasted for about three weeks. And then you dropped a piece of paper outside your door.
It was a question that Albert had set. It was a horrible one. You'd been doing it for your own amusement. Somebody picked it up, and he took it to the Master, and the Master held it to the window. And nobody could read it, and he turned it round, and then he read it.
albert: Whose is this?
@bg valbert
@mus ox
@amb crowd
So they made you do it out loud. That's how it's done. You stand up in front of everybody, and the Master throws things at you, and you've got to answer.
You'd been up all night. You had been in the chapel. You got up, and the bench got up with you, and you heard somebody at the back going moo.
And you began. You made a distinction. It was quite a small one. And then you didn't say anything else, because after that there wasn't anything left.
albert*: Brother Thomas, you seem to have got it wrong. You're supposed to be the one who answers questions. You're talking like the Master, who settles them. {{respondens}}
you*: Master, I can't see any other way to answer it. {{respondens}}
albert*: Then let's see you answer me, with that distinction of yours. {{respondens}}
And he let you have it. He had four arguments, and he'd been saving them. They were so good that he was quite sure he'd got you.
@note disputation
@mus oxslow
And you took them one at a time. You said what he had said. You said it slightly better. And then you put each one down where it belonged, as you'd put a chair back against the wall.
It was very quiet. There wasn't anybody mooing.
@bg bull
@mus bellow
@fx shake
@sfx rumble
@foot mugitum
albert*: We call him the dumb ox. I tell you that he's going to bellow one day, so loud that they'll hear him all over the world. {{mugitum}}
@note bellow
@bg stair
@mus albertm
@amb crickets
And you went and sat down. And at supper you were on the end of the bench. And they passed you the salt, and nobody quite liked to say anything.
You asked him, much later on. You asked him what he'd seen. And he said, oh, I'd been watching you for a year. You never took your eyes off anything.
@bg domhof
@mus meienzit
@amb birds
So he had you with him after that, and he took you about. He showed you how to look at a wasp. In August they laid the first stone of the cathedral, and the two of you were standing there in your clean habits, in the mud.
@note cathedral
albert: I shan't see it finished. Nor will you. What do you suppose makes a thing beautiful?
you: Dionysius says...
albert: I know what he says. I'm asking you.
@foot pulchritudo
? There was a hole in the ground. There was a man with a plumb line. And the sun had come out, and there was some glass lying on a cart.
+ "That it's whole. That it's all there." {W rec}
  you: If you broke a piece off, it would be ugly. So it's got to have everything that belongs to it.
  albert: That's one.
  = Master Albert asked him once what makes a thing beautiful. He said, that there's nothing missing. He said that it was the first thing that he'd got to, and he has come back to it.
+ "That the parts are right for each other." {H rec}
  you: The tower wants to be that height, because the door's that height. It's the same with people. It's as if they're listening to one another.
  albert: That's one.
  = Master Albert asked him what makes a thing beautiful. He said, that the parts agree. He said that most of what we call ugly is something that's very good, and it's in the wrong place.
+ "That it shines." {B rec}
  you: You can see what it is. It's so much itself that it comes out at you. It's like being told something.
  albert: That's one.
  = Master Albert asked him what makes a thing beautiful. He said, brightness. He said that you might call it the thing telling you its name.
.
albert: There are three. You'll want the other two.
@note beauty
@bg storm
@mus rainaldm
@amb rain
And there was a letter from home.
They'd changed sides, your brothers. The whole family had gone over to the Pope. And there had been some sort of plot against the Emperor, and it went wrong. And he'd caught Rainald.
@note rainald2
He had him put to death. He was the same man who had laughed, and said yes, and let him go and fetch you. And they'd burned down the castle, or a good part of it, and your mother was living in somebody else's house, on the Pope's side of the river, and she hadn't got anything.
@note ruin
~ She says that he can have Monte Cassino now, if he wants it. It's been arranged. He can be abbot, and he can keep the white habit on. The Pope doesn't mind.
@note abbacy
? It would have saved them. There were seven towns. You could have taken all of them in. And you had the letter in your hand.
+ "I said no. I'd like you to put down that it was hard." {W rec}
  you: I got them something, in the end. I asked the Pope, and he was good about it. But I wouldn't be an abbot. And I lay awake.
  = His family lost everything, and he was offered an abbey, and he wouldn't have it. He told me to put that it was the worst letter he ever wrote, and that he wasn't sure.
+ "I wrote to my mother first." {H}
  you: I didn't say no to the Pope until I'd told her why. She wrote back. She said, I know perfectly well why. She said, are you eating?
  = His mother got him the offer of Monte Cassino a second time. I asked if she was angry when he wouldn't. He said that she'd have thought less of him.
+ "I thought about Rainald on the horse." {B}
  you: He'd got on the right side in the end, and it killed him. And I thought, well, he did that. I could at least go on doing this.
  = His brother was killed by the Emperor, for being faithful to the Church. He kept a poem of his. It's about a lady, and it isn't very good.
.
You used to ask God about him. You asked every day what had become of Rainald. You didn't get an answer to that for twenty years.
@give abbey
@fx black
@ch c8|VIII|The Ban|Paris, 1252 to 1257
@thomas novice
@at paris
@bg paris
@mus sederunt
@amb crowd
They wanted somebody for Paris. And Albert wrote and told them that it was you.
@note letteralbert
You didn't want to go. You said that you weren't ready. And they said that they hadn't asked you that.
There isn't anywhere like it. There's a river, with an island in it, and there's a church on the island. And on the left bank there are thousands of students. They come from everywhere. They talk Latin, because it's the only thing that they've got in common, and they fight the butchers. There were four masters of theology to every street. It was where people found out what was true. If Paris said so, it was.
@note paris
And you had a room in the Rue Saint-Jacques, and a class.
@bg vparis
@mus newm
~* He brought up new questions when he taught. He found a new way of settling them, and it was clear. He brought new reasons. And anyone who heard him teach these new things, with new arguments, couldn't doubt that God had lit him up with a new light. {{novos}}
@note new
reginald: That's six.
you: Seven, in the Latin. Poor William. He meant it kindly. It's the worst thing that you can say about anybody in Paris.
You hadn't thought that it was new. You had thought that it was what everybody meant.
@work sentences
@bg library
@amb quills
And some of the young ones couldn't make head or tail of Aristotle. They asked if you'd write something short. So you did. It was about what it means to say that something is.
@work ens
You look at a horse. And you know what a horse is, you could draw one. And that won't tell you whether there's a horse in the yard. So there's what a thing is, and there's that it is. And nobody has the second one by rights. It's been given to him. You've got it at this minute, and you aren't doing anything to keep it up.
@foot esse
@note esse
reginald: I've never understood that.
you: You're sitting there, aren't you?
reginald: Yes.
you: Well, you needn't have been.
@pause 700
@bg winter
@mus sederunt
@amb wind
And then there was the trouble.
The other masters didn't like the friars. And you could see why. They had their chairs, and their fees, and their own students. And then these people arrived in bare feet, who did it for nothing, and were good at it. And when the university went on strike, over a brawl, and some students had been killed, all of the masters stopped teaching, except for the friars.
@note strike
saintamour: They call themselves poor. They live in very fine houses. They call themselves humble, and they want to be called Master. They go about from door to door, they creep into people's houses, and they get round the women. I'm only quoting. It's in Saint Paul. He says that they'll come in the last days.
That was William of Saint-Amour. He was a canon, and he was very able. He'd written it all up, in a book. He called it On the Dangers of the Last Times. It said that the friars were the danger.
@note saintamour
@bg vexpelled
@mus mob
@amb crowd
@sfx shout
So they used to throw things at you in the street. It was straw, mostly, and filth. And there was mud, and there were some songs, and they had good tunes.
@note songs
As soon as anybody saw a friar they'd all come running. It came down on your head out of the windows.
@note humbert
The King had to send his archers to stand round the house, day and night. You gave your lectures with a guard on the door.
@note archers
There was one of them who used to stand just inside, because of the wind. He was from Gascony. He'd got a broken nose. And he was there for the whole of Lent, leaning on the wall, with his bow. And it was on the Fourth Book of the Sentences. And when you'd finished, one morning, he put his hand up.
~ If you don't mind my asking. What was the matter with the first one?
you: The first what?
~ The first reason. You said that there were three, and the second one's better. I couldn't see what was the matter with the first.
And you thought about it. And there wasn't anything the matter with it. You had to go back, the next day, and tell them all. He was very nice about it. He said that it was the sort of thing that anyone might do.
?# beadle|Saint-Jacques, on Palm Sunday|You were up in the pulpit, in the middle of the sermon. There was a man called Guillot. He was the beadle for the students from Picardy. What did he do?
+ He threw a cabbage {no}
  They didn't throw food. They were students.
+ He fell asleep {no}
  Somebody always does.
+ He stood up and read out a pamphlet against you {ok}
  He read it from beginning to end. Everybody was there, the clergy and the people. You waited till he'd done, and then you went on from where you'd been.
+ He asked a question {no}
  You'd have been delighted.
.
@note guillot
? How did you stand it? You were thirty. You'd been shut up by your own family, and now it was everybody else.
+ "I thought about what they were saying. Some of it was true." {W}
  you: We did have rather a nice house.
  = When people threw mud at him he used to go home and look up what they'd said. If there was anything in it, he told the Prior.
+ "I was with other people. It makes a difference." {H}
  you: You should have seen them, Reginald. There were forty of us at supper, and we'd all got straw in our hair.
  = He said that there was a good deal of laughing at Saint-Jacques that winter. He said that they'd never liked each other so much.
+ "They'd made a mistake. I thought that I could show them." {B}
  you: I was sure that if it was only put clearly enough they would stop. It's a great fault of mine.
  = He really did believe that they'd stop, if somebody explained it properly. I've never known him to believe anything else about anyone.
.
@bg vbona
@mus bonam
@amb off
And there was one other who'd got it as badly as you had, and he was a Franciscan. He was an Italian too, from up near Viterbo. He was called Bonaventure.
@note bonaventure
You didn't agree about anything. He thought that you'd let a pagan into church, and given him the best seat. You thought that he was inclined to go off the ground. You used to have dinner together.
bonaventure: You ask how a thing can be known. I ask why anyone would want to, if it wasn't to love it.
you: You couldn't love it if you didn't know it was there.
bonaventure: And would you have gone and looked?
It's been going on for twenty years. Neither of you has ever won it.
@bg desk
@mus saintm
@amb quills
And they asked you to answer William. The whole Order was waiting for it. And you got his book, and read it twice, and you sharpened your pen.
@work impugnantes
@art a2|Whether a friar ought to be allowed to teach
saintamour: Do go on. I should like to hear how I come out of it.
= It seems that not ¦ They beg. And Saint Paul says that if a man won't work he oughtn't to eat. He made tents.
= Moreover ¦ The Lord says, don't let anyone call you Master. And these people have a party when they get it.
= Moreover ¦ A monk's business is to weep for his sins, and not to give lectures.
saintamour: That's rather well put.
you: It's yours.
saintamour: I know. You've left out the padding.
@note fairness
@foot stellae
= On the contrary ¦ It says in Daniel that the ones who teach many people to be just will shine like the stars, for all eternity.
? They've burned straw in front of the door. You can smell it. What do you say to him?
+ "Everybody's allowed to be useful." {H rec}
  = I answer that ¦ A wall wants people who carry stones, and it wants somebody who knows where they're to go. They're both building it. To teach somebody is a kind of alms, and it's the best kind, because he can go and do it for somebody else.
+ "You can't ask a man to cut himself in half." {W}
  = I answer that ¦ If he has given himself to God he's given all of it, and his head's included. It would be a funny sort of gift, if he had to leave out the part that he was best at.
+ "Because it's dark, and he's got a lamp." {B rec}
  = I answer that ¦ If people can see less because he's keeping quiet, then his keeping quiet isn't humility. It's better to give light than only to have it.
.
= To the first ¦ He does work. He's got a blister on his finger.
= To the second ¦ It's what you do with it.
= To the third ¦ He can do both. He can do them at once. It's quite usual, when one has read a student's essay.
@art end
@note article2
@bg courtyard
@at rome
@mus sederunt
The Pope read them both. He had them read out to four cardinals, at Anagni. And he burned William's.
@note anagni
saintamour: And I had to leave France. I want that written down.
reginald: I've got it.
saintamour: I had a house in Saint-Amour. I went and grew old in it. He was in every bookshop in Europe.
You never met him again. You were always sorry. He was the only one of them who'd ever taken the trouble to be really thorough.
@bg notredame
@at paris
@mus saintm
@amb crowd
And then, in the middle of all that, they told you to be a master.
You were thirty-one. The rule said thirty-five. There were others in front of you. And the Chancellor had sent a note round to the Prior, and the Prior read it out.
@note chancellor
You said that you weren't old enough. You said that you didn't know enough. They told you to do it under obedience. And you had to get up and give a lecture, in front of every doctor in Paris, and there'd be archers at the door, and you couldn't think of anything to say.
@bg crypt
@mus salvummefac
@amb off
So you went down to the chapel, and lay on the floor.
@foot salvum
you*: Save me, O Lord, for there are no more saints. Truths have grown scarce among the children of men. {{salvum}}
That's a psalm. It went round and round. You were crying, and you were a very large man, and you'd got your face in the crack between two stones.
@bg mist
@mus riganti
And you fell asleep. And there was an old friar standing there.
~* Brother Thomas, why are you praying, and crying? {{senex}}
you*: Because they're putting the burden of a master on me, and I don't know enough. And I can't think what to take for my text. {{senex}}
~* You've been heard. Take it, because God is with you. And this is your text, just this, and nothing else. {{senex}}
@foot rigans
~* You water the mountains, from up above. The earth will be filled with the fruit of your works. {{rigans}}
@note rigans
And you woke up, and your face was wet, and you'd got it.
reginald: Who was it? They say that it was Saint Dominic.
you: I didn't ask. He'd got very old shoes.
@bg vparis
@mus newm
@amb crowd
It rains on the tops of the mountains. They can't keep it, it's too steep. So it runs down, and there are rivers, and it gets to the fields, and things come up. And that's all that teaching is. Somebody gets wet, and he's on a slope.
@note inaugural
~ Could we have that again, please, Master? A bit slower?
You were a master. They gave you a hat, and a ring, and a book. And they wouldn't let you into the guild for another year and a half, either of you, you or Bonaventure, and then they had to do it on the same day.
@note sameday
?# wine|Questions from the floor, at Christmas|Twice a year a master had to stand up and let anybody ask him anything. They asked you this one. Which is the strongest: wine, the King, a woman, or the truth?
+ Wine {no}
  It's very good on the body. It'll make a dumb man talk.
+ The King {no}
  He can make you go and get killed. That's impressive.
+ A woman {no}
  She can even do it to kings. You gave her full marks for that.
+ The truth {ok}
  But you said that they weren't all in the same race. Each of them's the strongest at something. It's only that the truth works on the top part, and when that moves it takes the rest along.
.
@note quodlibet
@thomas master
@fx black
@ch c9|IX|A Day's Work|Paris, 1257 to 1259
@thomas master
@at paris
@bg candle
@mus nocturne
@amb crickets
reginald: This is where I come in.
you: Not yet. You come in after the candle.
He's pleased. He has turned over a new sheet.
You always got up before anyone else. You'd go down to the church, in the dark, and nobody was there. And then the bell rang, and you could hear them coming, all the feet on the stairs. And you got up, and went quickly back to your room, and you came down again with the rest of them, yawning.
@note early
reginald: We all knew.
you: Did you?
reginald: You used to leave a wet patch.
@bg mass
@mus tedeum
@amb off
Then you said Mass, early. And then you took all that off, and put your cloak on, and you heard somebody else's. You used to serve it, if he hadn't got a boy. And when he held up the Host, you always said the same thing.
@foot turex
you*: You are the King of glory, Christ. You are the Father's everlasting Son. {{turex}}
@note mass
@bg vparis
@mus newm
@amb crowd
And straight from there up into the chair. You lectured till the sun was over the chapel. And then you came down, and it was time to write.
~* When he came down from the chair he began to write, and to dictate to several secretaries. Then he had his dinner. Then he went to his room, and gave himself to the things of God until he rested. And when he'd rested he started to write again. {{dies}}
@note day
@bg library
@mus scribes
@amb quills
There were three of them. Sometimes there were four. They sat round the table, and you walked up and down. You'd say a bit to the one on the left, and it was about angels. And while he was getting it down you would say a bit to the one on the right, about usury. And then there was the one by the window.
~* He used to dictate in his cell to three secretaries, and sometimes to four, on different subjects, at the same time. {{tribus}}
@note secretaries
reginald: I've never known how you did that.
you: I don't think I did it. I think that they were all the same subject.
And one of them was a Breton. He was called Evan, and he was very quick. And there was an afternoon when you said that you'd just lie down for a minute.
?# evan|After dinner|You lay down on the bed, and you shut your eyes. Evan put his pen down. What happened?
+ He had a sleep too {no}
  He would have liked one.
+ You went on dictating {ok}
  You were fast asleep. And you went on from the middle of the sentence. He picked up the pen again. He said that it was some of the best that he'd ever had.
+ You snored in Latin {no}
  He did say that it was in Latin. He didn't say that about the snoring.
+ You got up again {no}
  You didn't, and nobody expected it.
.
@note breton
@work veritate
And nobody else could have done it, because nobody could read your writing.
reginald: I can.
you: You can. Who else can?
reginald: There's me, and there's a man in Bergamo.
@note hand
@bg desk
@mus gentiles
And there was the other book. It was a big one, and it was for anybody. It was for people who didn't believe in the Bible, or didn't believe in the half of it. So it was no good saying, it's in the Bible. You'd got to begin from where they were standing. All that you'd got in common was that you could both think.
@note gentiles
And there wasn't any parchment. So you wrote it on scraps. You wrote it on the backs of things. There was one piece that had been round some cheese.
~* He loved poverty so much that when he was writing the Summa against the Gentiles he hadn't any paper to write it on. He did it on little bits. {{cedulis}}
@note scraps
@foot studium
~* Of all the things that people do, looking for wisdom is the most perfect, and the noblest. It's the most useful, and it's the most fun. {{iucundius}}
@work gentiles
@bg candle
@mus nocturne
@amb crickets
And then there was the candle.
You were doing the Trinity. It was late, and Evan was there, and you'd got a candle in your hand.
you*: Whatever you see happen to me, don't call out. {{candela}}
And you thought about it.
?# candle|In your room, at night|You were thinking about how there can be Three, and not three of anything. An hour went by. What happened to the candle?
+ It went out {no}
  It did. Eventually. That was afterwards.
+ It burned down to your fingers, and you didn't notice {ok}
  Evan could smell it. And you'd told him not to say anything. And he sat there, with his hand over his mouth, and the tears running down his face.
+ You put it down {no}
  You'd have had to remember that you'd got it.
+ You dropped it on the Trinity {no}
  You singed it a bit.
.
@note candle
It was the same when they burned your leg. You had something wrong with it, and the doctors wanted to put an iron on it. And you hated that kind of thing. You were a coward about it. So you said to them, tell me just before you do it.
@bg vleg
~* When the man's come with the fire, let me know first. {{cauterium}}
And you stuck out your leg, and you began to think about something. And after a while you said, is he coming?
And he'd gone home.
@note cautery
? Reginald wants to know where you go. He has been wanting to ask it for fifteen years.
+ "I don't go anywhere. I'm more there than I am here." {B}
  you: It's like when you look up from something, and you find that you've been looking at it. I'm not asleep. It's the opposite.
  = I asked him where he goes. He said that it isn't like going out of a room. He said that it's like somebody opening the shutters while you're in it.
+ "I just give it all of my attention." {W}
  you: People think that they have looked at a thing. They've looked at it with about a third of themselves. The rest is thinking about dinner.
  = He said that he does nothing out of the ordinary. He said that anyone could do it, if he was only willing to do one thing.
+ "I don't know. But I know that you're there." {H}
  you: I'd never have dared. I knew that there'd be somebody to pull my sleeve.
  = He said that a man can only go a long way down a well if there's somebody at the top holding the rope.
.
@bg paris
@mus sederunt
@amb birds
You did get out sometimes. The students used to take you to Saint-Denis, for the air. And you were all coming back one evening, and you got to the top of the hill, and there was the whole of Paris, with the sun on it.
@note saintdenis
~ Look, Father! Isn't it beautiful?
you*: Yes. It's beautiful. {{pulchra}}
~ Don't you wish that it was yours?
you*: What would I do with it? {{pulchra}}
~ You could sell it to the King, and build houses for all the friars in the world!
?# paris|On the hill above Paris|They were waiting for you to say something holy. What did you say that you'd sooner have?
+ A crown in heaven {no}
  You would. But that isn't what came into your head.
+ A glass of wine {no}
  It was a long walk. But no.
+ Chrysostom on Saint Matthew {ok}
  It's a book. You'd only got part of it, and it was a bad translation. You'd been trying to get hold of the rest for years.
+ A mule {no}
  Everybody else would have liked you to have one.
.
@foot chrysostomus
you*: To tell you the truth, I'd rather have Chrysostom on Matthew. {{chrysostomus}}
@note chrysostom
@bg books
@mus tooth
@amb off
And there was the tooth.
You'd got to lecture in the morning, in front of the whole university. And you got up in the night to pray, and you put your tongue against your cheek, and there was a tooth there that hadn't been there when you went to bed. It was sticking right out. You couldn't talk.
@note tooth
you*: Oh, God. This'll be in the way of the lecture. {{dens}}
And they wanted to pull it out with pliers. They wanted to put a notice up, and say that you were ill. And you went and knelt down in front of the altar, and you put your hand up to your mouth, and it came out.
~* He carried it about with him for a long time. It was to remind him of God's kindness, so that he wouldn't forget, and be ungrateful. {{dentem}}
reginald: You've still got it.
you: I lost it in Viterbo.
reginald: I found it. It's in my bag.
@bg vparis
@mus newm
@amb crowd
So you'd got all your teeth, and there was a disputation.
you: Put that in. It was the best part of the job.
It took two days. On the first one anybody could get up, and say that you were wrong, and give a reason. You'd got one of the students to hold them off, and you sat there, and you weren't supposed to say anything. And then the next time it was you.
@note disputations
@bg heretics
And somebody had to be wrong. It was no good if they all agreed with you. So the boys used to draw bits of paper for who'd be the heretics.
reginald: They always wanted to be Arius.
you: They were very good. I had one who was Arius for a month. He came to dinner as Arius.
You only had one rule about it. You weren't to shout. And you weren't to say that it was so because you'd said so.
@foot vacuus
you*: If the master only tells them who said it, then they'll know that it's true. They won't understand how it can be. And they'll go away empty. {{vacuus}}
@note bareauth
So you find out what he has got hold of. There's always something. You put it better than he did. And then you see if it'll stand up.
@disp d1
@bg library
@mus scribes
@amb off
You could hear Arius, all the way down the stairs. He was still at it when they got to the kitchen.
@foot aliusaliud
you*: He's somebody else. He isn't something else. {{daliusaliud}}
reginald: It's one letter.
you: It's always one letter.
@bg candle
@mus isaiah
@amb crickets
you: And now it's you.
He'd come up from Italy. He wasn't quite thirty. They had given him to you that week, to be your companion, and he thought that you were going to be terrifying.
@note reginaldcomes
You were doing Isaiah. And there was a place in it that you couldn't get past. It went on for days. You prayed about it, and you didn't eat. And Reginald was in the next room, lying there, and worrying about it. And in the middle of the night he heard you talking.
reginald: There was somebody else there. I could hear you both. I couldn't hear what it was about.
And then it stopped.
you*: Reginald, my son. Get up, and light a candle, and bring the book on Isaiah, and get ready to write. {{raynalde}}
reginald: And you said it all, straight off, for an hour. It was as if you were reading it out.
you*: Go to bed now, son. There's a good bit of the night left. {{vade}}
@sfx thud
And he didn't go to bed. He got down on the floor, and he took hold of your feet.
reginald*: I'm not getting up from here. I'm not getting up until you tell me who you were talking to. {{nonsurgam}}
you*: Son, you don't need to know that. {{nonsurgam}}
And he asked you in the name of God. He went on and on. He's very thin, and he's as strong as a goat.
@mus isaiahlight
?# isaiah|On the floor|He had got you by the ankles, and he was crying, and then you were crying. Who was it?
+ It was an angel {no}
  He'd have been happy with that.
+ It was Isaiah {no}
  You'd have liked a word with him.
+ It was Saint Peter and Saint Paul {ok}
  God had sent them. They'd explained it to you. And you said that he wasn't to tell anyone while you were alive.
+ You'd been talking to yourself {no}
  You did do that. He knew what that sounded like.
.
@note peterpaul
? He'd known you for five days. Why did you tell him?
+ "You asked me in God's name. I couldn't say no." {W}
  = He told me because I had asked him in the name of God. I've done it twice since. It always works, and I'm always ashamed of it.
+ "You were cold. You'd got no shoes on." {H}
  = I was twenty-nine. I'd been his companion for five days. I have never told this to anybody. He put his blanket round me.
+ "I was so happy. I had to tell somebody." {B}
  = He was shining like a boy. I thought then that I would never leave him, if they'd let me, and they did.
.
@work isaiahw
?# attention|In the Second Part|You're saying your prayers, and you notice that you've been thinking about something else for five minutes. Was it any good?
+ No. You'd better start again {no}
  Then nobody would ever have got to the end of one.
+ Yes, if you meant it when you started {ok}
  It's still a prayer. It goes on counting, from how you began. It only won't do you as much good inside as it would have done. And it happens to saints.
+ Only if it was a holy thing that you were thinking of {no}
  It was probably dinner.
+ No, and it's a sin {no}
  Only if you were doing it on purpose.
.
@note attention
= I've copied this out in my best hand, and it doesn't say half of what happened.
@fx black
@ch c10|X|Good Brother|Bologna and Naples, 1259 to 1261
@thomas master
@at bologna
@bg bologna
@mus bolognam
@amb crowd
reginald: Tell the one about Bologna.
you: You tell it. You tell it better.
reginald: I wasn't there.
you: That's why.
@note italy
You'd been sent back to Italy, and you'd stopped for the night, and you were walking round the cloister with your eyes on the sky. And there was a young friar there from some other house, and he'd got some shopping to do. And he wasn't allowed out by himself. The Prior had told him to take the first brother he met.
@bg vbologna
@mus hurry
~* Good Brother, the Prior says that you're to come with me. {{bonefrater}}
?# bologna|In the cloister|He'd no idea who you were. You were the most famous master in the world, and you'd got a bad leg. What did you do?
+ You told him who you were {no}
  It wouldn't have been true to say that you were busy.
+ You bowed, and went with him {ok}
  Straight away. And you went all over Bologna. He walked very fast.
+ You found him somebody else {no}
  He'd have been so embarrassed.
+ You didn't hear him {no}
  He said it twice.
.
And you couldn't keep up. You were too fat, and your leg hurt. He kept on having to wait for you, on the corners, and tell you to come along. And you kept saying that you were sorry.
~* He was told off a good many times, because he couldn't walk as fast. And he humbly begged his pardon. {{redargutus}}
And the people in the shops knew who you were. They were standing in their doorways, with their mouths open. And in the end one of them came out, and took hold of the boy by the arm.
@sfx gasp
You've never seen anybody go so white.
@note bolognafriar
? He was on his knees in the street. He'd got some onions. They all wanted to know why you had let him do it.
+ "He asked me to, and the Prior asked him." {W rec}
  @foot obedientia
  you*: That's what makes a friar. It's obedience. One man puts himself under another for the love of God, the way that God obeyed a man, for the love of men. {{obedientia}}
  = A brother took him out shopping in Bologna, and scolded him the whole way. I asked what he'd have done if the boy had been going to rob somebody. He said that he'd have pointed it out.
+ "I needed some onions." {H}
  He laughed, and then he was crying, and you got him up. And you carried the bag home. He let you go in front.
  = A brother took him out shopping in Bologna. He told me that it was the nicest morning that he'd had in a year, because nobody had asked him a question.
+ "I'd never have seen Bologna." {B}
  And it was so. You'd been there four times, and you had only ever seen the library.
  = He was taken round Bologna by a friar who didn't know him. He said that there are two towers there, and they lean.
.
@bg kitchen
@at naples
@mus cake
@amb off
And there was the cake. That was in Naples.
It was during Mass. And somebody came to the door, and it was a present, for one of the brothers. It was a pastry, a little one. And he put it in his cell, and he came back into choir, and he stood there, and he thought about it.
~* He was wondering how he could eat it by himself, and not have to offer any to the others. {{pastillus}}
And you were on the other side, with your eyes on the book. And you looked up, and you called him over.
you*: Brother. Be careful what you're thinking about. {{attende}}
~ I'm only thinking about the Mass, Master.
you*: Tell me why they called you out just now. {{attende}}
And he told you.
?# pastry|In choir, in a whisper|You'd seen something, from where you were. What was it?
+ He had crumbs on him {no}
  He hadn't touched it. That was the whole trouble.
+ The devil, dancing in front of him, holding up the pastry {ok}
  He was a small one. He was very pleased with himself. He was sort of waggling it.
+ The pastry, flying {no}
  Things don't fly. You'd been caught like that before.
+ His guardian angel, in tears {no}
  He may have been. You didn't look.
.
you*: I saw a demon dancing about in front of you, and showing you your pastry. Mind that you don't eat it by yourself. {{saltantem}}
@note pastry
And so they all had some. There were eighteen of them. It was about the size of your hand.
@bg library
@at paris
@mus newm
@amb crowd
reginald: And there was the new master. I was there for that.
That was Paris. He was being made a master that day, he was from another Order, and it was his big speech. And he got up, and looked straight at you, and he said that Brother Thomas had got something wrong. He said just the opposite, in front of everybody, and it wasn't even very good.
And you didn't say anything. You sat there with your hands in your sleeves, and then you all walked home.
reginald: We were furious. We said, why didn't you answer him? We said that it was an insult to the truth!
you*: Boys. It seemed to me that one ought to go easy on a new master, on his first day. He'd have been so ashamed, in front of them all. {{parcendum}}
@note newmaster
you: And I can always say it tomorrow.
reginald: And you did. You went back the next day. You were so polite about it that he thanked you.
@bg stair
@at rome
@mus scholarm
@amb quills
And there was a boy who used to come and sit by you in the evenings. He was called John, and he had just started. He'd got a look about him that you recognised. And he wanted to know how you did it.
you: How I do what?
~ Know everything.
You'd have liked to tell him. You thought about it, the old man at Monte Cassino, and Albert and his ants. And it struck you that you had no idea.
~ I don't see how anyone can teach anyone anything. I can't get it out of your head and into mine. There isn't a pipe.
you: Get the pen.
@art a3|Whether one man can teach another
= It seems that not ¦ There's only one Teacher, and he's in heaven. It's in Matthew.
= Moreover ¦ If you don't know what a word means, then it's no use my saying it. And if you do, you didn't need me.
= Moreover ¦ There isn't a pipe.
= On the contrary ¦ Saint Paul says that he's a teacher of the nations. And he ought to know if he was or not.
@foot lumen
? He's chewing the end of his pen. You can practically see it going on behind his eyes.
+ "You do it yourself. I only hand you the tools." {H rec}
  = I answer that ¦ It's like a doctor. The doctor doesn't put the health in. The body's getting well on its own, and he helps it along. So a teacher takes you the way that you'd have gone, if you'd been by yourself and had had more time.
+ "It was in there. All of it. Folded up." {W rec}
  = I answer that ¦ There's a seed of it in everybody from the start. You knew that a whole is bigger than a part before anyone told you. And everything else comes out of things like that. I can't put anything in. I can only help you to unpack.
+ "It isn't my light. It isn't yours." {B rec}
  = I answer that ¦ God put a light in you, that you can see things by. He's the one who teaches, on the inside. And I stand outside, and I point, and I say, have you looked over there?
.
= To the third ¦ No. There's a window.
@art end
@note article3
~ So you don't know everything?
you: I know where I put it.
He wrote to you afterwards, and he asked you for some rules. And there's a letter that people copy out, and it's got your name on it. It may be yours. You'd have been glad to have written it.
@foot rivulos
~* Don't try to get straight into the sea. Go in by the little streams. {{rivulos}}
~* Don't talk too quickly, and don't be too quick to go and talk. Love your cell, if you want to be let into the wine cellar. Don't mind who said it. If it's good, remember it. {{rivulos}}
@note modus
?# correct|In the Second Part|Your prior's making a bad mistake. You can see it, and he can't. You've promised to obey him. Are you allowed to tell him?
+ No. You've promised {no}
  You promised to do as he says. You didn't promise to let him walk into a wall.
+ Yes, and politely {ok}
  You ought to. It's a kindness, and he's in more danger than you are, because he's further up. And if it's the faith that's in danger you can do it in front of everybody. Saint Paul did, to Saint Peter.
+ Only if he asks {no}
  He's never going to ask.
+ Yes, and then you can stop obeying him {no}
  That isn't the same thing.
.
@note correcting
@bg fontaine
@mus newm
@amb crickets
?# games|In the Second Part|You've been working since four in the morning. And somebody suggests a game. Is it a waste of time?
+ Yes. We'll have to account for every minute {no}
  You'd have to account for that one as well. And you'd be able to.
+ No. It's a rest, and there's a virtue in it {ok}
  The mind gets tired, the same as the body does. You can't keep a bow bent all the time, or it'll break. So it wants something that doesn't matter. Being good at that is a virtue, and it's got its own name.
+ Only if it's chess {no}
  Nobody's ever had a rest at chess.
+ Only for children {no}
  Saint John the Evangelist used to play with his disciples. Somebody caught him at it, and was shocked.
.
@note games
reginald: They all say that you never lost your temper.
you: I didn't get much chance. There was always somebody else doing it.
? Did it never go to your head? You were the best there was. Everybody told you so.
+ "No. I thank God for it." {W rec}
  @foot inanis
  you*: I thank God that I have never once been vain about what I know, or about my chair, or about anything that I did in a classroom. {{regratior}}
  reginald: Never?
  you*: If it came into my head, I had a look at it, and it went away again. {{regratior}}
  = He said that he has never been proud of what he knew. I thought that was a proud thing to say. And then I looked at him, and he was only telling me, as he'd have told me that he can't swim.
+ "It wasn't mine. It was like being praised for the weather." {H}
  = He said that it's hard to be conceited about water because you happen to live downhill.
+ "I can see the top of the hill from here. I'm nowhere near it." {B}
  = I said that he knew more than anybody in the world. He said yes, but look how much there is.
.
@note vainglory
@fx black
@ch c11|XI|The Feast|Orvieto, 1261 to 1265
@thomas master
@at orvieto
@bg olevano
@mus orvietom
@amb birds
The Pope lived in Orvieto. He didn't feel safe in Rome. It's a town on top of a rock, like a cake on a plate, and the wine's very good.
@note orvieto
@bg library
He was called Urban, and he was a shoemaker's son, from Troyes. And he liked to have clever people round him. He used to have them in to dinner, and make them argue, with their mouths full.
@note urban
albert: Thomas! You've got fatter.
Albert was there. They'd made him a bishop, and he'd walked round his whole diocese in a pair of boots, and hated it, and he'd come to ask the Pope to take it back.
@note bishopalbert
albert: They called me Boots. I rather liked that. But they won't leave you any time. I had a pond, and I didn't see it for a month.
It was the happiest time. You used to walk on the walls together, in the evening. He'd stop and look at a lizard.
@work greeks
@bg scholar
@mus jobm
@amb quills
Urban kept finding you things to do. He wanted the Gospels, with what all the old saints had said about them, one after another, like beads. So you did that. You did a lot of it out of your head.
~* He'd read them in the books of different monasteries, and he had stored most of it in his memory. It was as if he'd got it in front of his eyes. {{catena}}
@work catena
And you gave lectures to the brothers, on Job.
@note job
He was a good man, and everything was taken away from him. And his friends came. They sat with him, and they told him why it was. They were very good arguments. And God says at the end that they were all wrong.
reginald: Which part did you like best?
@bg storm
@amb rain
you: There's a place where he says to God, tell me why you're judging me. And I'd been putting it nicely for years, and I thought, no. He really means it. He's having an argument. He's standing there, in the ashes, and he's got God by the sleeve.
? There was a little girl in the next bed. You've never told him what you thought of when you were doing Job.
+ "He's allowed to. That's what I'd never seen." {W rec}
  @foot disputatio
  you*: It might seem that a man oughtn't to dispute with God. God is so much greater. But the truth doesn't change, whoever's saying it. If a man's telling the truth, nobody can beat him, no matter who he's arguing with. {{disputatio}}
  = He said that Job was right to argue, and that God liked it. He said that God only got annoyed with the ones who were sticking up for him.
+ "I thought that his friends ought to have shut up." {H}
  you: They sat on the ground with him, for seven days, and they didn't say a word. It was the best thing that they ever did. And then one of them had an idea.
  = He said that Job's friends were quite good friends until they started to explain.
+ "I don't know why she died, Reginald." {B}
  you: I know that God doesn't make mistakes. I know that there's another life, and it'll be seen there. I don't see it. I've only got good reasons to think that somebody does.
  = He told me about his sister. I've put it down before. He said that he had written four hundred pages about why God lets things happen, and that it would be a mistake to read them to anybody who was crying.
.
@work job
?# bath|In the Second Part|Somebody comes to you, and he's very sad. And you've written an article on what to do about it. What's in it?
+ Prayer and fasting {no}
  You didn't mention it. You were surprised yourself.
+ A good cry, your friends, a bath, and a sleep {ok}
  There are five. The others are any sort of treat, and thinking about the truth. You put in the bath because Saint Augustine had had one.
+ Remember that others have it worse {no}
  One of Job's friends said that.
+ Offer it up, and get on with your work {no}
  He can do that after his bath.
.
@note bath
@bg bolsena
@mus corpusm
@amb crowd
And then there was Bolsena. It's a dozen miles off, on the lake.
There was a priest there, a German, on his way to Rome. And he had doubts. He'd say the words, and hold it up, and it was bread. It looked like bread, and it tasted like bread. He didn't know if he was holding God, or a biscuit. And he'd go on and say the rest of it, every day, in front of people.
@note bolsena
And one morning it bled. It ran down over his hands, and it got on the linen. They brought it up the hill in a procession, and the Pope came out to meet it on the bridge.
That's what they say. You weren't asked about that.
urban: I want a feast. I want the whole Church to have one. There was a nun in Liège who asked for it for thirty years, and nobody would listen to her.
@note juliana
urban: It wants hymns. It wants a Mass. Thomas! Can you write poetry?
you: No, Holy Father.
urban: By August.
@note urbanasks
@bg hymn
@mus pange
@amb quills
You'd never written a line in your life. It was your brother who wrote poems.
And you sat there, and looked at the page. You'd written about two million words on God by then, and every one of them was as careful as you could make it. You had put in all the exceptions. And this had to rhyme.
@foot pange
~* Sing, my tongue, the mystery of the glorious body. {{pange}}
?! You've got to say what happens, in six short lines, so that a man can sing it who has just put his plough down.
+ Explain how it's possible. => Leave out how it's possible.
  You'd got a whole treatise on that. It scanned like a cart.
+ Say it exactly. => Say it exactly, and then stop.
  Word made flesh makes true bread flesh by a word. It's all there. You've never in your life been so exact as you were when you had to rhyme it.
+ Be clear about what the senses can tell you. => Say that they're no good.
  Seeing, and touching, and tasting, they're all wrong about it. You said that! And you'd got Aristotle looking over your shoulder.
.
@foot verbumcaro
~* If the senses fail, then faith is enough, by itself, to make a true heart strong. {{verbumcaro}}
@note hymns
@work corpuschristi
@bg corpus
@mus laudasion
@amb crowd
You had to try it out on the brothers first. There was one who'd got a good voice, and he was the cantor, and he didn't hold with new things.
~ It's very full, isn't it? There's a lot in it.
you: Is it too much?
~ It's all nouns. Where am I going to breathe?
So you took out the nouns. You sat there with him, in the sacristy, for three afternoons. He'd sing a line, and make a face. And then there was a line that he sang, and he didn't make a face. He sang it again. And then he wanted to know if you'd got any more like that.
He's the only critic who ever did you any good.
So they sang it. It was the summer, and the whole town was out, and there were carpets hanging from the windows. And you walked behind it, with a candle. And there were people singing your poem who couldn't read. They'd got the tune wrong.
It's the only thing of yours that your mother would have understood.
@note feast
? You've written eight million words, and that's what they'll know you by. It's about thirty verses.
+ "It was the only time that I got it all in." {W}
  = I asked him which of his works he would keep, if there was a fire. He said that you can't burn that one, because people know it by heart.
+ "It wasn't me. I was just one of the people singing." {H}
  = He can't sing. He makes a noise like a door. He was in the middle of the procession, and the people round him kept looking to see what it was.
+ "I'd been explaining it. And then I could see it." {B}
  = He said that he'd spent a year proving that it could be true. And then he wrote the hymn, and it was like looking up from the map.
.
@bg hymn
@mus adoro
@amb off
And there was another one. That wasn't for the Pope. It wasn't for anybody. You wrote it on a small piece of paper, and you kept it in your breviary, and you used to say it after Mass.
@foot adorote
~* I worship you, hidden truth. You're there, under these things, and you're really hiding. {{adorote}}
~* My heart gives in to you, all of it. I look at you, and all of it gives way. {{adorote}}
@note adoro
reginald: You never told me that that was yours.
you: It isn't signed.
@bg disputa
@mus pange
@amb crickets
It's a strange thing. You'd been asking what God is since you were five. And you'd been told, over and over again, that he's too big for it, and you had told everyone else. And then he turns up at about seven in the morning, and he's the size of a coin, and you can eat him.
@foot convivium
you: I did that with the other one. The piece of parchment.
reginald: What?
you: I put it in my mouth.
He doesn't write that down. He's looking at you.
@note eating
?# wrote|In the Third Part|Christ was the best teacher who ever lived. Why didn't he ever write a book?
+ He couldn't write {no}
  He could. He did it on the ground, once.
+ Because writing's for people who can't get it into your heart any other way {ok}
  The better the teacher is, the better his way of teaching should be. So he wrote it in people. Socrates didn't write anything either, and Pythagoras didn't.
+ He hadn't got time {no}
  He had thirty years.
+ He did, and it's been lost {no}
  People used to go about selling bits of it.
.
@note wrotenothing
you: I've thought about that one rather a lot lately.
@fx black
@ch c12|XII|For Beginners|Rome, 1265 to 1268
@thomas master
@at rome
@bg rome
@mus romem
@amb birds
And then they sent you to Rome. It was Santa Sabina, up on the hill. You went in by the same door.
@note santasabina
You stood behind it for a minute. And there was nobody on the other side.
@bg courtyard
@amb birds
It was a school, and there was only you. You could teach what you liked. And they gave you a roomful of young friars, and they weren't Paris. They were nice boys, from farms. And they'd been told to read theology, and they were drowning in it.
@note school
@bg vrabbis
@mus xmas
@amb off
And at Christmas you went to stay with a cardinal, out in the country at Molara. There were always two Jews there at Christmas. They were learned men, and they were friends of his, and he'd asked you to have it out with them.
And you were at it all night, over the Law and the Prophets. And you said at last that they'd better sleep on it. And you didn't sleep on it. You went and prayed. You asked for it, as a present, because it was Christmas.
@note molara
~* They came at the time they'd fixed, and they saw the Doctor, and they were converted. {{molara}}
?# children|In the Second Part|There were kings who'd have had it done by force. They'd have taken the children, and baptised them, whatever their parents said. Somebody asked you whether they might. What did you say?
+ Yes. It's for the child's good {no}
  A lot of people said so. They were quite important people.
+ Only if the King does it {no}
  He hasn't any more right to than you have.
+ No. It would be an injustice to the parents {ok}
  It's never been the custom of the Church, and it's against natural justice. A child belongs to his mother and father. You don't do wrong to people to get them to heaven.
+ Only when they're ill {no}
  No.
.
@note children
@bg vbishop
@mus romem
@amb crowd
And the new Pope was fond of you too. So he made you Archbishop of Naples.
@note archbishop
It came in the post. There was a seal on it. It had the income of an abbey along with it. And you went and found him, and you got down on your knees, and you asked him if he'd very kindly not do that. And you asked him not to do it again.
@give mitre
@bg scholar
@mus beginners
@amb quills
So it was you, and the boys from the farms. And you used to look at them, in the evening, when it was hot, and they'd all got their heads in their hands.
~ It's the same question, Master. It's in here, and it's in this one as well. And it's in this one twice.
you: What do you do, when you get to it again?
~ I skip it.
And you thought, well, who wrote these things? Nobody had ever sat down and thought about what order you'd want it in, if you didn't know anything yet.
And you went upstairs, and got out a clean sheet.
@bg castillo
@foot lac
you*: A teacher of the truth hasn't only got to teach the people who are well on. It's his job to bring on the beginners too. Saint Paul says, I gave you milk to drink, because you were babies, and I didn't give you meat. {{incipientes}}
@note summa
you*: They're very much held up by the things that other people have written. It's partly because there are so many useless questions. And it's partly because it isn't put in the order that you'd learn it in. And it's partly because it's said so many times that they get bored, and muddled. {{novitios}}
@note novices
you*: So we'll try, trusting in God's help, to go through it shortly and clearly. {{breviter}}
@work summa1
reginald: Shortly!
you: I did say that we'd try.
It was going to be one book. You could see it, all in one go, the way that you see a valley. Everything comes out of God. And everything goes back to him. And there's a road, and that's Christ. That was all. There were only the details.
@note plan
?# lions|In the First Part|The boys used to ask you about Paradise. Did the lions eat grass there?
+ Yes. Everything was gentle {no}
  It's a nice idea, and Saint Bede gets blamed for it. He didn't say it.
+ No. They ate meat {ok}
  They were lions. They didn't turn into something else because Adam sinned. They just wouldn't have eaten Adam.
+ They didn't eat at all {no}
  Then what would they have had the teeth for?
+ They ate the serpent {no}
  You'd have liked that.
.
@note lions
@bg stacks
@mus godm
@amb wind
And you got to the second question. And there it was. You had been walking round it for thirty-five years.
@note secondquestion
?! You can write anything that you like there. Nobody's going to read it except some boys from farms.
+ What is God? => You can't begin with that.
  They'd want to know if you'd checked.
+ Everybody knows that there's a God. => Everybody doesn't.
  It says so in the Psalms. The fool says in his heart that there isn't. And he isn't always a fool.
+ Whether there's a God. => Whether there's a God.
  Yes. That one.
.
And one of them put his hand up. He'd got straw on his sleeve.
@art a4|Whether there is a God
= It seems that not ¦ If one of two opposites was infinite, there wouldn't be any of the other. And God means something infinitely good. So if there was a God there wouldn't be any evil. But there is.
@note objectionevil
It went quiet. He'd got a brother who was ill.
= Moreover ¦ You shouldn't use two things to explain something, if one of them will do. And everything that happens, happens because of nature, or because somebody wanted it to. So we don't need God. He's left over.
reginald: They're very good.
you: They're the only two that there are. I've never heard a third.
@foot quisum
= On the contrary ¦ God says to Moses, I am who I am.
? There are five ways up. They all start from something that you can see from that window. Which one do you show them?
+ "Look at the fire." {B rec}
  = I answer that ¦ Wood doesn't set light to itself. It could be hot, and it isn't, until something that's hot already comes and touches it. And something lit that. You can go back as far as you like, and you won't have explained why anything's alight, unless there's something that nobody had to light.
+ "Look at the door. It needn't be there." {W rec}
  = I answer that ¦ Everything that you can see used not to be there, and one day it won't be. It can be, or not be, it's all the same to it. If everything was like that, then there'd have been a time when there wasn't anything, and there'd be nothing now. So there's something that can't not be.
+ "Look at the arrow." {H rec}
  = I answer that ¦ The acorn hasn't got a mind. And it's never once made a mistake and come up as a turnip. Things that don't know anything go to where they're going, nearly every time. So they've been shot, like an arrow, by somebody who did know.
.
@foot quinque
= And that's what everybody ¦ calls God.
@note fiveways
~ And the evil, Master? You said that you'd answer the evil.
= To the first ¦ Saint Augustine says that God wouldn't let there be any evil in what he's made, unless he was so strong, and so good, that he could bring good even out of that.
He looked at you. He wanted to know if that was all.
you: That's all. It doesn't say what the good is. I haven't seen it yet.
@art end
@note firstreply
He thought about it. He said, all right. He wrote it down.
And you went on, and you did whether God's a body, and whether he's perfect, and whether he's good. There were a hundred and nineteen of them. And you had five ways up to the door, and not one of them went in.
@bg disputa
@mus beginners
@amb crowd
And you did the angels. They liked that. They were at the age for it. There were fifteen questions on the angels, and they'd have gone on for ever.
?# angels|In the First Part|Could you have two angels in the same place at once?
+ Yes. You could have thousands. They haven't got bodies {no}
  Everybody thinks that you said so. They go on about a pin. You never mentioned a pin.
+ No {ok}
  An angel isn't in a place like a cabbage is. He's where he's doing something. And if he's doing it, then it's being done, and there isn't anything left over for another one to do.
+ Only if they're in love {no}
  They're always in love. It doesn't help.
+ Yes, if one of them's only visiting {no}
  They're all only visiting.
.
@note angels
@bg vision
@mus beauty
@amb off
And when you got to the Son of God, you were trying to say how he's like the Father. And you wrote down that he's beautiful. And you remembered a wet morning in Cologne, and a man with a plumb line.
@foot tria
you*: Beauty wants three things. First it has to be whole, or perfect, because things that are broken are ugly for that very reason. And it has to have the right proportion, or harmony. And then there's brightness. {{tria}}
@note three
You put your pen down. You'd got the other two.
You had thought that it was about churches. And it was a man's face.
= He has just told me the three things that beauty needs. He said them over to himself, on his fingers, and he looked at the fire for some time. I asked him which was the most important. He said that I'd better wait and see.
@fx black
@ch c13|XIII|The King's Table|Paris, 1268 to 1270
@part III|I answer that
@thomas master
@at sea
@bg sea
@mus tempest
@amb waves
@sfx boom
They wanted you back in Paris, and it was November. So they put you on a ship.
@note seajourney
It was a bad one. It came down out of the hills behind Genoa, and it was as black as your hat. There was a woman with a baby, and the sailors had stopped doing things. They'd all got hold of something, and they were shouting to various saints.
reginald: I was sick on your feet.
you: So you were.
@fx flash
And you were standing up. You hadn't noticed that you'd stood up.
~* The sailors were afraid that they were going to die. He stayed quite calm, all through the storm. {{imperterritus}}
@note seastorm
?! It thunders. It's right on top of you. And you have been frightened of this since before you could walk.
+ Hold on to the mast. => Hold on to the baby.
  Her mother had got to have both hands. It was quite a cross baby. She took hold of your nose.
+ Say that it'll be all right. => Say the other thing.
  God came in the flesh. God died for us. You said it rather loudly. And there were one or two of them who stopped shouting, to hear what it was.
+ Shut your eyes. => Look at it.
  It was going down the whole sky, in a sheet. You'd never looked before. It was very beautiful.
.
And it went off towards Corsica, grumbling. And then you were all extremely cold.
@bg winter
@at paris
@mus unicorn
@amb wind
And there was Saint-Jacques, and your old room. They'd kept your chair.
It was nine years. And it had all started again. They'd got somebody else to do William's job, and he was nearly as good at it. They were shouting in the street. And you had that to answer. And you had the book.
@note secondparis
@bg desk
@mus seconda
@amb quills
Part One was about God. So Part Two's about us.
It starts with one question, and nobody ever expects it. They think that it's going to be about sin.
@foot beatitudo
reginald: What do you want?
you: That's it. What does everybody want?
reginald: No, I meant, what do you want. Do you want some more blanket?
@note happiness
And it isn't money, because you only want that so as to get something else. And it isn't being looked up to, because that's going on in other people's heads. It isn't pleasure. That comes along with it, like the smell with the soup. You went through the whole lot. And there's nothing there that's big enough. You could give a man the world, and he'd look at it, and say thank you, and then he'd look out of the window.
And after that you did everything that a human being can do. It took you three hundred and three questions. You did lying, and laughing, and lending money. You did being brave, and being late. You did whether you can hate somebody and still wish him well, and what to do about your aunt.
@work summa2
~ And is there anything that you've left out, Master?
you: I don't think that I've done gardening.
@bg vparis
@mus unicorn
@amb crowd
?# hungry|In the Second Part|A man's starving, or his child is. And there's a loaf, in somebody else's window. He takes it. What is he?
+ A thief, and he ought to give it back {no}
  He can't very well give it back.
+ A thief, but he'll be forgiven {no}
  He hasn't got anything to be forgiven for.
+ He isn't a thief {ok}
  When somebody's in real need, things belong to everybody. What the rich have got left over is owed to the poor. So he's taken what was his. You put that down in black and white, and you've seen people read it twice.
+ A sinner, unless he asks first {no}
  He can ask. He hasn't got to, if he'd be dead by then.
.
@note need
@bg crown
@mus louism
@amb off
And the King used to send for you.
He was called Louis. He was tall, and very thin, and fair, and he had a bad back. He had bought the crown of thorns, and built a chapel to put it in. He used to sit under an oak tree, at Vincennes, and anybody could come up to him and say what was the matter.
@note louis
louis: I've got a council tomorrow, Brother Thomas. I can't see my way through it. It's about the coinage. I wonder if you'd sleep on it.
~* When he had something difficult to settle in his council, he used to let him know about it in the evening. And he'd ask him to think it over in the night, and tell him in the morning. {{consulebat}}
And you did. You always gave him an answer, and he always wrote it down.
@note kingcounsel
?! And then he asked you to dinner.
+ Say that you'd be delighted. => Say that you're very busy.
  You were doing the Manichees.
+ Say that you haven't anything to wear. => Say that you really are very busy.
  He asked the Prior. The Prior said that you'd be delighted.
+ Say that you'll be no good at it. => You were right about that.
  The Prior came with you. He'd told you about the forks.
.
@bg vking
@mus dinner
@amb crowd
So there you were. It was a very long table. There was the Queen, and some dukes. There was a swan, and it had still got its feathers on. And the King was next to you, eating a bit of fish. He put water in his sauce, so as not to enjoy it.
@note dinner
And they were talking about horses. And it got further and further away.
@bg scholar
@mus manichee
@amb off
It was the Manichees. They were a long time ago, and they were still about, in the south. They said that there were two of them. There's a good God, and he made your soul. And there's a bad one, as old as he is, and just as strong, and he made this, all this, the meat, and the mud, and the lightning. And you can't argue with it. You look around, and it does look as if somebody hates us.
@note manichees
And there was that boy in Rome. He'd got a brother who was ill. And you'd told him that God would bring some good out of it. And he had said, all right.
But what is it? It must be something. If a tower comes down, and somebody's in it, you can't tell me that it's nothing.
@pause 700
It was quite dark in there. And you went on down. There was a hole in a shirt. Your mother had a needle. And you looked at the hole, and you thought, what's that made of?
@bg table
@mus dinner
@amb crowd
@sfx thud
@fx shake
@foot manichaei
you*: And that settles the Manichees! {{manichaei}}
@note thump
It was so quiet that you could hear the swan.
You'd hit the table. You had hit it with your whole fist. There was a cup going round and round on the floor, and it went on for a long time.
?# louis|At the King's table|The Prior had you by the cloak. He was saying, in your ear, Master, you're having dinner with the King of France. You said that you were very sorry. What did the King do?
+ He had you shown out {no}
  One of the dukes would have liked that.
+ He laughed {no}
  He didn't laugh much. He was thinking.
+ He sent for a secretary {ok}
  He said, be quick, before he forgets it. And a man came and sat down between you and the swan, and got out his pen.
+ He asked what a Manichee was {no}
  He knew. He'd been to school.
.
~* He didn't want that thought to be lost. So he called his own secretary, and he had it written down in front of him, there and then. {{scriptor}}
@bg crown
@mus louism
@amb off
louis: Now, tell it to me slowly.
? He's put down his fish. He'd buried three of his children. He really wants to know.
+ "It isn't a thing. It's a piece missing." {W rec}
  @foot privatio
  you: There's no such stuff as blindness. There's an eye, and something that ought to be in it isn't there. So nobody made it. And it can't live by itself. If you took away everything good, there'd be nothing for it to be wrong with.
  = He told the King that evil isn't a thing. It's a hole. He said that you can fall down a hole and break your neck. But you needn't be afraid that somebody is at the bottom, and that he's as big as God.
+ "It's always something good, in the wrong place." {H rec}
  you: A wolf's a good thing, if you're another wolf. Fire's good. Everything that hurts us is only being what it is. It's run into something that's being what it is.
  = He told the King that there's no wickedness in lightning. It was going from one place to another, and somebody was in the way. He stopped there, and he didn't eat anything else.
+ "It's what you can't see by." {B}
  you: There isn't a second sun, that gives out dark. There's only the one. And there are places where it doesn't get to.
  = He told the King that there's only one light. He said that darkness can't do anything to it. It can only be wherever it isn't.
.
louis: So we weren't ever up against two of them.
you: No, Sire. There was only ever the One.
He didn't say anything. And then he asked if you'd mind if he told the Queen.
@note evil
@bg lesson
@mus scholarm
@amb crowd
And then you had to do it again in the morning, without the swan.
They'd all heard. It had gone round the whole university by breakfast. You'd broken the King's table, or you'd broken the King. They were sitting on the stairs, and there was one on the window sill.
You were doing a whole set of disputations about evil. And there was only the one thing that they wanted to know. They wanted to know whose fault it is.
@work malo
@disp d2
@bg writing
@mus unicorn
@amb quills
@foot amicos
you*: What we can do through our friends, we can do. {{damicos}}
He has stopped writing.
reginald: Did you say that in front of all of them?
you: I thought that you knew. Who's been holding the spoon?
= I must have copied that out four or five times, for people who wanted it. I never noticed that it was about me.
@bg winter
@mus unicorn
@amb wind
And the next summer he took the Cross again. Everybody told him not to. He couldn't sit on a horse by then. He had to be carried.
He got as far as Tunis. They'd all got dysentery, and he died there, on a bed of ashes. The last thing that he said was "Jerusalem". They boiled him in wine, and sent the bones home in a box.
@note crusade
?# wife|Questions from the floor, in Paris|There was another man. He wanted to take the Cross too. And his wife was rather pretty, and she couldn't go with him, and he wasn't quite easy in his mind. Ought he to go?
+ Yes. God comes first {no}
  He'd got that from a sermon.
+ No. He ought to stay at home {ok}
  He's promised to look after her. He hasn't promised the other thing. You don't leave out what you've got to do for the sake of something that you'd like to do for God.
+ Yes, if he locks her up {no}
  You've been locked up. It doesn't work.
+ He ought to ask her {no}
  It's a good idea, in general.
.
@note wife
And it was that same year, and somebody asked you this.
?# crusader|Questions from the floor, in Paris, 1271|A man takes the Cross, and he sets off for the Holy Land, and he dies. Is it better for him to have died on the way there, or on the way back?
+ On the way there. He's going towards it {no}
  It's what everybody thought. You could hear them breathe in.
+ It's exactly the same {no}
  You don't often get off as easily as that.
+ On the way back {ok}
  Because he'd done it. He'd set out, and he'd gone through with it. God doesn't lose anything. All of it's been put by, like money in the bank.
+ It's better not to go {no}
  You'd said that about the man who was worried about his wife.
.
@note returning
@fx black
@ch c14|XIV|One Mind|Paris, 1270
@thomas master
@at paris
@bg lesson
@mus sigerm
@amb crowd
There was a young man, over in the Rue du Fouarre. That means the street of straw. It's what the students sat on.
@note fouarre
He was called Siger, and he came from Brabant. He taught Aristotle, and nothing else. He was about thirty, and he was very handsome, and they'd have followed him into the river.
@note siger
siger: I only tell them what the philosopher says. I don't say that it's true.
you: But isn't it what you're there for?
siger: I'm there to tell them what he says.
@bg aristotle
@amb off
And what Aristotle said, according to him, was this. He had it from an Arab, called Averroes. They called him the Commentator, as if there weren't any others.
@note averroes
When I think that two and two are four, and you think that two and two are four, it's the same four. So how can I have got it, and you've got it too? It can't be in my head, or you'd have to have another one. So it isn't in anybody's head. There's only one mind. It's up there somewhere, like the moon, and it thinks, and we've each got a bit of a reflection. And when you die, your bit stops. And it goes on.
reginald: But that's horrible.
you: It's very good. That's what was so bad about it.
@bg winter
@mus mob
@amb crowd
And it had got out into the street. There was a knight, in Paris, and he was dying. And he was a dreadful old man. And they sent a priest to him, to hear his confession.
@foot petrus
~* If Saint Peter's soul is saved, then mine is too. Because if we all think with one mind, we'll all come to the same end. {{miles}}
@note knight
And so you could do as you liked. It wasn't you.
? Reginald says that they ought to have been locked up, the whole lot of them.
+ "You can't lock up an argument." {B}
  you: If you lock a man up for it, everybody's going to think that he was right. You've got to find out where it's gone wrong, and show him.
  = He wouldn't have them punished. He said that if someone has gone the wrong way you don't help by putting out his lamp.
+ "He was my brother in this. He loved the same man." {H}
  you: There weren't ten people in Paris who'd read Aristotle properly. And he was one. I used to see him across the street, and think, I could talk to you all night.
  = He liked Siger. He was the only one who did. He said that he'd sooner argue with somebody who cared about it than agree with somebody who didn't.
+ "I wanted him to say what he thought. Himself." {W}
  you: He said that it was true in philosophy, and it wasn't true in church. And I thought, well, which one do you go home with?
  = He said that there can't be two truths. He said that the man would come apart down the middle.
.
@bg writing
@mus unitatem
@amb quills
So you did it in about a week. You hardly went to bed. And you said at the start that you weren't going to quote the Bible at him. It wouldn't have been fair. You were going to do it out of Aristotle.
@work unitate
@art a5|Whether we've all got one mind
siger: You'll put it properly?
you: Listen.
= It seems so ¦ What I know and what you know is the same thing. If it was in two minds it'd be two things. So we've only got the one mind between us.
= Moreover ¦ If my mind was part of my body, it would be a particular size, and a particular colour. And it can think about any size, and any colour. So it isn't mine. It's only visiting.
= Moreover ¦ Averroes says so, and he'd read everything.
siger: Yes. That's it. That's better than I do it.
@note unitynote
@foot hichomo
= On the contrary ¦ This man thinks. {{hichomo}}
siger: I beg your pardon?
you: This one. You. You're doing it now.
? He's gone rather pale. It's three words long. He's trying to see if there's a way round it.
+ "A wall doesn't see." {B rec}
  = I answer that ¦ You say that the mind's joined to me because it uses the pictures in my head. But there's a colour on that wall, and I see it. It doesn't make the wall see. If the mind's only looking at my pictures, then I'm not the one who's thinking. I'm the wall.
+ "Who was it that did it?" {W rec}
  = I answer that ¦ If it isn't me that thinks, then it isn't me that chooses. So nobody has ever done anything. You couldn't praise a man, or blame him, or thank him. You couldn't say that you were sorry. There'd be no one to say it.
+ "Then whom are you talking to?" {H rec}
  = I answer that ¦ If we'd only got one mind, you would already know everything that I do. I'd never have to teach you. And there wouldn't be any reason to have people, more than one. And there are. God seems to like there to be a lot.
.
= To the first ¦ It's the same thing that we both know. It doesn't have to be the same knowing. Two people can look at one tree.
@art end
@note article5
And then you got to the end. And you thought about the students. They were nineteen. And he'd been telling them, behind his hand, that there was nobody in there.
reginald: I remember that bit. I thought that the pen would go through the paper.
@foot inangulis
you*: If there's anybody who's proud of this knowledge, as it's wrongly called, and he wants to say something against what I've written, then don't let him do it in corners, and in front of boys who can't judge such difficult things. Let him write back, if he dares! {{angulis}}
@note corners
you*: And he'll find me there. And I'm the least of them. He'll find a great many others, who care about the truth. {{angulis}}
It was the only time that you were ever angry on paper.
@bg averroes
@mus sigerm
@amb off
~ You've knocked him flat, Master.
You didn't like that. They made a picture of it, afterwards. There's you, in a great gold chair, and poor Averroes is on the floor, looking at his book. You'd read him every day of your life. You never called him anything worse than the Commentator, and you got more than five hundred things out of him.
@note giovanni
And Siger read it. He read it all, and he went away. And when he wrote about it again he'd changed his mind. Or he'd changed part of it. He said that he wasn't certain.
siger: This man thinks. It kept me awake, you know. I used to lie there, and I'd think, well, who's this, then?
@note sigerlater
@bg library
@mus peckhamm
@amb crowd
And then the others started. Because if the philosophers thought that you were too holy, there were the Franciscans, and they thought that you were a philosopher.
peckham: You're saying that it can't be proved that the world ever began.
you: I'm saying that it did begin. And that we only know it because we've been told.
peckham: He's on their side! Listen to him! He's let the pagans in by the back door, and now he's carrying their luggage!
That was Brother John Peckham. He was English. He'd got a voice like a saw.
@note peckham
?# begin|In the First Part|Can you prove that the world had a beginning?
+ Yes. Everything must start somewhere {no}
  Everybody in the room thought so, and half of them had a proof. You'd looked at all of them. They didn't work.
+ No, and it never had one {no}
  That was Siger's view. Or it was Aristotle's.
+ No. You have to be told {ok}
  God could have made a world that had always been there. He didn't, and we know it because it says so. And it's no kindness to the faith to prop it up with bad arguments. People only laugh.
+ No, and it doesn't matter {no}
  It matters a good deal. It's the first line of the Creed.
.
@note eternity
@work aeternitate
@bg vparis
@mus peckhamm
And he shouted at you in front of the whole university. He called you all sorts of things. They were long ones.
~* No matter how much he provoked him, with words that were swollen and puffed up, Brother Thomas never said anything that wasn't humble. He answered him with sweetness and courtesy. {{peckham}}
reginald: He became the Archbishop of Canterbury.
you: I'm glad. He was very fond of processions.
@note canterbury
@bg stair
@mus unitatem
@amb crickets
And you went home, and you were tired. And there was a student waiting on the stairs.
~ Master. If I think that something's right. And I'm wrong, and I don't know it. What ought I to do?
?# conscience|In the Second Part, and from the floor|He really believes it. And he's mistaken. Ought he to do as his conscience tells him, or not?
+ No. He ought to do what's really right {no}
  But he thinks that it's wrong. So he'd be doing what he thought was wrong. And he'd be doing it on purpose.
+ Yes. If he went against it he'd be doing wrong {ok}
  Even then. Even if it told him that believing in Christ was wicked, he'd be doing wrong if he did it. It's the only way that the truth has of getting to him. But he ought to go and find out if it's working.
+ He ought to do what he's told {no}
  And how will he know that he ought to do that?
+ It doesn't matter, so long as he's sincere {no}
  It doesn't make it a good thing to do. It only means that he mustn't do the other.
.
@note consciencen
you: This man thinks.
~ Sorry, Master?
you: Nothing. Mind the third step.
@bg comet
@mus sigerm
@amb wind
They banned it in December. The Bishop did. There were thirteen things that nobody was allowed to teach, and "there's only one mind" was at the top. Siger had to leave, in the end. He went to Italy, to clear his name, and he had a secretary who'd gone mad, and he stabbed him.
@note sigerdeath
? You didn't know about that. It hasn't happened yet. But you've been wondering how he is.
+ "I hope that I was fair to him." {W}
  = He asks me about Siger sometimes. I say that I haven't heard anything.
+ "I ought to have asked him to dinner." {H}
  = He told me that he'd won the argument, and that what he had wanted was a friend.
+ "He wasn't wrong about all of it. I never said so." {B}
  = He told me that Siger had been right about a good deal, and that he wished he'd put that in.
.
There was a boy in Florence, and he was five. He's going to put the two of you in heaven, in the same ring of lights. And it'll be you who introduces him.
@note dantesiger
@fx black
@ch c15|XV|Visitors|Paris and Naples, 1270 to 1272
@thomas master
@at paris
@bg books
@mus nocturne
@amb crickets
reginald: You've got to do the ghosts.
you: They weren't ghosts.
reginald: What would you call them?
You have to think about that.
you: Visitors.
@note visitors
@bg writing
@mus sentences1
@amb quills
You were doing four books at once. They were mostly Aristotle, he was so badly served. You'd got somebody who could read Greek, and he did you a new one, word for word, and you went through it line by line, to see what the man had meant. You did twelve of them. Nobody had asked you to. It's a job for somebody who teaches boys, and you weren't even teaching it. You only thought that they ought to have it.
@work aristotlew
@work ioannem
@note commentaries
~ How do you get through so much, Father?
you*: I've never read a book that I didn't understand. {{librum}}
You weren't boasting. Somebody had asked you what you were most grateful for.
@note reading
@bg vbona
@mus bonam
@amb off
You'd see Bonaventure, when he was in Paris. He was the head of all the Franciscans by now, and there were thirty thousand of them, and he'd gone grey.
And there was one afternoon when you went round to his room, and the door was open. He was at his desk, and he'd got his back to you. He was writing the life of Saint Francis. And his face was wet.
?# bonaventure|In the doorway|You'd walked right across Paris, and you had something that you wanted to ask him. What did you do?
+ You coughed {no}
  You'd taken a breath to do it.
+ You went away again {ok}
  On your toes. You're not built for it. And you said to the brother who was with you, let's leave a saint to work for a saint.
+ You read it over his shoulder {no}
  You'd have liked to. You were tall enough.
+ You sat down and waited {no}
  He'd have felt you there. You make the floor bend.
.
@note saintsaint
They say that he once asked you where you had got it all from. It was supposed to be what library. And you pointed at the crucifix.
reginald: Did you?
you: I may have been pointing at the door.
@bg crypt
@mus marottam
@amb wind
And then there was your sister.
It was Marotta. She'd been an abbess for years. And you looked up one night, and she was there.
marotta: I'm in purgatory, Thomas. It's quite all right. I shall want some Masses. I've worked it out. I'll tell you how many.
~* He was in Paris, and his sister appeared to him. She told him that she was in purgatory, and she asked for a certain number of Masses. {{purgatorio}}
@note sisterghost
Nobody had told you that she was dead.
So you called the students together, and you asked them. And they all did it. There were boys from Denmark who were saying Mass for her. And you put it out of your mind, as far as you could. And it was a year or so afterwards, and you weren't even in the same town.
@bg morning
@mus girdlem
@amb birds
marotta: There. That's that done. They were very nice about it.
She looked about seventeen. She'd got a ribbon on.
?! She's only going to be here for a minute. You've got a hundred questions. You've got ten thousand.
+ Ask her what God is. => You don't ask her that.
  You had your mouth open. You don't know why you didn't. You think that perhaps you wanted to go on not knowing, for a bit, now that you'd got so close.
+ Ask her how she is. => Ask her how everybody is.
  She smiled at you. She said that you never used to ask.
+ Ask her about yourself. => All right. Ask her.
  Tu, frater, es in bono statu. You're all right, she said. You'll be coming soon. They've got something rather better put by for you than they had for us. Just keep hold of what you've got.
.
marotta*: You're in a good way, brother. And you'll be with us soon. But there's more glory ready for you than there was for us. Only hold on to what you have. {{bonostatu}}
And you asked her about your brothers.
marotta: Landulf's still in purgatory. He's being terribly slow about it.
you: And Rainald?
@foot azureis
@bg frederick
@mus rainaldm
@amb off
@pause 900
marotta: He's in heaven. He's been there the whole time.
@note rainaldheaven
~* An angel showed him a book. It was written in letters of blue and gold. And he found his brother's name there, in the gold lines. Those were the martyrs. {{azureis}}
Because he'd died for it. He had got on the right side, and it had killed him, and God had counted that.
? You've told Reginald about this before. He always has to get up and see to the fire.
+ "I'd been asking for twenty years." {W}
  = His brother's name is in gold. He told me that he had asked God about it every day, and he never got so much as a hint. And then it was quite casual. She might have been telling him that it had stopped raining.
+ "He'd have been so surprised." {H}
  = He said that his brother had thought that holy people were the ones like Thomas. He said that he would have given a good deal to see his face.
+ "Gold and blue. It was beautifully done." {B}
  = I asked him what the writing was like. He said that it was the best hand he'd ever seen. He said that you could read it from across the room, and that it seemed to be rather pleased about something.
.
@bg vcross
@mus tedeum
@amb crickets
And it was in Paris too that they came to you about the bread.
They'd got stuck, all the masters. It was about how it can still look like bread, and taste like it, when it isn't. And they agreed that they'd ask you, and they'd do whatever you said. And you wrote it. And you took it, and put it on the altar, in front of him, like a boy giving in his homework.
@note accidents
you*: Lord Jesus Christ, you're really here in this. And I'm trying to understand you in it, and to teach it truly. So I ask you, if what I've written comes from you, and it's true, then let me say it. And if I've put down something that isn't, then stop me. {{siexte}}
~* You have written well about this, the Sacrament of my Body. {{benedehoc}}
~* You've settled the question well, and truly. It's as much as anyone can understand of it on the way, and as much as can be put in human words. {{benedehoc}}
reginald: As much as anyone can.
you: Yes. I noticed that.
@note ontheway
@bg morning
@at naples
@mus romanusm
@amb birds
And the other one was Romanus. He'd been your student. You had left him your chair in Paris, when you came away. And you'd been back in Naples for a few months, and you were in the church, and you looked up, and he was coming towards you between the pillars.
you*: Brother Romanus! Welcome! When did you get here? {{romanus}}
@note romanus
romanus*: I've passed on from this life. But I've been allowed to come and see you, because of what you've done. {{romanus}}
And you had to hold on to something.
you*: Well, if that's how God wants it. Then in his name, tell me. How do I stand? And does he like what I've written? {{romanus}}
romanus*: You're in a good way. And what you've done is pleasing to God. {{romanus}}
you*: And you? {{romanus}}
romanus*: I'm in eternal life. I was in purgatory for a fortnight. The Bishop of Paris had asked me to see to somebody's will, and I kept putting it off. {{romanus}}
@note will
And you ought to have left it at that. But you couldn't. You'd been arguing about it with him for years. It was about whether the things that we learn here are any good to us there. It was whether we get to keep them.
?# friends|In the First Part|You've put it in a book by now. When we die, do we still know what we knew? Do we know each other?
+ No. We shan't need it {no}
  You don't get given something, and have it taken away for being good.
+ Yes {ok}
  The learning stays, because it's in the soul, and that doesn't wear out. And the people that we love here we'll love there. There'll only be more reasons.
+ Only the important things {no}
  Somebody'd have to sit and decide. It'd take for ever.
+ Nobody can say {no}
  He'd just come from there. And he was smiling.
.
@note remain
romanus*: Brother Thomas. I can see God. Don't ask me anything more about that. {{romanus}}
And you said... You did, you know. You couldn't help it. He was standing there, and he was all lit up, and he was trying to go.
you*: But since you can see him. Tell me this. Do you see God straight? Or is it by means of something? {{romanus}}
reginald: Oh, Father.
you: I know.
@foot sicutaudivimus
romanus*: As we've heard, so we have seen. In the city of the Lord of hosts. {{romanus}}
@note sicut
And he was gone. And there was the pillar, and a woman with a bucket.
It's a psalm. We'd been singing it all our lives.
? What did you make of it? It was the only answer that you ever had.
+ "It's all true. We've had it right." {W}
  = Romanus said that it's just as we have heard. He found that very funny. He said that he'd been afraid it was going to be something clever.
+ "He was so happy, and he'd come all that way." {H}
  = He said that Romanus might have gone anywhere. He could have gone to his mother. And he came and stood in a draughty church, to be asked about intelligible species.
+ "He's seen. I've heard. That's the difference." {B}
  = He said that it's one thing to hear about somebody your whole life, and learn it all by heart. And it's another thing when he comes in.
.
And I think now that it was starting then. I didn't think so at the time. I thought that I'd got the answer, and I went and wrote it down.
@fx black
@ch c16|XVI|The Old Woman|Naples, 1272 to 1273
@thomas master
@bg stair
@at molara
@mus nocturne
@amb crickets
reginald: I was ill, on the way down. You haven't put that.
It was the summer, and you were on your way to Naples from Paris. You had got as far as Molara, to the Cardinal's. You'd had a fever yourself, and you were over it. And he'd got it worse, and it wouldn't go. He was as yellow as a lemon. The doctor had stopped coming up.
And you didn't know what to do. You'd never looked after anyone. It had always been the other way about. You brought him some soup, and you'd forgotten the spoon. You read to him, and it was Boethius. You sat on the end of the bed, and it broke.
@note reginaldill
reginald: You sat on the floor, after that.
You had something round your neck. You always wore it. It was a bit of Saint Agnes, in a little case. She was about thirteen when they killed her. And you took it off, and you put it on his chest.
~* He prayed, and he laid the relic on the sick man's breast. And he was cured at once. {{agnes}}
?! He's sitting up. He's asking if there's anything to eat.
+ Say that it was Saint Agnes. => Say that you'll never let her feast go by.
  You said that there'd be a good dinner, every year, for everybody in the house. You only ever managed the one.
+ Say that he's to lie down. => Put your face in the blanket.
  You were there for some time. He patted you on the head. He thought that you were praying.
+ Get him something. => Get him everything.
  You came back from the kitchen with a ham. You'd never been so proud of anything that you'd written.
.
reginald: I'd never seen you carry anything before.
@at naples
@bg naples
@mus robin
@amb crowd
And you were home.
There was a different king. But it smelled just the same. There were the same fish, and there was a man who was selling them who remembered you. He said that you had grown.
@note naples2
@bg window
@mus cell
@amb birds
They gave you your own cell, at San Domenico. It had a window. You could see the mountain from it, with its little bit of smoke, like somebody thinking.
It was your old house. It was the same step that you used to trip over. The King was paying an ounce of gold a month for you, and the brothers were very pleased about it. You gave lectures, and students came over from Salerno.
@note ounce
@bg refectory
?# meals|In the refectory|You were in the middle of something. What did they use to do with your plate?
+ They kept it warm {no}
  They tried that. You'd come down at midnight, and eat the cloth.
+ They took it away, and you didn't notice {ok}
  You were looking up at the ceiling. They took the soup, and they brought the fish, and they took the fish. And you'd say that it was very good.
+ Reginald ate it {no}
  He has never once said that. He's gone rather pink.
+ They read to you {no}
  They did that anyway.
.
@note abstracted
And there was a young man who used to watch you. He wasn't a friar, he was reading law. He'd come in just to see you go by. You were always by yourself, and you went round and round the cloister with your head up, very fast for a man of your size. He was called Bartholomew. He thought that you were the happiest person that he had ever seen.
@note bartholomew
@bg sermon
@mus lent
@amb crowd
And it was Lent, and they asked you to preach.
It wasn't to the friars. It was to everybody. It was every day, at about three, after their dinner. And you hadn't preached in your own language for fifteen years. You'd only got the one that you had when you were small. You'd never managed to learn another.
~* He preached in the ordinary speech of the place where he was born. He could never change it, because his mind was always somewhere else. {{vulgari}}
@note dialect
reginald: They couldn't all get in. They were standing in the street.
And you shut your eyes, and put your hands on the edge of the pulpit, and began.
~* He preached with his eyes closed, as if he was seeing it, with his mind up in heaven. {{clausis}}
@note eyesclosed
You did the Creed. You did the Our Father, and the Hail Mary, and the Ten Commandments. You left out all the questions. There were fishermen there, and there were people with babies.
@work sermons
?# drink|In the Second Part|It's Lent, and you're all fasting. It's hot, and you've had your one meal. May you have a drink?
+ No. That's the point of it {no}
  The point of it's to keep you in order. It isn't to kill you.
+ Yes {ok}
  Drinking doesn't break the fast, even if it happens to do you good. It's only to help the food down. You may even have a few sweets, if they're for your digestion.
+ Only water {no}
  This is Naples.
+ If nobody sees {no}
  Everybody sees. It's Naples.
.
@note lentdrink
@bg oldwoman
@mus vetula
@amb off
And there was an old woman who used to sit at the front.
She'd come early, so as to get the step. She'd got a cloth on her head, and she used to bring her dinner with her, in a bowl. She was as deaf as a post. And she had her face turned up, like a saucer, and it moved when yours did.
@note vetula
oldlady: You want to speak up. They can't hear you at the back.
you: I'm sorry.
oldlady: It's very good, though.
@bg sermon
@mus lent
@amb crowd
@foot musca
you*: We know so little that there's never been a philosopher who could completely understand the nature of one fly. {{muscae}}
you*: They say that there was a man who lived for thirty years by himself, so that he could find out what a bee is. {{muscae}}
You'd got that from Albert. It may have been about Albert.
@note fly
And then you said the other thing. You had it written down. You'd written it in your cell, and you had thought that it was neat. You've got to see it. You were the most learned man alive. You'd got every philosopher who ever lived in there, one on top of the other. And you opened your eyes, and she was looking at you.
@foot vetulafoot
you*: There wasn't one of the philosophers, before Christ came, who could find out as much about God, or about what we need to know in order to live for ever, not if he tried with all his might, as any old woman knows now, by faith. {{vetula}}
@pause 900
She nodded. She knew that already.
@note oldwomannote
?! You've still got half an hour to go. You've got it all ready. It's about how we know things.
+ Go on with your notes. => Put the notes down.
  You didn't need them. You hardly ever did.
+ Explain what you mean by faith. => Ask her.
  You didn't do it out loud. But you thought, what is God? And you thought that if you went down there now, and asked her, she'd tell you. She wouldn't have to think about it.
+ Shut your eyes again. => Go on looking at her.
  She'd got one tooth. She was holding a piece of bread that she had forgotten about. She'd been listening to him for seventy years, and she still wanted to hear what he did next.
.
@bg oldwoman
@mus vetula
@amb crowd
oldlady: I liked the bit about the fly.
oldlady: I'll tell you what I do. I say, good morning, Lord, it's me. And then I get on.
you: Does he answer you?
oldlady: Well, he lets me get on.
? You were walking her home. She'd got hold of your sleeve. She asked you what you did all day. And you told her that you write books about God.
+ "And she said, does he mind?" {B}
  = There was an old woman in Naples who asked him if God minded. He said that he had never thought of it. He couldn't get to sleep.
+ "And she said, haven't you got anyone at home?" {H}
  = There was an old woman in Naples who was worried about him. She thought that he must be lonely, if he had to write it all down. She used to bring him figs.
+ "And she said, all of him?" {W}
  = There was an old woman in Naples who asked if he'd put all of God in it. He said, no, not all. She patted him on the arm. She said, well, never mind.
.
You've thought about her more than you have about Aristotle, this winter.
@bg choir
@mus mediavita
@amb off
And it was Compline, in the middle of Lent. They sing it then, and they don't sing it in the rest of the year. In the middle of life we are in death. And there's a line in it that you could never get through.
@foot neproiicias
~* Don't throw us away when we are old. Don't leave us when our strength gives out. {{neproiicias}}
~* When it was sung he was often seen to be carried away by it. And there were a great many tears, and they ran down his face. {{neproiicias}}
@note mediavitan
? Reginald used to stand next to you. He had a clean handkerchief. He never asked.
+ "I wasn't old. I was forty-eight." {W}
  you: But I could feel the bottom of it. It was like when you're ladling something out of a pot.
  = He wept at that verse. I thought that it was for the old. He told me that he could hear the spoon scraping.
+ "I was thinking of the old man at Monte Cassino." {H}
  you: He told me everything that he knew, and then they loaded up the mule.
  = He always wept at that verse. He was thinking of his schoolmaster, and I don't know how he died either.
+ "I thought, what if I'm no use any more?" {B}
  you: I only know how to do the one thing. And I thought, what will he want with me, if I can't do that?
  = He wept at that verse, and he's told me why. I've been thinking about it all evening. I had asked him, that very morning, when he was going to get on with Part Three.
.
@fx black
@ch c17|XVII|Nothing but You|Naples, 1273
@thomas master
@at naples
@bg window
@mus cell
@amb birds
reginald: You haven't put in the last one. It was upstairs, in the big room.
you: Was it the last?
reginald: We didn't know.
They'd come over from Salerno, and they'd brought their lunch. And it was about Christ. You couldn't think about anything else by then.
@disp d3
@bg window
@mus cell
@amb birds
@foot ullotermino
you*: Without any end. {{dtermino}}
reginald: He waited for you, afterwards, on the stairs. He wanted to know if it was going to be in the book.
you: I said that it was.
And it is. It's Part Three, question eighty-four. You only did six more after that.
reginald: There's one that you don't know about.
He has put his pen down. He's looking at his hands.
you: One what?
reginald: I ought to have told you. Dominic told me, and he made me promise. He thought that you'd be embarrassed.
@note dominic
@bg writing
@mus tertia
@amb quills
It was that summer, or it was the autumn. You'd begun on Part Three. It was Christ. You'd done the road up, and the road back, and this was the road. You had done how he could be born. You'd done whether he was ever frightened. You'd done the whole of his life. And you had got to the nails.
@work summa3
@note thirdpart
And you were up earlier and earlier.
@bg cloister
@mus tertia
@amb crickets
And there was Brother Dominic of Caserta. He was the sacristan. He had the keys, and he did the candles. He was a bit of an odd man, and he had noticed that there was somebody in the church before he'd unlocked it.
dominic: I'm not one to pry.
@bg vision
@mus nisite
@amb off
So he came in at the side, one night, in his socks. And he got behind a pillar.
It was Saint Nicholas's chapel. You were on your knees. And then he looked again, and you weren't.
~* He saw him lifted up in the air, about three feet. He watched him for a long time, and he was amazed. {{cubitis}}
reginald: He said that he could see the soles of your shoes.
you: They wanted mending.
@note lifted
@foot bene
And he heard somebody say something. And it wasn't you. It came from where you were looking. It was from the crucifix.
~* Thomas. You have written well about me. What will you take from me, as a reward for your work? {{benescripsisti}}
@pause 900
He could give you anything. He was the one who'd made it all. And you had been working for him for thirty years, and nobody had ever asked what you wanted for it.
?! You can have whatever you ask for.
+ To finish the book. => Nothing but you.
  It was nearly done. You only wanted another year.
+ To understand it. => Nothing but you.
  All of it, the Trinity, and the lightning. You could have known.
+ To see my brother. => Nothing but you.
  He'd have done it. He wouldn't have minded at all.
.
@bg vcross
@mus nisite
@amb off
@foot nonnisite
you*: Lord. Nothing but you. {{nonnisite}}
@note nonnisi
@pause 1200
@bg window
@mus cell
@amb birds
Reginald's crying, and he's trying to blow his nose quietly.
reginald: He told me before breakfast. He was white. He said that he'd got to go and do the candles.
And you don't say anything for a good while.
you: I thought that I was by myself.
reginald: No, Father.
you: Did it make a noise?
reginald: He said that it was quite an ordinary sort of voice.
It was. You had thought of that too.
You'd have expected something like the thunder. And it was the way that somebody speaks to you when you've both been working in the same room all day, and it's got dark, and he puts his tools down. He sounded a bit tired. He sounded as if he'd been looking forward to it.
And you'd been so careful. You had taken such trouble, over the nails, and the wood, and whether it hurt. You'd got a whole article on whether it hurt. You had been afraid that you might have got something wrong, in front of him.
you: Nobody had ever told me that before. That it was good. I mean, they had. But he was there.
@note washethere
? He has waited for five months to ask you this. You could have had anything. Wasn't there anything that you wanted?
+ "I wanted all of it. So I asked for that." {W}
  you: If I'd said anything else, I'd have had that, and not him. And if I've got him, what is it that I haven't got?
  = I asked him why he didn't ask for anything else. He said that he had thought that he was being greedy.
+ "It would have been rude." {H}
  you: He had asked me what I'd take. It was as if we'd been doing business. And I thought, oh no. Is that what you think? Is that what you've thought, all this time?
  = He said that it's what you'd say to anyone. If a friend comes to the door, and he says, what can I give you? You say, come in.
+ "It was what I'd been asking for since I was five." {B}
  you: What is God. I'd got the question wrong. It isn't a what.
  = He said that he'd been asking his schoolmaster for something that the poor man hadn't got. And he'd been asking in the wrong way. He'd been saying, tell me. He ought to have said, come here.
.
@note fivewords
And you got up, in the end, and dusted your knees. And you went up to your cell, and you sharpened a pen, and did the Resurrection.
~* After that he wrote very little. {{parum}}
@fx black
@ch c18|XVIII|Saint Nicholas|Naples, 6 December 1273
@thomas master
@at naples
@bg window
@mus cell
@amb wind
It was a Wednesday. It was a feast, Saint Nicholas, and it was your own chapel, so there were some extra candles. Somebody had put a pear on the altar step, for the children.
@note wednesday
reginald: You'd got a cold.
You had got a cold. You'd done four articles on penance the day before. You were going to do how you can tell if somebody's really sorry. You had it ready. You were thinking about it while you were putting on the vestments. You were thinking that you'd want a comma.
@bg lastmass
@mus kyrie
@amb off
In the name of the Father, and of the Son, and of the Holy Spirit.
Reginald was serving. He'd got the bell.
@pause 900
@fx white1
@pause 900
@fx white2
@bg shore
@mus vidi
@amb off
@pause 1400
@fx clear
reginald: Father?
You can't tell him. You would if you could. You told him everything else.
@note mutation
@bg lastmass
@mus kyrie
He saw you stop. He'd seen you stop before. And it was longer. And he looked at your face.
~* He was saying Mass in the chapel of Saint Nicholas at Naples. And he was struck by a wonderful change. {{mutatione}}
And you finished it. You did it all right, every word. You took everything off, and you folded it. And you went upstairs.
@bg desk
@mus silence
@amb wind
They were all there. There was Evan's cousin, and the one with the squint. They'd got the sheets ruled. They had their pens up.
~ Part Three, question ninety, Father. Article five.
You looked at it. There was the table. There were all those books. It was such a nice clear morning. And you put the pen in the rack, with the others, and hung up the ink.
@foot organafoot
~* After that Mass he never wrote anything again, and he never dictated. He hung up his instruments. {{suspendit}}
@note suspendit
They waited. They were there till the bell went for dinner.
@bg window
@mus silence
@amb crickets
reginald: I thought that you were ill. I thought, he'll be all right tomorrow.
And it was the next day, and the next. You used to sit by the window. You'd pray, and you would sit there.
reginald*: Father, how could you give up such a great work? You began it for the glory of God, and to bring light to the world. {{opus}}
you*: Reginald, I can't. {{possum}}
@note reginaldasks
And they were all very kind. They thought that it was your eyes. Somebody brought you an ointment. The one with the squint used to come in, in the mornings, and rule the lines, and wait for a bit, and go out again. And the Prior said that perhaps you'd like to do something lighter. Had you thought of doing the Psalms?
And you would have liked to help. You'd open your mouth. And it was like trying to tell somebody about the sea, and they'd given you a cup.
And he went on asking. He's very loyal. And he was afraid that you'd gone mad. So he asked you to take a holiday.
@bg castle
@at sanseverino
@mus countessm
@amb wind
It was nearly Christmas. You had a sister near Salerno. It was Theodora, and she was a countess now, and you were very fond of her. You got there, and it took a long time. And she came running out to meet you.
~* He could hardly speak to her. {{vixlocutus}}
@note countess
countess*: What is it? Brother Thomas is quite stunned. He hardly said a word to me. {{stupefactus}}
reginald*: He's been like that since the feast of Saint Nicholas. He hasn't written anything since. {{stupefactus}}
@bg shore
@mus vidi
@amb off
And you were sitting at her table, and there was a pie, and you went off again. It was for hours. He'd got hold of your cloak, and he was pulling at it. He thought that this time you might not come back.
And you sighed. You sighed like somebody who's been woken up.
@bg stair
@mus finism
@amb crickets
He'd got you into a corner by then, and he'd shut the door. He asked you again. He asked you in the name of God. He always does that, in the end.
you*: Everything that I've written seems like straw to me. Compared with what I've seen. And what's been shown to me. {{paleevidi}}
@note straw
@foot finis
you*: The end of my writing has come. {{venitfinis}}
@note finisn
you*: And I hope in God that the end of my life will come soon too, as the end of my teaching has. {{venitfinis}}
@shelf straw
@bg stacks
@amb wind
@pause 900
@thomas last
@at fossanova
@bg fire
@mus marshes
@amb frogs
And that's how you came to stop.
He's written it all down. He's looking at it. The fire has burned low, and there's somebody in the passage with some more wood.
reginald: So it was no good. Any of it.
you: I didn't say that.
reginald: You said that it was straw.
you: I did say that.
He's been your companion for fifteen years. He's gone blind over your handwriting. He has walked to Paris and back. And he has carried the whole of it on his back, in a bag, from house to house, and dried it out when it got wet.
reginald: I want to put a question, Father. I want it done properly.
And he takes a clean sheet.
@art a6|Whether Brother Thomas ought to finish his book
@note article6
= It seems that he should ¦ He said that he would. He promised the beginners. And they're still there. They're in Rome, and they've got their heads in their hands.
= Moreover ¦ If a man gives up when he's nearly done, it's as if he'd never started. There are only the sacraments to do, and the end of the world. I'd help.
= Moreover ¦ You always said that it's better to give light than to have it. You said so! And you've had it. And now you won't give it to anyone.
He can hardly see the page.
= Moreover ¦ I don't know what I'm for, if you don't.
That isn't in any of the books. You take hold of his hand, the one that's got the pen in it.
= On the contrary ¦ It's stopped.
? He's looking at you. And nobody has ever had a better pupil. And you've got to answer him.
+ "You're thinking of the wrong end." {W}
  = I answer that ¦ There are two sorts of end. There's the last page. And there's what it was for. A road comes to an end at the house. And nobody stands on the doorstep, and says, what a pity, there isn't any more road.
  reginald: And it got there?
  you: It got there.
+ "I did give it to somebody." {H}
  = I answer that ¦ I thought that I was writing it to tell people about him. And I was, and it does. But I was writing it to him the whole time, like a letter. And one day he came to the door. And you can't go on sitting there, and writing to somebody, when he's come into the room.
  reginald: And that's what it was?
  you: It was something like that.
+ "When the sun's up, you put out the candle." {B}
  = I answer that ¦ It isn't that the candle was lying. It was quite right about where the table was. It was only ever meant to get you as far as the morning.
  reginald: But it isn't morning for the rest of us.
  you: No. So you hang on to that.
.
@foot palea
= To the first ¦ Straw isn't rubbish. You don't burn it. You lie down on it. And beginners have got to have something to lie on.
= To the second ¦ You know how it goes. You could do it yourself, with a pair of scissors. Most of it's in the Sentences.
reginald: I couldn't possibly.
you: You've got the handwriting.
= To the third ¦ I can't. It doesn't go into words. I'd tell you that before I'd tell anyone. I've got nothing to put it in.
= To the fourth ¦
He waits. He's holding the pen so tight that it's bent.
? There's only one of those left.
+ "You're for what I'm for." {B}
  = To the fourth ¦ The same as me. And you'll see it, and then you'll laugh.
+ "You were never for the book." {W}
  = To the fourth ¦ It wasn't ever the book that you were looking after.
+ "You're my friend." {H}
  = To the fourth ¦ You're my friend. I ought to have said so in Part One.
.
He's put his head down on the blanket. You put your hand on it.
@art end
you: And where did they put him, when he was born? What was in it?
reginald: In what?
you: The manger.
And after a bit he starts to laugh.
@note manger
@fx black
@ch c19|XIX|The Branch|The road to Lyon, January and February 1274
@thomas last
@at teano
@bg road
@mus roadm
@amb wind
reginald: There's only the journey left.
you: You'd better do that. I wasn't attending.
@note roadnote
The Pope was having a council, at Lyon. It was to put things right with the Greeks. And he'd written to you himself. You were to bring your book. It was the one against their mistakes.
@note lyon
reginald: I thought that it'd do you good. I thought, he'll get there, and they'll ask him something, and he won't be able to help it.
So you set out, in January. They gave you a mule. You didn't like being above other people. But you couldn't walk.
@bg scolastica
@at aquino
@mus telucis
@amb wind
And there was a letter that caught up with you, at Aquino. It was from Monte Cassino. They'd got a new abbot, called Bernard, and some of the monks were upset. They'd been reading Saint Gregory. He says that God knows the day that you're going to die, and it can't be any different. So what was the good of their saying their prayers? They wanted to know if you could come up, and talk to them.
@note bernard
You looked up at it. It was all lit up. You could see the gate.
reginald: It's six miles out of our way, and it's all uphill.
And you said no. And you said that you would write.
reginald: I nearly fell off. I got the ink out so fast that it went over the mule.
@bg desk
@mus telucis
@amb quills
@work bernardo
you*: To the Abbot of Cassino. From Brother Thomas of Aquino, his devoted son, who is always and everywhere ready to obey him. {{casinensi}}
You said his son. You'd never stopped belonging there.
@foot video
you*: When God knows that somebody's going to die, at a certain time, we say that he knows it beforehand. That's only our way of putting it. What we ought to say is that he sees him die. He sees it as I see Peter sitting, while he's sitting there. {{sedere}}
@note petersits
you*: And it doesn't make anybody sit, that I can see him sitting. {{sedere}}
?# past|In the First Part|Can God change what's happened? Could he make it that Rome never fell, or that she wasn't in that bed?
+ Yes. He can do anything {no}
  He can do any thing. That isn't a thing. It's only some words that don't go together.
+ No {ok}
  It was. And he can forgive it, and mend it, and bring something out of it that nobody could have thought of. But he can't make it not have been.
+ Yes, but he's promised not to {no}
  He hasn't had to promise.
+ He could, if enough people prayed {no}
  Then none of us would ever know where we were.
.
@note pastnote
It was the last thing that you wrote. It was to the monks. And you were thinking about an old man with a stick, and you'd said that you would write to him if anybody told you.
@note lastletter
= I didn't know that, when I was writing it out for him. I only thought that he was better.
@bg olives
@at borgonuovo
@mus roadm
@amb birds
And then there was the tree.
It was past Teano, going down to Borgo Nuovo. It had come down across the road in the wind, and there was a branch sticking out. And you were on the mule, and you were looking up.
@note tree
?# branch|On the road below Teano|Reginald saw it. There was a dean there, and his nephew. They all shouted. What happened?
+ The mule stopped {no}
  The mule was walking along nicely. It wasn't the mule that was going to hit it.
+ You ducked {no}
  You'd have had to be there.
+ You hit your head on it {ok}
  You went straight into it. It made a noise. And you didn't fall off, you only stopped. And they all came running.
+ You said that it was a very fine branch {no}
  You did say something of the kind. That was afterwards.
.
@sfx thud
@fx shake
reginald*: Are you hurt? {{laesus}}
you*: A bit. {{parumlaesus}}
~* He was almost stunned by it. {{laesus}}
And so he walked along next to you. And he was frightened, and he wanted to keep you talking.
reginald*: Father. You're going to the Council. A great deal of good will come of it. It'll be good for the whole Church, and for our Order, and for the Kingdom. {{concilium}}
you*: Please God that it does. {{concilium}}
reginald*: And you and Brother Bonaventure are going to be cardinals! And you'll do such honour to your Orders. {{cardinales}}
@note cardinals
you*: Reginald. I can't be as much use to our Order in any other way as I am in this. {{instato}}
reginald*: I'm not saying it for your sake, Father. It's for the good of everybody. {{instato}}
And you stopped him.
@foot securus
you*: Reginald. You can be quite sure of it. I am never going to change what I am. {{mutabo}}
@note status
? He thought that you meant that you'd say no to the hat. What did you mean?
+ "I meant that I'd say no to the hat." {W}
  = I asked him what he'd meant by it, on the road. He said that he had meant what he said. He never in his life meant anything else.
+ "I'd asked God for it. I thought that he'd do it." {H}
  = He had asked God for three things. That he'd never love anything more than him. That he'd never be anything but a friar. And that he'd be told what had become of his brother. He said that it was a good bargain, and he'd had the last one already.
+ "I had seen the end of the road." {B}
  = I thought that he was talking about being a cardinal. I was so pleased with that mule.
.
@bg council
@mus bonam
@amb off
Bonaventure did go. They'd made him a cardinal already. They had found him in the garden, doing the dishes, and he told them to hang the hat on a tree until he'd finished. And he died there, in July, at the Council.
@note bonaventuredeath
It's been twenty years. And I suppose that they're still having it out.
@bg olevano
@at maenza
@mus francescam
@amb wind
So they turned off, to Maenza. There was a castle there. You had a niece, Francesca, and it was hers. And you got down off the mule. And you couldn't eat.
@note maenza
It wasn't that you wouldn't. It was like trying to eat a word.
@bg herring
@amb off
They tried everything. There was a doctor, he was called Master John. And he asked you if there was anything, anything at all, that you thought that you might fancy.
And you thought about it. And it came into your head, out of nowhere. It was Paris, and it was a Friday. There was a stall by the bridge.
you*: I think that I could manage some fresh herrings. I used to have them in France. {{herring}}
@note herringnote
They looked at each other. You can't get herrings there. They don't live in that sea.
@bg inn
@mus hurry
@amb crowd
And the doctor went out into the square, not knowing what to do. And there was a man coming up with a mule, and he'd got some baskets. They were sardines, from Terracina.
@bg fish
?# herrings|In the square at Maenza|The doctor got him to open them. There was sardine, and sardine, and sardine. And then there was the last one. What was in it?
+ Sardines {no}
  So the man swore. He'd packed it himself.
+ Herrings {ok}
  Fresh ones. The man said that he'd never seen them before in his life. He'd have charged more.
+ Bread {no}
  Wrong story.
+ Nothing {no}
  It was quite heavy.
.
~* He was amazed. Nobody had ever seen that kind of fish in those parts. {{allecibus}}
And they came back in with them, cooked, with everybody behind them. And there was butter on them. And you could smell it.
You'd wanted it. And there it was, and it had come from the other end of the world. And you put the fork down.
you*: Master, it's better if I trust myself to God's providence. I don't dare to eat this fish. God has given it to me by his power, and I wanted it too much. {{desiderio}}
? Reginald has never understood it. It was only a fish.
+ "I was ashamed. I'd only said it for something to say." {H}
  And you looked round at them all, and said that they'd better not let it get cold. They had it between them. Francesca had two.
  = There were real herrings at Maenza. I ate one. He watched us, and he enjoyed it very much.
+ "It was enough to know that he'd heard me." {B}
  It's an extraordinary thing, to have God take so much trouble about a fish. You lay there, and thought about it. You weren't hungry any more.
  = He asked for herrings, and God sent them, and he wouldn't eat them. I said that it was a waste. He said that it had been the nicest thing that anyone ever did for him.
+ "I'd already said what I wanted." {W}
  Domine, non nisi te. You'd said it. You couldn't very well go and add, and a herring.
  = I thought that he was being too strict with himself. I didn't know, then, about the other thing. Dominic had told me, and I hadn't put the two together.
.
@note fishrefused
@bg lilies
@mus marshes
@amb frogs
It was three or four days. And you got worse. And you asked them to take you to the monks. It was only six miles, over the hill, and then down into the marsh.
@note tofossanova
~* If the Lord is going to come for me, it's better that I should be found in a religious house than in somebody's castle. {{domoreligionis}}
And there were the white buildings, in the evening. There was the wheel going round. They'd come out to the gate to meet you, and they'd got their sleeves over their hands because it was cold.
@bg cloister
@at fossanova
@mus requies
@amb off
And you went into the church first. And then you came through into the cloister. And you were very tired. And you put your hand on the doorpost.
@foot requies
you*: This is my rest, for ever and ever. I'll live here, because I've chosen it. {{requies}}
@note requiesn
And everybody heard you say it. And it's out of a psalm, so they thought that you were being polite.
And Reginald had gone and stood with his face to the wall.
= I'd brought the bag in. I had got his pens in it. I thought that I'd better unpack.
@fx black
@ch c20|XX|The Song of Songs|Fossanova, March 1274
@thomas last
@at fossanova
@bg fire
@mus marshes
@amb fire
So that's all of it. He's got forty sheets there. He squares them up, and he puts a stone on top.
@note marchfour
reginald: Was it in the right order?
you: It was very good. You're much better at it than Evan.
And there's a lady here. She's very small, and she's got a basket. She's walked from Piperno, and it's three miles, and she has told the porter that she's not going to be stopped by anybody.
reginald: Mother, you can't come in here.
She can't either. So she stands on the other side of the door, and she talks to you through the crack.
~ Is he eating?
reginald: No, Mother.
~ I wasn't asking you. Father! Did you have the cheese?
you: It was very good.
It was, too. You'd had a piece about the size of a thumbnail.
~ I've not seen him since he was twenty. I said to him, what do you do all day? He said, I look after a man who's writing a book. Is it finished?
@pause 700
He's gone as white as a sheet.
? She'd like to know. She lent him to you.
+ "Yes. He's just finished it." {W}
  She says, well, that's good. She says that he was never one for leaving things. And Reginald is looking at you over the top of the blanket.
  = My mother asked him if the book was finished. He said that I had just done it. I said that he oughtn't to have told her that. He said that it was perfectly true.
+ "I couldn't have done it without him." {H}
  She doesn't say anything. And then she says that she'd better be getting back, and you can hear her blowing her nose, all the way down the passage.
  = My mother came. He told her that he couldn't have done it without me. She's going to tell the whole of Piperno.
+ "It got as far as it goes." {B}
  She thinks about that. She says that it's the same with knitting.
  = My mother says that she doesn't know what all the fuss is about. She says that he's the only one of us who's got any sense.
.
And she's left some eggs.
@note reginaldmother
It's the first week of March. There's some blossom out, behind the kitchen. And the monks are at the door. There are six or seven of them, and they're pushing one in front.
abbot: Master. We don't like to ask.
you: Do ask.
abbot: It's only that we've never had anybody like you here. And we wondered. If you weren't too tired. If you'd leave us something, to remember you by.
@note askedsong
reginald: He's ill. He doesn't write any more. He can't...
you: What would you like?
abbot: Saint Bernard did us the Song of Songs. But he died before he'd got to the end.
reginald: Father!
you: Give me the spirit of Bernard, and I'll do it.
@note bernardspirit
And they thought that you meant no. And you're trying to sit up.
@bg vdeath
@mus canticum
@amb off
It's a love song. That's all that it is. There's a boy, and a girl, and they can't find each other, and then they do. There's no God in it. It doesn't mention him.
~* He was very weak. But he expounded the Song of Songs to them, briefly. {{cantica}}
@note song
It's in the book of everything that you were ever taught. It's right in the middle. You'd never written about it. You had meant to.
And they've all sat down, on the floor, on the wood. There's a boy with a runny nose who has got the lamp. And nobody's writing it down. They were supposed to. Reginald has the pen in his hand, and he's forgotten that he's got it.
@note lost
@work cantica
And you look at them, and you look at the fire. And you were asked something, on a wet morning, by a man who'd got his boots on.
@if top=W
@bg beloved
@mus totapulchra
@foot totapulchra
you: Tota pulchra es. {{totapulchra}}
You are all beautiful, my love. There isn't a mark on you.
That's the first thing that it wants. It wants to be whole. You spent thirty years picking up the pieces. You had a bit of it out of Aristotle, and a bit out of a psalm. There was a bit from Siger. There was a bit that you got from a boy with straw on his sleeve, and a bit from a girl who was cold, and you never knew her name. And you had laid them all out on the table, and you were being so careful. And you'd got quite a lot of the edge done.
And it was never in pieces. It was only that you'd been looking at it from so close up.
And nothing's been left out. She's in it. She's in the next bed. Somebody has even picked up your shoes.
@end
@if top=H
@bg lilies
@mus dilectus
@foot dilectus
you: Dilectus meus mihi, et ego illi. {{dilectus}}
My love is mine, and I am his. He feeds among the lilies.
That's the second thing. It's that they're right for each other. You could have gone on for ever about what God is. And it says, mine. It says, his. It's the smallest words that they've got.
You'd thought that it was a question, and if you got the answer right you could sit down. And it was a tune. There was somebody else singing, the whole time. You'd been waiting for him to stop, so that you could work it out. And all that he wanted was for you to come in.
And you can hear them all in it. There's Albert. There's your mother, she's got her needle. There's a man going round a cloister with some onions.
@end
@if top=B
@bg morning
@mus quaeest
@foot quaeest
you: Quae est ista, quae progreditur quasi aurora consurgens? {{quaeest}}
Who's this, coming up like the dawn?
That's the last thing. It's brightness. Because you can have everything, and you can have it all in the right place, and it's still dark. And then somebody comes along the edge of it with a light.
You had thought that it was you, looking. You'd got up so early. You had been peering at him, for all those years, with a candle, and it burned your fingers. And he was coming up behind you. It was him that you'd been seeing by.
And it's only the dawn. It says, like the dawn. It's getting lighter all the time.
@end
@bg vdeath
@mus canticum
And you go on, for an hour or so. You do the vineyards, and the little foxes. You've no idea what you said. But nobody moves. And then the lamp goes out, and they all sit there in the dark, with the fire.
@note whatsaid
And it's gone. They all meant to write it down. Everybody thought that somebody else was doing it. And it was the best thing that you ever did.
reginald: I'm sorry. Father. I'm so sorry. I was listening.
@bg crypt
@mus marshes
@amb frogs
And in the morning you ask him to hear your confession. It's the whole of your life.
It takes about ten minutes. He comes out, and he leans against the wall. The Abbot wants to know if he's all right.
@foot puer
reginald*: He's like a child of five. {{puer}}
@note fiveyearsold
@bg host
@mus viaticum
@amb off
They bring it to you, on the Sunday. There's a bell, and they're all on their knees along the passage. And you won't have it lying down. They try to stop you. You get out of bed, and you get down on the floor.
~* When the Body of the Lord was carried in he threw himself down on the ground. He was weak in body, and strong in mind, and he went to meet his Lord with tears. {{prostratus}}
@note viaticum
The Abbot asks you what they always ask. Do you believe that this is the Son of God?
you*: If there's any knowledge of this that's greater than faith, in this life, then I answer with that. I believe it truly. And I know it for certain. {{procerto}}
@foot pretium
you*: I take you. You are the price of my soul's redemption. I take you, you're my food for the journey. It was for love of you that I studied, and stayed awake, and worked. It was you that I preached, and it was you that I taught. {{sumote}}
@note sumote
you*: I have never said anything against you. If I did, I said it in ignorance, and I don't insist on it. And if I've said anything badly, about this Sacrament or anything else, I leave it all to the Church of Rome to put right. And I go out of this life in obedience to her. {{sumote}}
And there it is. It's about the size of a coin.
And you don't ask it anything.
?! You have been told not to chew it.
+ You let it lie on your tongue. => You let it.
  It tastes of bread. Adoro te devote. Seeing, and touching, and tasting, they're all wrong about it.
+ You think about the accidents. => You don't think about the accidents.
  They can look after themselves.
+ You say amen. => You say amen.
  You shut your mouth on it. Nobody has ever got it away from you yet.
.
@bg lilies
@mus requies
@amb frogs
That was Sunday. They put the oil on you on the Monday, and you gave all the answers. And now it's Wednesday, and it's some time before it gets light.
@note lastdays
There's a star over the monastery. It's got a tail. It's been there for three nights, and the monks have been going out into the yard to look at it, and they don't like it at all.
@note comet
@bg writing
@mus marshes
reginald: Are you warm enough?
He hasn't been to bed. He's got your hand. He's put your pens in a row on the sill. He thinks that you haven't noticed.
you: Have you got enough paper?
reginald: What for?
you: In case.
And he says that he has. And he leans down, because you aren't very loud.
reginald: I thought that you'd be a cardinal.
@foot consolare
you*: Don't be upset about that, son. I asked for it. I asked God to take me as I am, and he has done it. And I thank him. {{turbari}}
you*: If I'd been given longer, I might have known more, and been more use to people. But he's been kinder to me than he has to other teachers, who lived longer. He's let me out early. {{turbari}}
you*: So don't be sad, Reginald. I'm perfectly happy. {{consolare}}
@note consolatus
And he does try.
@bg comet
@mus lastm
@amb frogs
It's so quiet. There's the wheel, going round. There's the water going up, and coming down. Somebody in the kitchen has started to sing. They're getting up for Matins, and you can hear the feet.
You always used to be down there before them.
@pause 900
@bg stacks
@amb birds
It's straw. You can smell it. They've put clean straw down, and it's pricking you through the sheet.
@bg scolastica
@mus quid
@amb wind
@pause 700
And it's cold, and you've got a little hat on. There's an old man there, and he's got a stick. He's as kind as anything. He's been lying awake, getting it ready.
monk: Well, now. Has anybody got a question?
@pause 1400
@fx white1
@hide all
And you put your hand up.
@pause 1600
@fx white3
@pause 1400
@fx black
@ch epi||The Flower of the World|Fossanova, Cologne, Paris, and afterwards
@thomas none
@at fossanova
@bg crypt
@mus subvenite
@amb off
@fx clear
It was just getting light. It was the seventh of March.
One of the monks had gone to sleep in the church. And he dreamed that there was a star, a very bright one, and it fell on the roof. And then two others came down, and they took it up with them. And it was as big as they were. And he woke up because they were banging on the board, and that's what they do when somebody's dead.
@note star
And the one with the tail had gone out.
@bg vcoffin
@mus subvenite
@amb crowd
People came from all over. He was related to most of them. There was a bishop. And his niece was there, Francesca, and she wasn't allowed in, because she was a woman. So she asked the Abbot if he'd bring him to the gate.
@note francesca
And he did. And she and two others stood there, and they did it the old way, they howled. They did it as it's done down there, with their hair down. And there was a clatter in the stable.
@sfx hooves
~* The mule that the Doctor used to ride broke its rope, and got out. Nobody was leading it. And it came up to the coffin, and fell down dead. {{mulus}}
@note mule
And there was a monk called John, and he was nearly blind. He had himself led up to it. And he lay down on him, and he put his face against his face, eye to eye.
~* Blessed be God. I've got my sight back. {{subprior}}
@note subprior
@bg sermon
@mus reginaldm
@amb off
And somebody had to say something. So Reginald got up.
reginald*: I've been the witness of this man's whole life, outside and in. I heard his general confession. And I always found him as pure as a child of five. {{puer}}
He'd got a good deal more ready. He had been up all night over it. And he looked down, and the whole place was full, and he opened his mouth.
~* And then he broke into sobs. {{gemitum}}
@note sermonreginald
He'd been his secretary, and his confessor. He used to cut up his meat. They had to help him down.
@bg jeremiah
@at cologne
@mus albertold
@amb off
And at Cologne they were having their dinner. Albert was there, he was quite old, and he'd got some soup. And he put his spoon down. And the tears were running into his beard.
@thomas none
oldalbert*: Brother Thomas is dead. He was my son in Christ, and he was the light of the Church. {{luxecclesiae}}
@note albertknew
It was a month before the letter came.
~* Whenever he heard him spoken of after that he wept. He said that he had been the flower and the beauty of the world. {{flos}}
They were rather worried about it. He'd start at the least thing. They thought that it was his age.
@note flos
@bg winter
@at paris
@mus mob
@amb crowd
And it was three years after that, to the day. It was the seventh of March, and the Bishop of Paris put out a list. There were two hundred and nineteen things that nobody was allowed to say any more, on pain of being put out of the Church. They were mostly Siger's. And some of them were his.
@note condemned
And there was nobody to stick up for him. And the news got to Cologne.
oldalbert: Where are my boots?
~ Master, you're nearly eighty.
oldalbert: I know how old I am. Where have you put them?
@bg dom
@at cologne
@mus albertold
@amb wind
~* They were frightened for him. He was worn out with age, and it was a long way. They were afraid that his memory might fail him, and his wits, in front of everybody. They tried for some time to talk him out of it. {{decrepitum}}
And it was starting to go. He knew that it was. There were mornings when he couldn't find the word for wasp.
@note albertage
?# albert|At Cologne, in 1277|It's three hundred miles. He was nearly eighty, and he'd walked everywhere all his life. What did he do?
+ He wrote a letter {no}
  He'd got too much to say.
+ He sent a younger man {no}
  They did suggest that.
+ He went {ok}
  He walked into Paris, and he had the whole university called together, and he got up into the friars' chair, where he had taught when Thomas was a boy.
+ He let it alone. God would see to it {no}
  He thought that God was seeing to it. He was putting his boots on.
.
@bg notredame
@at paris
@mus bellow
@amb crowd
It was packed up to the doors. There were people there who'd voted for it. And he looked round at them all. He was very small, and he had never spoken quietly in his life.
@foot quelaus
oldalbert*: What praise is it to a living man, if he's praised by the dead? {{quelaus}}
@note quelaus
And they thought about that for a minute. And then it dawned on them which was which.
oldalbert*: I'm ready to defend what Brother Thomas wrote, in front of anyone who knows anything. It's all shining with truth, and with holiness. {{fulgentia}}
It didn't do any good. It stayed banned for nearly fifty years. But they'd heard it. It had gone all round the room.
@note bellowed
@bg jeremiah
@at cologne
@mus albertold
@amb crickets
And he went home again. And he had them read it to him, all of it, from the beginning, in order, every day. It took them months. And then he stood up, and he said that it was finished. He said that Thomas had put an end to everybody's work, until the end of the world, and there was no point in their going on.
@note perlegi
And then his memory went. He forgot the stars, and the stones, and he forgot Aristotle. And there was one thing that they could always get a rise out of him with, right up to the end. You'd only got to say the name.
~* Brother Thomas was never mentioned in front of him, but he burst into tears. {{lacrimas}}
@bg writing
@at naples
@mus reginaldm
@amb quills
And Reginald went back to Naples, with the bag. They gave him Thomas's chair. And he had his pens.
And he had a pair of scissors.
He got out the Sentences. It was the first thing that Thomas ever wrote, and he'd been twenty-eight. And he went through it, and wherever it was about confession he cut a bit out, and where it was about marriage. And he stuck them on, one after another, in the right order. He did extreme unction, and the end of the world. He did ninety-nine questions. He never said that he had done it. He only put, here begins the Supplement.
@note supplement
@work supplement
It isn't very good. Nobody's ever pretended that it was. You can see the joins. And it's been printed at the back of the book for seven hundred years.
And he kept his promise, too. He never told anyone what Thomas had said. And then he was dying himself, and he'd got a young friar sitting with him. And he thought that it would probably be all right now.
@note promisekept
@bg vdeath
@at fossanova
@mus hurry
@amb crickets
And the monks were terrified that somebody would steal him.
They'd got a saint, in the marsh, and they knew that the friars would want him back. So they kept moving him. They dug him up in the night, three of them. He smelled of roses. He was just as he'd been, and there was nothing wrong with him, except that a mouse had had a very small bite out of the end of his nose.
@note mouse
And they cut his head off, and hid it in a cupboard, so that if anybody came for the rest they'd have that at least.
@note head
@bg vcanon
@at avignon
@mus doctoroptime
@amb crowd
@sfx bell
And they made him a saint. It was at Avignon, in the summer of 1323. They had asked a great many people about him. There was Bartholomew, who used to watch him going round the cloister. He was an old man, and he had run the whole Kingdom. There were people who'd heard him preach when they were boys.
@note canonisedn
There was only one difficulty. He hadn't done many miracles, when he was alive. There was that cake. There were some herrings. Somebody brought it up. And they say that the Pope looked at him.
~ He did as many miracles as he wrote articles.
@note articles
And two years after that the Bishop of Paris took it all back.
@bg vtoulouse
@at toulouse
@mus doctoroptime
@amb crowd
And the friars did get him, in the end. It took them ninety-five years. He's at Toulouse, in the Jacobins. He's under the altar, and there's a pillar there that opens out at the top like a palm tree.
@note toulouse
He'd have liked Naples.
@bg window
@at naples
@mus cell
@amb birds
You can go and see the cell, if you ask at the sacristy. It's been made into a chapel. There was an archbishop who went there. He was called James. He'd been reading Thomas for years, and he wanted to see where he had his desk.
~* And they showed him the place. And he knelt down, in front of all the friars, and he said, "I've come to worship in the place where his feet have stood." {{viterbo}}
@note viterbo
And the crucifix is there as well. It's only a painted one. It hasn't said anything since.
@note crucifixnote
@bg stacks
@mus adoro
@amb wind
And there was all that straw.
@bg sheaves
It was eight million words. They've filled whole rooms with what people have said about it since. Popes have told everyone to read it. There are people who've spent their lives on one question, and been very happy. And there are beginners. Every autumn there are some more of them, and they've got their heads in their hands. And one of them turns the page, and he says, oh.
@shelf lit
@if top=W
And there's always somebody who can't put up with having half of it. He wants the stars, and he wants the eels. He wants God, and his dinner. He's been told that he's got to choose. And then he opens it, somewhere in the middle, and here's a fat man who didn't.
@end
@if top=H
And there's always somebody who's having an argument. And he stops, and he says, hold on, let me see if I can put your side of it. And he does, and he does it so well that the other one's quite pleased. And then they both look at it. It doesn't happen very often. But when it does, there's somebody in the room with them.
@end
@if top=B
And there's always some child, in a schoolroom, or a church, or the back of a car. And he's been thinking about it. And it isn't the right moment at all. And he says, what is God?
@end
@note today
@bg vision
@mus adoro
@amb off
@foot nonnisite
=* Thomas, you have written well about me. What will you take from me, as a reward for your work? {{benescripsisti}}
=* Lord. Nothing but you. {{nonnisite}}
reginald: That's all. I've put it in my best hand.
@fin
`;
// Notes: [title, chapter, text, where it comes from]
window.NOTES = {
"wood": ["The firewood", "pro", "It's in both of the earliest Lives. The monks carried it on their own shoulders, because they didn't think it right that an animal should do it for a man like that. What he said to them is here almost word for word. The soup, and the talk at the bedside, are invented. So is the idea that he told Reginald his life. Nobody knows what they talked about for that month.", ["to:57", "ca:27", "pn:8"]],
"looks": ["What he looked like", "pro", "William of Tocco had seen him. He says that he was big and tall and straight, with a large head, rather bald, and skin the colour of wheat, and that he was delicate, but very strong when he put his back into something. His mother had heard that people all over the countryside used to leave their work to look at him going by. He doesn't say \"fat\". Later people do.", ["to:38", "gu:35"]],
"reginald": ["Brother Reginald", "pro", "Reginald of Piperno was his companion from about 1259 until he died. He was his secretary, and his confessor, and he looked after him \"like a nurse\", Bernard Gui says, which meant seeing that he ate. Most of what we know comes from him. Piperno is called Priverno now, and it is just up the road from Fossanova. His mother and her cheese are invented.", ["gu:42", "to:63", "to:31"]],
"organa": ["The pen on the wall", "pro", "The very words are suspendit organa scriptionis: he hung up his instruments of writing. He stopped in the Third Part of the Summa, question ninety, article four. He had done something over eight million words in about twenty years. The last Mass before he stopped was on the feast of Saint Nicholas, the sixth of December 1273.", ["pn:79"]],
"amentia": ["Out of his mind", "pro", "It says that Reginald was afraid that he had gone mad \"from too much study\". Modern doctors have offered a stroke, or exhaustion. He'd been working at a pace that hardly anybody could keep up for long. The people who knew him best, once he had told them, thought that it was something else.", ["pn:79"]],
"dormiens": ["In his sleep", "pro", "One of his secretaries said so. The story comes in chapter nine. The question about the soup is made up, but it's in the right shape. Every article in the Summa goes like that: objections, then \"on the contrary\", then \"I answer that\", and then he goes back and deals with the objections one by one.", ["to:17", "st"]],
"secret": ["The promise", "pro", "He made Reginald swear, in these words. Reginald kept it until he was dying himself, and then he told a friar called John del Giudice, and he told Bartholomew of Capua. Bartholomew swore to it in front of a court, at Naples, in August 1319. That's how we know.", ["pn:79"]],
"family": ["The family", "c1", "His father was Landulf of Aquino, and his mother was Theodora. There were nine children at least. They weren't counts, though everybody says so. They were a smaller branch of a family that had been. He was born at the castle of Roccasecca, in about 1225. It's a ruin now, and there's a church up there that was the first one ever to be called after him.", ["to:1", "to:2", "ca:2"]],
"border": ["The border", "c1", "The river Liri was more or less the frontier between the lands of the Pope and the Kingdom of Sicily, which belonged to the Emperor. The family had land on both sides of it. It was an expensive place to live. The game in the yard is invented.", ["gk:2"]],
"hermit": ["Brother Good", "c1", "His name was Bonus. He lived on the mountain with some others, and people thought that he was a saint. Everything that he says here is in Tocco, and that includes the part about the income. It was written down after it had all come true, and people do remember prophecies better then.", ["to:1"]],
"babies": ["Babies in Paradise", "c1", "It's really in the Summa, and it is a whole article. He says that the brain is so wet in a baby that the nerves can't do much yet, and that this would have been so even if nobody had sinned. What is natural to us, he says, isn't taken away or given to us by sin.", ["st:I.99.1"]],
"lightning": ["The lightning", "c1", "Tocco tells it in a few lines. The storm came suddenly, and the lightning struck the tower. It killed the little girl and the horses. Her name isn't given. The nurse and the boy, in the same tower, weren't touched. Nobody says how old he was, but he was still sleeping with his nurse.", ["to:2"]],
"thunder": ["Thunder", "c1", "Tocco tells the two things thirty-six chapters apart, and he doesn't connect them. In one place there's a child who was next to his sister when the lightning killed her. In the other there's a man who crossed himself whenever it thundered, and always said the same thing. He calls it a shield.", ["to:2", "to:38"]],
"paper": ["The Ave Maria", "c1", "The baths, the nurse, the scrap, and the fist are all in Tocco. So is the screaming. It was at Naples, where his mother's family came from. Public baths were quite usual, and ladies went to them together.", ["to:3", "ca:2"]],
"chewing": ["He ate it", "c1", "\"He swallowed it with great speed,\" Tocco says, when his mother gave it back. After that he could only be made to stop crying by being given something with writing on it, and it went straight into his mouth. Monks used to call it chewing, ruminatio, when you said a text over to yourself until it was part of you. Cows do it.", ["to:3"]],
"oblate": ["Giving a boy to God", "c2", "A child who was given to a monastery was called an oblate. His hand was wrapped in the altar cloth, and his parents made the promise for him. It was going out of fashion by 1230, and it was meant that he should be able to change his mind when he grew up. He was about five. The little hat is invented.", ["to:4", "ca:4"]],
"gold": ["Twenty ounces", "c2", "The document still exists. On the third of May 1231 Landulf of Aquino gave the monastery twenty ounces of gold, for repairs to two mills, for the love of God and the good of his soul. The abbot was called Landulf too, Landulf Sinibaldi. He wasn't his uncle, though a good many books say that he was.", ["dc"]],
"quiet": ["Quiet", "c2", "He was \"not a chatterer, but silent, and beginning already to think things over\". He kept away from the boys who ran about. He had his alphabet in his hand. That's all that is known about nine years of his life, except for the question. Roger and the chimney are made up.", ["to:4", "ca:4"]],
"quidest": ["What is God?", "c2", "Peter Calo tells it: \"anxiously and often he questioned his master, What is God?\" The master isn't named. What he used to answer isn't there either, and so the answers in the game are invented, and so is the old man. It's the first thing that he is ever reported to have said.", ["ca:4"]],
"apophatic": ["What he isn't", "c2", "It's the first line of question three. He has just shown that there's a God. And he says that we can't know what God is, only what he isn't, and that's what he is going to do next. People who think that he had an answer to everything are often surprised by it.", ["st:I.3"]],
"meat": ["The monk and the meat", "c2", "He was asked it in Paris, by somebody in the audience. He takes it perfectly seriously. If everything in a Rule was a mortal sin, he says, then religious life would be more of a snare than anything else.", ["ql:I.9.4"]],
"excommunicated": ["The Emperor and the Pope", "c2", "Gregory IX excommunicated Frederick II for the second time on Palm Sunday, in March 1239. The soldiers were put into Monte Cassino soon after, and most of the monks were turned out. They say that eight were left. It was the end of the school.", ["co:1", "da:2"]],
"frederick": ["Frederick II", "c2", "He was the grandson of Barbarossa, and he was brought up in Sicily among Greeks and Arabs. The book about falcons is a great book. The elephant is true. The man in the barrel comes from a friar who hated him. The family said that they were his cousins, and they may have been, a long way off.", ["to:8"]],
"letterlater": ["The letter", "c2", "It's in chapter nineteen. In February 1274 a letter reached him at Aquino from the Abbot of Monte Cassino, about some monks who were in difficulties over a passage in Saint Gregory. He answered it. It is the last thing that he is known to have written. The old schoolmaster is invented.", ["lt"]],
"naples": ["Naples", "c3", "He was there from about 1239 to 1244. It was the biggest city that he had ever seen. Tocco says that the Abbot told his father to send him, and that a boy who was going to be so learned oughtn't to be wasted.", ["to:5", "ca:5"]],
"university": ["The Emperor's university", "c3", "Frederick founded it in 1224. He wanted lawyers and clerks, and he didn't want them to have been to Bologna, which was against him. So he forbade anybody from his kingdom to study anywhere else. It was the first university that was started by a government. It's called after him still.", ["fd"]],
"ireland": ["Peter of Ireland", "c3", "Petrus de Hibernia taught him \"natural things\", which meant Aristotle on nature. He was still teaching in Naples twenty years afterwards, in front of King Manfred, and there's a record of his settling a question about whether the limbs were made for what they do, or only happened to be useful.", ["to:5", "ca:5"]],
"aristotle": ["Aristotle", "c3", "He died in 322 BC. For seven hundred years people in the West had only had his logic. The rest came back in the twelfth century, out of Arabic and Greek, with big Arabic commentaries wrapped round it. It was as if somebody had opened a door in a house that they'd always lived in.", ["wi:2", "ta:39"]],
"ban1210": ["The ban in Paris", "c3", "The books on nature were forbidden in Paris in 1210, and again in 1215. \"Nor shall the books of Aristotle on natural philosophy be read at Paris, in public or in secret.\" In Naples nobody had forbidden anything. So he had read him before he'd ever been told that it was dangerous.", ["ct", "da:4"]],
"verum": ["Whoever says it", "c3", "He quotes it several times. He thought that it was Saint Ambrose. It's by somebody else, who was writing in the fourth century under his name. Thomas would have pointed out that it doesn't matter.", ["st:I-II.109.1"]],
"dominicans": ["The friars", "c3", "Saint Dominic started them in 1216. They were to be poor, and to preach, and to study so as to have something to preach. It was a new kind of thing. A monk stays in one place, and the place is usually rich. A friar owns nothing and can be sent anywhere. They'd had a house in Naples since 1231.", ["co:2"]],
"john": ["John of San Giuliano", "c3", "He was an old friar at Naples, and he had \"drawn him to the Order\", Tocco says. When Thomas was locked up he went on visiting him. What he says in the game is mostly made up. He was the one with the two habits.", ["to:6", "to:11"]],
"contemplata": ["To give light", "c3", "It's in the Second Part, and it became the motto of the Order: contemplata aliis tradere, to hand on to others what you have looked at. \"As it is greater to give light than only to shine, so it is greater to hand on what one has contemplated than only to contemplate.\"", ["st:II-II.188.6"]],
"vision": ["A light in his face", "c3", "It is told of him before he joined. A friar saw it three times. He told somebody, and it was remembered because of what happened afterwards.", ["to:5"]],
"habit": ["The habit", "c3", "A white wool tunic, a scapular and a hood, and a black cloak to go over it. Dominicans are called the Black Friars because of the cloak. He took it in April 1244, or close to that. His father had died the Christmas before. So his mother was the head of the family, and it was she who came.", ["to:6", "ca:5"]],
"flight": ["Out of Naples", "c4", "The friars sent him off at once, through Terracina and Anagni to Rome. They were quite right about his mother. They were wrong about what she wanted.", ["to:7"]],
"motive": ["What she wanted", "c4", "All three of the Lives say that she came to encourage him. They were written by friars, to make a saint of him, and she was his mother, so they'd have wanted it to be true. Bernard Gui even says that she was rejoicing. But when she couldn't see him she had him kidnapped.", ["ca:5", "gu:5", "to:7"]],
"orange": ["The orange tree", "c4", "You can still look at one in the garden at Santa Sabina, through a hole in the wall. They say that Saint Dominic brought the first one from Spain. What happened at the door is in the Lives, except that he was standing behind it. That's made up.", ["to:7"]],
"rainald": ["Rainald", "c4", "Rinaldo d'Aquino was a knight in the Emperor's service. There are a few love poems by a Rinaldo d'Aquino. They're among the first ever written in Italian. Dante knew them. Most people think that it's the same man. He was one of the brothers who took him.", ["to:8", "gu:6"]],
"spring": ["The spring", "c4", "They had stopped to rest by a spring, near Acquapendente, which is a town that's named after running water. It was May, 1244. Tocco says that there were four friars with him.", ["to:8", "ca:5"]],
"gripped": ["He held on", "c4", "They \"weren't able to strip him of the habit, because he was holding on to it so hard\". In one version he wraps himself up in it and says that it's a wicked thing to ask for back what you've given to God. So they put him on a horse as he was.", ["to:8", "ca:5"]],
"fiveprisoners": ["The others", "c4", "They let the other four go. The friars complained to the Pope, and the Pope complained to the Emperor, who said that the brothers would be punished if the friars wanted it. The friars thought that it would only make things worse.", ["to:8"]],
"rainaldpoet": ["The poem", "c4", "One of the poems by Rinaldo d'Aquino is about a girl whose lover has gone off on a crusade, and she's talking to God about it. The barn and the cheese and the argument are all invented. Thomas would have said that the last of the three answers was true of everybody.", ["to:8"]],
"tower": ["Monte San Giovanni", "c5", "It belonged to the family. It's about a day from Roccasecca, in the hills. You can go and see the room. It was made into a chapel. He was there to begin with, and then they took him home.", ["to:9", "to:8"]],
"bible": ["What he had with him", "c5", "A breviary and a Bible, and then the Sentences of Peter Lombard, which was the textbook. They say that he wrote something on the fallacies in Aristotle, for some friends. It's a schoolbook, if it's his.", ["to:9", "ca:6"]],
"bymemory": ["By heart", "c5", "Everybody who knew him talks about his memory. He told his students that he'd never read a book that he hadn't understood. When he quotes the Bible he hardly ever seems to look it up, and sometimes it isn't quite right, which is how you can tell.", ["ca:22", "to:39"]],
"marotta": ["Marotta", "c5", "She was his eldest sister. She's called Marotta in the Pope's letters, and the Lives don't name her. She was sent to get him to give in. The story about her being beautiful and bored is a guess, and so is everything that she says.", ["gu:7", "ca:6"]],
"songtower": ["A book in the middle of the Bible", "c5", "The Song of Songs is a love poem. God isn't in it. Jews and Christians have always said that it's about him. Making his sister read it, in the tower, is invented. But he did teach his sisters \"sacred letters\" there, and she did become a nun. And it was the last book that he ever talked about.", ["gu:7", "to:57"]],
"article1": ["Whether you need your parents' leave", "c5", "It's in the Second Part, question 189, article six. The objection about the slave is there, and the one about honouring your father and mother. The third is hers. His answer's the same as in the game. If they really need you, you may not go. If they don't, you may.", ["st:II-II.189.6"]],
"torn": ["The torn habit", "c5", "They tore it to shame him, so that he'd have to put on something else. Tocco says that he wrapped himself in the strips of it as though they were Christ himself.", ["to:9", "ca:6"]],
"girl": ["The girl", "c5", "All of the Lives have it. She was very beautiful, and she'd been dressed up, and sent. They say so plainly. They also say that he felt it, which people who make up stories about saints generally leave out. Nobody wrote down her name, or what became of her.", ["to:10", "ca:6", "gu:7"]],
"brand": ["The burning log", "c5", "He took it out of the fireplace, drove her out with it, shut the door, and drew a cross on the wall with the burnt end. Then he lay on the floor and asked God for help, in tears.", ["to:10", "ca:6"]],
"girdle": ["The belt", "c5", "Two angels came in his sleep, and tied it round him. It hurt so much that he called out. He told nobody but Reginald, just before he died. A belt that's said to be the one is kept at Chieri, near Turin.", ["to:10", "ca:6", "co:3"]],
"wallcross": ["The cross on the wall", "c5", "It's said that it couldn't be got off, and that people could still see it long afterwards. What he says about being frightened is invented.", ["to:10"]],
"howlong": ["How long", "c6", "The Lives say nearly two years. It was probably a little over one. He was taken in May 1244, and he seems to have been free by the summer or the autumn of 1245.", ["to:11", "ca:6"]],
"johnvisits": ["Brother John's visits", "c6", "He did come, and they did let him in. The bread and the harvest are invented. The two habits are in Tocco.", ["to:11"]],
"lies": ["A lie in a good cause", "c6", "He's very strict about it. It's wrong to tell a lie, even to get somebody out of danger. But it is allowed to keep the truth hidden, if you do it sensibly, \"by keeping it back\". He says so in the same sentence.", ["st:II-II.110.3"]],
"theodora2": ["The other Theodora", "c6", "She married Roger of San Severino, near Salerno, and was a countess. She's the one that he went to see at the very end. The spoons are invented.", ["pn:79", "co:8"]],
"deposed": ["The Emperor deposed", "c6", "Innocent IV put Frederick off his throne, at a council at Lyon, on the seventeenth of July 1245. Anybody who'd been on his side had to think again. So did the family at Roccasecca.", ["da:1"]],
"rope": ["The window", "c6", "She \"prudently pretended not to notice\", and he was let down on a rope. That's in Tocco. Another old story puts him in a basket, like Saint Paul at Damascus, with his sisters holding the other end.", ["to:11", "ca:6"]],
"motherend": ["His mother", "c6", "Tocco says that she saw how stubborn he was, and remembered the hermit. She didn't want to be fighting God. And she didn't want to say so. She went on looking after the family, in the bad years, and she died in about 1255.", ["to:11"]],
"north": ["The road north", "c6", "The Master of the whole Order was John the German. He was going to Paris, and he took the boy with him, in the autumn of 1245. They walked. The rule was that friars walked. The joke about dinner is made up.", ["to:12", "ca:7"]],
"route": ["Paris first", "c7", "It's been argued about a great deal. The old Lives send him straight to Cologne. But most people now think that he had three years in Paris first, from 1245 to 1248, and that Albert was there already, and took him to Cologne. The game has them meet in Cologne, because that's how the story was told.", ["to:12", "ca:7", "ce:St. Thomas Aquinas"]],
"ants": ["The ants", "c7", "Albert did the experiment. He took the antennae off some ants, and said that they lost their sense of where they were going. He got it right. Doing it on the day that Thomas came is invented.", ["al"]],
"albert": ["Albert the Great", "c7", "He came from Lauingen, on the Danube. He wrote about everything: stones, plants, falcons, earthquakes, and the Gospel of Luke. He wanted \"to make all these parts intelligible to the Latins\". He's the only scholar who was called \"the Great\" in his own lifetime, or very soon after it. Nobody is sure when he was born. He was probably nearer fifty than sixty.", ["ta:39", "co:3"]],
"ostrich": ["The ostrich", "c7", "He says it in his book on animals: \"It is said of this bird that it eats and digests iron. But I have not found this to be so, because I have often spread out iron for several ostriches and they have not wanted to eat it.\"", ["al"]],
"ox": ["The dumb ox", "c7", "Bos mutus. It's in all of the old Lives. \"Dumb\" means that he didn't speak. He had gone so quiet that they thought there was nothing in there. Aquinas wasn't a surname, it only says where he was from.", ["ca:7", "to:12"]],
"flying": ["The flying ox", "c7", "It isn't in any of the early Lives. It turns up much later, and it's one of the stories that everybody knows. What he answers in it is that he thought it likelier that an ox should fly than that a friar should tell a lie. The other two answers are the game's.", ["gk:3"]],
"mirth": ["A sense of humour", "c7", "\"It is against reason for a man to be burdensome to others, by offering no pleasure to others, and by hindering their enjoyment.\" He puts it under a virtue that he got from Aristotle, and it means something like having a light touch.", ["st:II-II.168.4"]],
"helper": ["The one who was sorry for him", "c7", "Tocco tells it almost as it is here. He offered out of pity, and he was thanked. And then he got lost, and the ox took over. He asked Thomas to go over the lessons with him after that, and Thomas made him keep it quiet, and he couldn't.", ["to:12", "ca:7"]],
"disputation": ["A disputation", "c7", "It was the other half of teaching. First there was the lecture, and then there was this. The Master set a question. Somebody had to answer it, in public, and everybody threw difficulties at him. The next day the Master pulled it all together. The one who answers isn't supposed to settle it.", ["to:12", "da:3"]],
"bellow": ["The bellow", "c7", "It's in Tocco and in Calo. Albert said it in front of the whole school. They were told it fifty years later, and it had come true, and that helps. But it's very like him.", ["to:12", "ca:7"]],
"cathedral": ["The cathedral", "c7", "The first stone of the new cathedral in Cologne was laid on the fifteenth of August 1248. They ran out of money in the sixteenth century, and there was a crane on top of the stump for three hundred years. It was finished in 1880. Albert and Thomas were both in the town. Nobody says that they were standing there.", ["co:3"]],
"beauty": ["What makes a thing beautiful", "c7", "Albert was lecturing on Dionysius, On the Divine Names, and there's a chapter in it about beauty. Thomas took notes, and the notes still exist. You can see it in his own handwriting, in Naples. The three things come from the Summa, and he wrote them down nearly twenty years later.", ["st:I.39.8", "to:12"]],
"rainald2": ["The plot", "c7", "There was a plot to kill the Emperor in 1246, at Capaccio, and it failed. He hunted down everybody who'd had anything to do with it. The Lives say that Rainald was put to death, \"for being faithful to the Church\", and was tortured first. Most people connect the two.", ["gu:22", "to:44", "ca:21"]],
"ruin": ["The family ruined", "c7", "They had changed sides, and they paid for it. Some of them were exiled. Thomas was worried about it for years. He got the Pope to let him use some Church money to help them. That his mother had to live in somebody else's house is a guess.", ["ca:21", "to:42"]],
"abbacy": ["Abbot, and a friar", "c7", "It was Pope Innocent IV. He offered to make him Abbot of Monte Cassino, and let him keep the habit. Thomas of Cantimpré tells it, and he was writing while Thomas was alive. So he could have saved the family, and been what his mother wanted, and hardly given up anything. He said no.", ["th", "da:2"]],
"letteralbert": ["Albert's letter", "c8", "The Master of the Order wanted a young man for Paris. Albert told him to take Thomas. The Master wasn't sure, and a cardinal had to put in a word. He was twenty-seven.", ["to:14"]],
"paris": ["Paris", "c8", "There were perhaps four or five thousand students, in a city of something like a hundred thousand. Theology was the top of it. You did arts first, for six years, and then theology for eight more at least. The guild of masters was called the universitas, and that's where the word comes from.", ["ct"]],
"new": ["New, and new, and new", "c8", "Tocco isn't a very careful writer, and you can hear him getting excited. New questions, new way, new reasons, new light, new opinions. At that time it wasn't always a compliment. \"New\" was very close to \"wrong\".", ["to:14"]],
"esse": ["That there is anything", "c8", "He wrote On Being and Essence before he was thirty, \"for the brothers and companions\". It's short, and it's very hard. What a thing is will never tell you that it's there. So nothing in the world is there because of what it is, and everything that there is has been given it, and is being given it now. Only God is different. In him they're the same.", ["en"]],
"strike": ["The strike", "c8", "In the spring of 1253 some students got into a fight with the watch, and one was killed. The masters stopped work until it was put right. The friars went on teaching. They were asked to swear that they'd join in, and they wouldn't. So they were put out of the university.", ["ct", "co:4"]],
"saintamour": ["William of Saint-Amour", "c8", "He was a canon, and a master of theology. He published the book in the spring of 1256. He doesn't name the friars, he only says that there'll be false preachers in the last days, and then he gives forty signs for telling them by. Everybody could count. What he says to Thomas in the game is invented. They never argued like that.", ["ct", "co:4"]],
"songs": ["The songs", "c8", "Rutebeuf wrote some of them. He was the best poet in Paris, and he was on William's side. There were other songs that were so rude that the Pope wrote to complain about them.", ["ru", "ct"]],
"humbert": ["Straw in their hair", "c8", "It was the worst winter that they ever had. Friars couldn't go out to beg without being shouted at. Nobody would rent a room to anybody who went to their lectures. Exactly what was thrown isn't certain. The game has taken it from the way that later books describe it.", ["ct", "co:4"]],
"archers": ["The King's archers", "c8", "The King had Saint-Jacques guarded by day and night. Thomas must have given his first lecture as a master with soldiers at the door. The one with the broken nose is made up.", ["ct", "co:4"]],
"guillot": ["The beadle", "c8", "It was Palm Sunday, the sixth of April 1259. The Pope wrote an angry letter about it, and that's how it comes to be known. Guillot, beadle of the Picard students, had interrupted Brother Thomas of Aquino while he was preaching, and published a pamphlet against the friars \"in front of clergy and people\". He was to lose his job.", ["ct", "co:4"]],
"bonaventure": ["Bonaventure", "c8", "John of Fidanza, from Bagnoregio. He was a few years older than Thomas. He became head of the Franciscans in 1257. Dante has them next to each other in Paradise, and there the Dominican praises Saint Francis and the Franciscan praises Saint Dominic. What they say to each other here is made up, but it's what they thought.", ["dn:X", "dn:XI", "dn:XII"]],
"fairness": ["Both sides of it", "c8", "Philip Wicksteed noticed it. He said that Thomas often puts up a man of straw, but never when he knows of a man of iron who could stand in the same place. William wasn't in the room. But those are his arguments.", ["wi:3"]],
"article2": ["Whether friars may teach", "c8", "The book's called Against Those Who Attack the Worship of God and Religion. It was written in 1256, and it's the longest thing that he ever wrote in a temper, though he doesn't raise his voice. The blister, and the student's essay, aren't in it.", ["im"]],
"anagni": ["Anagni", "c8", "Pope Alexander IV condemned William's book on the fifth of October 1256, and it was burned in front of him. Thomas had hardly had time to finish his answer. Tocco says that Thomas was there, and answered it on the spot, but that seems to be somebody else. William was sent out of France in 1257, and he lived until 1272. He always said that he'd been right.", ["to:19", "to:20", "ct"]],
"chancellor": ["The letter from the Chancellor", "c8", "The Chancellor, Aimery of Veire, had given him leave to begin before he was told to, and the Pope wrote to say that he was pleased. It was in the spring of 1256. You were supposed to be thirty-five.", ["ct", "to:16"]],
"rigans": ["The old friar", "c8", "It's in all of the Lives. He told it to Reginald and another friar before he died. Some said that it was Saint Dominic, and he didn't say so. The psalm in the vision is 103, and the lecture that he gave on it turned up in a library in Florence in 1912.", ["to:16", "ca:10", "pn:49"]],
"inaugural": ["The rain on the hills", "c8", "The first lecture that a master gave was called his principium. In it he says that the teachers are the mountains. They get the rain first, and they're no use unless it runs down. And he says that nobody's good enough for it by himself, and that you have to ask.", ["to:16"]],
"sameday": ["The hat", "c8", "The guild had to be made to take them. The Pope had told them to, and they gave in, in August 1257, and took them both at once. That's why people always think of the two of them together.", ["ct", "ta:40"]],
"quodlibet": ["Anything you like", "c8", "It was called a quodlibet, which means \"whatever you like\". It was before Christmas and before Easter, and anybody could ask about anything. Not many masters were willing to do it. This one's from the twelfth, and he gives every one of them its due.", ["ql:XII.14.1"]],
"early": ["Up before the others", "c9", "Bartholomew of Capua had it from another friar. He was always the first one up, and when he heard the others coming he went back to his room, so as not to be caught at it.", ["pn:77", "ca:18"]],
"mass": ["Mass", "c9", "He said one every day, and heard another, and he usually served the second one himself. He was often in tears. What he said when the Host was lifted up is from the Te Deum.", ["to:29", "to:58", "pn:77"]],
"day": ["His day", "c9", "It's a description of his days at Naples, by somebody who used to go and watch. There's hardly a minute in it, Bartholomew says, that wasn't used.", ["pn:77"]],
"secretaries": ["Three at once", "c9", "Tocco had it from Reginald and some of his students. Nobody has ever been able to explain it, and it does seem to be the only way that he could have written so much. At one time he was doing something like twelve pages of a modern book a day.", ["to:17"]],
"breton": ["Evan", "c9", "Evenus Garnit, from the diocese of Tréguier, in Brittany. He told them himself about the dictating in his sleep.", ["to:17", "gu:32"]],
"hand": ["His handwriting", "c9", "It's called the littera inintelligibilis, the writing that can't be read. There are some pieces of it left. It looks as if a spider had been in a hurry. It slopes, and half the words are missing. There are perhaps a few dozen people in the world who can read it.", ["da:2", "co:5"]],
"gentiles": ["For the other side", "c9", "The Summa contra Gentiles has four books. He says at the beginning that you can use the Old Testament with Jews, and the New with heretics, but with other people you have got to \"have recourse to natural reason, to which all men are forced to give their assent\".", ["sg:I.2"]],
"scraps": ["The scraps", "c9", "Antony of Brescia said so, who'd had it from a friar who was there. He was talking about poverty, and not about how the book got written. There's a good deal of that very book left in his own writing, and it's on rather poor parchment, with wide margins, and he's crossed out a great deal.", ["pn:66"]],
"candle": ["The candle", "c9", "It's in Calo and Tocco. He was thinking about the Trinity. He told them not to call him, whatever they saw. It burned right down, and his fingers were in the flame, and he didn't move.", ["ca:24", "to:47"]],
"cautery": ["The hot iron", "c9", "They used to burn a place to draw the sickness out. He was very sensitive to pain. Tocco says so, and says that this is why it was wonderful. He did it with his mind, in the same way that somebody else might bite on a strap.", ["ca:24", "to:47"]],
"saintdenis": ["Saint-Denis", "c9", "It's about six miles to the north. The kings of France are buried there. It's one of the few times when we know that he went out of doors for pleasure.", ["to:42", "pn:78", "ca:23"]],
"chrysostom": ["Chrysostom on Matthew", "c9", "It's told by four different people, so it must have been a favourite. He was short of the book. He quotes an old, bad translation, and then later on he uses a better one, and so it looks as if he got it.", ["to:42", "pn:66", "pn:78"]],
"tooth": ["The tooth", "c9", "It happened in Paris, on the night before he was to settle a question in front of the whole university. He carried it about with him afterwards. That Reginald found it again is made up.", ["ca:26", "to:51"]],
"disputations": ["How it was done", "c9", "It took two sessions. In the first one the arguments came from the students, and from anybody else who'd come, and one of the master's own students answered them. In the second the master gave his own answer, and then he took the objections one at a time. Twice a year, in Advent and in Lent, anyone could ask about anything. The Summa's written in the same shape. Drawing bits of paper for the heretics is invented, and so are the people who play them. What they say is in the Summa, and so is every answer that's marked right.", ["se"]],
"bareauth": ["Not because you said so", "c9", "Somebody asked him, in Paris, if a master ought to settle things by reasons or by authorities. He said that it depends who you're talking to. With a Jew you use the Old Testament, and with a Manichee you use the New. If somebody won't have either, then you've got to use what everybody has, and that's reason. And in a school you've got to show them how it can be true.", ["ql:IV.9.3"]],
"reginaldcomes": ["Reginald begins", "c9", "He'd been given a companion, because he needed one. Nobody knows the day, or how old Reginald was. He seems to be there already when he was writing on Isaiah. The game puts that in Paris, and some people think that it was earlier.", ["to:31", "ca:17"]],
"peterpaul": ["Peter and Paul", "c9", "It's in all of the Lives, and two of the witnesses at Naples told it. He had been fasting and praying about one passage for days. He said that Saint Peter and Saint Paul had come, and told him everything that he wanted to know. And he told Reginald not to say so while he lived.", ["to:31", "ca:17", "pn:59"]],
"attention": ["Wandering thoughts", "c9", "\"This is so weak in us,\" he says, \"that the mind can't stay long on the heights.\" He thinks that there are three things you might be attending to: the words, or what they mean, or God. And the last one is the one that matters, \"and even people of no learning can do it\".", ["st:II-II.83.13"]],
"italy": ["Back to Italy", "c10", "He finished in Paris in the summer of 1259. Then it's hard to say where he was for two years. It was probably Naples. He may well have been at Bologna when the story of the onions happened, or it may have been earlier, or later. Tocco doesn't say.", ["to:25"]],
"bolognafriar": ["Good Brother", "c10", "It's in Tocco, nearly as it is here. The young friar came from another house, and didn't know him. He was \"often told off\". The onions, and the towers, are made up, and so are two of the three answers. The one about obedience is his.", ["to:25", "gu:29"]],
"pastry": ["The pastry", "c10", "It was a pastillus, Tocco says. It means a small pie, and the editor says that it was something like a tart. The demon was dancing, and holding it up. It was at Naples, during Mass.", ["to:46", "ca:24"]],
"newmaster": ["The new master", "c10", "It was in Paris. Tocco only says that he was \"a religious\", and the editor thinks that he may have been John Peckham, who comes in chapter fourteen. Thomas went back the next day, before the Bishop, and answered him so kindly that the man gave way.", ["to:26", "ca:15"]],
"article3": ["Whether one man can teach another", "c10", "He wrote it twice, in the Disputed Questions on Truth and then in the First Part. The teacher's like a doctor. \"The teacher only brings exterior help as the physician who heals,\" he says, and nature does it. The pipe, and the window, are the game's.", ["st:I.117.1", "ve:11.1"]],
"modus": ["The letter about studying", "c10", "It's called De modo studendi, and it's sixteen pieces of advice to a Brother John. It was thought to be his for hundreds of years. Most scholars now think that it's by somebody else. It's still the best-known thing that he never wrote.", ["ms"]],
"correcting": ["Telling your superior", "c10", "He says that you ought to do it \"with gentleness and respect, and not with impudence and harshness\". But if the faith was in danger it ought to be done in public, as Saint Paul did it to Saint Peter at Antioch.", ["st:II-II.33.4"]],
"games": ["Playing", "c10", "Saint John was found playing with his disciples, and somebody was shocked. So he told a man with a bow to shoot an arrow, and then another, and then another. And he asked him if he could go on for ever. \"The man answered that if he continued doing it, the bow would break.\" The virtue is called eutrapelia, which is Greek for turning well.", ["st:II-II.168.2"]],
"vainglory": ["Vainglory", "c10", "It's in Tocco and Calo. \"I thank God that I have never had a movement of vainglory.\" He makes an exception for the first stirring of it, that comes before you can think, and he thinks that nobody can help that.", ["to:24", "ca:14"]],
"orvieto": ["Orvieto", "c11", "He taught the friars there from 1261 to 1265. It sits on a great lump of rock, about seventy miles north of Rome. The Popes didn't like Rome in the summer, or when there was trouble, and there was always trouble.", ["co:6"]],
"urban": ["Urban IV", "c11", "Jacques Pantaléon, from Troyes. His father mended shoes. He'd been Patriarch of Jerusalem, and wasn't a cardinal when they elected him. He set up a feast, and a good many building works, and he was Pope for only three years. He never once went to Rome.", ["co:6"]],
"bishopalbert": ["Bishop Boots", "c11", "Albert was made Bishop of Regensburg in 1260. He went all over the diocese on foot, and the people called him \"the Bishop with the boots\". He resigned as soon as he decently could, and he was at the Pope's court, in Italy, from 1261 to 1263. So it's likely that they met. What they said is invented.", ["ta:39"]],
"job": ["Job", "c11", "People had always read the book as an allegory. He said that there had been a great many of those, and he was going to do what it says. So it's about one man, and whether anybody is in charge. The dispute with God is in chapter thirteen.", ["jb", "ca:17"]],
"bath": ["What to do if you're sad", "c11", "It's question thirty-eight, and there are five articles in it. The first one is any sort of pleasure. The second is tears: \"a hurtful thing hurts yet more if we keep it shut up.\" The third is friends, the fourth is the contemplation of truth, and the fifth is sleep and baths.", ["st:I-II.38"]],
"bolsena": ["Bolsena", "c11", "A priest called Peter, from Prague, is supposed to have been saying Mass there in 1263, when it bled. The cloth's in the cathedral at Orvieto. They started to build the cathedral to keep it in. Nobody mentions it until a good deal later, and the Pope doesn't either, in the letter that he wrote about the feast.", ["co:6"]],
"juliana": ["Juliana", "c11", "Juliana of Liège was a nun, and she kept on seeing the moon with a piece out of it. She understood that there was a feast missing. She told almost nobody for twenty years, and then she told an archdeacon, and his name was Jacques Pantaléon. She died in 1258. He became Pope three years after that.", ["co:6"]],
"urbanasks": ["The Pope asks for a hymn", "c11", "Tocco and Ptolemy of Lucca both say that the Pope told Thomas to write the office. Ptolemy was a friend of his. Some people used to doubt it, and now most of them don't. \"By August\" is a joke. The feast was announced on the eleventh of August 1264.", ["to:17", "pt", "ce:St. Thomas Aquinas"]],
"hymns": ["The hymns", "c11", "There are four: Pange lingua, Sacris solemniis, Verbum supernum, and the sequence, Lauda Sion. Martin D'Arcy says that you'd never have guessed from his prose that he could do it. \"His own hymns are touched with gold-dust.\"", ["of", "da:2"]],
"feast": ["The first procession", "c11", "It was kept at Orvieto in 1264. The Pope died that October, and it was fifty years before most places took it up. The cantor, and the carpets, are invented. They do have carpets there now.", ["of", "co:6"]],
"adoro": ["The other hymn", "c11", "Nobody put his name to Adoro te devote until about fifty years after he died, and it isn't in the office. People have argued about it ever since. Tocco gives the whole of it, in one version of his Life, and says that it was his. It's his voice. It says \"I\" the whole way through.", ["ad", "ce:St. Thomas Aquinas"]],
"eating": ["Eaten", "c11", "The parchment that he ate is in chapter one. That he ever put the two together is invented. But in the Gospel people are told to eat, and not to understand.", ["to:3"]],
"wrotenothing": ["Why Christ didn't write a book", "c11", "\"The more excellent the teacher, the more excellent should be his manner of teaching. Consequently it was fitting that Christ, as the most excellent of teachers, should adopt that manner of teaching whereby His doctrine is imprinted on the hearts of His hearers.\" He wrote that in Paris or in Naples, a year or so before he stopped.", ["st:III.42.4"]],
"santasabina": ["Santa Sabina", "c12", "It's the same house that his mother came to. It was twenty-one years later. The Order told him to start a school there in September 1265, \"for the forgiveness of his sins\". That was the way they put it.", ["dc"]],
"school": ["The school", "c12", "They let him decide everything, and there wasn't anything else like it. Ptolemy of Lucca was one of the students, and he heard his confession later on. There's no reason to think that they were all from farms. But he did think that the ordinary course was too much for them.", ["pt"]],
"molara": ["Christmas at Molara", "c12", "Cardinal Richard Annibaldi had a castle at Molara, in the hills south of Rome, and the two men used to come to him every Christmas. They were rich, and learned. He prayed in the chapel all night, until morning, for it. Tocco tells it in the language of his time, and it isn't always pleasant to read.", ["to:22"]],
"children": ["Other people's children", "c12", "Some lawyers said that a king might have Jewish children baptised against their parents' will. He says no, twice, in two different books. \"Injustice should be done to no man.\" He says that the Church has never done it, and that it's against natural justice, because a child is part of his father. Six hundred years later there was a boy in Bologna, and people remembered that he'd said it.", ["st:II-II.10.12", "ql:II.4.2"]],
"archbishop": ["Archbishop of Naples", "c12", "It was Clement IV, in 1265. He'd already signed it. Thomas asked him to take it back, and never to give him anything else of the kind, and he did take it back.", ["to:42", "pt"]],
"summa": ["The Summa", "c12", "Summa means a summary. He started it in Rome, in about 1266. This is how it begins, and it's the whole of the preface. It isn't long. He says that it's for beginners. Professors have been laughing about that ever since.", ["st:prologue"]],
"novices": ["What was wrong with the others", "c12", "He'd been teaching out of Peter Lombard, and he had even started to write about him all over again, in Rome. And then he gave it up. He wanted something where one thing led to the next.", ["st:prologue", "pt"]],
"plan": ["The plan", "c12", "There are three parts. The first is about God, and everything that comes from him. The second's about people, and how they go back. The third is about Christ, \"who as man is our way\". Everything goes out, and comes home.", ["st:I.2"]],
"lions": ["The lions in Paradise", "c12", "\"The nature of animals was not changed by man's sin, as if those whose nature now it is to devour the flesh of others, would then have lived on herbs, as the lion and falcon.\" So the lions ate what lions eat.", ["st:I.96.1"]],
"secondquestion": ["The second question", "c12", "The first question asks what kind of book it is. The second asks whether there is a God, and it's in three parts: whether it's obvious, whether it can be shown, and whether it's so. He says no, yes, and yes.", ["st:I.2"]],
"objectionevil": ["The two objections", "c12", "He usually gives three or four. For this one there are only two. Everybody who's argued against it since has used one or the other. He puts the one about evil first, and in six lines. The boy whose brother was ill is invented.", ["st:I.2.3"]],
"fiveways": ["The five ways", "c12", "Motion, causes, things that needn't exist, better and worse, and things that aim at something. They take up about a page and a half. They're the most famous page that he ever wrote, and he'd be surprised. He never says that they tell you who God is.", ["st:I.2.3"]],
"firstreply": ["What he says to the first", "c12", "\"This is part of the infinite goodness of God, that He should allow evil to exist, and out of it produce good.\" It's two sentences, and the first one is Saint Augustine's. He doesn't say what the good is.", ["st:I.2.3"]],
"angels": ["Two angels in one place", "c12", "He doesn't think so. An angel isn't inside a place. He's there because he's working on it. And one thing can't have two complete causes at once. Nobody in the Middle Ages asked how many could dance on a pin. That was Protestants in the seventeenth century, being funny about him.", ["st:I.52.3"]],
"three": ["Three things", "c12", "It's in an article about the Trinity. He is saying which words go best with which Person, and \"beauty\" goes with the Son. So he stops for five lines to say what beauty is. It's nearly all that he ever wrote about it. People have been writing books on those five lines ever since.", ["st:I.39.8"]],
"seajourney": ["By sea", "c13", "The Lives say that he went to Paris by sea, and had a storm. It doesn't say which time, and it isn't said where. He was called back to Paris in the autumn of 1268. Other people think that he went by land, over the Alps, and that the storm belongs to another year.", ["to:38", "ca:21"]],
"seastorm": ["The storm", "c13", "He was afraid of thunder, and he was the only one on the ship who wasn't afraid. It's told in the same chapter in Tocco, one sentence after the other. The woman with the baby is invented.", ["to:38"]],
"secondparis": ["The second time", "c13", "It was very unusual to send a man back to the same chair. But there were three fights going on in Paris at once. There were the people who wanted to be rid of the friars, and the people who wanted Aristotle and nothing else, and the people who didn't want Aristotle at all. He was needed for all three.", ["da:2", "co:7"]],
"happiness": ["What everybody wants", "c13", "It's the first question of the Second Part, and the next four after it. He goes through money, honour, fame, power, health, pleasure and being good. He shows that none of them can fill it. And so if there isn't anything that can, then people have been made wrong. He doesn't think that they have.", ["st:I-II.2.8"]],
"need": ["The loaf", "c13", "\"It is not theft, properly speaking, to take secretly and use another's property in a case of extreme need: because that which he takes for the support of his life becomes his own property by reason of that need.\"", ["st:II-II.66.7"]],
"louis": ["King Louis", "c13", "Louis IX had been King since he was twelve. He's Saint Louis now. He had built the Sainte-Chapelle for the crown of thorns. The oak tree is in Joinville, who was there: he used to lean against it, after Mass, and anybody could come and talk to him who had a case.", ["jn", "to:35"]],
"kingcounsel": ["Something to sleep on", "c13", "It's in Tocco. He used to send word the evening before. \"And as he had been told, like an obedient man, so he did.\" What it was about is never said. The coinage is a guess.", ["to:35"]],
"dinner": ["The dinner", "c13", "Louis mixed water with his sauces and his wine, Joinville says, and didn't talk about the food. Thomas had asked to be excused, \"because of the Summa, which he was dictating\". The King insisted, and the Prior told him to go. The swan is invented, but they did have them.", ["to:43", "ca:24", "jn"]],
"manichees": ["The Manichees", "c13", "Mani lived in Persia, in the third century. He taught that there were two powers, light and dark, and both had always been there, and everything made of matter belonged to the dark. Saint Augustine was one of them for nine years. In the south of France there were people who believed something very like it, and the Dominicans were started because of them.", ["gk:4", "co:2"]],
"thump": ["The blow on the table", "c13", "Modo conclusum est contra haeresim Manichaeorum. It's in all of the Lives. The Prior pulled at his cloak, and the King sent for a secretary. Nobody knows what the argument was. The game guesses that it was the one he had already used: that evil isn't a thing at all.", ["to:43", "ca:24"]],
"evil": ["What evil is", "c13", "It's a privatio, a thing's being without something that it should have. It isn't nothing. A hole in a boat isn't made of anything, and you can drown because of it. But it does mean that there can't be a god of evil. He'd have nothing to be made of.", ["st:I.48.1", "st:I.49.3"]],
"crusade": ["Tunis", "c13", "Louis died near Tunis on the twenty-fifth of August 1270. Three of his children had died before him. They boiled the body in wine and water, so that it would travel. The last thing that he was heard to say, in the night, was \"Jerusalem\".", ["jn"]],
"wife": ["The man whose wife was pretty", "c13", "It's in the fourth quodlibet, from Lent 1271. If she can't come with him, and there's good reason to be afraid for her, he oughtn't to go. He says that what you must do comes before what you may do.", ["ql:IV.7.2"]],
"returning": ["On the way home", "c13", "It was asked at Christmas 1271, the year after the King died, and it can hardly be a coincidence. He says that the one who dies on the way back has done more good. So he has more in hand.", ["ql:V.7.2"]],
"fouarre": ["The street of straw", "c14", "The Rue du Fouarre was where the arts masters had their schools. Fouarre is an old word for straw. The students sat on it, on the floor. Dante knew about it, and calls it the Vico degli Strami.", ["dn:X", "ta:37"]],
"siger": ["Siger of Brabant", "c14", "He was a canon from Liège. In 1266 somebody accused him of having kidnapped another student. He's the best-known of the masters who wanted to teach Aristotle as he stood. There's no portrait of him, and no conversation between the two of them was ever written down.", ["da:2", "wi:3"]],
"averroes": ["Averroes", "c14", "Ibn Rushd was a judge and a doctor in Cordoba, and he died in 1198. His commentaries were the best that there were. Thomas calls him the Commentator, as everybody did, and uses him constantly, and then says that he wasn't a follower of Aristotle so much as a spoiler of him.", ["un", "to:18"]],
"knight": ["The old knight", "c14", "Tocco tells it as having happened in Paris. He was asked if he wanted to confess before he died. It wasn't only the professors, then. It had got as far as the army.", ["to:18", "ca:12"]],
"unitynote": ["The little book", "c14", "On the Unity of the Intellect, against the Averroists, was written in 1270. He said that he wouldn't use the Bible in it, and he didn't. \"Not by documents of the faith, but by the reasons and the words of the philosophers themselves.\"", ["un:1", "un:5"]],
"article5": ["This man thinks", "c14", "Hic homo singularis intelligit. He goes back to it again and again. Whatever you say about the mind, it has to leave room for somebody who's doing the thinking. The wall is his as well. \"It would follow that the wall sees.\" Siger wasn't in the room. But he did read it.", ["un:3"]],
"corners": ["The end of the book", "c14", "It's the only place in eight million words where he sounds like a man who's been walking up and down. \"Let him not speak in corners, nor in front of boys.\"", ["un:5"]],
"giovanni": ["Thomas in the chair", "c14", "There are several pictures like it. In one of the most famous, in Pisa, Averroes is lying on his side at the bottom with his book upside down. This one is by Giovanni di Paolo. The painters were on the winning side.", ["un"]],
"sigerlater": ["He changed his mind", "c14", "Siger wrote about the soul again, a few years later. He mentions \"the outstanding men in philosophy, Albert and Thomas\". He says that he had been in doubt for a long time, and when there's a doubt like that you ought to hold to the faith. And later still he seems to have come over to Thomas altogether.", ["wi:3"]],
"peckham": ["John Peckham", "c14", "He was the Franciscans' master in Paris, from about 1269 to 1271. He was very learned, and he wrote a good book about lenses, and a hymn. He thought that philosophy was being let into the sanctuary. What he says here is made up, except for the kind of words that they were.", ["pn:77", "to:26"]],
"eternity": ["Whether the world began", "c14", "\"By faith alone do we hold, and by no demonstration can it be proved, that the world did not always exist.\" And he says why it matters: if you give bad reasons for it, unbelievers laugh, because they think that those are the reasons that we believe it.", ["st:I.46.2"]],
"canterbury": ["Canterbury", "c14", "He was made Archbishop of Canterbury in 1279. He condemned some of Thomas's opinions when he got there. He also said, in a letter, that when they all turned on Brother Thomas that day in Paris he was the only one who had stood by him. The Dominicans remembered it differently.", ["pn:77", "ta:40"]],
"consciencen": ["A mistaken conscience", "c14", "He really does say it about believing in Christ. \"To believe in Christ is good in itself, and necessary for salvation.\" And yet if somebody's reason told him that it was wicked, he would be doing wrong to do it. That doesn't mean that he can't be to blame for being so mistaken.", ["st:I-II.19.5", "ql:III.12.2"]],
"sigerdeath": ["What became of him", "c14", "The Bishop of Paris condemned thirteen propositions on the tenth of December 1270. Siger left Paris in 1276 or so, when the Inquisitor of France had sent for him. He died at Orvieto before 1284. A secretary who had gone mad is said to have stabbed him.", ["wi:3", "ct"]],
"dantesiger": ["Side by side", "c14", "Dante was born in 1265. In Paradiso X Thomas goes round a ring of twelve lights and introduces them. The last one is right beside him. It's \"the eternal light of Siger\", who used to teach in the street of straw, and \"proved truths that got him disliked\". Nobody has ever been quite sure why Dante did it.", ["dn:X"]],
"visitors": ["Visitors", "c15", "There are more of these stories about him than you'd expect, for a man who's supposed to be dry. In all of them he does the same thing. He asks questions.", ["to:44", "to:45"]],
"commentaries": ["Explaining Aristotle", "c15", "He wrote twelve commentaries on him, and didn't finish them all. He did it in his spare time. A Flemish friar, William of Moerbeke, was making new translations straight from the Greek. The arts masters in Paris wrote to the Order when he died, and asked if they might have the ones that he'd promised them.", ["dc", "da:2"]],
"reading": ["What he was grateful for", "c15", "It was Brother Daniel of Augsburg who asked. Thomas didn't want to answer, and then he said, \"I think that I've understood everything that I've read.\" He wasn't bragging. He thought of it as something he'd been given.", ["ca:22", "to:39"]],
"saintsaint": ["A saint for a saint", "c15", "\"Let us leave a saint to work for a saint.\" It isn't in the early Lives, and it was first told a long time afterwards. Bonaventure wrote his Life of Saint Francis between 1260 and 1263, when Thomas was in Italy. So it can't very well have happened. The crucifix and the library is another one like it.", ["va:2"]],
"sisterghost": ["His sister", "c15", "She had been the abbess in Capua, and she died in about 1259. She came twice. The first time was in Paris, and she asked him for Masses. The second time was in Rome, and she thanked him. The game has put the two closer together.", ["ca:24", "to:44", "gu:20"]],
"rainaldheaven": ["His brothers", "c15", "He asked her about both of them. She said that Landulf was in purgatory and Rainald was in heaven. Bernard Gui says that there were three things that he'd always prayed for, and the third was to know about his brother's soul.", ["ca:24", "to:44", "gu:22"]],
"accidents": ["The question about the bread", "c15", "The masters of Paris couldn't agree. They were asking how it can go on looking and tasting like bread. They wrote their opinions down and sent them to him, and said that they'd hold to whatever he decided. He wrote his answer, and took it to the altar before he let them see it.", ["to:52"]],
"ontheway": ["As much as anyone can", "c15", "The phrase is in via, on the way. It's what they called this life. The other brothers were watching, and they saw him rise a cubit off the floor. The Prior came to see. What he wrote is in the Third Part.", ["to:52", "st:III.77.1"]],
"romanus": ["Romanus", "c15", "Romano Orsini took over his chair in Paris in 1272, and died the next year. He was a Roman, and from a very great family. Thomas was praying in the church at Naples when he came. He hadn't heard that he was dead.", ["to:45", "ca:24", "gu:23"]],
"will": ["Somebody's will", "c15", "\"For fifteen days,\" he says, \"because of my carelessness over a will, which the Bishop of Paris had asked me to see to quickly.\" It's a very small thing. Dante would have liked it.", ["to:45"]],
"remain": ["Whether we keep it", "c15", "They used to argue about it in Paris: whether what you have learned here stays with you there. In the First Part he says that it does, because it's in the mind, and the mind doesn't die. And in the Second Part he says that we'll love the ones we loved here, and there'll be more reasons than before.", ["st:I.89.5", "st:II-II.26.13"]],
"sicut": ["As we have heard", "c15", "It's from Psalm 47. They sang it every week. He had asked a technical question, whether you see God directly or by means of a likeness, and that was all the answer that he got. And then he'd gone.", ["to:45", "ca:24"]],
"reginaldill": ["Reginald's fever", "c16", "Ptolemy of Lucca was there. Thomas had a fever that came back every third day, and Reginald had one that never left him, and the doctors thought that he was going to die. It was on the way from Rome, at Molara. It was probably in the summer of 1272. Thomas always wore a relic of Saint Agnes round his neck.", ["pt", "pn:60"]],
"naples2": ["Naples again", "c16", "The Order told him to start a school, and let him choose where. He chose Naples. He left Paris in the spring of 1272, and the university wrote to ask for him back. Charles of Anjou was King there now. He'd had the last of the Emperor's grandsons beheaded in the market place.", ["co:8", "dc"]],
"ounce": ["An ounce a month", "c16", "There is a letter from King Charles, of the fifteenth of October 1272. Brother Thomas of Aquino is to have an ounce of gold every month, for as long as he goes on teaching there.", ["dc"]],
"abstracted": ["Somewhere else", "c16", "\"At table he kept his eyes on things above, and the dish was put in front of him, and often taken away again, without his noticing.\" Reginald sat next to him, and saw to it that he had eaten something.", ["pn:77", "gu:30"]],
"bartholomew": ["Bartholomew", "c16", "Bartholomew of Capua was a law student then. He became the most powerful man in the Kingdom, after the King. He told the court in 1319 about everything that he had seen and heard, and he's the best witness that there is. They used to take Thomas into the garden for a rest, and he would drift off again, \"suddenly, alone\", back to his room.", ["pn:77"]],
"dialect": ["His own language", "c16", "He'd been out of Italy for a good part of his life, and he wrote and taught in Latin. But he preached in the speech of the country round Aquino. Tocco says that he never managed to learn another, because he was always thinking about something else.", ["to:48"]],
"eyesclosed": ["With his eyes shut", "c16", "A judge called John of Blasio heard him for the whole of one Lent, and said so in court. The church was full every day. Reginald took the sermons down, and put them into Latin, and we've still got them.", ["pn:70", "pn:58", "cr"]],
"lentdrink": ["Drinking in Lent", "c16", "\"Although it somewhat nourishes,\" he says, and it isn't what it's for. He thinks that if you did it to cheat you might lose the good of it. He even allows sweets, if they're for the digestion and you don't have a great many.", ["st:II-II.147.6"]],
"vetula": ["An old woman", "c16", "Vetula. It isn't a very polite word. She only comes in to make a point. So everything about the one in the front row is invented, and so is the walk home. But he must have been looking at somebody.", ["cr"]],
"fly": ["One fly", "c16", "It's at the beginning of the sermons on the Creed. He's answering somebody who says that it's silly to believe what you can't see. If we don't know all about a fly, he says, it would be a bit much to complain that we don't know all about God.", ["cr"]],
"oldwomannote": ["What she knew", "c16", "None of the philosophers, \"with all his effort\", knew as much about God before Christ came \"as one old woman knows by faith\" since. He said it to a church full of people who couldn't read. It's the cleverest man of his time, telling them that they're ahead of him.", ["cr"]],
"mediavitan": ["In the middle of life", "c16", "Media vita was sung at Compline in the third and fourth weeks of Lent. It's about three hundred years older than he was. Tocco says that he was often seen to weep at the verse about old age. Nobody asked him why, so the three answers are invented.", ["to:29", "ca:16"]],
"dominic": ["Dominic of Caserta", "c17", "He was the sacristan at Naples, \"a man devoted to prayer\". He'd noticed that Thomas came down from his room before the bell every night, and then went back again. So he hid. That he told Reginald and nobody told Thomas is made up.", ["to:34", "ca:18"]],
"thirdpart": ["The Third Part", "c17", "It's about Christ. He had got to the Passion and the Resurrection. It's the only part of the Summa where he simply goes through a life, from the beginning to the end.", ["to:34", "st:III.46"]],
"lifted": ["Two cubits", "c17", "About three feet. It's told of him in three different places: at Salerno, in Paris, and here. He never said anything about it. He would have wanted to know how it could be done.", ["ca:18", "to:34", "to:52"]],
"nonnisi": ["Nothing but you", "c17", "Domine, non nisi te. Tocco has it a little differently in different copies, and the Latin's very plain. It's five words with the \"Lord\". The crucifix is still there, in San Domenico Maggiore. It's painted on wood, and it's about a hundred years older than he was, or perhaps less.", ["to:34", "ca:18"]],
"washethere": ["Whether it hurt", "c17", "It's in the Third Part. He thinks that it hurt more than anything has ever hurt anybody, and he gives reasons. He must have been writing that at about the time when this is supposed to have happened.", ["st:III.46.6"]],
"fivewords": ["What he wanted", "c17", "Chesterton thinks that the point of it is that the offer was a real one. He didn't want to be polite. He was a man who could have asked for the answer to anything.", ["gk:5"]],
"wednesday": ["The sixth of December", "c18", "It was a Wednesday in 1273. Bartholomew says that it was in the chapel of Saint Nicholas, and Reginald dates everything from \"about the feast of Saint Nicholas\", so it's usually put on the day itself. The cold, and the pear, are invented.", ["pn:79"]],
"mutation": ["What happened", "c18", "Nobody knows. \"He was moved by a wonderful change\" is all that there is. He never said what he'd seen. He only said that he had seen it. The game doesn't know either, and it's left a gap there on purpose.", ["pn:79"]],
"suspendit": ["He hung up his pens", "c18", "He had written four articles of question ninety. The next one would have been about what it takes to be sorry. It's an odd place to stop. He has just said what the parts of penance are.", ["pn:79", "st:III.90"]],
"reginaldasks": ["Reginald asks him", "c18", "He asked him several times, and got the same answer. He was afraid that he had gone out of his mind. The ointment, and the Psalms, and the people who came to rule the lines are made up.", ["pn:79"]],
"countess": ["The sister at San Severino", "c18", "She was Theodora, Countess of Marsico. He was very fond of her, and he made the journey \"with great difficulty\". When he'd gone she was \"very unhappy\". Another Life says that he was in a trance there for so long that Reginald had to pull him by the cloak.", ["pn:79", "to:47", "ca:24"]],
"straw": ["Straw", "c18", "Palee, in Latin. Some people translate it as chaff, which sounds more as if he were throwing it away. But it was a word that people used for the plain sense of the Bible as well, as against the grain of what it means. It was the stuff that you got the corn out of. He didn't say that it was wrong.", ["pn:79"]],
"finisn": ["The end", "c18", "Finis means the end of something, and it also means what it's for. He had written the whole of the Second Part on that one word. \"The end of my writing has come\" can be read both ways. The game thinks that he would have noticed.", ["to:47", "st:I-II.1"]],
"article6": ["The last article", "c18", "This is invented. He isn't known to have given any reason except the one. Reginald's objections are what people have been saying ever since. The one that he makes about giving light is out of Thomas's own book.", ["st:II-II.188.6"]],
"manger": ["The manger", "c18", "He'd been born himself in a house with straw on the floor. He had walked up the street of straw in Paris every day. He is lying on it now. That it was in the manger is from Saint Francis, or at any rate everybody has thought so since Greccio.", ["pn:79"]],
"roadnote": ["The road", "c19", "They set out from Naples at the end of January or the beginning of February 1274. They went north by Teano and Aquino. It would have been about eleven hundred miles.", ["pn:75", "to:56"]],
"lyon": ["The Council", "c19", "Gregory X had called it for the first of May, to end the quarrel between the Greeks and the Latins. He told Thomas to bring his book, Against the Errors of the Greeks. It did bring them back together, and that lasted for eight years.", ["to:56", "ca:27", "co:8"]],
"bernard": ["Abbot Bernard", "c19", "Bernard Ayglier had just been made a cardinal's friend and an abbot, and he was setting the place to rights. The monks were upset over a passage in Saint Gregory. Thomas says that he'd have liked to tell them himself, but it was Lent, and they had a long office and a fast, and that perhaps it was better for it to be written down.", ["lt"]],
"petersits": ["I see Peter sitting", "c19", "If I see you sitting down, then you must be sitting down. But I'm not making you. God sees everything in the way that I see what's in front of me. He isn't early. It had been one of Thomas's best arguments for twenty years.", ["lt"]],
"pastnote": ["The past", "c19", "\"God can remove all corruption of the mind and body from a woman who has fallen; but the fact that she had been corrupt cannot be removed from her.\" It was Saint Jerome's example. He thought that it was no limit to God, because it isn't a thing that anyone could do.", ["st:I.25.4"]],
"lastletter": ["The last thing that he wrote", "c19", "It was written in the margin of their own copy of Saint Gregory. It's there still, at Monte Cassino. He signs himself as their \"devoted son\", who is \"always and everywhere ready to obey\". He hadn't belonged to them for thirty-five years. That he was thinking of his schoolmaster is invented.", ["lt"]],
"tree": ["The tree", "c19", "It was lying across the road, below Teano, on the way to Borgo Nuovo. The dean, William, was there, and his nephew Roffredo. Roffredo told Bartholomew about it. Some people now think that it did him more harm than he let on, and that he died of a clot on the brain.", ["pn:75"]],
"cardinals": ["Cardinals", "c19", "Bonaventure had been made one already, the summer before. Reginald wanted to take his mind off his head. What they say to each other is from a witness who was walking behind.", ["pn:75", "to:63"]],
"status": ["I am never going to change", "c19", "Nunquam in perpetuum mutabo statum. He had asked God that he should never be anything except an ordinary friar. He'd been offered an abbey and an archbishopric.", ["pn:75", "gu:22"]],
"bonaventuredeath": ["Bonaventure at Lyon", "c19", "He did most of the work at the Council. He died in the middle of it, on the fifteenth of July, and the Pope and everybody else came to the funeral. They say that when the cardinal's hat was brought to him he was washing up, and told them to hang it on a tree.", ["ta:38"]],
"maenza": ["Maenza", "c19", "It was the castle of his niece Francesca, who was married to Annibaldo of Ceccano. The castle's still there, at the top of the village. He had lost his appetite altogether.", ["to:56", "pn:8"]],
"herringnote": ["Herrings", "c19", "They're a northern fish. They don't live in the Mediterranean. John of Guido, from Piperno, was the doctor. He was also the one who told everybody.", ["to:56", "ca:27", "pn:9"]],
"fishrefused": ["He wouldn't eat them", "c19", "\"Many people ate of them\", Tocco says. He thought that he'd wanted it too much, and God had gone to too much trouble. It was Lent, as well.", ["to:56", "ca:27"]],
"tofossanova": ["To the abbey", "c19", "It's six or seven miles. He went on the mule. The Cistercians had built it about seventy years before, and it was one of the first churches in Italy with pointed arches. He was there for nearly a month.", ["pn:8", "to:57", "co:9"]],
"requiesn": ["This is my rest", "c19", "It's Psalm 131. He said it as he went in to the cloister, with his hand on the wall. Reginald and some of the monks heard him.", ["to:57", "ca:27", "pn:8"]],
"marchfour": ["The first week of March", "c20", "He had got to Fossanova in about the second week of February. He died on a Wednesday. It had been a wet winter, and the marsh was full of frogs. At any rate it usually is.", ["to:57"]],
"reginaldmother": ["Reginald's mother", "c20", "She's invented. Priverno is only three or four miles from the abbey, and he came from there, so she could have walked it.", ["gu:42"]],
"askedsong": ["They asked him for something", "c20", "\"Some of the monks asked him to leave them some small memorial of his learning.\" So they weren't afraid of him, and he wasn't too ill to be asked. Saint Bernard had begun some sermons on the Song of Songs, and in eighteen years he'd got to the beginning of chapter three.", ["to:57", "ca:27"]],
"bernardspirit": ["The spirit of Bernard", "c20", "It's a late story. It isn't in Tocco or Calo. They only say that he did it.", ["to:57"]],
"song": ["The Song of Songs", "c20", "It's the only thing that he ever talked about in which there isn't any argument. He did it from his bed. \"He finished his studies with the song of the lover,\" Calo says, \"as he hurried to his lover's arms.\"", ["to:57", "ca:27"]],
"lost": ["It was lost", "c20", "There are two commentaries on the Song of Songs in his collected works, and they're both by somebody else. Nobody has ever found the one that he gave at Fossanova. Nothing is known about what was in it.", ["to:57"]],
"whatsaid": ["What he said", "c20", "The verse that he stops at depends on what you've been choosing. All three are in the Song. The three things are his own, from the First Part: that it's whole, that it's in harmony, and that it's bright.", ["st:I.39.8"]],
"fiveyearsold": ["A child of five", "c20", "It's what Reginald said, in front of everybody, a few days later. He'd heard the confession of his whole life. It may be the best thing that anyone ever said about him. Nobody seems to have noticed that it was the age at which he'd asked the question.", ["to:63", "gu:42"]],
"viaticum": ["The last communion", "c20", "They brought it to him on about the fourth of March. Viaticum means something for a journey. He was very weak. He got out of bed, and went to meet it, and lay down on the floor.", ["to:58", "ca:28"]],
"sumote": ["What he said", "c20", "All of the early Lives have it, and the words hardly change. There are people who think that it was polished afterwards. But it has the list of things that he'd done in it, and being Archbishop isn't there.", ["to:58", "ca:28", "pn:27"]],
"lastdays": ["The last three days", "c20", "He was anointed the next day, and answered each of the prayers himself. He died on Wednesday, the seventh of March, very early in the morning. He was forty-nine, or he may just have been forty-eight.", ["ca:28", "to:58"]],
"comet": ["The comet", "c20", "It was seen for three days over the monastery, and it went out when he died. It's in the Lives. Nobody has been able to find it in the Chinese records, and they didn't miss many.", ["ca:29", "to:59"]],
"consolatus": ["The last thing that he told Reginald", "c20", "Tocco puts this with the sermon. Reginald had been sad because he'd died before he could be a cardinal. This was what he'd said. \"I am comforted in everything.\"", ["to:63"]],
"star": ["Three stars", "epi", "A monk fell asleep over his prayers, and saw them. One fell on the abbey, and two came and fetched it away. And then he heard them beating the board. It's what they did when somebody was dying, in place of a bell.", ["ca:29", "to:59"]],
"francesca": ["His niece at the gate", "epi", "She wasn't allowed in, and so the Abbot had him carried out to her. She and two others did what the women there always did. It was called the lamentum.", ["ca:30", "to:62"]],
"mule": ["The mule", "epi", "It's in both of the early Lives. It broke its rope, and nobody was leading it, and it came up to the coffin and fell down dead. \"So that even in the animals,\" Tocco says, \"God might show that a great light had gone out.\"", ["to:62", "ca:30"]],
"subprior": ["The Subprior", "epi", "John of Ferentino could hardly see. He had himself taken up to the body, and put his own face against the face. Another witness says that it was at the tomb, and that he had been told about it by the man himself.", ["to:61", "pn:17"]],
"sermonreginald": ["Reginald's sermon", "epi", "He spoke because the Abbot asked him to. He told them that he'd heard his general confession. And then, when he'd said what he had to, he couldn't go on.", ["to:63", "ca:30", "gu:42"]],
"albertknew": ["Albert at table", "epi", "He was eating with the Prior and some of the brothers. He began to cry, and the Prior asked him why. They wrote the day down, and found out afterwards that it was the right one.", ["gu:43"]],
"flos": ["The flower of the world", "epi", "Hugh of Lucca told Bartholomew about it. He'd been there. The brothers were worried that the tears came from \"lightness of the head\", because of how old he was.", ["pn:82"]],
"condemned": ["The list", "epi", "On the seventh of March 1277 Bishop Stephen Tempier condemned two hundred and nineteen propositions. It was three years to the day after Thomas died. Nobody knows if he'd meant it. His name isn't there. But everybody could see that perhaps a dozen of them were his.", ["ct", "da:2", "wi:3"]],
"albertage": ["How old Albert was", "epi", "The brothers tried to stop him, because of \"his reputation, and his great authority\". They were afraid that his memory might go, and his mind. Some historians don't think that he can really have made the journey. Hugh of Lucca said that he went with him.", ["pn:82"]],
"quelaus": ["The living and the dead", "epi", "He took it as his text. The point of it, Hugh explained, was that Thomas was the one who was alive, and the others were the dead ones.", ["pn:82"]],
"bellowed": ["Fifty years", "epi", "The Bishop of Paris withdrew the ban, so far as it had to do with Thomas, in February 1325. By then he was a saint. In the meantime Oxford had banned him too, and it was a Dominican who did it.", ["ct", "da:2"]],
"perlegi": ["Everything read aloud", "epi", "When he got home he had the whole of Thomas read to him, \"in a certain order\". And then he called a meeting. He said that after this nobody need bother. He died in 1280. By the end he didn't remember who people were.", ["pn:82"]],
"supplement": ["The Supplement", "epi", "It goes on from where he stopped, and finishes the book according to the plan. It's all in his own words, out of what he had written on the Sentences twenty years before. It was done by one of his friends, and most people think that it was Reginald. The scissors are invented, but that's how it was done.", ["st:Supplement", "ce:St. Thomas Aquinas"]],
"promisekept": ["The promise kept", "epi", "Reginald told John del Giudice, when he was making his own last confession. He died in about 1290. John told Bartholomew, in the friars' house at Anagni, not long before the Pope was taken prisoner there. That was in 1303.", ["pn:79"]],
"mouse": ["The body", "epi", "They moved it seven months after the funeral, at night, because the Abbot had had a dream. They said that the whole place smelled of flowers. The tip of his nose was missing, \"as if a mouse had bitten it\". It's the kind of thing that nobody would make up.", ["ca:31", "to:66", "pn:8"]],
"head": ["The head", "epi", "When there was a French Dominican Pope, in 1276, the monks were sure that they'd have to give him up. So they cut off the head, and hid it. His sister Theodora asked for a hand, and they gave her one. They were only three people who knew.", ["pn:80", "ca:31"]],
"canonisedn": ["Canonised", "epi", "It was the eighteenth of July 1323, at Avignon. The King and Queen of Naples were there. William of Tocco had crossed Italy twice, when he was over seventy, to get it done. Forty-two witnesses had been heard at Naples, and more than a hundred at Fossanova.", ["co:10", "to:65"]],
"articles": ["As many miracles as articles", "epi", "John XXII is supposed to have said it. It isn't in Tocco. What he has is the Pope saying that he had thrown more light on the Church than all the other doctors, and that \"a man profits more in one year from his books than from the teaching of the others in the whole of his life\".", ["to:65"]],
"toulouse": ["Toulouse", "epi", "Urban V gave him to the Dominicans at Toulouse in 1368, and he got there on the twenty-eighth of January 1369. The French Revolution moved him to another church, and he went back in 1974. He's under the altar in the church of the Jacobins.", ["co:10"]],
"viterbo": ["James of Viterbo", "epi", "He was an Augustinian, and Archbishop of Naples. He told Bartholomew that once he'd got a taste for Thomas he never wanted to read anybody else. They showed him where the desk had stood, and he knelt down on the spot.", ["pn:83"]],
"crucifixnote": ["The crucifix", "epi", "It's in the chapel that used to be Saint Nicholas's, in San Domenico Maggiore, in the middle of Naples. You'd walk past the church if you didn't know.", ["to:34"]],
"today": ["Since then", "epi", "Pius V made him a Doctor of the Church in 1567. Leo XIII told every seminary to teach him, in 1879, and said that he had \"inherited the intellect of all\". The eight hundredth anniversary of his birth was in 2025. His feast used to be the day that he died, and it has been moved to the twenty-eighth of January, which is when he got to Toulouse, because the other one's always in Lent.", ["le", "ce:St. Thomas Aquinas"]],
"daviddinant": ["David of Dinant", "c9", "His notebooks were condemned in Paris in 1210. Nearly everything that's known about him comes from Albert and Thomas, and they were arguing with him. Thomas says that it was stultissime of him to think so, which is \"very stupidly\". He hardly ever says that about anybody. Amalric's followers were tried at the same time, and ten of them were put to death.", ["st:I.3.8", "ce:David of Dinant", "ce:Amalricians"]],
"ariussabellius": ["Arius and Sabellius", "c9", "Arius was a priest in Alexandria, and he died in 336. He said that the Son had been made, and that there was a time when he wasn't there. Sabellius was in Rome, about a hundred years before. He said that the Father and the Son were the same person. Thomas says that you've got to go between them, and mind your step. In Latin \"another\" can be alius, if it's a person, or aliud, if it's a thing. So he can do it with one letter.", ["st:I.31.2", "ce:Arius", "ce:Monarchians"]],
"rabbimoses": ["Rabbi Moses", "c9", "It's Moses Maimonides, who was born in Córdoba, and was a doctor in Cairo, and died in 1204. Thomas had read his Guide for the Perplexed with great care, and he quotes him as he'd quote somebody on his own side. They agreed about nearly everything to do with God. They didn't agree about this. The Rabbi thought that God looks after each person, and that with animals it's only each kind.", ["st:I.22.2", "ce:Teaching of Moses Maimonides"]],
"malon": ["Whose fault it is", "c13", "There's a set of sixteen disputed questions by him On Evil. He probably held them in Rome, or in Paris, and he'd finished them by about 1271. What he says here is from the Summa, and it's the same argument, only shorter. He likes to work out how somebody came to make the mistake. This time it's a poor man, and his house has burnt down. The boy from Albi is invented. The Dominicans had begun by preaching to people round there who believed something very like it.", ["st:I.49.3", "ml", "co:2"]],
"starsn": ["The stars", "c13", "Nobody thought that it was a joke. Two of the thirteen things that the Bishop banned in December 1270 were that we can't help what we choose, and that everything down here is ruled by the stars. Thomas thought that they did have something to do with the weather, and with what sort of mood you're in. He only said that you needn't do what it tells you.", ["st:I.83.1", "st:I.115.4", "ct"]],
"pelagiusn": ["Pelagius", "c13", "He came from Britain, and he was in Rome by about 400. He was strict, and he was good, and he thought that other people could be as well, if they'd only try. Saint Augustine argued with him for nearly twenty years. And there's something here that Thomas never knew. The line about the curse, that he says is Saint Jerome's, was by Pelagius himself. It had got in among Jerome's letters. So poor Pelagius is on both sides.", ["st:I-II.109.4", "st:I-II.109.5", "ce:Pelagius and Pelagianism"]],
"fourheretics": ["Four ways to get it wrong", "c17", "Each of them has dropped something. Mani dropped the body. Apollinaris, who was Bishop of Laodicea, dropped the mind. Nestorius was Bishop of Constantinople, and he kept everything, but he couldn't get it to be one person. Eutyches was an old monk, and he got it to be one, and he lost the man. And the answer to all four of them is the same two small words that he used for Arius, the other way round.", ["st:III.2.1", "st:III.2.3", "st:III.2.6", "st:III.5.1", "st:III.5.4", "ce:Apollinarianism", "ce:Nestorius and Nestorianism", "ce:Eutychianism"]],
"berengarn": ["Berengar", "c17", "He ran the school at Tours, in the eleventh century. He said that the bread and the wine were signs, and nothing had happened to them. He was condemned in 1050. He signed what he was given, in Rome, in 1059, and then he took it back, and he signed again in 1079. Thomas says that it isn't a thing that you could see, or work out. You'd have to be told. And then he says why it's just what a friend would do.", ["st:III.75.1", "ce:Berengarius of Tours"]],
"novatiann": ["Only once", "c17", "Novatian was a priest in Rome, in about 250. There were people who had given in, when they were going to be killed for it. They wanted to come back, and he said that they couldn't. Thomas is answering somebody who has come back before. It's in question eighty-four of the Third Part, and he stopped at question ninety, and so it's very nearly the last thing that he wrote. The one with the blank bit of paper is invented.", ["st:III.84.10", "ce:Novatian and Novatianism"]]
};
