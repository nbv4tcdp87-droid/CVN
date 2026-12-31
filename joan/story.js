// The script. Read by game.js.
//   name: text          spoken line        name*: text   words that survive in the records
//   name (mood): text   sets the face      ~ text        her voices
//   ? prompt            a choice; + option {tags} with its indented lines; "." closes it
//   ?? who | date | q   a question at the trial
//   tags: F M V add to a virtue, key=value is remembered, rec marks what the record says, trap a trap
window.STORY = String.raw`
@ch pro||A daughter|Paris, 7 November 1455
@bg notredame
@mus place
Notre-Dame is full to the doors. An old woman comes up the nave on the arms of her two sons, and people climb on the bases of the pillars to see her.
@show isabelle-old:sad c
She carries a letter from the Pope. She has waited twenty-four years for it.
isabelle-old* (sad): I had a daughter once, born in lawful marriage. I gave her baptism and confirmation, and I brought her up in the fear of God.
isabelle-old* (firm): She never thought or did anything against the faith. Her enemies put her on trial for it all the same. They condemned her, wickedly, and they burned her.
Her voice goes. The crowd pushes in so hard that the Pope's commissioners have to take her into the sacristy and shut the door.
@hide all
There will be a new inquiry. The bishop who judged her is dead, but there are ploughmen alive, and soldiers, and friars, and the notary who wrote the first trial down.
They will be sworn in one by one and asked what they remember of her.
What they remember depends on what she did in front of them.
You are the daughter.
@fx black

@ch one|I|The garden|Domrémy, 1424 and 1425
@name Jeannette
@joan girl
@bg domremy
@mus place
@amb birds
Domrémy, on the Meuse. One street, one church, and a river that is also a border.
On this bank people hold for the king of France. In Maxey, across the water, they hold for Burgundy, and the boys of both villages throw stones about it.
@show you:smile l
You are twelve or so. Nobody here writes birthdays down. They call you Jeannette.
@show hauviette:laugh r
@bg flock
hauviette (laugh): You're spinning and walking at the same time. You'll end in the river, and I'll have to tell your mother.
you (laugh): Then the thread will be wet. The thread will still be good.
hauviette (calm): Sunday is the Sunday of the Wells. We're taking bread and nuts up to the tree. You're coming, and you're not leaving halfway through to go and pray.
@bg tree
@show you:calm l
@show hauviette:laugh r
The Ladies' Tree is a beech so old that nobody knows who planted it. In spring the children hang garlands on it, eat, and drink from the spring below.
hauviette (calm): My godmother says fairies dance here at night. She says she knows someone who saw them. Do you believe it?
@note tree
? The others are hanging their garlands. Yours is still in your hands.
+ "I've never seen one. And I have looked." {V tree=looked}
  you (smile): I've never seen one. And I have looked.
  hauviette (laugh): Of course you've looked.
+ "Mine is for Our Lady." {M tree=lady}
  You take your garland down the hill to the statue of Our Lady of Domrémy instead. Hauviette walks with you, complaining.
  hauviette (calm): You could have hung it here and just thought about her.
  you (smile): I could. But she's down there.
+ "Let them watch us, then. Dance." {F tree=dance}
  You pull her into the ring by both hands. You sing more than you dance, and you do both too loudly.
  hauviette (laugh): If there were fairies, you've frightened them into Burgundy.
.
@hide all
@bg domremy-eve
@amb birds
Evening, in the fields. You stop walking and wait for Compline, because the bell should be ringing by now.
It is not ringing.
@show you:firm l
@show perrin:laugh r
Perrin the bell-ringer is sitting outside his own door with his boots off.
perrin (laugh): Compline? It's never that late. Look, it's still light over there. A bit.
? The whole valley is waiting on Perrin's boots.
+ Give him a piece of your mind. {V perrin=scold}
  you (firm): It's one bell, Perrin. It's the only thing you have to do.
  perrin (sad): You've a tongue on you, Jeannette, for someone who comes up to my elbow.
  He goes, though. He rings it barefoot.
+ Offer him wool if he will ring on time. {M perrin=wool}
  you (smile): If you ring it every night, on time, I'll bring you wool. Good wool. From our sheep.
  perrin (laugh): You're bribing the Church?
  you (laugh): I'm bribing you.
+ Go up and ring it yourself. {F perrin=ring}
  You're past him and up the ladder before he has one boot on. The rope lifts you off the floor at every stroke.
  Down in the meadow, people cross themselves and wonder what has got into Perrin.
.
@sfx bell
@note bells
@hide all
@show jacques:calm r
@show you:calm l
@bg supper
At supper your father explains the war, as fathers do, by moving the bread about.
jacques (firm): There's an English child in Paris who is called King of France. And there's a Frenchman at Bourges who ought to be, and nobody has crowned him.
jacques (calm): His own mother signed him away in a treaty. So. Eat your soup.
@note war
@hide jacques
A knock. There's a woman at the door with a bundle, and a cough, and no village she cares to name. She asks if there's straw in the barn.
@show isabelle:calm r
Your mother looks at the woman and then, for some reason, at you.
? There is one spare thing in this house, and you sleep in it.
+ Give her your bed and lie down by the hearth. {M M bed=gave}
  You've done it before anyone can discuss it. The floor by the hearth is warm on one side.
  isabelle (smile): That's the third time this winter. You'll have us all sleeping in the cowshed.
+ Give her your supper and find her the driest straw. {M bed=straw}
  She eats with her arm around the bowl. You carry the straw out yourself, and pick the thistles from it by feel.
  isabelle (calm): You could have asked your father about the bread.
  you (smile): He'd moved it to Burgundy.
+ Ask your father. It is his house. {V bed=asked}
  Your father says the barn is dry enough, and he's right, and you lie awake all the same.
.
@hide all
@amb off
@mus place
@bg garden
Summer, the year you turn thirteen. Noon. You are in your father's garden with dirt on your hands, and nothing is happening.
@sfx bell
@pause 700
@fx flash
@bg voices
@mus place
There is a light, on the right, from the side of the church.
@show you:awe l
you (afraid): ...
~* Be good. Go to church.
@note voice
You are very frightened. You'll say so, years from now, to a room full of men who are writing it down.
It comes again another day, and then again, and by the third time you know it for an angel's.
It comes two or three times in a week. Then it begins to tell you about the great pity there is in the kingdom of France.
@bg garden
@mus gardenlight
? You have to tell somebody. Don't you?
+ Your mother. {told=mother}
  You find her at the oven with flour up to the elbows. You open your mouth.
  you (sad): Is there any bread?
  You try twice more that week. Each time the words come out as something about bread.
+ The priest. {V told=priest}
  You kneel, and you get as far as "Father, I heard," and he waits.
  you (sad): I heard people saying unkind things about Perrin.
  It's true as well. It just isn't it.
+ No one. {F told=none}
  You decide it the way you decide everything, all at once and without telling anyone that you've decided.
.
@show you:pray l
You promise God that you'll stay a maid for as long as it pleases him. You are thirteen. It is a serious promise, and you make it seriously.
Then you go back to the beans.
You will keep this to yourself for about four years.
@fx black

@ch two|II|Rather now than tomorrow|Vaucouleurs, May 1428 to February 1429
@name Jeannette
@joan red
@bg eve
@mus place
@show you:calm l
@show jacques:firm r
jacques (firm): I dreamed again that you went off with soldiers.
jacques* (firm): I told your brothers: if I believed it would happen, I'd want you to drown her. And if you wouldn't, I'd do it myself.
@note father
He means the sort of girl who follows armies. You understand him perfectly, and you can't explain.
@bg bastien
~* Go into France. You will raise the siege of Orléans.
you* (afraid): I'm a poor girl. I don't know how to ride, or how to make war.
~* Go to Robert de Baudricourt, in Vaucouleurs. He will give you men to go with you.
Meanwhile a young man of the diocese swears before the church court at Toul that you promised to marry him.
you (firm): I didn't promise him anything.
You walk to Toul and tell the judge so. You win. It is your first trial.
@hide all
@bg baudricourt
@mus place
@show laxart:sad l
Your cousin's husband, Durand Laxart, is a kind man with a farm near Vaucouleurs. You call him uncle. He has told your parents that you're coming to help his wife.
laxart (sad): Robert de Baudricourt is a captain. He has a garrison and a temper. What do I say to him?
@show you:smile c
you (smile): Say I'm your niece. I'll do the rest.
@show baudricourt:calm r
@hide laxart
you* (firm): My Lord has sent me. Tell the Dauphin to hold on, and not to offer battle yet. Before mid-Lent my Lord will send him help.
baudricourt* (laugh): And who is your lord?
you* (calm): The King of Heaven.
There is a silence in which several grown men look at their shoes.
@show laxart:sad l
baudricourt* (laugh): Take her home to her father, and box her ears for her.
@note baudricourt
@hide all
@bg fire
@mus place
@amb fire
@sfx peal
That July the Burgundians come up the valley.
@bg refugees
Everyone gets out in time, with the animals and what fits on a cart. For days you all live at an inn in Neufchâteau, where you help the landlady with the dishes.
When you come home, the church has been burned.
@amb off
@bg snow
@mus place
January. News of Orléans is on every road: ringed with English forts, and hungry, and the last large town on the Loire that holds for Charles.
You ask your uncle to come and fetch you again. This time you aren't coming back, and you know it, and you walk out through the village saying good day to people.
@show you:sad l
At one house you stop. Hauviette lives there.
? You can hear her inside, singing something, badly.
+ Go past. If you see her face you will stay. {F hauviette=silent}
  You say goodbye to Mengette, and to people you hardly know, over their fences. You don't stop at Hauviette's door, because she's the one you love best.
+ Knock. {M hauviette=told}
  @show hauviette:laugh r
  hauviette (laugh): There you are. Hold this wool.
  You hold the wool. You hold it for a good while.
  hauviette (sad): You've got a face like Good Friday. How long are you going for?
  you (sad): I'll write.
  hauviette (tears): You can't write.
  @hide hauviette
.
@note goodbye
@hide you
@bg vaucouleurs
In Vaucouleurs you lodge with the wheelwright's wife, and spin with her, and hear Mass in the castle crypt, and wait.
@show metz:smile r
@show you:calm l
A young man-at-arms called Jean de Metz stops in front of you. You're wearing the same worn red dress you came in.
metz* (smile): What are you doing here, my dear? Must the king be thrown out of his kingdom, and all of us turn English?
you* (firm): I came to this town to ask Robert de Baudricourt to take me to the king. He doesn't care about me or what I say.
you* (firm): But I must be with the king before mid-Lent, if I have to wear my legs down to the knees to get there. There's no help for him but me.
you* (sad): I'd much rather stay and spin beside my poor mother. This isn't my place in life. But I must go, and I must do it, because my Lord wants me to.
metz* (firm): Who is your lord?
you* (calm): God.
He puts his hand in yours, the way a vassal does, and he looks surprised at himself.
metz* (calm): When do you want to go?
? When?
+ "Rather now than tomorrow, and rather tomorrow than later." {F metz=now rec}
  you* (smile): Rather now than tomorrow. And rather tomorrow than later.
+ "When the captain stops laughing." {V metz=captain}
  you (smile): When the captain stops laughing. I give him a week.
  metz (smile): You don't know him.
  you (calm): He doesn't know my Lord.
+ "When I've made my peace with my mother." {M metz=mother}
  you (sad): When I've made my peace with my mother. But if I go home to do it, I won't leave again.
  metz (calm): Then write to her from the road.
.
@note metz
@hide metz
@show baudricourt:firm r
The captain comes to your lodging with a priest. The priest puts on his stole and tells you that if you're an evil thing you must go away, and if you're good you must come near.
You go to him on your knees. Then you get up, annoyed.
you (firm): He's heard my confession. He ought to have known.
baudricourt (calm): There was a fight near Rouvray. Salted herring all over the road, and we lost. You said there'd be a defeat. Before the messenger came, they say.
@note herrings
He has stopped laughing. It took a little longer than a week.
@hide all
@joan page
@name Jeanne
@bg leaving
The people of the town pay for the horse. They give you a doublet, a tunic, hose, boots and spurs. Somebody's scissors take your hair off, round, above the ears.
@show you:calm l
The red dress goes into a bag. You look down at your own legs with interest.
@show baudricourt:calm r
Baudricourt makes the men swear to bring you there safely. He gives you a sword.
baudricourt* (calm): Go, then. Go. And come what may.
The wheelwright's wife holds your bridle. She wants to know how you'll get through, with soldiers on every road.
you* (firm): I'm not afraid of soldiers. If there are men on the road, I have God, and he'll make a way for me to the Dauphin.
you* (smile): I was born for this.
@note clothes
@fx black

@ch three|III|The hidden king|Chinon and Poitiers, February to April 1429
@name Jeanne
@joan page
@bg night
@mus place
@amb horses
Eleven days, and most of them nights. Six men and you, across country that belongs to the other side.
@show you:calm l
@show metz:calm r
You sleep in your clothes, laced tight, between Jean de Metz and Bertrand de Poulengy. Both will swear later that they'd no more have touched you than an altar.
metz* (calm): Will you really do what you say?
you* (smile): Don't be afraid. I've been told what to do. My brothers in Paradise tell me.
@amb off
@sfx bell
@bg auxerre
Auxerre is a Burgundian town, with a cathedral, and the bell is going for Mass.
you* (calm): If we could hear Mass, we'd do well.
? Six men look at the gate, and the guards on it, and then at you.
+ Walk in with the market crowd and hear it. {F mass=yes rec}
  You walk your horse in between a cart of onions and a man selling eels. You hear Mass from the back, on your knees, in boots.
  Nobody looks twice at a boy in the sixth row.
+ Not at the cost of the men. Ride on. {M mass=no}
  you (sad): There'll be another church. There won't be another Bertrand.
  Bertrand de Poulengy says nothing, but he rides closer after that.
.
@hide all
@bg road
At Sainte-Catherine-de-Fierbois you make up for it with three Masses in one day, and you have a letter written to the king.
You have ridden a hundred and fifty leagues to help him, it says, and you know many good things for him. It says you'd recognise him among all the others.
@bg chinon
@mus place
@amb crowd
@note chinon
The great hall at Chinon. Torches, about fifty. Knights, about three hundred. All of them have heard about the letter.
@show you:firm l
The chair of state is empty, and several people are trying not to smile.
:king
? Which one is he?
+ The splendid young man in cloth of gold, beside the chair. {if:!k1 k1=1}
  He bows, beautifully. He's a count. The laughter starts at the back and rolls forward.
  @goto king
+ The heavy man in green who seems to own the room. {if:!k2 k2=1}
  @show tremoille:sly r
  tremoille (sly): I'm flattered. I only lend him money.
  @hide tremoille
  @goto king
+ The one in the plain gown with the long nose, standing behind the others and hoping not to be looked at. {V king=found}
.
@show charles:calm r
@bg kneel
You go straight to him and kneel.
you* (calm): God give you life, gentle prince.
charles* (calm): I am not the king, Jeanne. There is the king.
you* (smile): In God's name, gentle prince, it's you and nobody else.
you* (firm): My name is Jeanne the Maid. The King of Heaven sends me to tell you that you'll be anointed and crowned in the city of Reims.
@amb off
He takes you aside, out of earshot. He asks you for a reason to believe it.
? What do you tell him?
+ The prayer he made when he was alone, and told no one about. {sign=prayer}
+ Whose son he is. {sign=son}
+ Something else. {sign=else}
.
You tell him.
charles (smile): ...
Across the hall they see his face change. One of them writes that he looked as though the Holy Ghost had been to see him.
What you said is not in the record. The judges will ask you again and again, and you'll tell them to go and ask him.
@note sign
@hide charles
@show alencon:laugh r
@bg chinon
Next morning at Mass a fair-haired young duke arrives at a gallop, having left off shooting quails to come and look at you.
you* (smile): Who is this?
charles: My cousin, the Duke of Alençon.
you* (laugh): You're very welcome! The more of the blood of France there are together, the better.
After dinner he watches you ride at a target with a lance. He goes away, thinks about it, and comes back to give you a horse.
@hide all
@bg poitiers
@mus place
But a king can't take an army from a farm girl on the strength of a face. He sends you to Poitiers, to the theologians.
@show you:calm l
@show seguin:firm r
They take three weeks. You sit at the end of a bench. Brother Seguin, a Dominican, comes from the Limousin and has the accent to prove it.
seguin* (firm): And what language do your voices speak?
? Every head on the bench turns.
+ "A better one than yours." {V seguin=wit rec}
  you* (smile): A better one than yours.
  Somebody's pen snaps. Brother Seguin considers it.
  seguin (smile): That's not difficult.
+ "French, Brother. Slowly, so that I'd follow." {M seguin=slow}
  you (smile): French, Brother. Slowly, so that I'd follow.
  seguin (smile): That's more courtesy than I get from my students.
+ "You could ask them yourself, if you listened." {F seguin=listen}
  you (firm): You could ask them yourself, if you listened.
  seguin (firm): I have been listening for twenty-five years, my child.
  He says it without heat, and you're sorry at once.
.
seguin* (firm): Do you believe in God?
you* (firm): Yes. Better than you do.
Another master leans in. If God wants to deliver France, he says, God doesn't need soldiers.
you* (firm): In God's name, the soldiers will fight, and God will give the victory.
@note poitiers
seguin* (calm): God doesn't want us to believe you without a sign. We can't advise the king to risk men on your word alone.
? They have been very patient. So have you.
+ "I didn't come to Poitiers to make signs. Take me to Orléans." {F poitiers=orleans rec}
  you* (firm): In God's name, I didn't come to Poitiers to make signs! Take me to Orléans, and I'll show you the signs I was sent for.
+ "I don't know A from B. Ask me something I can answer." {V poitiers=ab}
  you* (calm): I don't know A from B. I've come from the King of Heaven to raise the siege of Orléans, and take the king to Reims.
.
In the end they write that they find no harm in you. Only good: humility, virginity, devotion, honesty, simplicity. As for the voices, they advise the king to try you at Orléans and see.
@hide seguin
Before you leave, you ask one of them for paper and ink.
you* (firm): Write what I say to you. You, Suffolk, and Glasdale, and Talbot, I summon you, from the King of Heaven, to go back to England.
@note letter
@fx black

@ch four|IV|Jhesus Maria|Tours and Blois, April 1429
@name Jeanne
@joan page
@bg tours
@mus place
In Tours an armourer measures you with a string and asks no questions. A hundred livres. The king pays.
@joan arm
@show you:smile l
@show louis:smile r
They've given you a household, like a captain. Louis de Coutes is your page. He's fourteen or fifteen, and he can't get over it.
louis (smile): Does it hurt?
you (laugh): Everywhere. Ask me again when I've fallen off something.
Then there's the sword. Your voices told you it was buried by the altar at Fierbois, and you wrote to the priests there, and they dug.
It came up covered with rust. It had five crosses on it. They say the rust fell off as soon as they rubbed it.
@note sword
@bg banner
And there's the banner, white, with gold lilies. Our Lord is on it holding the world, with an angel on each side, and two names: Jhesus, Maria.
louis (calm): Which do you like better? The sword, or the banner?
? He's quite serious. He wants to know which one to polish first.
+ "The banner. Forty times better." {M banner=banner}
  you (smile): The banner. Forty times better.
  louis (smile): But you can't hit anyone with it.
  you (calm): No.
+ "The sword. It waited underground for me." {F banner=sword}
  you (smile): The sword. It waited underground for me.
  louis (smile): What was it doing down there?
  you (laugh): Rusting. Mind your fingers.
+ "Ask me when I've carried them both." {V banner=wait}
  you (calm): Ask me when I've carried them both.
  He nods, and you can see him putting the question away for later.
.
@hide louis
@show pasquerel:calm r
@bg tours
A friar is standing at the foot of the stairs, out of breath.
pasquerel (smile): Jean Pasquerel, of the Augustinians. I met your mother, on the pilgrimage to Le Puy. She was there with some of the men who rode with you.
pasquerel (calm): She wouldn't let go of my sleeve until I'd said I would come and find you.
@note pasquerel
you* (smile): I've heard about you already. I'd like you to hear my confession tomorrow.
Your mother walked half the length of France to pray for you. You hold the friar's sleeve for a moment, at the place where she must have held it.
@hide all
@bg blois
@mus place
@amb crowd
Blois. A few thousand men, and the wagons for Orléans, and the flour, and the cattle, and the noise.
@show you:calm l
@show lahire:calm r
This is Étienne de Vignolles. Everyone calls him La Hire. He has been fighting the English since he was old enough to be hit by one, and he has just dropped a tent pole on his foot.
lahire (angry): God's — !
He says the rest of it. It has several clauses. A mule looks away.
? The camp has gone quiet, to see what you'll do.
+ "Swear by your staff, if you must swear by something." {M lahire=staff}
  you* (calm): Swear by your staff, if you have to swear by something.
  lahire (down): By my staff.
  lahire (calm): By my STAFF, that hurts.
+ "Not in this army." {F lahire=forbid}
  you (firm): Not in this army. Not about him.
  He's twice your width. He looks at his foot, and at you, and at his foot.
  lahire (down): What am I supposed to say, then?
  you (smile): You carry a staff. Swear by that.
+ Laugh. Then tell him. {V lahire=laugh}
  It gets out before you can stop it. La Hire starts laughing too, and then you put your hand on his arm.
  you (calm): But don't say it again. He's coming with us, you know.
  lahire (calm): Who is?
  He works it out. He goes and finds a priest that same evening, and is gone for some time.
.
@note lahire
@bg blessing
You want them all confessed before they march. Pasquerel's priests are hoarse by the second day.
@hide all
@bg march
Then, on a morning at the end of April, you put the priests in front, under a banner of the Crucifixion, and tell them to sing.
Veni, creator Spiritus. The army comes along behind. Some of the men think it's funny. After a mile or so they're all singing.
@note veni
@fx black

@ch five|V|Orléans|29 April to 8 May 1429
@name Jeanne
@joan arm
@bg orleans
@mus place
@show you:angry l
You can see Orléans very well. It's on the other side of the river.
@show dunois:calm r
you* (firm): Are you the Bastard of Orléans?
dunois* (calm): I am. And I'm glad you've come.
you* (angry): Was it you who told them to bring me here, on this side of the water, and not straight to where Talbot and the English are?
dunois* (firm): I did, and wiser men than I am. We thought it was the best way, and the safest.
you* (firm): In God's name, my Lord's counsel is wiser and safer than yours. You thought you'd fool me, and you've fooled yourselves.
you* (firm): I bring you better help than ever came to any captain or any city. It's the help of the King of Heaven.
The barges are to come up from the town and take on the food. They can't. The wind is dead against them, and has been all day.
@pause 600
Then it isn't.
dunois (calm): ...
He'll tell this story when he's an old man, to a room full of lawyers. "In that very moment," he will say.
@note wind
dunois (smile): Come across with me tonight. Please. They've waited since October.
? Your army has to go back round by Blois to find a bridge. You've only just got them all confessed.
+ Cross. The city has waited long enough. {M dunois=cross}
  you (calm): Send Pasquerel back with the men, and the priests. Tell them to keep singing.
+ Stay with your men. {F dunois=men}
  you (firm): I'm not leaving them. They're clean. They're ready. Do you know how long that took?
  dunois (calm): Jeanne. There are people over there boiling leather.
  You go and tell the men yourself, company by company, and then you get into the boat.
.
@hide all
@bg street
@mus place
@amb crowd
Eight in the evening. You come in by the Burgundy Gate on a white horse, and it seems that nobody in Orléans has stayed at home.
@show you:smile c
They want to touch you, or the horse. Somebody's torch gets too close, and the tail of your pennon catches fire.
You put spurs to the horse, turn him, and crush the flame out in your hand, as neatly as if you'd done it all your life.
The noise they make at that, you can feel through the saddle.
@hide all
@bg orleans
@mus place
@amb off
After that, for days, they tell you to wait. You ride out to the broken bridge and shout across the gap to William Glasdale, who holds the fort at the far end.
you* (firm): In God's name, give yourself up, and you'll keep your lives!
A long way off, small and clear, somebody calls you a cowgirl. If they catch you, he adds, they'll burn you.
@bg street
@mus raid
Fourth of May. You're asleep. Then you are not, and you're shouting at the page.
@show you:angry l
@show louis:afraid r
you* (angry): You wretched boy! You never told me French blood was being spilled!
louis (afraid): I didn't know. I didn't know!
Your banner goes out to you through the upstairs window. You ride toward the Burgundy Gate so fast that there are sparks on the stones.
@hide louis
A man is being carried in through the gate. He's young. It's the first time you have seen this.
you* (sad): I've never seen French blood without my hair standing on end.
@bg assault
The fort of Saint-Loup falls before evening. It's a victory. You sit down among the dead, English as well as French, and cry, because they have died without confession.
@show pasquerel:sad r
@bg tourelles
Next day is the Ascension. You won't fight on it. You have a last letter tied to an arrow instead, and shot across into the English lines.
you* (firm): Read it! It's news!
What comes back across the water is one word, and it's not cowgirl. You cry again. Then you say you've had news from your Lord, and you're better.
you* (calm): Get up earlier tomorrow than you did today. Stay close to me. I'll have a lot to do, and there'll be blood from my body, above my breast.
@note arrow
@hide all
@bg orleans
@mus place
Seventh of May, before sunrise. Your host has a shad for breakfast, a good one, and would like you to eat it before you go and get killed.
@show you:laugh l
you* (laugh): Keep it for tonight! I'll bring you back an Englishman to eat his share. And I'll come home over the bridge.
Everyone is too polite to mention that there's a hole in the bridge.
@bg siege
@mus place
@amb crowd
@sfx boom
@show you:firm c
The Tourelles: two towers at the end of the bridge, and a great earth wall in front. You've been at it since early morning. You put the first ladder up yourself.
@sfx arrow
@fx shake
@pause 400
you (afraid): Oh.
It's gone in between the neck and the shoulder, and it stands out behind.
@amb off
@show you:tears c
You're afraid, and you cry. You aren't ashamed of it, and Pasquerel will put it in his testimony.
Some of the soldiers want to say a charm over the wound. It works, they tell you. Everybody does it.
? It hurts a good deal.
+ "I'd rather die than do something I know is a sin." {V wound=refuse rec}
  you* (firm): I'd rather die than do something I know is a sin. If there's a proper remedy, use that.
  They put on olive oil and bacon fat. It hurts exactly as much.
+ "Get Pasquerel." {M wound=priest}
  you (tears): Not a charm. Get Pasquerel.
  He hears your confession with somebody else's blood on his sleeves. Then they put olive oil and bacon fat on it, and that has to do.
+ "Pull it out. I'm busy." {F wound=pull}
  you (firm): No charms. Pull it out. I'm busy.
  Olive oil, bacon fat, and somebody's shirt. You're standing up again before they've finished the knot.
.
@show dunois:sad r
Eight in the evening. The wall has held for thirteen hours.
dunois* (sad): There's no hope of it today. I'm going to pull them back into the town.
? He's right, by every rule he knows.
+ "Wait a little. Let them eat something and drink something." {F retreat=wait rec}
  you* (calm): Wait a little longer. Let them eat something and drink something. Then we'll go back to it.
+ "Give me a quarter of an hour." {V retreat=quarter}
  you (calm): Give me a quarter of an hour. Then do whatever you like.
.
@hide all
@amb off
@mus place
@bg vineyard
You get on your horse and ride a little way off, into a vineyard, by yourself.
@show you:pray c
@pause 900
@bg prayer
Half a quarter of an hour, Dunois will say. He watched you go, and he watched you come back.
The vines are just coming into leaf. Nobody has told them.
@note vineyard
@hide all
@bg siege
@mus place
@amb crowd
@show you:firm c
A Basque soldier has your banner, close under the wall. The tail of it is blowing about.
you* (firm): Watch for when the tail of the banner touches the wall.
@pause 500
It's touching, somebody shouts. Jeanne, it's touching!
you* (firm): Then go in. It's all yours!
@fx shake
@sfx boom
They go up the wall as if it had steps.
On the little bridge between the earthwork and the towers, Glasdale is getting his last men across. Underneath, the townspeople have set a barge on fire.
you* (firm): Glasdale! Glasdale! Give yourself up, give yourself up to the King of Heaven! You called me a harlot, and I have great pity on your soul, and your men's!
@amb fire
The bridge goes. He is in full armour. The Loire is deep there.
@mus off
All along the bank, men are cheering.
? He'd have burned you, if he'd caught you. He told you so.
+ Weep for him. {M M glasdale=weep rec}
  @show you:tears c
  You cry, out loud, on the bank, for the soul of William Glasdale and for the others with him. The cheering near you falters, and then stops.
+ Say nothing. {V glasdale=silent}
  @show you:sad c
  You look at the place where the water closed. After a time you make the sign of the cross at it.
+ Cheer with them. {F glasdale=cheer}
  @show you:laugh c
  You shout until your shoulder opens again. It's over. It's over!
  @show you:sad c
  Later, on the way back, you remember his face, and you go quiet.
.
@note glasdale
@amb off
@hide all
@bg street
@mus tedeum
@sfx peal
You ride home over the bridge. They've laid a gutter and some planks across the hole.
For supper you have a few slices of bread dipped in wine and water. The host gets the shad.
@bg field
@mus place
@amb birds
Next morning the English come out of the forts they have left and line up for battle in the open. They stand there for an hour. It's Sunday.
@show you:calm l
@show lahire:angry r
lahire (angry): There they are! On a plate! By my staff, Jeanne, on a PLATE!
? The whole army is looking at you.
+ "It's Sunday. Have a table brought, and hear Mass." {M sunday=mass rec}
  you* (calm): For the love of the holy Sunday, don't start a fight. If they attack you, defend yourselves. Have a table brought, and we'll hear Mass.
+ "Then what are we waiting for?" {F sunday=attack}
  you (firm): Then what are we waiting for?
  But somebody has already set up a table in the grass, with a cloth on it. A bell rings, a small one. The Host goes up between the two armies, and nobody moves.
  You get down off your horse. So does La Hire.
.
You hear two Masses, one after the other, kneeling with your back to the English army.
you* (calm): Look. Have they got their faces to us, or their backs?
lahire* (calm): Their backs.
you* (smile): Then let them go. It isn't our Lord's pleasure that we fight them today. You'll have them another time.
@note may8
They go. After nearly seven months, they go. The people of Orléans walk round their own walls that afternoon, singing.
They've done it every eighth of May since.
@fx black

@ch six|VI|The road to Reims|June and July 1429
@name Jeanne
@joan arm
@bg charles
@mus place
@show you:firm r
@show charles:calm l
The king is delighted. The king's council would like to discuss it.
you* (firm): Noble Dauphin, don't hold so many councils, or such long ones. Come to Reims as soon as you can, and take your crown.
charles (sad): There are English garrisons on the river. There's Troyes. There's the cost.
you* (calm): I'll last a year, hardly more. You must think how to use me well this year.
He laughs politely. You weren't joking.
@note year
@hide all
@bg assault
@mus place
@amb crowd
@sfx boom
Jargeau, the twelfth of June. The trumpets have gone for the assault. The Duke of Alençon hasn't moved.
@show you:calm l
@show alencon:afraid r
alencon* (afraid): It's too soon. Isn't it too soon?
? He was an English prisoner for years. He sold nearly everything he had to get out.
+ "Ah, gentle duke, are you afraid?" {F alencon=tease rec}
  you* (smile): Ah, gentle duke, are you afraid? Don't you know I promised your wife I'd bring you back safe and sound?
  alencon (laugh): You did. She made you say it twice.
+ "So am I. Come on." {M alencon=honest}
  you (calm): So am I. It doesn't stop, you know. You just go while it's happening. Come on.
  alencon (calm): Does that work?
  you (smile): I promised your wife I'd bring you back. So it has to.
.
you* (firm): Move from where you're standing. That gun on the wall will kill you.
He moves. A little later it kills somebody else, a man called du Lude, on the same spot.
@sfx boom
@fx shake
You're halfway up a ladder when a stone breaks on your helmet and puts you on the ground.
you* (firm): Up, friends, up! Our Lord has condemned the English! They're ours!
@hide all
@bg charge
Jargeau. Meung. Beaugency. Three towns in a week. An English army is coming down from Paris, and Alençon wants to know what to do about it.
@show alencon:calm r
@show you:smile l
you* (smile): Have you all got good spurs?
alencon* (afraid): What? Are we going to turn our backs on them?
you* (laugh): No! They will. You'll need good spurs to catch them.
@hide all
@amb off
@bg patay-mini
@mus place
Patay, the eighteenth of June. The vanguard caught them before the archers had their stakes in. By the time you ride up, it's finished.
@show you:sad l
@bg patay
Two thousand English dead, people say. You don't count. A French soldier is driving prisoners along the road, and he hits one of them on the head, and the man goes down.
@show english:sad r
The French soldier walks on. The page Louis is watching you.
? The man on the ground has fair hair and is trying to get his helmet off.
+ Get down. Hold his head. {M M patay=held rec}
  You're off the horse before you've thought about it. You sit down in the road in your armour, which isn't easy, and take his head on your knees.
  english (sad): ...
  He says something. You haven't any English. You say something back, and he hasn't any French.
  A priest comes, and hears his confession. You hold his head until it's over, and then you go on holding it.
+ Send for a priest, and stay until one comes. {M patay=priest}
  you (firm): Somebody get a priest! Now!
  You stay on your horse, between him and the road, so that nothing else will ride over him. It takes the priest a long time to come.
+ Ride on. There are too many. {F patay=rode}
  You ride on. There are too many of them, and it's getting dark.
  You ask Louis his name later. The Englishman's. Louis doesn't know either.
.
@note patay
@hide all
@bg march
@mus place
And so to Reims, through a hundred miles of country that hasn't made up its mind.
@bg troyes
Troyes won't open its gates. They send out a famous preacher, Brother Richard, to find out whether you're a devil. He comes toward you across the grass, crossing himself, throwing holy water.
@show you:laugh c
you* (laugh): Come on, come closer! I won't fly away.
@note troyes
The council wants to turn back. You ask for three days. You spend the first night having the ditch filled with doors, tables, and firewood, and in the morning Troyes looks over the wall at it, and opens.
At Châlons there are people from home in the crowd. You give your godfather Jean Morel a red dress. It's worn, but it was a good one.
you* (sad): I'm not afraid of anything. Except being betrayed.
@hide all
@bg reims
@mus place
@sfx peal
Reims. Sunday, the seventeenth of July, 1429.
@bg crowning
From nine in the morning until two in the afternoon. The holy oil, the ring, the sceptre, and the crown. When they set it on his head, the trumpets sound as if the vaults would split.
@show charles-crown:calm r
@show you:tears l
You're standing next to him with your banner. No other captain's banner is there. When it's done, you kneel down and hold him round the knees.
you* (tears): Gentle king, now God's will is done. He wanted me to raise the siege of Orléans, and to bring you here to be anointed, to show that you're the true king.
Everyone who can see you is crying too.
@note reims
charles-crown (smile): Ask me for something, Jeanne. Anything.
? You hadn't thought there would be an afterwards.
+ "No more taxes for my village." {M boon=tax rec}
  you (smile): No more taxes for Domrémy. Nor for Greux, or they'll be unbearable about it.
  He grants it. For more than three hundred years the tax rolls will have a line for Domrémy, and in it, "Nothing, for the Maid."
+ "Paris. This week." {F boon=paris}
  you (firm): Paris. This week, while they're frightened.
  charles-crown (sad): I've asked the Duke of Burgundy for a truce.
  He says it kindly. You look at the crown. The village gets its taxes let off instead, for more than three hundred years.
+ "Let me go home." {V boon=home}
  you (sad): Let me go home.
  He looks at you as if you'd asked to take the crown with you. Then he smiles, and says something generous about taxes.
  And Domrémy is let off them, for more than three hundred years.
.
@hide charles-crown
@bg reims
@mus home
@show jacques:sad r
Your father is at the inn across from the cathedral, the Striped Donkey. The city is paying his bill. He's holding his hat in both hands.
jacques (sad): I told your brothers to drown you.
? He's been carrying that for a while.
+ "I know. They told me." {V father=know}
  you (smile): I know. They told me. Pierre can't even swim.
  It takes him a moment. Then his shoulders start to shake, and you can't tell which way it's going, and it goes both.
+ "You were afraid for me." {M father=afraid}
  you (calm): You were afraid for me. You weren't wrong to be.
  jacques (sad): I dreamed the soldiers. I never dreamed the church.
+ Put your arms round him. {M father=hold}
  You're still in half your armour. It can't be comfortable. He doesn't let go for some time.
.
jacques (calm): Your mother wants to know if you're eating.
@hide jacques
@bg sheep
@mus place
August, near Crépy. People run out into the fields to see the king go by, crying "Noël!" You're riding between Dunois and the Archbishop of Reims.
@show you:calm c
@show regnault:calm r
you* (smile): What good people. I'd be happy to be buried here, when I die.
regnault* (calm): Oh, Jeanne. Where do you expect to die?
you* (calm): Wherever God likes. I don't know the time or the place any better than you do.
you* (sad): I wish he'd let me go back now, and leave all this, and look after my father and mother's sheep, with my sister and my brothers. They'd be so glad to see me.
Nobody says anything. The archbishop looks at his horse's ears.
@note crepy
@fx black

@ch seven|VII|The king's silence|September 1429 to May 1430
@name Jeanne
@joan arm
@bg paris
@mus place
@amb rain
@show you:firm l
Paris, the eighth of September. It's the birthday of Our Lady. Some people will hold that against you.
You're down at the second ditch, sounding the water with your lance to see how deep it is. It's deep.
you* (firm): Give yourselves up to us, quickly, for Jesus' sake!
@sfx arrow
@fx shake
@show you:afraid l
A crossbow bolt goes through your thigh. The man holding your banner lifts his visor to look at his foot, and the next one kills him.
You lie against the bank until after dark, shouting at them to go on. They come and carry you away while you're still shouting.
@show alencon:sad r
alencon (sad): We'll go back in the morning. I've a bridge downstream. We'll go in from the other side.
In the morning there's a message from the king. The assault is off. He's had Alençon's bridge taken down.
? The towers of Paris are right there.
+ Obey him. He is the king. You had him crowned. {V paris=obey}
  you (sad): I had him anointed so that people would do what he says. I suppose that's me too.
+ Say what you think of it. {F paris=argue}
  you (angry): He's the king of France, and that's Paris! What does he think it's FOR?
  alencon (sad): Jeanne. Lower. They'll hear you in Burgundy.
  you (angry): Good!
.
@note paris
You leave a suit of white armour before Our Lady at Saint-Denis, as soldiers do when they've been wounded.
The army is sent home. Alençon asks to take you with him to Normandy, and the answer is no. You won't see him again.
@hide all
@amb off
@joan page
@bg bourges
@mus place
@show you:calm l
@show tremoille:sly r
Winter at court. They're kind to you. That's how you can tell.
tremoille (sly): Patience. We have a truce with Burgundy. You've done so much already, my dear. Rest.
In December the king makes you noble, you and all your family, with a coat of arms. A sword and a crown and two lilies. You never use it.
@hide tremoille
In Bourges the women bring you their rosaries, to touch.
? They're holding them out to you, a dozen strings of beads.
+ "Touch them yourselves! They'll be just as good." {V rosary=self rec}
  you* (laugh): Touch them yourselves! They'll be just as good from your hands as from mine.
+ Touch them. It costs you nothing. {M rosary=touch}
  You touch them, one after the other, and you feel a fraud, and you ask each woman her name so that at least you can pray for her.
.
@note rosary
@hide all
@joan arm
@bg road
@mus place
@amb horses
At the end of March you leave without saying goodbye to the king. You have a small company, and you've heard that Compiègne means to hold out.
@amb off
@bg ourlady
@mus place
At Lagny there's a baby, three days old, who has shown no life since he was born. The girls of the town are on their knees around him in front of Our Lady. They ask you to come and pray with them.
@show you:pray c
He's as black as your tunic, you'll say later. And then he yawns, three times, and there's colour in his face.
They baptise him. He dies soon after, and he's buried in holy ground, which is all that anyone had asked.
you* (sad): I was on my knees with the others. I was praying with the others.
@note lagny
@hide all
@bg moonrise
Easter week, at Melun, on the edge of the town ditch.
@show you:afraid c
~* You will be taken before Saint John's Day. It has to be so.
~* Don't be frightened. Take it all in good part. God will help you.
? Saint John's Day is the twenty-fourth of June.
+ Ask them for the day and the hour. {V melun=hour rec}
  you* (afraid): Tell me the hour.
  They don't tell you. You ask again the next day, and the next. If you'd known the hour, you'll admit, you wouldn't have gone out.
+ Ask to die quickly when it comes. {M melun=quick rec}
  you* (afraid): Then when I'm taken, let me die soon. Without a long time in prison.
  ~* Take it all in good part. It has to be so.
+ Tell no one, and keep riding. {F melun=ride}
  You tell nobody. But from that day you leave the planning to the captains, more and more, and they think that you've grown modest.
.
@note melun
@hide all
@joan gold
@bg taken-mini
@mus place
@amb crowd
Compiègne, the twenty-third of May, 1430, toward evening.
@show you:firm c
You've ridden in before dawn and out again by five o'clock, with four or five hundred men, to surprise the camp at Margny. You're wearing a coat of cloth of gold. You're easy to see.
@bg taken
It goes well, and then it doesn't. There are Burgundians on the hill, and then there are English on the road behind.
Your men begin to run for the bridge. You stay at the back, to give them time.
Someone's shouting at you to come, come now, or we're lost.
you* (firm): Be quiet! It's up to you to beat them. Think about hitting them!
@sfx door
@fx shake
Behind you, the drawbridge of Compiègne goes up.
@note compiegne
@amb off
@mus off
@show you:afraid c
@bg capture
You're in the corner between the bank and the water. There are five or six of them, all pulling at you, all shouting. An archer gets hold of the gold coat, from behind.
Give yourself up! To me! Give me your word!
? You're on the ground.
+ "I've given my word to someone else." {V taken=word rec}
  you* (firm): I've sworn and given my word to someone else. I'll keep it to him.
+ Look back at the gate. {M taken=gate}
  You look at the gate. It's a good gate. You came in through it this morning.
+ Say nothing. {F taken=silent}
  You don't say a word. They'll have to manage without.
.
@hide all
@mus place
The Duke of Burgundy comes to have a look at you. A chronicler is standing in the room, and he writes that he can't quite remember what was said.
The archbishop of Reims writes to his city that you wouldn't take advice.
From the king of France there's no letter. Nobody has ever found one.
You are eighteen or so. You have a year and a week.
@fx black

@ch eight|VIII|Ten thousand pounds|Beaurevoir and the sea, summer to winter 1430
@name Jeanne
@joan cell
@bg beaurevoir
@mus place
Your captor is Jean de Luxembourg. He's a younger son, with one eye, and debts. He keeps you at Beaurevoir, in a tower, with a view of beech woods.
@show you:calm l
@show ladylux:smile r
It's a house full of Jeannes. His wife is one, and his stepdaughter, and his old aunt, the Demoiselle of Luxembourg, who sits with you in the afternoons.
ladylux (smile): I've brought you some cloth, my dear. For a dress. Or a dress already made, if you'd rather. You can't be comfortable like that.
? She means it kindly. She's the first person in months who has.
+ "Not yet. I haven't had leave from Our Lord." {V lux=leave rec}
  you* (calm): I can't, not yet. I haven't had leave from Our Lord. It isn't time.
  you* (smile): But if I did it for anyone in France, except my queen, I'd do it for you.
+ "I'm among soldiers here, my lady. I feel safer laced." {F lux=laced}
  you (calm): There are soldiers on the stairs, my lady. I feel safer laced.
  ladylux (sad): Yes. I see. I ought to have seen.
+ Ask her about the cloth, and talk about spinning. {M lux=spin}
  It's good cloth. You tell her what's wrong with the selvedge, and she's delighted, and the whole afternoon goes by without a single question about God.
.
@note beaurevoir
ladylux (sad): I've asked my nephew not to sell you to the English. I've asked him very plainly. He is going to have my money, you see, when I'm gone. So he listens.
@hide all
@mus place
@show cauchon:calm r
But somebody has come to Beaurevoir with an offer. Pierre Cauchon, Bishop of Beauvais, and once rector of the University of Paris. When your king's army came north, he was driven out of his own diocese.
He says you were taken within its borders, so that you're his to try. He has brought ten thousand livres of English money.
@note price
@hide all
@mus place
@show you:sad c
You hear that Compiègne is going to be taken, and everyone in it over seven years old put to the sword. You hear that you've been sold.
you* (sad): How can God let those good people die, who've been so loyal to their king?
~* Don't. God will help you, and he'll help them.
You don't listen, for once. One night you try to get away from the top of the tower.
They find you at the foot of it, alive, and unable to eat or drink for two or three days.
you* (calm): It wasn't out of despair. I hoped to get away and go to help them. Afterwards I confessed it, and asked our Lord to pardon me.
@note escape
Compiègne holds. It's relieved before Martinmas, as your voices said it would be.
That autumn the old Demoiselle dies, a long way off. In November the money is paid.
@hide all
@bg sea
@mus place
@amb wind
@note portrait
They take you north by Arras, and then to a castle at Le Crotoy, where the river Somme goes out into the sea.
You've never seen the sea.
@show you:awe c
? It's December. It's grey all the way out.
+ Ask someone how far it goes. {V sea=far}
  you (awe): How far does it go?
  The guard is English. He points. He looks at where he's pointing for a while himself.
+ Pray. {M sea=pray}
  @show you:pray c
  There's a priest among the prisoners who says Mass, and you hear it every day. It turns out you can hear the water from the chapel.
+ Taste it. {F sea=taste}
  You bend down and put your hand in, and lick it, and make a face. One of the guards laughs, and then stops himself.
.
@show you:smile c
Some ladies come down the river from Abbeville by boat, to see what you are. They stay all afternoon. When they leave, they kiss you, and cry, and you thank them for coming and ask them to pray for you.
@note sea
@hide all
Then, at low tide, across the sands, toward Normandy.
@fx black

@ch nine|IX|A beautiful trial|Rouen, January to May 1431
@name Iohanna
@joan cell
@bg cell
@mus place
@sfx door
Rouen Castle. There are irons on your feet, and a chain from the irons to a block of wood six feet long. There are five English guards. At night three of them are locked in with you.
@sfx chain
@show you:sad l
@show guard:sly r
If you're to be tried by the Church, you should be in the Church's prison, with women to guard you. You ask for that. You go on asking.
guard (sly): Listen to her. Prison's not good enough.
@note prison
@hide guard
@show loiseleur:smile r
There's one other prisoner who's allowed to visit. A shoemaker, he says, from your own part of the country. He's for the king. He's been so worried about you.
loiseleur (smile): You can say anything you like to me, you know.
? It's a long time since you heard anyone say the word "Meuse" properly.
+ Talk to him. It's good to hear the accent. {M loiseleur=trust}
  You talk to him about the river, and the bells, and the wheelwright's wife. He nods at the right places. He asks, in passing, what your voices think of the Bishop.
+ "Which village?" {V loiseleur=ask}
  you (calm): Which village?
  loiseleur (sly): Oh, a little place. You wouldn't know it.
  you (calm): I know all of them.
.
@hide all
@show manchon:sad r
There's a hole in the wall. In the next room a notary named Guillaume Manchon has been told to write down everything you say to the shoemaker, who's a canon of Rouen Cathedral, and no shoemaker.
manchon* (firm): It isn't honest to begin a trial like this. If she says these things in court, I'll write them down.
@note manchon
He's a careful man, and not a brave one. Remember him.
@hide all
@bg court
@amb crowd
@sfx quill
Wednesday, the twenty-first of February, 1431. Forty-two learned men on benches, and one stool.
@show cauchon:calm r
@show you:calm l
You're nineteen or so. You can't read. You've asked for a lawyer, and for some clergy from your own side, and have been given neither.
@note register
@trial on
?? cauchon | 21 February | Put your hands on the Gospels, and swear to tell the truth about everything you will be asked.
+ "I don't know what you want to ask me. You may ask me things I won't tell you." {rec V}
  you* (firm): I don't know what you want to ask me. You may ask me things I won't tell you.
  He insists. You offer to swear about your parents, and your faith, and what you've done. About the voices, you say, you wouldn't tell him if he cut off your head.
+ "I swear it." {trap}
  you (calm): I swear it.
  cauchon (sly): Everything, Jeanne. Including your revelations.
  You see what you've sworn to. You spend the next hour taking most of it back.
+ "I have nothing to say to you." {F}
  you (firm): I have nothing to say to you.
  The pens go very fast. It is an odd thing to watch, your own silence being written down.
.
?? cauchon | 21 February | We forbid you to leave your prison without our permission, under pain of being convicted of heresy.
+ "I accept that." {trap}
  you (sad): I accept that.
  cauchon (sly): Good. Then any attempt will be proof.
+ "I don't accept it. If I escaped, nobody could say I'd broken my word." {rec F}
  you* (firm): I don't accept it. If I escaped, nobody could say I'd broken my word, because I've never given it to anyone.
  you* (firm): I did want to get away, and I still do. Any prisoner has the right to.
+ "Where would I go?" {M}
  you (sad): I'm chained to a tree trunk. Where would I go?
  Somebody on the back bench coughs, in a way that might have been a laugh.
.
@hide cauchon
@amb off
@bg cell
@show massieu:calm r
The usher who takes you back and forth is a priest called Jean Massieu. On the way you pass the castle chapel. The door is shut.
you* (calm): Is the body of Christ in there?
massieu (sad): Yes.
He stops walking. He finds something to look at, at the other end of the passage. You kneel down on the flagstones in front of the door, in your irons, and he lets you.
@hide massieu
@show estivet:angry r
estivet* (angry): Who gave you leave to let that excommunicated harlot near the church? I'll put you in a tower where you won't see sun or moon for a month!
After that you just walk past it. Massieu walks slowly.
@note massieu
@hide all
@bg court
@amb crowd
@show beaupere:sly r
@show you:calm l
Saturday, the twenty-fourth of February. There are more of them today. Master Jean Beaupère asks the questions now. He's very good at it. He asks them the way you'd play a fish.
?? beaupere | 24 February | Do you know whether you are in the grace of God?
+ "Yes. I know I am." {trap}
  you (firm): Yes. I know I am.
  beaupere (sly): The Church teaches that nobody can know that. Write it down, please.
+ "No. I'm a sinner." {trap}
  you (sad): No. I'm a sinner.
  beaupere (sly): By your own word, then, you're in mortal sin. And it was in that state that you heard your voices? Write it down, please.
+ "If I'm not, may God put me there. And if I am, may God keep me there." {rec V V}
  you* (calm): If I'm not, may God put me there. And if I am, may God keep me there.
  @amb off
  @pause 900
  you* (sad): I'd be the saddest person in the world if I knew I wasn't in his grace.
  Nobody writes for a moment. "They were stupefied," a notary will remember. They stop for the day soon after.
.
@note grace
@amb crowd
beaupere (calm): There's a tree near your village.
?? beaupere | 24 February | Is it not haunted by fairies? Did you not dance there?
+ "Old people said so. I never saw any fairies that I know of." {rec V}
  you* (calm): I've heard old people say that fairies met there. I never saw any that I know of.
  you* (calm): I may have danced there with the other children. I sang more than I danced.
+ "Everybody knows they're there." {trap}
  you (smile): Everybody at home knows they're there.
  You're thinking of Hauviette. The pens aren't.
+ "It's a tree." {F}
  you (firm): It's a tree.
  beaupere (firm): That is not an answer.
  you (calm): Is it a question?
.
@if tree=looked
You did look for them, once. You told Hauviette so. It seems a long time ago to have been happy.
@end
@if tree=lady
You remember carrying your garland down the hill, and how Hauviette complained the whole way.
@end
@if tree=dance
You remember pulling Hauviette into the ring by both hands.
@end
@sfx quill
First of March. They want to know about the saints. What they wore. Whether they had hair. Whether they smelled nice.
?? cauchon | 1 March | Does Saint Margaret speak English?
+ "Why would she speak English? She isn't on the English side." {rec F}
  you* (smile): Why would she speak English? She isn't on the English side.
+ "She speaks every language." {V}
  you (calm): She speaks every language, I should think. I only need the one.
+ "I'm not certain." {}
  you (sad): I'm not certain.
  cauchon (sly): Not certain. Yet you were certain enough to go to war.
.
?? cauchon | 1 March | When Saint Michael appeared to you, was he naked?
+ "Do you think God can't afford to dress him?" {rec V}
  you* (firm): Do you think God hasn't the means to dress him?
  This time the back bench does laugh. The Bishop waits for it to finish.
+ "I didn't look." {M}
  you (calm): I didn't look.
+ "He was in armour, like me." {trap}
  you (calm): He was in armour, like me.
  cauchon (sly): Like you. An archangel. Write it down, please.
.
@hide cauchon
@show beaupere:calm r
@if banner=sword
beaupere (sly): You had a sword, and a banner. I'm told you were fond of the sword.
@else
beaupere (sly): You had a sword, and you had a banner.
@end
?? beaupere | 27 February | Which did you love better?
+ "The banner. Forty times better." {rec M}
  you* (firm): I loved my banner forty times better than my sword.
  you* (calm): I carried it myself when we attacked, so as not to kill anyone. I have never killed anyone.
  You remember Louis, and the pot of polish.
+ "The sword was a good one." {F}
  you (calm): The sword was a good one. Good for giving good knocks.
  That's true as well. You once broke one across somebody's back.
+ "I loved neither. They're things." {V}
  you (calm): They're things. I loved what they were for.
.
@note banner
@amb off
@hide all
@bg cell
Now and then somebody objects. A lawyer named Lohier says that the trial isn't lawful, and leaves for Rome while he can. Nicolas de Houppeville says the same, and goes to prison.
@show you:sad c
On Easter morning you hear all the bells of Rouen. You've asked to hear Mass. They said, in a woman's dress. You said, make me one, then, a long one, like a townswoman's, let me hear Mass in it, and I'll change back after. They said no.
@sfx peal
@pause 900
@note mass
@hide all
@bg court
@amb crowd
@show cauchon:firm r
@show you:firm l
?? cauchon | 17 March | Does God hate the English?
+ "I don't know about God's love or hate. I know they'll be driven out of France." {rec V}
  you* (firm): I don't know whether God loves or hates the English, or what he'll do with their souls. I do know they'll be driven out of France. Except the ones who die here.
+ "Yes." {trap}
  you (angry): Yes.
  You think of the man on the road at Patay, and you wish you hadn't said it.
+ "No more than he hates you, my lord." {F}
  you (calm): No more than he hates you, my lord.
  The Bishop looks at you for quite a long time.
.
?? cauchon | 17 March | Will you submit your words and deeds to the judgment of the Church?
+ "Yes. To you, my lord." {trap}
  you (calm): Yes. To you, my lord.
  cauchon (sly): Then you agree that your voices are whatever we shall say they are.
  you (afraid): No!
+ "To God, and nobody else." {trap}
  you (firm): To God, and nobody else.
  cauchon (sly): Write that down exactly.
+ "It seems to me that Our Lord and the Church are all one. Why do you make it difficult?" {rec V}
  you* (calm): It seems to me that Our Lord and the Church are all one, and there shouldn't be any difficulty about it. Why do you make it difficult?
  They explain to you about the Church Triumphant, and the Church Militant. It takes some time.
.
@show isambart:firm c
A friar has been edging along the bench toward you for a week. His name is Isambart de la Pierre. Now he's near enough to touch your arm.
isambart* (firm): Submit to the General Council, at Basel. There are as many there of your side as of the other.
you* (smile): Oh! If there are some from our side there, I'll go, gladly! I submit to the Council of Basel.
cauchon* (angry): Be quiet, in the devil's name!
He tells Manchon that there's no need to write that down.
@show manchon:sad c
@hide isambart
you* (angry): Ah! You write down what's against me. And you won't write down what's for me.
Manchon's pen is in the air. He looks at the Bishop. He puts it down.
@note council
@hide manchon
?? cauchon | 17 March | Why was your banner carried into the church at Reims for the king's crowning, and not those of the other captains?
+ "It had been through the hard part. It was right that it should have the honour." {rec F M}
  you* (firm): It had been through the hard part. It was right that it should have the honour.
+ "Because the king wanted it there." {}
  you (calm): Because the king wanted it there.
  cauchon (sly): The king. Has he written to you lately?
+ "Because God won that crown with it." {trap}
  you (firm): Because God won that crown with it.
  cauchon (sly): Then the king of France owes his crown to a banner. Write it down, please.
.
@trial off
@amb off
@mus place
@hide all
@bg cell
@show warwick:firm r
In April you fall ill. You blame a carp that the Bishop sent you. The Earl of Warwick is very concerned. He sends his own doctors.
warwick* (firm): Take good care of her. The king wouldn't have her die a natural death for anything in the world. He paid a great deal for her.
@note warwick
@hide all
Seventy articles have been drawn up against you, and boiled down to twelve, and sent to the University of Paris.
@if traps>=1
Some of what's in them you did say. You recognise a few of the words, like your own clothes on somebody else.
@else
You never said most of what's in them. You've been careful for three months, and it makes no difference at all.
@end
Nobody reads you the twelve articles and asks if they're true.
@show cauchon:firm r
@show you:firm l
On the ninth of May they take you to the great tower and show you the instruments, and the men who work them.
you* (firm): Truly, if you were to pull my arms and legs off, and drive the soul out of my body, I wouldn't tell you anything different.
you* (firm): And if I did, I'd always say afterwards that you'd made me say it.
The Bishop asks for a vote. Nearly all of them are against torture. One explains that it might spoil such a well-conducted trial.
@note torture
@hide all
On the twenty-third they read you what Paris thinks. Liar, schismatic, idolater, invoker of demons. Then they beg you, quite sincerely, some of them, to save yourself.
@show you:firm c
you* (firm): If I saw the fire lit, and the wood ready, and the executioner ready to put me in it, I'd still say what I said at the trial, until I died.
In the margin of the register, beside this, someone has written: a proud answer.
@fx black

@ch ten|X|The paper|Rouen, 24 to 28 May 1431
@name Iohanna
@joan cell
@bg saintouen
@mus place
@amb crowd
The cemetery of Saint-Ouen, Thursday after Pentecost. They've built two platforms. One's for the cardinal, and the bishops, and the abbots. The other is for you.
@show you:afraid l
You haven't been out of doors since December. The light's so bright that it hurts.
@show erard:angry r
A doctor of theology called Guillaume Érard preaches at you. After a while he warms up, and begins on the king.
erard* (angry): Ah, France! You've been deceived! Your Charles, who calls himself king, has put his faith in the words of a worthless woman, like the heretic and schismatic that he is!
erard* (angry): It's you I'm talking to, Jeanne! I tell you your king is a heretic!
? Your king hasn't written. He hasn't sent anyone. He hasn't offered a sou.
+ "He is the noblest Christian of all Christians." {M erard=king rec}
  you* (firm): By my faith, sir, with respect, I'd dare to swear on my life that he's the noblest Christian of all Christians, and he loves the faith and the Church better than anyone.
  erard* (angry): Make her be quiet.
+ "Talk about me. Leave him alone." {F erard=me}
  you (firm): Talk about me. Leave him alone. What I did, I did. If there's fault in it, it's mine.
  erard* (angry): Make her be quiet.
+ Say nothing about him. {V erard=silent}
  You don't answer. It's the only unkind thing you do to him, and nobody notices.
.
@note erard
@show cauchon:firm r
@hide erard
you* (firm): Let everything I've said and done be sent to Rome, to our Holy Father the Pope. I refer myself to him, and to God first.
cauchon* (calm): The Pope is too far away.
@note pope
He unfolds the sentence and starts to read it aloud. At the end of the street there's a cart, with the executioner sitting in it.
@show massieu:afraid r
@hide cauchon
Jean Massieu, the usher, has been told to explain another paper to you. It's a short one. Six or seven lines in large writing, about as long as an Our Father. His hand is shaking.
massieu (afraid): You'll promise not to carry arms, or wear a man's clothes, or cut your hair. And some other things. If you don't sign it, they're going to burn you.
:sign
? They're all shouting now. Some of them at you, and some at each other.
+ Refuse. {if:!r1 r1=1 F}
  you (firm): No.
  Someone throws a stone. The Bishop goes on reading. He reads slowly, and well.
  @goto sign
+ Ask for it to be read by the Church, and to be told if you ought to sign it. {if:!r2 r2=1 V}
  you* (afraid): Let it be looked at by the clergy, and put me in their hands. If they tell me to sign it, I will.
  erard* (angry): You'll sign it now, or you'll end your days in the fire today!
  @goto sign
+ Refuse again. {if:r1 r3=1}
  you (tears): No. I didn't do anything wrong. I believe the twelve articles of the faith, and the ten commandments, and I—
  massieu (sad): Jeanne. Please. I can see the cart from here.
  You can see it too.
  @goto signonly
+ Sign. {}
  @goto signed
.
:signonly
? The sentence is nearly finished.
+ Sign. {}
.
:signed
you* (tears): I'd rather sign it than be burned.
@sfx quill
You're smiling, some of them say afterwards. They can't make it out. You draw a little circle, and then a cross.
@note cross
@amb off
The paper that's been preserved in the trial record isn't six or seven lines long. It's nearly fifty.
@show cauchon:firm r
@hide massieu
cauchon* (firm): Perpetual prison, with the bread of sorrow and the water of affliction, so that you may weep for your faults.
you* (calm): Well then, you men of the Church, take me to your prison, and let me be out of the hands of these English.
It's what they promised. Everybody on the platform looks at the Bishop.
cauchon* (firm): Take her back where you found her.
@hide all
@bg cell
@sfx door
@mus off
@joan white
@show you:sad c
They give you a dress. The clothes you came in go into a sack, and the sack stays in the cell.
Thursday. Friday. Saturday. Sunday.
What happened in the cell in those days is told by three witnesses in three ways, and none of them was there.
One says the guards took the dress away while she slept, and emptied the sack on the bed. The others say the dress didn't protect her from the men she was locked in with.
@note relapse
@joan cell
On Sunday it's known all over the castle that you're wearing a man's clothes again.
@bg cell
@mus place
@show cauchon:calm r
@show you:tears l
Monday, the twenty-eighth of May. The Bishop comes himself, with seven or eight others, and Manchon. Your face is wet, and it's been hurt, and they don't put that in the record. Somebody will mention it later.
cauchon* (calm): Why have you put on a man's clothes again?
? Manchon has dipped his pen.
+ "Because I'm among men." {V relapse=men rec}
  you* (firm): Because I'm among men, and it's more fitting than a woman's dress. Nobody made me do it.
+ "Because you didn't keep your promise." {F relapse=promise rec}
  you* (firm): Because you didn't keep your promise. You said I'd go to Mass and receive my Saviour, and that you'd take these irons off me.
.
you* (tears): I'd rather die than stay in irons. But let me go to Mass, and put me in a decent prison, with a woman, and I'll be good, and do what the Church wants.
cauchon* (calm): Have you heard your voices since Thursday?
Everything has gone very quiet. Behind the Bishop, Brother Isambart is shaking his head at you, only slightly.
? You know exactly what this question is.
+ "Yes." {V V voices=yes rec}
+ "If I say yes, what happens?" {M voices=ask}
  you (afraid): If I say yes, what happens?
  Nobody answers you. Manchon looks at his ink.
+ Look at Isambart. Then answer. {F voices=look}
  You look at him, and you nearly smile, to thank him for trying.
.
you* (firm): Yes.
you* (firm): They told me it was a great pity, the treason I agreed to when I abjured to save my life. I damned myself to save my life.
you* (firm): If I said God hadn't sent me, I'd be damning myself. It's true that God sent me. What I said on Thursday, I said because I was afraid of the fire.
@sfx quill
Guillaume Manchon writes it down. He writes it all down this time, accurately. And in the margin he puts two words of Latin.
Responsio mortifera. The answer that killed her.
@note mortifera
@hide all
@show cauchon:sly r
@show warwick:calm l
@bg rouen
In the courtyard the Bishop finds the Earl of Warwick waiting, and laughs, and says one word to him in English.
cauchon* (sly): Farewell! Be of good cheer. It's done.
@fx black

@ch eleven|XI|The Old Market|Rouen, 30 May 1431
@name Iohanna
@joan white
@bg cell
@mus place
@show ladvenu:tears r
Wednesday, very early. Two Dominicans come in. The one who'll have to speak is Martin Ladvenu. He was sent to tell you, and he's been standing outside the door for some time.
@show you:afraid l
ladvenu (tears): Jeanne. It's today. It's by fire.
you* (tears): Oh, no. My body, that was always whole and clean, burned up to ashes? I'd rather have my head cut off seven times over!
You cry for a while. He doesn't tell you not to.
@show cauchon:calm c
you* (firm): Bishop, I die because of you.
cauchon* (calm): Be patient, Jeanne. You die because you didn't keep your promise, and went back to your sin.
you* (firm): If you'd put me in the Church's prison, with proper keepers, this wouldn't have happened. That's why I appeal against you, before God.
@hide cauchon
@note appeal
One of the masters who pleaded with you last week is by the door. Pierre Maurice. He's thirty-eight, and brilliant, and he looks as if he hasn't slept.
you* (sad): Master Pierre, where will I be tonight?
Haven't you good hope in God, he says.
you* (calm): Yes. And with God's help, I'll be in Paradise.
@show ladvenu:calm r
@bg communion
You confess, and then you ask Ladvenu for something he has no power to give: Communion. He sends to ask the Bishop.
The Bishop says, give her that, and whatever else she wants. So the woman he has condemned as cut off from the Church may receive the Body of Christ. No one has ever explained it.
The Host is brought in carelessly, without a light. Ladvenu won't have it. He sends it back, and it returns with candles, and a stole, and people along the street kneeling and singing the litany. Pray for her, they answer, to every name. Pray for her.
@show you:pray l
@pause 800
@note communion
@hide all
@bg clock
@amb crowd
@sfx bell
The Old Market, nine in the morning. The cart, and eighty men, or eight hundred. Ten thousand people, or as many as will fit.
@show you:sad c
There's a sermon first. If one member suffers, all the members suffer with it. When it's over they tell you that the Church can do no more for you, and to go in peace.
You kneel down and pray, aloud, for about half an hour. People who came to shout find that they aren't shouting.
You ask everyone's pardon, whoever they are, on your side or the other. You say that you forgive them.
? Whom do you name first?
+ The judges. {V forgive=judges}
  You name the ones whose names you know. The Bishop of Beauvais is seen to weep. So are a good many of the English.
+ The king, who didn't come. {M forgive=king}
  You say that whatever you did, good or bad, the king isn't to be blamed for it. The Bishop of Beauvais is seen to weep. So are a good many of the English.
+ The guards. {M forgive=guards}
  They're standing right there. One of them looks at the ground. The Bishop of Beauvais is seen to weep. So are a good many of the English.
.
@note forgive
You ask every priest there to say one Mass for you. Just one each.
you* (sad): Has anyone got a cross?
Nobody has. It isn't the kind of thing you bring.
@show english:sad r
@bg stake
Then an English soldier picks up a stick, and breaks it, and ties the pieces together. He holds it up to you as if he's afraid that somebody will stop him.
@joan cross
@show you:tears c
You kiss it, and put it inside your dress, against your skin.
@note soldier
@show isambart-cross:tears r
@hide english
you* (afraid): Brother Isambart. Would you go to the church, and bring the cross from the altar? And hold it up in front of my eyes until I'm dead. So that I can see it.
He runs.
Behind you a captain is calling out, well, priest, do you mean us to have our dinner here?
No judge from the city passes sentence. It's forgotten, or nobody can wait. Somebody just says, take her, take her.
you* (tears): Rouen, Rouen, will I die here?
@hide all
@amb fire
@mus off
@bg cross
@pause 900
Brother Isambart is standing very near, holding the cross up as high as he can. You tell him to get down, because of the fire, and to keep holding it up.
He gets down. He keeps holding it up.
~* Take it all in good part. Don't be troubled about your martyrdom. You will come in the end to the kingdom of Paradise.
@amb off
? {solo}
+ "Jesus." {}
.
@fx white1
? {solo}
+ "Jesus." {}
.
@fx white2
? {solo}
+ "Jesus." {}
.
@fx white3
@pause 2600
@sfx bell
@pause 2600
@note death
@fx clear
@bg seine
@mus place
It's a warm day. By afternoon the square is nearly empty.
A secretary of the king of England is walking home. Jean Tressard. People hear him say it: "We are all lost. We have burned a holy woman."
An English soldier who had sworn to throw a stick on the fire with his own hand has had to be carried into a tavern. When she cried out the name of Jesus, he says, he saw a white dove fly up out of the flames.
About four o'clock the executioner comes to the Dominicans and asks for a confessor. He's afraid that God will never forgive him.
They've ordered him to throw the ashes in the river, so that nobody will be able to keep any part of her.
It doesn't work.
@fx black

@ch twelve|XII|The witnesses|1450 to 1456
@name Jeanne
@bg lit
@mus place
The English lose Paris in 1436, and Rouen in 1449. In 1453 they lose everything but Calais. You'd said that they would.
In Rouen, King Charles's men find the register of the trial. He's had twenty years to think about it.
@show brehal:calm c
And in 1455, after Isabelle has stood up in Notre-Dame with her letter, the Inquisitor of France, Jean Bréhal, sets out to ask people what they remember.
brehal (firm): Do you swear to tell the truth?
@note inquiry
A hundred and fifteen of them, near enough. They're middle-aged now. They were young when they knew you.
@hide all
@bg domremy
@mus place
@amb birds
@show perrin-old:calm c
@wit perrin|Perrin, bell-ringer of Domrémy
@if perrin=scold
perrin-old (calm): When I forgot to ring Compline she'd find me and tell me off. She said it wasn't well done. She was about so high.
@end
@if perrin=wool
perrin-old (laugh): When I forgot to ring Compline she used to scold me. And she promised me wool, if I'd be careful to ring it. She paid, too.
@end
@if perrin=ring
perrin-old (laugh): Once when I forgot to ring Compline, she went up and rang it herself. I've never been late since. You can ask anyone.
@end
@hide perrin-old
@if bed=gave
@show isabellette:calm c
@wit bed|Isabellette, a farmer's wife
isabellette (calm): She'd take in the poor. She would sleep by the hearth herself, so that they could lie in her bed.
@hide isabellette
@end
@if bed=straw
@show isabellette:calm c
@wit bed|Isabellette, a farmer's wife
isabellette (calm): She gave to the poor whatever she could get hold of. It wasn't always hers. Her father knew.
@hide isabellette
@end
@show hauviette-old:sad c
@wit hauviette|Hauviette, her friend
@if hauviette=silent
hauviette-old (sad): I didn't know that she was going. Nobody told me. I cried a great deal. I loved her so much, because she was good. And she was my friend.
@end
@if hauviette=told
hauviette-old (tears): She came to say goodbye. She held my wool for me. I didn't understand until she'd gone, and then I cried, because she was good, and she was my friend.
@end
@hide all
@amb off
@bg lit
@mus place
@show metz-old:calm c
@wit metz|Jean de Metz, man-at-arms
@if metz=now
metz-old (calm): I asked her when she wanted to go. "Rather now than tomorrow," she said, "and rather tomorrow than later." I'd never met anyone who talked like that. I bought the horse.
@end
@if metz=captain
metz-old (smile): She said that she'd go when the captain stopped laughing. He stopped. I believed what she said after that. I was on fire with it, if you like.
@end
@if metz=mother
metz-old (calm): She said she'd rather have been spinning beside her mother. But she had to go. I believed her because she didn't want to.
@end
@hide metz-old
@show seguin:smile c
@wit seguin|Brother Seguin, Dominican, aged about seventy
@if seguin=wit
seguin-old (smile): I asked her what language her voices spoke. "A better one than yours," she said. I speak the Limousin, you understand. It was quite true.
@end
@if seguin=slow
seguin-old (smile): I asked what language her voices spoke. French, she told me, and slowly. I believe that she was sent from God. I'd like that written down.
@end
@if seguin=listen
seguin-old (calm): She told me that I might hear them too, if I listened. I was rather cross at the time. I've thought about it for twenty-seven years.
@end
@hide seguin-old
@show dunois-old:calm c
@wit dunois|Jean, Count of Dunois, called the Bastard of Orléans
dunois-old* (calm): The wind was against us. And in that very moment it changed. From then on I had good hope of her, more than before.
@if retreat=wait
dunois-old (calm): I wanted to retreat. She asked me to wait. She went off alone into a vineyard, and prayed for half a quarter of an hour. Then she came back and picked up her banner, and the English shook.
@else
dunois-old (calm): I wanted to retreat. She asked me for a quarter of an hour. She didn't use all of it. She was alone in a vineyard, praying. And then she came back.
@end
@hide dunois-old
@show pasquerel-old:sad c
@wit pasquerel|Brother Jean Pasquerel, her confessor
@if glasdale=weep
pasquerel-old (sad): When Glasdale drowned, she began to weep bitterly, for his soul, and the others' who were drowned there in great numbers. I was next to her. She was not pretending.
@end
@if glasdale=silent
pasquerel-old (sad): When Glasdale drowned, everyone was shouting. She made the sign of the cross over the water. I've never forgotten how quiet she was.
@end
@if glasdale=cheer
pasquerel-old (sad): When Glasdale drowned, she cheered like the rest of us. That night she asked me to say a Mass for him. I said it.
@end
@hide pasquerel-old
@show louis-old:sad c
@wit louis|Louis de Coutes, her page
@if patay=held
louis-old (sad): At Patay there was an Englishman, a prisoner, who'd been struck down. She got off her horse, and had him make his confession, and held his head, and comforted him as much as she could. I saw it.
@end
@if patay=priest
louis-old (calm): At Patay a prisoner had been struck down. She put her horse across the road and wouldn't let anyone past until a priest had come to him. There were dukes waiting.
@end
@if patay=rode
louis-old (sad): She was full of pity at so much killing. At Patay there was a man on the ground, and we rode past him. She asked me his name afterwards. She asked me more than once.
@end
@hide louis-old
@show alencon-old:smile c
@wit alencon|Jean, Duke of Alençon
@if alencon=tease
alencon-old (smile): She asked me if I was afraid. In front of everyone. She'd promised my wife she'd bring me back safe. And she did, too. She told me to move, and the gun killed the man who took my place.
@end
@if alencon=honest
alencon-old (calm): She told me that she was afraid as well. I've commanded a great many men since, and none of them ever told me that. She said she'd bring me home to my wife, and she did.
@end
@hide alencon-old
@bg study
@show manchon-old:sad c
@wit manchon|Guillaume Manchon, notary of the trial
@if recs>=8
manchon-old (sad): They wore her out with questions, for three hours, four hours at a time, all of them at once. And her answers were so wise. Any clerk could have been proud of them. I ought to know. I wrote them down.
@else
manchon-old (sad): They wore her out with questions, for three hours, four hours at a time, all of them at once. Great scholars would've had trouble with them. She was nineteen. Nobody was helping her.
@end
manchon-old* (sad): I never wept so much for anything that happened to me. For a month afterwards I couldn't be easy.
@hide manchon-old
@bg lit
@show isambart-old:sad c
@wit isambart|Brother Isambart de la Pierre, Dominican
isambart-old (sad): She asked me to hold up the cross where she could see it. I held it up. The last thing that she said, as she died, was the name of Jesus, in a loud voice.
@if forgive=king
isambart-old (calm): She wouldn't have the king blamed. She said so from the scaffold. I'd like him to know that.
@end
@if forgive=guards
isambart-old (calm): She forgave the guards first. I'd have left them until last, myself. If I'd got to them.
@end
@if forgive=judges
isambart-old (calm): She forgave the judges by name. The Bishop of Beauvais wept. I saw it. I don't know what he did with it afterwards.
@end
@hide all
@mus tedeum
Rouen, the seventh of July, 1456, in the great hall of the archbishop's palace. One of Isabelle's sons is there. So is Martin Ladvenu.
@show brehal:firm c
brehal* (firm): We say, pronounce, decree and declare the said trial and sentence to be full of fraud, slander, injustice, contradiction and manifest error of fact and law.
brehal* (firm): They were, are, and shall be null, without force, without value, and without effect.
They take a copy of the articles that were drawn up against you. And in front of everybody, they tear it to pieces.
@sfx page
@note verdict
@hide all
@if top=F
@bg procession
@mus place
@amb crowd
Orléans, the eighth of May. It might be that year, or the one after, or this one. They come out at dusk with candles, and walk round where the walls were.
@show dunois-old:smile c
There's an old soldier watching from the bridge. A small girl beside him wants to know if it's true that there was a hole just here, and she rode over it.
dunois-old (smile): On a gutter, and some planks. I went after her. I shut my eyes.
dunois-old (smile): She'd told them that she'd come home by the bridge, you see.
@hide all
@amb off
@end
@if top=M
@bg eve
@mus compline
@amb birds
Domrémy, evening. There's a new roof on the church. There's no tax collector, and there won't be for three hundred years.
@show hauviette-old:calm c
Hauviette has stopped at the edge of the field with her spinning. She's waiting for something, with her head on one side.
@sfx bell
@pause 900
hauviette-old (smile): On time.
She kneels down in the grass, a bit stiffly, where somebody else used to.
@hide all
@amb off
@end
@if top=V
@bg study
@mus place
Rouen, late. Guillaume Manchon is reading by candlelight.
@show manchon-old:calm c
They paid him for the trial, in 1431. He couldn't refuse the money, and he couldn't stand to spend it. In the end he bought a little missal.
manchon-old* (calm): I have it still. So that I'd have something to pray for her with.
He turns the page. He's a careful man. He has done it every day for twenty-five years.
@hide all
@note missal
@end
@bg notredame
@mus ave
@show isabelle-old:calm c
Isabelle Romée goes home to Orléans, where the city gives her a pension, because of whose mother she is. She has two years left.
isabelle-old (smile): She was eating, you know. The friar told me. Bread in wine, mostly. But she was eating.
@hide all
@bg mini
On the sixteenth of May, 1920, in Saint Peter's in Rome, the Church declared her a saint.
Her feast is the thirtieth of May.
@fin
`;

// Notes for the Record. k: chapter. Each says what is documented, what is argued over, and what this game made up.
window.NOTES = {
  tree: ['The Ladies\' Tree', 'one', 'Villagers questioned in 1456 all remembered the beech near Domrémy, the spring below it, and the picnic on Laetare Sunday. At her trial Joan said she had heard that fairies met there and had never seen one that she knew of. She also said she used to make garlands for the statue of Our Lady of Domrémy.'],
  bells: ['Perrin and the bell', 'one', 'Perrin Drappier, churchwarden and bell-ringer, testified that Joan scolded him when he forgot to ring Compline, and promised him wool if he would do better. Some readers of the manuscript see small cakes there instead of wool. Ringing the bell herself is this game\'s invention.'],
  war: ['A kingdom with two kings', 'one', 'By the Treaty of Troyes in 1420, Charles VI of France disinherited his son and made Henry V of England his heir. Both kings died in 1422. The baby Henry VI was proclaimed in Paris; the dispossessed Charles held the lands south of the Loire. Until he was anointed at Reims, many people, Joan among them, called him only the Dauphin.'],
  voice: ['The voices', 'one', 'Joan testified that she first heard a voice at about thirteen, at noon in summer, in her father\'s garden, from the direction of the church, and that she was very much afraid. She later named Saint Michael, Saint Catherine and Saint Margaret. This game gives the voices only words she reported, and shows only the light, because light was what she was readiest to describe.'],
  father: ['Her father\'s dream', 'two', 'Joan told her judges about the dream and about what her father said to her brothers. She said her parents nearly lost their minds when she left, and that she wrote to them afterwards and they forgave her.'],
  baudricourt: ['Robert de Baudricourt', 'two', 'The captain of Vaucouleurs held one of the last places in the region loyal to Charles. Bertrand de Poulengy, who was in the room, remembered her first interview. Durand Laxart remembered being told to take her home and box her ears.'],
  goodbye: ['Hauviette', 'two', 'Joan said goodbye to Mengette and to several neighbours. She did not tell Hauviette. "I did not know," Hauviette said in 1456, and that she had wept bitterly. If you knocked on her door, you did something Joan did not do.'],
  metz: ['Rather now than tomorrow', 'two', 'The conversation with Jean de Metz comes from his own testimony, given when he was about fifty-seven. He was ennobled later for his service. He said he believed her words completely, and was on fire with them.'],
  herrings: ['The Battle of the Herrings', 'two', 'On 12 February 1429 a French force attacked an English convoy carrying Lenten fish to Orléans, and was badly beaten. A later chronicle says Joan told Baudricourt about it on the same day, before any messenger could have come. It is a chronicle\'s story. No witness at either trial mentions it.'],
  clothes: ['A man\'s clothes', 'two', 'The people of Vaucouleurs bought her clothes and her horse, and Laxart helped to pay. The practical reason, travelling and sleeping among soldiers, was plain to her companions. At Rouen the clothes became one of the main charges.'],
  chinon: ['Chinon', 'three', 'Joan told the judges there were more than three hundred knights and fifty torches. Several witnesses say she picked Charles out although he had drawn back among the others. The two wrong guesses offered here are invented. Historians still disagree about whether she arrived late in February or early in March.'],
  sign: ['The king\'s secret', 'three', 'Nobody knows what she told him. Her confessor Pasquerel says she assured Charles that he was the true heir and a king\'s son. A story written down much later says it was a prayer he had made alone. At Rouen she first refused to answer, and then gave an account of an angel and a crown that many readers take to be an allegory. Your choice is not recorded either.'],
  poitiers: ['The examination at Poitiers', 'three', 'Brother Seguin told the story of his accent against himself, in 1456, when he was about seventy. The register of the Poitiers examination, which Joan kept asking her judges to consult, has disappeared.'],
  letter: ['The letter to the English', 'three', 'The full text survives, dated Tuesday of Holy Week, 22 March 1429. It is addressed to the king of England and his commanders, tells them to hand over the keys of the towns they hold, and offers peace if they will. Joan dictated it. She told Master Jean Érault that she did not know A from B.'],
  sword: ['The sword of Fierbois', 'four', 'Joan described the find at her trial: the place, the rust, and the five crosses. She said she had never met the man who carried her letter there. The sword was gone before she was captured, and she would not say what had become of it.'],
  pasquerel: ['Her mother\'s errand', 'four', 'Jean Pasquerel testified that he was at Le Puy during Lent of 1429 when he met Isabelle Romée and some of the men who had escorted Joan. They took him to her at Tours. The sleeve is invented.'],
  lahire: ['La Hire', 'four', 'Étienne de Vignolles was a famous captain with a famous temper. Witnesses say Joan stopped the captains swearing, La Hire in particular, and let him swear by his staff. A prayer is also credited to him, asking God to do for La Hire what La Hire would do for God, if La Hire were God and God were La Hire. He died in 1443, before anybody could take down his testimony.'],
  veni: ['Veni Creator', 'four', 'Pasquerel describes the priests leaving Blois ahead of the army with a banner of the Crucifixion, singing the Veni Creator and other hymns. The music in this scene is that melody.'],
  wind: ['The wind', 'five', 'Dunois was the illegitimate half-brother of the captive Duke of Orléans, and "Bastard of Orléans" was his title. He told the story of the wind under oath in 1456. The quarrel on the river bank is in his testimony almost word for word.'],
  arrow: ['The letter on the arrow', 'five', 'It was her third summons to the English, and her last. It asked for the return of her herald, whom they had kept. Pasquerel wrote it down for her. He also reports that she foretold the wound; so does a letter sent from Lyon before the battle took place.'],
  vineyard: ['The vineyard', 'five', 'Dunois says that she asked him to wait, rode alone into a vineyard, and prayed for half a quarter of an hour. Jean d\'Aulon, her squire, tells how the Basque came to be holding her banner.'],
  glasdale: ['William Glasdale', 'five', 'He commanded at the Tourelles and drowned there on 7 May 1429 with many of his men. Pasquerel says Joan wept bitterly for his soul. Cheering is your choice, not hers.'],
  may8: ['The eighth of May', 'five', 'Jean de Champeaux and others describe the two Masses in the field and her question about faces and backs. Orléans has kept the day with a procession almost without a break since the 1430s.'],
  year: ['One year', 'six', 'The Duke of Alençon heard her tell the king several times that she would last a year, hardly more, and that he should think how to use her well. The appeal against long councils is reported by Dunois.'],
  patay: ['The Englishman at Patay', 'six', 'Louis de Coutes tells it in two sentences: a prisoner struck down, Joan dismounting, the confession, her hand supporting his head. Nobody recorded the man\'s name. The French won Patay almost without loss, and John Talbot was taken there.'],
  troyes: ['Brother Richard', 'six', 'Joan told this story at her trial. The friar later attached himself to her company, and left it after she declined to endorse another visionary, Catherine de La Rochelle. Joan had sat up two nights running with Catherine to see the lady she claimed to see, and saw nothing.'],
  reims: ['The crowning', 'six', 'Three gentlemen of Anjou wrote to the queen that same day describing the ceremony, the trumpets, and Joan at the king\'s side. Her words to him come from a chronicle. Charles freed Domrémy and Greux from taxes on 31 July 1429, at her request. The conversation with her father is imagined; his stay at the Striped Donkey, at the city\'s expense, is documented.'],
  crepy: ['The sheep', 'six', 'Dunois was riding next to her and testified to this exchange with the archbishop. Joan told her judges she had not generally kept sheep, only helped at times. She was a farmer\'s daughter, and prouder of her spinning.'],
  paris: ['Paris', 'seven', 'The assault of 8 September 1429 failed at the Saint-Honoré gate. Charles was already negotiating with Burgundy. Joan offered her armour at Saint-Denis, and said it was the custom of soldiers when they were wounded.'],
  rosary: ['Rosaries', 'seven', 'Marguerite La Touroulde, who lodged Joan at Bourges, told this story. She also said that Joan was very simple and innocent, and knew almost nothing except about war.'],
  lagny: ['The child at Lagny', 'seven', 'All that is known comes from Joan\'s answers on 3 March 1431. She claimed nothing for herself. She said she had heard that the town put it down to her prayers, and that she did not ask about it.'],
  melun: ['The warning', 'seven', 'She told the judges about it on 10 March 1431: that it came in Easter week, on the ditch at Melun, and that afterwards it came nearly every day.'],
  compiegne: ['The drawbridge', 'seven', 'Was she betrayed? The governor, Guillaume de Flavy, raised the bridge with the enemy almost on it, and then held the town for the French for months. Most historians now think it was a military decision. He was a violent man, and he was murdered at the prompting of his wife in 1449, which has not helped his reputation.'],
  beaurevoir: ['Three Jeannes', 'eight', 'Joan said that if she could have worn a dress to please anyone in France except her queen, it would have been these ladies. Jeanne de Luxembourg asked her nephew not to hand Joan over. She was elderly, and died that same autumn.'],
  price: ['Ten thousand livres', 'eight', 'It was the price of a prince, raised by a tax on Normandy. Cauchon was paid for one hundred and fifty-three days of travel on the business. Charles VII is not known to have made an offer or a threat, and why he did not is still argued about.'],
  escape: ['The tower at Beaurevoir', 'eight', 'Joan answered questions about it on 14 March 1431. She said she had acted against her voices\' advice, in the hope of saving herself and helping Compiègne, that she had confessed it, and that she had been forgiven. She said plainly that it was not despair.'],
  portrait: ['Her portrait', 'eight', 'Joan told her judges that at Arras she had seen a painting of herself, kneeling in armour before the king, in the hands of a Scot. It is lost. She said she had never had one made. The only drawing that survives from her lifetime is a doodle in the margin of a Paris law register, by a clerk who had never seen her. So every Joan in this game is somebody\'s guess, and her portrait changes with the chapters to show how differently they guessed.'],
  sea: ['Le Crotoy', 'eight', 'The visit of the ladies of Abbeville is recorded by a local historian from older sources. A fellow prisoner, a priest from Amiens, said Mass there and heard her confession. That she had never seen the sea is an inference: nothing in her life had taken her near it.'],
  prison: ['The wrong prison', 'nine', 'A woman tried by the Church should have been held in a Church prison under women\'s care. Cauchon kept her in a secular castle with soldiers. In 1456 this was one of the grounds for annulling the trial.'],
  manchon: ['Guillaume Manchon', 'nine', 'He was principal notary of the trial and a chief witness in the inquiries of 1450, 1452 and 1456. He handed over his own minutes in French. The refusal to write down what he overheard is his own story, and so is the hole in the wall. The false prisoner was Nicolas Loiseleur, canon of Rouen.'],
  register: ['Reading the register', 'nine', 'From here on, the questions are ones that were really asked. One of the answers each time is what Joan said, in this game\'s own translation. A gold point in the margin means your answer matched the record, and a red one that you walked into the trap. "Pass on" was her own phrase, "passez outre", and she used it often. The dates are the dates of the sessions; the order here is a little rearranged. The record calls her Iohanna, because it was put into Latin.'],
  massieu: ['The chapel door', 'nine', 'Jean Massieu told this story himself. The angry man was Jean d\'Estivet, the prosecutor. He is said to have been found dead in a gutter outside Rouen a few years later.'],
  grace: ['The question about grace', 'nine', 'If she said yes, she claimed to know what the Church says nobody can know. If she said no, she condemned herself. One of the assessors, Jean Lefèvre, objected that it was not a fit question for the accused, and was told to be quiet. The word "stupefied" is the notary Boisguillaume\'s.'],
  banner: ['The banner', 'nine', '"I have never killed anyone" was her answer on 27 February 1431. Captains who had fought beside her said that she was expert in placing artillery.'],
  mass: ['Easter 1431', 'nine', 'She asked for Mass and Communion over and over. The offer to wear a long dress like a burgher\'s daughter\'s, and to change back afterwards, was made in the middle of March. Easter fell on the first of April.'],
  council: ['What was not written down', 'nine', 'Isambart de la Pierre told this story in 1450, and Manchon confirmed that he had been ordered not to record her appeal. Her retort is in the testimony. Isambart also said that the Earl of Warwick had threatened to have him thrown in the Seine.'],
  warwick: ['An expensive prisoner', 'nine', 'The remark comes from Guillaume de la Chambre, one of the doctors sent to treat her. He was told to be careful about bleeding her, because she was clever and might kill herself; he thought she had a fever. Joan said that she had eaten a carp from the Bishop.'],
  torture: ['The great tower', 'nine', 'The tower is still standing in Rouen. On 12 May the judges consulted over a dozen assessors; two or three of them were in favour of torture. The executioner said later that she had answered so well that everyone present was amazed.'],
  erard: ['The sermon at Saint-Ouen', 'ten', 'Her defence of the king who had left her there is reported by several witnesses, Isambart and Massieu among them. Massieu, who was standing next to her, was the one told to silence her.'],
  pope: ['The appeal to Rome', 'ten', 'The appeal is in the official record itself, and so is the answer that the Pope could not be fetched from so far away. By the Church\'s own law, it should have stopped the trial. The judges of 1456 said so.'],
  cross: ['A circle and a cross', 'ten', 'She could sign her name by then: three of her letters carry the signature "Jehanne". She had also told the judges that in the war she sometimes put a cross on a letter as a sign that the person receiving it should not do what it said. Witnesses remembered six to eight lines. The abjuration in the record has nearly fifty.'],
  relapse: ['The man\'s clothes again', 'ten', 'Massieu said the guards took the dress. Ladvenu and Isambart said that she had complained to them of being attacked. The official record says only that she put the clothes on of her own will. All of them agree that she had been promised the Church\'s prison.'],
  mortifera: ['Responsio mortifera', 'ten', 'The words are in the margin of the trial record, beside this answer, and can still be read. It is one of the few places where you can see a man at work on the page.'],
  appeal: ['The last morning', 'eleven', 'The account comes mostly from two Dominicans, Jean Toutmouillé and Martin Ladvenu. The question to Pierre Maurice was reported by a priest of Rouen, Jean Riquier.'],
  communion: ['Communion', 'eleven', 'Giving the sacrament to someone condemned as a relapsed heretic made no sense in law. In 1456 it was used as evidence that the judges had not believed their own verdict.'],
  forgive: ['The square', 'eleven', 'Massieu says that her prayers lasted about half an hour, and that she asked pardon of people of every sort, on her own side and the other. She did say that the king was not to be blamed for anything she had done. The number of soldiers varies between witnesses. The order in which she named people is not known.'],
  soldier: ['The stick', 'eleven', 'The English soldier who made the cross is known only from the testimony of Massieu and Isambart. Nobody took his name.'],
  death: ['The death of Joan of Arc', 'eleven', 'She died in the Old Market at Rouen on 30 May 1431, about nineteen years old. Isambart held up the cross from the church of Saint-Sauveur. Witnesses agree that she called on Jesus until the end, most of them say many times, and that this was her last word.'],
  inquiry: ['The second trial', 'twelve', 'Charles VII opened an inquiry in 1450. It was reopened by a papal legate in 1452, and in 1455 Pope Callixtus III authorised a full review at the request of Joan\'s family. The commissioners heard about a hundred and fifteen people, in Domrémy, Orléans, Paris and Rouen. What each witness says here depends on your choices. The choices marked as the record\'s give testimony close to what was actually said.'],
  verdict: ['7 July 1456', 'twelve', 'The judgment quashed the trial of 1431 because of its procedure, its false articles, and the pressure put upon Joan. It did not rule on where her voices came from. The next day there was a procession to the Old Market, and a cross was put up there.'],
  missal: ['Manchon\'s missal', 'twelve', 'He said so in 1450: that he had wept for a month, and had used part of the money he was paid for the trial to buy a small missal, so that he would have reason to pray for her.'],
};
