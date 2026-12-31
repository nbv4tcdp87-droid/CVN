// To See the Stars Again: the story. How to write it:
//   @ch key|numeral|title|subtitle   a new chapter        @bg name   a painting        @mus name, @amb name, @sfx name   sound
//   @dante old|pilgrim   which Dante is speaking          @at place   the map           @p n   how many Ps are left       @carry id   somebody asks to be remembered
//   @note key   opens an entry in the book                @trial exam|exam2|exam3       @hide who|all   @fx black|flash|shake|white1|white2|white3|clear   @pause ms
//   @if top=F ... @end   only for that ending             @goto label, :label           @fin   the end
//   name: words          somebody speaks (you: is Dante)  name*:   the poem says so (gold star)   ~ a voice   ~~ a whisper   = and =* a line that he writes
//   ? a question, then + "answer" {F|S|C} with what comes of it indented underneath, then a full stop on a line of its own. rec: this is the answer that the poem gives
//   ?! a question where he can slip: + answer => what happens, and then it is asked again       ?? who | subject | question   the same as ?, in an examination
//   ?# id|place|question   what did they do? {ok} is the right answer. What he said is kept for the last page, and changes nothing else
//   @foot key   the next line has a footnote (see foot.js)
//   {{Inf1.1-3}}   the place in the poem: the game shows the Italian and Longfellow beside it
window.STORY = String.raw`
@ch pro||The last thirteen|Ravenna, August 1321
@dante old
@at none
@bg petarlini
@mus home
@amb crickets
Ravenna, in the summer of 1321. There are pine woods, and marshes, and churches with gold ceilings, and more mosquitoes than anybody has ever counted.
You are fifty-six. You've been writing the same poem for about fifteen years, in other people's houses and mostly by other people's candles, and it has made you thin.
You aren't from here. You're from Florence, and Florence has put it in writing that if you ever come home, you're to be burned alive. You have kept the letter. The Latin is terrible.
@note sentence
antonia: Father. They were talking about you again, at the well.
That's your daughter Antonia. She's grown up. She was a baby when you left home, and for years the two of you knew each other only as a kind of rumour.
you: And what do they say at the well?
antonia: One of them put her bucket down, and said, look, that's the man who goes down to Hell and comes back when he likes, with news of the people there.
antonia: And the other one crossed herself, and said, it must be true. See how dark his skin is, and how his beard has been singed.
@note singed
? She's trying hard not to laugh. She's also waiting to see what you'll say.
+ "Did you tell them it was the kitchen fire?" {C}
  antonia: I told them that you had an excellent memory for faces, and that you'd be sure to mention them, next time you were passing.
+ "Do you think I was there?" {F}
  antonia: I think that you wouldn't have written it all down if you'd only made it up. You'd have made up something shorter.
+ "Let them talk. It'll be read when they're dust." {S}
  antonia: They'll be dust in Purgatory, I suppose, with their eyes sewn up.
  you: That's the envious. Gossips are somewhere else. I'd have to look it up.
.
She has come for the new cantos. When you've done six or eight of them, you send them to the lord of Verona, and he has them copied, and then the whole of Italy can argue about who's in them.
There are eighty-seven cantos out in the world already. Blacksmiths sing them, and get them wrong. There are thirteen more on this table, under the bread, and nobody knows about those but you.
antonia: Is it finished?
you: The last one is.
She sits down when she hears that. She's heard you coughing, and she didn't think that you'd get there. She has been much too polite to say so.
antonia: So what happens?
@bg writing
It's a fair question. You were thirty-five, and you got lost, and you were found, and you were taken home by the longest way there is: down through the middle of the earth, and out at the other side, and up past all the stars. It took a week.
You wrote some of it at once, in your head, walking. You have a good memory. When they took your house away, you moved into it.
you*: O memory, you who wrote down what I saw, this is where you'll show what you're worth. {{Inf2.8-9}}
@note memory
Who was down there, and who was up there: that's done, and you can't change it. You didn't choose them. You've been blamed for it in eleven cities.
What you can still change is how you met them. What you said to them, and what you promised, and what you carried home.
antonia: Begin at the beginning. And don't leave out the frightening bits, because I'm not nine.
you: Then sit down, and move the bread. We're in a wood.
@fx black
@ch c1|I|The dark wood|Inferno 1 and 2. The night before Good Friday, 1300
@dante pilgrim
@at wood
@bg wood
@amb wind
@mus wood
@foot selva
you*: Halfway along the road of our life, I came to myself in a dark wood, and the straight way was lost. {{Inf1.1-3}}
@note midway
You couldn't say how you got in. You were so full of sleep, at the place where you left the road, that you never felt yourself leave it.
It isn't a wood with a monster in it. That would be something to tell people. It's only a wood, tangled and rough and wet, with no path, and no moon, and roots that take hold of your feet like hands. And you've been in it for years, and thought that you were getting on rather well.
You had a wife, and small children, and a seat on the city council. You were getting to be a famous man. You could have pointed to any tree in the place and said something clever about it.
you*: It's so bitter that death is hardly more. {{Inf1.7}}
@amb birds
And then the ground begins to climb under you, and the trees thin out, and you look up. There's a hill, and it has the first of the morning lying across its shoulders like a cloak.
The fear that's been sitting in the bottom of your heart all night, like water in the bottom of a boat, goes a little quieter.
you*: And like a man who has struggled out of the sea to the shore, with no breath left, and turns round to look at the water that nearly had him, I turned round to look at the wood. {{Inf1.22-27}}
@bg beasts
Well, it's only a hill. It's spring. The sun's coming up with the same stars round it that it had on the first morning of the world. You have two good legs, and nobody's about.
?! Go up the hill.
+ Climb. => A leopard's in the way. It's all spots and silk, and it's so quick and light on its feet that it seems to be dancing.
  Wherever you step, it has got there first. It never once stops looking at you. It's so pretty that you catch yourself admiring it, and that's how it does it.
+ Climb anyway. It's a fine morning. => A lion's in the way.
  It's coming straight at you with its head held high, mad with hunger, and the air itself seems to be shaking. You used to hold your own head like that, at meetings.
+ Climb. You're nearly there. => A wolf's in the way.
  She's nothing but bones, and every one of the bones is hungry. She looks as if she had eaten the whole world, and it had only given her an appetite. And she's quite patient. She comes on a step, and you go back a step.
.
@note beasts
You never decide to go back down. You just notice that you're doing it, and that the light has gone off the grass.
you*: She drove me back, step by step, to where the sun is silent. {{Inf1.58-60}}
@amb off
@bg corot
@mus virgil
You're falling over your own feet by now, back towards the trees. And there's somebody standing there, in all that emptiness, as faint as a voice that hasn't been used for a long time.
you*: Have pity on me, whatever you are, a shade or a living man! {{Inf1.65-66}}
virgil*: Not a man. I was a man once. {{Inf1.67}}
He says it without any fuss, as you'd say that you used to live in the next street. Then he tells you the rest of it, in order, like somebody who has been well taught. He was born at Mantua, late in the day of Julius Caesar, and he lived at Rome under the good Augustus, in the time of the false and lying gods.
He was a poet, he says. He sang about a just man who came from Troy, after they'd burned it.
You know who it is before he has finished the sentence. You've had him by heart since you were a boy. You had him hit into you, some of it. You have gone to sleep on him.
virgil: And you? Why are you going back down there? Why don't you climb the hill?
? What do you say to him?
+ "Are you that Virgil?" {F rec first=ask}
  you*: Are you that Virgil? That spring that pours out such a wide river of words? {{Inf1.79-80}}
  You find that you're blushing. You're thirty-five, with a mortgage, and a wolf behind you, and you're blushing to the ears.
+ "Everything I know, I took from you." {C rec first=love}
  you*: You are my master and my author. You're the only one I took it from, the beautiful style that has brought me honour. {{Inf1.85-87}}
  He takes that very kindly. He's too polite to ask what you've been doing with it lately.
+ "Look at the wolf! Get me out of here!" {S rec first=help}
  Literary conversation can wait. You're shaking in every vein, and you've got hold of his sleeve, or of where his sleeve would be.
  = I met the greatest poet who ever lived, and I hid behind him.
.
He sees that you're crying. He doesn't mention it.
virgil*: You'll have to go by another road, if you want to get out of this wild place. {{Inf1.91-93}}
virgil: That animal lets nobody past. She'll hold you up until she has killed you, and after dinner she's hungrier than she was before it.
virgil*: She has a great many husbands, and she'll have more, until the greyhound comes, and she dies of it. {{Inf1.100-102}}
you: What greyhound?
He doesn't say. You've been asked about it by every reader you ever had. You don't say either.
He'll take you round, he says. Down first, to where they're screaming for a second death. Then to the ones who are glad to be in the fire, because they'll be among the blessed, whenever it is. After that there's a third part, and for that you'll need somebody better than he is. The Emperor up there won't have him in his city.
You had been hoping for something more like a gate in a hedge. But it's him or the wolf.
you*: And he set off, and I kept close behind him. {{Inf1.136}}
@note virgil
@bg evening
@mus virgil
@amb crickets
It takes all day to get out of sight of the hill, and by then the light's going.
you*: The day was leaving, and the brown air was taking all the creatures on earth away from their work. And I, alone, one man, was getting ready for a war. {{Inf2.1-5}}
You can hear them going home, the oxen, and the birds. Somebody's calling children in. And now that there's time to think about what you've agreed to, you think about it.
you*: I'm not Aeneas. I'm not Paul. I don't think I'm fit for this, and nor does anybody else. {{Inf2.32-33}}
@note paul
You put it to him very reasonably, and with several examples. By the end you've un-wanted everything that you wanted, and talked yourself down to where you started. He waits until you've run out.
? He has very patient eyes. What's really the matter?
+ "I'm afraid." {S rec}
  virgil*: Your soul has been hurt by cowardice. It turns a man back from honourable things, as a horse shies at a shadow. {{Inf2.45-48}}
  He says it as a doctor would, looking at your tongue. He doesn't sound as if he thinks any the less of you.
+ "I'm not good enough." {F}
  virgil: No. That has been noticed. It's the reason that I was sent.
+ "Who sent you?" {C}
  virgil: I was wondering when you'd ask.
.
@bg sending
@mus beatrice
@amb off
virgil: I was where I always am, with the others, hanging about between one thing and the other. And a lady called me. She was so blessed, and so lovely, that I asked her to give me an order.
Her eyes were brighter than the stars, he says. He's a careful man, and he doesn't usually talk like that.
virgil: She said, O courteous soul from Mantua. She'd been well brought up. She said that she had a friend, and he wasn't a friend of fortune's, and he was in trouble on a hillside, and she was afraid that she had stood up too late to help him.
beatrice*: I am Beatrice, and I'm the one who's sending you. I come from a place I want to go back to. Love moved me, and it's love that makes me speak. {{Inf2.70-72}}
@note beatrice
You haven't heard anybody say that name aloud for years.
@bg holiday
She was eight, and you were nine, and she had a red dress on, at a party. When you were eighteen she said good evening to you in the street, and you had to go home and lie down. Then you made a fool of yourself over somebody else, and she cut you dead, by the river, with everybody looking. You had never been so miserable, or written so well.
She died at twenty-four. You put it all in a little book. At the end you said that you wouldn't say any more about her until you could say what had never been said of any woman.
And then you got busy.
@bg sending
virgil: I asked her why she wasn't afraid to come down there. She said that you should only be afraid of things that can harm you, and nothing in that place could touch her. God had made her so.
virgil: There were three of them in it. A Lady in Heaven, who was so sorry for you that it broke the hard sentence up there. She called Lucy. And Lucy ran to Beatrice, where she was sitting with old Rachel, and said, why aren't you helping the man who loved you so much? Can't you hear him crying?
virgil: So she came to me. And when she'd told me, she turned her eyes away, and they were wet. I came all the faster.
@note ladies
virgil*: So what is it? Why, why do you hang back? Why do you keep such cowardice in your heart? {{Inf2.121-122}}
? Three ladies in the court of Heaven have been talking about you.
+ "She came down there? Herself?" {C rec}
  you*: Like small flowers that the frost at night has bent and shut, and when the sun whitens them they all stand up open on their stalks, that's how I was with my tired courage. {{Inf2.127-130}}
  = I had thought that I was looking for her. It turned out that she'd been looking for me.
+ "Then I'll go." {S rec}
  you*: Go on, then. There's one will between the two of us. You're my leader, and my lord, and my master. {{Inf2.139-140}}
  = It's a great thing to be told that somebody's waiting up for you.
+ "Tell me what the way is like." {F}
  virgil: It's deep, and it's wild. You'll see things that you won't be able to un-see.
  you: Is that meant to help?
  virgil: You asked me what it was like.
.
antonia: Is Mother in it?
@dante old
@bg writing
@mus home
You're in Ravenna. She has got her chin on her hands.
you: No.
antonia: Not anywhere?
you: No.
She thinks about that, and she lets it go by. She has got better manners than you have. She moves the candle nearer.
antonia: Go on. You were going in.
@dante pilgrim
@fx black
@ch c2|II|The gate|Inferno 3. Good Friday evening
@at gate
@bg hellgate
@mus hell
There's a gate, at the bottom of the deep and savage way, and it has something written over it in dark letters. It's open. There isn't a guard. There isn't even a door. You'd expected it to be harder to get in.
~~* Through me you go into the city of grief. Through me you go into eternal pain. Through me you go among the lost people. {{Inf3.1-3}}
@foot porta
~~* Justice moved my high maker. What made me was the power of God, the highest wisdom, and the first love. {{Inf3.4-6}}
~~* Before me nothing was made that isn't eternal, and I last for ever. Leave every hope behind, you who come in. {{Inf3.7-9}}
@note gate
It sounds like a street-seller, that voice. Through me, through me, through me. And then, in the middle of it, it says love. You go back, and you read it again, to be sure.
you*: Master, the meaning of that is hard for me. {{Inf3.12}}
? It's nearly dark. Virgil has put his hand on yours.
+ "How can love have made this?" {C}
  virgil: You're going to go on asking that. I'd be worried about you if you didn't.
  = It says over the gate of Hell that love made it. I have been all the way down and all the way up, and I believe it, and I still walk round it as you'd walk round a well at night.
+ "'Leave every hope'? I'm hoping to come out again." {S}
  virgil: You're the exception. Try not to be proud of it.
  = I kept my hope. I carried it through that gate under my coat, like a man smuggling bread.
+ "Who are they?" {F rec}
  virgil*: We've come to the place I told you about. You're going to see the people in pain, who have lost the good of the intellect. {{Inf3.16-18}}
  = They had minds, and minds are for one thing, and they had lost it. They hadn't lost their wits. Most of them talk very well.
.
virgil*: Here you have to leave all your doubts behind. All cowardice has to die here. {{Inf3.14-15}}
And he looks at you quite cheerfully, and that's a comfort, and he takes you in among the things that are hidden.
@amb crowd
you*: Sighs, and crying, and loud wailing, going round in air without a star. So that when I began, I wept. {{Inf3.22-24}}
It hits you like the heat out of an oven. All the languages there are, and some that you hope aren't. Words of pain, and shouts of rage, and high voices, and hoarse ones, and with it all the noise of people hitting themselves with their hands.
you*: It makes an uproar that goes round and round for ever in that air without any time in it, like sand when the whirlwind blows. {{Inf3.28-30}}
you: Master, what am I hearing? Who are they, that are so beaten by it?
Inside the gate, but not across the river, there's an enormous crowd, running after a flag. It hasn't got anything on it. It doesn't stop anywhere. It keeps turning round, and so they do too, and they've got no clothes on, and there are wasps.
?# gate|Inside the gate|They run after a flag with nothing on it, and the wasps keep them at it. What did they do wrong?
+ Lying
  virgil: Nothing so definite. They never took a side.
+ Never taking a side {ok}
  virgil: Yes. That was quick. I hope that you haven't been practising.
+ Running away from a battle
  virgil: Nothing so definite. They never took a side.
+ Stealing
  virgil: Nothing so definite. They never took a side.
.
virgil: These are the ones who lived without disgrace and without praise. They're in with the angels who didn't rebel, and weren't loyal either, and only looked after themselves.
virgil: Heaven drove them out, so as not to be less beautiful. And Hell won't have them, because the wicked would have somebody to look down on.
you*: There was such a long line of people. I'd never have believed that death had undone so many. {{Inf3.55-57}}
@note neutrals
All those people, and not one of them had ever made up his mind. They were going to see how things turned out.
? You see a face that you know. You see who it is, and you know what he turned down.
+ Tell Virgil his name. {F}
  virgil: I shouldn't. He'd be so pleased to be mentioned.
  = I knew one of them, and I didn't write his name down. People have been guessing ever since, and I hope it annoys him.
+ Say nothing. {S rec}
  @foot guarda
  virgil*: The world doesn't let any report of them last. Mercy and justice both disdain them. Let's not talk about them. Look, and go on. {{Inf3.49-51}}
  = I saw and knew the shade of the man who made the great refusal, out of cowardice. That's all I'll say.
+ Wonder whether you'd have been one of them. {C}
  You were, very nearly. You were in that wood for years, and you couldn't have said which side you were on.
  = I looked for my own face in that crowd. I was afraid that I'd find it.
.
@bg charon
@amb waves
Then a river, wide and black and slow, and a crowd on the bank of it. They're pushing. You ask Virgil what makes them so keen to get across, and he says that you'll find out when you get there, and you think that you've talked too much, and look at your feet all the way to the water.
And there's a boat coming, and an old man in it, with hair so old that it has gone white, and wheels of flame round his eyes.
charon*: Woe to you, wicked souls! Don't ever hope to see the sky! I've come to take you to the other side, into the eternal dark, into heat, and into ice. {{Inf3.84-87}}
charon: And you there. You, the live one. Get away from these. They're dead.
You don't move. He looks you over from the head down. You aren't the kind of cargo that he's used to.
charon*: You'll come to the shore by another way, and other harbours. You need a lighter boat than mine. {{Inf3.91-93}}
virgil*: Charon, don't upset yourself. It's wanted, in the place where what is wanted can be done. Don't ask any more. {{Inf3.94-96}}
And that shuts those woolly jaws. You'll hear Virgil use the same sentence again further down. It's extremely effective, and you've often wished that you could say it to customs officers.
@note charon
But the others have heard what he said. They've gone white, and their teeth are chattering. They curse God, and their parents, and the whole human race, and the place, and the time, and the seed that they came from.
you*: As the leaves come away in autumn, one after another, until the branch sees everything it wore lying on the ground, that's how the bad seed of Adam throws itself off that shore, one by one. {{Inf3.112-116}}
Charon hits the slow ones with his oar. There aren't many slow ones. They come at a sign from him, like a hawk when it's whistled for, and before they've got to the other side there's a new crowd on this one.
virgil*: They're quick to cross the river. The justice of God spurs them on, so that their fear turns into longing. {{Inf3.124-126}}
Nobody's pushing them. That's the thing you'll have to remember, all the way down. Nobody is pushing anybody.
? You're standing on the same bank.
+ Ask him why the old man didn't want you. {S}
  virgil*: No good soul ever crosses here. So if he's complaining about you, you can see now what that means. {{Inf3.127-129}}
  = I have had compliments from cardinals. That one was from Charon, and he shouted it, and I've never had a better.
+ Look for somebody you know. {C}
  You can see the back of a neck that you used to sit behind in church. You don't call out. He's got a place near the front.
  = There was a man I knew, getting into the boat. He'd always hated to be late.
+ Try to count them. {F}
  You get as far as four hundred, and they're still coming down the bank.
  = I tried to count them. I'm a man who likes to know the number of a thing. It was the first time that a number ever frightened me.
.
@fx shake
Then all that dark country gives such a shake that you still sweat when you think of it. The ground lets out a wind, and the wind flashes red, and it knocks the senses out of you.
you*: And I fell, like a man who's been taken by sleep. {{Inf3.136}}
@fx black
@hide all
@ch c3|III|The castle with seven walls|Inferno 4. The first circle
@at limbo
@fx black
@sfx boom
@bg limbo
@mus limbo
@amb off
It's thunder that wakes you. You get up, like somebody who's been shaken by the shoulder, and look about to see where you are.
You're on the edge of the pit. You're on the other side of the river, too, and you never do find out how. It's so deep, and so full of mist, that when you look straight down there's nothing there to look at.
virgil*: Now let's go down into the blind world. I'll be first, and you'll be second. {{Inf4.13-15}}
But he has gone as white as paper.
you: How can I come, if you're afraid? You're the one who's supposed to be cheering me up.
virgil*: It's the pain of the people down here that paints my face with pity, and you're taking it for fear. {{Inf4.19-21}}
He isn't afraid. This is where he lives.
you*: There was no crying here, as far as I could hear, only sighing, and it made the eternal air tremble. {{Inf4.25-27}}
It's a sadness without any pain in it. There are great crowds of them, men and women, and very small children. Nobody's hurting them. Nobody's doing anything to them at all.
?# limbo|First circle|Nobody's hurting them. So what did they do?
+ Doubting
  You look again, and it doesn't fit. You can't see anything that does.
+ Giving way to sadness
  You look again, and it doesn't fit. You can't see anything that does.
+ Nothing {ok}
  You look for something else, and there isn't anything.
+ Idleness
  You look again, and it doesn't fit. You can't see anything that does.
.
virgil: You haven't asked me who they are. I want you to know, before you go any further, that they didn't sin. If they did good, it isn't enough, because they weren't baptised. Some of them came too soon. I'm one of those.
virgil*: That's what's wrong with us, and nothing else. We're lost, and all that we suffer is this: we live in longing, without hope. {{Inf4.40-42}}
@note limbo
A great grief takes hold of your heart. You know some of the people who are hanging in that place, and they were worth more than you are.
? He says it quite steadily. What do you do with that?
+ "Did anybody ever get out?" {S rec}
  He understands what you're really asking.
  virgil*: I was new here when I saw somebody powerful come, crowned with the sign of victory. {{Inf4.52-54}}
  virgil*: He took out our first father, and Abel, and Noah, and Moses. He took Abraham, and King David, and Israel with his father and his sons, and Rachel, whom he did so much for. And many others, and he made them blessed. {{Inf4.55-61}}
  He'd been dead for about fifty years. He doesn't say that he watched them go past. He doesn't have to.
+ Say nothing, and stay close to him. {C}
  You walk on through the thick wood of spirits. He doesn't need you to say anything. It's the first time you've been any use to him.
  = He told me what was wrong with him in one line, and he never mentioned it again unless I asked.
+ "But that isn't fair." {F}
  virgil: Keep hold of that. There's somebody a long way up who'll answer it. It won't be me.
  = I asked him if it was fair. I went on asking, for thirty cantos and up through six heavens, until something with wings told me to be quiet.
.
@bg poets
There's a light ahead, with the dark bent back all round it, like the space that a candle makes. Somebody calls out from it.
homer*: Give honour to the great poet. His shade had gone away, and it's coming back. {{Inf4.80-81}}
Four tall shadows are coming to meet you. They look neither sad nor glad. They look as people do in portraits.
virgil*: Look at the one with the sword in his hand, who comes in front of the other three like a lord. That's Homer, the greatest of the poets. {{Inf4.86-88}}
virgil: After him there's Horace, the satirist. Ovid's the third one, and the last is Lucan. They like to make a fuss of me, and they're quite right to. It isn't for me, it's for the name.
He says it modestly, and he stands a little straighter all the same.
They talk among themselves for a bit. Then they turn round and beckon to you.
you*: And they did me a greater honour still. They made me one of their company, so that I was sixth among all that wisdom. {{Inf4.100-102}}
@note sixth
? Sixth! You, and Homer, and Virgil. How do you take it?
+ With perfect calm. {F}
  You walk along with them as if this happened to you every week. Virgil is smiling at something in the distance.
  = I was sixth. I have put it in the poem, so that nobody can say I didn't notice.
+ You'd like your mother to have seen it. {C}
  She died when you were small. You think of her all the same.
  = There were five of them and me, and I looked round for somebody to tell.
+ You notice that none of the others is going any further. {S}
  They'll walk with you as far as the light, and there they'll stop.
  = They were the best company I have ever been in, and I wouldn't have stayed for anything.
.
you*: So we went on as far as the light, talking of things that it's right to be silent about here, as it was right to speak of them there. {{Inf4.103-105}}
antonia: Oh, no. No, you can't do that. What did you talk about?
@dante old
you: Antonia.
antonia: You were with Homer! What did he say?
you: It was shop. You'd have been bored.
@dante pilgrim
She'll go on asking, till the day you die. She has never got it out of you, and nor has anybody else.
@bg limbo
you*: We came to the foot of a noble castle, with high walls round it seven times, and a lovely little stream to guard it. {{Inf4.106-108}}
You walk across the stream as if it were solid ground. You go in through seven gates, with those wise men, and you come out into a meadow. In the middle of Hell! It's as green as an April in Tuscany.
There are people there with slow, serious eyes. They don't say much, and when they do, their voices are soft. You all go up on a bit of high ground, in the open, where it's bright, and Virgil points them out to you.
There's Electra, with a crowd round her, and Hector, and Aeneas. There's Caesar, in armour, with eyes like a hawk's. There's Lucretia, and there's the Brutus who drove out the kings, and not the other one. And off on his own, by himself, there's Saladin.
You're proud, even now, just to have seen them. It goes to your head.
you*: And when I raised my eyes a little higher, I saw the master of those who know, sitting among his family of philosophers. They all look at him, and they all do him honour. {{Inf4.130-133}}
He means Aristotle. He doesn't bother to say so. Socrates and Plato are standing nearest. After that you lose count. There's Euclid with his circles, and Ptolemy, and all the great doctors, and Averroes, who wrote the commentary.
? It's the best university there ever was, and they've got for ever.
+ It's what you'd have asked for, once. {F}
  = If you had shown me that meadow when I was twenty-five, I'd have said, that's Heaven, and I'd have sat down on the grass. It took me a while to see what wasn't there.
+ None of them is laughing. {C}
  = They had everything that a good mind can get for itself. They talked very quietly, like people in a house where somebody's ill.
+ It's a very fine castle, with seven walls, and no stairs up. {S}
  = They know that there's something else. That's the whole of it. They can work it out, better than I can, and nobody has told them that they can have it.
.
The company of six gets down to two. The others stay where they are. Horace lifts his hand.
Virgil doesn't look back. He takes you another way, out of the quiet, into air that trembles.
you*: And I came to a place where there's nothing that shines. {{Inf4.151}}
@fx black
@hide all
@ch c4|IV|The wind|Inferno 5. The second circle
@at inf2
@bg minos
@mus hell
@amb crowd
Down a level. There's less room here, and more pain in it, enough to make people yelp.
you*: Minos stands there, horrible, and snarls. He looks into their sins as they come in. He judges them, and he sends them down according to how he winds himself. {{Inf5.4-6}}
He's the judge, and he hears confessions. It's the only kind that does nobody any good. The soul comes and stands in front of him, and tells him everything. They can't help it. And that connoisseur of sins sees which part of Hell it belongs in, and winds his tail round himself, and the number of turns is the number of the floor.
They speak, and they hear, and then they're gone, down. The queue's right out of the door. He goes through them like a clerk before a holiday, until he sees you, and then he stops with his tail in the air.
minos*: You there, coming to the house of pain! Watch how you come in, and who you trust. Don't be taken in by how wide the door is. {{Inf5.16-20}}
virgil: Must you shout as well? It's wanted, in the place where what is wanted can be done. Don't ask any more.
@note minos
@hide all
@bg wind
@amb wind
@mus storm
And now the sad notes begin to reach you. It's a place where every light is dumb, and it bellows like the sea in a storm, when the winds are fighting over it.
you*: The hurricane of Hell, which never rests, drags the spirits along with it. It whirls them, and beats them, and torments them. {{Inf5.31-33}}
When they come in front of the broken place in the rock they scream, and they curse the power of God.
?# inf2|Second circle|The storm never lets them rest, and they can't steer. What did they do?
+ Wrath
  virgil: No. It's lust. It's just like that from the inside, I'm told, only warmer.
+ Pride
  virgil: No. It's lust. It's just like that from the inside, I'm told, only warmer.
+ Despair
  virgil: No. It's lust. It's just like that from the inside, I'm told, only warmer.
+ Lust {ok}
  virgil: Lust. You didn't have to think about that one for long.
.
These are the people who let what they wanted carry off what they knew. Now they've got what they wanted. It carries them.
you*: And as the wings of the starlings carry them, in the cold time of year, in a big full flock, that's how that breath carries the wicked spirits, here, there, up, down. And no hope ever comforts them, not of rest, and not even of less pain. {{Inf5.40-45}}
And then a different lot, in one long line, like cranes when they go over at night, singing that sad song of theirs. You ask who they are, that the black air's whipping along like that.
virgil: The one in front was the empress of a great many languages. She was so given over to it that she made whatever you liked legal. That's Semiramis. And there's the one who killed herself for love, and broke her word to a dead man's ashes.
It's Dido. He knows her rather well. He made her say it all himself, and he goes on to the next one without telling you her name.
virgil: Cleopatra. Helen, look, that so many bad years went by for. The great Achilles. Paris. Tristan.
He points out more than a thousand of them, the ladies and the knights of long ago. It's like being shown round a library. You've read all of these. You've enjoyed them very much. You feel quite dizzy.
you*: Poet, I'd like to speak to those two, who are going along together, and seem so light on the wind. {{Inf5.73-75}}
virgil: Wait until they're closer. Then ask them, by the love that's driving them. They'll come.
@bg scheffer
you*: Like doves that longing calls home, with their wings raised and still, they come through the air to the nest they love. {{Inf5.82-84}}
francesca*: O gracious, kindly living creature, coming to visit us through the purple air! If the king of the universe were our friend, we'd pray to him to give you peace, since you're sorry for our twisted misfortune. {{Inf5.88-93}}
Nobody has spoken to you like that since the wood. She has beautiful manners. She says that you can talk, and she'll listen, as long as the wind keeps quiet for them, as it's doing now.
She comes from the shore, she says, where the Po goes down to the sea with all its followers, to have some peace. She's from Ravenna.
@note francesca
antonia: That was her father's house. I pass it on the way to the market.
@dante old
you: I know. My landlord's her nephew.
antonia: Does he mind?
you: He asked me to read it to him. He got up and looked out of the window for a bit.
@dante pilgrim
@foot amor
francesca*: Love, that soon takes hold in a noble heart, took hold of him, for the lovely body that was taken from me. The way of it still hurts. {{Inf5.100-102}}
francesca*: Love, that lets nobody who's loved off loving, took hold of me so strongly that, as you see, it hasn't let go. {{Inf5.103-105}}
francesca*: Love brought us to one death. {{Inf5.106}}
Love, love, love. Three times, at the head of the line, like a bell. It's very good. It ought to be. It's yours. It's the kind of thing you used to write, when you were young, and girls copied it out.
@note style
You bend your head, and you keep it bent for so long that Virgil asks you what you're thinking.
you*: Oh, how many sweet thoughts, and how much longing, brought them to that sad pass! {{Inf5.112-114}}
? She's waiting. The wind has dropped for her. What do you ask?
+ "Francesca, how did it begin?" {C rec fr=how}
  You know that you shouldn't ask. It isn't pity that asks that, or it isn't only pity.
+ "Whose fault was it?" {F fr=fault}
  She looks at you as if you'd used the wrong fork.
  francesca: Fault? I've just told you. It was love.
+ "I'm sorry." {S fr=sorry}
  francesca: You're kind. Everybody has always been so kind to us.
.
@bg reading
@mus francesca
@amb off
@foot dolore
francesca*: There's no greater sorrow than to remember a happy time when you're wretched. Your teacher knows that. {{Inf5.121-123}}
Virgil looks at the ground.
francesca: But if you've such a wish to know the first root of our love, I'll do it as somebody does who weeps and tells.
francesca*: We were reading one day, for pleasure, about Lancelot, and how love took hold of him. We were alone, and we suspected nothing. {{Inf5.127-129}}
It was summer, you suppose. It was after lunch. She says that the book made them look up at one another, more than once, and that the colour went out of their faces. But it was only one place in it that beat them.
There was a husband somewhere, you remember. He was the brother of the man she's with, in fact. She hasn't mentioned that.
@foot galeotto
francesca*: When we read how that longed-for smile was kissed by such a lover, he, who will never be parted from me, kissed me on the mouth, and he was trembling all over. {{Inf5.133-136}}
francesca*: That book was the go-between, and so was the man who wrote it. We didn't read any further that day. {{Inf5.137-138}}
@bg scheffer
@amb wind
@mus storm
And all the time that she's been talking, he's been crying. He hasn't said one word. She hasn't told you what he's called.
@note paolo
? You're a man who writes books about love.
+ Weep for them. {C rec}
  you*: I fainted out of pity, as if I were dying, and I fell as a dead body falls. {{Inf5.140-142}}
+ Think about what else they'd have found, if they'd read to the end of the book. {F}
  It comes out badly. The Round Table's broken, and the king's killed, and she goes into a convent, and he goes into a hermitage. They were four pages from being warned.
  = They stopped at the kiss. I wanted to stop there too. That's what frightened me, and I went down like a tree.
+ Wonder how many people have read yours. {S}
  Somewhere in Tuscany, two people are sitting very close together with a poem of yours between them. The floor seems to be coming up.
  = I never thought to ask what they were for, all those songs. I had only asked if they were good.
.
@fx black
@hide all
@ch c5|V|The dog and the money|Inferno 6 and 7. The third and fourth circles
@at inf3
@bg cerberus
@amb rain
@mus hell
When you come to, it's raining. It has always been raining here. It's a cold, heavy, filthy rain, with hail in it, and grey snow, and it never gets any better or any worse, and the ground stinks of it. And somebody has let the dog out.
you*: Cerberus, a cruel and monstrous beast, barks like a dog, with three throats, over the people who are sunk there. He has red eyes, and a greasy black beard, and a big belly, and claws on his hands. {{Inf6.13-17}}
He's scratching them, and skinning them, and pulling them to bits. And they howl like dogs themselves, and turn over, and turn over again, trying to shelter one side of themselves with the other.
@sfx boom
Then he sees you. All three mouths come open at once. There isn't a muscle on him that's keeping still.
?! Get past the dog.
+ Run. => He has six eyes, and he's chained to nothing at all.
  There's nowhere to run to but mud. You get about a yard.
+ Speak to him in Latin. => Virgil winces.
  It was good Latin, too. The dog has heard better.
+ Look at Virgil. => Virgil is looking at the ground, and pushing up his sleeves.
  You've never seen him look so practical.
.
you*: And my leader opened out his hands, and took up the earth, and threw it in fistfuls into those greedy pipes. {{Inf6.25-27}}
It's mud. The greatest poet in the world has given the dog of Hell two handfuls of mud. And it works! He bolts it, and he goes as quiet as any dog does with its head in the bowl.
In the Aeneid it was honey cake. You don't mention it. You suppose that he was younger then, and had more time to cook.
@bg rain
?# inf3|Third circle|They're lying in it like pigs in a yard, and the dog's the only one who's getting anything to eat. What did they do?
+ Sloth
  virgil: Gluttony. All those good dinners, and this is what's left.
+ Gluttony {ok}
  virgil: Gluttony. They could never leave the table, and look what they've been served.
+ Cruelty
  virgil: Gluttony. All those good dinners, and this is what's left.
+ Envy
  virgil: Gluttony. All those good dinners, and this is what's left.
.
You walk across the people. There isn't any other way to go. You put your feet down on their emptiness, that looks as if it were somebody. And one of them sits up.
ciacco*: O you who are being led through this Hell, see if you know me. You were made before I was unmade. {{Inf6.40-42}}
you: You've changed so much that I don't think I've ever seen you. Tell me who you are, in such a miserable place. If there are worse punishments, there can't be a nastier one.
ciacco*: Your city, that's so full of envy that the sack is spilling over, had me in it, when life was sweet. You people used to call me Ciacco. For the sin of the gullet, you see, I'm battered by the rain. {{Inf6.49-54}}
It's what they'd call a pig. He used to turn up at all the best dinners in Florence, and he was so funny that nobody ever remembered to ask who'd invited him. You could cry.
You ask him about Florence, and he isn't funny at all. There'll be blood, he says. One party will throw out the other, and then it'll be the other way round, before the sun's been round three times.
You put that away at the back of your mind. You'll know what it meant in about two years.
ciacco*: Pride, envy and greed are the three sparks that have set those hearts on fire. {{Inf6.74-75}}
You ask him about the great men of your grandfather's time. Farinata, and Tegghiaio, who were so fine. Rusticucci. The ones who set their minds on doing good. Are they in Heaven?
ciacco: They're with the blackest souls there are. Go down far enough, and you'll be able to see them.
ciacco*: But when you're back in the sweet world, please, bring me into people's minds. {{Inf6.88-89}}
@note ciacco
@carry ciacco
? The sweet world. He's got mud in his mouth, and that's what he calls it.
+ "I'll put you in." {C}
  He looks at you a little longer. Then his eyes go crooked, and his head drops, and he falls down with the other blind ones.
  = A man asked me out of the mud to say that he had been there, so I say it. Ciacco. He made people laugh.
+ "What did you do that anybody would remember?" {F}
  ciacco: I was good company.
  He means it. You think it over, and you find that it's true.
  = He'd been good company. It wasn't enough, but I've known bishops who couldn't say as much.
+ "Will it help you?" {S}
  ciacco: No.
  He asks for it anyway. It's the first thing that you'll be asked for, and not the last.
  = Down there it does them no good to be remembered. They want it more than anything. I've thought about that a good deal, for a man who wants to be read.
.
virgil: He won't get up again now until the angel blows the trumpet. Then they'll all have their bodies back.
you: Will it hurt them more, then, or less?
virgil: Go back to your Aristotle. The more perfect a thing is, the more it feels, both ways.
@hide all
@fx black
@at inf4
@bg plutus
@amb fire
@mus fortune
At the place where you go down, there's something in the road, swollen up, with a voice like a hen.
plutus*: Pape Satàn, pape Satàn, aleppe! {{Inf7.1}}
@note plutus
you: What did he say?
Virgil, who knew everything, says kindly that you're not to let your fear do you any harm. He doesn't say what it means. You've since come to think that he didn't know.
virgil*: Be quiet, damned wolf! Use up your rage on your own insides. {{Inf7.8-9}}
And down he goes in a heap, like the sails when the mast snaps. He was the god of money, and he was mostly wind.
Below him it's more crowded than anywhere you've been yet. There are two mobs of them, one from each side, howling, and shoving great weights along with their chests. They meet in the middle with a crash.
?# inf4|Fourth circle|Two mobs, pushing opposite ways. They can't stand the sight of each other, and they're all in for the same thing. What is it?
+ Greed, and waste {ok}
  virgil: Both ends of it. One lot couldn't open their hands, and the other lot couldn't shut them.
+ Wrath
  virgil: Money. One lot couldn't open their hands, and the other lot couldn't shut them.
+ Treachery
  virgil: Money. One lot couldn't open their hands, and the other lot couldn't shut them.
+ Envy
  virgil: Money. One lot couldn't open their hands, and the other lot couldn't shut them.
.
you*: And they shout, "Why do you hoard?" and "Why do you throw it away?" {{Inf7.30}}
@fx shake
And then they turn round, every one, and push the thing all the way back round the half circle to the other side, and crash again. It's like the sea at Messina, where the waves break on one another. They'll be at it for ever.
you: Some of these ought to be people I know, surely. And were they all priests, the ones on the left, with the shaved heads?
virgil: Popes, and cardinals. It gets into them worse than anybody.
But you can't make out one face. They didn't know anything about life when they had it, and now nobody can know anything about them. They've been rubbed smooth, like old coins.
virgil*: All the gold that there is under the moon, or that there ever was, couldn't give a rest to a single one of these tired souls. {{Inf7.64-66}}
@bg fortune
@amb off
you: Master, tell me something else. This Fortune that you mention. What is she, that she's got all the good things of the world in her claws like that?
virgil: Claws! Oh, you silly creatures. What a lot of ignorance you've got wrapped round you. Open your mouth, and I'll feed it to you.
virgil*: He whose wisdom goes beyond everything made the heavens, and gave them guides, so that the light's shared out evenly. And in the same way, for the splendours of the world, he appointed one to manage them. {{Inf7.73-78}}
virgil*: She moves the empty goods about, when it's time, from one people to another, and from one family to another, and no human cleverness can stop her. So one lot rules, and another lot fades, as she decides. And it's hidden, like a snake in the grass. {{Inf7.79-84}}
virgil*: And she's the one who gets nailed up, even by people who ought to thank her. But she's happy, and she doesn't hear it. She turns her wheel, with the other first creatures, and enjoys being blessed. {{Inf7.91-96}}
@note fortune
? You've been swearing at her for years, as one does.
+ "So she's an angel?" {F}
  virgil: Of a sort. She's got her work, like the ones who turn the stars.
  = I'd thought that she was blind, and spiteful, and had it in for me. It seems that she'd never heard of me, and was perfectly happy. I found that hard to forgive.
+ "And when it's my turn to go down?" {S}
  virgil: Then you'll go down. It's a wheel. What did you think that it did?
  = He told me on that ledge that it would all be taken away, and by whom, and that she'd mean no harm by it. I nodded. I had a house then.
+ "She sounds as if she's enjoying herself." {C}
  virgil: She's the only one down here who is, and she isn't down here.
  = I like to think of her, singing at her work, with the whole world shouting up at her. I've had a good deal from her both ways, and I ought to have said thank you for more of it.
.
@at inf5
@bg barque
@amb waves
@mus barque
The stars that were rising when you set out are going down now. You cross the ledge, past a spring that boils, and the water runs down black beside you into a marsh. It's called the Styx.
There are people in it, naked and muddy, and their faces are furious. They aren't only hitting each other with their hands. They're using their heads, and their chests, and their feet, and tearing pieces off one another with their teeth.
And there are bubbles coming up, wherever you look. There are more of them underneath.
?# inf5|Fifth circle|The ones on top are tearing one another to pieces, and the ones underneath are only making bubbles. What's the matter with them all?
+ Murder
  virgil: Temper. Some of them let it out, and some of them kept it in.
+ Cowardice
  virgil: Temper. Some of them let it out, and some of them kept it in.
+ Wrath, and sulking {ok}
  virgil: Some of them let it out, and some of them kept it in. It's the same temper.
+ Despair
  virgil: Temper. Some of them let it out, and some of them kept it in.
.
~~* We were sullen in the sweet air that the sun makes glad, because we had a sluggish smoke inside us. Now we're sullen in the black mud. {{Inf7.121-124}}
you*: They gurgle that hymn in their throats, because they can't get the words out whole. {{Inf7.125-126}}
? You've had mornings like that. You had about three years of them.
+ You remember what the sun was like, on some of those mornings. {C}
  = It was shining the whole time. That's what I can't get over. It was a beautiful spring, and I was sitting in it with a face like a boot.
+ You'd rather be one of the ones who hit people. {F}
  = I've been angry most of my life, and it has got me into trouble. But I never sank. I'll say that for it. You can't go to sleep in a bad temper as you can in a bad mood.
+ You listen until you've got all the words. {S}
  = It was a kind of psalm, with mud in it. I wrote it down as it came, bubbles and all.
.
You go round that filthy pond in a great curve, between the dry bank and the slime, with your eyes on the ones who are swallowing it. And you come at last to the foot of a tower.
@fx black
@hide all
@ch c6|VI|The city on fire|Inferno 8 and 9. The small hours of Holy Saturday
@at inf5
@bg barque
@mus barque
@amb waves
There are two small flames at the top of the tower, and a long way off, so far that you can hardly pick it out, somebody lights another one in answer.
you: What does that mean? Who did that?
virgil: Look at the water, if the mist lets you. You'll see what they're expecting.
you*: No bowstring ever sent an arrow running through the air as fast as I saw a little boat come over the water towards us then, with one man steering it. {{Inf8.13-17}}
It's Phlegyas, and he's shouting. He thinks that he's got you. When Virgil tells him that he hasn't, and that he's only wanted for the crossing, he looks like somebody who has found out that he's been cheated, and has to go on being polite.
Virgil steps down into the boat, and it doesn't stir. Then you step in, and it goes down in the water. You're the only thing here that weighs anything.
And halfway across that dead canal, something comes up in front of you, covered with mud.
argenti*: Who are you, coming here before your time? {{Inf8.33}}
you*: If I come, I'm not staying. But who are you, that have got so ugly? {{Inf8.34-35}}
argenti*: You can see that I'm one who weeps. {{Inf8.36}}
You know that voice. Filippo Argenti. He was a great big man, and rich, and he had a temper like a firework. He had his horse shod with silver, and he used to ride through people. When you were banished, his family got your goods.
@note argenti
? He puts both his hands on the edge of the boat.
+ "Stay there and weep, then. I know you, under all that." {F rec}
  you*: Weep, and mourn, and stay where you are, damned spirit. I know you, filthy as you are. {{Inf8.37-39}}
  He makes a grab for the boat. Virgil sees it coming, and shoves him off. "Get down there with the other dogs!"
+ Help Virgil push him off. {C}
  virgil: Get down there with the other dogs!
  He says it as if he'd been waiting for thirteen hundred years to say it to somebody.
+ "Master, before we leave the lake, I'd very much like to see him ducked." {S rec}
  virgil: You will be satisfied before we reach the shore. It's a proper thing to want.
.
Virgil puts his arms round your neck, and kisses your face.
virgil*: Indignant soul! Blessed is she who carried you! {{Inf8.44-45}}
virgil: He was full of himself, up there, and there isn't one good thing to remember him by. How many of them think that they're great kings now, and will lie here like pigs in the mud!
And then the muddy people get him. They come from every side, yelling, "Get Filippo Argenti!" and that raging Florentine turns round and starts biting himself.
You still thank God for it. You've never been quite comfortable about how much.
? Nobody has blessed you like that for a long time. You fainted with pity three circles ago, and he said nothing. Now you've been angry, and he kisses you.
+ There's an anger that's on the right side. {F}
  = I learned it backwards. I wept in the wrong place, and I was angry in the right one, and I couldn't have told you why.
+ It frightens you a little. {C}
  = It was good to be angry with somebody who deserved it. I've had to watch myself with that, ever since. I have a long list.
+ You're only glad that he's pleased. {S}
  = I'd have done anything for him, down there. I was like a boy at school.
.
@hide all
@at dis
@bg dis
@amb fire
@mus hell
Now there's a new sound of grief, and a glow. There's a city ahead, down in the valley, and its mosques, you think, are red, as if they'd come out of the fire that minute. The walls might be iron. It's called Dis. Everything up to here has been weakness. This is where Hell means it.
You go round it a long way in the deep moats before Phlegyas shouts at you to get out.
On top of the gates there are more than a thousand who rained down from Heaven, once. They want to know who this is, that goes about in the kingdom of the dead without having died.
Virgil makes a sign that he'd like a quiet word with them. They let him come up. But by himself, they say. And that other one can go back the way he came, if he knows it.
? Think, reader! You're standing outside the city of Hell, and they've just told you to walk home.
+ "If we can't go on, let's go back, quickly, together." {S rec}
  virgil: Nobody can stop us. Look who has granted it. Wait for me here, and feed your tired spirit on good hope. I won't leave you in the world below.
  So he goes, your sweet father, and leaves you there, with yes and no fighting in your head.
+ "You've saved me seven times over. Don't leave me now." {C rec}
  virgil: I won't leave you in the world below.
  And he goes, your sweet father, and leaves you there. You don't know if you believe him. You watch his back.
+ Say nothing. Look as if you didn't mind. {F}
  He isn't taken in for a moment. He touches your shoulder as he goes by.
.
You can't hear what he says to them. It doesn't take long.
@fx shake
you*: Our enemies shut the gates in my master's face, and he was left outside, and came back to me with slow steps. {{Inf8.115-117}}
He's got his eyes on the ground, and all the confidence has been shaved off his eyebrows. He's saying something between sighs. "Look who's keeping me out of the house of pain!"
You've never seen that before. He always knows what to say.
virgil*: We're bound to win this fight. Unless... No. Such help was offered us. Oh, but he's taking a long time to come. {{Inf9.7-9}}
You see quite well how he has covered up the beginning with the end. You've done it yourself, talking to creditors.
? That word, "unless". You both heard it.
+ "Has anybody from where you live ever been this far down?" {F rec}
  It's a tactful way of asking whether he knows the road.
  virgil: It doesn't happen often. But I have. A witch sent me, once, to fetch somebody out of the place where Judas is. I hadn't been dead very long. So I know the way well, and you needn't worry.
  He's worried.
+ Pretend that you didn't notice. {C}
  He pretends that he doesn't notice you pretending. It gets you both through about a minute.
+ "Who was it that offered?" {S}
  He only shakes his head. He's listening for something.
.
@bg medusa
He goes on talking. You don't hear what he says, because your eye has gone up to the top of the red-hot tower.
Three women have stood up there all at once, stained with blood. They've got green water-snakes round their waists, and for hair they've got little snakes, and vipers. It's the Furies. He tells you their names, and then he stops talking.
@mus furies
They're tearing their own chests with their nails, and hitting themselves with their hands, and screaming so loudly that you press up against him.
~~* Let Medusa come! We'll turn him into stone. {{Inf9.52}}
virgil*: Turn round, and keep your eyes shut. If the Gorgon shows herself, and you see her, there'd be no going back up. {{Inf9.55-57}}
And he doesn't trust you to do it. He turns you round himself, and puts his own hands over your hands, over your eyes.
you*: You who have sound minds, look at the teaching that's hidden under the veil of these strange verses. {{Inf9.61-63}}
@note medusa
? People write to you about that line. What was under the veil?
+ That there are things you mustn't look at, if you mean to go on. {F}
  = There's a despair that turns you to stone. You don't argue with it. You put your hands over your eyes and wait for help.
+ That his hands were over yours. {C}
  = What I remember is how cold they were. He had no more warmth in him than a stone, and he had put himself between me and that.
+ That reason had come to the end, and there was nothing to do but wait. {S}
  = He knew everything there was to know, and the gate was shut. I hadn't thought that could happen.
.
@bg messenger
@mus messenger
@amb wind
And then there's a noise coming over the filthy water, a crash full of terror, that makes both the shores shake. It's like a wind when it hits a wood, and breaks the branches, and throws them down, and goes on in its pride with the dust in front of it, and the animals run, and the shepherds run.
He takes his hands off your eyes.
virgil: Now look. Over there, across that old scum, where the smoke's worst.
you*: As the frogs in front of their enemy the snake all scatter through the water, until each one's squatting on the bottom, I saw more than a thousand ruined souls run from one who was walking over the Styx with dry feet. {{Inf9.76-81}}
He keeps moving his left hand in front of his face, to push away the thick air. It's the only thing here that seems to bother him.
You turn round to Virgil, and he makes a sign. Keep quiet. Bow.
He comes up to the gate, and touches it with a little stick, and it opens. That's all. There's nothing holding it.
~* You who were thrown out of Heaven, you despised people, where does all this arrogance come from? {{Inf9.91-93}}
~ Why do you kick against a will that can't be cut short? It has only ever made it worse for you. Remember what happened to your dog. He still hasn't got any hair on his chin.
And he turns round, and goes back along that filthy road, and he doesn't say a word to you. He looks like somebody who has something else on his mind, and it isn't whoever happens to be standing there.
@note messenger
? You'd had a speech of thanks half ready.
+ You wish that he'd looked at you. {C}
  = He'd come all that way, and opened it, and he didn't stop. I felt as you do when the doctor has saved your life and is thinking about his next patient.
+ You'd forgotten that anybody could be that clean. {F}
  = After two days of that place I'd begun to think that dirt was what things were made of. And then someone walked across the top of it, holding his nose.
+ It was open the whole time, then. {S}
  = It only wanted touching. All that iron, and all that yelling, and there was never anything behind it but noise.
.
Virgil doesn't say anything for a while. Then he picks up his robe, out of the wet, and you both walk in.
@fx black
@hide all
@ch c7|VII|The tombs|Inferno 9 to 11. The sixth circle, before dawn on Holy Saturday
@at inf6
@bg tombs
@amb fire
@mus farinata
Nobody stops you. Inside the walls it's a great plain, and it's a graveyard, like the old one outside Arles, where the ground's all bumps. Only here the lids are off, and there's a fire in every tomb, and such groans are coming out of them that you can tell they're lived in.
?# inf6|Sixth circle|Every tomb's open, and there's a fire in it, and somebody's awake in there. What did they do?
+ Murder
  Virgil shakes his head. You ought to have known, he says, coming from where you do.
+ Robbing graves
  Virgil shakes his head. You ought to have known, he says, coming from where you do.
+ Burning towns
  Virgil shakes his head. You ought to have known, he says, coming from where you do.
+ Heresy {ok}
  You've said it before he can.
.
virgil: These are the heretics, and everybody who followed them. There are a lot more in there than you'd think. They're buried like with like, and some are hotter than others.
He takes you to the right, for once, along a secret path between the wall and the tombs. You'd like to know if you're allowed to see anybody.
virgil: On this side it's Epicurus, and all his friends, who say that the soul dies with the body. They'll shut the lids for good on the last day. You'll soon have your answer. And you'll have it about that other thing as well, that you're not telling me.
He always knows when there's something you're not telling him. You're explaining that you only wanted to talk less, as he'd asked you to, when one of the tombs speaks.
farinata*: Tuscan! You who go through the city of fire, alive, and speaking so decently. Be good enough to stop. {{Inf10.22-24}}
farinata*: I can tell from your speech that you were born in that noble country that I was, perhaps, too hard on. {{Inf10.25-27}}
You've jumped behind Virgil.
virgil: What are you doing? Turn round! It's Farinata, and he's standing up. You can see all of him from the waist.
you*: I already had my eyes fixed on his. And he was drawing himself up, chest and brow, as if he had a great contempt for Hell. {{Inf10.34-36}}
@note farinata
Virgil has to push you towards him, in between the graves. "Mind how you talk," he says. When you get to the foot of the tomb, Farinata looks at you for a bit, as you'd look at something that had been delivered to the wrong house.
farinata*: Who were your ancestors? {{Inf10.42}}
You're glad to oblige him. You leave nothing out. He raises his eyebrows, just a little.
farinata*: They were fierce enemies of mine, and of my family and my party. I had to scatter them twice. {{Inf10.46-48}}
? You're standing in Hell. It's a silly place for it.
+ "They came back both times." {S rec}
  you*: If they were driven out, they came back from every side, both times. Yours never learned that art. {{Inf10.49-51}}
  There. That's one to you. You feel splendid.
+ "That was forty years ago." {C}
  farinata: Was it? You'd know. We don't see what's near.
  And he goes straight on with it, as if you hadn't spoken. For him it's always the day after.
+ "Does it matter which of us won?" {F}
  farinata: It's the only thing that does.
  You think that he's going to say more. He's thinking about a river that ran red.
.
Another head comes up beside him, just as far as the chin. He must have got up on his knees. He looks all round you, as if there ought to be somebody else, and when he has quite finished hoping, he starts to cry.
cavalcante*: If you go through this blind prison because you're so clever, where's my son? And why isn't he with you? {{Inf10.58-60}}
It's Cavalcante. His son is Guido, who's your best friend, and a better poet than most.
you*: I don't come by myself. He's waiting over there who leads me. Your Guido had no use for that, perhaps. {{Inf10.61-63}}
cavalcante*: How did you say it? "Had"? Isn't he alive? Doesn't the sweet light strike his eyes any more? {{Inf10.67-69}}
@note cavalcanti
? It was only a tense. Guido is alive. He's in Florence, at home, tonight.
+ Hesitate. {F rec}
  You were wondering how it is that they can see the future, and don't know this. It takes you a moment. And he sees you take it.
  He falls back flat, and he doesn't come up again.
+ "He's alive! He's alive!" {C}
  But he went at the word "had". He's down there with his face in the fire, and you're shouting at the lid.
  = I called it down into the tomb, and I don't know that he heard. In August of that year Guido died, and I had signed the order that sent him to the place where he caught it.
+ Look at Farinata for help. {S}
  He hasn't moved. His neighbour has just been told that his son's dead, and it happens to be his own son-in-law, and he's waiting to go on with what he was saying.
.
farinata*: And if they've learned that art badly, it hurts me more than this bed. But the moon won't have filled fifty times before you know how heavy that art is. {{Inf10.77-81}}
The art of going home. He's telling you that you'll be banished. You don't take it in. You think that he's still talking about politics.
farinata: And tell me why those people of yours are so savage to mine, in every law they make?
you: It's what happened at Montaperti. It turned the river Arbia red.
He sighs at that, and shakes his head.
farinata*: I wasn't by myself in that. But I was by myself when everybody there agreed to wipe Florence off the face of the earth. I was the one who stood up for her, with my face uncovered. {{Inf10.89-93}}
? It's true, too. You owe him the street that you were born in.
+ "Then I hope that your children will have some peace." {C rec}
  You find that you mean it.
  = He saved my city, and he's in Hell, and both of those are so. I used to think that you had to choose.
+ "Why can you see so far, and not see what's happening today?" {F rec}
  farinata: We're like somebody with bad eyes. We see the things that are a long way off. When they come close, we're blind. So when the door of the future's shut, all that we know will be dead.
  = They can see everything except now. I've known old men like that, and I expect that I'll be one.
+ "Then why are you here?" {S}
  farinata: There are more than a thousand of us in this one. The second Frederick's in here, and the Cardinal. I won't talk about the rest.
  = He'd stood up for a city, and he'd never stood up for his own soul. He didn't think he had one. He's still standing.
.
you: That man who fell down. Tell him that his son's with the living. I was only thinking.
farinata: I will.
You believe him. He was that sort of man.
@note foresee
Virgil's calling you. You go back to him with those words about the moon going round in your head, and he asks you what's the matter.
virgil: Remember what you heard. When you're standing in front of her, whose lovely eyes see everything, you'll be told all about the road of your life.
@hide all
@bg tombs
@amb off
@mus virgil
You turn off to the left, and come to the edge. And the smell that comes up out of the pit is so awful that you both get down behind a big tomb. It has a pope in it.
virgil*: We'd better go down slowly, so that our noses get used to it. After that we won't mind. {{Inf11.10-12}}
you: Then find something to do, so that the time isn't wasted.
He was going to. He's a born teacher, and he sits with his back against the Pope and gives you the whole plan of the place, as you might explain a house to a lodger.
virgil: There are three smaller circles below us. First the violent. That's in three rings, because you can be violent to your neighbour, or to yourself, or to God. Then the liars, because lying's worse. An animal can bite. It takes a man to cheat.
virgil: And right at the bottom, in the smallest circle, on the point where the universe sits, there's everybody who cheated somebody that trusted him.
you: And the ones in the wind, and the rain, and the marsh? Why aren't they inside the city, if God's angry with them?
virgil: What's got into you? Think of your Aristotle. They were weak. It isn't the same as wicked. It offends God less.
? You like this. You could sit behind a pope all night, being told things.
+ "You're like the sun, to eyes that aren't well." {C rec}
  you*: You make me so happy when you clear things up that it's as nice to be in doubt as it is to know. {{Inf11.91-93}}
  He's delighted. He tries not to be.
+ "What's so bad about lending money?" {F rec}
  virgil: God made nature, and nature does things by art. And your art follows nature, as a pupil does his teacher. So you might say that your art's God's grandchild. And the moneylender turns his nose up at both.
  = He told me that art was the grandchild of God. I've thought of it, some nights, when a line wouldn't come. It's a good family to belong to.
+ "How many of them are there?" {S}
  virgil: More than there's room for. And yet there's always room.
.
@note plan
virgil: But come on. The Fishes are wriggling up over the horizon, and the Plough's right over where the north-west wind comes from. And the way down's a good bit further along.
He can't see the sky any more than you can. He just knows.
@fx black
@hide all
@ch c8|VIII|Blood and thorns|Inferno 12 to 17. The seventh circle, Holy Saturday, dawn
@at inf7
@bg minotaur
@mus centaurs
@amb wind
The place where you climb down is all smashed, like the side of a mountain after a landslide. And lying across the top of it there's the disgrace of Crete.
you*: And when he saw us he bit himself, like somebody whom anger is breaking up inside. {{Inf12.14-15}}
virgil: Did you think that it was the Duke of Athens again, who killed you in the world above? Get out of the way, beast. This one didn't have any help from your sister.
you*: As a bull breaks loose at the moment when it has had the death blow, and can't walk, but staggers about here and there, I saw the Minotaur do that. {{Inf12.22-25}}
virgil*: Run for the gap! While he's in a rage, it's a good time to go down. {{Inf12.26-27}}
You go down over the loose stones, and they shift under your feet. They aren't used to the weight.
You're thinking about that, and Virgil sees you. This wasn't broken, he says, the last time he was here. But one day, a little before that great Lord came and took the best people out of Limbo, the whole pit shook from top to bottom. He'd thought that the universe had felt love.
You know what day it was. You don't think that he does, or not quite.
@bg centaurs
?# inf7a|Seventh circle, first ring|There's a wide ditch down there, bent like a bow. It's red, and it's steaming, and there are people in it, some up to the eyebrows, and some up to the ankles. He told you that there were three rings for the violent. Which is this?
+ Violence against themselves
  virgil: Look at the colour of it. It's other people's.
+ Violence against God
  virgil: Look at the colour of it. It's other people's.
+ Violence against other people {ok}
  virgil: And they're in it as deep as they spilled it.
+ Violence in a good cause
  virgil: Look at the colour of it. It's other people's.
.
virgil*: Now look down there. We're coming to the river of blood, and everybody's boiling in it who has done harm to other people by violence. {{Inf12.46-48}}
you*: O blind greed, O crazy anger, that spurs us on so hard in this short life, and in the eternal one gives us such a bath! {{Inf12.49-51}}
And galloping along the edge there are centaurs, thousands of them, with bows and arrows, as they used to go hunting. They shoot anybody who comes up out of the blood further than he's allowed to.
Three of them have seen you. They've got their arrows out.
virgil: We'll give our answer to Chiron, when we get there. You always were in too much of a hurry.
And he nudges you, and tells you who they are. That one's Nessus, who died for the lovely Deianira, and got his own back. The one in the middle, looking at his chest, is the great Chiron, who brought up Achilles.
you*: Chiron took an arrow, and with the notch of it he combed his beard back behind his jaws. And when he'd uncovered his big mouth, he said to the others, "Have you noticed that the one behind moves what he touches? The feet of the dead don't do that." {{Inf12.77-82}}
@note centaurs
? They're all looking at your feet.
+ Stand still. {S}
  A pebble rolls away from under your heel, and goes on down the slope by itself, for much too long.
  = I never felt so heavy in my life as when Chiron noticed that I weighed something.
+ Bow to him. He taught Achilles. {C}
  He puts his head on one side. It's a long time since anybody bowed to him.
  = He was a schoolmaster. He'd taught half the heroes in the world, and there he was with a bow, looking after murderers. I bowed.
+ Let Virgil do it. {F rec}
  Virgil's already standing right up against his chest, where the man joins on to the horse. "He's alive, yes," he says. "I've got to show him round. It isn't for fun."
.
So Chiron lends you Nessus, to show you the place to cross. You go along by that red boil with your trusty guide, and the boiled ones are shrieking. He points them out as he trots. The ones who are in it up to the eyebrows are the tyrants. There's Alexander, and Dionysius. There's Attila, who was the scourge of God.
The further you go, the shallower it gets, until it only cooks their feet. Then you're over, on his back, and he has turned round and gone, and you hadn't thanked him.
@hide all
@bg suicides
@amb wind
@mus pier
He isn't back at the river yet when you go into a wood that has no path in it. And you know about those.
you*: No green leaves, but black ones. No smooth branches, but knotted and twisted. No fruit, but poisoned thorns. {{Inf13.4-6}}
The Harpies nest in it. They've got wide wings, and people's faces, and claws, and feathers on their great bellies, and they sit up there in those peculiar trees and complain.
There's groaning on every side, and there isn't anybody. You stop. You're quite lost.
you*: I believe that he believed that I believed that all those voices were coming, in among the stumps, from people who were hiding from us. {{Inf13.25-27}}
virgil: If you break off a twig, you'll find that you're wrong about that.
? It's only a little one.
+ Break it. {F rec}
  You reach out your hand, and pick one small branch from a big thorn.
+ "Why?" {C}
  virgil: Because you won't believe me if I tell you.
  He's right. He put it in a poem of his own, once, and you'd read it, and you still thought that they were hiding. You break the twig.
+ Don't. {S}
  You step back, and your sleeve catches, and it breaks by itself.
.
pier*: Why are you tearing me? {{Inf13.33}}
It goes dark with blood.
pier*: Why do you break me? Haven't you any pity in you? We were men, and now we're stumps. Your hand ought to have been kinder if we'd been the souls of snakes. {{Inf13.35-39}}
you*: As a green log, that's burning at one end, drips at the other, and hisses with the wind that's coming out of it, words and blood came out of that splinter together. I let go of it, and stood there like a man who's afraid. {{Inf13.40-45}}
@note pier
?# inf7b|Seventh circle, second ring|They were men, and now they're trees, and they can only speak when they bleed. What did they do?
+ Violence against themselves {ok}
  virgil: Yes. Speak to him kindly.
+ Cutting down a holy wood
  virgil: No. It was themselves that they hurt. Speak to him kindly.
+ Killing their own kin
  virgil: No. It was themselves that they hurt. Speak to him kindly.
+ Swearing false oaths
  virgil: No. It was themselves that they hurt. Speak to him kindly.
.
virgil: I'm sorry. If he'd been able to believe what he'd read in my book, he wouldn't have done it. It hurts me too. But tell him who you were. He'll make it up to you, up there.
pier*: I'm the one who held both the keys of Frederick's heart, and turned them, locking and unlocking, so softly that I kept almost everybody else out of his secrets. {{Inf13.58-61}}
He was an emperor's minister. He was so loyal that he lost his sleep over it, and then his health. And envy, that whore who never takes her eyes off palaces, set everybody against him, and he was put in prison, and blinded.
pier*: And my mind, with a taste for scorn, thought it would escape scorn by dying, and made me, who was just, unjust against myself. {{Inf13.70-72}}
He was a poet too. You can tell. He's folding the words in on each other even now, like a man folding a letter.
pier*: By the new roots of this tree, I swear to you that I never broke faith with my lord. If either of you goes back to the world, lift up my name. It's still lying where envy knocked it down. {{Inf13.73-78}}
@carry pier
? You can't speak. Virgil says, "Ask him something. We haven't got long."
+ "I can't. I'm too sorry for him." {C rec}
  So Virgil asks for you. He does it very gently.
  = I couldn't ask him anything. I know what it is to be accused of taking money, by people who were taking it.
+ "I'll say that you were true to him." {F}
  The branch sighs. It might be the wind.
  = I say it now, for anybody who's listening. He never broke faith. He broke only himself, and he was the one who had no right to.
+ "And at the end, when we all get our bodies back?" {S rec}
  pier*: We'll go for ours, like the others. But we won't put them on. It isn't right to have what you threw away. {{Inf13.103-105}}
  They'll drag them here, he says, and hang them up in this sad wood, each on the thorn of the soul that hurt it.
.
@note suicides
@amb crowd
@sfx horn
You're still waiting to see if he'll say any more, when there's a crashing in the bushes like a boar hunt. Two men come running, naked and scratched to bits, breaking all the branches.
The one in front is shouting, "Now come, come on, death!" The other can't keep up, and he shouts, "Lano, your legs weren't so clever at the battle of Toppo!" And then he's out of breath, and he ties himself up in a knot with a bush, and hopes.
you*: Behind them the wood was full of black hounds, hungry, and running like greyhounds off the leash. {{Inf13.124-126}}
They used to throw away money by the houseful, for a bet, to see it burn. You look away. When you look back, there's the bush, bleeding, and wanting to know what it has done.
It's somebody from Florence. He doesn't give his name. He asks you to pick up his leaves for him, and put them round the bottom of the bush.
you*: And because the love of the place where I was born took hold of me, I gathered up the scattered leaves, and gave them back to him. {{Inf14.1-3}}
bush*: I made my own house into my gallows. {{Inf13.151}}
@hide all
@bg sand
@amb fire
@mus hell
After the wood there's a desert, and it's snowing fire.
you*: Over all the sand, falling slowly, it was raining down great flakes of fire, as snow comes down in the mountains when there isn't any wind. {{Inf14.28-30}}
?# inf7c|Seventh circle, third ring|That leaves one ring. Some of them are flat on their backs, and some are sitting hunched up, and most of them never stop walking. What did they do?
+ Setting fire to cities
  virgil: They threw it at God, and at what he made. It's coming back down.
+ Violence against God, and nature {ok}
  virgil: They threw it upwards. It's coming back down.
+ Sacking churches
  virgil: They threw it at God, and at what he made. It's coming back down.
+ Cruelty to animals
  virgil: They threw it at God, and at what he made. It's coming back down.
.
There's a big man lying out in it as if he didn't care. The rain doesn't seem to ripen him. You ask who he is, and he hears you.
capaneus*: What I was when I was alive, I am dead. Let Jove shoot at me with all his strength. He won't get any fun out of his revenge. {{Inf14.51-60}}
virgil: Capaneus! The way that you're still proud is what's punishing you. Nothing could hurt you as much as your own bad temper.
You go round by the edge of the trees, without a word, to where a little red stream comes squirting out of the wood. It still makes your hair stand up. Virgil tells you that in all this time he hasn't shown you anything as remarkable as that.
virgil: In the middle of the sea there's a ruined country called Crete, and a mountain there called Ida, and there's a great old man standing inside the mountain, with his back to Egypt, and looking at Rome as if it were his mirror.
virgil*: His head's made of fine gold, and his arms and his chest are pure silver, and then he's brass as far as the fork. From there down he's all good iron, except that his right foot's baked clay, and he puts more of his weight on that than on the other. {{Inf14.106-111}}
virgil*: Every part of him is cracked, except the gold, and tears drip down through the crack. They run together, and go through the rock, and they make Acheron, and Styx, and Phlegethon. {{Inf14.112-116}}
? You look at the stream. So that's what it is.
+ They're ours, then. All of them. {C}
  = All the rivers of Hell are made of tears, and it was people who cried them. I'd been wading about in it since Friday.
+ "And the other foot? The iron one?" {F}
  virgil: That's the Empire. The clay one's the Church, or so they tell me. I'd be careful who I said that to.
  = There's an old man inside a mountain, standing on his bad foot. I've been told that I'm hard on my own times. I only said which foot.
+ "Where does the fourth river go? There are four." {S}
  virgil: You'll see Lethe. But not in this hole. It's where people go to wash, when they've been sorry.
  = There was one more river, he said, and it was somewhere else, for afterwards. It was the first I'd heard of any afterwards.
.
@note crete
@bg sand
@mus brunetto
You go along the top of a stone bank, where the steam puts out the flames, like the dykes that the Flemings build against the sea. The wood's so far behind that you couldn't have seen it if you'd turned round. And a line of people's coming along below.
you*: And each of them looked at us as people look at each other in the evening, under a new moon. They screwed up their eyes at us, like an old tailor threading a needle. {{Inf15.17-21}}
you*: One of them knew me, and caught hold of the hem of my gown, and cried out, "What a wonder!" {{Inf15.23-24}}
His face is all burnt. It doesn't stop you. You put down your hand towards it.
you*: Are you here, Ser Brunetto? {{Inf15.30}}
@note brunetto
He taught you. He was a great man in Florence, and a busy one, and he found time for a clever boy whose father was dead. You say "voi" to him. You don't say it to many people.
brunetto*: My son, I hope you won't mind if Brunetto Latini turns back with you a little way, and lets the others go on. {{Inf15.31-33}}
you: I'd beg you to. If you'd like me to sit down with you, I will.
brunetto: If any of us stops, he has to lie here afterwards for a hundred years, and he can't even brush off the fire. Go on walking. I'll come along at your skirts.
You daren't get down to him. So you walk along the top of the bank with your head bent, as if out of reverence. It is reverence.
brunetto*: If you follow your star, you can't fail to come to a glorious harbour. {{Inf15.55-56}}
brunetto*: But those ungrateful, spiteful people, who came down from Fiesole long ago, and still have the rock and the mountain in them, will be your enemies, because you'll do right. {{Inf15.61-64}}
brunetto: They're greedy, and envious, and proud. Mind that you don't let them rub off on you. Both sides will want to eat you, but the grass will be a long way from the goat.
That's twice you've been told. You say that you've got your account open with Fortune, and she can turn her wheel how she likes, and the peasant his hoe. Virgil looks over his shoulder at that. "Whoever takes notes is a good listener," he says.
? He's walking on burning sand, and he's asking you how your work's going.
+ "You taught me how a man makes himself eternal." {C rec}
  @foot eterna
  you*: It's fixed in my mind, and it goes to my heart now, that dear, kind, fatherly face of yours, when up in the world, hour after hour, you taught me how a man makes himself eternal. {{Inf15.82-85}}
+ "If I had my way, you'd still be alive." {S rec}
  you*: If I'd had everything that I asked for, you wouldn't be banished from human nature yet. {{Inf15.79-81}}
  brunetto: Well. If I hadn't died so soon, I'd have given you a hand.
  He was over seventy.
+ "What are you doing here?" {F}
  He doesn't answer. He talks about who else is there. They were all scholars, he says, and all famous, and all dirtied by the same sin.
  = I asked him, and he changed the subject. I loved him, and I put him where I found him. I've never been forgiven for either.
.
There's a new cloud of dust going up from the sand. It's people whom he isn't allowed to be with.
brunetto*: Let me commend my Treasure to you. I'm still alive in that. I don't ask for anything else. {{Inf15.119-120}}
It's his book. It's an encyclopaedia. That's how a man makes himself eternal.
@carry brunetto
You look at him, and you see that it hasn't worked. And he turns, and runs.
you*: He looked like one of those who race for the green cloth at Verona, across the fields. And he looked like the one who wins, not the one who loses. {{Inf15.121-124}}
@note race
@hide all
@bg sand
@amb waves
You can hear the water by now, falling into the next circle, with a hum like beehives. Three more of them come running, three great men of the old days, and they know your clothes. They can't stop either. So they join hands and go round and round in a ring, like wrestlers, with their faces turned to you and their feet going the other way.
~~* If your soul's going to be at home in your body for a long time yet, and your fame's going to shine after you, tell us if good manners and courage still live in our city, as they used to. {{Inf16.64-69}}
You put back your head, and shout it.
you*: New people, and quick money, have bred such pride and excess in you, Florence, that you're crying over it already! {{Inf16.73-75}}
The three of them look at one another. It's how people look when they've been told the truth.
@hide all
@bg geryon
@mus hell
@amb wind
Then there's nothing in front of you but air, and the river going over into it with such a noise that you'd soon be deaf. You've got a cord round your waist. You thought once that you might catch the leopard with it. Virgil asks for it, and you give it to him in a coil, and he leans out and throws it into the dark.
Something's coming to it.
you*: When a truth looks like a lie, a man should keep his mouth shut as long as he can. But here I can't be silent. By the lines of this comedy, reader, I swear to you, I saw a shape come swimming up through that thick dark air. {{Inf16.124-131}}
@note geryon
virgil*: Here's the beast with the pointed tail, that goes over mountains, and breaks walls and weapons. Here's the one that makes the whole world stink. {{Inf17.1-3}}
you*: His face was the face of an honest man, it was so kind on the outside. And all the rest of him was snake. {{Inf17.10-12}}
He's got two hairy paws, and his back and his chest and his sides are painted all over with knots and little wheels. The Turks never made a cloth with more colours in it. He puts his front half on the edge, like a barge pulled up on a beach. He leaves the tail hanging out over nothing, where you can't see it, twisting.
While Virgil talks to him, you go and look at the moneylenders. They're sitting on the edge with their purses round their necks, slapping at the sparks, first here and then there, like dogs in summer with the fleas. Every purse has a coat of arms on it. You recognise the arms. You don't recognise anybody.
When you get back, he's sitting on the animal.
virgil*: Now be strong, and be brave. From here on we go down by stairs like this. {{Inf17.81-82}}
He has left you the place in front, so that the tail can't get at you. You've gone like somebody with a fever, when his nails turn blue, and he shivers all over at the sight of the shade.
? But you're ashamed, and it makes you brave.
+ Climb on, and say, "Hold me." {S rec}
  Only it doesn't come out as you meant it to. It doesn't come out at all. He has put his arms round you already.
+ Shut your eyes. {C}
  You can feel the wind from underneath. Then you can hear the whirlpool. Then you open them, and wish that you hadn't.
+ Look down. {F}
  Nothing. There's nothing there at all but the beast.
  = I've been asked what fraud is like. It's like that. It has a kind face, and it's perfectly comfortable, and you're going down.
.
virgil: Now, Geryon, off you go. Big circles, and take it gently. Think of what you're carrying.
you*: As a little boat backs out from where it was moored, back and back, so he took himself off. And when he felt that he was clear, he turned his tail round to where his chest had been, and stretched it out, and moved it like an eel, and gathered in the air with his paws. {{Inf17.100-105}}
you*: I don't believe that Phaethon was more afraid when he let go of the reins, and scorched the sky. Or poor Icarus, when he felt the feathers coming off his back, with the wax melting, and his father calling out to him, "You're going the wrong way!" {{Inf17.106-111}}
He goes swimming on, slowly, slowly. He wheels, and he comes down, and you wouldn't know it, except that the wind's in your face, and it's coming from below.
Then there are fires, on every side, and crying. You take hold with your knees. He puts you down at the foot of the cliff like a sulky falcon that hasn't caught anything. And he's off, the moment that he's rid of you, like an arrow from the string.
@fx black
@hide all
@ch c9|IX|The evil ditches|Inferno 18 to 23. The eighth circle, Holy Saturday morning
@at inf8
@bg ditches
@amb crowd
@mus ditches
There's a place in Hell called Malebolge, the evil ditches. It's all stone, the colour of iron. There are ten of them, one inside another, like the moats round a castle, with bridges over, and they're all for liars of one kind or another. It's the biggest department down there. It's extremely well organised.
In the first one there are two lines of people, going opposite ways. It's just how they've arranged it this year on the bridge at Rome, because of the crowds for the Jubilee: everybody who's going to St Peter's on one side, and everybody who's coming back on the other.
Only at Rome there weren't any devils with horns, with great whips, hitting them from behind.
you*: Oh, how they made them pick up their heels at the first stroke! Nobody waited for the second, or the third. {{Inf18.37-39}}
?# inf8a|Eighth circle, first ditch|They used to drive other people along, for what they could get out of it. Now they're driven. What was the trade?
+ Highway robbery
  virgil: Women. The one line sold them to other men. The other line kept them for a week or two, and went away.
+ Selling horses
  virgil: Women. The one line sold them to other men. The other line kept them for a week or two, and went away.
+ Selling women, or fooling them {ok}
  virgil: That's it. The one line sold them to other men. The other line kept them for a week or two, and went away.
+ Beating servants
  virgil: Women. The one line sold them to other men. The other line kept them for a week or two, and went away.
.
These are the pimps. You catch one trying to hide his face. He's from Bologna, and he sold his own sister. He says that there are more of them in here than there are left at home to say yes, in the Bolognese way.
And there's a tall one coming, who doesn't seem to shed a tear, for all the pain. He still looks like a king. It's Jason, who got the Golden Fleece. He got it with fine words, and with a girl on every island, and he left them there.
In the second ditch there's mould on the walls, and it makes your eyes sting and your nose close up. They're whining down there, and snorting.
you*: I saw people plunged in filth that looked as if it came out of all the privies in the world. And while I was searching about down there with my eyes, I saw one with his head so smeared with it that you couldn't see if he was a priest or a layman. {{Inf18.112-117}}
?# inf8b|Eighth circle, second ditch|It's coming out of their mouths, now that you look. It always did. What was it?
+ Slander
  virgil: Flattery. It sounds a good deal nicer than it looks.
+ Flattery {ok}
  virgil: Flattery. It looks different when you see it all in one place.
+ Swearing
  virgil: Flattery. It sounds a good deal nicer than it looks.
+ Dirty jokes
  virgil: Flattery. It sounds a good deal nicer than it looks.
.
flatterer*: Why are you so greedy to look at me, more than at the other dirty ones? {{Inf18.118-119}}
you: Because, if I remember rightly, I've seen you with your hair dry. You're Alessio, from Lucca.
And he hits himself on the pumpkin. It was the compliments, he says. He never could get his tongue to stop.
antonia: You could have said mud.
@dante old
you: It wasn't mud. He'd told people for thirty years that it was roses.
@dante pilgrim
@hide all
@bg simoniac
@amb fire
@mus hell
Oh, Simon Magus, and all your miserable crew! In the third one there are holes in the rock, all the same size, round, about as wide as the ones in the font at home, in your beautiful St John's. You broke one of those once. There was somebody drowning in it, whatever they tell you.
Out of the mouth of every hole there's a pair of legs sticking up, as far as the calf, and the soles of the feet are on fire. They're kicking so hard that they'd have snapped a rope.
?# inf8c|Eighth circle, third ditch|Simon Magus saw what the apostles could do, and got out his purse. So what did these do?
+ Selling holy things {ok}
  There's a word for it. It's simony, and you had it ready.
+ Robbing churches
  There's a word for it. It's simony. They'd been given it for nothing, and they sold it.
+ Practising magic
  There's a word for it. It's simony. They'd been given it for nothing, and they sold it.
+ Preaching for applause
  There's a word for it. It's simony. They'd been given it for nothing, and they sold it.
.
? There's one who's kicking more than his neighbours, and he has a redder flame to do it with.
+ "Who's that?" {F rec}
  virgil: If you'd like me to carry you down there, he'll tell you himself, him and his sins.
  He puts you on his hip, and he doesn't put you down until you're right beside the hole.
+ You'd rather look from the bridge. {S}
  Virgil has picked you up already. He's on his way down the bank with you, on his hip, like a washing basket.
+ "He's in pain. Can't somebody put it out?" {C}
  virgil: It's oil. It just runs along the top.
  He takes you up on his hip, and carries you down.
.
So you stand there like a friar who's hearing the confession of a murderer, when they've planted him head down, and he keeps calling the friar back, so as to put off being dead. And a voice comes up from between the feet.
nicholas*: Are you standing there already? Are you standing there already, Boniface? The book must have lied to me, by several years. {{Inf19.52-54}}
@note popes
? There are only so many Bonifaces. This is Pope Nicholas the Third, and he thinks that you're Pope Boniface the Eighth. Boniface is still alive.
+ "I'm not. I'm not the man you think I am." {F rec}
  You stood there with your mouth open until Virgil told you to say it. The feet twist. He sighs.
  nicholas*: Up there I put money in my purse, and here I've put myself in one. {{Inf19.72}}
+ "Are you expecting him?" {C}
  nicholas: Not for three years. And after him there's a worse one, a shepherd from the west, without any law at all.
  So the seat's booked. You make a note of the year.
+ Say nothing, and see what else he'll tell you. {S}
  nicholas: Have you had enough so soon? You weren't afraid to take the beautiful Lady by a trick, and then tear her to pieces.
  He means the Church. He ought to know.
.
Every time that there's a new one, he explains, the old one gets pushed further down the crack. There's quite a pile of them. You don't know if you were too bold then. You gave it to him in his own key.
you: Tell me, how much money did Our Lord want from Saint Peter, before he put the keys in his hands? All that he said was, Follow me.
you*: If I weren't still held back by reverence for the great keys that you carried when you were alive, I'd use harder words than these. {{Inf19.100-103}}
you*: You've made yourselves a god out of gold and silver. What's the difference between you and an idolater, except that he prays to one, and you pray to a hundred? {{Inf19.112-114}}
@note keys
And all the time that you're singing him that song, he's kicking hard with both feet, from anger or from conscience. Virgil's face is a picture. He's listening to the sound of the true words. He takes you up in both his arms, and holds you right against his chest, and carries you all the way to the top of the next bridge.
@hide all
@bg sorcerers
@amb off
@mus sorcerers
The fourth is quiet. They're walking at the pace of a procession, without a word, and weeping. And something's wrong with them. It takes you a moment to see it.
Their heads have been put on backwards.
?# inf8d|Eighth circle, fourth ditch|They can only see where they've been. What did they do?
+ Spreading gossip
  virgil: They told fortunes. You see how far it got them.
+ Breaking promises
  virgil: They told fortunes. You see how far it got them.
+ Living in the past
  virgil: They told fortunes. You see how far it got them.
+ Telling the future {ok}
  virgil: And you see how far it got them.
.
They wanted to see too far in front of them, and now they have to walk backwards, because looking forwards has been taken away.
you*: I saw our own image, so close to, and so twisted, that the tears from their eyes were running down between their buttocks. {{Inf20.22-24}}
You lean on a corner of the rock. You're crying again. It's the human body, and look what has been done to it.
? Virgil has turned round.
+ Go on crying. {C rec}
  virgil*: Are you still one of those fools? Here pity lives when it's quite dead. Who's more wicked than a man who's sorry about what God has judged? {{Inf20.27-30}}
  He's never spoken to you like that. You dry your eyes.
  = He told me off for weeping, and he was right. And I notice that when I wrote it down, I asked the reader how he'd have kept his own face dry.
+ Stop. {F}
  virgil: Good. Lift up your head. Lift it up, and look! There's a man whom the earth swallowed in front of the whole army of Thebes. And there's one who was a woman for seven years, on account of a pair of snakes.
+ "Weren't you supposed to be a magician?" {S}
  virgil: Who says so?
  you: Everybody. They say that you built Naples on top of an egg.
  There's a pause.
  virgil: Keep walking.
.
@note pity
Then he goes on for some time about Mantua. It got its name from that one there, with her hair all down her front. There was a lake, and a marsh, and nobody lived there. He gives you the rivers. If you ever hear it told another way, he says, you're not to let a lie cheat the truth. You think that he may be homesick.
@hide all
@bg demons
@mus demons
@amb crowd
You come to the fifth, talking of other things that this comedy doesn't care to sing about. And it's marvellously dark.
you*: As in the Arsenal of the Venetians, in the winter, the sticky pitch boils, to patch up their unsound ships: one man's building a new one, and one's plugging the ribs of one that has been on a good many voyages, and one's hammering at the prow, and one at the stern, one's making oars, and one's twisting ropes. {{Inf21.7-14}}
You can see the pitch. You can't see anything in it but bubbles.
?# inf8e|Eighth circle, fifth ditch|It sticks to whatever touches it, and nobody can see what's going on underneath. Who do you think it's for?
+ Smugglers
  virgil: Barratry. It's the word for selling what the city gave you to look after.
+ Officials who took bribes {ok}
  virgil: Barratry, if you want the word for it. I thought that you might know it.
+ Poisoners
  virgil: Barratry. It's the word for selling what the city gave you to look after.
+ Pirates
  virgil: Barratry. It's the word for selling what the city gave you to look after.
.
This is for the politicians who sold their offices. You look very hard. Not long from now, in Florence, somebody's going to accuse you of exactly this.
@note barratry
virgil: Look out! Look out!
There's a black devil running up the bridge behind you, with his wings open. Oh, but he looked savage, and he was so light on his feet. He's got a sinner over his shoulder, by the hocks, like a butcher with a side of beef.
~~* You there, Evilclaws! Here's one of the councillors of Lucca! Put him under, and I'll go back for some more. I've got that town well stocked with them. Everybody's a crook there, except Bonturo. {{Inf21.37-41}}
Everybody in Tuscany knows that Bonturo's the worst of the lot. It's a joke. They do have jokes.
He throws him in and he's off, faster than any dog after a burglar. The man comes up again, bent double. And the devils under the bridge all shout that the Holy Face doesn't work here. The swimming isn't like it is at home in the river. And they get him with more than a hundred hooks, as a cook makes his boys push the meat down in the pot, so that it won't float.
virgil: They'd better not see you. Get down behind a rock. Whatever they do to me, don't worry. I've been in this sort of row before.
He goes over the bridge by himself, with a very steady face. They come at him like dogs at a beggar.
virgil*: Do you think, Badtail, that you'd see me here, safe from all your tricks, if God hadn't willed it? Let us go by. {{Inf21.79-83}}
malacoda: Oh. Well, in that case. Don't touch him, boys.
virgil: You, sitting there all hunched up behind the rocks. You can come out now.
You come out quickly. They all take a step forward. You once saw some soldiers marching out of a castle, who'd been promised their lives, in between two rows of their enemies. They'd looked like that.
~~ Shall I touch him up on the rump? Yes, go on, let him have one!
malacoda: Easy, Scarmiglione, easy.
malacoda*: You can't go any further by this one. The sixth bridge is lying in bits at the bottom. It was yesterday, five hours later than it is now, that it was one thousand two hundred and sixty-six years since the road here was broken. {{Inf21.106-114}}
malacoda: But I'm sending some of my lads that way, to see if anybody's getting an airing. Go along with them. They won't do you any harm.
malacoda*: Step out, Hellkin, and Tramplefrost, and you, Dogface. And let Curlybeard lead the ten. And Libicocco, and Dragonsnout, and Ciriatto with the tusks, and Scratchdog, and Farfarello, and mad old Redface. {{Inf21.118-123}}
? They're all grinding their teeth. You'd rather go by yourselves.
+ "Master, what am I seeing? If you know the way, can't we go without an escort?" {F rec}
  virgil: I don't want you to be frightened. Let them grind their teeth as much as they like. It's for the ones in the pitch.
  He believes them. He's the cleverest man who ever lived, and he has never met a liar who enjoyed it.
+ "I'm sure it's all right." {S}
  It isn't all right.
+ Stay very close to Virgil. {C rec}
  You press your whole side against him, and don't take your eyes off their faces. They weren't nice faces.
.
They wheel to the left. But before they go, every one of them sticks out his tongue at the captain, between his teeth, for a signal. And he gives them one.
you*: And he had made a trumpet of his arse. {{Inf21.139}}
@sfx horn
You've seen cavalry break camp before now. You've seen raiders, and tournaments, and jousts, with trumpets, and bells, and drums, and signals from castles. You never saw horse, or foot, or ship set off to a stranger instrument.
@note trumpet
antonia: Father. Did you put that in?
@dante old
you: It's what happened.
antonia: It's a sacred poem.
you: And look how they behave in it.
@dante pilgrim
@amb crowd
You go along with the ten devils. Ah, well, it was dreadful company. But you go to church with the saints, and to the pub with the drunks.
you*: And as the frogs sit at the edge of the water in a ditch, with only their noses out, so that they're hiding their feet and the rest of their bulk, there were sinners all along the side. And when Curlybeard came near, back they went under the boil. {{Inf22.25-30}}
@note devils
One of them's too slow. Scratchdog has him by his sticky hair, and hauls him up like an otter. He's from Navarre. They all take turns at him while Virgil's asking him questions. And there's one of them rolling his eyes, and wanting to hit him.
~~* Get over there, you nasty bird! {{Inf22.96}}
ciampolo: If you'd like to see some Tuscans, or some Lombards, I'll get them to come up. We've got a whistle that we do, when there's nobody about. Only these gentlemen would have to stand back a bit.
Dogface lifts up his snout, and says that it's a trick. It is a trick. He has more tricks than they've got claws. But Hellkin can't resist it. If you jump, he says, I won't run after you. I'll fly.
you*: O you who are reading this, now you're going to hear of a new sport! {{Inf22.118}}
They all look round the other way for a moment. The man from Navarre plants his feet, and he's gone. Hellkin goes after him, and he's too late, and he has to pull up over the pitch, like a hawk when the duck has dived.
you*: And Tramplefrost, who was furious at the trick, came flying along behind him, and was delighted that the man had got away, because now he could have a fight. {{Inf22.133-135}}
So he turns his claws on his own friend. And they lock together, right over the ditch, and they both fall in the middle of the boiling pond. They can't get up. Their wings are all stuck.
And while the rest of them are fishing about with hooks, on both sides, you leave.
you*: Silent, alone, without any company, we went along, one in front and one behind, as friars do when they're out on the road. {{Inf23.1-3}}
You're both thinking the same thing. You're thinking that they've been made to look silly, and it was because of you. And that they've got wings.
virgil*: If I were a looking glass, I couldn't take in your face any faster than I'm taking in what you're thinking. {{Inf23.25-27}}
And there they are.
you*: My guide caught me up at once, as a mother does who's woken by the noise, and sees the flames burning beside her, and takes her son, and runs, and doesn't stop. She's thinking more of him than of herself, and she hasn't even put on her shift. {{Inf23.37-42}}
@fx shake
He lies down on his back, at the top of that hard bank, and lets himself go. Water never ran so fast down a millrace. He's got you on his chest, like a son, and not like somebody he was travelling with.
His feet have hardly touched the bottom when they're on the edge, right above you. And they stop. They aren't allowed out of the fifth ditch. You both lie there and look up at them. He's out of breath, and he hasn't any breath.
@hide all
@bg caiaphas
@mus hypocrites
@amb off
you*: Down there we found a painted people, going round and round with very slow steps, weeping, and looking tired and beaten. {{Inf23.58-60}}
They're wearing cloaks with big hoods, that come down over their eyes, the sort that the monks wear at Cluny. They're gold on the outside, and they dazzle you. Inside they're lead, and so heavy that you can hear them creak, like scales.
you*: O weary cloak, for all eternity! {{Inf23.67}}
?# inf8f|Eighth circle, sixth ditch|Gold on the outside, and lead underneath. What did they do?
+ Vanity
  Look again, Virgil says. All the gold's on the side that shows.
+ Forging coins
  Look again, Virgil says. All the gold's on the side that shows.
+ Hoarding gold
  Look again, Virgil says. All the gold's on the side that shows.
+ Hypocrisy {ok}
  You'd know that coat anywhere. You've sat next to it in council.
.
These are the hypocrites. They go so slowly that you've got new company every time you move your hip. Two of them have been trying to catch up with you for some time. You can see how much of a hurry they're in, from their faces. They were friars, from Bologna, and they were sent to Florence once, to keep the peace. You can still see what they did, round where they lived. There aren't any houses.
you: O friars, your wicked...
And you don't get any further, because you've seen a man on the ground. He's nailed there with three stakes, like a cross, right over the road, and everybody who goes by has to step on him. When he sees you he twists all over, and blows into his beard.
~~* That man you're staring at told the Pharisees that it was right to put one man to death for the people. {{Inf23.115-117}}
@note caiaphas
? His father-in-law's there too, and all the rest of that council.
+ Watch the lead cloaks go over him. {F}
  = He'd worked it out. One man, against a whole people. The arithmetic was quite right. I've sat on councils that did the same sum.
+ Watch Virgil. {C rec}
  You see Virgil wondering over that man, stretched out on a cross in that vile exile for ever. He looks for a long time. He came down here once before, and this wasn't here then.
  = He'd died before any of it happened. He was looking at the one thing in the whole place that he hadn't read about. I didn't know how to begin to tell him.
+ Step round him, if you can. {S}
  You can't. The road isn't wide enough. It isn't meant to be.
  = I had to step on him. I've thought since that that's what he was for. Nobody gets to the other side of that by going round.
.
virgil: Is there some way out, on the right? So that we needn't trouble any of those black angels?
~~ Closer than you think. The bridge is down here, but you can climb up the ruins. It's down everywhere.
Virgil stands there for a bit with his head bent.
virgil: He told us that all wrong, then. The one with the hook.
~~* I heard it said at Bologna that the Devil has a good many vices, and one of them is that he's a liar, and the father of lies. {{Inf23.142-144}}
And off he goes with great strides, looking rather upset. You leave the ones with the loads, and you follow the prints of his dear feet.
@fx black
@hide all
@ch c10|X|Snakes and flames|Inferno 24 to 30. Still the eighth circle, noon
@at inf8
@bg stars
@mus off
@amb off
you*: In that part of the young year when the sun's washing his hair under Aquarius, and the nights are getting shorter, when the frost copies out on the ground the likeness of her white sister, but the point of her pen doesn't last for long, {{Inf24.1-6}}
you*: the poor farmer, who has run out of hay, gets up, and looks out, and sees the fields all white, and he slaps his thigh, and goes back in, and grumbles up and down, like somebody who doesn't know what to do. {{Inf24.7-11}}
you*: And then he goes out again, and gets his hope back, because the world has changed its face in no time at all. And he takes his stick, and drives his sheep out to feed. {{Inf24.12-15}}
antonia: That's lovely. What's it doing in Hell?
@dante old
you: It's what Virgil's face was like. He was cross, and then he wasn't.
antonia: That's the whole of it? All that frost?
you: I'd been down there for a day and a half. I'd have liked to see a farmer.
@dante pilgrim
@bg thieves
@amb off
@mus thieves
He looks over the broken rocks, and he opens his arms, and takes hold of you. It wasn't a road for anybody in a lead cloak. He pushes, and you climb, from one lump to the next, and he keeps saying, "Now that one. But try it first, and see if it holds." At the top you've no breath in your lungs at all, and you sit down.
virgil*: You'll have to get rid of your laziness. Nobody ever got to be famous by sitting on feathers, or under the blankets. And if you use up your life without it, you leave as much behind you on the earth as smoke does in the air, or foam on the water. {{Inf24.46-51}}
? You've got nothing left at all.
+ "Go on. I'm strong, and I'm not afraid." {S rec}
  You get up, and you make out that you've got more breath than you have. You go on talking, so as not to seem weak.
+ "I'd like to see a feather bed." {C}
  virgil: Up. There's a longer stair than this one to climb.
  He's right, but it isn't that one that you're thinking about.
+ "Is that why you wrote? To be famous?" {F}
  He takes his time over that.
  virgil: I asked them to burn it, at the end. Come along.
  = He'd told me that fame was worth getting up for. And he'd wanted the Aeneid burnt, because he hadn't finished it. I've never been able to make those two things lie down together.
.
There's a voice coming up out of the seventh ditch that isn't any good at making words. You can't see down to the bottom. So you go down, off the end of the bridge, and then it's all plain, and you wish that it weren't. It still curdles your blood.
It's snakes. Libya can stop boasting about her sand. There are more, and worse, than there ever were in Ethiopia, and there are people running about in the middle of them, naked and terrified, without a hope of a hole to hide in. Their hands are tied behind them with snakes.
you*: And at one who was near our side, a serpent sprang, and went through him, at the place where the neck's tied to the shoulders. {{Inf24.97-99}}
@fx flash
you*: Nobody ever wrote an O, or an I, as fast as he caught fire, and burned, and had to turn to ashes as he fell. And when he was on the ground, all destroyed like that, the dust drew itself together, all by itself, and turned back at once into the same man. {{Inf24.100-105}}
So the wise men say that the phoenix dies, and is born again. He gets up, and he looks round, like somebody who's had a fit, and he sighs.
?# inf8g|Eighth circle, seventh ditch|Their hands are tied behind them, and they can't even keep hold of their own bodies. What did they do?
+ Theft {ok}
  virgil: Nothing was safe from them, so nothing's safe for them.
+ Murder
  virgil: Theft. Whatever you had, they had it off you. Now it's their turn.
+ Sorcery
  virgil: Theft. Whatever you had, they had it off you. Now it's their turn.
+ Poisoning
  virgil: Theft. Whatever you had, they had it off you. Now it's their turn.
.
vanni*: I rained down out of Tuscany, a little while ago, into this wild throat. I liked to live like a beast and not like a man, like the mule that I was. I'm Vanni Fucci, the beast, and Pistoia was the right den for me. {{Inf24.122-126}}
@note vanni
You know him. You'd put him down as a murderer. What's he doing in with the thieves? He goes red, with the most miserable sort of shame.
vanni: It hurts me more that you've caught me here than when I was taken out of the other life. I'm down here because I took the silver out of the sacristy, and somebody else got the blame. And so that you won't enjoy having seen me, listen.
vanni*: Every one of the Whites is going to be hit. And I've told you so that it'll hurt you. {{Inf24.150-151}}
You're a White.
And when he's finished, he lifts up both his hands with the thumbs between the fingers, and he yells.
vanni*: Take that, God! It's you that I'm aiming at! {{Inf25.3}}
@fx shake
you*: From then on the snakes have been my friends. Because one of them wound itself round his neck, as if to say, "I won't have you say any more." {{Inf25.4-6}}
In all the dark circles of Hell, you never saw a spirit so stuck up against God. He runs away. There's a centaur after him, with a dragon on his shoulders, wanting to know where he is.
And then come three men from Florence. They're just talking. One of them says, "Where's Cianfa got to?" and you put your finger to your lips, so that Virgil will wait.
Reader, you're going to find this hard to believe. You were there, and you can hardly do it yourself.
you*: Ivy was never rooted to a tree as that horrible beast twined its limbs round his. Then they stuck together, as if they'd been hot wax, and mixed their colours, and neither the one nor the other looked like what it had been. {{Inf25.58-63}}
~~* Oh, Agnello, how you're changing! Look, you're not two any more, and you aren't one! {{Inf25.68-69}}
It goes off, slowly, whatever it is. And a little fiery snake comes, as quick as a lizard over the road in the dog days. It's as black as a peppercorn. It bites one of the others in the navel, and drops down in front of him.
you*: The bitten one looked at it, and he didn't say anything. He stood there with his feet still, and yawned, as if it were sleep, or a fever. {{Inf25.88-90}}
And smoke comes out of the wound, and out of the snake's mouth, and the smokes meet.
? You are a poet. You've got Lucan in your head, and Ovid, and this is much better than either of them.
+ "Let Lucan be quiet, and let Ovid be quiet." {F rec}
  you*: He turns one person into a snake, and one into a fountain, and I don't grudge it him. He never changed two natures, front to front, so that each of them was ready to take the other's stuff. {{Inf25.97-102}}
  = I beat them both. I put it in the poem that I had. I was standing in a pit of snakes, with a man turning into a lizard, and I was thinking about reviews.
+ Tell her how it went. {S}
  The tail splits into two legs, and the legs grow into a tail. The one gets up, and the other falls down. The one's face goes in at the temples, and his ears come out. And all that time, they never take their eyes off each other.
  = Each of them had stolen the other's shape. It's what they did. They'd never been able to tell yours from mine.
+ Think of who they were. {C}
  You've had dinner in that man's house.
  = It was three men I knew, by the end, and two of them weren't there any more. The one who'd been a man went hissing off down the valley, and the one who'd been a snake stood there, and spat.
.
@hide all
@bg flames
@mus hell
@amb fire
you*: Be glad, Florence! You're so great that you beat your wings over land and sea, and your name's known all over Hell! {{Inf26.1-3}}
Five of those thieves were from Florence. You aren't proud of it. You're not proud either of how pleased you are with that line.
You climb back up on your hands and knees, by the same stones. And what you see from the next bridge, you've never forgotten.
you*: Think how many fireflies the farmer sees, when he's resting on the hill, at the time of year when the sun hides his face from us the least, and at the hour when the fly gives way to the gnat, down there in the valley, perhaps just where he ploughs, and picks his grapes. {{Inf26.25-30}}
It's as full of lights as that. Every one of the lights is a flame, and every flame's got somebody in it.
?# inf8h|Eighth circle, eighth ditch|They're long, and thin, and they flicker, like tongues. What did they do?
+ Arson
  virgil: They gave crooked advice. They had good brains, all of them, and that makes it worse.
+ Blasphemy
  virgil: They gave crooked advice. They had good brains, all of them, and that makes it worse.
+ Giving crooked advice {ok}
  virgil: They had good brains, all of them. It makes it worse.
+ Quarrelling
  virgil: They gave crooked advice. They had good brains, all of them, and that makes it worse.
.
You're standing right up on the bridge to look, and if you hadn't got hold of a rock, you'd have gone in without anybody pushing. And there's one flame that's split at the top.
virgil: Ulysses is in there, and Diomede. They went together to get into trouble, and they go together now. It was the wooden horse, and some other things.
? You can't get near enough.
+ "Master, I beg you, and I beg you again, a thousand times. Let me wait for it." {S rec}
  You're bending towards it with wanting to.
  virgil: It's a good thing to ask, and I'll do it. But hold your tongue. Leave the talking to me. They were Greeks. They might turn up their noses at the way you speak.
+ "What did he do, afterwards? I've never read Homer. Nobody has." {F}
  virgil: You've met him. You might have asked.
  He sees your face, and he's sorry. He calls out to the flame.
+ "He's a liar. He's here because he's a liar." {C}
  virgil: Yes. Listen to him all the same. And then see if you can say where the lie is.
.
@mus ulysses
The bigger horn of that old flame begins to shake, and mutter, as if the wind were bothering it. And then the tip of it goes this way and that, like a tongue talking, and throws out a voice.
@bg ulysses
@amb waves
ulysses*: Not fondness for my son, nor duty to my old father, nor the love I owed Penelope, that should have made her happy, could beat down the longing I had to know the world, and what men are, the bad and the good. {{Inf26.94-99}}
So he never went home. He put out on the deep open sea with just the one ship, and that little company that hadn't left him. They saw Spain, and Morocco. They were old by then, and slow. And they came to that narrow channel where Hercules put up his marks, so that nobody should go any further.
ulysses*: Brothers, I said, you've come through a hundred thousand dangers to the west. There's so little left of the time when we're awake. Don't refuse to see it: the world behind the sun, with nobody in it. {{Inf26.112-117}}
@foot semenza
ulysses*: Think of the seed you come from. You weren't made to live like animals, but to go after goodness, and to know. {{Inf26.118-120}}
@note ulysses
It was only a little speech. After it he could hardly have held them back. You'd have got into that boat. You'd have been rowing.
@bg wreck
@amb wind
ulysses*: We turned our stern to the morning, and we made wings of our oars for that mad flight, always gaining on the left. {{Inf26.124-126}}
They could see all the stars of the other pole at night, and their own was so low that it didn't come up off the floor of the sea. Five times the light under the moon was lit, and five times put out. And then there was a mountain, dim with distance, and it seemed higher than any that he'd ever seen.
ulysses*: We were glad, and it soon turned to weeping. A storm came off the new land, and struck the front of the ship. Three times it spun us round with all the water. The fourth time it lifted up the stern, and the bow went down, as it pleased somebody else, until the sea had closed over us. {{Inf26.136-142}}
@sfx boom
? The flame is standing up straight, and it's quiet. It has nothing more to say. Well? Where was the lie?
+ "It was all true. He only left out where they were going." {F}
  = He told them that they were made for goodness and knowledge, and it's so. And he was using it to drown them.
+ "He left out the people at home." {C}
  = A son, a father, a wife. He counted them off himself, in that order, as if they were things he'd put down in the hall so as to have his hands free. I've left children and a wife behind. I say that it wasn't by choice.
+ "I don't know. I'd have gone." {S}
  = I'm on that sea now. I've been on it for fifteen years, with a poem for a boat. The only difference that I can find is that somebody sent me.
.
@hide all
@bg flames
@amb fire
@mus hell
There's another flame coming along behind it, roaring in a muddled way, like the brass bull that they used to roast people in. It wants news of the Romagna. Is it peace there, or war? It takes you for one of the dead.
You tell him. It's never without war, in the hearts of its tyrants. The old mastiff of Rimini and the young one are still using their teeth where they usually do. That's Francesca's family.
guido*: If I thought that my answer was to somebody who'd ever go back to the world, this flame would keep still. But since nobody ever came back alive from this depth, if what I hear is true, I'll answer you, with no fear of disgrace. {{Inf27.61-66}}
You don't tell him.
He'd been a soldier. More of a fox than a lion, he says. He knew all the tricks, and all the back ways. And when he came to that part of his life when a man ought to be taking in his sails, he was sorry, and he confessed, and he became a Franciscan, with the cord. And it would have worked!
guido: And then the Pope sent for me. He'd got a war on, and it wasn't with the Saracens. He was at war with some Christians round the corner. He asked for my advice, and I didn't say anything, because he sounded drunk.
guido: And he said, don't let it worry you. I absolve you now, before you do it. I can lock Heaven, and unlock it, as you know. I've got two keys.
It was a short piece of advice. Promise a lot, and don't do much of it.
guido*: Francis came for me when I was dead. But one of the black angels said to him, "Don't take that one. Don't cheat me." {{Inf27.112-114}}
guido*: "You can't absolve a man who doesn't repent, and nobody can repent a thing and want it at the same time. It's a contradiction." {{Inf27.118-120}}
guido*: "Perhaps you didn't think that I was a logician!" {{Inf27.122-123}}
@note guido
You remember that for a long time. The Devil had done the reading.
@hide all
@bg bertran
@amb crowd
@mus ditches
you*: Who could ever tell the whole of the blood and the wounds that I saw now, even in loose words, and if he told it a good many times? Every tongue would fail. {{Inf28.1-4}}
If you got together everybody who was ever hurt in all the wars of Italy, the Romans and the French and all of them, and one showed you where he'd been run through, and one showed you what he'd had cut off, it wouldn't come near the ninth ditch. There's a devil with a sword, round the bend, and they go past him one at a time, and he splits them.
?# inf8i|Eighth circle, ninth ditch|The sword does to them what they did to everybody else. What was it?
+ Murder
  virgil: They never needed a sword. They did it with a word in the right ear.
+ Setting people against each other {ok}
  virgil: Yes. They cut what was joined.
+ Killing prisoners
  virgil: They never needed a sword. They did it with a word in the right ear.
+ Running away in battle
  virgil: They never needed a sword. They did it with a word in the right ear.
.
These are the people who split things. Families, and cities, and the faith.
They go all the way round, holding themselves together. By the time that they get back to him, they've healed up. And he does it again.
@note schism
One of them has his hands off, and he's waving the stumps so that the blood gets on his face. He was the one who said, a thing that's done is done with, and set all Tuscany on fire. It's Mosca. You'd asked after him, in the rain. You tell him that it was the end of his family as well.
But you stay there looking, and you see something that you'd be afraid to talk about, without any other proof, if your conscience didn't make you brave.
you*: I saw it, and I seem to see it still: a body without a head, walking along like the rest of that sad herd. And it was holding the cut-off head by the hair, dangling from its hand, like a lantern. And that was looking at us, and it said, "Oh me!" {{Inf28.118-123}}
you*: It made a lamp for itself out of itself, and they were two in one, and one in two. How that can be, he knows who orders it. {{Inf28.124-126}}
When it gets to the bridge it lifts up its arm, head and all, so as to be nearer.
bertran*: You who go breathing about to see the dead, see if there's any pain as great as this. I'm Bertran de Born, and I gave the young king bad advice. I made the father and the son rebels to one another. {{Inf28.130-136}}
bertran*: Because I parted people who were so joined, I carry my brain, alas, parted from where it starts, in this trunk. So you can see in me how the punishment fits. {{Inf28.139-142}}
@note bertran
? He was a poet, that one. You've praised him. You've held him up to people as the best there is on the subject of war.
+ "What a beautiful song that was, about the fine spring weather and the battles." {C}
  You don't say it. It comes into your head, and you wish that it hadn't.
  = He wrote a song once about how lovely it is in April, when the birds sing, and the leaves come out, and there are men lying in ditches with bits of flag stuck in their sides. I used to know it by heart.
+ Think of the two sides at home. {F}
  = I've made speeches. I've never known what came of all of them. I looked at that lamp, and I tried to remember exactly what I'd said, and who'd been listening.
+ Go on looking. {S rec}
  virgil*: What are you gazing at? Why does your sight still sink down there, among those sad chopped-up shades? {{Inf29.4-6}}
  virgil: You didn't do it at the other ditches. If you're thinking of counting them, it's twenty-two miles round.
  Your eyes are so drunk that they'd like to stay there and weep. You thought that you'd seen a cousin of yours, pointing at you. Virgil had seen him too. Nobody has ever paid anybody back for him.
.
@hide all
@bg demons
@amb crowd
@mus quarrel
The last ditch smells like all the hospitals in the Maremma, in August, tipped out in one hole. They lie on top of one another, and crawl about.
There are two who are sitting propped back to back, like pans put to warm. They're covered with scabs from head to foot.
you*: And I never saw a stable boy use a curry comb so fast, when his master was waiting, or when he was only up because he had to be, as each of those two kept giving himself the bite of his nails, from the fury of that itch. {{Inf29.76-81}}
?# inf8j|Eighth circle, tenth ditch|Everything about them's gone bad, the skin, and the breath, and the smell. What did they do?
+ Poisoning wells
  virgil: They were fakers. They passed off the bad for the good.
+ Drunkenness
  virgil: They were fakers. They passed off the bad for the good.
+ Leaving the sick to die
  virgil: They were fakers. They passed off the bad for the good.
+ Faking things {ok}
  virgil: They passed off the bad for the good. Nobody could take it for good now.
.
It's the ditch for forgers, and fakers, of every kind. Those two were alchemists. One of them had told a man in Siena, for a joke, that he could teach him to fly. The man had believed him, and wanted lessons, and then he'd had him burned.
And then two shades come running, biting, like a pig that's been let out of the sty. One of them sinks his teeth in somebody's neck, and drags him off with his belly scraping on the rock. He'd climbed into a dead man's bed, once, in Florence, and put on his voice, and left himself a very nice horse in the will.
you*: I saw one who'd have been shaped just like a lute, if he'd only been cut off short at the place where a man forks. {{Inf30.49-51}}
It's dropsy. He's all belly, with a tiny face, and his mouth's hanging open.
adamo*: O you who are without any pain, and I don't know why, in this miserable world, look at the misery of Master Adam! When I was alive, I had plenty of whatever I wanted. And now, alas, I long for one drop of water. {{Inf30.58-63}}
adamo*: The little streams that come down into the Arno, from the green hills of the Casentino, and make their channels cold and soft, are always there in front of me. And the picture of them dries me up far more than this disease does. {{Inf30.64-69}}
He'd forged the florin. It should be twenty-four carats, and he'd done it with twenty-one, for three brothers. He can't move an inch. But if he could just see one of those brothers down here, he says, he wouldn't swap it for a fountain.
you: And who are those two poor things on your right, who are smoking like wet hands in winter?
adamo: They were here when I rained in, and they haven't turned over since. I don't suppose that they ever will. One's the woman who told lies about Joseph. And the other's Sinon, the lying Greek from Troy. It's a fever that makes them stink like that.
@fx shake
you*: And one of them, who took it badly, perhaps, to be named so darkly, hit him with his fist on that stiff belly, and it sounded like a drum. {{Inf30.100-103}}
Master Adam hits him in the face with his arm, and it's just as hard.
adamo*: I may not be able to move, with my legs so heavy, but I've got an arm that's free for that kind of work! {{Inf30.106-108}}
sinon*: When you were on your way to the fire, you hadn't got it so ready. But you had it just as ready, and readier, when you were making coins! {{Inf30.109-111}}
adamo*: You're telling the truth there. But you weren't such a truthful witness when they asked you for the truth at Troy! {{Inf30.112-114}}
sinon*: I may have said something false, but you made false money! I'm here for one sin, and you're here for more than any other devil! {{Inf30.115-117}}
adamo*: Remember the horse, you liar! And I hope it hurts that the whole world knows it! {{Inf30.118-120}}
sinon*: And I hope the thirst hurts you, that cracks your tongue, and the filthy water, that makes such a hedge out of your belly in front of your eyes! {{Inf30.121-123}}
@note quarrel
? They're very quick, both of them. It's like tennis.
+ You're enjoying this. {F rec}
  You're quite fixed on it. You wouldn't have missed it.
+ You'd like to know who wins. {S rec}
  You lean out a bit further.
+ You find that you're on Master Adam's side. {C rec}
  It was the streams that did it. You'd only met him ten minutes ago.
.
adamo: That mouth of yours will split, one day. I may be thirsty, but you've got the burning, and the headache! You wouldn't need asking twice to lick a mirror!
virgil*: Now, go on looking! It won't take much more for me to quarrel with you! {{Inf30.131-132}}
You turn round. He's angry, and it's with you. You go so red that it still goes round and round in your memory.
you*: And like somebody who's dreaming that something bad is happening to him, and wishes in his dream that he were dreaming, so that he's longing for what is, as if it weren't, that's how I was. I couldn't speak. I wanted to say that I was sorry, and I was saying it all the time, and I didn't know. {{Inf30.136-141}}
virgil*: Less shame than that would wash away a bigger fault than yours was. So put down all your sadness. And if ever you find yourself again where people are having that sort of argument, think that I'm always beside you. It's vulgar to want to hear it. {{Inf30.142-148}}
@hide all
@fx black
@ch c11|XI|The ice|Inferno 31 to 34. The ninth circle, Holy Saturday, towards evening
@at inf9
@bg giants
@mus ice
@amb wind
It's less than night here, and less than day, and you can't see far in front of you. And then somebody blows a horn, so loudly that it would have made thunder sound hoarse.
You turn your head, and you think that you can see a lot of high towers. You ask what city it is.
virgil: You're trying to run too far through the dark, and your imagination goes wrong. So that it won't seem so strange when you get there, I'd better tell you. They aren't towers. They're giants. They're standing in the well, all round the edge, and it comes up to their navels.
you*: As when the mist lifts, and little by little you make out again what the vapour was hiding, so the mistake left me, and the fear got bigger. {{Inf31.34-39}}
You can see one of their faces. It's as long as the bronze pine cone at St Peter's, and the bones are to match. Three Frisians on each other's shoulders wouldn't have come up to his hair. Nature gave up making animals like that, and she was quite right.
nimrod*: Raphèl maì amècche zabì almi! {{Inf31.67}}
virgil: Stupid soul! Stick to your horn. Look round your neck, you muddled thing, and you'll find the strap.
virgil*: That's Nimrod. It was his bright idea that the world shouldn't have one language any more. Let's leave him alone, and not waste our breath. Everybody's language is to him what his is to everybody else, and nobody understands it. {{Inf31.76-81}}
@note nimrod
? He's looking at you. He seems to be waiting for an answer.
+ Say something kind to him. {C}
  You tell him that it's a very fine horn. He listens with his whole enormous face.
  = He'd built a tower to Heaven, and there he was, up to his waist in a hole, with a word that he wanted to say to somebody. I work with words. I was sorrier for him than I ought to have been.
+ Write it down. {F rec}
  You get it exactly, all five words. Scholars have been at it ever since. One of them's sure that it's Arabic.
  = I have put it in just as he said it. I don't know what it means. I'm not hiding anything. It isn't any language.
+ Follow Virgil. {S}
  You go on along the edge, a crossbow shot. Behind you he blows the horn again. It's the only word that he's got left.
.
The next one's chained up, five times round. He'd wanted to find out if he was stronger than Jove. He gives himself a shake, and no earthquake ever shook a tower so hard. You'd have died of fright if you hadn't seen the ropes.
@bg antaeus
And the third one's Antaeus. He isn't tied. He's going to put you down at the bottom.
virgil: O you who once killed a thousand lions, down in that lucky valley! Set us down where the cold locks up Cocytus. And don't look like that about it. This man can give you what people want here. He's alive, and he can make you famous.
There. It's worth something after all. The giant stretches out his hands in a hurry, and takes hold of Virgil, and Virgil says, "Come here, so that I can take you." And he makes one bundle out of himself and you.
you*: Like the leaning tower at Bologna, when you stand under the side that leans, and a cloud goes over it the other way, that's how Antaeus looked to me, as I stood and watched him bend. And there was a moment when I'd have liked to go by some other road. {{Inf31.136-141}}
you*: But he set us down lightly on the floor that swallows Lucifer, and Judas. And he didn't stay there bending, but he straightened up again, like the mast in a ship. {{Inf31.142-145}}
@hide all
@bg ice
You'd expected fire. Everybody does.
you*: If I had rough, hoarse, clucking rhymes, such as would suit this miserable hole, I'd squeeze the juice out of my idea better. But I haven't got them, and I'm not going to speak of it without being afraid. It isn't a thing to take on as a joke, to describe the bottom of the whole universe. It isn't for a tongue that says mamma and daddy. {{Inf32.1-9}}
~~* Watch where you're walking! Don't tread on the heads of your poor tired brothers! {{Inf32.19-21}}
you*: I turned round, and saw in front of me, and under my feet, a lake, so frozen that it looked like glass and not water. {{Inf32.22-24}}
The Danube never had such a lid on it in the winter. You could have dropped a mountain on it, and it wouldn't have gone crick, even at the edge.
This is where they are who hurt somebody that trusted them. They're blue, up to the neck in it, and their teeth are going like storks. They hold their faces down. The cold comes out of their mouths, and the sorrow comes out of their eyes, and freezes there.
Two of them are jammed so close that their hair's all mixed together. They put up their heads to look at you, and their tears run down over their lips, and the frost ties them shut. So they butt one another like a pair of goats.
?# inf9a|Ninth circle, the edge|There's more than one way to break a trust, and there's a part of the ice for each. Which is this?
+ Betraying their family {ok}
  virgil: Their own blood. This part's called after Cain.
+ Betraying their country
  virgil: Think what it was that you heard them shout, just now. It's family. This part's called after Cain.
+ Betraying their guests
  virgil: Think what it was that you heard them shout, just now. It's family. This part's called after Cain.
+ Betraying whoever was good to them
  virgil: Think what it was that you heard them shout, just now. It's family. This part's called after Cain.
.
They're brothers. They had a quarrel once about some land.
You go on, towards the middle. You're shivering. And walking among the heads, by will, or fate, or chance, and you don't know which, you kick one hard in the face.
bocca*: Why are you stamping on me? If you haven't come to take some more revenge for Montaperti, why are you bothering me? {{Inf32.79-81}}
@note bocca
?# inf9b|Ninth circle, further in|You've gone on towards the middle, and it's colder. And he said Montaperti. What are these in for?
+ Betraying their family
  virgil: It was their own side that they sold.
+ Betraying their country {ok}
  virgil: Their city, or their side. Down here it's all one.
+ Betraying their guests
  virgil: It was their own side that they sold.
+ Betraying whoever was good to them
  virgil: It was their own side that they sold.
.
? Montaperti. That's where somebody on your side cut off the hand that was holding the flag, and four thousand of you were killed. Nobody ever found out who. You suddenly want very much to know his name.
+ "I'm alive. I could make you famous." {S rec}
  bocca*: I want the opposite. Get out of here, and don't annoy me any more. {{Inf32.94-95}}
  It's the first time that anybody has said that. Down here they don't want to be remembered.
+ Take him by the hair. {F rec}
  you*: I had his hair wound round my hand already, and I'd pulled out more than one tuft of it, and he was barking, with his eyes held down. {{Inf32.103-105}}
  Another head shouts out, "What's the matter, Bocca? Isn't it enough to make a noise with your jaws? Must you bark as well?" So you've got it. You'll take it home with you, and there's nothing that he can do.
+ Apologise. {C}
  bocca: Go away.
  You'd have liked to be the kind of man who left it at that. You take hold of his hair.
  = I was cruel, down there, in the cold. I wrote it down. I thought that somebody ought to see how far down I'd got.
.
@hide all
@bg dore
@amb off
@mus ugolino
You've gone on from there when you see two of them, frozen in the one hole.
you*: One man's head was a hat for the other's. And as people chew bread when they're hungry, the one on top had set his teeth in the other, where the brain joins on to the neck. {{Inf32.125-129}}
You ask him what the man can have done, for him to hate him like an animal. You say that if there's a reason, you'll pay him back for it up in the world, unless your tongue dries up.
you*: That sinner lifted his mouth from his savage meal, and wiped it on the hair of the head that he'd ruined at the back. {{Inf33.1-3}}
ugolino*: You want me to go over a hopeless grief again. It crushes my heart to think of it, before I've said a word. {{Inf33.4-6}}
He's Count Ugolino, of Pisa. The other one's an archbishop. They'd been in it together, and the archbishop sold him, and locked him up in a tower with four boys.
@note ugolino
@bg ugolino
There was a little slit in the wall. He'd seen several moons go by through it when he had the dream. It was a wolf, and its cubs, being hunted, and the dogs' teeth going into their sides.
ugolino*: When I woke, before it was morning, I heard my sons, who were there with me, crying in their sleep and asking for bread. {{Inf33.37-39}}
ugolino*: You're very cruel if it doesn't hurt you already, to think what my heart was telling me. And if you aren't crying, what do you ever cry at? {{Inf33.40-42}}
They'd all woken up. It was nearly the time when they were usually brought something to eat, and every one of them was afraid, because of his dream. And they heard the door at the bottom of that horrible tower being nailed up.
ugolino*: I didn't weep. I'd turned so to stone inside. They wept. And my little Anselm said, "You're looking so strange, Father. What's the matter?" {{Inf33.49-51}}
He didn't answer. He tells you that he didn't answer. Not all that day, or the night after, until the sun came up again on the world. And then a little of it got into the prison, and he saw his own face, in four other faces.
He bit both his hands, for grief. And they thought that it was hunger, and they stood up.
ugolino*: And they said, "Father, it would hurt us much less if you ate us. You dressed us in this poor flesh. You take it off." {{Inf33.61-63}}
He kept quiet then, so as not to make them sadder. That day and the next nobody said anything. "Oh, hard earth," he says, "why didn't you open?"
ugolino*: When we'd come to the fourth day, Gaddo threw himself down flat at my feet, and said, "Father, why don't you help me?" And there he died. {{Inf33.67-70}}
And he saw the other three fall, one by one, between the fifth day and the sixth. He was blind by then. He felt about for them. He called them, for two days, after they were dead.
@foot digiuno
ugolino*: And then hunger was stronger than grief. {{Inf33.75}}
@bg dore
And with his eyes crooked he takes hold of that miserable skull again. His teeth are strong on the bone, like a dog's.
? You've got children of your own. The eldest isn't twelve.
+ "They spoke to you. Four times. Didn't you say anything to them at all?" {F}
  He doesn't stop eating.
  = Those boys talked like Christ. They offered him their bodies. And he was sitting there with his teeth in his hand, thinking about an archbishop.
+ Curse Pisa. {S rec}
  you*: Ah, Pisa, you're the disgrace of everybody in the lovely country where they say sì! Since your neighbours are slow to punish you, let Capraia and Gorgona shift, and make a dam across the mouth of the Arno, and drown every single person in you! {{Inf33.79-84}}
  = Whatever he'd done, you ought not to have put his children on that cross.
+ You want to go home. {C}
  It's Easter Eve. They'll have put out the fire in the hearth, and they'll be waiting for the new one.
  = I would have given Homer and all of them, just then, to hear somebody ask me for bread.
.
@hide all
@bg courtois
@mus ice
@amb wind
Further on they're lying on their backs, and the crying doesn't let them cry. The first tears make a lump, like a visor made of glass, and fill up the whole cup under the eyebrow.
You can't feel your own face. It's like a callus. All the same, you think that there's a wind, and you ask who's making it, since there isn't any weather down here. Virgil says that you'll soon be where your eye will tell you.
~~* O souls so cruel that you've been given the last place of all, lift these hard veils off my face, so that I can let out a little of the pain that my heart's full of, before the tears freeze again! {{Inf33.110-114}}
? "Tell me who you are," you say. "And if I don't free you, may I go to the bottom of the ice." You're going there anyway. You've just swindled him.
+ "Who are you?" {S rec}
  friar: Friar Alberigo. I'm the one with the fruit. I asked my brother to dinner, and his little son, and when I called for the fruit, that was the signal.
  you: But you aren't dead!
  friar: I don't know how my body's getting on, up there. There's a devil in it. It often happens. It'll be eating, and drinking, and sleeping, and putting on its clothes. This one behind me, now, he's been iced up for years.
+ Do it. You gave your word. {C}
  You put out your hand. It's so cold that there's no feeling in it. You can't find the edge.
  = I say in the poem that I broke my word to him, and was proud of it. I'm less proud of it than I was. But I've left it in.
+ Don't do it. {F rec}
  you*: And I didn't open them for him. And it was a courtesy to be rude to him. {{Inf33.149-150}}
  Virgil doesn't say anything. You've never been sure what he thought of that.
.
?# inf9c|Ninth circle, further still|He'd asked his own brother to dinner, that friar, and called for the fruit, and it was the signal to have him killed. So what's he in this part for?
+ Betraying their family
  virgil: He did it at his own table. Down here there's hardly anything worse than that, to do it to a guest.
+ Betraying their country
  virgil: He did it at his own table. Down here there's hardly anything worse than that, to do it to a guest.
+ Betraying their guests {ok}
  virgil: You noticed. It happened at his table. That's worse, down here, than its being his brother.
+ Betraying whoever was good to them
  virgil: He did it at his own table. Down here there's hardly anything worse than that, to do it to a guest.
.
@note alberigo
@hide all
@bg lucifer
@mus lucifer
virgil*: Vexilla regis prodeunt inferni. The banners of the king of Hell are coming out towards us. Look in front of you, and see if you can make him out. {{Inf34.1-3}}
It's the hymn that they sing for the Cross, in Passion Week. You sang it yesterday. He has added one word.
@note vexilla
you*: As when a thick mist's breathing, or when it's getting dark in our half of the world, and there's a mill a long way off, that the wind's turning, that's the sort of building that I seemed to see. {{Inf34.4-7}}
They aren't banners. It's big enough to make a gale, and you get in behind Virgil, because there isn't any other shelter. You're standing over people who are right under the ice. They show through, like bits of straw in glass. Some are lying down, and some are upright, and some are on their heads, and one's bent like a bow, with his face down to his feet.
?# inf9d|Ninth circle, the bottom|These can't even speak. There's nobody further down. Whom did they betray?
+ Betraying their family
  virgil: No. It was the ones who'd been kindest to them. After that there isn't any further to go.
+ Betraying their country
  virgil: No. It was the ones who'd been kindest to them. After that there isn't any further to go.
+ Betraying their guests
  virgil: No. It was the ones who'd been kindest to them. After that there isn't any further to go.
+ Betraying whoever was good to them {ok}
  virgil: The ones who'd been kindest to them. After that there isn't any further to go.
.
And then Virgil steps out of the way, and stops you.
virgil*: Here's Dis, and here's the place where you have to arm yourself with courage. {{Inf34.20-21}}
you*: How frozen I was then, and how faint, don't ask me, reader. I don't write it, because any words would be too few. I didn't die, and I wasn't alive. Think for yourself, if you've any wit, what I was, without the one or the other. {{Inf34.22-27}}
He's sticking out of the ice from the middle of his chest. You're nearer to the size of a giant than a giant is to one of his arms.
you*: If he was as beautiful once as he's ugly now, and raised his eyebrows at the one who made him, then it's right that all grief should come from him. {{Inf34.34-36}}
He has three faces. One's red, and one's a sort of yellowish white, and one's black. There are two great wings under each of them, bigger than any sail you ever saw at sea, and there aren't any feathers on them. They're like a bat's. He keeps on flapping, and it makes three winds, and that's what freezes the lake. He's doing it himself.
You'd thought that he would say something. You've come all this way. There ought to be a speech. There's only the flapping.
you*: He was weeping from six eyes, and the tears ran down three chins, with bloody slaver. {{Inf34.53-54}}
He's chewing. There's a sinner in each of his mouths. The one in the middle has his head inside and his legs kicking, and his back's all bare to the bone. That's Judas. The other two are hanging with their heads out. Brutus twists, and he doesn't say a word. And that's Cassius.
@note lucifer
? So that's him.
+ He's bored. {F}
  = I had been afraid of him since I could talk. There was nothing there. He's a machine for making cold, and he makes it by trying to get out.
+ He's crying. {C}
  = Nobody had told me that he'd be crying. I don't think that he knows.
+ Look for the way out. {S}
  = It was the end of the road, and there was a wall of hair across it. And Virgil said, "Hold on tight. This is the stairs."
.
virgil*: But night's coming up again. It's time to go. We've seen it all. {{Inf34.68-69}}
You put your arms round his neck, as he tells you to. He waits for his moment, until the wings are wide open, and then he takes hold of the shaggy side, and climbs down him, from tuft to tuft, between the thick hair and the crust of the ice.
At the thigh, just where it turns, on the thick of the haunch, he stops. He's gasping. And with a great effort he brings his head round to where his legs were, and takes hold of the hair like somebody who's climbing up.
virgil*: Hold tight. It's by stairs like these that we have to get away from so much evil. {{Inf34.82-84}}
? You think that he's going back into Hell.
+ "Where's the ice? Why is he upside down? How did it get to be morning?" {F rec}
  virgil*: You think that you're still on the other side of the centre. You were, for as long as I was going down. When I turned myself round, you passed the point that everything heavy is drawn to, from every side. {{Inf34.106-111}}
  Hell's behind you. You're under the other half of the sky. Lucifer's legs are sticking up out of the floor. He looks extraordinarily stupid.
+ Hold on. {S}
  He goes out through a hole in the rock, and sits you down on the edge of it. You look up, expecting to see that face. You see a pair of legs, going up. You've been climbing for some time, and hadn't noticed.
+ "I'm too heavy for you." {C}
  virgil: You weigh nothing, just here. It's the middle. You will, though, in a minute. It's going to be uphill.
.
@note centre
virgil: This is where he fell out of Heaven. The land that used to be on this side was so frightened that it pulled the sea over its head, and came round to ours. And what was in here ran away from him, perhaps, and left this hole empty, and went rushing up.
He's telling you about a mountain. You don't take it in until later.
virgil*: Get up on your feet. It's a long way, and it's a bad road. {{Inf34.94-95}}
@hide all
@at none
@bg climb
@mus stars1
@amb waves
There's a place down there, as far from the Devil as his tomb is long, that nobody can see. You know it by the sound of a little stream, that comes down through a hole in the rock that it has worn away.
you*: My guide and I went in by that hidden road, to go back to the bright world. And we didn't stop to rest at all. {{Inf34.133-135}}
It takes the whole of a day and a night. You talk a little, at first, and then you don't. He goes in front. You can hear his hand on the rock.
@amb off
you*: We climbed, he first and I second, until I saw some of the beautiful things that the sky carries, through a round hole. {{Inf34.136-138}}
@bg stars
@pause 600
@foot stelle1
=* And from there we came out, to see the stars again. {{Inf34.139}}
@note stars
It's a little before dawn. It's Easter Sunday.
@fx black
@ch c12|XII|The trembling of the sea|Purgatorio 1 and 2. Easter Sunday, before sunrise
@at shore
@bg shore
@mus dawn
@amb waves
=* To run over better water, the little ship of my wits puts up her sails now, and leaves behind her a sea so cruel. {{Pur1.1-3}}
There's a colour. You'd forgotten all about colour.
you*: The sweet colour of an eastern sapphire, that was gathering in the calm face of the air, clean all the way to the first circle, gave my eyes back their joy. {{Pur1.13-16}}
It's only the sky. But you've come out of that dead air that made your eyes and your heart ache, and you stand there with your mouth open and drink it. There's one planet, low down in the east, and she's making the whole of that side laugh.
You turn to the right, to the other pole, and there are four stars there that nobody has seen since the first two people. The sky seems to be enjoying them. You're sorry for the north, up there, that never gets to look at them.
@note four
And when you look round again there's an old man standing beside you, by himself. You'd be as polite to him as any son is to his father, just from the look of him. He has a long beard with white in it, and it comes down on his chest in two halves, with his hair. The light of the four stars is so bright on his face that it might be the sun.
cato*: Who are you, that have come up against the blind river, and run away from the eternal prison? {{Pur1.40-41}}
cato: Who showed you the way? Have they broken the laws of the pit? Or has somebody changed them up in Heaven, so that you can be damned, and come on to my beach?
Virgil takes hold of you, and with his words, and his hands, and his chin, he gets your knees bent and your eyes down.
virgil: I didn't come by myself. A lady came down from Heaven, and asked me. This man hasn't seen his last evening yet, but he's been so stupid that he only just missed it.
@note cato
@foot liberta
virgil*: Be kind to him, now that he's come. He's looking for freedom, and that's a dear thing, as the man knows who gives up his life for it. {{Pur1.70-72}}
virgil*: You know it. In Utica death wasn't bitter to you, for her sake. {{Pur1.73-74}}
It's Cato. He's a pagan, and he killed himself, and he was on the wrong side in the war. And he's in charge of the beach.
? You've just come up through a wood full of suicides.
+ "How is it that you're here?" {F}
  He looks at you as if you'd asked the sun.
  = I've been asked about that by a great many clergymen. I don't know how he comes to be there. I know that he was there.
+ Keep your head down. {S rec}
  You've got soot all over your face. It seems the best thing to do.
  = I had thought that I knew who'd been let in. I hadn't been ashore five minutes.
+ Virgil's telling him about his wife. {C}
  virgil: I'm from the same circle as your Marcia. She still looks as if she's praying that you'll think of her as yours. For the love of her, let us go on through your seven kingdoms. I'll tell her how kind you were.
  cato: I was so fond of her, when I was over there, that whatever she wanted, I did. But she lives on the other side of the river now, and she can't move me any more. There's no need for flattery. If a lady in Heaven sent you, it's enough to ask for her sake.
  = Virgil had tried him with his wife. It was meant kindly. It was the wrong side of the river. Virgil didn't always know, after that, which things would work.
.
cato*: Go, then, and tie a plain rush round him, and wash his face, and get off all the dirt. {{Pur1.94-96}}
It wouldn't do to go before the first of the people up there with your eye fogged up like that. The rushes are down at the edge, he says, where the waves beat on them, in the soft mud. Nothing else can live there, because it won't bend.
And then he's gone. You get up without a word, and get close to Virgil.
@hide all
you*: The dawn was winning over the last hour of night, that ran away in front of it, so that from far off I knew the trembling of the sea. {{Pur1.115-117}}
You go down over the empty beach like people who are going back to a road that they've lost, and don't think that they've started until they're on it. In a place where there's shade, the dew's still on the grass, and Virgil puts both his hands down flat in it, very gently.
And you see what he's going to do. You hold up your face.
There are tears on it already. He washes off Hell, and there you are, underneath, the colour that you were.
@note dew
On the shore, that never saw a man sail on that water who knew how to get home again, he ties the rush round you, as somebody else wished.
you*: And what a wonder! When he'd picked the humble plant, it grew again just the same, at once, where he'd pulled it up. {{Pur1.134-136}}
? You're thinking about the other one. He'd got as far as this, too, with all his men.
+ He had better oars. {F}
  = Ulysses had seen this mountain, and he'd worked it out for himself, and he was a better sailor than I was. I'd come in underneath, holding on to somebody's coat.
+ He'd have been so happy to see it. {C}
  = I thought of them all out there, under that lovely water. They'd been nearly in. I said something for them. I don't know if it's allowed.
+ You touch the rush, to see if it's still there. {S}
  = It's a silly thing to go into Heaven in, a bit of grass. But it hadn't broken. I'd noticed that everything down there that wouldn't bend had broken.
.
@bg lafon
@mus exitu
The dawn's cheeks were white, and then they were pink, and now they've gone a sort of orange, with age. You're both still standing by the sea, like people thinking about a road, who go in their hearts and stay where they are in their bodies.
you*: And there, as when Mars burns red through the thick mist, before morning, low in the west over the floor of the sea, a light appeared to me, and I hope that I'll see it again, coming so fast over the water that no flying could match it. {{Pur2.13-18}}
You look round at Virgil, to ask him, and when you look back it's bigger, and brighter. There's something white on both sides of it, and you don't know what. And little by little, underneath, there's something else white, coming out.
virgil*: Bend, bend your knees! That's the angel of God. Put your hands together! You'll see more of these from now on. {{Pur2.28-30}}
virgil: Look how he doesn't care for any of the things that men use. He won't have an oar, or a sail, only his own wings. See how he's holding them straight up at the sky, and beating the air with feathers that don't moult.
He comes on, and he's so bright that your eye can't stand it, close to, and you have to look down. And with him there's a boat, so quick and so light that the water doesn't take any of it.
More than a hundred people are sitting in it, and they're singing, all with one voice.
~* In exitu Israel de Aegypto. {{Pur2.46-48}}
@note exitu
He makes the sign of the cross over them. They all throw themselves out on the beach. And he goes off, as fast as he came.
? They're the first people that you've seen since Thursday who were pleased to be anywhere.
+ They're singing the whole of it. {S}
  = When Israel went out of Egypt. It's the psalm for carrying the dead to church. I'd sung it behind my mother. I hadn't known that they sang it as well, on the other side, getting off.
+ They got here by ship, and you came by the drain. {F}
  = A hundred of them had come in the time that it takes to say it, and they weren't even damp. I'd been three days, and I had Lucifer's hair under my nails.
+ They look like children coming out of school. {C}
  = I'd forgotten what a crowd looks like when nobody's hitting anybody.
.
You know what it's like when a boat comes in. They all stand about on the shore and look round, like people trying something new. The sun's hitting everything with its arrows by now. And they put up their faces, and ask the two of you the way.
virgil: You may think that we know this place. But we're strangers here ourselves.
Then they notice that you're breathing. They go quite pale. They come crowding round you, as people do round a messenger who's got an olive branch, and don't mind whom they tread on. They've nearly forgotten that they were supposed to be going off to be made beautiful.
One of them comes forward to hug you, with such love in his face that you do the same.
@hide all
@bg shore
@mus casella
?! It's Casella. He was your friend. He died a little while ago.
+ Put your arms round him. => You've got your arms round yourself.
  He's still standing there. He's smiling.
+ Hold him! => Your hands have come back to your own chest.
  He steps back a little. So you step forward.
+ Once more. => There's nothing there.
  casella: You'd better leave off.
.
you*: O empty shadows, except to look at! Three times I put my hands together behind him, and three times I came back with them to my own chest. {{Pur2.79-81}}
@note casella
casella*: As I loved you in my mortal body, I love you now that I'm out of it. So I stop. But you, why are you on this road? {{Pur2.88-90}}
you: So that I can come back here again, Casella. That's why I'm on it. But why has it taken you so long?
They wait at the mouth of the Tiber, he says. That's where the angel picks them up. He's been turned down several times. He doesn't seem to mind. For three months now, though, since the Jubilee, he's been taking anybody who wanted to come.
? He was a singer. He used to set your songs. You haven't heard anything for three days but screaming.
+ "If there isn't a new law against it, sing something." {C rec}
  you*: If a new law hasn't taken it from you, or you haven't forgotten, that singing about love that used to quiet everything I wanted, comfort my soul with it a little. It's come here with its body, and it's so tired. {{Pur2.106-111}}
+ "Do you still remember how it goes?" {F}
  casella: Which?
  You don't have to say. It's one of yours.
+ "What's it like, being dead?" {S}
  casella: It's a great relief.
  And then he clears his throat. He always did that.
.
casella*: Love, that speaks to me in my mind. {{Pur2.112}}
you*: He began it so sweetly that the sweetness of it still sounds inside me. {{Pur2.113-114}}
All of them have stopped to listen. Virgil too. They look so happy, as if nothing else in the world mattered to any of them. The tide's coming in. Nobody has gone anywhere.
And then there's the old man.
@fx shake
cato*: What's this, you lazy spirits? What's this hanging about, and standing still? Run to the mountain, and get that skin off, that stops you seeing God! {{Pur2.120-123}}
@sfx birds
you*: As pigeons, when they're picking up the corn, and they've all come together to feed, quietly, without any of their usual strutting, if something frightens them, they leave their dinner at once, because they've got something more important on their minds, {{Pur2.124-129}}
you*: I saw that new lot leave the song, and go off towards the hill, like somebody who's going, and doesn't know where he'll come out. And we weren't any slower. {{Pur2.130-133}}
? It was a good song. It was about philosophy, too.
+ He was right to stop it. {F}
  = It's an odd sort of rebuke. Nobody said that it was a bad song. It was only that we'd sat down.
+ You'd have liked to hear the end. {C}
  = I never did hear the end of it. I expect to.
+ You notice that Virgil's embarrassed. {S rec}
  He's hurrying. It takes the dignity out of anything that a man does, and he minds.
  you*: What a clear, clean conscience! What a sharp bite a small fault gives you! {{Pur3.8-9}}
  = I'd never seen him in the wrong before. I think that I loved him more for it.
.
@fx black
@hide all
@ch c13|XIII|Outside the gate|Purgatorio 3 to 5. Easter Sunday, morning and afternoon
@at foot
@bg cliff
@mus mountain
@amb wind
The sun's behind you, flaming red. And you look down, and there's only one shadow on the ground.
You turn round quickly, afraid that he's gone.
virgil: Why do you still not trust me? Don't you believe that I'm with you, and looking after you? It's evening by now where they buried the body that I used to make a shadow with. It's in Naples.
You can see the grass through him. You'd stopped noticing.
virgil*: It's a madman who hopes that our reason can travel the endless road that one substance in three persons takes. {{Pur3.34-36}}
virgil*: Be content, you human race, with the fact that it's so. If you'd been able to see everything, there'd have been no need for Mary to have a child. {{Pur3.37-39}}
virgil: You've seen people who wanted to know, and it did them no good. If anybody could have, it would have been them. I mean Aristotle, and Plato, and many others.
And here he bends his head, and he doesn't say any more, and he looks troubled.
? Many others.
+ "You mean you." {C}
  He nods.
  = I've been told that reason's cold. He had more of it than anybody, and I saw what it did to his face.
+ Leave him alone with it. {S rec}
  You walk along beside him, on the side where the sun is. You make enough shadow for two.
  = I found that I'd stopped being afraid that he'd leave me. I'd begun to be afraid that I'd leave him.
+ "Then what's it for?" {F}
  virgil: It got you out of the wood.
  = He could take me as far as the edge of what he knew, and he always knew where the edge was. I've met very few theologians who could say the same.
.
@note quia
By now you've come to the foot of the mountain, and the rock's so steep that the quickest legs in the world would be no use there. The worst goat track on the coast at home is a staircase, compared with that. Virgil's looking at the ground, and working out the road in his head. You're looking up, all round the cliff.
And there's a flock of people coming, and you'd think that they weren't moving, they're so slow.
you*: As the little sheep come out of the fold, by one, and two, and three, and the others stand there timidly, with their eyes and noses down, and whatever the first one does, the others do, and they crowd up against her if she stops, quite simple and quiet, and don't know why. {{Pur3.79-84}}
They've seen the light broken on the ground on your right-hand side, as far as the rock. The ones in front stop, and pull back a bit. And the ones behind all do just the same.
@bg manfred
@mus manfred
One of them asks you to turn your head as you go, and think if you've ever seen him over there.
you*: He was fair-haired, and handsome, and noble to look at, but a blow had cut one of his eyebrows in two. {{Pur3.107-108}}
You say, very humbly, that you never have. "Now look," he says, and he shows you a wound, high up on his chest. And then he smiles.
manfred*: I'm Manfred, the grandson of the Empress Constance. {{Pur3.112-113}}
The King of Sicily! The Pope excommunicated him, more than once. He was killed at the battle of Benevento, when you were a baby, and every loyal churchman in Italy knows for a fact that he's in Hell.
manfred*: When my body had been broken by two mortal wounds, I gave myself up, weeping, to the one who's glad to forgive. {{Pur3.118-120}}
@foot braccia
manfred*: My sins were horrible. But infinite goodness has such wide arms that it takes in whatever turns to it. {{Pur3.121-123}}
@note manfred
manfred: If the shepherd of Cosenza had read that page of God properly, my bones would still be at the end of the bridge, under that big pile of stones. Everybody who went by put one on.
manfred*: Now the rain washes them, and the wind moves them, outside the kingdom, by the river, where he had them carried with the candles out. {{Pur3.130-132}}
manfred*: Their curse can't lose us so completely that eternal love can't come back, as long as hope has a bit of green in it. {{Pur3.133-135}}
manfred*: So I beg you, when you go back, go to my lovely daughter, and tell her the truth, if they're saying something else. {{Pur3.114-117}}
@carry manfred
? Her name's Constance, too. She prays for him, but she thinks it's no use.
+ "I'll tell her." {S rec}
  = I would like to have seen her face. I put it in the poem, because I had no money to go to Spain.
+ "How long did it take? To turn round?" {F}
  manfred: About as long as it takes to fall off a horse.
  = He'd had his whole life, and he did it in the last minute. It seems very unfair. I'm counting on it.
+ "Does it hurt still?" {C}
  He looks down at his chest, as if he hadn't thought about it for a while.
  manfred: It's how people know me.
  = I noticed that he kept the wounds. He was smiling when he showed them to me. I thought of somebody else who did that.
.
It matters what people pray for you down there, he says. For every year that he was stubborn, he has to stay outside for thirty. A good prayer makes it shorter.
@note prayer
@hide all
@bg cliff
@amb birds
@mus mountain
You've been listening so hard that the sun has gone up fifty degrees and you hadn't noticed. And they all shout out together, "Here's the place that you were asking about!"
It's a crack. At home, when the grapes are ripening, a man stops up a bigger hole than that in the hedge with one little forkful of thorns.
you*: You can go up to San Leo, and down to Noli, and climb Bismantova right to the top, and all you need is feet. But here a man has to fly. I mean, with the quick wings and the feathers of a great longing. {{Pur4.25-29}}
You're using your hands as well. The rock has hold of you on both sides. You get up on the ledge, and you've had it, and you ask him not to leave you there. And he points a bit further up, and says, "Just as far as that." So you go on after him on all fours, until you've got it under your feet, and you both sit down and look back at the way that you came. It usually does people good.
And there's the sun, and it's on the wrong side. It's in the north! He sees you staring at it, and he explains the whole thing, with Jerusalem on one side of the world and this on the other, and you say it all back to him, very pleased with yourself.
virgil*: This mountain's like that: it's always hard at the bottom, when you start, and the higher you go, the less it hurts. {{Pur4.88-90}}
virgil: So when it seems so pleasant that going up's as easy as floating downstream in a boat, you'll be at the end of the road. You can have your rest there.
And somebody says, from quite close by:
belacqua*: I expect you'll need to sit down before that. {{Pur4.98-99}}
There's a big rock, that neither of you had seen, and there are people in the shade behind it, sprawling about, as you do when you can't be bothered.
?# foot|The lower slopes|Manfred's sheep, and now these. None of them can go in at the gate yet. What did they all do?
+ Being thrown out of the Church
  virgil: Some of them did that, and some of them didn't. What they all did was put off being sorry.
+ Putting off being sorry {ok}
  virgil: They were all sorry in the end. It was the end that they left it to.
+ Not bothering
  virgil: Some of them did that, and some of them didn't. What they all did was put off being sorry.
+ Dying in battle
  virgil: Some of them did that, and some of them didn't. What they all did was put off being sorry.
.
One of them's sitting with his arms round his knees and his face down between them.
you: Oh, do look at him, my lord! If laziness were his sister he couldn't look more like it.
He turns his head, and slides his eyes just as far up as his thigh.
belacqua: You go on up, then. You're so brave.
You know who that is. You're still panting, but it doesn't stop you from going over to him. And when you get there, he hardly lifts his head.
belacqua*: Have you quite understood how the sun comes to be on your left shoulder? {{Pur4.119-120}}
@note belacqua
? Belacqua! He used to make necks for lutes, in Florence. He's the laziest man that you've ever met, and he only ever said about six words at a time.
+ Laugh. {C rec}
  you*: Belacqua, I don't have to be sad about you any more. But tell me, why are you sitting here? Are you waiting for somebody to show you the way, or have you only gone back to your old habits? {{Pur4.123-126}}
+ "Get up! You're saved!" {S}
  belacqua: There's no hurry.
  You can't fault it, as theology.
+ "Shouldn't you be climbing?" {F}
  belacqua: You climb. You're so good at it.
.
belacqua*: What's the use of going up, brother? The angel at the gate wouldn't let me in. I have to wait out here as long as I waited in my life, because I put off being sorry till the end. {{Pur4.127-132}}
Unless somebody prays for him, he says. It has to come from a heart that's in a state of grace. The other sort's no good. Nobody listens to them. He doesn't look at you. He doesn't like to ask.
@carry belacqua
virgil: Come along now. Look, the sun's touching noon.
@hide all
@bg storm
@amb wind
@mus mountain
You've left them behind, and you're following your guide, when somebody points a finger, and shouts, "Look! The light isn't shining on the left of that one behind! He walks as if he were alive!"
They're all staring. They're staring at you, and only you, and the broken light. You slow down.
virgil*: Why's your mind so tangled up, that you walk so slowly? What does it matter to you what they're whispering? Come along behind me, and let the people talk. Stand like a firm tower, that never shakes its top because the winds are blowing. {{Pur5.10-15}}
? What can you say, except, "I'm coming"?
+ "I'm coming." {S rec}
  You say it, and you go that colour that can sometimes get a man forgiven.
  = Let the people talk. He'd told me so. I've had it by me ever since, and I'm still no good at it.
+ "But they are talking about me." {F}
  virgil: Yes. And were they saying anything that you didn't know?
  = He'd hit on it, of course. They weren't even being rude. I just can't hear my name in a crowd and keep my feet moving.
+ Wave to them. {C}
  virgil: Oh, for goodness' sake.
  = They looked so surprised, poor things. It had been a long time since they'd had anything to point at.
.
@amb rain
@mus miserere
There are more of them coming across the slope, a little in front, singing the Miserere, a verse on this side and a verse on that. Then they see that you don't let the light through, and it turns into one long, hoarse "Oh!"
They come running at you like shooting stars, the ones who died by violence, and were sorry with their last breath. And they all want you to take something home. One of them bled to death in a marsh, near Padua, with his feet caught in the reeds. He lay there and watched his own blood make a lake on the ground.
And there's one who doesn't push.
buonconte*: I was from Montefeltro. I'm Buonconte. My wife doesn't care about me, and nor does anybody else, so I go along with these with my head down. {{Pur5.88-90}}
You were at Campaldino. You were twenty-four, and in the front line, and very frightened. He commanded the other side. They never found his body.
? You've always wondered.
+ "What happened to you?" {F rec}
  you*: What force or what chance took you so far from Campaldino, that nobody ever knew where you were buried? {{Pur5.91-93}}
+ "I was there. I'm sorry." {C}
  buonconte: Were you? I hope you ran. No, that's right, you won.
  He says it without any bitterness at all. He seems to be thinking of it as something that he once did as a boy.
+ "But your father's in Hell." {S}
  You were talking to him on Saturday. Saint Francis came for him, and lost the argument.
  buonconte: I know. He had a much better case than I did.
.
buonconte*: I got as far as where the stream loses its name, on foot, with a hole in my throat, bleeding along the plain. {{Pur5.97-99}}
buonconte*: I couldn't see, and I couldn't speak. I ended on the name of Mary, and there I fell, and my flesh was left by itself. {{Pur5.100-102}}
@foot lagrimetta
buonconte*: I'll tell you the truth, and you tell it again among the living. God's angel took me, and the one from Hell was shouting, "You, from Heaven, why are you robbing me? You're carrying off the part of him that lasts, for one little tear that takes him from me!" {{Pur5.103-107}}
@carry buonconte
@note buonconte
@fx flash
So the devil had to be content with the body. He covered the valley with fog, and turned the air into water, and the ditches couldn't hold it. And the river found that man at the mouth of the stream, frozen, and pushed him down into the Arno, and undid the cross that he had made out of his arms.
@hide all
@bg pia
@amb off
@mus pia
There's a third one, who has been waiting for the men to finish.
pia*: When you've gone back to the world, and had a rest after your long journey, remember me. I'm Pia. {{Pur5.130-133}}
pia*: Siena made me, and the Maremma unmade me. He knows about it, who had put his ring on my finger, and married me. {{Pur5.134-136}}
@note pia
That's all. She doesn't say what he did.
She's the only one so far who has thought that you might be tired.
@carry pia
? It comes to seven lines. You've had whole cantos from people who asked for less.
+ "I'll remember." {C rec}
  = Pia. Siena made her, and the Maremma unmade her. I haven't added anything. I didn't want her to feel that she'd been a trouble.
+ "What did he do to you?" {F}
  pia: He knows.
  She says it as if that were a pity for him.
  = She could have had him in Hell by name, for as long as there are books. She only said, he knows.
+ "I haven't had a rest yet." {S}
  pia: No. I said, when you have.
  = I haven't had one yet. But I've remembered her every day, so I've done it the wrong way round.
.
@fx black
@hide all
@ch c14|XIV|The valley of the kings|Purgatorio 6 to 8. Easter Sunday evening
@at foot
@bg storm
@mus mountain
@amb wind
you*: When a game of dice breaks up, the one who has lost stays behind, feeling sorry for himself, and goes over the throws again, and learns, sadly. And everybody else goes off with the winner. One walks in front of him, and one tugs him from behind, and one at his side says, remember me? {{Pur6.1-6}}
you*: He doesn't stop, and he listens to this one and that one, and the one that he gives his hand to goes away. That's how I was in that thick crowd. I turned my face to them, here and there, and I promised, and so I got loose. {{Pur6.7-12}}
They all wanted the same thing. They wanted somebody to ask somebody to pray for them.
? You ask Virgil something that has been bothering you. "It says in your book that praying doesn't change what Heaven has decided."
+ "So are they wrong, or didn't I understand you?" {F rec}
  virgil: What I wrote was quite plain, and they aren't wrong. The fire of love can pay in one moment what they'd have to pay by waiting. And in my book it was somebody who was cut off from God, so it couldn't get through.
  virgil: Don't stop at that, though. Wait until she tells you. I mean Beatrice. You'll see her up at the top, laughing.
+ "Let's go faster." {S rec}
  virgil: We'll go as far as we can today. But it's further than you think. You'll see the sun come round again before you're up there.
  You hadn't even told him that it was because of her.
+ "Is anybody praying for you?" {C}
  He puts out a hand to help you over a rock.
  virgil: Mind that one. It's loose.
.
@hide all
@bg sordello
@amb off
@mus late
There's one soul sitting all by himself, a little way off, looking at you. He'll know the quickest way.
you*: O Lombard soul, how you held yourself, so proud and scornful, and how slow and noble the way you moved your eyes! He didn't say anything to us, but he let us go by, only watching, like a lion when he's lying down. {{Pur6.61-66}}
Virgil goes over anyway, and asks him the best way up. He doesn't answer the question. He wants to know what your country is, and who you are. And your gentle guide gets as far as one word.
virgil*: Mantua... {{Pur6.72}}
And that shadow, so shut up in himself, jumps up out of the place where he was sitting.
sordello*: You're from Mantua! I'm Sordello, from your own country! {{Pur6.74-75}}
@note sordello
And they've got their arms round each other. They haven't even asked each other's names. It was enough to hear the sound of the town.
And you lose your temper. You stop the poem in the middle, and shout.
@fx shake
@foot serva
you*: Ah, slave Italy, you inn full of grief, you ship with no pilot in a great storm! You're not the lady of the provinces, you're a brothel! {{Pur6.76-78}}
you*: That noble soul was so quick, just for the sweet sound of his own town, to make a fuss of his fellow citizen. And now the living can't be in you without a war, and they gnaw at each other, inside one wall and one ditch. {{Pur6.79-84}}
You go on for seventy-five lines. You shout at the Emperor for not coming. You ask God if he's looking the other way. Every town's full of tyrants, and every peasant who joins a party thinks that he's Marcellus. And then you get to your own.
you*: My Florence, you can be quite pleased with this digression. It doesn't touch you. {{Pur6.127-128}}
How clever they are, there! They make such fine laws in October that they don't last to the middle of November.
you*: And if you remember rightly, and you can see the light, you'll see that you're like that sick woman who can't find any rest on her feathers, and keeps turning over, to try and get away from the pain. {{Pur6.148-151}}
? You've run out of breath. Virgil and Sordello are exactly where you left them. They're still hugging.
+ Say that you're sorry. {C}
  Nobody noticed. They're asking each other about a street.
  = I'd been away from home for ten years when I wrote that. I read it over sometimes, and it's all true. I'd give every line of it to have somebody jump up like that when I said the name of my town.
+ You aren't sorry at all. {F}
  = People tell me that it's the best thing in the canto. I'd have cut it, if there'd been somewhere that I could go and live.
+ You feel a good deal better. {S}
  = I've never yet been so angry with Florence that I didn't sit down afterwards and work out how old my house was.
.
They've hugged three or four times by now, and it occurs to Sordello to stand back and say, "Who are you?"
virgil*: I'm Virgil. And I didn't lose Heaven for any wrong that I did, but for not having faith. {{Pur7.7-8}}
And he's like somebody who sees a thing suddenly, right in front of him, and believes it, and doesn't believe it, and says, it is, it isn't. And he gets down, and puts his arms where a humble man puts them.
sordello: O glory of the Latins! You showed what our language could do! What have I ever done that I should see you? If I'm fit to hear you talk, tell me if you've come from Hell, and which cloister.
Virgil tells him. It's a place that isn't sad with torments, but only with the dark. He's there with the little children who were bitten by death before anybody had washed them. He's never put it like that to you.
@bg valley
@mus salve
@amb crickets
sordello*: But look how the day's going down already. And you can't go up at night. {{Pur7.43-44}}
virgil: Why? Would somebody stop us? Or wouldn't we be able to?
you*: And the good Sordello drew his finger along the ground, and said, "You see? You couldn't cross even this line, once the sun's gone." {{Pur7.52-54}}
It isn't that there's anything in the way, he says. It's only the dark. It ties a knot in your will. You could go down again, if you liked, and wander about the slope.
So he takes you along a path that's half steep and half flat, to the edge of a little hollow in the side of the hill, and there you are.
you*: Gold, and fine silver, scarlet, and white, and indigo, and clear polished wood, and an emerald when it's just been broken, would all be beaten for colour by the grass and the flowers down in that hollow. {{Pur7.73-78}}
you*: And nature hadn't only painted there. She'd taken the sweetness of a thousand smells, and made one that nobody knows. {{Pur7.79-81}}
~* Salve, Regina. {{Pur7.82-84}}
They're sitting in the grass and the flowers, singing. They're kings. You couldn't see them from outside. They were all too busy to say their prayers.
sordello: You can look at them better from up here. That one who's sitting highest, and not moving his mouth when the others sing, that's the Emperor Rudolf. He could have healed Italy. And the one who's trying to cheer him up is the King of Bohemia. They were at war for years. He killed him.
There's a king with a small nose, beating his chest, and one with a big nose, singing in time with somebody who used to be his enemy. There's Henry of England, by himself. He lived a very simple life.
sordello*: It isn't often that goodness comes up again through the branches. The one who gives it wants it like that, so that people will ask him for it. {{Pur7.121-123}}
@note kings
@bg angelus
@mus telucis
@foot disio
you*: It was already the hour that turns the longing back in people who are at sea, and makes their hearts soft, on the day when they've said goodbye to their dear friends. {{Pur8.1-3}}
you*: And it wounds the new pilgrim with love, if he hears a bell a long way off, that seems to be crying for the day that's dying. {{Pur8.4-6}}
@sfx bell
You stop hearing what Sordello's saying. One of them has stood up, and he's asking them with his hand to listen. He puts his palms together and lifts them, and looks to the east, as if he were saying to God, I don't care about anything else.
~* Te lucis ante terminum. {{Pur8.13-14}}
@note telucis
Before the ending of the day, Creator of the world, we pray. It's Compline. They're singing it in Florence too. It's the first time in four days that it has been the same time for everybody.
? You were made to learn it as a boy.
+ Sing it with them. {S rec}
  You don't remember the third verse. You never did.
  = There was a bell, and somebody was singing, and I wasn't at home. I've heard it in eleven cities since then. It's always the same bell.
+ Listen. {F}
  It takes you right out of your own mind. The others follow him, softly, all through the hymn, with their eyes on the wheels of Heaven.
  = I'd heard a thousand people scream since Friday. And then there was one man, singing to himself in a field, and a lot of kings joining in.
+ Think of your wife. {C}
  Her name's Gemma. She'll be putting the children to bed. You notice that you haven't mentioned her.
  = I never mention her. I've noticed that people notice. It's because I had something to say about everybody else.
.
you*: Reader, sharpen your eyes to the truth here. The veil's so thin now that it's easy to pass through. {{Pur8.19-21}}
@bg valley
@amb off
That noble army stops singing. They've gone pale, and they're all looking up, waiting for something.
you*: And I saw two angels come out from above, and come down, with two flaming swords, and the points were broken off them. {{Pur8.25-27}}
you*: Their clothes were as green as little leaves that have only just been born, and their green wings beat them, and blew them out behind. {{Pur8.28-30}}
One of them comes down just over your heads, and the other one on the far side, so that everybody's in the middle. You can see their yellow hair perfectly well. But when you look at their faces, your eye gets lost.
sordello*: They both come from Mary's lap, to guard the valley, because of the snake that's going to come any minute. {{Pur8.37-39}}
You don't know which way it's coming. You turn round, and you get right up against Virgil's shoulders. You've gone like ice.
sordello: Let's go down now, among the great shadows, and talk to them. They'll be very glad to see you.
It's only three steps. And there's a man there, looking hard at you, as if he were trying to think who you are. It's getting dark. It isn't too dark for that.
@mus late
you*: He came towards me, and I went towards him. Nino, you good judge, how glad I was when I saw that you weren't with the wicked! {{Pur8.52-54}}
@note nino
nino: How long is it since you came over all that water?
you: Oh, I came by the sad places. I got here this morning. And I'm still in my first life.
And he and Sordello both step back. One of them turns to Virgil, and the other one shouts to somebody who's sitting down, "Get up, Currado! Come and see what God has done!"
nino*: When you're back on the other side of those wide waters, tell my Giovanna to pray for me, there where they answer the innocent. {{Pur8.70-72}}
She's his little girl. She's nine.
nino*: I don't think that her mother loves me any more. She's changed her white veil, and she'll be sorry, poor thing. You can tell easily enough from her how long the fire of love lasts in a woman, if the eye, or the touch, doesn't light it again. {{Pur8.73-78}}
He says it with a straight sort of anger. He keeps it in proportion.
@carry nino
? He was a colonel, more or less, and a judge. He was Ugolino's grandson, and got out of Pisa in time.
+ "I'll find her. I'll tell her." {S rec}
  = She'd lost everything by then, and she was living on what the city of Florence gave her. I hope that somebody read it to her. She'd be thirty now.
+ "Don't be hard on her mother." {C}
  nino: Would you be?
  = He thought that he'd been forgotten. She had to marry somebody. I was careful to write down that he was unhappy, and not that he was right.
+ You think of what's in the bottom of the ice. {F}
  = His grandfather was down there with his teeth in an archbishop. And he was up here, in a field, asking for a little girl to say her prayers. It was the same family. It's a thing that I've come back to.
.
You keep looking up. The four stars that were there this morning have gone down, and there are three others where they were, and the whole pole's burning with them. Virgil's telling you about it when Sordello pulls him over.
sordello*: Look, there's our enemy! {{Pur8.95}}
@mus siren
He points. On the side where the little valley hasn't got a wall, there's a snake. It might be the same one that gave Eve the bitter food.
you*: It came through the grass and the flowers, like a streak of evil, turning its head every so often, and licking its back, like an animal that's making itself sleek. {{Pur8.100-102}}
? It comes every night, they say. It's quite small.
+ Watch the snake. {F}
  It's taking its time. It's the only thing in the valley that seems at home.
+ Watch the kings. {C}
  They've been emperors, some of them. They're holding on to one another's sleeves.
+ Watch the angels. {S rec}
  you*: I didn't see, and so I can't say, how the hawks of Heaven moved. But I saw very well that they had both moved. {{Pur8.103-105}}
.
@sfx wing
you*: When it heard the green wings cutting through the air, the snake ran off. And the angels turned, and flew back up to their places, side by side. {{Pur8.106-108}}
And that's all. They let it come, and it never gets in.
Currado hasn't taken his eyes off you, the whole time. He's a Malaspina. He'd like some news from his own valley.
you: I've never been there. But is there anywhere in Europe where they haven't heard of your family? Everybody shouts about them. They haven't lost their good name for their purse, or for their sword.
currado*: Now go. The sun won't lie down seven times in the bed that the Ram covers with all his four feet, before that polite opinion of yours is nailed into the middle of your head, with bigger nails than other people's talk. {{Pur8.133-138}}
It's about six years off. You'll knock at their door with nothing in your hands, and they'll take you in.
@fx black
@hide all
@ch c15|XV|Three steps|Purgatorio 9 to 12. Easter Monday morning
@at gate2
@bg dream
@mus late
@amb off
You've got something of Adam about you still. You lie down on the grass, where the five of you were sitting, and you go to sleep.
you*: At the hour when the swallow begins her sad songs, near the morning, remembering her old troubles, perhaps, and when our mind is more of a pilgrim from the flesh, and less taken up with thoughts, and what it sees is nearly prophecy, {{Pur9.13-18}}
you*: I seemed to see in a dream an eagle, hanging in the sky, with gold feathers, and its wings open, ready to drop. {{Pur9.19-21}}
It wheels a little. And then it comes down, as terrible as lightning, and snatches you up into the fire. And you and it both burn, and you burn so well in your dream that you wake up.
You go as white as somebody who's freezing. You aren't where you were. The sun's more than two hours high, and you're looking at the sea. There's only Virgil.
virgil: Don't be frightened. We're in a good place. You've got to Purgatory. Look, that's the cliff that goes all the way round, and there's the way in, where it looks split.
virgil: It was just before dawn, when you were asleep on those flowers. A lady came. She said, "I'm Lucy. Let me take this man who's sleeping. I'll make the road easier for him." Sordello stayed where he was, and all the others. She took you, and came up, and I walked in her footsteps.
virgil: She put you down here. And her lovely eyes showed me that open door. And then she went, and so did your sleep.
@note lucy
? You've been carried up a cliff by a saint, in your sleep, and you missed it.
+ "What did she look like?" {C}
  virgil: In a hurry.
+ "Why didn't you wake me?" {S}
  virgil: You'd have wanted to walk.
+ "Then I didn't climb it at all." {F}
  virgil: No. You'd climbed as far as you could. I noticed that nobody came for you until you had.
.
@bg gate2
@mus steps
What looked like a crack in a wall is a gate. There are three steps up to it, of different colours. And there's a doorkeeper, who isn't saying a word.
you*: And as I opened my eyes on him, more and more, I saw that he was sitting on the top step, and his face was such that I couldn't bear it. And he had a bare sword in his hand, that threw the light back at us, so that I kept on trying to look at him, and it was no use. {{Pur9.79-84}}
~* Say it from there. What do you want? Who's bringing you? Take care that coming up here doesn't do you harm. {{Pur9.85-87}}
virgil: A lady from Heaven, who knows about these things, told us just now, Go that way, that's the gate.
~* And may she help you on your way. Come up to our steps, then. {{Pur9.91-93}}
you*: The first was white marble, so clean and polished that I saw myself in it, just as I look. {{Pur9.94-96}}
you*: The second was darker than purple, of rough, burnt stone, cracked along its length and across. {{Pur9.97-99}}
you*: The third, that lies heavy on the top, was porphyry, as it seemed to me, and flaming, like blood that leaps out of a vein. {{Pur9.100-102}}
@note steps
? He's got both his feet on that one, and he's sitting on the threshold, and it might be diamond. You know what the steps are. You've known since you were seven.
+ The white one. You look at yourself. {F}
  You've got a big nose, and you've got a bad temper, and you've been a great disappointment to somebody.
+ The cracked one. You're sorry. {S}
  It's broken both ways. It makes a cross. You hadn't expected that it would hold you up.
+ The red one. {C}
  It's the colour of what it cost.
.
Virgil gets you up them. You were willing enough. "Ask him humbly," he says, "to draw the bolt."
you*: I threw myself down at his holy feet, and asked him, for mercy's sake, to open it to me. But first I hit myself on the chest, three times. {{Pur9.109-111}}
@fx flash
@p 7
~* Mind that you wash these wounds, when you're inside. {{Pur9.112-114}}
He's written on your forehead with the point of his sword. Seven Ps. P is for peccatum, a sin. They sting.
@note ps
His robe's the colour of ash, or of earth when you dig it up dry. He takes two keys out from under it. One's gold and one's silver, and he tries the white one, and then the yellow one. One of them's worth more, he says. But the other one takes a lot more skill and brains to turn, because it's the one that undoes the knot.
~* I have them from Peter. And he told me to make mistakes by opening it, and not by keeping it shut, as long as people come and lie down at my feet. {{Pur9.127-129}}
~* Go in. But I warn you that anybody who looks back goes out again. {{Pur9.131-132}}
@sfx gate
@mus tedeum
It's made of strong metal, and it roars. When they robbed the treasury at Rome the doors didn't make such a fuss. It isn't opened very often. People will go on loving the wrong things.
you*: I turned, listening to that first thunder, and I seemed to hear, in a voice that was mixed with the sweet sound, Te Deum laudamus. It was just as when they're singing with an organ, and now you can hear the words, and now you can't. {{Pur9.139-145}}
You hear the gate shut. If you'd looked round at it, what excuse could you have found?
@bg annunciation
@at pur1
@mus steps
@amb off
You go up through a split rock that sways from side to side, like a wave going out and coming in, and you have to lean one way and then the other. It takes half the morning. The old moon has gone back to bed by the time that you're through that needle's eye.
And you come out on a white ledge, about as wide as three men lying down, and lonelier than a road in the desert. You're tired out, and neither of you knows which way to go. And you haven't moved a foot when you notice the bank.
It's white marble, and it's covered with carvings. They're so good that they'd put nature to shame, let alone any sculptor.
you*: The angel who came to earth with the decree of the peace that people had been weeping for, for so many years, that opened Heaven after its long ban, was carved there in front of us so truly, and with such a gentle look, that he didn't seem to be an image that keeps silent. {{Pur10.34-39}}
you*: You'd have sworn that he was saying Ave. Because she was there, too, who turned the key to open the high love. And you could see in the way that she held herself the words, Ecce ancilla Dei, as clearly as a seal in wax. {{Pur10.40-45}}
virgil: Don't fix on only one place.
You walk past him, to see the next. There's a cart, and oxen, pulling the holy ark, and seven choirs in front. Your ears say that they aren't singing, and your eyes say yes, they are. It's the same with the smoke of the incense. Your eyes and your nose are quite unable to agree about it.
you*: In front of the blessed vessel went the humble psalmist, dancing, with his robe hitched up, and he was more than a king there, and less. And across from him, carved at the window of a great palace, Michal was watching, like a scornful, bitter woman. {{Pur10.64-69}}
@bg trajan
And behind Michal there's something else, shining white. It's the Emperor Trajan, on his horse, going off to war, with a crowd of knights round him, and the gold eagles over them moving in the wind. And there's a little widow, holding on to his bridle, in tears.
you*: The poor thing, in the middle of them all, seemed to be saying, "Sir, give me justice for my son, who's dead. It breaks my heart." And he seemed to answer, "Wait now until I come back." {{Pur10.82-86}}
you*: And she said, like somebody whom grief is hurrying, "And if you don't come back, sir?" And he said, "Whoever's in my place will do it for you." And she said, "What good will another man's goodness do you, if you forget your own?" {{Pur10.86-90}}
you*: And then he said, "Now take heart. I must do my duty before I go. Justice wants it, and pity's holding me here." {{Pur10.91-93}}
@note carvings
? All that, and it's a stone. It isn't even coloured.
+ You could look at it all day. {F rec}
  He who has never seen anything new made it, that talk that you can see. It's new to you, because you don't have it here.
  = I'm a man who works in words. I've tried since then to make them stand still like that, and the best I can do is to get them to go by slowly.
+ He got down off his horse. {C}
  = He had an army waiting. And she had hold of the bridle, and she wouldn't let go. I met him later. I'd no idea, when I was standing there, that I'd meet him.
+ That girl said yes. That's what's in all three of them. {S}
  = A girl, and a king dancing, and an emperor stopping for a widow. I stood there like a man reading a sentence, and I hadn't got to the verb.
.
virgil: There are a lot of people coming, on this side. They're walking very slowly. They'll send us on to the next step.
@bg terrace
@mus pride
You look. You always do like to see something new.
Reader, don't let it put you off, when you hear how God wants the debt to be paid. Don't think about how it hurts. Think about what comes after. Think that at the very worst it can't go on past the last day.
you: Master, that thing that I can see coming doesn't look like people. I don't know what it is.
virgil: It bends them to the ground, so that at first my own eyes argued about it. Look hard, and untangle what's coming along under those stones. You can see now how each of them's beating his breast.
?# pur1|First terrace|They've got rocks on their backs, and they can't lift their heads. What are they getting rid of?
+ Greed
  virgil: Pride. They looked down on people. Now they're finding out what's down there.
+ Sloth
  virgil: Pride. They looked down on people. Now they're finding out what's down there.
+ Pride {ok}
  virgil: Pride. It's the heaviest thing there is, so it comes first.
+ Envy
  virgil: Pride. They looked down on people. Now they're finding out what's down there.
.
@foot farfalla
you*: Proud Christians, poor and tired, who are sick in the mind's eye, and trust yourselves to steps that go backwards! Don't you understand that we're caterpillars, born to make the butterfly of an angel, that flies up to justice without a shield? {{Pur10.121-126}}
you*: As you sometimes see a figure holding up a ceiling, or a roof, instead of a bracket, with its knees up against its chest, and it isn't real, but it makes a real pain in whoever sees it, that's how I saw them. {{Pur10.130-135}}
Some of them are bent more, and some less, according to what they've got on their backs. And the most patient of them all looks as if he's crying, "I can't any more."
@foot padre
~~* Our Father, who are in Heaven, not shut in there, but out of the greater love you have for the first things you made, may your name and your power be praised by every creature. {{Pur11.1-5}}
~~* Give us our manna today. Without it, in this rough desert, the one who works hardest to go forward goes backwards. And as we forgive everyone the wrong that they've done us, forgive us too, in your kindness, and don't look at what we deserve. {{Pur11.13-18}}
~~* This last part, dear Lord, isn't for us. We don't need it any more. It's for the ones who've stayed behind. {{Pur11.22-24}}
@note father
? They're praying for you. They can hardly breathe.
+ "What could we do for them?" {C rec}
  you: We really ought to help them wash off the marks that they brought from here, so that they can go up to the stars, clean and light.
  = I've never been so ashamed as I was at hearing that prayer. They could have left it out.
+ Bend down. {S rec}
  To talk to one of them, you've got to get your head as low as his. You go along like that. It's extraordinary how much there is to see on the ground.
  = I walked beside them bent double. I had nothing on my back. It took me some time to straighten up again, and I didn't do it all at once.
+ Look at the wall again. {F}
  They're going past it. They can't lift their heads to see it. It's just above them the whole way round.
  = There was God's humility on the wall, and there was our pride going past it, under a rock. I didn't need to have it explained.
.
Somebody twists himself round under his weight, and sees you, and knows you, and calls out. He has to strain to keep his eyes on you.
you*: Oh! Aren't you Oderisi, the glory of Gubbio, and the glory of that art that they call illumination in Paris? {{Pur11.79-81}}
oderisi*: Brother, the pages that Franco of Bologna paints are the ones that smile now. The glory's all his, and mine's a part of it. I wouldn't have been so polite about it when I was alive. {{Pur11.82-86}}
oderisi*: The empty glory of what men can do! How short a time the green lasts at the top! Cimabue thought that he held the field in painting, and now it's all Giotto, and nobody can see the other. {{Pur11.91-96}}
oderisi*: And so one Guido has taken the glory of our language from the other. And perhaps somebody's been born who'll chase them both out of the nest. {{Pur11.97-99}}
@note oderisi
? He's looking at the ground, so you can't tell if he knows who he's talking to.
+ "Do you know who it is?" {F}
  You ask him as if you were only curious.
  oderisi: Does it matter? He'll be out of the nest too.
+ Say nothing at all. {S}
  Your ears are hot. It's a good thing that you're both bent over.
+ "Thank you. I needed to hear that." {C rec}
  you*: What you say is true, and it puts a good humility in my heart, and brings down a great swelling. {{Pur11.118-119}}
.
oderisi*: The noise that the world makes is only a breath of wind, that comes from here and then from there, and changes its name because it changes its direction. {{Pur11.100-102}}
oderisi*: What more fame will you have, in a thousand years, if you're old when your flesh peels off you, than if you'd died before you'd stopped saying num-num and chink-chink? {{Pur11.103-106}}
@hide oderisi
@bg salvani
He shows you who's walking ahead of him, taking such little steps. It's Provenzan Salvani. All Tuscany used to ring with him, and now they hardly whisper his name in Siena, and he was the lord of it.
you: But he was proud to the end. How did he get in here so soon?
oderisi*: When he was living in the greatest glory, he put down all his shame, and of his own free will he went and stood in the marketplace at Siena. And there, to get his friend out of the pain that he was suffering in Charles's prison, he made himself tremble in every vein. {{Pur11.133-138}}
He begged. He put down a carpet, and he sat there, and asked everybody who came past.
oderisi*: I won't say any more. I know that I'm speaking darkly. But before very long your neighbours will see to it that you can explain it for yourself. {{Pur11.139-141}}
You don't quite follow.
@note salvani
@hide all
@bg terrace
@mus pride
You've been going along together like two oxen in a yoke. And Virgil says, "Leave him now, and go on. Everybody has to row his own boat here." You stand up straight, as you're supposed to when you walk. Your thoughts stay bent over.
And there are more pictures, on the floor, as there are on the graves of people in church. The proud are down there, for you to walk on. Lucifer, falling out of the sky like lightning. Nimrod, looking at his tower, with everybody staring at him. Niobe, among all her dead children. Troy, in ashes. The dead seem dead, and the living alive.
virgil: Lift up your head! There isn't time to go along like that. Look, there's an angel, getting ready to come to us. Put some reverence on your face. Think that today never dawns again.
@mus beatitude
you*: The beautiful creature was coming towards us, dressed in white, and his face was like the morning star when it seems to tremble. {{Pur12.88-90}}
~ Come. The steps are close by, and it's easy to go up now. Very few people come, when they're asked. O human race, born to fly up, why do you fall down at such a little wind?
@sfx wing
@p 6
~* Beati pauperes spiritu. {{Pur12.110-111}}
How different these doors are from the ones in Hell! You go in with singing here. It was howling, down there.
you*: Master, tell me, what heavy thing has been taken off me? I hardly feel tired at all, walking. {{Pur12.118-120}}
virgil: When the Ps that are left on your face have all been wiped off, as the first one has, your feet will be so ruled by your good will that they won't be tired. They'll be delighted.
you*: Then I did what people do who are walking about with something on their head that they don't know about, only other people's signs make them suspect. And the hand helps to make sure, and feels about, and finds. {{Pur12.127-131}}
You spread out your fingers, and you count. Six. Virgil's watching you do it, and smiling.
@note beatitude
@fx black
@hide all
@ch c16|XVI|Eyes sewn shut|Purgatorio 13 to 15. Easter Monday, afternoon
@at pur2
@bg envious
@mus envy
@amb off
The second ledge is the colour of a bruise. There are no carvings on it. It wouldn't be any use. There's nobody about, and the road's quite smooth. Virgil looks up at the sun and asks it, very politely, which way to go.
You've done about a mile, and it's been quick work, because you were so willing. And something flies towards you. You can hear it, and you can't see it, and it's asking people to dinner, in the kindest way.
~* Vinum non habent! {{Pur13.28-30}}
They have no wine! It's what she said at Cana, when she noticed, and nobody else had. It goes by over your heads, and you can hear it saying it again, a long way behind you. And then there's another one, and it doesn't stop either. And then a third.
~* Love the people who've done you harm! {{Pur13.35-36}}
virgil: Now fix your eyes through the air, as hard as you can. You'll see some people sitting in front of us, all along the rock.
You hadn't seen them. Their cloaks are the same colour as the stone. And you can hear them, calling, Mary, pray for us, and Michael, and Peter, and all the saints. There can't be a man on earth so hard that he wouldn't have been sorry for what you see then.
you*: They seemed to be covered with coarse haircloth, and each of them was holding the next one up with his shoulder, and the rock was holding up all of them. {{Pur13.58-60}}
It's just as the blind beggars sit, on feast days, outside a church. The sun doesn't do them any good.
you*: For all of them have an iron wire through their eyelids, and it sews them shut, as they do with a wild hawk that won't keep still. {{Pur13.70-72}}
?# pur2|Second terrace|What did they do with their eyes, that they've got to be shut?
+ Envy {ok}
  virgil: It's in the word. Invidia. It's looking at somebody the wrong way.
+ Lust
  virgil: Envy. It's in the word. Invidia. It's looking at somebody the wrong way.
+ Greed
  virgil: Envy. It's in the word. Invidia. It's looking at somebody the wrong way.
+ Pride
  virgil: Envy. It's in the word. Invidia. It's looking at somebody the wrong way.
.
The voices that flew over are the whip for it, he says. So the whip's made of love.
They couldn't bear to see anybody else be happy. The tears squeeze out through the stitches, and run down.
@note envy
? It seems rude to walk about in front of people who can't see you.
+ "Is there anybody here from Italy?" {F rec}
  sapia*: My brother, we're all citizens of one true city. You mean, somebody who lived in Italy as a stranger. {{Pur13.94-96}}
+ Tell them that you're here. {C}
  You say it quite loudly, as people do to the blind. A chin comes up, a little way along.
  sapia: There's no need to shout.
+ Ask Virgil. {S rec}
  You haven't even opened your mouth.
  virgil*: Speak, and be short, and to the point. {{Pur13.78}}
  You wonder which of the three he thinks you'll have trouble with.
.
She's lifting up her chin, as the blind do when they're waiting for somebody.
sapia*: I wasn't wise, though my name was Sapia. I was much happier about other people's bad luck than about my own good luck. {{Pur13.109-111}}
She was from Siena, and getting on in years. Her neighbours were out in a field, near Colle, in a battle. And she was at the window, praying to God for what he wanted already. They were smashed to bits. She watched them being chased.
sapia*: And I was so happy that I turned up my cheeky face, and shouted at God, "Now I'm not afraid of you any more!" like the blackbird when there's a bit of fine weather. {{Pur13.119-123}}
sapia: I made my peace at the last minute. And I'd still be outside, if it weren't for Peter the comb-seller. He was sorry for me. He put me in his prayers.
@note sapia
She'd like to know who you are, going about asking questions, with your eyes open, she believes, and breathing when you talk.
? She has asked you straight out.
+ "They'll take away my eyes here too, but not for long." {F rec}
  you*: I haven't done much wrong with them, by looking with envy. I'm much more afraid of what's underneath. That load down there is weighing on me already. {{Pur13.133-138}}
  You're going to be on the first ledge, you think. For quite some time.
+ "I was never envious of anybody." {C}
  sapia: No. You always thought that there wasn't anybody.
  She can't see your face, and she's got it exactly.
+ "I'm alive. Is there anything I can do for you?" {S rec}
  sapia: What a strange thing to hear! It must mean that God's very fond of you.
.
sapia*: So help me with a prayer sometimes. And I ask you, by whatever you want most, if you ever walk on Tuscan ground, give me back my good name with my family. {{Pur13.147-150}}
sapia: You'll find them with those silly people who've put all their hopes in a harbour in a swamp.
@carry sapia
@hide sapia
There are two old men further along, with their heads together, discussing you.
~~* Who's this, going round our mountain before death has given him wings, and opening and shutting his eyes as he likes? {{Pur14.1-3}}
~~* I don't know who he is, but I know that he isn't by himself. You ask him. You're nearer. And speak to him nicely, so that he'll talk. {{Pur14.4-6}}
They put up their faces. They'd love to know where you're from.
you: There's a little river that starts up in the Falterona, and a hundred miles isn't enough for it. I'm from beside that. There's no point in telling you who I am. My name doesn't make much noise yet.
~~ He means the Arno. Why did he hide the name of it, as if it were something horrible?
guidod: Well, it ought to die out, the name of that valley. They all run from goodness as if it were a snake. It starts among dirty pigs, and then it comes to some curs, who snarl more than they've got the teeth for, and turns up its nose at them. And the more the ditch swells, the more the dogs turn into wolves. That's Florence. And it finishes up with the foxes.
He's called Guido del Duca. He's from Romagna. It turns out that you live in his part of the world now, twenty years on, and nobody there remembers him.
guidod*: My blood was so on fire with envy that if I'd ever seen a man look happy, you'd have seen me go livid. {{Pur14.82-84}}
guidod*: I sowed that, and this is the straw I'm cutting. O human race, why do you set your hearts on the things that you can't have if anybody else has them? {{Pur14.85-87}}
@note guidod
He goes over them all, the great families of his time. This one has died out, and that one had better have done. "The ladies and the knights," he says, "the hard work, and the ease, that love and good manners made us want, there where the hearts have got so wicked."
guidod: Go on, Tuscan. I'd rather cry than talk.
? You know those hills. You've been a guest in half those houses, and the roofs leak.
+ "They're still talked about." {C}
  They aren't. He knows that they aren't. He's pleased, all the same.
  = He was homesick for people who'd been dead for fifty years. I put in every name that he gave me. It's a list, and it holds up the poem, and I don't care.
+ "What can't you have if somebody else has it?" {F rec}
  He doesn't hear. He's crying. You keep that one to ask Virgil.
  = I went away with that sentence in my head like a stone in a shoe.
+ Go quietly. {S}
  They can hear you leave. They don't say anything, and that's how you know that you're going the right way.
  = They were listening to our feet. It's the one time in my life that I've been told I was right by nobody saying a word.
.
@hide all
@amb wind
And then there's a voice that comes at you like lightning splitting the air.
~* Whoever finds me will kill me! {{Pur14.133}}
@fx shake
That's Cain. And it's gone, like thunder when it tears up the cloud. And another one comes right behind it, with a great crash.
~* I'm Aglauros, who was turned into a stone! {{Pur14.139}}
You take a step backwards, close up to Virgil.
virgil: That was the bit. It's meant to keep people inside the line. But you will take the bait.
virgil*: Heaven's calling you, and it goes round and round you, and shows you its eternal beauties. And your eye only looks at the ground. {{Pur14.148-150}}
@bg shore
@amb waves
@mus mountain
You've come so far round the mountain that you're walking due west, and there are about three hours of the day left. And something hits you in the face. It's so bright that you put your hands up to your eyebrows, and make a shade.
you: What is it, that I can't get away from, sweet father? It's coming towards us.
virgil*: Don't be surprised if the family of Heaven still dazzles you. It's a messenger, and he's come to ask somebody to come up. {{Pur15.28-30}}
~ Come in this way. The stairs aren't nearly as steep here.
@sfx wing
@p 5
Beati misericordes, they're singing behind you. Blessed are the merciful. Five. It's getting steeper, whatever he says, and you're hardly noticing.
You've got him to yourself on the stairs. So you ask him. What did that man mean, about the things that you can't have if somebody else has them?
virgil: It's because you want the things that get smaller when they're shared. But if you loved what's up there, you wouldn't have that fear. The more people there are who say ours, the more each of them has.
? How can there be more of a good thing, if more people have got it? You'd have thought that there'd be less.
+ "I'm hungrier than I was before I asked." {S rec}
  virgil: You will keep thinking about bread.
+ "How do you know?" {F rec}
  virgil: By working it out.
+ "Say it again." {C}
  virgil: Beatrice will say it better.
.
virgil*: That endless good, that can't be put into words, runs to love as a ray of light runs to a bright body. It gives as much as it finds burning. And the more people there are up there who love, the more there is to love well, and the more love there is. And each one gives it back to the other, like a mirror. {{Pur15.67-75}}
@note mirror
You're about to say, "That'll do me nicely," when you see that you're on the next ledge, and your eyes shut you up.
@at pur3
@bg stephen
@amb crowd
@mus agnus
It's as if you'd been pulled out of yourself. You're in a temple, with a great many people in it.
you*: And a woman was just coming in at the door, with a mother's gentle way with her, and she was saying, "My son, why have you done this to us? Your father and I were looking for you, and we were so sad." {{Pur15.87-92}}
And then she isn't there any more. There's another one, with the sort of water on her cheeks that comes from being very angry. She's the wife of the lord of Athens. A young man has kissed their daughter in the street, and she wants his arms cut off.
you*: And her husband, kindly and gently, seemed to answer her with a quiet face, "What shall we do to the people who wish us harm, if we condemn the ones who love us?" {{Pur15.102-105}}
And then there are people on fire with rage, and they're stoning a boy to death.
you*: And they kept on shouting to one another, "Kill him! Kill him!" And I saw him sinking to the ground, because death was already heavy on him. But he always made his eyes the gates to Heaven. {{Pur15.106-111}}
you*: He was praying to the high Lord, in the middle of such a war, to forgive the people who were hurting him, with that look that unlocks pity. {{Pur15.112-114}}
@note stephen
? It isn't there. It's as true as anything that you've ever seen, and it isn't there.
+ Keep your eyes on the boy. {C rec}
  He can't be more than twenty. He's looking up as if somebody had just come in.
  = She was sad, and Pisistratus was tired, and Stephen was dying. Nobody shouted. I'd come up there with a temper that I was rather proud of.
+ Look at who's holding the coats. {S}
  There's a young man at the edge of it, watching, with a pile of cloaks at his feet. He agrees with every stone.
  = Stephen prayed for all of them, and one of them turned out to be Paul. I've got a list of my own. I've wondered since if I ought to go through it again.
+ "Am I asleep?" {F}
  = They were mistakes, I saw that, when I came back to what was really there. But they weren't false. I've never found a better way to say what a poem is.
.
virgil: What's the matter with you? You can't stand up. You've been walking for more than half a mile with your eyes shut and your legs tangled, like somebody who's drunk, or half asleep.
you: Oh, my sweet father, if you'll listen, I'll tell you what I saw when my legs were taken away.
virgil: If you had a hundred masks on your face, I'd still know every little thought that you had. You were being shown it so that you wouldn't have an excuse. I asked because I wanted to put some strength in your feet.
You go on through the evening, looking as far as you can into the low bright light. And little by little there's some smoke, coming towards you, as dark as night. There's nowhere to get out of its way.
@fx black
@hide all
@ch c17|XVII|Smoke|Purgatorio 16 to 18. Easter Monday evening, and the night
@at pur3
@bg smoke
@mus agnus
@amb off
you*: The dark of Hell, or a night robbed of every planet, under a poor sky, and as black as cloud could make it, never put such a thick veil over my face, or one that felt so rough, as that smoke that covered us there. {{Pur16.1-6}}
You can't keep your eyes open. It's like having a sack over your head, and it tastes filthy. Virgil comes close up, and gives you his shoulder.
you*: And as a blind man goes along behind his guide, so as not to get lost, or bang into something that'll hurt him, or kill him, perhaps, I went on through that bitter, dirty air, listening to my guide, who kept on saying, "Take care that you don't get cut off from me." {{Pur16.10-15}}
There are voices. They're praying for peace, and for mercy, to the Lamb of God who takes away sins. Every one of them starts with Agnus Dei. They've all got the same words, and the same tune, so that they seem to agree about absolutely everything.
?# pur3|Third terrace|It stings, and you can't see anybody through it, and it makes you want to hit something. What is it?
+ Envy
  virgil: Wrath. It's always like this, on the inside. You can't see who you're hitting.
+ Despair
  virgil: Wrath. It's always like this, on the inside. You can't see who you're hitting.
+ Sloth
  virgil: Wrath. It's always like this, on the inside. You can't see who you're hitting.
+ Wrath {ok}
  virgil: Wrath. It's always like this, on the inside.
.
They were the angry ones.
marco*: Now who are you, that split our smoke, and talk about us as if you still counted time by the calendar? {{Pur16.25-27}}
You ask him to come along behind you, as far as he's allowed. If the smoke won't let you see each other, hearing will keep you together.
He's called Marco. He's from Lombardy. He knew about the world, he says, and he loved the kind of goodness that nobody bends his bow at any more. And would you pray for him, when you're up there?
You've got a question that has been nearly splitting you in half.
? The world's in a dreadful state. Whose fault is it?
+ "Is it the stars, or is it us?" {F rec}
  He gives a great sigh, and it comes out as "Oh."
  marco*: Brother, the world is blind, and I can tell that you come from it. {{Pur16.65-66}}
+ "It's the Pope's." {S}
  marco: That comes into it. Rome used to have two suns, that showed you the two roads, the world's and God's. One of them has put out the other, and the sword's joined on to the shepherd's stick. But that isn't what you asked me.
+ "Everybody says that you can't help the way you're made." {C}
  marco: Everybody would.
.
marco: You living people put it all on the heavens, as if they moved everything along with them, because it had to be. If it were like that, you wouldn't be free, and there'd be no justice in being glad of good, and sorry for evil.
marco*: The heavens give your movements a start. I don't say all of them. But suppose that I did. You've been given a light, to know good from evil, and you've been given free will. It has a hard time in its first battles with the stars. And then it wins them all, if it's well fed. {{Pur16.73-78}}
marco*: You're free, and you're under a greater force and a better nature. And that makes the mind in you, that the stars have no charge of. {{Pur16.79-81}}
marco*: So if the world's going wrong now, the reason's in you. Look for it in yourselves. {{Pur16.82-83}}
You'd been hoping that it was the stars.
marco*: The soul comes from the hand of someone who loved her before she was there. She's like a little girl, who laughs and cries and plays. She doesn't know anything, except that a happy maker made her, and she runs to whatever makes her happy. {{Pur16.85-90}}
marco*: First she gets the taste of some small good thing. And she's taken in, and she runs after it, if there's nobody to guide her, or no bridle to turn her love. {{Pur16.91-93}}
@note marco
? A little girl! You'd asked him about the state of the world.
+ You think of your own. {C rec}
  Antonia's three weeks old, or perhaps three months. You've been out a good deal.
  = He told me, in the pitch dark, that every soul there is comes out like that, laughing, and looking round for something to run to. I had one in a basket at home. I hadn't looked at her as if I knew it.
+ "So there ought to be somebody to hold the bridle." {F rec}
  marco: There are laws. Who puts his hand to them? Nobody. The shepherd who's in front has got the cud, but not the cloven foot. People see their guide go for the very thing that they're greedy for themselves, so they eat that, and don't ask for any more.
  = It isn't that they're worse than they were. It's only that nobody's holding the string.
+ "Isn't there anybody good left?" {S}
  marco: There are three old men. They're the old age telling off the new one. They think that God's taking a long time to put them into a better life.
  = Three, he said, in the whole of Lombardy. He gave me their names. I've met one of them since, and it was quite true. He was longing to be gone.
.
It's canto sixteen of thirty-three, and there are fifty behind you and fifty in front. You've put it there, in the smoke, in the middle of everything, so that nobody can miss it.
marco: Look, there's some white coming through. That's the angel, and I've got to go before he sees me.
He turns round. He doesn't want to hear any more.
@hide marco
@bg evening
@mus mountain
you*: Remember, reader, if a mist has ever caught you up in the mountains, and you couldn't see through it, except as a mole does, through its skin, and how the ball of the sun comes in weakly, when the damp thick vapours begin to get thin. {{Pur17.1-6}}
That's how you see it again. It's just going down. It's dead already on the beach below.
you*: O imagination, that sometimes robs us so of what's outside that a man wouldn't notice if a thousand trumpets were blowing round him, who moves you, if the senses don't give you anything? A light moves you, that's made in Heaven. {{Pur17.13-18}}
Three things rain into your mind, one after another. A woman who was so furious that she was turned into a nightingale. A proud man, on a cross, who'd built it for somebody else. A girl crying, because her mother had killed herself out of temper. Each of them goes out like a bubble when the water runs off it.
And then something breaks in on you, like the light that wakes you up in the morning.
~ This is the way up.
virgil: He does with us what a man does with himself. He didn't wait to be asked. Anybody who sees that you need something, and waits for you to say so, has half made up his mind to refuse.
@sfx wing
@p 4
@at pur4
You've got your foot on the first step when there's something like the movement of a wing, and a wind in your face. Beati pacifici, it says. Blessed are the peacemakers, who aren't angry in the bad way. Four.
The stars are coming out. "Oh, my strength," you say to yourself, "why are you melting like this?" Your legs have declared a truce. You're both at the top of the stairs, stuck, like a ship that has run up on the sand.
you: Sweet father, tell me, what do they wash off in this circle? If our feet have to stop, don't let your talking stop.
So he sits down, and he tells you how it's all arranged. It's canto seventeen. If you fold the whole poem in half, this is where the crease comes.
virgil*: My son, neither the maker nor anything he made was ever without love, whether it's the kind they're born with, or the kind they choose. And you know it. {{Pur17.91-93}}
virgil: The first kind doesn't make mistakes. The other kind can, by going for the wrong thing, or by going too hard, or not hard enough.
@foot sementa
virgil*: So you can see that love has to be the seed in you of every virtue, and of every act that deserves to be punished. {{Pur17.103-105}}
virgil: You can't hate yourself, and you can't hate God, not really. So if you love something bad, it has to be bad for your neighbour. There's the man who thinks that he'll go up if somebody else goes down. There's the one who's afraid of losing what he's got if somebody else gets on. And there's the one who's been hurt, and he's hungry to pay it back. They're all crying, down there below us.
?# pur4|Fourth terrace|That's three, and you've been past all of them. Now you're on the fourth ledge, on two feet that won't move. What do they wash off here?
+ Greed
  virgil: Not yet. That's one of the ones above us. Here it's sloth.
+ Sloth {ok}
  virgil: Sloth. It's seeing the right thing, and not getting up for it.
+ Lust
  virgil: Not yet. That's one of the ones above us. Here it's sloth.
+ Gluttony
  virgil: Not yet. That's one of the ones above us. Here it's sloth.
.
virgil: Here it's for the ones who loved what's good, but slackly. And there are three more circles above us, for loving too much. I'll let you work out for yourself what of.
? You sit there in the dark, and count them up on your fingers.
+ "Then even in Hell..." {C}
  virgil: Go on.
  You find that you can't.
  = Love made the gate, and it's love that they've got in there with them, gone bad. I'd been told so, over the door. It had taken me three days to read it.
+ "So the sins are all the same thing." {F rec}
  virgil: They're the same thing pointing the wrong way.
  = I had thought there were seven kinds of evil, and there was one kind of good, and seven ways of missing it.
+ "But if it comes from outside, and I can't help it, how is it my fault?" {S rec}
  He's pleased. It's a really good question.
  virgil: As much as reason can see here, I can tell you. For the rest, wait for Beatrice, because it's a matter of faith. You were born with the thing that gives advice, and it ought to stand guard at the door. Love may light itself in you, and you may not be able to help that. But it's in your power to hold it back.
.
@note love
@amb crickets
It's nearly midnight. The moon's late, and she's thinning out the stars, and she looks like a copper bucket that's still hot. You've got such clear, simple answers to everything that your mind's begun to wander about, and you're nodding.
@fx shake
@amb crowd
@sfx boom
And a whole crowd of people comes running round the corner behind you, at a gallop. Two of them are out in front, in tears, and shouting.
~~* Mary ran into the hills! {{Pur18.100}}
~~* Quick, quick, don't let's lose any time by not loving enough! If we work at doing good, grace will turn green again! {{Pur18.103-105}}
@note lazy
They were lazy. They can't stop to talk. They hope that you won't think it's rude.
? One of them's giving you his whole life story over his shoulder, as he goes by.
+ Run along beside him. {S}
  You manage about ten yards.
  = He'd been an abbot, at Verona, under Barbarossa. He was telling me about it as he ran, and he got as far as his successor, and that's all I heard, because he was so far ahead.
+ Sit where you are, and admire it. {C rec}
  You're so sleepy that it takes you a while to see that it's funny.
  = I've never seen anybody so happy to be out of breath.
+ Think of how long you sat in that wood. {F}
  = I had always thought that it was a small sort of sin, not bothering. I'd put it down as tiredness. And there they were, going like horses, to make up for every morning that they'd turned over.
.
@amb crickets
And when those shades are so far off that you can't see them any more, a new thought comes into your head, and then others are born out of that, different ones, and you ramble from one to the next, and your eyes shut, with pleasure.
you*: And I changed my thinking into a dream. {{Pur18.145}}
@fx black
@hide all
@ch c18|XVIII|The earthquake|Purgatorio 19 to 22. Easter Tuesday
@at pur4
@bg siren
@mus siren
@amb waves
you*: At the hour when the heat of the day can't warm the cold of the moon any longer, a woman came to me in a dream, stammering, with squinting eyes, and crooked on her feet, and her hands were stumps, and she had no colour. {{Pur19.1-9}}
You look at her. And it's just as when the sun gets to cold limbs that the night has made heavy. The more you look, the faster she talks, and the straighter she stands, and the colour comes into her poor lost face, exactly the shade that love would like.
siren*: I am, she sang, I am the sweet siren, who lead sailors astray in the middle of the sea, I'm so full of pleasure to listen to. {{Pur19.19-21}}
It's you who are doing it. You don't see that. You think that she's getting prettier.
You could hardly have turned your mind away. And before she's got her mouth shut, there's another lady beside you, a holy one, and quick, and she's furious.
~~* Virgil, O Virgil, who's this? {{Pur19.28}}
And he comes, with his eyes fixed on that good woman. He takes hold of the other one, and tears her dress open down the front, and shows you her belly. It's the smell that wakes you up.
virgil: I've called you at least three times! Get up, and come along. Let's find the place where you can go in.
@note siren
@amb off
@bg cliff
@mus mountain
It's broad day, all round the holy mountain, and the new sun's on your backs. You follow him with your head bent, like the half of an arch of a bridge. And somebody says, "Come, this is the way over," so sweetly and so kindly as you never hear it said down here.
@sfx wing
@p 3
He's got wings like a swan's, and he fans you with them, between the two walls of hard rock. Blessed are they who mourn. Three.
virgil: What's the matter, that you keep looking at the ground?
you: It's that dream. I can't get away from it.
virgil: You've seen the old witch. She's the only thing that they're crying about, up above us. And you've seen how a man gets loose from her. That'll do. Hit the ground with your heels, and look up.
@at pur5
@bg adrian
@mus avarice
@amb crowd
you*: When I came out into the open on the fifth circle, I saw people there who were weeping, and lying on the ground, all turned face down. "My soul has cleaved to the pavement," I heard them say, with such deep sighs that you could hardly make out the words. {{Pur19.70-75}}
They wouldn't look up at the sky, so now they can't. Their hands are tied, and their feet are.
?# pur5|Fifth terrace|They've got their faces in the dust, and they're tied to it. What did they want so much?
+ Pride
  virgil: Greed. You ought to know it. You met it on the first night, in the wood, and it was a wolf.
+ Gluttony
  virgil: Greed. You ought to know it. You met it on the first night, in the wood, and it was a wolf.
+ Greed {ok}
  virgil: Greed. You met it on the first night, in the wood. It was a wolf.
+ Lust
  virgil: Greed. You ought to know it. You met it on the first night, in the wood, and it was a wolf.
.
You ask Virgil something with your eyes, and he says yes with a cheerful nod. So you go and stand over one of them. "Spirit," you say, "tell me who you were, and why you've got your backs turned up like that."
adrian*: You'll know why Heaven turns our backs to it. But first, scias quod ego fui successor Petri. Know that I was a successor of Peter. {{Pur19.97-99}}
It's a pope. He's Adrian the Fifth.
adrian*: For a month and a little more I found out how much that great cloak weighs, if you're trying to keep it out of the mud. All other loads feel like feathers. {{Pur19.103-105}}
And that was when he turned round. He'd got to the very top, and there wasn't anything else to want, and his heart wasn't any quieter. He was a greedy man until then, he says. So he's being punished for it.
? You're down on your knees before you've thought. He can't see you. He can hear where your voice has got to.
+ "It's because of what you are." {F rec}
  you: My conscience wouldn't let me stand up.
  adrian*: Straighten your legs, brother, and get up. Don't make that mistake. I'm a servant, like you and the others, of one power. {{Pur19.133-135}}
+ Think of the other one, upside down with his feet on fire. {S}
  They had the same job. This one was sorry.
  adrian: Get up, brother. I'm a servant, like you.
+ Wipe the dust off his face. {C}
  adrian: Leave that. I need it.
.
adrian: Go on, now. I don't want you to stop here any longer. You're getting in the way of my crying. I've got a niece over there called Alagia, and she's good, as long as our family doesn't spoil her. She's all that I've got left.
@note adrian
You'd have liked to go on. But it's no good fighting a better will than yours. You take your sponge out of the water, and it isn't full.
@hide adrian
There's hardly anywhere to walk. You go close in under the rock, as you do along the top of a town wall. There are so many of them, melting out through their eyes, drop by drop, the evil that fills up the whole world.
you*: Damn you, you old wolf! You've got more prey than all the other beasts, because your hunger's so deep that it hasn't got a bottom! {{Pur20.10-12}}
~~* Sweet Mary! You were so poor! We can see it from that inn, where you put down your holy load. {{Pur20.19-24}}
He calls it out like a woman in labour. You go and find him.
hugh*: I'll tell you. Not for any help that I expect from there, but because there's so much grace shining in you before you're dead. {{Pur20.40-42}}
hugh*: I was the root of that bad plant that throws its shadow over the whole Christian world, so that there's hardly any good fruit picked from it. They called me Hugh Capet. All the Philips and the Louises come from me. I was the son of a butcher in Paris. {{Pur20.43-52}}
@note hugh
They weren't up to much at first, he says, but they didn't do any harm. And then they got Provence. After that it was all force and lies. They took Normandy, to make up for it. They took Gascony, to make up for that. They cut off a boy's head, to make up for that.
hugh: And I can see a time, not long from now, that'll bring another Charles out of France, to make himself and his family better known. He comes out without an army. He's only got the lance that Judas jousted with, and he couches it so that he bursts the belly of Florence.
That's your Charles. He's got a year and a half to go.
hugh*: I see the lilies go into Anagni, and Christ made a prisoner in his vicar. I see him being mocked again. I see the vinegar and the gall again, and see him killed between thieves who are still alive. {{Pur20.86-90}}
? It's Boniface that he means. You've seen the hole that's waiting for him. It'll be his own enemies, and they'll slap his face.
+ "Christ? In him?" {F rec}
  hugh: Who else's vicar was he?
  = I hated that man, and I've got a place ready for him, upside down. And when they laid hands on him, it was Our Lord whom they laid hands on. I had to write both of them. I'm still surprised that I did.
+ "Your own family." {C}
  hugh: They're all my own family.
  = He was a butcher's boy who'd got to be a king. He lay there on his face, and recited it, everything that his grandchildren had done and were going to do. I've never wanted to know what mine will get up to.
+ "Is there no way to stop it?" {S}
  hugh: O my Lord, when shall I be happy, seeing the revenge that you've got hidden away, that makes your anger sweet?
  = He was so much looking forward to it. I'd thought that they'd have got over that, up there.
.
All day they pray, he says, to the poor. When it gets dark, they tell each other stories about the rich. There's Midas, that everybody always laughs at. They all do it, and it's only that some of them do it louder than others. It depends on how keen they are.
@hide all
@amb off
@bg cliff
@mus off
You've left him, and you're trying to get along the road as well as you can.
@fx shake
@sfx boom
you*: And I felt the mountain shake, like something falling. And a chill took hold of me, as it does a man who's going to his death. {{Pur20.127-129}}
Then there's a shout from every side, so loud that Virgil comes close to you, and says, "Don't be afraid, as long as I'm your guide."
@bg shepherds
@mus gloria
~* Gloria in excelsis Deo! {{Pur20.136-138}}
you*: We stood there without moving, and in suspense, like the shepherds who first heard that song, until the shaking stopped, and it was finished. {{Pur20.139-141}}
@note quake
You've never wanted so much to know anything. You don't like to ask. You go on, timid and thinking.
@bg statius
@mus statius
you*: And look, as Luke writes for us that Christ appeared to the two who were on the road, when he'd already risen out of the hole of the grave, a shade appeared to us, and was coming along behind us. {{Pur21.7-10}}
statius*: God give you peace, my brothers. {{Pur21.13}}
Virgil makes him the sign that you make back. Then he says, "And may the true court put you in the company of the blessed, though it keeps me in exile for ever." He says it quite naturally.
statius: What? If you're shades whom God doesn't want up there, who's brought you so far up his stairs?
virgil: If you look at the marks that this man's wearing, you'll see that he's going to reign with the good. I've been brought to show him as much as I can. But tell us, if you know, why did the mountain shake like that? And why did they all seem to shout at once, right down to where its feet are wet?
It's just the eye of the needle that you wanted.
statius*: It shakes here when some soul feels that it's clean, so that it gets up, or starts to go higher. And then that shout comes after it. {{Pur21.58-60}}
statius: Nobody comes and tells you. The only proof is that you want to go. You did want to, before. But you wanted the pain as well, just as you'd once wanted the sin. And then one day you're surprised by it.
statius*: And I've been lying in this for five hundred years and more, and only just now I felt that I was free to want a better doorstep. {{Pur21.67-69}}
? Five hundred years! With his face in the dust.
+ "What was it like? When you knew?" {C}
  statius: I noticed that I was standing up.
  = And the whole mountain had shouted for him. They'd none of them got to go. They were all still lying there with their noses in the ground, yelling Gloria, because somebody else had.
+ "And it was your own will, all that time?" {F rec}
  statius: Whose else would it be?
  = Nobody's locked in, up there. There's a man at the bottom who opens the door, and that's the last door. They stay until they don't want to.
+ "Who are you?" {S rec}
  He was going to say.
.
statius: When the good Titus avenged the holes that the blood came out of, that Judas had sold, I was well known over there. I was famous. I hadn't got any faith yet. I sang about Thebes, and then about the great Achilles, but I fell down on the road with my second load. They still call me Statius.
statius*: What warmed me was the sparks of that divine flame that has lit more than a thousand of us. I mean the Aeneid. It was my mother, and it was my nurse, in poetry. {{Pur21.94-98}}
statius*: To have lived back there when Virgil was alive, I'd agree to one more sun than I owe, before I come out of exile. {{Pur21.100-102}}
@note statius
Another year of it! For that!
you*: Those words made Virgil turn to me, with a face that said, without speaking, "Be quiet." But the power that wants a thing can't do everything. {{Pur21.103-105}}
? You're a truthful man. Your face is another matter.
+ Smile. {C rec}
  It's only a flicker. He stops talking, and looks straight into your eyes, where you can see most.
  statius: And if you'd like to get to the end of all that hard work, why did you smile just then?
  One of them's making you be quiet, and the other's begging you to say. You sigh.
+ Look at your feet. {F}
  You look at your feet with such attention that he asks you what's wrong with them.
+ Bite your lip. {S}
  It makes it worse. You were never any good at cards.
.
virgil: Oh, tell him. Don't be afraid. Tell him what he's so anxious to know.
you*: Perhaps you're wondering, ancient spirit, at my laughing. But I want you to have something more to wonder at. The one who's guiding my eyes up here is that same Virgil that you got it from, the strength to sing about men and gods. {{Pur21.121-126}}
He's bending down already to put his arms round your teacher's feet.
virgil*: Brother, don't. You're a shade, and you're looking at a shade. {{Pur21.131-132}}
statius*: Now you can see how much love I burn with for you, when I forget that we're nothing, and treat a shadow like something solid. {{Pur21.133-136}}
@sfx wing
@p 2
Two. You hadn't even noticed the angel. You're going up so lightly that it's no work at all to keep up with the pair of them.
virgil: Love that's lit by goodness always lights another, as long as its flame shows. So I've been fond of you since the day when Juvenal came down to us in Limbo, and told me what you felt. But tell me, as a friend, and forgive me if I'm being too free. How could there be any room in your heart for meanness, with all that sense that you'd taken such trouble to fill it with?
Statius has to laugh a little.
statius: Meanness! I was the other thing. I threw it away. I'd be rolling a rock now, and butting people, if I hadn't read a line of yours, where you shout at us all, "What won't you drive men to, cursed hunger for gold?" I found out that a hand could be too open.
virgil: When you sang about Thebes, it doesn't look as if you had the faith yet. What sun was it, then, or what candle?
statius*: It was you who first sent me to Parnassus, to drink in its caves, and you who first lit me on the way to God. You were like a man who walks at night, and carries the light behind him. It does him no good, but the people who come after him can see. {{Pur22.64-69}}
statius*: You said, "The age is made new again, and justice comes back, and the first time of mankind, and a new child comes down from Heaven." You made me a poet, and you made me a Christian. {{Pur22.70-73}}
@note light
? Virgil takes it in for a moment. Then he asks after some friends.
+ Look at him, and not at Statius. {C}
  He's glad. You can see that he's really glad. He'll never have it himself, and he's found out that he gave it away.
  = I've thought about that more than about anything else in Purgatory. He'd been carrying it behind him all the time. He said, did I? And then he asked if Terence was with them.
+ "But that poem's about a consul's baby!" {F}
  You don't say it. Virgil's looking as if he were trying to remember.
  = He wrote it forty years before Bethlehem, for some politician. He thought that he knew what he meant.
+ "Then you could come with us!" {S}
  virgil: I am coming with you. As far as I go.
  = I had begun to hope for something. I didn't say what it was, in case he told me not to.
.
statius: It was forbidden then. When Domitian was after them, I used to cry with them. I helped them. But I was afraid. I went on for a long time pretending to be a pagan. And that was four hundred years, down there, running round and round with the lazy ones.
virgil: And where's old Terence now, if you know? And Plautus?
But Virgil knows that himself. They're all with him, he says, and with that Greek whom the Muses fed more milk than anybody. They often talk about the mountain where the Muses live.
you*: They went along in front, and I was by myself, behind, and I listened to what they said, and it taught me how to write poetry. {{Pur22.127-129}}
@fx black
@hide all
@ch c19|XIX|Thin faces|Purgatorio 22 to 25. Easter Tuesday, afternoon
@at pur6
@bg eden
@mus hunger
@amb birds
That nice conversation's broken off by a tree.
It's in the middle of the road, and the fruit on it smells sweet and good. But a fir gets smaller, from branch to branch, going up. This gets smaller going down. You think that it's so that nobody can climb it. And there's clear water falling from the high rock, and spreading itself all over the leaves.
~* You shall go without this food. {{Pur22.141}}
Then it says that Mary was thinking more about how to make the wedding go off well than about her own mouth, which is speaking for you now. And in the first age, that was as beautiful as gold, people were hungry, and it made acorns taste good, and they were thirsty, and every stream was nectar.
you*: While I was fixing my eyes on the green leaves, as a man does who wastes his life running after little birds, he who was more than a father to me said, "Come on now, son. There's a better way to use the time that they've given us." {{Pur23.1-6}}
@bg terrace
And then you hear somebody crying and singing at once, "Labia mea, Domine", so that it makes you glad, and it hurts. O Lord, open my lips. There are people coming up fast behind you, as pilgrims do when they're thinking about something. They catch up with somebody on the road whom they don't know, and turn round to look, and don't stop.
you*: Each of them was dark and hollow about the eyes, and pale in the face, and so wasted that the skin took its shape from the bones. {{Pur23.22-24}}
you*: The sockets of their eyes were like rings without stones. If you can read OMO in a man's face, you'd have known the M in theirs. {{Pur23.31-33}}
?# pur6|Sixth terrace|They go round and round, past a tree that they can't eat from. What are they getting rid of?
+ Gluttony {ok}
  statius: Gluttony. And it works.
+ Greed
  statius: Gluttony. You'd never think so now, to look at them.
+ Vanity
  statius: Gluttony. You'd never think so now, to look at them.
+ Lust
  statius: Gluttony. You'd never think so now, to look at them.
.
You're wondering how the smell of an apple can do that. And one of them turns his eyes on you, from deep down in his head, and stares.
forese*: What a grace this is for me! {{Pur23.42}}
you*: I'd never have known him by his face. But in his voice I could hear what his looks had lost. That spark lit up everything that I knew about those changed lips, and I saw again the face of Forese. {{Pur23.43-48}}
@note forese
You wept over that face when it was dead. You used to go drinking together. You wrote each other some very rude sonnets, once. You said that his wife had a cough all year round, because her bed was cold.
forese: Oh, don't look at the scab, and this dry skin, and how thin I am. Tell me the truth about yourself. And who are those two souls who've come with you? Don't stand there not talking to me!
? You could cry just as hard again, seeing it all twisted like that.
+ "First tell me what's doing this to you." {F rec}
  forese*: There's a power that comes down from the eternal counsel, into the water and into the tree. All these people followed their throats too far, and here, in hunger and thirst, they make themselves holy again. {{Pur23.61-66}}
  forese*: And it isn't only once. I call it pain, and I ought to call it comfort. The same wish that takes us to those trees took Christ, happy, to say "Eli", when he set us free with his own blood. {{Pur23.70-75}}
+ "I'm so glad to see you." {C rec}
  You've both got your mouths open. He laughs, and you can see all his teeth.
+ "You look dreadful." {S}
  forese: I know! It's wonderful, isn't it?
.
? He's been dead for less than five years. He ought to be at the bottom, with the late ones.
+ "How did you get up here so soon?" {F rec}
  forese*: My Nella did it, with her crying. Her prayers and her sighs have pulled me up from the shore where they wait, and set me free of the other circles. {{Pur23.85-90}}
+ "I'm sorry about the poem." {C}
  forese: Which one?
  You don't tell him.
  forese: It was Nella who got me out, you know. She never stopped praying. That's why she always looked so tired.
+ "I think about how we used to be." {S rec}
  you*: If you remember what you were with me, and what I was with you, it'll still be a sad thing to think of now. {{Pur23.115-117}}
  forese: Well, it was Nella who got me out of it. She did it with crying.
.
forese*: My little widow, whom I loved so much, is all the dearer to God because she's the only one who's doing any good. {{Pur23.91-93}}
You wrote it down exactly. It was the least that you could do.
@note nella
He has a good deal to say about the other ladies of Florence, and how low they're wearing their dresses. There'll be a sermon about it. He can see it coming. If they knew what Heaven's got ready for them, they'd have their mouths open to howl already.
forese: But look, everybody's staring at that place where you're blocking the sun.
So you tell him. You point at Virgil's back. He turned you out of that life, you say, only the other day, when the moon was full. He's brought you through the deep night of the real dead, in your real flesh. And he says that he'll keep you company until you get to where Beatrice is. There you'll have to stay without him.
You've never said that aloud before.
you: And your sister? Where's Piccarda?
forese*: My sister, and I don't know whether she was more good or more beautiful, is triumphing already on high Olympus, and she's happy in her crown. {{Pur24.13-15}}
You walk, and it doesn't make you talk any slower, and talking doesn't make you walk any slower. He shows you everybody. There's a pope, fasting off his eels from Lake Bolsena, and the white wine that they drown them in. There's a gentleman who once complained that people said he did nothing but drink. "Tell them," he'd said, "that I'm always thirsty."
@bg evening
@amb off
@mus late
There's one of them, a poet from Lucca, who's keener than the others to know you. He's mumbling something. You think that it's "Gentucca."
bonagiunta*: There's a girl been born, and she doesn't wear a married woman's veil yet, who'll make you like my town, whatever people say about it. You'll go away with that. {{Pur24.43-46}}
@note gentucca
bonagiunta*: But tell me, is this the man I see here, who brought out the new poems, that start, "Ladies, who have understanding of love"? {{Pur24.49-51}}
@foot spira
you*: I'm somebody who, when love breathes in me, takes note. And the way that he dictates it inside me is the way I set it down. {{Pur24.52-54}}
bonagiunta*: Oh, brother, now I can see the knot that kept me, and the Notary, and Guittone, on this side of the sweet new style that I'm hearing about! {{Pur24.55-57}}
bonagiunta: I can see quite well how your pens go along close behind the one who dictates. Ours certainly didn't. If you look any further into it, that's all the difference that there is.
And he stops talking, as if he were satisfied.
? You're a famous man, on the sixth ledge of Purgatory. They've heard of your early work.
+ It's the truest thing that you ever said. {F rec}
  = He'd asked me what was so special about me, and I told him, nothing. I take dictation. You can get a great many people to agree that you're a genius, but nobody ever believes you when you say that.
+ "And what's this about a girl?" {C}
  bonagiunta: You'll see.
  He looks very knowing, for a skeleton.
  = I was eight years on the road, and she gave me a clean shirt, and talked to me as if I'd been somebody. I've put her name in the poem. My daughter asked me who she was. I said, a lady in Lucca who was kind.
+ You're sorry for him. {S}
  = He'd been a poet all his life, and he'd only just seen what was wrong with it. He was so pleased.
.
Then they all put their faces forward and hurry on, as birds that winter on the Nile get into a flock, and then into a line. They're light with being thin, and with wanting to. And Forese lets that holy herd go past, and walks along behind with you.
forese*: When shall I see you again? {{Pur24.75}}
you*: I don't know how long I've got to live. But I won't come back so soon that I shan't have wanted to be on the shore before. {{Pur24.76-78}}
you: The place where I was put to live gets thinner every day. There's less and less good on it.
forese: Now go. I can see the one who's most to blame for that, dragged at the tail of a horse, down to the valley where nobody's ever let off.
It's his own brother he means.
forese: Those wheels haven't far to go round, before it'll be clear to you. I'll leave you here. Time's precious in this kingdom, and I'm losing too much of it, going along at your pace.
you*: As a horseman sometimes comes galloping out of the troop that he's riding with, and goes off to have the honour of the first charge, that's how he left us, with longer strides. And I stayed on the road, with only those two, who were such great marshals of the world. {{Pur24.94-99}}
@hide all
@bg eden
@mus hunger
There's another tree. There are people under it, putting up their hands.
you*: They were calling out I don't know what to the leaves, like silly, greedy little children, who ask, and the one they're asking doesn't answer, but to make them want it more, he holds it up high, and doesn't hide it. {{Pur24.106-111}}
? There's a twig off that tree further up, the voice says, that Eve bit. This was grown from it.
+ You're hungry, too. {C}
  You haven't had anything since the soup on Thursday.
  = I'd been told that I'd be fed. I'd got to the point where I couldn't tell any more if it was my stomach that hurt or the rest of me.
+ "Pass by, and don't come close," it says. So you do. {S rec}
  The three of you squeeze along by the cliff, on the side where it goes up.
  = It's a hard thing to walk past an apple tree with your hands in your sleeves. I don't know that I've ever got any further than that.
+ Who puts a tree like that in the road? {F}
  = It didn't make them hungry. They'd been hungry all their lives, and they'd put the wrong thing in it. That tree was the first honest waiter they'd ever had.
.
@amb wind
~ What are you three thinking about, all by yourselves?
You jump like a frightened colt. You put up your head to see who it is. And you never saw glass or metal in a furnace so red, and so bright.
~* If you'd like to go up, this is where you turn. This is the way, for anybody who wants to go for peace. {{Pur24.139-141}}
It takes your sight away. You turn round behind your teachers, like somebody who's going by ear.
@sfx wing
@p 1
you*: And as the breeze of May, that announces the dawn, stirs, and smells sweet, all soaked with grass and flowers, that was the wind that I felt, right on the middle of my forehead. And I felt the feathers move. {{Pur24.145-150}}
One.
@bg cliff
@mus statius
It's no time to be lame. The stairs are so narrow that you have to go one at a time, up through a gap.
you*: And like a baby stork, that lifts its wing because it wants to fly, and doesn't dare to leave the nest, and puts it down again, that was me, with my wish to ask lit and put out, and getting just as far as the movement that a man makes when he's going to speak. {{Pur25.10-15}}
virgil: Let go. You've drawn that bow right back to the iron.
you: How can people get thin where nobody needs to eat?
Virgil looks at Statius. He could tell you a bit of it himself, he says. But here's somebody whom he'd like to ask to be the doctor for your wounds.
? It takes seventy-five lines. It starts with blood, and it goes through the heart, and there's a baby in it.
+ Try to follow it. {F rec}
  statius: So there's a thing in there that's alive like a plant, and then it's alive like a sponge, and moves, and feels. But how it gets from being an animal to being somebody who can talk, you can't see that yet. It tripped up a wiser man than you.
  statius*: Open your heart to the truth that's coming. As soon as the brain's finished, in the unborn child, the first mover turns to it, happy to have so much of nature's art there, and breathes into it a new spirit, full of power. {{Pur25.67-72}}
+ Look at Virgil, who's listening. {C}
  He's got his head on one side. He never heard this before. He stops on the stairs so as not to miss any.
  statius*: As soon as the brain's finished, the first mover turns to it, happy, and breathes into it a new spirit. And it takes whatever it finds working there, and makes one soul, that lives, and feels, and thinks about itself. {{Pur25.68-75}}
+ "I only asked why he was thin." {S}
  You don't say it aloud.
  statius*: Think of the heat of the sun, that turns into wine, when it's joined to the juice that runs out of the vine. {{Pur25.77-78}}
.
@note soul
And when you die, he says, that soul drops by itself on one of the two shores. And it shines all round itself, and the air takes its shape, as it takes the colours of a rainbow when it's full of rain. So you've got a shadow, and it laughs, and it cries, and it can get thin. That's all it is.
And by then you've come to the last turn, and you've got something else to think about.
@fx black
@hide all
@ch c20|XX|The wall of fire|Purgatorio 25 to 27. Easter Tuesday evening, and the night
@at pur7
@bg fire
@amb fire
@mus arnaut
The last ledge. The cliff shoots out flame, and there's a wind coming up over the edge that bends it back. So there's a strip where you can walk, one at a time. You're afraid of the fire on this side, and you're afraid of falling off on that side.
virgil: You want to keep a tight rein on your eyes, along here.
~* Summae Deus clementiae. {{Pur25.121}}
God of the highest mercy. Somebody's singing it in the heart of that great burning, and it makes you look, whatever he says. There are people walking about in there. You look at them, and at your feet, and at them.
And when they've finished the hymn, they call out about wives and husbands who were faithful. Then they go back and start the hymn again.
?# pur7|Seventh terrace|It's the last ledge, and there's one P left on your forehead. What is it?
+ Heresy
  virgil: No. It's lust. That's the last one, because it was the nearest to love.
+ Wrath
  virgil: No. It's lust. That's the last one, because it was the nearest to love.
+ Envy
  virgil: No. It's lust. That's the last one, because it was the nearest to love.
+ Lust {ok}
  virgil: Lust. It's the last one, because it was the nearest to love.
.
The sun's in the west by now, and it's turning everything white that was blue. It strikes you on the right shoulder. And your shadow falls on the fire, and makes it redder.
@note lustful
~~* That one doesn't look as if his body were made up! {{Pur26.12}}
They come as near to you as they can. They're careful all the time not to come out to where they wouldn't be burning.
~~ You there, walking behind the other two, not because you're slower, but out of respect, perhaps. Answer me. I'm burning with thirst, and with the fire. How is it that you make a wall for the sun, as if you hadn't got into death's net yet?
You'd have told him at once. But there's another crowd coming along the middle of that burning road, the other way.
you*: I see all the shades hurry, on both sides, and kiss each other, one by one, without stopping, and be happy with that short holiday. That's how the ants, inside their brown troop, put their noses together, one with another, to find out the way, perhaps, and how they're getting on. {{Pur26.31-36}}
And they're gone, like cranes, one lot north to the mountains, and one lot south to the sand.
You turn back to the ones who asked. No, you say. Your limbs aren't lying back there, ripe or unripe. You've got them with you, with their blood in them, and all their joints.
They stare like a man from the hills the first time that he comes into town.
guinizelli: You're lucky, to be able to load up with experience from our country, so as to die better. We sinned with men and women. We didn't behave like people, we went after what we wanted like animals. I'm Guido Guinizelli.
@note guinizelli
He's the father of you, and of everybody better than you who ever used sweet and graceful rhymes about love. You go along for a long time, without hearing anything, or saying anything, just looking at him. You'd like to jump in after him. But it's fire.
guinizelli*: Tell me the reason why you show that you're so fond of me, when you talk, and when you look at me. {{Pur26.109-111}}
you*: It's your sweet poems. As long as people write as they do now, they'll make even the ink dear. {{Pur26.112-114}}
guinizelli*: Oh, brother, this one that I'm pointing at was a better workman in the mother tongue. {{Pur26.115-117}}
guinizelli: Let the fools talk who like the other man better. They listen to what people say, and make up their minds before they've heard any art or reason. And now, if you've got such a great privilege that you're allowed to go to the cloister where Christ's the abbot, say an Our Father to him for me. As much of it as we need, in here.
And he disappears into the fire, as a fish goes through the water to the bottom.
So you go up a little to the one whom he'd pointed at. You say that you've got a place ready for his name.
@note arnaut
Arnaut Daniel. He doesn't speak Italian, so he answers you in his own language, and you've left it as it was.
arnaut*: I am Arnaut, who weep, and go along singing. I look back at the foolishness that's over, and I look forward, and I'm glad, to the joy I'm hoping for. {{Pur26.142-144}}
arnaut*: Now I beg you, by that strength that's leading you to the top of the stair, remember my pain when there's time. {{Pur26.145-147}}
@carry arnaut
you*: And he hid himself in the fire that makes them pure. {{Pur26.148}}
? He's hidden himself. He isn't hiding from it.
+ "He went back in by himself." {F}
  = The man who burns in Hell and the man who burns in Purgatory are in the same fire, as far as I could see. One of them wants to be there.
+ "I'll remember." {C rec}
  = Arnaut. He asked in Provençal. I've put it down as he said it, because I wouldn't want him to think that I'd improved it.
+ "Are we going the same way?" {S}
  You've got a feeling about it.
  = There were poets on every ledge of that mountain, and it had begun to dawn on me that I was one.
.
@hide all
The day's going. It's dawn at Jerusalem, where his Maker shed his blood, and noon on the Ganges. There's an angel of God outside the flames, on the edge, and he's happy, and he's singing.
~* Beati mundo corde! You can't go any further, holy souls, without the fire biting you first. Go in, and don't be deaf to the singing on the other side. {{Pur27.8-12}}
@note wall
@bg firewall
you*: I became, when I heard him, like somebody who's being put in his grave. {{Pur27.14-15}}
You stretch out over your clasped hands, and look into the fire, and you can see them very clearly. You once saw some people burned. In Florence, that's what they've promised you.
Your good guides both turn round to you.
virgil*: My son, there may be pain in here, but not death. {{Pur27.20-21}}
virgil*: Remember, remember! If I got you safely down on Geryon, what am I going to do now, nearer to God? {{Pur27.22-24}}
virgil: You can take it from me, if you were in the belly of that fire for a thousand years, you wouldn't lose one hair. And if you think that I'm cheating you, go up to it, and try it with your own hands on the hem of your clothes. Put it down now, put down all this being afraid. Turn round. Come on. Go in.
?! You know that he's right.
+ Walk into the fire. => You haven't moved.
  you: I'm going.
  You aren't. Your conscience is shouting at you.
+ Walk into it. Your master's telling you to. => You're standing there like a post.
  He sees you standing there, stiff and stubborn, and he's a little upset.
+ He has never lied to you. Go in. => You can't.
  virgil*: Now look, son. There's only this wall between you and Beatrice. {{Pur27.35-36}}
.
you*: As Pyramus opened his eyes at the name of Thisbe, when he was dying, and looked at her, that time when the mulberry turned red, so all my hardness went soft, and I turned to my wise guide, when I heard the name that's always coming up in my mind. {{Pur27.37-42}}
And he shakes his head.
virgil: Well? Do we want to stay on this side?
you*: And he smiled at me, as you do at a child who's been won over with an apple. {{Pur27.44-45}}
? He goes in, in front of you. He asks Statius to come last, because Statius has been walking between you for a long time.
+ Go in after him. {S}
  You put one foot in.
+ Go in after her. {C rec}
  You put one foot in.
+ Go in because it's true. {F}
  You put one foot in.
.
@fx flash
@mus wall
@fx shake
you*: When I was in it, I'd have thrown myself into boiling glass to cool myself down, the burning there was so beyond all measure. {{Pur27.49-51}}
And my sweet father, to comfort you, goes on talking about her, all the way through. He doesn't stop. He has to shout a little.
virgil*: I think I can see her eyes already! {{Pur27.53-54}}
@note eyes
And somebody's singing, on the other side, and you walk towards that. You can't see anything. You go by the voice.
~* Venite, benedicti Patris mei. {{Pur27.58}}
Come, you blessed of my Father. It comes out of a light, and it's so bright that you can't look.
@fx white2
@p 0
@amb off
@fx clear
@bg leah
@mus leah
~ The sun's going, and the evening's coming. Don't stop. Walk while the west isn't black yet.
You've only tried a few of the steps when your shadow goes out, and you all know that the sun has gone to bed behind you. So each of you makes a bed out of a step. It isn't that you don't want to go on. The mountain has taken away your strength for it.
you*: As goats go quiet, and chew, that were quick and wild on the tops before they'd eaten, and are silent in the shade now, while the sun's hot, and the shepherd watches them, leaning on his stick, {{Pur27.76-81}}
you*: that's how all three of us were then. I was like a goat, and they were like shepherds, with the high rock wrapped round us on this side and on that. {{Pur27.85-87}}
You can only see a little of the sky. But in that little bit the stars are clearer and bigger than they usually are. You lie there and chew, and look at them, and sleep takes you.
? It's the last night. Virgil's sitting with his back against the rock. He doesn't sleep, as far as you know.
+ Ask him if he's tired. {C}
  virgil: Not in the way that you mean.
  = He was awake all that night. I saw him, once, when I turned over. He was looking at the back of my head, and I think that he was learning it.
+ Ask him what's at the top. {S rec}
  virgil: Go to sleep. It'll be morning.
  = I couldn't wait for it to be morning. I've gone over that night since then, and I'd give a good deal to be able to make it longer.
+ Ask him what those stars are. {F}
  He tells you. He goes on telling you until you're asleep.
  = I know the names of all the southern stars. I learned them lying down, and the last one that I can remember is Achernar.
.
you*: I seemed to see in a dream a lady, young and lovely, going through a meadow, picking flowers. And she was singing, and she said, "Whoever asks my name, let him know that I'm Leah, and I'm moving my beautiful hands about to make myself a garland." {{Pur27.97-102}}
you*: "I dress myself up here, to like what I see in the mirror. But my sister Rachel never leaves her glass, and sits there all day. She wants to see her lovely eyes, and I want to dress myself with my hands. She likes seeing, and I like doing." {{Pur27.103-108}}
@note leah
@bg crown
@mus virgil
@amb birds
And the darkness runs off on every side, and your sleep goes with it. You get up. Your great masters are up already.
virgil*: That sweet apple, that people go looking for with such trouble on so many branches, is going to put all your hungers to rest today. {{Pur27.115-117}}
Nobody ever gave you a present that you liked so much. Every step makes you want the next one, and you feel your wings growing.
And then you've run up all the stairs, and there isn't another one. Virgil has fixed his eyes on you.
virgil*: You've seen the fire that ends, my son, and the one that doesn't. And you've come to a place where I can't see any further, by myself. {{Pur27.127-129}}
virgil*: I've brought you here with wit and with skill. From now on, take your own pleasure for a guide. You're out of the steep ways, and out of the narrow ones. {{Pur27.130-132}}
virgil*: Look at the sun, shining on your forehead. Look at the grass, and the flowers, and the little trees, that the earth grows here all by itself. {{Pur27.133-135}}
You put up your hand to your forehead. It's quite smooth.
virgil*: Until those lovely eyes come, happy now, that came to me crying, you can sit down, or you can walk about among them. {{Pur27.136-138}}
@foot corono
virgil*: Don't wait for me to say anything more, or give you a sign. Your will is free, and straight, and whole, and it would be wrong not to do what it wants. {{Pur27.139-141}}
virgil*: So I give you the crown and the mitre over yourself. {{Pur27.142}}
@note crown
? Say something.
+ "Thank you." {C}
  He nods. He looks at the trees.
  = I did say thank you. I've been over it many times, and I'm nearly sure that I did.
+ "But you're still coming with me?" {S}
  He's walking a little way behind you, with Statius. He's smiling. He hasn't said no.
  = I asked him if he was coming. He didn't answer, and I took it for yes, because the sun was out.
+ You don't notice that it's the last thing he'll ever say to you. {F rec}
  You've been given the freedom of yourself. You're looking at the trees.
  = Those were his last words. I had them by heart before I knew that they were.
.
@fx black
@hide all
@ch c21|XXI|The ancient flame|Purgatorio 28 to 31. Wednesday morning
@at eden
@bg eden
@amb birds
@mus matelda
you*: I wanted to look all round the forest of God, thick and alive, that softened the new day for the eyes. So I didn't wait any longer, but left the edge, and went slowly, slowly, into the open, over ground that smelt sweet on every side. {{Pur28.1-6}}
There's a small steady wind on your forehead, no harder than a breath, and all the leaves are leaning the one way, trembling. They aren't bent so far that the little birds on the tops of the trees have had to stop.
you*: They were welcoming the first hours in among the leaves, singing, as happy as they could be, and the leaves kept up a bass to their tune, like the one that gathers from branch to branch through the pine wood, on the shore at Classe, when the wind blows from the south. {{Pur28.16-21}}
antonia: That's our wood! That's this one!
@dante old
you: I was coming home through it one evening, and I heard it. I'd been trying for a month to think what it sounded like.
@dante pilgrim
You were in a wood at the beginning, too. You've gone in so far already that you can't see where you came in. This time you don't mind.
@bg matelda
There's a stream, so clear that it hides nothing, moving along brown, brown, under the shade that never lets in the sun. It stops your feet. And your eyes go over to the other side.
you*: A lady all by herself, who went along singing, and choosing one flower after another, that painted her whole path. {{Pur28.40-42}}
? There are only three steps of water between you. You hate every inch of it.
+ "Come nearer, so that I can hear what you're singing." {C rec}
  you*: As a lady turns who's dancing, with her feet close together, and close to the ground, and hardly puts one in front of the other, she turned to me over the little red and yellow flowers. {{Pur28.52-56}}
  And when she gets to where the grass is just touching the water, she makes you a present of her eyes.
+ "Is this what I think it is?" {F}
  matelda: Yes.
+ "Why are you laughing?" {S}
  matelda*: You're new, and you may be puzzled that I'm laughing, in the place that was chosen to be a nest for the human race. There's light on it in the psalm that says, You have made me glad. {{Pur28.76-81}}
.
@note matelda
She's standing up straight on the other bank, and laughing, and arranging all the colours in her hands. She'll answer anything that you like, she says. That's what she came for.
So you ask her about the wind. You'd been told that there wasn't any weather up here. And there isn't, she says. It's the whole sky going round, and the wood gets in the way. The trees have been catching it, and shaking seeds out into the world, since before anybody was there to pick them.
matelda: And it isn't rain that feeds this river. It comes out of a fountain that God fills up again as fast as it runs. On this side it takes away the memory of sin, and on the other side it gives back the memory of every good thing you ever did. It's called Lethe here, and Eunoe there. It doesn't work unless you taste them both.
matelda*: The people who wrote poems long ago about the golden age, and how happy it was, perhaps they were dreaming of this place, on Parnassus. {{Pur28.139-141}}
matelda*: Here the root of mankind was innocent. It's always spring here, and there's every fruit. This is the nectar that they all talk about. {{Pur28.142-144}}
you*: I turned right round then to my poets, and I saw that they'd listened to that last thing with a smile. Then I turned my face back to the lovely lady. {{Pur28.145-148}}
It's the last time that you'll see him smile. You don't know that.
@hide all
@amb off
@bg procession
@mus procession
matelda: My brother, look, and listen.
Something bright runs all through the great forest. You think that it's lightning. But lightning goes as soon as it comes, and this stays, and gets brighter. There's a sweet tune going through the shining air. It makes you furious with Eve. She was one woman, who'd only just been made, and she couldn't put up with a veil. You might have had all this from the beginning.
You see seven gold trees, a long way off. And they aren't trees, they're candlesticks. They come on so slowly that a new bride would have overtaken them. And the flames leave the air behind them painted, in seven long stripes, all the colours that the sun makes his bow of.
you*: I turned round, full of wonder, to the good Virgil. And he answered me with a look that was just as full of amazement. {{Pur29.55-57}}
Then the people, dressed in white. There was never such a white over here. Twenty-four old men, two by two, crowned with lilies. Four animals after them, crowned with green leaves, with six wings each, and the wings are full of eyes.
you*: The space inside the four of them held a chariot, on two wheels, in triumph, and it came drawn by the neck of a griffin. He stretched up both his wings between the stripes, so high that you lost sight of them. He was gold as far as he was a bird, and the rest was white, mixed with red. {{Pur29.106-114}}
you*: Three ladies came dancing in a ring by the right wheel. One was so red that you'd hardly have noticed her in the fire. The next was as if her flesh and her bones had been made of emerald. The third looked like snow that has only just fallen. {{Pur29.121-126}}
@note triad
There are four more, dressed in purple, on the left, and one of them's got three eyes. And after them all comes a doctor, and a man with such a bright, sharp sword that he frightens you, even over there. And last of all there's an old man by himself, asleep, with a very keen face.
@fx shake
When the chariot's exactly opposite you, there's a clap of thunder. And it all stops.
@mus veni
~* Veni, sponsa, de Libano! {{Pur30.10-12}}
Come from Lebanon, my bride. One of them calls it out, singing, three times, and all the others after him.
you*: As the blessed, at the last trumpet, will get up quickly, each of them out of his grave, singing Alleluia in the voice that they've put on again, a hundred of them rose up like that on the holy chariot, the ministers and the messengers of eternal life. {{Pur30.13-18}}
~* Benedictus qui venis! Manibus, oh, date lilia plenis! {{Pur30.19-21}}
Give me lilies, with full hands. That isn't Scripture. That's Virgil. He wrote it for a boy who died. They're singing Virgil.
@note lilies
@bg beatrice
@mus flame
you*: I've seen, before now, at the beginning of the day, the whole east turned rose, and the rest of the sky dressed in clear blue, and the face of the sun come up in shadow, so that the mist softened it, and the eye could bear it for a long time. {{Pur30.22-27}}
you*: And so, inside a cloud of flowers, that went up from the angels' hands, and fell down again, inside and out, over a white veil, crowned with olive, a lady appeared to me, in a green cloak, and a dress the colour of living flame. {{Pur30.28-33}}
You can't see her face. It has been ten years, and in all that time nobody's presence has knocked you flat, and set you shaking.
You don't need to see her face. You're nine years old. You can feel how strong it was, that old love.
@note flame
?! You turn round to the left. "I turned round as trustfully as a little boy runs to his mamma, when he's afraid, or when he's in trouble." Tell Virgil.
+ "There isn't a drop of blood in me that isn't trembling. I know the signs of the ancient flame." => There's nobody there.
  you*: But Virgil had left us without himself. Virgil, the sweetest of fathers. Virgil, to whom I gave myself, to be saved. {{Pur30.49-51}}
.
@pause 900
@foot fiamma
It was his own line. It's what Dido says. You'd turned round to say it to the man who wrote it.
He didn't say goodbye. You look for him between the trees.
You're in Paradise, all of it, everything that the first mother lost. And it can't keep them from getting dirty again, those cheeks that he'd washed with dew.
beatrice*: Dante, because Virgil's going, don't cry yet. Don't cry yet. You'll need to cry for another sword. {{Pur30.55-57}}
@note name
That's your name. It's the only time that it's said in the whole poem.
you*: Like an admiral, who comes to the stern, and to the bow, to look at the people who are serving on the other ships, and put heart into them, I saw her, on the left side of the chariot, when I turned at the sound of my name. {{Pur30.58-62}}
beatrice*: Look at me properly. I am, I really am Beatrice. How did you come to think yourself fit to climb the mountain? Didn't you know that people are happy here? {{Pur30.73-75}}
? You look down into the clear stream. But you see yourself in it, and you look at the grass instead, you're so ashamed.
+ Look at Virgil's place. {C}
  It's just grass.
  = I had been ten years making up what I'd say to her. And she looked at me like a mother who has got the child back, and is going to box its ears.
+ Say nothing. {F rec}
  And all at once the angels begin to sing for you, "In you, Lord, I have put my hope." They're sorry for you, and that does it.
  you*: The ice that was tight round my heart turned to breath and water, and came out of my chest, with a groan, through my mouth and my eyes. {{Pur30.97-99}}
+ "I came as soon as I could." {S}
  beatrice: Did you?
  There isn't an answer to that. Or there is, and she's about to give it.
.
@note confession
She isn't talking to you now. She's talking to the angels, over your head, and it's worse.
beatrice: You keep watch in the eternal day, so you know all of it already. I'm answering so that he'll understand me, that man who's crying over there.
beatrice*: He was so gifted, when he was young, that anything good that he'd got used to would have come out wonderfully. But the ground gets all the wilder, and all the nastier, with bad seed, and nobody digging it, the more good strength it's got in it. {{Pur30.115-120}}
@bg holiday
beatrice*: For some time I kept him up with my face. I showed him my young eyes, and took him along with me, turned the right way. {{Pur30.121-123}}
@bg deathdream
beatrice*: As soon as I was on the doorstep of my second age, and changed one life for another, he took himself away from me, and gave himself to somebody else. {{Pur30.124-126}}
beatrice*: When I'd gone up from flesh to spirit, and I was more beautiful, and I was better, he liked me less. He turned his steps on to a road that wasn't true, after false pictures of good, that never pay in full what they promise. {{Pur30.127-132}}
@bg beatrice
beatrice: I sent him dreams. He didn't care much for them.
beatrice*: He fell so low that there was nothing left that could save him, except to show him the people who are lost. {{Pur30.136-138}}
beatrice*: So I went to the door of the dead. And I took my prayers to the one who brought him up here, and I was crying. {{Pur30.139-141}}
And then she turns the point of it to you. It had only been the edge up to now, and you'd thought that sharp enough.
beatrice*: You, on the other side of the holy river! Say it. Say if this is true. {{Pur31.1-5}}
?! You're so confused that your voice moves, and goes out before it gets to your mouth.
+ "It wasn't..." => It was.
  beatrice: What are you thinking? Answer me. The water hasn't damaged your memory yet.
+ "I was young, and..." => You weren't.
  beatrice: A little bird waits to be shot at two or three times. When they've got their feathers you can put out nets for them, and they don't come.
+ "Yes." => "Yes."
  you*: I was so confused, and so frightened, that they pushed such a "yes" out of my mouth that you needed eyes to hear it. {{Pur31.13-15}}
.
And then you go off like a crossbow that has been wound too tight. It breaks, the string and the bow and all, and the bolt hardly gets there. It all comes pouring out, the tears and the sighs, and your voice fails on the way.
beatrice: What ditches did you find across the road, or what chains, that you had to give up hope of getting any further? And what was there, on the foreheads of the others, that you had to walk up and down in front of them?
you*: I was crying, and I said, "The things in front of me turned my steps aside, with their false pleasure, as soon as your face was hidden." {{Pur31.34-36}}
@note things
? She waits. What was it, really?
+ "I stopped looking up." {S}
  = I'd been told where to look, and it was up, and I found that it hurt my neck.
+ "I thought that you were gone." {C}
  = I thought that she was dead. I believed in the resurrection of the body, and I thought that she was dead.
+ "I thought that I could work it out by myself." {F}
  = There was another lady, called Philosophy. I'd had a great deal of comfort from her. It isn't her fault. She never said that she was Beatrice.
.
beatrice: If you'd kept quiet, or denied it, it would have been known just the same. He knows it, who's the judge. But when the sin comes out of the sinner's own mouth, in our court, the grindstone turns back against the edge.
You stand there like a boy who's been told off, with his eyes on the ground, listening, and knowing that it's true, and sorry.
beatrice*: Since it hurts you to hear it, put up your beard, and it'll hurt you more to look. {{Pur31.67-69}}
It'd have been easier to pull up an oak. She means that you're too old for this. You notice the poison in it. But you put up your chin.
She's looking at the griffin. She's behind her veil, and across the river. And she seems to beat what she used to be by more than she used to beat all the others, when she was here.
you*: What I knew then bit into my heart so hard that I fell down, beaten. And what I was then, she knows, who had been the reason. {{Pur31.88-90}}
@fx black
@bg lethe
@mus asperges
@amb waves
~ Hold on to me. Hold on to me.
When your heart gives you back what's outside it, you're in the river up to the neck. Matelda's pulling you along behind her, and walking on the water herself, as light as a shuttle.
~* Asperges me. {{Pur31.97-99}}
You will sprinkle me, and I shall be clean. It's so sweet that you can't remember it, let alone write it. She opens her arms, and takes your head in both hands, and puts you under, until you have to swallow some.
@note lethe
Then she fishes you out, all wet, and gives you to the four ladies in purple, to dance with. Each of them puts an arm over you. "We're nymphs here," they say, "and in the sky we're stars. We'll take you to her eyes."
@bg beatrice
@amb off
@mus flame
~~* Don't be mean with your looking. We've put you in front of the emeralds that Love once shot at you from. {{Pur31.115-117}}
you*: A thousand wants, hotter than flame, tied my eyes to those shining eyes, and they were still fixed on the griffin. And just like the sun in a mirror, the double creature was flashing inside them, now all one thing, and now all the other. {{Pur31.118-123}}
Think, reader, if you wondered! You could see that the thing itself was standing quite still. And in the picture it kept changing.
~~* Turn, Beatrice, turn your holy eyes to your faithful one, who's come so many steps to see you! {{Pur31.133-135}}
And she lifts the veil.
you*: Splendour of living, eternal light! Who has gone so pale in the shade of Parnassus, or drunk so deep at its well, that he wouldn't seem to have his mind in a muddle, if he tried to say what you were like? {{Pur31.139-143}}
? You've got ten years' thirst.
+ Look. {C rec}
  You look so hard that all your other senses are switched off. "Too fixed!" say the three ladies.
  = I looked at her as you look at the sun, and then I couldn't see anything else, and they told me off for it. They were right. I'd do it again.
+ Look where she's looking. {F}
  She's looking at the griffin, the one that's a lion and an eagle, and it doesn't move.
  = I saw him in her eyes before I saw him anywhere. Two natures. He stood quite still, and she was the mirror.
+ Look at your hands. They're clean. {S}
  You can't think why that should surprise you.
  = I'm told that I'd done something dreadful. I've had to take her word for it.
.
@fx black
@hide all
@ch c22|XXII|The chariot|Purgatorio 32 and 33. Wednesday, noon
@at eden
@bg procession
@mus procession
@amb birds
You're blind for a bit, as you are when the sun has hit you in the eyes. And when you've got used to small things again, the whole glorious army has wheeled round to the right, like a squadron under its flag, with the sun and the seven flames in its face.
You and Statius go along with Matelda, by the right wheel. You go through the tall empty wood, in step with the angels' singing. It's empty because somebody believed the snake.
Beatrice gets down.
you*: I heard them all murmur, "Adam." And then they stood in a ring round a tree, and there wasn't a leaf on any of its branches. {{Pur32.37-39}}
~~* Blessed are you, griffin, who don't tear at this tree with your beak. It's sweet to taste, and it gives you such a pain in the stomach afterwards. {{Pur32.43-45}}
~* That's how the seed of all justice is kept. {{Pur32.48}}
It's the only thing that he says. And he turns to the pole of the chariot that he has been pulling, and drags it to the foot of that widowed tree, and ties it there, with what belonged to it.
@sfx birds
you*: And as our plants swell, in the spring, when the great light falls mixed with the light that shines behind the Fishes, and every one of them gets its own colour back, so it opened out in a colour less than roses, and more than violets, and the tree was new, that had been so bare before. {{Pur32.52-60}}
@note tree
They sing something. You didn't understand it. Nobody sings it here. And you didn't hear the end, because you'd gone to sleep. If you could paint how it is that people fall asleep, you'd do it, like a painter with a model. Anybody who can is welcome.
~* Get up! What are you doing? {{Pur32.72}}
You jump up. Matelda's bending over you. "Where's Beatrice?" you say.
matelda: Look at her, under the new leaves, sitting on the root. Look who's keeping her company. The others have all gone up after the griffin.
She's sitting by herself on the bare ground, left there to look after the chariot. The seven ladies are round her, with the lights in their hands.
@mus flame
beatrice*: You'll only be a man of the woods here for a little while. And then with me you'll be a citizen for ever, of that Rome where Christ is a Roman. {{Pur32.100-102}}
beatrice*: So, for the good of the world that's living badly, keep your eyes on the chariot. And what you see, when you've gone back over there, mind that you write it down. {{Pur32.103-105}}
@bg smoke
@mus ruin
@amb wind
@fx flash
you*: Fire never came down so fast from a thick cloud as I saw the bird of Jove drop down through the tree, tearing the bark, let alone the flowers and the new leaves. And it hit the chariot with all its strength, and the chariot rolled like a ship in a storm, when the waves have beaten it, now to one side, and now to the other. {{Pur32.109-117}}
@fx shake
you*: Then I saw a vixen throw herself into the body of the triumphal car, and she looked as if she'd never had one decent meal. But my lady scolded her for her filthy sins, and drove her off as fast as those bones without any flesh on them would go. {{Pur32.118-123}}
Then the eagle comes back, and gets into the chariot, and leaves it covered with his own feathers. And there's a voice out of the sky, like something coming out of a heart that's sorry.
~* O my little ship, what a bad load you've got! {{Pur32.129}}
@sfx boom
you*: Then the ground seemed to open, between the two wheels, and I saw a dragon come out of it, and he stuck up his tail through the floor of the car. And like a wasp that pulls in its sting, he drew that wicked tail back to him, and pulled away part of the bottom, and went off, wandering. {{Pur32.130-135}}
What's left of it grows a skin of feathers, as good ground does with weeds. They might have been offered with quite good intentions. The wheels are covered, and the pole, in less time than it takes to sigh. And then it puts up heads, all over it, seven of them, with horns.
you*: And sitting on it, quite safe, like a castle on a high mountain, a loose whore appeared to me, looking about her with quick eyes. And there was a giant standing up beside her, as if to see that nobody took her from him. And now and then they kissed. {{Pur32.148-153}}
you*: But because she turned her greedy, wandering eye on me, that fierce lover of hers whipped her from the head to the feet. {{Pur32.154-156}}
And then he unties the monster, and he's so jealous, and so angry, that he drags it off through the wood, until there are only trees.
@note chariot
? You were told to write down what you saw. You know what it was.
+ It was the Church. All of it. {F rec}
  The emperors attacked her, and then the heretics. And then an emperor gave her a present, and that was worse. And at the end there was a king of France, with his arm round a pope.
  = I've been told that it's a disgraceful thing to put in a poem. I agree. I was told to say what I saw.
+ She was in it, all that time. The girl who scolded the fox. {C}
  = It had the most dreadful people sitting on it. And it was the same chariot. I'd seen what it looked like an hour before, with the flowers coming down.
+ Somebody's going to have to mend that. {S}
  = I thought that it would be a year or two. I was thirty-five. I've written to three emperors, and to the cardinals. I did have hopes of Henry.
.
@bg procession
@amb off
@mus ruin
~* Deus, venerunt gentes! {{Pur33.1-3}}
O God, the heathen have come. It's a psalm, and the seven ladies start it off, now three of them and now four, and they're crying. And Beatrice listens, with such a face that Mary by the cross was hardly more changed than she is. And then she stands up straight. She's the colour of fire.
beatrice*: Modicum, et non videbitis me. A little while, my dear sisters, and you won't see me. And again a little while, and you'll see me. {{Pur33.10-12}}
She puts them all in front of her, and with one nod she gets you to walk behind, and Matelda, and the wise man who has stayed. She hasn't gone ten steps when she looks right into your eyes. "Come a bit faster," she says. "So that if I talk to you, you'll be well placed to listen."
beatrice*: Brother, why don't you try to ask me things, now that you're walking along with me? {{Pur33.23-24}}
You've been waiting for ten years to talk to her. You can't get your voice past your teeth.
you*: Lady, you know what I need, and what's good for it. {{Pur33.29-30}}
beatrice*: Now I want you to get yourself untangled from fear, and from being ashamed, so that you don't talk like somebody dreaming any more. {{Pur33.31-33}}
beatrice*: I can see for certain, and that's why I'm telling you, that there are stars coming already, safe from anything that could stop them or shut them out, that'll bring us a time when a five hundred and ten and five, a messenger of God, will kill that thief, and the giant who sins with her. {{Pur33.40-45}}
you: A five hundred and ten and five?
beatrice: Perhaps I'm being as dark as the Sphinx. It'll all come out. Write it down, as I say it, and tell it to the living, whose life's a race to death.
@note dux
? You ask her why it is that what she says keeps flying so far above your head.
+ "You'd better make it plainer." {S rec}
  beatrice: I'm doing it so that you'll see what that school of yours was worth. And whether its teaching can keep up with me.
  you: I don't remember that I was ever a stranger to you.
  She smiles. You can't remember because you've drunk Lethe this morning. And where there's smoke there's a fire. If you've had to forget it, there must have been something.
+ "I'll write it down, whether I understand it or not." {F rec}
  beatrice: That'll do. Bring it back painted inside you, if it isn't written, the way that people bring home a stick with palm leaves round it.
  = I've got her words in me like a seal in wax. I've had letters asking me what the number means. I say that I've only got the wax.
+ "Were you always as clever as this?" {C}
  beatrice: You never asked me.
  = I'd written her about thirty poems, and in every one of them I'd told her what I felt. It hadn't come into my head to ask her what she thought.
.
@bg lethe
@mus asperges
@amb waves
The sun's at noon, and burning brighter, and going more slowly. The seven ladies stop at the edge of a pale shade, such as you get in the mountains, under green leaves and black branches, over a cold stream. And there are two rivers there, coming out of the one spring. They go apart as slowly as friends.
beatrice: Look, there's Eunoe. Take him to it, Matelda, as you always do, and wake up that part of him that's half dead.
And she takes you by the hand. "You come, too," she says to Statius, in a very ladylike way.
@note eunoe
The first one took away the memory of what you did wrong. This one gives you back what you did right. You hadn't thought that there would be any.
? You put your face down in it.
+ "You gave a dinner once, for a man who'd insulted you." {C}
  You'd forgotten.
+ "You came back." {S}
  It counts, apparently.
+ "You never stopped being angry about the right things." {F}
  You'd been told that that was a fault. Some of it was. The rest was this.
.
you*: If I had more room to write in, reader, I'd sing you some of it, at least, that sweet drink that I'd never have had enough of. But all the pages are full that were laid out for this second part, and the bridle of art won't let me go any further. {{Pur33.136-141}}
@bg eden
@amb birds
@mus stars2
@foot stelle2
=* I came back from that most holy water made over again, like new trees made new with new leaves. {{Pur33.142-144}}
=* Clean, and ready to go up to the stars. {{Pur33.145}}
@fx black
@hide all
@ch c23|XXIII|The slowest star|Paradiso 1 to 5. Wednesday, at noon
@at h1
@dante pilgrim
@bg ascent
@mus ascent
@foot gloria
=* The glory of the one who moves everything goes all through the universe, and shines in one part more, and in another less. {{Par1.1-3}}
=* I was in the heaven that takes most of his light. And I saw things that nobody who comes down from there knows how to tell again, or can. {{Par1.4-6}}
@note failing
=* Good Apollo, for this last bit of work, make me the sort of jar that you'd want for your own laurel. Up to now one peak of Parnassus has been enough for me. But I'm going to need both of them for the ring that I've still got to go into. {{Par1.13-18}}
antonia: You're asking a pagan god for help? In Heaven?
@dante old
you: I'm asking everybody.
@dante pilgrim
It's noon, on the top of the mountain. Beatrice has turned to the left, and is looking straight at the sun. No eagle ever looked at it like that.
you*: And as a second ray will come out of the first one, and go back up, like a pilgrim who wants to go home, what she did came in by my eyes, and I did it too. I fixed my eyes on the sun, more than we ever do. {{Par1.49-54}}
You find that you can. You can't do it for long, but you see it throwing off sparks all round, like iron that comes boiling out of the fire. And then it seems as if somebody has added a second day to the day.
She's still looking up. You're looking at her.
you*: You can't say in words what it is to pass beyond the human. Let the example do, for anybody whom grace is keeping the thing itself for. {{Par1.70-72}}
? There's a sound, like a great wheel turning, and a light bigger than any lake. What's happening?
+ "Is it me that's moving?" {F rec}
  beatrice*: You're making yourself stupid with imagining things. You aren't on the ground, as you suppose. Lightning never ran away from its home as fast as you're running back to yours. {{Par1.88-93}}
+ "Have I still got my body?" {S rec}
  You don't know. You never have known. The one who made it knows, since he took you up with his light.
+ Hold on to her sleeve. {C}
  beatrice: It's all right. You're only going up. It'd be stranger if you weren't.
.
? So that's one thing settled. And now there's another.
+ "How do I get through all these light things? I'm heavy." {F rec}
  She sighs. She looks at you the way a mother looks at a child who's running a temperature.
+ "Then where's my home?" {C}
  She looks at you for quite a long time.
+ "I'd like to do that again." {S}
  beatrice: You're still doing it.
.
beatrice*: All things have an order among themselves, and that's the form that makes the universe like God. {{Par1.103-105}}
beatrice*: And in that order everything leans, one way or another, and they all move to different harbours over the great sea of being, and each of them has an instinct that it was given to carry it. {{Par1.109-114}}
It's what takes fire up towards the moon, she says. It's what holds the earth together. And it's a bow, and it shoots the ones who've got minds, and love, as well.
beatrice*: You shouldn't be any more surprised at going up, if I'm right, than at a stream that comes down from a high mountain to the bottom. It'd be a wonder if there were nothing in your way, and you'd sat down there. It'd be like a live fire lying quiet on the ground. {{Par1.136-141}}
@note order
And she turns her face back to the sky.
=* You there, in your little boat, who've been following my ship because you wanted to listen, and it goes singing along. Turn round, and look for your own shore again. Don't put out to sea. If you lose me, you might be lost altogether. {{Par2.1-6}}
=* Nobody has ever sailed on this water. {{Par2.7}}
@note boat
antonia: Do you mean that?
@dante old
you: I mean that it's going to get difficult.
antonia: I'm still here.
@dante pilgrim
@bg moon
@mus moon
In the time that it takes an arrow to hit, and fly, and leave the bow, you're somewhere else.
beatrice*: Thank God, and mean it. He's joined us up with the first star. {{Par2.29-30}}
you*: It seemed to me that a cloud had covered us, shining and thick and solid and polished, like a diamond with the sun on it. That everlasting pearl took us inside itself, as water takes a ray of light, and stays whole. {{Par2.31-36}}
You're inside the moon.
? You've always wanted to know what those dark marks are. In Italy they say that it's Cain, with a bundle of thorns.
+ "It's because some of it's thick, and some of it's thin." {F rec}
  beatrice: You're going to see that idea sink to the bottom.
  And she explains. There's an experiment in it, with three mirrors and a lamp, and you can do it at home.
  = It takes up most of a canto. I've met people who went as far as the moon with me, and got off there. I did warn them.
+ "It isn't Cain, is it?" {C}
  She smiles a little.
  beatrice: If people get it wrong where the key of the senses doesn't turn, you needn't be too much surprised.
  = I was rather sorry about Cain. When I was a boy I used to be able to see the thorns.
+ "It doesn't matter. It's beautiful." {S}
  beatrice: It does matter. It's beautiful because of it.
  = One strength goes through all the heavens, and it shines in each one as it's able to, just as you can see somebody being happy through his eyes. She proved it. I've got it written down.
.
@note spots
You put up your head to say that you see it, and that you were wrong. You had it all ready. And you forget.
You've seen some faces. They're so faint that you think they're reflections.
you*: As our faces come back to us from clear glass, or from water that's still and bright, so faint that a pearl on a white forehead doesn't come more slowly to the eye. {{Par3.10-15}}
You look behind you, to see who they belong to. There's nobody there. Beatrice's holy eyes are burning, she's smiling so much.
beatrice*: Don't be surprised that I'm smiling. It's such a childish thing to do. They're real. Talk to them, and listen, and believe what they say. {{Par3.25-31}}
There's one who looks as if she'd like to talk more than the others. You begin, like a man who's a bit lost because he wants to so much. You ask her what her name is, and what's happened to them all.
@bg piccarda
piccarda*: In the world I was a nun. If you look in your memory, it won't hide me from you that I'm more beautiful now. You'll see that I'm Piccarda. {{Par3.46-49}}
You'd never have got it, there's something in all their faces that shines, and changes them from what you remember. But now that she's said it, you can see her quite easily.
@bg sorbi
She's Forese's sister. She went into a convent, when she was a girl. She ran away from the world to do it. And her brother Corso came with some men, and a ladder.
@note piccarda
piccarda*: Men who were more used to evil than to good pulled me out of the sweet cloister. God knows what my life was after that. {{Par3.106-108}}
She's in the lowest place in Heaven. It's the slowest star. They made a promise, and it was broken.
you*: But tell me, you who are happy here, do you want a higher place, to see more, and be closer friends? {{Par3.64-66}}
@bg piccarda
She smiles a little, with the others. And then she answers so gladly that she seems to be burning in the first fire of love.
piccarda*: Brother, love makes our will quiet. It makes us want only what we have, and not be thirsty for anything else. {{Par3.70-72}}
piccarda: If we wanted to be higher up, we'd be out of tune with the one who sees us here. And there isn't any room for that in these rings. You'll see that, if you think what love is.
@foot pace
piccarda*: And in his will is our peace. {{Par3.85}}
piccarda*: It's that sea that everything's moving to, whatever it makes, or nature does. {{Par3.86-87}}
@note peace
? In his will is our peace. It's one line, eleven syllables. You've written fourteen thousand like it, and there isn't another.
+ "But they took you by force. It wasn't your fault." {C}
  piccarda: No. And here I am.
  She doesn't seem to feel that there's anything to be put right.
  = Her brother dragged her out of the one place where she wanted to be. She told me about it as you'd tell somebody about the weather on the day of your wedding.
+ "Say it again." {S rec}
  You make her say it again. It's the sort of thing that you'd need to have in your pocket.
  = I have been to a great many people's houses since then, and gone up a great many stairs. I say it on the stairs.
+ "Then everywhere in Heaven is Paradise." {F rec}
  you*: It was clear to me then that everywhere in Heaven is Paradise, even if the grace of the highest good doesn't rain there in one way only. {{Par3.88-90}}
  = There are different amounts of it, and everybody's full. I've tried to explain it with cups.
.
There's another splendour beside her, on her right, lit with all the light of that sphere. It was just the same with her, she says. She was a sister, and they pulled the veil off her head.
piccarda*: But when they'd turned her back to the world, against her will, and against what's decent, she was never once without the veil in her heart. That's the light of the great Costanza. {{Par3.115-118}}
You know that name. She'd be Manfred's grandmother.
@note costanza
@mus ave
piccarda*: Ave, Maria... {{Par3.121-122}}
you*: And singing, she vanished, like something heavy going down through deep water. {{Par3.122-123}}
@hide piccarda
You look after her as long as you can.
@bg moon
@mus moon
you*: Between two dinners, just as far off, and just as good, a free man would die of hunger before he'd got either of them to his teeth. {{Par4.1-3}}
That's you. You've got two questions. You want to ask both of them so badly that you can't ask either, so you say nothing. It's painted all over your face.
beatrice: I can see it perfectly well. You're thinking, if the good will's still there, why should somebody else's violence make me deserve any less? And you're thinking that it looks as if souls did go back to the stars, as Plato said.
beatrice: I'll take the second one first. It's the one with the poison in it.
? You sit up.
+ "So do they live here? In the moon?" {F rec}
  beatrice*: The Seraph who's furthest into God, and Moses, and Samuel, and whichever John you like, and Mary too, haven't got their seats in any other heaven than these spirits who've just come to you. {{Par4.28-32}}
  beatrice*: They showed themselves here because one has to talk like that to a mind like yours. It only gets from the senses what it makes fit for understanding afterwards. So Scripture comes down to you, and gives God hands and feet, and means something else. {{Par4.37-45}}
  = I'd been wondering for years how to do Heaven. She told me, on the second day. You bring them all downstairs, and put them where people can see them.
+ "And whose fault was it?" {C rec}
  beatrice*: Will doesn't go out unless it wants to. It does what nature does in fire, if you twist it by force a thousand times. {{Par4.76-78}}
  beatrice: They could have gone back to the holy place. If they'd wanted to with the whole of themselves, like Saint Lawrence on his gridiron, they'd have been on the road as soon as they were let go. But a will as solid as that's only too rare.
  = She'd gone along with it a little. Nobody would blame her. She told me about it herself, and she wasn't blaming anybody, and she was in Heaven.
+ "Which of them did you think was more interesting?" {S}
  beatrice: You're putting off hearing the answer.
  = There was a stream coming down out of her from the spring that all truth comes from. I put my two buckets under it, and they were both full.
.
you*: I see now that our minds are never satisfied, unless that truth shines on them that no truth can get outside of. Once it's there, a mind lies down in it like a wild animal in its den. And it can get there. If it couldn't, there'd be no point in wanting anything. {{Par4.124-129}}
And so doubts grow, like shoots, at the foot of the truth. It's nature that does it, to push us up from one hill to the next one. So you've got another question already.
you: Could you make it up to God? If you'd broken a vow? With something else that was good enough?
She looks at you with her eyes full of sparks, and you have to look at the ground.
beatrice*: If I'm flaming at you in the heat of love, more than anybody ever sees on earth, so that I'm too much for your eyes, don't be surprised. {{Par5.1-4}}
@foot don
beatrice*: The greatest gift that God was generous enough to make when he was creating, and the most like his own goodness, and the one that he thinks most of, was the freedom of the will. {{Par5.19-22}}
beatrice: So when you make a vow, that's what you're giving. You take that treasure, and you make a sacrifice of it, and you do it with itself. What could you pay instead? If you think that you can use again what you've offered, you're trying to do good with stolen money.
@note vow
beatrice*: Don't let anybody treat a vow as a joke. Be faithful, and don't be cross-eyed about it. {{Par5.64-65}}
beatrice*: Christians, be slower to move. Don't be like a feather in every wind, and don't believe that any water will wash you. {{Par5.73-75}}
beatrice*: You've got the New Testament, and the Old, and the shepherd of the Church to guide you. Let that be enough to save you. Be men, and don't be silly sheep. {{Par5.76-80}}
? She's talking to the whole of Christendom. But she's looking at you.
+ Think of what you've promised. {F}
  = I had made one vow in my life that I was sure of. I'd said that I would write about her what had never been written about any woman. I was looking at her, and I'd got as far as the moon.
+ Think of Piccarda. {C}
  = She'd given it, the best thing that she had, with both hands, when she was sixteen. They could take her away from the convent. They hadn't been able to take that back.
+ "Baa," you say. {S}
  Beatrice puts her hand over her mouth.
  = I was so happy that I'd have said anything.
.
And she turns, all longing, to where the universe is most alive. She's gone quiet, and her face has changed. You've got new questions ready, and you hold your tongue.
@fx white1
@fx clear
@fx black
@hide all
@ch c24|XXIV|The lawgiver and the lovers|Paradiso 5 to 9. In Mercury and Venus
@at h2
@bg mercury
@mus justinian
you*: And as an arrow hits the mark before the string's stopped shaking, we ran like that into the second kingdom. {{Par5.91-93}}
You never notice going up. You only notice that she's happier, and that the planet has got brighter for it.
you*: And if the star changed, and laughed, what did I do, who by nature am so ready to change in every possible way? {{Par5.97-99}}
you*: As in a fish pond that's quiet and clear, the fish draw in to something that comes from outside, if they think that it's their dinner, I saw more than a thousand splendours draw in to us. And in every one of them you could hear, "Here's somebody who'll make more of our love." {{Par5.100-105}}
~* You were lucky when you were born! They're letting you see the thrones, and you haven't even finished your soldiering. {{Par5.115-117}}
beatrice*: Speak, speak! Don't be afraid. Believe them as you'd believe gods. {{Par5.122-123}}
? You can see that he's got himself a nest in his own light. It comes out at his eyes when he smiles.
+ "Who are you, sir?" {F rec}
  He's so pleased to be asked that he gets brighter and brighter, until you can't see him at all.
+ "And why have they put you here?" {S rec}
  He hides himself in his own light, as the sun does, when it has burnt up all the mist.
+ "Is it true? Did I make more of it?" {C}
  All of them laugh, and it lights up the planet from one side to the other.
.
@bg justinian
justinian*: After Constantine had turned the eagle round, against the way that the sky goes, the bird of God stayed for two hundred years and more on the edge of Europe. It ruled the world from there, under the shadow of its holy feathers, from one hand to another, and it came into mine. {{Par6.1-9}}
justinian*: I was Caesar, and I am Justinian. {{Par6.10}}
He was. He isn't now. You notice that he's kept his own name, and let the other one go.
justinian*: And because the first love wanted it, and I feel that love now, I took what was too much, and what was no use, out of the laws. {{Par6.11-12}}
@note justinian
He'd thought, before that, that there was only one nature in Christ. Pope Agapetus put him right. And as soon as he was walking in step with the Church, he was given the great work to do, and gave himself up to it altogether. He left the wars to somebody else.
justinian: That answers your first question. But I'd better go on a bit.
He goes on for a whole canto. It's the only one in the poem that has one person talking from one end to the other, and he's the Emperor, so nobody stops him.
? He's going to tell you the history of Rome. All of it. What do you want to listen for?
+ The eagle. {F rec}
  justinian: You know what it did in the hands of those great Romans, against Brennus, and against Pyrrhus. It brought down the pride of the Arabs who came over the Alps behind Hannibal.
  justinian*: Then, near the time when Heaven wanted to bring the whole world round to its own calm way, Caesar took hold of it, because Rome wished him to. What it did when it left Ravenna, and jumped the Rubicon, was such a flight that no tongue could follow it, and no pen. {{Par6.55-63}}
+ The people it fell on. {C}
  justinian: Cleopatra's still crying about it. She ran away in front of it, and took a sudden black death from an asp.
  justinian: With that one it ran as far as the Red Sea. And with him it brought the world into such a peace that they locked up the doors of the temple of Janus.
+ What it was for. {S rec}
  justinian*: But all that it had done before that, and all that it was going to do, looks small and dark, if you see it with a clear eye in the hand of the third Caesar. {{Par6.82-87}}
  He means Tiberius. He was nobody much. He had a man in Judaea, called Pilate.
.
@note eagle6
justinian*: Let the Ghibellines get on with it, let them get on with their tricks under some other flag! You can't follow this one if you've come apart from justice. {{Par6.103-105}}
justinian: And don't let this new Charles try to pull it down with his Guelphs. Let him look out for its claws. They've had the skin off a bigger lion than he is.
Then he tells you about the little star that you're in. It's for good people who worked hard so that they'd be remembered. Their love had a bit of something else in it, so it went up with less life. They think that the size of it's exactly right.
justinian*: Different voices make sweet music. And so in our life the different seats make a sweet harmony between these wheels. {{Par6.124-126}}
justinian*: And inside this pearl shines the light of Romeo. What he did was great, and beautiful, and they were ungrateful for it. {{Par6.127-129}}
You ask him to tell you about that one.
justinian*: Raymond Berenger had four daughters, and every one of them was a queen. And Romeo did that for him. He was a poor man, and a pilgrim. {{Par6.133-135}}
justinian: And then some crooked things were said, and they made the Count ask this just man for his accounts. He'd turned every ten into twelve.
justinian*: So he left, poor and old. And if the world knew the heart that he had, begging his life crust by crust, it praises him a great deal, and it would praise him more. {{Par6.139-142}}
@note romeo
? He's an emperor. He's got his choice of the whole history of the world, and he's finished it with a beggar.
+ Ask if Romeo ever got his good name back. {S}
  justinian: You're going to see to that, aren't you?
  = He was one of the people whom I'd most have liked to meet. He never spoke to me. He just shone.
+ You know something about crusts. {C rec}
  You don't yet. It's 1300. You'll know it later on.
  = I wrote that line in somebody else's house. I'd got down to the word "crust", and they called me in to dinner.
+ Ask him about the accounts. {F}
  justinian: They were perfectly correct.
  = They'd asked me for my accounts, too. I didn't go back to show them. It was the best thing that I ever had in common with anybody.
.
~* Osanna, sanctus Deus sabaoth! {{Par7.1}}
@hide justinian
And he turns in time to his own tune, and he and the others go dancing off, and a sudden distance puts a veil on them, like very quick sparks.
@bg mercury
You've got a question. "Tell her, tell her," you say to yourself, "tell her," meaning your lady. But you're so much in awe even of the first letter of her name, and the last ones, that your head goes down, like somebody falling asleep.
beatrice: You're wondering why God wanted to buy us back in just that way. And brother, it's buried from the eyes of everybody whose mind hasn't grown up in the flame of love. But a great many people aim at it, and not many of them see it. So I'll tell you.
beatrice*: The man who was never born wouldn't put up with a bridle on his will, and it was for his own good. In damning himself he damned all his children. And so mankind lay sick down there, for many hundreds of years, and terribly wrong, until it pleased the Word of God to come down. {{Par7.25-30}}
beatrice*: Either God had to forgive it, only out of his courtesy, or man had to make up for his own silliness by himself. {{Par7.91-93}}
beatrice*: And man couldn't. He couldn't go down as far, by obeying, as he'd meant to go up when he disobeyed. {{Par7.97-100}}
? So it'll have to be God who does it. She waits, to see whether you've got there.
+ "He could have just forgiven us." {C}
  beatrice: He could. And you'd have been lying there, forgiven.
+ "He did both." {F rec}
  She's so pleased that Mercury gets brighter.
+ "It can't be done." {S}
  beatrice: No. That's what's so good about it.
.
beatrice*: Because the work's dearer to the one who does it, the more it shows the goodness of the heart that it came from, God's goodness, that has its stamp on all the world, was glad to go by every way that he had, to lift you up again. {{Par7.106-111}}
beatrice*: And between the last night and the first day, there never was and there never will be anything so high, or so magnificent, done by the one way or the other. God was more generous, when he gave himself, so that man should be able to get up again, than if he'd only let him off. {{Par7.112-117}}
@note cur
@fx white1
@fx clear
@at h3
@bg venus
@mus venus
The people in the old days, who were wrong, and in danger, used to think that the love that drives you mad came down from this star. They gave it presents. They called it Venus, and they said that it had a boy who sat on Dido's lap.
you*: I didn't notice that I was going up into it. But my lady made me quite sure that I was there, because I saw her get more beautiful. {{Par8.13-15}}
you*: And as you can see a spark in a flame, and make out one voice in another, when the one holds still, and the other comes and goes, I saw more lamps in that light, going round in a ring. {{Par8.16-21}}
They've been dancing with the Seraphim, and they've left off to come to you. Wind and lightning would seem slow and lame beside them. They're singing Osanna, and you've wanted to hear it again ever since.
charles*: We're all ready to do what you'd like, so that you'll be glad of us. We go round with the princes of Heaven. You once said to them, in the world, "You who move the third heaven by understanding." {{Par8.32-37}}
charles: And we're so full of love that, if you'd like it, a little rest won't be any less sweet.
That's a line of yours. He's quoted you to your face, in Paradise. Whoever he is, he's somebody who used to know your songs.
you*: Tell me, who are you? {{Par8.44}}
charles*: The world only had me for a little time, down there. If it had been longer, there's a lot of harm coming that wouldn't come. {{Par8.49-51}}
charles*: It's my happiness that hides me from you. It shines all round me, and covers me, like an animal that's wrapped up in its own silk. {{Par8.52-54}}
charles*: You were very fond of me, and you had good reason to be. If I'd stayed down there, I'd have shown you more of my love than the leaves. {{Par8.55-57}}
@note charles
It's Charles Martel. He was the King of Hungary, and he was twenty-three. He came to Florence with two hundred knights, all in scarlet and green, to meet his father, and he was there for three weeks. Then he went home and died, and so did his wife.
? You'd made plans. You were both young, and one of you was a king.
+ "I was going to show you the new ones." {S}
  charles: Go on and show me. We've got all day.
  = I've never had so good a patron. He'd have been fifty now. I might have written the whole thing at his kitchen table.
+ "How can a good seed come up bitter?" {F rec}
  He's been telling you about his brother Robert, who's so mean that he ought to be told to look out for his ship. And his family were such generous people.
  charles: If I can show you one true thing, what you're asking about will be in front of your face, and not behind your back.
+ "I missed you." {C rec}
  It gets so bright in there that you've got to look away.
  = I had a friend for three weeks, once. People say to me, you can't have known him well.
.
charles*: Now say, would it be worse for man on earth, if he weren't a citizen? {{Par8.115-116}}
you*: Yes. And I don't need to be told why. {{Par8.117}}
charles*: And can he be one, if people don't live in different ways down there, and do different jobs? Not if your master writes it properly for you. {{Par8.118-120}}
charles*: So one's born a Solon, and another one's a Xerxes, and another's Melchizedek, and another's the man who lost his son when he flew through the air. {{Par8.124-126}}
The heavens put the stamp on, he says, and they don't look to see whose house it is. That's how you get Esau and Jacob. If God didn't see to it, people would only ever turn out like their fathers.
charles*: And if the world down there took notice of the foundation that nature lays, and built on that, it would have good people. But you take somebody who was born to wear a sword, and you twist him into a monk. And you make a king of somebody who ought to be giving sermons. So you've lost your road. {{Par8.142-148}}
@note vocations
@hide charles
Then another of those splendours comes over to you. You can see, by how it brightens up outside, that it would like to please you.
cunizza*: I was called Cunizza, and I shine here because the light of this star got the better of me. But I forgive myself quite cheerfully for the thing that made my fate, and it doesn't bother me. Your ordinary people might find that hard to follow. {{Par9.32-36}}
@note cunizza
Everybody knew about her. She had four husbands, and there was a poet too, and he was Sordello. She'd got a brother who was a tyrant, and he's up to his eyes in boiling blood, and you've seen him. When she was old, she lived in Florence, and set all her family's slaves free.
? And there she is, as merry as anything.
+ "You don't mind?" {C rec}
  cunizza: What a lot of love there was in it! It wanted pointing in the right direction, that's all.
  = I once put a woman in Hell for a good deal less than Cunizza ever did. I know what the difference is. I'd still like to have them both to dinner.
+ "You're Sordello's..." You stop. {S}
  cunizza: Has he got past the gate yet?
  = I didn't like to say that he was sitting on a hill by himself, being nobody's. She'd have gone down for him.
+ "How can you forgive yourself?" {F rec}
  cunizza: Somebody else did it first.
  = It doesn't mean that it wasn't wrong. It means that she had looked at it, for as long as you're meant to, and there wasn't anything more there to look at.
.
@hide cunizza
And there's another one, like a fine ruby with the sun on it. Up there you get brighter when you're glad, as here you laugh. Down below, a shade gets darker outside when it's sad inside.
you*: God sees everything, and your sight goes right inside his. So there's nothing that I want that can hide from you. Then why don't you give me what I'm wanting? I wouldn't be waiting for your question, if I could get into you as you get into me. {{Par9.73-81}}
folco: They called me Folco. I was from Marseilles. When it was right for my age, I burned more than Dido did, until my hair went grey.
He was a troubadour, and a very good one. Then he was a monk, and then he was a bishop.
folco*: But we don't repent here. We laugh. It isn't about the fault, because that doesn't come back to mind. It's about the strength that arranged it all, and saw to it. {{Par9.103-105}}
@note folco
folco*: You want to know who's in that lamp, that's sparkling here beside me like the sun's ray in clear water. Know that Rahab's at peace in there. And she joined our order, and it has her stamp on it in the highest degree. {{Par9.112-117}}
folco*: Christ's triumph took her up into this heaven before any other soul. {{Par9.119-120}}
She was a whore, in Jericho. She hid two spies under some flax on her roof, and hung a red cord out of the window.
@note rahab
folco: It's quite right that she should be in one of the heavens, for a palm. She helped with the first glory that Joshua got in the Holy Land. The Pope doesn't seem to think about that much.
He's off. He was a bishop, after all.
folco*: Your city makes the cursed flower, and spreads it about. It's led the sheep astray, and the lambs, because it's turned the shepherd into a wolf. {{Par9.130-132}}
It's got a lily on one side of it, and Saint John's on the other. It's called a florin.
folco*: That's why they've left the Gospel, and the great doctors, and only study the Decretals. You can see it by the margins. Their thoughts don't go to Nazareth, where Gabriel opened his wings. {{Par9.133-138}}
@note florin
? You've been in three heavens, and you've been told off about Florence in two of them.
+ Take it. It's true. {F}
  = Everybody up there talks about us. It's very nice to be so well known.
+ Look back at the ruby. {C}
  He's laughing, as if he'd never said anything sharp in his life.
  = A king, and a lady with a past, and a troubadour, and a whore. They were all in the same light. If I'd been making it up, I'd have been more careful about the company.
+ "It'll soon be over," he says. {S rec}
  folco*: But the Vatican, and the other chosen parts of Rome, that have been a graveyard for the soldiers who followed Peter, will soon be free of this adultery. {{Par9.139-142}}
  = It's twenty years since he said "soon". I've learnt that it's a word that they use differently.
.
The shadow of the earth comes as far as this star, and it ends there, in a point. That's the last of it. You won't see it any more.
@fx black
@hide all
@ch c25|XXV|The dance|Paradiso 10 to 14. In the sun
@at h4
@bg sun
@mus sun
=* He looked at his Son, with the Love that the one and the other breathe out for ever, that first power that nobody can put into words. And he made everything that turns, in the mind or in space, so well arranged that you can't look at it without getting a taste of him. {{Par10.1-6}}
=* So lift up your eyes with me, reader, to those high wheels, and begin to gaze at the art of that master, who's so in love with it, inside himself, that he never takes his eyes off it. {{Par10.7-12}}
You're in the sun. You didn't notice going up, except as you notice a thought when you've already had it.
And there are people there, and you can see them. So you can work out how bright they must be.
beatrice*: Thank him! Thank the sun of the angels, who's brought you up to this one, that you can see. {{Par10.52-54}}
? You've never wanted so much to give yourself away.
+ Thank him. {C rec}
  You do it so hard, with all of you, that you forget about Beatrice. She isn't cross. She laughs, and her eyes are so splendid that your mind comes to bits again, and starts noticing things.
+ Thank her. {S}
  She points upwards.
+ Try to think how it's done. {F}
  You can call up all the wit and art and practice that you've got. You could never say it so that anybody could imagine it. They could believe it, though, and want to see it.
.
Twelve of them make a crown round the two of you. They're sweeter to listen to than they are bright to look at. They turn, singing, three times, like stars near the pole.
you*: They looked to me like ladies who haven't left off the dance, but stop, and are quiet, and listen until they've caught the next tune. {{Par10.79-81}}
@note sun
@bg aquinas
aquinas*: Anybody who wouldn't give you wine out of his bottle, when you're so thirsty, would be no more free than water that isn't running down to the sea. {{Par10.88-90}}
aquinas: You'd like to know what flowers this garland's made of. I was one of the lambs of Dominic's flock, where they fatten well if they don't go astray. I'm Thomas of Aquino. The one on my right was my brother, and my master, Albert.
He goes round the circle, and introduces them all. He does it in proper order, as you'd expect. There's a lawyer, and he's laughing. There's Peter Lombard, who offered his treasure to the Church as the poor widow did.
aquinas*: The fifth light's the most beautiful of us, and it breathes such a love that all the world down there is greedy for news of it. {{Par10.109-111}}
That's Solomon. They'd all like to know if he was saved. A great many important people have said that he wasn't.
aquinas: And the holy soul in there showed the lying world for what it is, to anybody who listens to him. His body's down in Cieldauro. He came to this peace from being a martyr, and an exile.
That's Boethius. He wrote a book in prison, while they were getting ready to beat him to death. You had it by your bed the year that Beatrice died.
@note boethius
Then he gets to the last one, on his own left hand.
aquinas*: This is the eternal light of Siger. When he lectured in the Street of Straw, he proved some truths that people hated him for. {{Par10.136-138}}
@note siger
? On earth he wrote a whole book to prove that Siger was wrong.
+ "I thought that you two didn't get on." {C}
  aquinas: We've been over it since. He dances very well.
  = He'd given him the place at his own shoulder. I looked for some sign that it had cost him something. It must have been a long time ago.
+ "So which of you was right?" {F rec}
  aquinas: I was. That isn't the end of the matter, as it turns out.
  = I'd been a guest in houses where they wouldn't sit at the same table over a comma. I thought that they'd like to know about the seating.
+ Listen to the music. {S}
  = I had never known that thinking had a tune. They were all on the same note, and nobody was singing the same thing.
.
you*: Then, like a clock that calls us, at the hour when the bride of God gets up to sing her bridegroom his morning song, so that he'll love her, and one part of it pulls, and another part pushes, and it goes ting, ting, with such a sweet note, I saw that glorious wheel move, and give back voice for voice. {{Par10.139-146}}
@bg francis
@mus francis
=* Oh, the silly worries of men! What poor arguments they are, that make you beat your wings down there so near the ground! {{Par11.1-3}}
=* One man was going after the law, and one after medicine, and one after a good living in the Church. One was ruling, by force or by cheating, and one was robbing people, and one was in business. One was worn out with the pleasures of the flesh, and one was doing nothing at all. {{Par11.4-9}}
=* And I was let off all of it, and I was up in the sky with Beatrice, being given such a glorious welcome. {{Par11.10-12}}
And then, since you've wondered about something that he said, about sheep, Thomas tells you a love story.
aquinas*: The providence that rules the world set up two princes for the bride of Christ, to be her guides on one side and the other. {{Par11.28-36}}
aquinas*: One of them was all on fire like the Seraphim. The other had so much wisdom on earth that he was a splendour of the light of the Cherubim. I'll talk about the one. You're praising them both, whichever one you take. They were both working for the same end. {{Par11.37-42}}
aquinas*: There's a slope that hangs down from a high mountain, and Perugia feels the cold and the heat off it. And where it's least steep, a sun was born into the world, as this one is sometimes, out of the Ganges. {{Par11.45-51}}
@foot oriente
So nobody ought to say Assisi, when they talk about that place, he says. They ought to say the East.
aquinas*: He was only a boy when he ran into a war with his father, for the sake of a certain lady. She's like death: nobody's glad to unlock the door to her. {{Par11.58-60}}
He took off all his clothes, in front of the Bishop, and gave them back to his father, and married her on the spot. And from one day to the next he loved her more.
aquinas*: She'd lost her first husband. And for eleven hundred years and more, despised and in the dark, she waited, and nobody asked her, until he came. {{Par11.64-66}}
aquinas*: It hadn't done her any good to be so faithful, and so fierce, that when Mary stayed down below, she wept with Christ up on the Cross. {{Par11.70-72}}
aquinas*: But I'll say it more plainly. The lovers are Francis and Poverty. {{Par11.73-75}}
@note francis
aquinas*: They got on so well, and they looked so happy, that it made people think holy thoughts. And old Bernard was the first who took his shoes off, and ran after such peace. And while he was running, he thought that he was slow. {{Par11.76-81}}
aquinas*: Oh, what riches that nobody knew about! Giles takes his shoes off, and Sylvester takes his shoes off, to go after the bridegroom, they like the bride so much. {{Par11.82-84}}
He stood in front of Pope Innocent, the son of a cloth merchant, looking a perfect sight, and he told him like a king what he'd made up his mind to do. And because he was thirsty to be a martyr, he went and preached Christ to the Sultan, and the Sultan sent him home with an escort.
aquinas*: On the rough rock between the Tiber and the Arno he had the last seal from Christ, and he carried it in his body for two years. {{Par11.106-108}}
aquinas*: And when it pleased God to bring him up to the reward that he'd earned by making himself small, he left his dearest lady to his brothers, as to his rightful heirs, and told them to love her, and be true to her. {{Par11.109-114}}
And he wanted to go from her lap, on the bare ground. He didn't want any other coffin.
@note stigmata
? That's Thomas Aquinas, the greatest of the Dominicans. He's been praising the founder of the Franciscans.
+ "And your own people?" {F rec}
  aquinas: Oh, my own people. They've got greedy, and wandered off. There are so few of them left who stay close to the shepherd that it wouldn't take much cloth to make their hoods.
  = He praised the others, and told the truth about his own. I've tried to do that with Florence. I find the second half easier.
+ "Go on about Francis." {C rec}
  aquinas: You'd do better to sing about him, up here, than talk.
  = I had meant to put something in about the birds, and I forgot. I was thinking of the shoes.
+ Wait. There's somebody else who wants to speak. {S}
  = I thought that I'd counted everybody who was wise. And then there was another ring of them, and there was some light behind that.
.
@hide all
@bg dominic
@mus dominic
He's hardly got the last word out when the holy millstone starts to turn. And before it's gone once round, another has shut it in a circle, and matched step with step, and song with song.
you*: As two rainbows bend through a thin cloud, side by side, the same colours, and the outer one's born from the one inside, those two garlands of everlasting roses were turning round us, and the outer one answered the inner. {{Par12.10-21}}
bonaventure*: The love that makes me beautiful draws me to speak about the other leader. {{Par12.31-32}}
It's Bonaventure, and he's a Franciscan. And he tells you about Dominic.
bonaventure*: In that part where sweet Zephyr gets up, to open the new leaves that Europe dresses herself in, not very far from where the waves beat that the sun hides behind, there's lucky Calaruega. {{Par12.46-52}}
bonaventure*: There the lover of the Christian faith was born, the holy athlete, kind to his own people, and hard on his enemies. {{Par12.55-57}}
bonaventure*: Many a time his nurse would find him, awake, and saying nothing, on the ground. As if he were saying, "This is what I've come for." {{Par12.76-78}}
bonaventure*: He was called Dominic, and I speak of him as of the gardener whom Christ chose for his garden, to help him. {{Par12.70-72}}
@note dominic
He got to be a great teacher in no time, not for the sort of thing that people sweat over now, but for love of the real manna. He went to the Pope, and he didn't ask for a good living, or for leave to pay out two or three for every six. He asked to be allowed to fight for the seed that these twenty-four plants came from.
bonaventure*: If one wheel was like that, of the chariot that Holy Church defended herself in, you ought to see quite plainly how good the other one was, that Thomas was so polite about before I came. {{Par12.106-111}}
Then he sighs. His own Franciscans have gone off the track. There's mould where there used to be a good crust.
bonaventure*: I dare say that if somebody went through our book page by page, he'd still find a sheet where he could read, "I'm what I always was." {{Par12.121-123}}
? It's Franciscan for "hardly any of us."
+ "Who are the others?" {F rec}
  bonaventure*: Hugh of Saint Victor's here with them, and Peter of Spain, who shines down there in twelve little books. Nathan the prophet, and Chrysostom, and Anselm, and that Donatus who was good enough to put his hand to the first of the arts. {{Par12.133-138}}
  Donatus wrote a grammar. Everybody has been beaten over it. They've put a schoolmaster in Heaven, for teaching small boys their parts of speech, and he's got the same light as the rest.
+ "And who's that next to you?" {C rec}
  He's got a very odd look, that one. He's gazing at something that hasn't happened yet.
+ "It's a beautiful day for it." {S}
  bonaventure: It's always day here. It's the sun.
.
bonaventure*: And here beside me shines the abbot from Calabria, Joachim, who had the spirit of a prophet. {{Par12.139-141}}
He'd spent years arguing against Joachim's followers. That's twice. You think that somebody has planned the seating.
@note joachim
@hide all
@bg solomon
@mus solomon
There's something still puzzling you, and Thomas can see it. He'd said that nobody was ever wiser than Solomon. And you've been thinking, what about Adam? What about Christ?
aquinas: He was a king, and he asked for enough sense to be a good king. He didn't want to know how many angels move the spheres, or if you can draw a triangle in a half circle without a right angle in it. That's what I meant. Among kings.
aquinas*: And let this always be lead on your feet, to make you go slowly, like a man who's tired, both to the yes and to the no, when you can't see. {{Par13.112-114}}
aquinas*: People shouldn't be too sure when they judge, like somebody who counts the corn in the field before it's ripe. {{Par13.130-132}}
aquinas*: For I've seen a thorn look stiff and fierce all the winter through, and then carry the rose on its tip. {{Par13.133-135}}
aquinas*: And I've seen a ship go straight and fast over the sea, for the whole of the voyage, and go down in the end in the mouth of the harbour. {{Par13.136-138}}
aquinas*: So don't let Mrs. Bertha and Mr. Martin think, because they see one man stealing, and another making an offering, that they've seen inside what God has decided. The one may get up, and the other one may fall. {{Par13.139-142}}
@note judge
? You've got a feeling that he isn't only talking to Mrs. Bertha.
+ You've put a good many people in Hell. {S}
  = I was told so by Thomas Aquinas, to my face, and he was perfectly nice about it. I put it in. I thought that if anybody was going to say it, it had better be him.
+ You think about a man who's walking up and down in a green light. {C}
  = There's a thorn that I've gone on looking at all winter.
+ "Lead on my feet," you say. {F rec}
  = I've been going slowly ever since. Sometimes, when I'm asked what I think of somebody, I look at my shoes.
.
@hide aquinas
@bg embrace
@mus sun
As the water in a round bowl moves from the rim to the middle, or from the middle to the rim, that's how it goes, from Thomas to Beatrice. It's her turn. You've got another question, she says, and you haven't said so. You haven't even thought it yet.
beatrice: Tell him if this light that's in flower round you will stay with you for ever, just as it is now. And if it does, then when you can be seen again, how won't it hurt your eyes?
They're so glad that they go round faster. If you're sorry that people have to die down here to live up there, you haven't seen how cool that rain is.
A quiet voice speaks, out of the brightest light in the inner ring. It might be the voice of the angel to Mary. It's the man who wrote the Song of Songs.
~* As long as the feast of Paradise lasts, so long will our love shine round us in a robe like this. {{Par14.37-39}}
~* When the flesh is put on again, glorious and holy, we'll be more pleasing, because we'll be whole. {{Par14.43-45}}
~* Like a coal that gives out flame, and beats it with its own white glow, this brightness that's round us already will be beaten by the flesh that the earth is covering up all this time. {{Par14.52-57}}
~* And so much light won't be able to tire us. The body will be strong enough for anything that can make us glad. {{Par14.58-60}}
you*: Both the choirs said "Amen!" so quickly that you could see how much they longed for their dead bodies. {{Par14.61-63}}
you*: And perhaps not for themselves only, but for their mamas, and for their fathers, and for the others who were dear to them, before they were flames that last for ever. {{Par14.64-66}}
@note mamas
? Mamas. You've put "mamas" in the Paradiso. There are going to be complaints.
+ Leave it in. {C rec}
  = I was going to put "mothers". Then I thought of who I'd be looking for.
+ Ask Antonia. {S}
  antonia: You're not to touch it.
  = They have everything there is, and they still want to be hugged. I was told not to change it.
+ It's only accurate. {F}
  = A soul isn't a person. Thomas says so. He was standing next to me at the time, and he said Amen as loudly as anybody.
.
@bg sun
you*: And look, all round, equally bright, a shining was born beyond the one that was there, like a horizon getting light. And as in the early evening new things begin to show in the sky, so that you see them, and you're not sure, I thought that I was starting to see other beings there, making a ring outside the first two. {{Par14.67-75}}
Three rings. You can't look at the last one. It's the sparkling of the Holy Ghost, and it gets so white, so suddenly, that your eyes give up.
You look at Beatrice instead, and she lends you some strength. And when you put up your head, you've been moved.
@fx black
@hide all
@ch c26|XXVI|The arrow|Paradiso 14 to 18. In Mars
@at h5
@bg mars
@mus cross
It's red. It's redder than usual. And you say your thanks, in the language that's the same in everybody, and you know before you've finished that they've been accepted.
@bg cross
Two bars of light are lying across the planet, like the Milky Way, that has even the wise men wondering, and they make a cross. There are lights moving along it, up and down and from side to side, like the specks of dust that you see here in a sunbeam, when it comes through the shutters that people have made to keep themselves cool.
you*: Here my memory's too much for my wit. That cross was flashing Christ, and I can't find anything to compare it to. {{Par14.103-105}}
you*: But anybody who takes up his cross, and follows Christ, will forgive me for what I leave out, when he sees Christ in that whiteness, like lightning. {{Par14.106-108}}
@note rhyme
you*: And as a viol and a harp, tuned with all their many strings, make a sweet jingle for somebody who can't pick out the notes, a melody gathered along the cross from the lights that were there, and carried me off, and I couldn't make out the hymn. {{Par14.118-123}}
"Rise," it says. "Conquer." You can tell that it's praising somebody. These are the ones who died fighting.
And then the strings stop, all together, to let you ask.
you*: As through the quiet, clear evening sky, now and again, a sudden fire runs, and makes your eyes jump that were resting, and you'd think that it was a star changing its place, a star ran like that, from the right arm of that cross to the foot of it. {{Par15.13-21}}
It looks like a fire behind alabaster. If your great poet's to be believed, Anchises held out his arms like that, when he saw his son coming in Elysium.
cacciaguida*: O sanguis meus, o superinfusa gratia Dei! {{Par15.28-29}}
My blood! That's what it means. Nobody has called you that for some time.
@note anchises
And then he goes on, and it's so deep that you can't follow it. He isn't hiding it. It's just that he's aiming over your head. And when the bow has gone a bit slack, and he's come down to where people talk, the first thing that you catch is this.
cacciaguida*: Blessed be you, three and one, who are so courteous to my seed! {{Par15.46-48}}
He's been reading about it, he says, in the big book where the black never changes, nor the white. He's been hungry for a long time.
cacciaguida: You don't ask me who I am, or why I seem happier to see you than anybody else in this merry crowd. You think that I know what you're thinking. You're quite right. But I'd like to hear your voice say it.
? You turn to Beatrice. She's heard you before you've spoken. She smiles, and it makes your wings grow.
+ "I can only thank you with my heart. What's your name?" {F rec}
  You call him a living topaz. It's how one talks to him, somehow.
+ "Are you my...?" {C rec}
  You haven't got a word for it. There are too many greats.
+ "I'm a bit out of my depth," you say. {S}
  cacciaguida: You're one of us, then.
.
cacciaguida*: Leaf of mine, I've been so pleased with you, only waiting for you. I was your root. {{Par15.88-89}}
cacciaguida*: The man whom your family has its name from, and who's been going round the mountain for a hundred years and more, on the first ledge, was my son. He was your great-grandfather. You really ought to shorten that long labour for him, with what you do. {{Par15.91-96}}
So that's who's been under one of those rocks. You must have walked right past him.
He's called Cacciaguida. He's your great-great-grandfather.
@note cacciaguida
@bg cradle
@mus oldflorence
@amb birds
cacciaguida*: Florence, inside the old ring of walls, where she still hears the hours rung, used to live in peace, and was sober and decent. {{Par15.97-99}}
cacciaguida*: She hadn't got any little chains, or any crown, or any embroidered skirts, or a belt that you'd look at more than at the person. {{Par15.100-102}}
cacciaguida*: A daughter didn't frighten her father yet by being born, because the wedding day and the dowry hadn't run off out of all measure. {{Par15.103-105}}
cacciaguida*: I've seen Bellincione Berti go about with a leather belt, and a bone buckle, and his lady come away from the mirror without any paint on her face. {{Par15.112-114}}
cacciaguida*: Oh, they were lucky! Every one of them knew where she'd be buried, and none of them was left alone in her bed yet, because of France. {{Par15.118-120}}
cacciaguida*: One would sit up and look after the cradle, and to comfort it she'd use that talk that amuses the fathers and the mothers first. {{Par15.121-123}}
cacciaguida*: Another would be pulling the threads from her distaff, and telling her household stories, about the Trojans, and Fiesole, and Rome. {{Par15.124-126}}
@note oldflorence
antonia: Was it really like that?
@dante old
you: I don't suppose so. He'd been away for a hundred and fifty years.
antonia: You've been away for nineteen.
@dante pilgrim
cacciaguida*: Into such a restful, such a beautiful life, among such faithful citizens, in such a sweet inn, Mary gave me, when they called on her with loud cries. And in your old Baptistery I was made a Christian, and I was made Cacciaguida, both at once. {{Par15.130-135}}
He followed the Emperor Conrad, who made him a knight. He went on crusade behind him, and there somebody untied him from the lying world.
cacciaguida*: And I came from martyrdom to this peace. {{Par15.148}}
@amb off
@bg florence
? You find that you're saying "voi" to him, as they used to at Rome. Sir. Beatrice is standing a little way off. She coughs.
+ "You're my father. You make me so bold that I'm more than myself." {C rec}
  you*: You are my father, sir. You give me all the courage that I need to speak. You lift me up so high that I'm more than I am. {{Par16.16-18}}
+ "We're quite an old family, then." {S}
  =* Oh, this small nobility of blood of ours! If you make people proud of you down here, where we're all so weak, I'll never be surprised at it. Up there, where nobody wants the wrong thing, I mean in Heaven, I was proud of it myself. {{Par16.1-6}}
+ "What was Florence like? Who were they all?" {F rec}
  You've been wanting to ask somebody that for years.
.
@note voi
Then he goes through the families. There are about forty of them. They've got the names of streets now. He says that it was a fifth of the size, and it would have been much better if the people from the villages had stayed in the villages. You have to put up with the stink, he says, of the peasant from Aguglione. He's a martyr, and he's in Heaven, and he's from Florence.
cacciaguida*: Everything of yours has got its death, as you have. But some of them last a long time, and it hides in them, and your lives are short. {{Par16.79-81}}
cacciaguida*: And as the turning of the moon covers the beaches, and uncovers them, and never stops, that's what Fortune does with Florence. {{Par16.82-84}}
? He's got to a young man, who was riding in over the bridge on Easter morning, to marry the wrong girl.
+ "I know about him." {S}
  They killed him, under the statue of Mars. There were two families, and there've been two parties in Florence ever since.
  cacciaguida*: A great many people would be happy, who are sad, if God had given you to the river Ema, the first time that you came to town. {{Par16.142-144}}
+ "It was one wedding." {C}
  cacciaguida: It was one dinner. Somebody upset a plate.
  = He told me the name of the man whom it all came from. It's a perfectly good family. We've been killing each other over that boy for a hundred years.
+ "What did the flag look like? In your day?" {F rec}
  It was a white lily, on red. They've turned it round now.
  cacciaguida*: With these people I saw Florence so much at rest that she hadn't got any reason to cry. The lily had never been put upside down on its pole, or turned red by quarrelling. {{Par16.148-154}}
.
@note buondelmonte
You've been getting ready to say something for some time. Beatrice can see it. She says that you ought to let the heat out. It isn't that they need to be told. It's to get you used to saying that you're thirsty, so that somebody'll pour you a drink.
@bg gatti
@mus exile
you*: While I was still with Virgil, going up the mountain that cures the souls, and going down into the dead world, some heavy things were said to me about my future life. Though I do feel that I'm quite four-square against the blows of chance. {{Par17.19-24}}
? Farinata told you, and Brunetto, and a thief with snakes on his hands. Nobody has said it straight out.
+ "I'd be glad to know what's coming. An arrow comes more slowly if you've seen it coming." {F rec}
  He doesn't answer in riddles, like the ones that silly people used to get stuck to, before the Lamb of God was killed. He answers in plain words.
+ "Is it as bad as they said?" {S}
  cacciaguida: Yes.
  He doesn't make you wait for the rest.
+ "I'd rather not know." {C}
  Beatrice looks at you.
  you: Tell me.
.
cacciaguida: It doesn't have to happen because I've seen it. A ship going down the river doesn't move because somebody's watching it. And it comes to me from there, as sweet music comes to the ear from an organ, the time that's being got ready for you.
cacciaguida*: As Hippolytus had to leave Athens, because of his cruel, lying stepmother, you've got to leave Florence. They want it, they're looking for a way already, and it'll soon be done, by the one who's thinking about it, there where they buy and sell Christ all day long. {{Par17.46-51}}
@bg exile
cacciaguida*: You'll leave everything that you love most dearly. That's the first arrow that the bow of exile shoots. {{Par17.55-57}}
@foot sale
cacciaguida*: You'll find out how salt other people's bread tastes, and how hard a road it is, going down and up other people's stairs. {{Par17.58-60}}
@note bread
In Florence they don't put salt in the bread. They still don't.
cacciaguida*: And what will weigh on your shoulders most is the bad, stupid company that you'll fall into that valley with. {{Par17.61-63}}
cacciaguida*: It'll do you credit to have made a party of your own, by yourself. {{Par17.68-69}}
It hasn't happened yet. It's 1300. You're a respectable man with a house, and they've just put you up for office.
And you, who are writing it down, have been on those stairs for nineteen years.
@note exile
cacciaguida*: Your first refuge, and your first inn, will be the courtesy of the great Lombard. He'll look at you so kindly that, of doing and asking, between you two, the one will come first that with other people comes last. {{Par17.70-75}}
There's a boy there, nine years old, whom nobody's taken any notice of. He tells you some things about him that nobody would believe. You're not to repeat them.
That's Can Grande. He's thirty now, and he owns half of Lombardy. You've sent him this canto.
@note cangrande
cacciaguida*: But I wouldn't want you to hate your neighbours. Your life's going into the future a long way further than the punishment of their treachery. {{Par17.97-99}}
? You've got one more thing to ask him. If you go back and say who you saw down there, a lot of powerful people are going to be very angry. And you'll be living in their houses.
+ "Should I leave out the names?" {S}
  He's a flame, but you'd swear that he raised his eyebrows.
+ "If I'm afraid to be a friend to the truth, I won't live among the people who'll call this the old days." {F rec}
  you*: And if I'm a timid friend to the truth, I'm afraid of losing my life among those who'll call this time ancient. {{Par17.118-120}}
+ "Some of them have been kind to me." {C}
  You think of the lord of Ravenna, whose bread you're eating. His aunt is in the second circle.
.
He flashes first, like a gold mirror with the sun on it.
cacciaguida*: A conscience that's dark with its own shame, or with somebody else's, will certainly feel that what you say is rough. {{Par17.124-126}}
cacciaguida*: All the same, get rid of every lie, and show the whole of what you've seen. And let them scratch where it itches. {{Par17.127-129}}
cacciaguida*: If your voice is unpleasant at the first taste, it'll leave something nourishing behind, once it's been digested. {{Par17.130-132}}
cacciaguida*: This shout of yours will do what the wind does, that hits the highest tops the hardest. And that's no small reason to be proud. {{Par17.133-135}}
@carry cacciaguida
@note scratch
He's enjoying what he's thinking now, and you're tasting what you've been given, the sweet with the bitter.
@bg cross
@mus cross
beatrice*: Think about something else. Think that I'm near him, who takes the weight off every wrong. {{Par18.5-6}}
You look at her, and you can't say what you see in her eyes. You can only say that, while you were looking, you didn't want anything else. And she beats you with the light of one smile.
beatrice*: Turn round, and listen. Paradise isn't only in my eyes. {{Par18.20-21}}
? He wants to show you some of the others. He says a name, and a light runs along the arm of the cross.
+ "Joshua." {F rec}
  You don't see the name said before you see it done.
  = I'd read about all of them. There wasn't one who was the size that I'd thought.
+ "Roland. And Charlemagne." {S}
  You follow the pair of them, as you follow a falcon that you've let go.
  = When I was seven I used to be Roland. I had a wooden sword. I'd got to be thirty-five before I saw him.
+ Watch the old man. {C}
  He's gone back among the lights. He's singing with the rest of them, and you can tell which one's his.
  = He showed me what sort of artist he was, among the singers of Heaven. He had a good bass. I'd wondered where my brother got it.
.
@fx black
@hide all
@ch c27|XXVII|The eagle|Paradiso 18 to 20. In Jupiter
@at h6
@bg eagle
@mus eagle
You turn to the right, to see what Beatrice would like you to do. And she's more beautiful than she's ever been, up to now. You've noticed that this is how you find out that you've moved. It's like a man who does something good, and enjoys it more every day, and that's how he can tell that he's getting better.
It's white now, after the red. It's like a pale lady's face when a blush goes out of it.
And the lights fly up like birds from a river, when they've eaten, and they're congratulating one another, and make a round flock, or a long one. They're making shapes in the air. They make a D, and an I, and an L. They stop for a moment after each one, and don't sing.
? They're letters.
+ Read them out. {F rec}
  You read them as they come. There are thirty-five of them. Vowels and consonants, five times seven.
+ Ask the Muse for some help with the spelling. {S}
  You do, as a matter of fact. You've put it in.
+ Watch them do it. {C}
  They look like children who've learnt how to write their name.
.
~* Diligite iustitiam, qui iudicatis terram. {{Par18.91-93}}
Love justice, you who judge the earth. They stop on the last M. Jupiter looks like silver, with gold set in it.
you*: Then, as when you knock on a burning log, and the sparks go up, more than you can count, and silly people tell their fortunes by them, more than a thousand lights seemed to get up from there, and go up, some a lot, and some a little. And when they'd all settled, I saw the head and the neck of an eagle. {{Par18.100-108}}
you*: The one who paints there has nobody to show him how. It's him that shows. {{Par18.109-110}}
@note eagle
The Pope's in your mind for a moment. He's got so fond of John the Baptist, you think, that he doesn't know the Fisherman any more, or Paul. It's John the Baptist who's on the florin.
@bg eagle
you*: It was in front of me, with its wings open, that lovely picture. Each of them seemed like a little ruby, with a ray of the sun burning in it, so bright that it threw the sun back into my eyes. {{Par19.1-6}}
you*: I saw the beak speak, and I heard it say "I" and "mine", when what it meant was "we" and "ours". {{Par19.10-12}}
? It's made of every just ruler there ever was, and it speaks with one voice, as you feel one heat from a great many coals. You've been hungry for this one since the first day.
+ "You know what I want to ask." {F rec}
  you*: You everlasting flowers of the eternal gladness, blow on me, and end the great fast that's kept me hungry for so long, because I couldn't find any food for it on earth. You know how carefully I'm getting ready to listen. And you know what the question is. {{Par19.22-33}}
+ "There's a man in a garden, in a castle with seven walls." {C}
  You see him bend his head.
+ "It isn't fair." {S}
  You said that before, to somebody else. He said that a person a long way up would answer it.
.
Like a falcon when they take its hood off, it moves its head, and claps its wings, and makes itself handsome.
~~* The one who put his compasses to the edge of the world, and marked out inside it so much that's hidden, and so much that's plain, couldn't stamp his power on the whole of it so that his Word shouldn't still be infinitely more. {{Par19.40-45}}
~~* The sight that your world's given goes into eternal justice as an eye goes into the sea. You can see the bottom from the shore. Out on the deep you can't. And it's there all the same, but it's so far down that it's hidden. {{Par19.58-63}}
And now it says your question. It's got it word for word.
~~* You used to say: "A man's born on the bank of the Indus, and there's nobody there to talk about Christ, or read, or write. And everything that he wants and does is good, as far as human reason can see, without a sin in his life, or in what he says." {{Par19.70-75}}
~~* "He dies without baptism, and without faith. Where's the justice that condemns him? Where's his fault, if he doesn't believe?" {{Par19.76-78}}
~~* And who are you, that want to sit on the bench, and judge from a thousand miles away, when you can't see further than the width of your hand? {{Par19.79-81}}
@fx shake
It isn't an answer. It's more like being picked up by the back of the neck.
@note indus
And it goes round over you, like a stork, when she's fed her young, and goes round above the nest, and the one who has eaten looks up at her. And it sings, going round.
~~* Just as my notes are to you, who don't understand them, that's what the eternal judgement is to you mortals. {{Par19.97-99}}
~~* Nobody ever came up to this kingdom who hadn't believed in Christ, before he was nailed to the wood, or after. {{Par19.103-105}}
~~* But look: many people are shouting "Christ, Christ!" who'll be much further from him, at the judgement, than somebody who doesn't know Christ. {{Par19.106-108}}
? The wings go round over your head.
+ Accept it. {S}
  = I asked where the justice was, and I was asked who I was. I've had worse answers from people who could see less.
+ Go on being hungry. {C}
  = I put my head down. I said that it was just, and I believed it. And I went on looking at the place in my mind where he was, walking up and down in the green light.
+ "So he may be nearer than I am." {F rec}
  ~~ He may.
  = I had asked about him as if I were safe on the shore, and he was the one in the water.
.
When the sun goes down, and the day's used up on every side, the sky that he had to himself lights up again, all at once, with a great many lights. That's what you think of when the beak stops. All of them start to sing by themselves, and it slips straight out of your head.
And then there's a noise like a river running from rock to rock, and it comes up through the eagle's neck, as if that had been hollow. It turns into a voice.
~~* Now look hard at the part of me that sees, and that puts up with the sun, in the eagles that die. The lights that my eye sparkles with are the highest of all. {{Par20.31-36}}
David's in the middle, for the pupil. He was the Holy Spirit's singer. There are five more round him, for an eyebrow.
@bg trajan
~~* The one who comes nearest to my beak comforted the poor widow for her son. {{Par20.43-45}}
You've met him. He was carved in white marble, on a horse, with a woman hanging on to the bridle. That's Trajan. He threw Christians to the beasts.
~~* Now he knows how dear it costs not to follow Christ. He's tried this sweet life, and he's tried the other one. {{Par20.46-48}}
@note trajan2
@bg eagle
Then there's a king of Judah, who asked God for fifteen more years, and got them. Then there's Constantine. He meant well, and it did a great deal of harm, and it isn't held against him. Then there's a good king of Sicily, called William, whom they're all still crying for.
~~* Who'd believe, down there in the world that gets things wrong, that Ripheus the Trojan was the fifth of the holy lights? {{Par20.67-69}}
You know the name. He gets three lines in the Aeneid. He's killed when Troy falls. Virgil says that he was the most just man in Troy, and that the gods didn't see it that way.
you*: Like a little lark, that goes about in the air, singing at first, and then she's quiet, because she's so happy with the last sweetness that has filled her up. {{Par20.73-75}}
You ought to wait. You can't. It's as plain on you as paint through glass, and it comes out of your mouth by its own weight.
you*: What are these things? {{Par20.82}}
All the lights in the eye flash. They're having a party about it.
~~* The kingdom of Heaven lets itself be taken by force, by warm love, and by living hope. They beat the will of God. {{Par20.94-96}}
~~* Not as one man beats another. They beat it because it wants to be beaten. And when it's beaten, it wins, with its kindness. {{Par20.97-99}}
~~* They didn't go out of their bodies pagans, as you think. They were Christians, and believed firmly, the one of them in the feet that had suffered, and the other in the feet that were going to. {{Par20.103-105}}
@note ripheus
? A pagan, in Heaven. Virgil made him. And Virgil doesn't know.
+ "Then why not him?" {C}
  The eagle doesn't pretend not to know who you mean. It doesn't answer, either.
+ "How did they do it?" {F rec}
  ~~* The one came back to his bones from Hell, where nobody ever comes back to wanting what's good. That was the reward of a living hope, that put such strength into the prayers that were made to raise him. {{Par20.106-111}}
  ~~* The other, by a grace that comes from so deep a spring that no creature ever saw to where the water starts, put all his love down there into justice. And so, from grace to grace, God opened his eyes to our redemption that was to come. {{Par20.118-123}}
+ "Then it isn't finished." {S rec}
  The eyebrow flickers.
.
So a pope had been sorry for Trajan, and prayed. And three ladies had stood in for the font for Ripheus, a thousand years before there was any baptising. You've met them. They were dancing at the right wheel.
~~* And you mortals, be slow to judge. We see God, and we don't know yet who all the chosen are. {{Par20.133-135}}
~~* And it's sweet to us not to know it. Our good is made perfect in this good, that what God wants, we want too. {{Par20.136-138}}
? You're the man who put them all in their places.
+ "I'll bear it in mind." {F}
  = It told me not to be quick to judge who's saved. I'd written most of three books of it by then. I've left them as they are, and I've put that in too.
+ You're thinking about a green field, a long way down. {C}
  = We don't know yet who all the chosen are. I have that in writing. I had it from an eagle.
+ "It's sweet not to know?" {S}
  = I have never found it sweet. But I've been able to go to sleep on it.
.
you*: And as a good lutenist makes the string tremble along with a good singer, and the song's all the nicer for it, I remember that while it was speaking, I saw those two blessed lights, as two eyes blink together, move their little flames to the words. {{Par20.142-148}}
@fx black
@hide all
@ch c28|XXVIII|The ladder|Paradiso 21 and 22. In Saturn
@at h7
@bg saturn
@mus saturn
There isn't any singing.
You look at Beatrice, and she isn't smiling.
beatrice*: If I smiled, you'd be like Semele, when she was turned to ashes. My beauty burns brighter the higher we go up the stairs of the eternal palace. If I didn't turn it down, you'd be like a branch that the thunder breaks. {{Par21.4-12}}
So that's how high you are.
@bg ladder
you*: I saw a ladder, the colour of gold with the sun on it, going up so far that my eyes couldn't follow it. {{Par21.28-30}}
you*: And I saw so many splendours coming down the rungs that I thought that every light there is in the sky had been poured out there. {{Par21.31-33}}
you*: And just as the jackdaws all move together, at the beginning of the day, to get their cold feathers warm, as they naturally do, and then some of them go off and don't come back, and some turn round to where they started, and others wheel about and stay, that's what I thought I saw them doing. {{Par21.34-42}}
@note ladder
? One of them's come right down to the bottom step, and got so bright that you say to yourself, I can see the love that you're showing me. But she hasn't said yet that you may talk.
+ Wait for her to say so. {F rec}
  She lets you wait a bit. "Go on," she says. "Let it go."
+ Say nothing. It's that sort of place. {S}
  He seems to like that.
+ Look at her. {C}
  She's still not smiling. It's the kindest thing that anybody ever did for you. She's got tears in her eyes from it.
.
you: Why have you come so close to me? And why is it that the sweet symphony of Paradise doesn't play on this wheel? It's so devout on all the others, down below.
damian*: You've got mortal ears, as you've got mortal eyes. So there's no singing here, for the same reason that Beatrice hasn't laughed. {{Par21.61-63}}
damian*: I came down so far on the steps of the holy ladder only to make you welcome, with talking, and with the light that I've got on. It wasn't more love that made me quicker. There's as much love as that, and more, up there. {{Par21.64-69}}
? He just got sent.
+ "Why you? Out of all of them, why was it you that was meant to do this?" {F rec}
  He spins round on his own middle like a quick millstone.
  damian*: The soul that's brightest in Heaven, the Seraph who's got his eye fixed closest on God, couldn't satisfy you about that. What you're asking for goes so deep into the abyss of what God has decided that it's cut off from everything he's made that sees. {{Par21.91-96}}
  damian*: And when you get back to the mortal world, take that with you, so that they won't be bold enough to go on moving their feet towards such a mark. {{Par21.97-99}}
+ "I'm glad that it was you." {C rec}
  damian: So am I. There's no saying why.
  He spins round, like a quick millstone. It's how he laughs.
+ "It's very quiet," you say. {S}
  damian: Isn't it.
.
So you draw in your question, and ask him humbly who he was.
damian*: There are some rocks that go up between the two shores of Italy, not far from your own country, so high that the thunder sounds from a good way down. They make a hump that's called Catria. There's a holy hermitage under it. {{Par21.106-110}}
damian*: I was so firm there in the service of God that I got through the heat and the frost quite easily, on nothing but food done in olive oil, and I was happy with my thoughts. {{Par21.113-117}}
damian*: In that place I was Peter Damian. I hadn't got much mortal life left when they asked for me, and dragged me into that hat, that gets handed on now from bad to worse. {{Par21.121-126}}
@note damian
You've been there, or you will have been. You've sat in that cloister, with your ears still ringing from other people's dinner tables. It's what you thought of, when you had to have somewhere for silence.
damian*: Cephas came, and the great vessel of the Holy Spirit came, thin and barefoot, and took their food in any inn. And now the modern shepherds want somebody to prop them up on this side and on that, and somebody to lead them, they're so heavy, and somebody to hoist them from behind. {{Par21.127-132}}
damian*: They cover their horses with their cloaks, so that there are two beasts going along in one skin. Oh, patience, to put up with so much! {{Par21.133-135}}
And at that, more little flames come down, step by step, and spin, and every turn makes them lovelier. They all stop round him.
@fx shake
@sfx boom
And they give a shout. There's nothing like it on earth. You don't understand one word, the thunder of it beats you so.
you*: I turned to my guide, quite stunned, like a little boy, who always runs to the one he trusts most. {{Par22.1-3}}
you*: And she was like a mother, who's quick to help her son, when he's pale and out of breath, with that voice of hers that generally puts him right. {{Par22.4-6}}
beatrice*: Don't you know that you're in Heaven? And don't you know that Heaven's all holy, and what's done here is done out of love? {{Par22.7-9}}
beatrice: Think what the singing would have done to you, and me laughing, if a shout has upset you so much.
beatrice*: The sword up here never cuts in a hurry, and it never cuts late, except as it looks to somebody who's waiting for it, because he wants it, or because he's afraid. {{Par22.16-18}}
@note cry
@hide damian
@mus ladderc
Turn round, she says, and look at the others. There are a hundred little globes, and they make one another beautiful with their light. You keep the point of your question in. You're afraid of asking too much. And the biggest of all those pearls, and the brightest, comes out in front, to satisfy you.
benedict*: If you could see the love that burns among us, as I can, you'd have said what you were thinking. {{Par22.31-33}}
benedict*: On the slope of that mountain where Cassino is, there used to be people up at the top who'd been taken in, and wanted to be. I'm the one who first carried the name up there of the one who brought the truth down to earth, that lifts us so high. {{Par22.37-42}}
benedict*: These other fires were all men who looked at God. They were lit by that heat that makes the holy flowers grow, and the holy fruits. Here are my brothers, who stopped their feet inside the cloister, and kept their hearts steady. {{Par22.46-51}}
@note benedict
He's called Benedict.
you*: The love that you show, talking with me, and the good will that I see in all your burning, has opened out my trust as the sun does the rose, when she's as wide as she can go. {{Par22.52-57}}
you*: So I beg you, father, tell me if I can have so great a grace: to see you with your face uncovered. {{Par22.58-60}}
? You've been wanting to see a face since the moon.
+ You'd settle for anybody's. {C rec}
  benedict*: Brother, what you want so much will be given you in the last sphere, where I'll have what I want too, and all the others. {{Par22.61-63}}
  = They were all so bright, and I wanted to see somebody's nose.
+ You'd like to see what a man looks like who sat still. {S}
  benedict*: Brother, it'll be given you in the last sphere, where I'll have what I want too. It isn't in any place, and it hasn't got any poles. And our ladder goes all the way up to it. {{Par22.61-68}}
  = I'd been walking for a week, and he'd stayed in one place for the whole of his life. He'd got a good deal further.
+ You'd know then that it was true. {F}
  benedict*: Brother, what you want will be given you in the last sphere. Every wish there's perfect, and ripe, and whole. {{Par22.61-65}}
  = I suppose that I wanted to be able to say, I've seen him, he had a grey beard, and he was real.
.
benedict*: The patriarch Jacob saw it reach its top part up to there, when it appeared to him all loaded with angels. But nobody takes his feet off the ground to climb it now. And my Rule's down there still, to spoil good paper. {{Par22.70-75}}
The walls that used to be an abbey are a den now, he says, and the hoods are sacks of bad flour. Peter began without gold, and without silver. He himself began with praying, and with fasting, and Francis with being humble. And if you look at where each of them started, and then where it's run to, you'll see that the white's gone brown.
benedict*: All the same, it was more wonderful to see the Jordan turned back, and the sea run away, when God wanted it, than it would be to see some help for this. {{Par22.94-96}}
He goes back to his company, and they close up. And they all go up like a whirlwind.
And that sweet lady gives you a push after them, up the ladder, with one nod.
@hide all
@fx white1
@fx clear
@at h8
@bg earth
@mus earth
=* I hope to go back, reader, to that triumph, that I often cry for my sins for, and beat my breast. You couldn't have put your finger in the fire, and pulled it out, in the time that it took me to see the sign that comes after the Bull, and be inside it. {{Par22.106-111}}
You're in the Twins. They're your own stars.
you*: O glorious stars, O light that's full of such strength, I know that I've got all my talent from you, whatever it is. He was rising with you, and hiding with you, the father of every mortal life, when I first felt the Tuscan air. {{Par22.112-117}}
beatrice*: You're so near to the end that you ought to have your eyes clear, and sharp. So before you go in any deeper, look down. See how much world I've already put under your feet. {{Par22.124-129}}
you*: I went back with my eyes through all the seven spheres. And I saw this globe, and it looked so poor a thing that I smiled. {{Par22.133-135}}
There they all are. There's the moon, without the marks on it. There's the sun, and you can look at him. You can see how big they all are, and how fast, and how far apart they live.
@foot aiuola
you*: The little threshing floor that makes us so fierce. I saw all of it, from the hills to the river mouths. {{Par22.151-153}}
@note floor
? It's very small. You can see the whole of it. Florence is in there somewhere.
+ Laugh. {F rec}
  = I had been banished from something about the size of a fingernail. It would be nice to say that I never minded again.
+ Look for the house. {C}
  = I looked for the house. You can't see it from there. You can't see any walls at all.
+ Look at how beautiful it is. {S}
  = It was blue. I hadn't expected that. I put in the poem that it was poor, and I stand by it. But it was somebody's.
.
you*: And then I turned my eyes back to her beautiful eyes. {{Par22.154}}
@fx black
@hide all
@ch c29|XXIX|Three questions|Paradiso 23 to 26. Among the fixed stars
@at h8
@bg waiting
@mus stars8
you*: Like a bird, among the leaves she loves, who has sat on the nest of her sweet young all night, when things are hidden from us. {{Par23.1-3}}
you*: And so as to see the faces that she's longing for, and to find the food that she'll feed them with, and she's glad of all the hard work, she's there before the time, on an open branch, and she waits for the sun, burning with love, and looks hard for the dawn to be born. {{Par23.4-9}}
That's how Beatrice is standing. She's looking at the middle of the sky. And you, when you see her like that, you're like somebody who wants something else, and he's happy, because he's hoping.
It isn't long, between the one when and the other.
beatrice*: Look, the armies of the triumph of Christ! Look at all the harvest that they've got in, from the turning of these spheres! {{Par23.19-21}}
@bg triumph
@mus regina
you*: As when the moon's full, on a clear night, and she laughs among the eternal nymphs, who paint the sky in every bay of it, I saw, above thousands of lamps, one sun that lit every one of them. {{Par23.25-29}}
And you can see the shining substance through that living light, so bright that your eyes can't bear it.
you*: Oh, Beatrice, sweet guide, and dear! {{Par23.34}}
beatrice*: What's beating you is a strength that nothing can shelter from. Here's the wisdom, and here's the power, that opened the roads between Heaven and earth, that people had wanted for so long. {{Par23.35-39}}
You know who it is. You can't look. Your mind has got so big, at that dinner, that it goes out of itself, like lightning that hasn't got room in the cloud. What it did then, it can't remember.
beatrice*: Open your eyes, and see what I am. You've seen things now that make you strong enough to bear my smile. {{Par23.46-48}}
? You've been waiting since Saturn. She's going to let you see it.
+ Look. {C rec}
  you*: If all the tongues came to help me now that the Muses ever fed on their sweetest milk, we shouldn't get to a thousandth of the truth, singing that holy smile. {{Par23.55-59}}
+ Write it down. {F}
  you*: And so, when it's painting Paradise, the holy poem has to jump, like somebody who finds his road cut. {{Par23.61-63}}
  It's the best thing in Heaven so far, and you've left a hole there. You've told them that it's a hole.
+ Laugh. {S}
  It turns out that it's catching.
.
beatrice*: Why are you so much in love with my face that you don't turn round to the lovely garden that's in flower under the rays of Christ? {{Par23.70-72}}
beatrice*: There's the Rose that the Word of God was made flesh in. There are the lilies that people found the good road by, from the smell of them. {{Par23.73-75}}
He's gone up higher, so as to let you see. You owe him that. And you find that you can look at the garden, as you've sometimes seen a field of flowers with the sun on it, coming through a hole in the clouds, when you were in the shade yourself.
you*: The name of the beautiful flower that I always call on, morning and evening, pulled all my mind together, to look at the greatest fire. {{Par23.88-90}}
@note rosary
@bg angelus
A torch comes down through the sky, and makes a ring round her, like a crown, and turns. It has a voice. The sweetest tune that there is down here would be like a cloud bursting with thunder, compared with that one.
~* I am the love of angels, and I go round the high gladness that breathes from the womb that was the inn of our desire. {{Par23.103-105}}
~* And I'll go round, Lady of Heaven, as long as you follow your Son, and make the highest sphere more like day, because you're going into it. {{Par23.106-108}}
@bg triumph
And all the lights sing her name. She goes up after her Son, and your eyes can't follow her.
you*: And like a baby who puts out his arms to his mamma, when he's had his milk, because his heart's all on fire, and it's showing outside, each of those white lights stretched up with its tip, so that I could see plainly how much they loved Mary. {{Par23.121-126}}
you*: And they stayed there, where I could see them, singing Regina caeli so sweetly that the pleasure of it has never gone away from me. {{Par23.127-129}}
@note regina
@hide all
@bg peter
@mus peter
beatrice*: You who've been chosen for the great supper of the blessed Lamb, look at how he longs for it, and let some of the dew fall on him. You always drink from the spring that he's thinking about. {{Par24.1-9}}
And they make themselves into wheels, all of them, going round, like the wheels in a clock. The first one looks as if it weren't moving, and the last one flies.
One of them comes out, the happiest, and goes round her three times. The song's so heavenly that your pen skips it. You don't even try.
beatrice*: Great man, to whom our Lord left the keys. Try him on the faith that you once walked on the sea with. {{Par24.34-39}}
beatrice: You can see if he's got it. But it'd be good for him to be made to say it.
you*: As the student arms himself, and doesn't speak, until the master sets the question. {{Par24.46-48}}
@note exam
@trial exam
?? peter | Faith | Tell me, good Christian. What's faith?
+ "The substance of what we hope for, and the proof of what we don't see." {F rec}
  you*: Faith is the substance of things hoped for, and the argument for things that aren't seen. And that, I think, is what it is. {{Par24.64-66}}
  It's Saint Paul's answer. You thought that it would be safe.
+ "Doing what you're told, when you don't understand it." {S}
  peter: I once got out of a boat. I hadn't been told to. I'd asked.
+ "Trusting somebody." {C}
  peter: That's how it feels. I asked you what it is. But I know what you mean.
.
?? peter | Faith | That's gone into very well, the weight of the coin and what it's made of. But have you got it in your purse?
+ "Yes. So bright and so round that there's no doubt about the stamp." {F rec}
  you*: Yes, I have, so shining and so round that nothing about its stamp makes me say "perhaps". {{Par24.86-87}}
+ "I think so." {S}
  peter: You think so. Well, I said that I'd never seen him before in my life. Go on.
+ "Some days." {C}
  peter: Which ones?
  He's asking because he'd like to know.
.
?? peter | Faith | Where did you get it? It's the jewel that every other one's set in.
+ "From the rain of the Holy Spirit, that's poured out over the old parchments and the new." {F rec}
  you*: The wide rain of the Holy Spirit, that's poured over the old skins and the new, is a proof that has settled it for me so sharply that every other argument looks blunt. {{Par24.91-96}}
+ "From my mother." {C}
  peter: Yes. That's generally how it's done.
+ "From a poem." {S}
  You're thinking of what Statius said. Peter looks as if he'd like to hear about that some other time.
.
?? peter | Faith | And why do you think that it's the word of God?
+ "Because of the miracles." {F rec}
  peter: And who says that there were any? The same book? You're proving it by itself.
  you*: If the world turned to Christianity without any miracles, that's such a miracle that all the others aren't a hundredth of it. {{Par24.106-108}}
+ "Because it's beautiful." {C}
  peter: It's written in very bad Greek, my part of it.
+ "Because of you." {S rec}
  you*: You went into the field poor, and hungry, to sow the good plant. It used to be a vine, and it's a thorn bush now. {{Par24.109-111}}
  He was a fisherman, and he'd run away, and he went to Rome.
.
@trial off
~* Dio laudamo! {{Par24.112-114}}
They're all singing it, the whole high court. Then the baron wants the last leaves off the tree. He's had you out along every branch. What do you believe, then, and where did it come from?
you*: I believe in one God, alone and eternal, who moves all the heavens, and isn't moved, with love, and with longing. {{Par24.130-132}}
you: And I believe in three eternal persons, and that they're so much one, and so much three, that you can say "is" of them, and "are".
@foot favilla
you*: This is the beginning. This is the spark that spreads into a living flame, and shines in me like a star in the sky. {{Par24.145-147}}
And you know how a master hears some good news from his servant, and throws his arms round him, as soon as he's stopped talking.
you*: So he went round me three times, blessing me, and singing, when I was quiet, the light of the apostle who'd told me to speak. I'd pleased him so much with what I said! {{Par24.148-154}}
@hide peter
@bg writing
@mus home
@foot continga
=* If it ever happens that the holy poem, that Heaven and earth have both put a hand to, so that it's made me thin for many years, {{Par25.1-3}}
=* beats the cruelty that locks me out of the lovely sheepfold where I slept as a lamb, {{Par25.4-5}}
=* with another voice then, and another fleece, I'll go back a poet, and at the font where I was baptised I'll put on the crown. {{Par25.7-9}}
@note font
@dante old
antonia: You've stopped.
you: It's only my eyes.
antonia: They could still change their minds.
you: Yes. That's the next question.
@dante pilgrim
@bg james
@mus james
beatrice*: Look! Look! There's the baron that they go all the way to Galicia for, down there. {{Par25.16-18}}
you*: As when a dove settles down next to his friend, and they show each other how fond they are, going round, and murmuring, I saw the one great, glorious prince made welcome by the other. {{Par25.19-23}}
james*: Put up your head, and don't be afraid. Whatever comes up here from the mortal world has to get ripe in our rays. {{Par25.34-36}}
You lift up your eyes to the hills. They'd been so heavy before that they'd bent you down.
@note james
@trial exam2
?? james | Hope | Say what it is. And say how your mind's in flower with it, and where it came to you from.
+ "Beatrice, you tell him the second part." {C rec}
  beatrice*: The Church that's still fighting hasn't got a child with more hope in him. You can read it in the sun that shines on all our army. So he's been allowed to come from Egypt to Jerusalem, to see it, before his time as a soldier's done. {{Par25.52-57}}
  She does it so that you won't have to boast.
+ "I've got more of it than anybody." {F}
  It's true. She was going to say it for you. It would have sounded better.
+ "I don't know. I can't seem to get rid of it." {S}
  james: No. You can't.
.
?? james | Hope | And the rest?
+ "It's being quite sure of the glory that's coming." {S rec}
  you*: Hope is a certain waiting for the glory to come, and it's made by the grace of God, and by what you've deserved before. {{Par25.67-69}}
+ "It's thinking that things may turn out well." {C}
  james: That's cheerfulness. It's a good thing too.
+ "It's what they told me to leave at the gate." {F}
  james: And you didn't.
.
?? james | Hope | Who taught it to you?
+ "The one who sang best about the best of kings." {S rec}
  you*: He first dripped it into my heart. "Let them hope in you," he says, "who know your name." {{Par25.71-74}}
  David. He'd done some terrible things. Nobody has ever hoped like him.
+ "A king with a hole in his chest." {F}
  You're thinking of a bit of green.
  james: I know him. He got here the other day.
+ "My wife." {C}
  james: Did you tell her?
.
?? james | Hope | I'm still on fire with it, and it came with me to the palm, and off the battlefield. So I'd like you to tell me what it is that hope promises you.
+ "Two coats." {F rec}
  you*: Isaiah says that everybody will be dressed in double clothes in his own country. And his own country is this sweet life. {{Par25.91-93}}
  He means a soul, and a body.
+ "That I'll go home." {S}
  james: Yes. Which one?
  You think about it.
+ "That I'll see them." {C}
  He doesn't ask who.
.
@trial off
~* Sperent in te! {{Par25.97-99}}
@bg john
@mus john
Then a light gets so bright, among the rest of them, that if the Crab had a jewel like that, winter would have a month that was all one day.
you*: And as a happy girl gets up, and goes, and joins the dance, only to do honour to the bride, and not because there's anything wrong with her, I saw that bright splendour come to the other two. {{Par25.103-107}}
beatrice*: This is the one who lay on the breast of our pelican. This is the one who was chosen from the Cross for the great task. {{Par25.112-114}}
There's an old story that he never died, and went up to Heaven with his body. So you look, to see. You look as hard as you can.
you*: Like somebody who screws up his eyes, and tries to see a bit of an eclipse, and by looking so hard he stops being able to see. {{Par25.118-120}}
john*: Why do you dazzle yourself, looking for something that isn't here? My body's earth, in the earth. It'll be there with the others until there are as many of us as God has always meant. {{Par25.122-126}}
john*: There are only two lights up here that have both their coats on, in the blessed cloister. You can tell them that, when you get back. {{Par25.127-129}}
@note john
@fx white3
You've gone blind.
you*: Oh, how troubled I was in my mind, when I turned round to see Beatrice, and couldn't see her, though I was next to her, and in the happy world! {{Par25.136-139}}
john*: Until you get your sight back, that you've used up on me, you can make up for it by talking. Begin, then. Say what your soul's aiming at. And you can take it that your sight's only lost its way, and it isn't dead. {{Par26.4-9}}
you*: When she likes, soon or late, she can cure my eyes. They were the doors that she came in by, with the fire that I'm always burning with. {{Par26.13-15}}
@trial exam3
?? john | Love | In the dark, then. What do you love?
+ "The good that makes this court happy. It's the first letter and the last of everything that love reads to me." {C rec}
  you*: The good that makes this court content is the alpha and omega of whatever love reads to me, whether it's loud or soft. {{Par26.16-18}}
+ "Her." {S}
  john: Yes. And who do you see in her?
  You can't see anything. That's rather the point.
+ "The truth." {F}
  john: You say it as if it were a thing.
.
?? john | Love | You'll have to put it through a finer sieve than that. Who aimed your bow at such a target?
+ "Philosophy did, and so did what comes down from here." {F rec}
  you*: Because good, as far as it's understood to be good, sets love on fire, and the more goodness it has in it, the more it does. {{Par26.28-30}}
+ "Somebody who died young." {C}
  john: He was thirty-three.
  You'd meant somebody else. You see that it's the same answer.
+ "I missed for a long time." {S}
  john: Most people do. I'm asking who was holding your elbow.
.
?? john | Love | And are there any other cords that pull you to him? Say how many teeth this love bites you with.
+ "That the world is, and that I am. And the death that he died so that I might live." {C rec}
  you*: The being of the world, and my own being, the death that he endured so that I may live, and what every believer hopes for, as I do. {{Par26.58-60}}
  you*: They've pulled me out of the sea of crooked love, and put me on the shore of the straight one. {{Par26.62-63}}
+ "All of them." {S rec}
  you*: All the bites that can make a heart turn to God have worked together on my love. {{Par26.55-57}}
+ "I love the leaves in the gardener's garden, as much as he's given them good." {F rec}
  you*: The leaves that all the garden of the eternal gardener is leafy with, I love as much as the good that comes to them from him. {{Par26.64-66}}
.
@trial off
@mus sanctus
you*: As soon as I was quiet, a very sweet song rang through the sky, and my lady said with the others, "Holy, holy, holy!" {{Par26.67-69}}
@fx clear
And as a sharp light wakes you up, and you hate what you see, you're so confused, until you've had time to think, Beatrice drives every speck out of your eyes with one ray of hers, that would have shone a thousand miles. You can see better than you did before.
? Three out of three.
+ You're rather pleased with yourself. {S}
  = I've put it in that I passed. I'd been examined by a good many people, one way and another, and I'd been condemned to death by the last lot.
+ You didn't do it by yourself. {F rec}
  = There wasn't one answer that I hadn't been given. I had only to know where I'd got it.
+ She's got a very odd look on her face. She's proud of you. {C}
  = I would have sat it again.
.
There's a fourth light with them. It wasn't there before.
@fx black
@hide all
@ch c30|XXX|My place|Paradiso 26 and 27. Among the fixed stars
@at h8
@bg adam
@mus adam
beatrice*: In there, the first soul that the first power ever made is looking at his maker, and he's very much in love with him. {{Par26.82-84}}
you*: As a branch bends down its tip, when the wind goes past, and then lifts itself up, by its own strength, that's what I did while she was talking. {{Par26.85-88}}
You're the only man who was ever produced ripe. You're the old father that every bride is a daughter to, and a daughter-in-law. That's how you put it to him. And you say that you won't tell him what you want to know, so as to hear him sooner.
He's so pleased that he wriggles in his light, like an animal under a blanket.
adam*: I can see what you want, without your telling me, better than you can see the thing that you're surest of. {{Par26.103-105}}
? It's Adam. You've got four questions, and he knows what they are.
+ "What was it really? The apple?" {F rec}
  adam*: My son, it wasn't tasting the tree that was the reason for such a long exile. It was only going past the mark. {{Par26.115-117}}
  Exile. He uses the same word that they used about you.
+ "What language did you speak?" {S rec}
  adam*: It had all gone out, before Nimrod's people ever began on the work that couldn't be finished. {{Par26.124-126}}
  adam*: It's nature that makes a man talk. But whether it's this way or that way, nature lets you do as you like. {{Par26.130-132}}
  adam*: What mortals do with words is like the leaves on a branch. One goes, and another comes. {{Par26.136-138}}
  You've spent twenty years trying to make Italian last for ever.
+ "How long were you there?" {C rec}
  adam*: On the mountain that rises highest out of the water, I lived, clean, and then not clean, from the first hour till the one that comes after the sixth. {{Par26.139-142}}
  So he was there from breakfast to lunch.
.
@note adam
? And he'd waited in Limbo for four thousand three hundred and two years. It was where your lady sent for Virgil from.
+ "Did you know him? Virgil?" {C}
  adam: I'd gone before he came. Somebody came down for me.
  = He lived for nine hundred and thirty years, and he'd had about six hours of it that he wanted back. I didn't ask him if he was angry. He'd got so many children.
+ "Were you happy? In the six hours?" {S}
  adam: I hadn't got anything to compare it with.
  = It's an odd thing to talk to the man who lost it all, and find that he's got it.
+ "I've been past a mark or two," you say. {F}
  adam: Yes. You've got my nose.
  = I'd met a man in a flame who went past the marks that Hercules had put up. And here was the first one who ever did it. He'd got home.
.
@mus sanctus
~* To the Father, and the Son, and the Holy Spirit, glory! {{Par27.1-2}}
All Paradise begins on it, so that you're drunk with the sweetness.
you*: What I saw seemed to be the universe smiling. So I was getting drunk by the ears, and by the eyes. {{Par27.4-6}}
you*: Oh, joy! Oh, gladness that can't be told! Oh, life that's whole, with love and peace! Oh, wealth that's safe, and there's nothing left to want! {{Par27.7-9}}
? What would you put next, after a line like that?
+ Nothing. You'd stop there. {C}
  You'd have stopped there, if it had been up to you.
+ Peter's gone a funny colour. {F rec}
  He has. You'd thought at first that it was the light.
+ A joke. {S}
  You can't think of one. It's all so much better than one.
.
@hide adam
@bg wrath
@mus wrath
Those four torches are standing alight in front of you. And the one that came first is getting livelier. He looks as Jupiter would, if he and Mars were birds, and they'd changed feathers.
They've all been told to be quiet, right through the choirs.
peter*: Don't be surprised if I'm changing colour. When I speak, you'll see all of them change. {{Par27.19-21}}
peter*: The one who's using up my place down there, my place, my place, that's empty in the sight of the Son of God, {{Par27.22-24}}
peter*: he's made my burial ground into a drain, for blood and filth. And that twisted one who fell from up here, he's very comfortable about it, down there. {{Par27.25-27}}
@fx flash
Three times. My place. Jeremiah shouted like that, in the door of the temple.
you*: I saw the whole of Heaven, then, covered with that colour that the sun paints on the clouds across from him, in the evening, and in the morning. {{Par27.28-30}}
you*: And Beatrice changed her looks, as a good woman does, who's sure of herself, and only has to hear about somebody else's fault to feel shy. And I think that there was an eclipse like that in Heaven, when the highest power suffered. {{Par27.31-36}}
@note myplace
peter*: The bride of Christ wasn't fed on my blood, and Linus's, and Cletus's, to be used for getting gold. {{Par27.40-42}}
peter*: It wasn't what we meant, that some of the Christian people should sit on the right hand of the ones who came after us, and some on the other. Or that the keys that were given to me should turn into a sign on a flag, to fight against people who'd been baptised. {{Par27.46-51}}
peter*: Or that I should be made into a picture on a seal, for privileges that are bought, and that lie. It makes me go red, often, and throw off sparks. {{Par27.52-54}}
peter*: From up here you can see greedy wolves in shepherds' clothes, all over the pastures. O God, defend us, why are you lying still? {{Par27.55-57}}
? He's the first Pope. He's talking about the present one.
+ Think of the other one, with his feet on fire. {F}
  He was sure that you were Boniface. He'd had it in writing.
+ Think of the cock crowing. {C rec}
  He knows what it is to have let somebody down. That's why he can't stand it. That's why they gave it to him.
+ "What do you want me to do?" {S}
  He was going to tell you.
.
peter*: And you, my son, who'll be going down again because of the weight you've got on, open your mouth. Don't hide what I don't hide. {{Par27.64-66}}
@carry peter
@bg triumph
@mus stars8
you*: As our air snows down flakes of frozen mist, when the horn of the heavenly Goat's touching the sun, I saw the sky dressed like that, and snowing upwards, with the triumphant flakes who'd been staying there with us. {{Par27.67-72}}
@note snow
? It's snowing upwards.
+ Watch until you can't see them any more. {C rec}
  = I'd had Peter to talk to, and James, and John, and Adam, and I stood there with my head back, like a child, watching them go up.
+ Put out your tongue. {S}
  You do think of it.
  = I was thirty-five years old, and I had just been told off by the first Pope on behalf of all the others, and I very nearly put my tongue out to catch one.
+ Try to remember what he said. All of it. {F}
  = I'd been told to open my mouth. I'd rather been hoping that somebody else had been told as well.
.
@bg earth
@mus earth
beatrice*: Drop your eyes, and look how far you've come round. {{Par27.77-78}}
You can see beyond Cadiz, to that mad road that Ulysses took. And you can see, on this side, nearly to the shore where Europa made such a sweet load. It's six hours since you looked. You'd have seen more of the little threshing floor, but the sun had gone on ahead, under your feet.
you*: My mind was in love, and always courting my lady, and it burned more than ever to bring my eyes back to her. {{Par27.88-90}}
@fx white1
@fx clear
@at h9
@bg point
@mus point
And when you turn to her laughing face, what's in it picks you up out of the Twins' nest, and throws you into the fastest sky there is.
It's the same all over. You couldn't say which part she'd put you in. She's laughing, and so happy that it looks as if God were being glad, in her face.
beatrice*: Here's where the nature of the world starts, that keeps the middle still, and moves everything else round it. And this heaven hasn't got any other where, except the mind of God. That's where the love's lit that turns it, and the power that it rains down. {{Par27.106-111}}
beatrice: Light and love shut it in, in one circle, as it does all the others. And you can see now how it is that time has got its roots in this pot, and its leaves in the rest.
@note mobile
And then she sighs. She's thinking about you all, down there.
beatrice*: Oh, greed! You pull mortals down so deep under you that not one of them's got the strength to get his eyes out of your waves! {{Par27.121-123}}
beatrice*: The will flowers nicely enough in people. But it goes on raining, and it turns the good plums into rotten ones. {{Par27.124-126}}
beatrice*: You only find faith and innocence in little children. And they've both run away before there's any down on their cheeks. {{Par27.127-129}}
beatrice*: There's one who keeps the fasts, when he's still lisping. And then, when his tongue's loose, he gobbles up any food, in any month. There's another who loves his mother, while he's lisping, and listens to her, and when he can talk properly, he wants to see her buried. {{Par27.130-135}}
antonia: That's horrible.
@dante old
you: She said it. I only wrote it down.
antonia: I kept the fasts when I was little. I still do.
you: Yes. I told her that.
@dante pilgrim
beatrice*: It's no wonder. You've got to think that there's nobody on earth who's governing. {{Par27.139-141}}
? She's told you when it's going to get better. It'll be before January's all out of winter.
+ "When's that?" {F rec}
  They've got the calendar wrong, down there, by the hundredth part of a day. So January creeps along a bit every year. It'll have got to spring in about seven thousand years.
  = People ask me if that's a joke. I say that she was laughing.
+ "So it's soon, then." {S}
  beatrice*: These high circles will shine so that the storm that's been so long expected will turn the sterns round to where the bows are, and the fleet will run straight. And there'll be real fruit after the flower. {{Par27.144-148}}
  = It's always just about to happen. I've got it down in three separate places. I'll have to leave it to somebody else to see.
+ "I know some children," you say. {C}
  = I've got four of my own. They weren't anywhere near me when they were losing it, whatever it was. I had to ask people.
.
@fx black
@hide all
@ch c31|XXXI|The point|Paradiso 28 to 30. The last of the sky
@at h9
@bg point
@mus point
you*: As somebody sees in a mirror the flame of a candle that's been lit behind him, before he's got it in sight, or in mind, and turns round to see if the glass is telling him the truth, and sees that it agrees with it, as a song does with its time, {{Par28.4-9}}
you*: my memory remembers that I did that, looking into those lovely eyes that Love made the rope out of, to catch me. {{Par28.10-12}}
You'd seen it in her eyes, and you turn round.
you*: I saw a point that shone with so sharp a light that you'd have to shut the eyes that it burns, it's so strong. {{Par28.16-18}}
The smallest star that we can see from here would look like a moon beside it. And about as near as a halo's to the light that paints it, when the mist's thickest, there's a circle of fire, going round so fast that it'd beat the quickest thing that goes round the world. There's another one round that. There are nine of them, and the further out they are, the slower they go.
beatrice*: Heaven and all of nature hang from that point. {{Par28.41-42}}
beatrice*: Look at the circle that's closest to it. And you should know that it moves so fast because of the burning love that's pricking it. {{Par28.43-45}}
@note point
? It's the wrong way round. In the world that you can see, it's the biggest circles that go fastest, and God's outside all of them. Here he's a dot in the middle.
+ "So which is the copy, and which is the real one?" {F rec}
  beatrice: You mustn't be surprised if your fingers can't undo a knot like that. Nobody has tried it, so it's got very tight.
  beatrice: Measure it by the strength, and not by how it looks. The more good there is in a thing, the more body it fills, down there. It fits.
+ "I've been inside out all this time." {S}
  beatrice: Yes. It's quite usual.
+ "He's very small." {C}
  beatrice: He isn't. You're a long way off.
.
you*: As the air's left shining and clear, when the north-east wind blows out of his softer cheek, and cleans off the scum that was making it dirty, and the sky laughs at you, beautiful in every one of its parishes, {{Par28.79-84}}
That's what happens in your head, when she's explained it. And the circles sparkle, as iron does when it's boiling. There are more sparks than you'd get by putting one grain of corn on the first square of a chessboard, and doubling it.
@mus angels
@bg annunciation
~* Osanna! {{Par28.94-96}}
They sing it from choir to choir, to the fixed point that's holding every one of them just where they've always been.
@note angels
She tells you their names. There are the Seraphim, and the Cherubim, and the Thrones, that finish the first three. Then there are Dominations, and Virtues, and Powers. In the last but one there are Principalities, and Archangels, going round and round. And the last is all Angels, playing.
beatrice*: They all gaze upwards, and their power goes downwards, so that they're all being pulled to God, and they're all pulling. {{Par28.127-129}}
beatrice*: Dionysius set himself to look at these orders with so much longing that he named them and arranged them as I do. {{Par28.130-132}}
beatrice*: But then Gregory differed from him. So as soon as he opened his eyes in this heaven, he laughed at himself. {{Par28.133-135}}
@note gregory
? He was a pope, and a saint, and a doctor of the Church. He'd got the angels in the wrong order.
+ He laughed! {S rec}
  = I'd got them in the wrong order myself, in another book. I had it from Gregory. I've thought what it would be like to wake up there, and see it, and find it funny.
+ You'd better get yours right. {F}
  = I've got three heavens up there that I named after the wrong angels. There are people who have the book, and there's nothing that I can do about it. I've put in that somebody else did it, too.
+ "What did they all say?" {C}
  = I expect that they were very nice about it.
.
And then Beatrice stops, as long as the sun and the moon stay level, when the one's going down and the other's coming up, and the sky holds them in the scales. It's no time at all. She's smiling, and looking at the point that had beaten you.
beatrice*: I'll tell you what you want to hear, and I'm not asking, because I've seen it there where every when and every where come to a point. {{Par29.10-12}}
beatrice*: It wasn't to get any more good for himself, because that can't be. But so that his light, shining back, could say, "I am," he opened out into new loves, the eternal love, in his own eternity, outside time, and outside anything that could hold him, just as he liked. {{Par29.13-18}}
beatrice*: And he wasn't lying there half asleep, before. There wasn't a before, or an after, when God went out over these waters. {{Par29.19-21}}
@note creation
beatrice*: You wouldn't get to twenty, if you were counting, as quickly as some of the angels upset the ground that you live on. The rest of them stayed, and began on this game that you're looking at, and they like it so much that they never stop going round. {{Par29.49-54}}
beatrice*: What started the fall was the cursed pride of the one whom you saw, squeezed by all the weights of the world. {{Par29.55-57}}
beatrice*: And these, whom you see here, were modest enough to know that they came from the goodness that had made them so quick to understand. {{Par29.58-60}}
That's all the difference there was. Somebody said thank you, and somebody didn't.
@bg florence
@mus point
Now she's thought of something. It's the schools. It's what they teach down there, about angels. And that makes her think of what they preach.
beatrice*: So people dream down there without being asleep. Some of them believe that they're telling the truth, and some of them don't, and there's more blame in that, and more shame. {{Par29.82-84}}
beatrice*: You don't go down one path, when you do philosophy. You get so carried away with how it'll look. {{Par29.85-87}}
beatrice*: And even that's put up with here with less annoyance than when Holy Scripture's put last, or twisted. Nobody thinks how much blood it costs to sow it in the world. {{Par29.88-92}}
beatrice*: Everybody works at making a show, and has his own inventions, and the preachers go all through those. And the Gospel says nothing. {{Par29.94-96}}
beatrice*: Christ didn't say to his first company, "Go, and preach rubbish to the world." He gave them something true to stand on. {{Par29.109-111}}
beatrice*: Now they go to preach with jokes, and with funny faces. And as long as they get a good laugh, the hood swells up, and nobody asks for anything else. {{Par29.115-117}}
@note preachers
? She's really very cross.
+ "There's a bird in the hood, she says. If people could see it, they'd know what sort of pardons they were getting." {F}
  = I knew the man. I shan't say who it was. He used to do the voices of the shepherds.
+ "The sheep don't know," you say. {C rec}
  beatrice*: No. The poor little sheep come back from the pasture fed on wind. {{Par29.106-107}}
  = I'd laughed too. I'd sat there, in the front, and laughed until I cried, and then I'd gone home, and I was hungry.
+ "Saint Anthony's pig's getting fat on it." {S}
  beatrice: And a good many others, who are worse pigs.
  = We were outside the whole of space. We were looking at God. And Beatrice was talking about pigs. I've never loved anybody so much.
.
She's gone a long way off the road. Turn your eyes back, she says, to the straight one. We'd better make it fit the time.
beatrice*: Look now at how high it is, and how wide, the eternal power. It's made itself so many mirrors that it breaks into, and it's still one in itself, as it was before. {{Par29.142-145}}
@bg point
you*: Perhaps it's noon, six thousand miles away from us, and this world's laying its shadow down already, almost flat, like a bed. And the middle of the sky begins to change, so that a star here and there gets lost, down where we are. And as the sun's brightest handmaid comes on, the sky shuts itself up, one light after another, right to the loveliest. {{Par30.1-9}}
you*: That was how the triumph that's always playing round the point that had beaten me went out, little by little, for my eyes. {{Par30.10-13}}
And there's nothing left to look at but Beatrice.
If you put together everything that you've ever said about her, it wouldn't do. She's gone past any measure. You think that only the one who made her has all the joy of it.
you*: From the first day that I saw her face in this life, to this sight of it, I've never been stopped from following her in my song. {{Par30.28-30}}
you*: But now I have to leave off following her beauty in poetry, as every artist does, when he's come to the last thing he can do. {{Par30.31-33}}
? You're beaten. No writer, comic or tragic, was ever so beaten by his subject.
+ Leave her to a better trumpet than yours. {F rec}
  = There isn't one. I looked.
+ Look at her. You don't have to write it down. {C}
  = I was nine, and she had on a red dress. That's twenty-six years. I'd got her in about fourteen thousand lines. I put down my pen, and looked.
+ Ask her not to stop there. {S}
  She doesn't. She's moving like somebody who's got a job nearly done.
.
@at emp
@bg river
@mus river
beatrice*: We've come out of the biggest body there is, into the heaven that's pure light. {{Par30.38-39}}
beatrice*: Light of the mind, full of love. Love of what's truly good, full of gladness. Gladness that's more than any sweetness. {{Par30.40-42}}
beatrice*: Here you'll see both of the armies of Paradise. And you'll see one of them looking as you'll see it at the last judgement. {{Par30.43-45}}
@note empyrean
@fx flash
A living light goes all round you, and wraps you up so well in its shining that you can't see anything.
beatrice*: The love that keeps this heaven quiet always says hello like that, to get the candle ready for its flame. {{Par30.52-54}}
And as soon as you've heard those few words, you know that you're getting up above your own strength. Your eyes light up again, new. There isn't a light so clear that they couldn't stand it.
you*: And I saw light in the shape of a river, blazing gold, between two banks painted with a wonderful spring. {{Par30.61-63}}
you*: Out of that stream there came living sparks, and they settled on every side in the flowers, like rubies with gold round them. Then, as if they'd got drunk on the smell, they dived back into that wonderful deep. And if one went in, another came out. {{Par30.64-69}}
beatrice: I like it that you're burning to know what you're seeing. The more it swells, the more I like it. But you've got to drink some of this first.
beatrice*: The river, and the topazes that go in and come out, and the laughing of the grass, are only shadowy beginnings of what they really are. It isn't that they're not ripe. It's something wanting in you, because your sight isn't so proud yet. {{Par30.76-81}}
? No baby ever threw himself at the milk so fast, when he'd woken up much later than usual.
+ Drink it with your eyes. {F rec}
  You bend down to it, to make better mirrors of them.
+ Put your face right in. {C}
  It's the third river that you've been in this week.
+ Ask how it can be a river, if there isn't any time here. {S}
  beatrice: Drink.
.
you*: And as soon as the edge of my eyelids had drunk from it, it seemed to me that it had turned from long to round. {{Par30.88-90}}
@fx white2
@fx clear
@fx black
@hide all
@ch c32|XXXII|The rose|Paradiso 30 to 32. In the Empyrean
@at emp
@bg rose
@mus place
you*: Like people who've been in masks, and then they look different from what they were before, when they take off the face that wasn't theirs, {{Par30.91-93}}
you*: the flowers and the sparks were changed for me into a greater feast, and I saw both the courts of Heaven, plain. {{Par30.94-96}}
=* O splendour of God, that I saw the high triumph of the true kingdom by, give me the strength to say how I saw it! {{Par30.97-99}}
you*: There's a light up there that makes the Creator visible to the creature who has its peace only in seeing him. {{Par30.100-102}}
It's round. It's so wide that it'd be too loose a belt for the sun.
you*: And as a hill looks at itself in the water at its foot, as if to see how nicely it's dressed, when it's rich with green, and with flowers, I saw, standing above the light, all round it, in more than a thousand rows, everybody of ours who's ever got back up there. {{Par30.109-114}}
@note rose
@bg rosa
And if the bottom row has got such a great light in it, how wide must that rose be in its furthest petals? You can see all of it. Near and far don't make any difference.
beatrice*: Look how big the convent of the white robes is! See our city, how far round it goes! {{Par30.128-130}}
beatrice*: See our seats, that are so full already. There aren't many more people that we're waiting for. {{Par30.131-132}}
There's a great chair, with a crown on it, and nobody in it.
beatrice*: Before you come to supper at this wedding, that's where the soul of noble Henry's going to sit. He'll come to straighten Italy out, before she's ready for it. {{Par30.133-138}}
@note henry
? You worked it out in your head, the year that he came. You wrote him such letters. He died of a fever outside Siena, in 1313.
+ You've left him the chair. {S}
  = We were all going home, that summer. I'd told people. They'd packed. I've been round to everybody in my mind since then, and he's the only one who got there.
+ Tell her that he fails. {F}
  beatrice: He's got a crown on. He came.
  = He was the wrong man at the wrong time, and he tried to do the right thing, and it killed him. I had thought that that was called failing.
+ Look at who's sitting next to it. {C}
  You can't see yet. There's such a crowd.
  = I looked for a small one with a cough, and there were a lot of small ones.
.
@bg rose2
@mus rose
you*: So in the shape of a white rose I saw the holy army that Christ made his bride with his blood. {{Par31.1-3}}
you*: And the other army, that flies, and sees, and sings the glory of the one it's in love with, came down into the great flower like a swarm of bees, that one moment are in the flowers, and the next are going back to where their work's made sweet. {{Par31.4-12}}
you*: Their faces were all of living flame, and their wings were gold, and the rest was so white that no snow ever gets to it. {{Par31.13-15}}
They bring it down from row to row, the peace and the burning that they've got by fanning their sides. There's such a crowd of them flying, between the flower and what's over it, and they don't get in the way of anything.
you*: If the barbarians, when they came from their country, and saw Rome, and what she'd built up there, were struck dumb, {{Par31.31-36}}
you*: I, who had come from the human to the divine, and from time to eternity, and from Florence to a people who were just, and in their right minds, {{Par31.37-39}}
you*: just think how amazed I must have been! {{Par31.40}}
@note florence
antonia: You couldn't leave it out, could you?
@dante old
you: No.
@dante pilgrim
you*: And like a pilgrim, who's at rest, in the church that he'd vowed to go to, looking round, and hoping already to tell them at home what it's like, I walked my eyes about through the living light, up and down, and round and round. {{Par31.43-48}}
You've seen such faces. They'd talk you into loving anybody. You've got the whole shape of it, and you haven't stopped on any part. You turn round, to ask her about something.
@fx clear
you*: I meant one thing, and another answered me. I thought that I'd see Beatrice, and I saw an old man. {{Par31.58-59}}
@bg bernard
@mus bernard
you*: He was dressed like the glorious people. His eyes and his cheeks were full of kind gladness, and he had the sort of gentle way with him that a loving father ought to have. {{Par31.60-63}}
you*: And, "Where is she?" I said at once. {{Par31.64}}
bernard*: Beatrice sent me from my place, to bring what you want to an end. If you look up in the third row from the top, you'll see her again, on the throne that she's earned. {{Par31.65-69}}
@bg rosa
You don't answer him. You put up your eyes. And there she is. She's made herself a crown out of the eternal light.
? She's further off than the thunder is from the bottom of the sea. And it makes no difference. You can see her perfectly.
+ Remember the last time. You looked round, and he wasn't there. {C}
  This time you get to say it.
+ Say goodbye. {S}
  It doesn't feel like that. It feels more like the other thing.
+ Say thank you. {F rec}
  You've had a good many days to think of how to put it.
.
you*: Lady, my hope's strong in you. You bore it, for my health, to leave your footprints in Hell. {{Par31.79-81}}
@foot servo
you*: You've brought me from being a slave to being free, by all the roads, and in all the ways, that you had the power to do it. {{Par31.85-87}}
you*: Keep what you've given me safe, so that my soul, that you've made well, may please you when it's untied from my body. {{Par31.88-90}}
@pause 500
you*: That was how I prayed. And she, as far away as she looked, smiled, and looked at me. {{Par31.91-92}}
@pause 700
you*: And then she turned back to the eternal spring. {{Par31.93}}
@note farewell
@bg veronica
bernard*: Fly over this garden with your eyes. And the Queen of Heaven, whom I'm all on fire with love for, will give us every grace, because I'm her faithful Bernard. {{Par31.97-102}}
@note bernard
you*: Like somebody who has come from Croatia, perhaps, to see our Veronica, and he's been hungry for it for so long that he can't look at it enough, and he says to himself, as long as they're showing it: {{Par31.103-106}}
you*: "My Lord Jesus Christ, true God, was this what your face looked like, then?" {{Par31.107-108}}
@note veronica
That's how you're looking at Bernard. When he was in this world, and sat and thought, he had a taste of that peace.
bernard*: Child of grace, you'll never get to know this happy life, if you keep your eyes down here at the bottom. Look at the circles, right up to the furthest, until you see the Queen sitting there, whom this kingdom belongs to. {{Par31.112-117}}
@bg virgin
@mus vergine
you*: I lifted up my eyes. And as in the morning the east side of the sky is brighter than the side where the sun goes down, so, as if I were going with my eyes from a valley to a mountain, I saw one part, at the very edge, beat all the rest of the rim with its light. {{Par31.118-123}}
you*: And at that middle, with their wings open, I saw more than a thousand angels having a party, each of them different in how he shone, and in what he could do. {{Par31.130-132}}
you*: And there I saw a beauty laughing at their games, and at their songs, and she was the gladness in the eyes of all the other saints. {{Par31.133-135}}
If you were as rich in words as you are in pictures, you wouldn't dare to try the least bit of how lovely she is.
bernard*: The wound that Mary closed, and put ointment on, that very beautiful one at her feet is the one who opened it. {{Par32.4-6}}
That's Eve. They're sitting together.
bernard*: In the third row, Rachel's sitting underneath her, with Beatrice, as you see. {{Par32.7-9}}
He goes down the rose for you, petal by petal, saying their names. There's Sarah, and there's Judith. There's the one who picked up corn behind the reapers. There's John the Baptist, on the other side, and Francis, and Benedict, and Augustine. One half looks at Christ who was coming, and the other half looks at Christ who came.
? There's a line that goes across it, half way down.
+ "Who are they, below that?" {C rec}
  bernard*: You can tell quite well from their faces, and from their little voices, if you look at them properly, and listen. {{Par32.46-48}}
  They're children. The whole of the bottom half of Heaven is children.
  = I'd heard something, when I first looked, and I hadn't known what it was. It was like a playground, a long way off. I hadn't expected there to be so many.
+ "Did they do something to deserve it?" {F rec}
  bernard*: Nobody's sitting there for any merit of his own. It's somebody else's. They were all let go before they could really choose. {{Par32.42-45}}
  = There's a rule about which children, and it's a hard one, and he told it to me. I've put it in. And then he showed me her face. I noticed the order that he did it in.
+ "Which is the best seat?" {S}
  Bernard thinks that this is very funny.
  = You could see from anywhere. That was what I kept noticing. There wasn't a pillar in the place.
.
@note children
bernard*: Now look at the face that's most like Christ's. Only the brightness of that can make you ready to see Christ. {{Par32.85-87}}
@bg annunciation
@mus ave
you*: I saw so much gladness rain down on her, carried in the holy minds that were made to fly across that height, that nothing I'd seen before had ever held me in such wonder, or shown me anything so much like God. {{Par32.88-93}}
~* Ave, Maria, gratia plena. {{Par32.94-96}}
you*: And the love that had come down there first, spread out his wings in front of her, singing it. And from all sides the blessed court answered the holy song. {{Par32.94-98}}
you*: Holy father, who for my sake puts up with being down here, who's that angel who's looking into our Queen's eyes with such delight, so much in love that he seems to be made of fire? {{Par32.100-105}}
? You know. You'd just like to hear somebody say it.
+ "Is it Gabriel?" {F}
  bernard: He's never got over it.
+ "What's he waiting for?" {S}
  bernard: Nothing. She's already said yes.
+ "He's been looking at her like that for thirteen hundred years?" {C rec}
  bernard: It isn't long.
.
@note gabriel
@bg bernard
@mus bernard
bernard*: But because the time's running out that's keeping you asleep, we'll make a full stop here, like a good tailor, who cuts the coat according to the cloth that he's got. {{Par32.139-141}}
bernard*: And we'll turn our eyes to the first love. But in case you should go backwards, moving your wings, and think that you're going forwards, you've got to get grace by praying for it. {{Par32.142-147}}
bernard*: Get it from the one who can help you. And you'll follow me with your love, so that your heart won't come away from what I say. {{Par32.148-150}}
@fx black
@hide all
@ch c33|XXXIII|The love that moves the sun|Paradiso 33
@at emp
@bg virgin
@mus vergine
@foot vergine
bernard*: Virgin mother, daughter of your Son, humble, and high, more than any creature, the fixed end of the eternal plan. {{Par33.1-3}}
bernard*: You're the one who made human nature so noble that its maker didn't mind being made by it. {{Par33.4-6}}
bernard*: In your womb the love was lit again that this flower has grown by the warmth of, in the eternal peace. {{Par33.7-9}}
bernard*: Here you're a torch of love for us, at noon. And down there, among mortals, you're a living spring of hope. {{Par33.10-12}}
@note virgin
bernard*: Lady, you're so great, and you can do so much, that anybody who wants grace, and doesn't run to you, wants his longing to fly without wings. {{Par33.13-15}}
bernard*: And your kindness doesn't only help the one who asks. Many times it runs ahead, freely, of the asking. {{Par33.16-18}}
You think of the wood, and of three ladies. You hadn't asked.
bernard*: In you there's mercy, in you there's pity, in you there's greatness, in you there's gathered whatever goodness there is in anything that was ever made. {{Par33.19-21}}
bernard*: Now this man, who has seen the lives of the spirits, one by one, from the lowest pool of the universe right up to here, begs you to be good enough to give him so much strength that he can lift himself with his eyes higher still, to the last health of all. {{Par33.22-27}}
bernard*: And I, who never burned for my own seeing more than I do for his, give you all my prayers, and pray that they won't be too few. {{Par33.28-30}}
bernard*: And I pray you too, Queen, who can do what you want, keep his heart whole, after so great a sight. {{Par33.34-36}}
bernard*: Look at Beatrice! Look how many of the blessed are folding their hands to you, for my prayer! {{Par33.38-39}}
? They all are. Piccarda, and Thomas, and the old man from Florence, and Peter. Everybody.
+ Look at her hands. {C rec}
  = I saw her put her hands together. It was the last time that I saw her. She was asking for me.
+ Think of who isn't there. {S}
  = I thought of a man who'd have given everything that he had to hear those lines. They're in his style. I'd got it all from him.
+ Fold yours. {F}
  = I had been prayed for the whole way up. I'd had it explained to me on every ledge how much good it did. And I'd still thought that I was walking.
.
you*: Those eyes that God loves, and that he honours, were fixed on the one who was praying, and showed us how glad she is of a loving prayer. {{Par33.40-42}}
That's all the answer there is. And then she looks up, into the light.
Bernard's making signs to you, and smiling, to look up. You've done it already.
@fx white1
@bg light
@mus vision
@note book
you*: Because my sight was getting clear, and going further and further in, through the ray of the high light that's true by itself. {{Par33.52-54}}
you*: From here on, what I saw was greater than what we can say. Speech gives way at such a sight, and memory gives way at so much. {{Par33.55-57}}
you*: Like somebody who sees something in a dream, and when he wakes, the feeling's still pressed into him, and nothing else comes back. {{Par33.58-60}}
you*: That's how I am. Nearly all of what I saw is gone, and the sweetness that came from it is still falling, drop by drop, in my heart. {{Par33.61-63}}
you*: The snow comes unsealed in the sun like that. The Sibyl's words were lost like that, in the wind, on their light leaves. {{Par33.64-66}}
@bg writing
@dante old
You've put your pen down. Antonia doesn't say anything.
=* Highest light, that lifts itself so far above what mortals can think, lend my mind again a little of how you looked. And make my tongue strong enough to leave one spark of your glory to the people who'll come. {{Par33.67-72}}
? You've got fourteen thousand lines behind you, and about seventy in front. What do you do?
+ Write what you saw. {F}
  You can't.
+ Write what you can. {S rec}
  It's very little. It's less than what a baby could say, who still has his tongue at the breast.
+ Write it for the people who asked you to. {C}
  You've got a list.
.
@dante pilgrim
@fx white2
@bg vision
you*: I think that I'd have been lost, the living ray was so sharp, if my eyes had turned away from it. And I remember that I was all the bolder because of that, and held on, until I joined my looking to the infinite goodness. {{Par33.76-81}}
you*: In the depth of it I saw, gathered in, and bound by love into one volume, all the leaves that are scattered through the universe. {{Par33.85-87}}
Every page of it. Everything that there is, and everything that happens, and how it all holds together. In one simple light.
@note volume
@bg argo
you*: One moment of it is a deeper forgetting to me than twenty-five centuries have been to that voyage that made Neptune marvel, when he saw the shadow of the Argo. {{Par33.94-96}}
He looked up, and there was a ship. There had never been one before.
@note argo
@bg vision
you*: My mind was like that, hanging there, looking hard, without moving, and it was all on fire to go on looking. {{Par33.97-99}}
you*: That light makes you so that you couldn't ever agree to turn away from it, to see something else. {{Par33.100-102}}
? It isn't that it was changing. It was you.
+ Go on looking. {F rec}
  You're getting stronger by looking, and so it looks different. There was only ever one thing there.
+ Try to count what you can see. {S}
  You get to three.
+ Stop trying to be there. Just let it be there. {C}
  It seems to have been waiting for that.
.
you*: In the deep, clear being of the high light, I saw three circles, of three colours, and one size. {{Par33.115-117}}
you*: One seemed to be reflected from the other, like a rainbow from a rainbow, and the third was like fire, breathed equally from both of them. {{Par33.118-120}}
you*: Oh, how short words are, and how hoarse, for what I'm thinking! And that, next to what I saw, is so much that "little" isn't enough to say for it. {{Par33.121-123}}
you*: Eternal light, you live only in yourself, and only you understand yourself, and understood by yourself, and understanding, you love, and you smile! {{Par33.124-126}}
@note circles
you*: And in the circle that seemed to be born in you like light thrown back, inside itself, in its own colour, I saw our likeness painted. {{Par33.127-131}}
You look again.
It has a face. It's ours.
@pause 900
?! You want to see how it fits.
+ Work it out. => It won't come out.
  you*: Like the geometer, who puts his whole mind to squaring the circle, and thinks, and thinks, and doesn't find the principle that he needs. {{Par33.133-135}}
+ See how the face is joined to the circle, and how it lives there. => Your own wings weren't made for that.
  you*: But my own wings weren't enough for it. {{Par33.139}}
.
@fx flash
@bg sunburst
@fx white3
@pause 1200
@fx clear
you*: And then my mind was struck by a flash of light, and what it wanted came. {{Par33.140-141}}
@pause 600
@mus stars3
@foot stelle3
you*: Here the power failed my high imagining. But already my longing and my will were being turned, like a wheel that's moved evenly, {{Par33.142-144}}
? {solo}
+ "by the love that moves the sun and the other stars." {rec}
.
=* L'amor che move il sole e l'altre stelle. {{Par33.145}}
@note end
@pause 1200
@fx black
@hide all
@ch epi||What you carried|Ravenna, 1321, and afterwards
@at none
@dante old
@bg writing
@mus home
@amb crickets
The candle has burned right down. It's nearly morning. Antonia hasn't moved for some time.
antonia: And then you came back.
you: And then I came back. I had a lot to do.
antonia: You promised a great many people.
You look through the pages. They're all in it. The one in the rain, and the one who was a tree. The king with the hole in his chest. Pia. You've gone up a lot of other people's stairs, to get them delivered.
@note asked
? Is there anybody who isn't on the list?
+ "One. He never asked me for anything." {C}
  antonia: What would he have wanted?
  you: I don't know. I looked round, and he'd gone. I never asked him.
+ "He said that he was lost. I've read it again, and nobody ever says that he's right." {S}
  antonia: What does the eagle say?
  you: It says that it doesn't know yet.
+ "The one who carried the lamp behind him." {F}
  antonia: But he's in all of it.
  you: Yes. I saw to that.
.
@carry virgil
She has got all the sheets in a pile. Thirteen cantos. She squares the edges.
antonia: Shall I send them to Verona?
? You're leaving in the morning, for Venice, to talk them out of a war. You'll be home in a few weeks.
+ "Not yet. I'd like to read it over once more." {F}
  You put them somewhere safe.
+ "When I'm back." {S}
  You put them somewhere safe.
+ "Did you like it?" {C}
  antonia: I liked the lady who thought that you'd be tired.
  You put them somewhere safe.
.
@fx black
@bg marsh
@mus marsh
@amb crickets
The Venetians won't let you go home by sea. So you come back by land, through the marshes, in the first week of September, and there's a fever in it.
@bg death
@mus paradisum
@amb off
Dante Alighieri died at Ravenna, in the night between the thirteenth and the fourteenth of September, 1321, on the feast of the Holy Cross. He was fifty-six.
The lord of Ravenna put a poet's crown on him himself. It was the only one that he ever got.
@note death
@if top=F
@goto endF
@end
@if top=S
@goto endS
@end
@goto endC

:endF
@bg wall
@mus lamp
They couldn't find the end of the poem.
His sons looked everywhere, for months. They went through every paper that he'd left. People said that he must have died before he finished it. People said that God hadn't lent him to the world for long enough.
They were both poets, in a small way. Their friends persuaded them to finish it themselves.
jacopo: And in the eighth month I had a dream. He came to me, dressed in white, with a light on his face that isn't like ours. I asked him if he was alive.
~* Yes. But in the true life, and not in ours. {{Boccaccio}}
jacopo: And I asked him if he'd finished it, before he went over to the true life. And if he had, where was the rest?
~* Yes, I finished it. {{Boccaccio}}
jacopo: And he took me by the hand, and led me to the room where he used to sleep. And he touched the wall, in one place, and said: what you've been looking for so long is here.
It was still the middle of the night. He got up, and went and woke a friend, so that there'd be a witness, and the two of them went to the house together.
There was a mat, fixed to the wall. They lifted it. Behind it there was a little hollow that nobody had ever noticed.
jacopo: There were some sheets of paper in it, all mouldy from the damp. In a little while they would have rotted. We brushed off the mould, very gently, and we saw that they were numbered.
Thirteen cantos.
=* Faith is the substance of things hoped for, and the argument for things that aren't seen. {{Par24.64-65}}
@note lost
@goto coda

:endS
@bg tomb
@mus lamp
Florence asked for him back.
She asked in 1396, and in 1429, and in 1476. Ravenna said no. In 1519 the Pope was a Florentine, and he gave them leave to come and fetch him. Michelangelo offered to make the tomb.
They opened it, and there was nobody in it.
The friars had gone through the wall from the other side, and taken him, and they weren't saying anything. They forgot, in the end, where they had put him.
In 1865 a workman was knocking down a bit of wall by the chapel, and his pick went into a wooden box. A student who was there read what was written on it. Dantis ossa. The bones of Dante.
@bg florence
There's a great tomb for him in Santa Croce, in Florence. It's still empty.
But every year, on the second Sunday of September, people come from Florence to Ravenna, and they bring oil. It's for the lamp that hangs over him. It's Florence that keeps it alight.
And in 2008 the city council took a vote, and cancelled the sentence.
=* With another voice, and another fleece, I'll go back a poet. {{Par25.7-8}}
@note lamp
@goto coda

:endC
@bg convent
@mus home
Antonia stayed in Ravenna. She went into the convent of Santo Stefano degli Ulivi, Saint Stephen of the olive trees.
When a woman takes the veil, she's given another name.
In 1350, two years after the plague, a man came from Florence, to the grille. He was a writer. He was stout, and he was rather out of breath. He had ten gold florins with him, from a guild that looked after the poor. They wanted to pay something, he said, of what they owed.
boccaccio: Are you the daughter of Dante Alighieri?
It had been twenty-nine years. She'd have been about fifty.
We don't know what she said. We don't know if she told him about the kitchen fire. But it's in the account book of the guild: for Messer Giovanni di Boccaccio, ten gold florins, to give to Sister...
antonia: Sister Beatrice.
=* I come from a place I want to go back to. Love moved me, and it's love that makes me speak. {{Inf2.71-72}}
@note sister
@goto coda

:coda
@fx black
@bg stars
@mus thaxted
@pause 900
All three parts of the poem end on the same word. He did it on purpose.
It's stelle.
@pause 700
? {solo}
+ "Stars."
.
@fin
`;
window.NOTES = {
  sentence: ['The sentence', 'pro', 'Dante was banished in January 1302, on a charge of selling offices while he was away on an embassy to Rome. On 10 March the sentence was raised: if he was ever caught in Florentine territory, he was to be burned to death. In 1315 he was offered a pardon if he would pay a fine and walk through the Baptistery as a penitent. He refused, in a letter that says he can look at the sun and the stars from anywhere.'],
  singed: ['The women at the well', 'pro', 'Boccaccio tells the story, in his Life of Dante, and sets it in Verona. One woman says that there goes the man who goes to Hell and comes back when he likes. The other points to his crisp beard and his dark skin. Boccaccio says that he heard them, and was pleased, and smiled a little as he went by. Here it is Antonia who brings the story, and it has been moved to Ravenna.'],
  memory: ['The frame', 'pro', 'Dante lived at Ravenna from about 1318, as the guest of Guido Novello da Polenta. His sons Pietro and Jacopo were there, and so, probably, was his daughter Antonia. The conversation with her is invented. Boccaccio says that he used to send the poem to Cangrande della Scala, lord of Verona, six or eight cantos at a time, and that the last thirteen hadn\'t been sent when he died.'],
  midway: ['The date', 'c1', 'Seventy years is the length of a life in Psalm 90 (89 in the Vulgate), so halfway is thirty-five. He was born in 1265, under the Twins, and so it is 1300. The journey begins on the night before Good Friday, 7 April, and ends on the Wednesday or Thursday of Easter week. Some scholars prefer 25 March, which was the traditional date of the Crucifixion.'],
  beasts: ['Three beasts', 'c1', 'The leopard, the lion and the wolf come from Jeremiah 5:6. The oldest commentators take them for lust, pride and greed. Others connect them with the three divisions of Hell. The wolf is the one that he can\'t get past, and he comes back to her several times in the poem.'],
  virgil: ['Virgil', 'c1', 'Publius Vergilius Maro, 70 to 19 BC. The Middle Ages read his fourth Eclogue as a prophecy of Christ. In the Aeneid, Book VI, he had already taken a living man down among the dead and brought him back, so he knows the way. Most readers take him also as the figure of human reason, which can go a long way and not the whole way.'],
  paul: ['Aeneas and Paul', 'c1', 'Inferno 2.13 to 33. Aeneas went down to the underworld, and Saint Paul was "caught up to the third heaven" (2 Corinthians 12:2). One of them founded Rome, and the other preached there. Dante says that he is neither. He is also telling us, with a straight face, what company he expects to be in.'],
  beatrice: ['Beatrice', 'c1', 'Traditionally Beatrice Portinari, who married a banker called Simone dei Bardi, and died on 8 June 1290, aged twenty-four. Dante says in the Vita Nuova that he first saw her when they were both about nine, and that she first spoke to him nine years later. He ends that book by hoping to say of her "what was never said of any woman."'],
  ladies: ['Three ladies', 'c1', 'Inferno 2.94 to 114. The first isn\'t named, but nobody has ever doubted that she is Mary. Saint Lucy of Syracuse is the patron of sight, and Dante had had trouble with his eyes. Grace moves first, before he has asked for anything. Bernard says so again in the last canto.'],
  gate: ['The gate', 'c2', 'The power, the wisdom and the first love are the Father, the Son and the Holy Spirit. Saint Thomas says that everything outside God is made by all three together. So Hell too is a work of love, because love that respects a person\'s freedom has to respect a refusal.'],
  neutrals: ['The great refusal', 'c2', 'Dante doesn\'t name him. Most of the early commentators say that he is Pope Celestine V, the hermit who resigned in 1294 and so made room for Boniface VIII. If so, it was an opinion that didn\'t catch on, because Celestine was made a saint in 1313. Pontius Pilate and Esau have also been suggested.'],
  charon: ['Charon', 'c2', 'He is Virgil\'s ferryman, from Aeneid VI. So are the leaves in autumn. Dante uses the monsters of the pagan underworld all the way down as officials.'],
  limbo: ['Limbo', 'c3', 'That unbaptised infants, and the just who died before Christ, went to a place on the edge of Hell was common teaching. To put virtuous pagans there for good, with a castle and a lawn, was Dante\'s own idea. In 2007 the International Theological Commission said that there are good grounds to hope that infants who die without baptism are saved. That Christ went down and brought out the just of the Old Testament is in the Apostles\' Creed.'],
  sixth: ['The sixth', 'c3', 'Dante couldn\'t read Homer, and knew of him only at second hand. He had read the Latin poets closely. The boast about being sixth is meant, and so is the irony: this fine company is in Hell. On the terrace of the proud he pays for it.'],
  minos: ['Minos', 'c4', 'He is a judge of the dead in the Aeneid. Dante has given him a tail.'],
  francesca: ['Francesca', 'c4', 'Francesca da Polenta of Ravenna was married to Gianciotto Malatesta, of Rimini, for political reasons, and he killed her and his brother Paolo in about 1285. No document of the time mentions it. Dante is the first to tell the story. The Guido who took him in at Ravenna, and at whose table he finished the poem, was her nephew.'],
  style: ['Love, love, love', 'c4', 'Her first line is very nearly a line by Guido Guinizelli, and another by Dante himself: "Love and the gentle heart are one same thing." She is a good reader, and she talks like the poets whom she has read. The next one we meet is Guinizelli, in the fire on the top terrace of Purgatory.'],
  paolo: ['What they were reading', 'c4', 'The French prose romance of Lancelot. In the book it is Guinevere who kisses Lancelot. Francesca remembers it the other way round. Galehaut, who brought the two of them together, gave his name in Italian to any go-between.'],
  ciacco: ['Ciacco', 'c5', 'Inferno 6. The name may be short for Giacomo, or may mean "pig". Boccaccio, in the Decameron, makes him a wit who lived on other men\'s dinners. He is the first Florentine whom Dante meets in Hell, and the first who foretells trouble. There are to be a great many more.'],
  plutus: ['Pape Satan', 'c5', 'Inferno 7.1. Nobody has ever been sure what it means. Pape may be a cry of surprise, and aleppe may be the first letter of the Hebrew alphabet, aleph. The earliest commentators thought that he was calling for his master. Virgil says that he is only making a noise.'],
  fortune: ['Fortune', 'c5', 'Inferno 7.67 to 96. Dante had her wheel from Boethius, who wrote about it in prison. What he changed is that she isn\'t blind. She is one of the powers that God made to look after the world, like the angels who turn the heavens, and she is enjoying herself.'],
  argenti: ['Filippo Argenti', 'c6', 'He was one of the Adimari, a knight, and very rich. The early commentators say that he shod his horse with silver, that he once struck Dante, and that his brother got hold of Dante\'s goods after the exile. "Blessed is she who carried you" echoes Luke 11:27. It is the only time in the poem that anybody mentions Dante\'s mother.'],
  medusa: ['Under the veil', 'c6', 'Dante stops and tells us that there is a meaning, and doesn\'t say what it is. Despair, heresy, hardness of heart, and the memory of an old love have all been proposed. The three choices here are three of the usual kinds of answer.'],
  messenger: ['The messenger', 'c6', 'He is "sent from Heaven" (Inferno 9.85). He is probably an angel, though some commentators have thought him Mercury. The gate that has been shut against reason is opened by a touch.'],
  farinata: ['Farinata', 'c7', 'Manente degli Uberti, called Farinata, led the Ghibellines of Florence, and beat the Guelfs at Montaperti in 1260. Afterwards the victors met at Empoli, and wanted to pull the city down. He alone stood up and refused. Villani has him say that while he had life in his body he would defend the city, sword in hand. He died in 1264. In 1283 he and his wife were dug up and condemned as heretics.'],
  cavalcanti: ['Father and son', 'c7', 'Guido Cavalcanti was Dante\'s "first friend," and a great poet. He was married to Farinata\'s daughter. In June 1300 Dante was one of the priors who banished the leaders of both factions, to keep the peace, and Guido was among them. He caught malaria at Sarzana, was let home, and died that August.'],
  foresee: ['What the dead can see', 'c7', 'Inferno 10.97 to 108. They see the future dimly, as a long-sighted man does, and nothing of the present. When the door of the future is shut, at the Last Judgement, they will know nothing at all.'],
  plan: ['The plan of Hell', 'c7', 'Inferno 11. Virgil gets it from Aristotle\'s Ethics. The top circles are for people who couldn\'t hold themselves back. Then comes violence, and then fraud, which is worst, because it makes a bad use of the mind, and only people have one. The heretics don\'t fit into the plan, and he doesn\'t say why.'],
  centaurs: ['The centaurs', 'c8', 'Inferno 12. They are half men and half animals, and they guard people who behaved like that. Chiron was a teacher in the old stories, and brought up Achilles. The river of boiling blood is the Phlegethon. The deeper the tyrant went in blood, the deeper he is standing.'],
  pier: ['Pier della Vigna', 'c8', 'He was chancellor and closest counsellor to the Emperor Frederick II, and a poet. In 1249 he was accused of treason, imprisoned and blinded, and he killed himself. Dante believes that he was innocent. The bleeding branch is from Aeneid III.'],
  suicides: ['The wood', 'c8', 'Dante follows the teaching of his time, that a person who kills himself throws away what isn\'t his. But the Catechism (2282 to 2283) says that anguish or grave psychological disturbance can lessen responsibility, that we shouldn\'t despair of the salvation of people who have taken their own lives, and that the Church prays for them. Dante himself puts a suicide, Cato, at the foot of Purgatory, and saves a man who repented with his last breath.'],
  crete: ['The old man of Crete', 'c8', 'Inferno 14.94 to 120. The statue is from the dream of Nebuchadnezzar in Daniel 2, and the four ages of the world are from Ovid. Dante put it on Crete, and made it cry. All the rivers of Hell are made of those tears, so everybody down there is standing in what the human race has wept.'],
  brunetto: ['Ser Brunetto', 'c8', 'Brunetto Latini, about 1220 to 1294, was a notary, a statesman, and the author of the Treasure, an encyclopaedia in French. This circle punishes violence against nature, which the commentators take to mean sodomy. No other source says it of him. Dante addresses only a handful of people in the whole poem with the respectful "voi".'],
  race: ['The race at Verona', 'c8', 'It was run on the first Sunday in Lent, by naked men, for a length of green cloth. The one who came last was given a cockerel, and had to carry it through the city.'],
  geryon: ['Geryon', 'c8', 'He is a three-bodied king in Virgil. Dante has turned him into the picture of fraud, with an honest face and a scorpion\'s tail. The flight is one of the most carefully imagined things in the poem. All that he can feel is the wind on his face, and from below.'],
  popes: ['Popes in the rock', 'c9', 'Nicholas III (Giovanni Gaetano Orsini) reigned from 1277 to 1280, and made three of his relations cardinals. Boniface VIII died in October 1303. Since the story is set in 1300, Dante can have him expected without having to say that he is damned. The third in the queue is Clement V, who moved the papacy to France.'],
  keys: ['Reverence for the keys', 'c9', 'Dante puts several popes in Hell, and never doubts what a pope is. In Purgatory he kneels to one. When Boniface was assaulted by French soldiers at Anagni in 1303, Dante, who loathed him, wrote that Christ had been taken captive again in his vicar (Purgatorio 20.86 to 90).'],
  pity: ['"Here pity lives when it\'s quite dead"', 'c9', 'It is a play on pietà, which means both pity and piety. Commentators argue about how to take the rebuke. Virgil has pitied people himself, and he isn\'t always right. It is one of the places where the reader is made to feel the difficulty as well as to be told the answer. The lines about Naples and the egg are a medieval legend, and aren\'t in Dante.'],
  barratry: ['Barratry', 'c9', 'It is the sale of public office, and is to the state what simony is to the Church. It was exactly what Dante was accused of in 1302. He gives the devils two whole cantos of farce, and he is frightened all the way through.'],
  trumpet: ['The trumpet', 'c9', 'Inferno 21.139. Longfellow puts it as "he had made a trumpet of his rump." The next canto begins with a mock-heroic list of all the military signals that Dante had ever heard, none of which was like it. The devils\' names are his own invention.'],
  devils: ['The devils', 'c9', 'Inferno 21 and 22. Together they are called the Malebranche, the Evil Claws. The names are nonsense that nearly means something, and some of them sound like families in Lucca and Florence. It is the longest piece of farce in the poem, and it is about the crime that he was sentenced for himself.'],
  caiaphas: ['Caiaphas', 'c9', 'John 11:49 to 51 and 18:14. Virgil is surprised at him because on his first journey, soon after his own death in 19 BC, the Crucifixion hadn\'t happened yet. The friar\'s remark about the Devil is from John 8:44, and it is given as something that he picked up at the university.'],
  vanni: ['Vanni Fucci', 'c10', 'Inferno 24.97 to 25.15. He was the son, born outside marriage, of a nobleman of Pistoia. In 1293 the treasury of Saint James in the cathedral there was robbed, and an innocent man was nearly hanged for it. What he does with his hands is still done in Italy, and is still rude.'],
  ulysses: ['Ulysses', 'c10', 'Dante hadn\'t read the Odyssey, and made this voyage up. The mountain is Purgatory, which nobody living can reach by his own power. Primo Levi, in If This Is a Man, tells how he tried to remember these lines for a friend in Auschwitz, and to explain to him why "as it pleased somebody else" mattered so much.'],
  guido: ['Guido da Montefeltro', 'c10', 'A famous general, who became a Franciscan in 1296 and died in 1298. The Pope was Boniface, and the advice was to promise much and perform little. In an earlier book, the Convivio, Dante had praised Guido\'s conversion. T. S. Eliot put his first six lines at the head of "The Love Song of J. Alfred Prufrock".'],
  schism: ['The ninth ditch', 'c10', 'Inferno 28. They split what ought to be whole, and they are split. This game leaves out the best-known meeting in it. Dante puts Muhammad here, because a good many Christians of his time took Islam to be a breakaway from the Church. Mosca is the man who settled the murder of Buondelmonte, that Cacciaguida talks about in Mars.'],
  bertran: ['Bertran de Born', 'c10', 'Inferno 28.118 to 142. He was lord of Hautefort, and died in about 1215. He was said to have set Prince Henry, the "young king", against his father, Henry II of England. The last line has the word contrapasso, the punishment that fits, and it\'s the only time that it is used in the poem.'],
  quarrel: ['Adam and Sinon', 'c10', 'Inferno 30.49 to 129. Master Adam made false florins for the Counts of Romena, with twenty-one carats of gold in them instead of twenty-four, and was burned for it in 1281. Sinon is the Greek who talked the Trojans into taking in the wooden horse. He is from the second book of the Aeneid.'],
  nimrod: ['Nimrod', 'c11', 'Inferno 31.46 to 81. In Genesis 10 he is a mighty hunter, and king of Babel. Saint Augustine calls him a giant, and says that the tower was his idea. The words don\'t mean anything, and Virgil says so. People have tried them in Hebrew, Arabic and Basque.'],
  bocca: ['Bocca', 'c11', 'Bocca degli Abati fought on the Guelf side at Montaperti, and was believed to have cut off the hand of his own standard-bearer in the middle of the battle. Farinata, up above, is in the same story.'],
  ugolino: ['Ugolino', 'c11', 'Ugolino della Gherardesca was shut up by Archbishop Ruggieri in 1288 with two sons and two grandsons, and starved early in 1289. Dante makes all of them his children, and younger than they were. His last line can mean that hunger killed him when grief couldn\'t, or that he did what the boys had offered. The bones thought to be his were examined in 2002, and gave no sign of the second.'],
  alberigo: ['Friar Alberigo', 'c11', 'In 1285 he had his guests murdered at dinner, and the signal was "Bring the fruit." The idea that a traitor\'s soul may drop into Hell while a devil goes on living in his body is Dante\'s own. It allowed him to put people there who were still alive.'],
  vexilla: ['Vexilla regis', 'c11', 'Venantius Fortunatus wrote the hymn in 569, for the arrival of a relic of the True Cross at Poitiers. It is sung in Passiontide. Dante\'s Virgil adds the word inferni. The game keeps the chant itself for Purgatory and doesn\'t play it here.'],
  lucifer: ['Lucifer', 'c11', 'He has three faces, as a parody of the Trinity. What comes from him is wind, as a parody of the Spirit, and it only makes ice. He doesn\'t rule here. He is a prisoner like the others. Brutus and Cassius are there because they betrayed Caesar, and the Empire, for Dante, was also willed by God.'],
  centre: ['The middle of the earth', 'c11', 'Dante knew that the earth was a globe, as every educated person did. He also knew what ought to happen at the centre of it: that down would become up.'],
  stars: ['"To see the stars again"', 'c11', 'It has taken them a whole day to climb out. They come up on the other side of the world, a little before dawn on Easter Sunday, 10 April 1300. Each of the three parts of the poem ends with the word stelle.'],
  four: ['Four stars', 'c12', 'They are usually taken as the four cardinal virtues: prudence, justice, fortitude and temperance. At night three others take their place, for faith, hope and charity. The Southern Cross had been known to the ancients and forgotten, and nobody is sure whether Dante had heard of it.'],
  cato: ['Cato', 'c12', 'Marcus Porcius Cato killed himself at Utica in 46 BC, rather than live under Caesar. He is a pagan, a suicide, and an enemy of the Empire, and Dante has him in charge of Purgatory, and says that his body will shine on the last day. He doesn\'t explain. In other books he calls Cato the best image of God among men.'],
  dew: ['Dew and a rush', 'c12', 'Purgatorio 1.121 to 136. The rush stands for humility. In the Aeneid the golden bough grows back in the same way when it is plucked. This is a reed.'],
  exitu: ['In exitu Israel', 'c12', 'Psalm 113 in the Vulgate: "When Israel went out of Egypt." It was sung when the dead were carried to church. In a letter to Cangrande, Dante (if the letter is his) uses this psalm to explain that his poem has more than one meaning: Israel leaving Egypt, our redemption, the soul turning from sin, and its going out to glory. All of the souls sing, "with one voice together."'],
  casella: ['Casella', 'c12', 'He was a musician, and a friend, and little else is known. In the Vatican there is a poem of the time with a note that he set it. "Love, that speaks to me in my mind" is a poem of Dante\'s, about Lady Philosophy. The triple embrace is from the Aeneid, where Aeneas tries to hold his father, and before that from the Odyssey.'],
  quia: ['Quia', 'c13', 'It is a term of logic. To know quia is to know that a thing is so. To know propter quid is to know why. Virgil\'s tomb was, and is, shown at Naples.'],
  manfred: ['Manfred', 'c13', 'He was the natural son of Frederick II, and was killed at Benevento on 26 February 1266. He was excommunicated by several popes. Dante doesn\'t say that the excommunication was nothing: it costs him thirty times the years that he held out. But it couldn\'t reach what happened between him and God while he was dying.'],
  prayer: ['Prayers for the dead', 'c13', 'The Second Council of Lyon had taught in 1274 that the prayers of the living help the souls in Purgatory. In the poem nearly everybody there asks for them. In Hell they ask to be remembered. The souls in Purgatory ask to be prayed for.'],
  belacqua: ['Belacqua', 'c13', 'An early commentator says that he was a Florentine who made lutes, and that when Dante scolded him for laziness, he quoted Aristotle: "The soul becomes wise by sitting still." Dante is supposed to have said that if sitting made a man wise, there was never anybody wiser. Samuel Beckett named a hero after him.'],
  buonconte: ['Campaldino', 'c13', 'The battle was on 11 June 1289. Dante is said by a biographer who had seen a letter of his to have fought in the front rank, and to have been very frightened. Buonconte\'s body was never found. His father is Guido da Montefeltro. The same argument between the angel and the devil comes out the other way.'],
  pia: ['Pia', 'c13', 'She is traditionally Pia de\' Tolomei of Siena, whose husband had her killed at a castle in the Maremma, so as to marry again. Nothing about it is certain. "Siena made me, the Maremma unmade me" is five words in Italian: Siena mi fé, disfecemi Maremma.'],
  sordello: ['Sordello', 'c14', 'He was an Italian poet of the thirteenth century, who wrote in Provençal. The outburst against Italy (Purgatorio 6.76 to 151) is one of the most famous passages in the poem.'],
  kings: ['The valley of the kings', 'c14', 'Purgatorio 7.91 to 136. Rudolf of Habsburg never came to Italy to be crowned. Ottokar of Bohemia was killed in battle against him in 1278. The one with the small nose is Philip III of France, and the one with the big nose is Charles of Anjou, who is singing with Peter of Aragon, who had taken Sicily from him. Henry III of England has a place by himself.'],
  telucis: ['Compline', 'c14', 'Te lucis ante terminum is the hymn for the last prayer of the day, and is still sung. The music that is playing is a chant for it. The snake and the two angels are at Purgatorio 8.22 to 108. Gemma Donati, Dante\'s wife, is never mentioned in anything that he wrote.'],
  nino: ['Judge Nino', 'c14', 'Purgatorio 8.46 to 84. Nino Visconti governed Gallura in Sardinia, with the title of judge, and died in 1296. He was a grandson of Ugolino, who is in the ice. His widow, Beatrice d\'Este, married again in 1300. Giovanna was their daughter, and she was about nine.'],
  lucy: ['Lucy', 'c15', 'Purgatorio 9.49 to 63. She is Saint Lucy, one of the three ladies of Inferno 2, and this is the second time that she has come to help him. Virgil tells it. The joke about waking him is invented.'],
  steps: ['Three steps', 'c15', 'They are contrition, confession and satisfaction, the three parts of penance, though commentators differ on the order. White is for seeing yourself as you are, the cracked one is for a broken heart, and the red one is for love, or for the blood of Christ.'],
  ps: ['Seven Ps', 'c15', 'P is for peccatum, "sin". There are seven terraces, for the seven deadly sins: pride, envy, anger, sloth, greed, gluttony and lust. One P is wiped off at the end of each. The two keys are those of Matthew 16:19. The gold one is the authority to absolve, and the silver one is the judgement that the priest needs.'],
  carvings: ['Speech that you can see', 'c15', 'Purgatorio 10.28 to 99. Visibile parlare is what Dante calls it. There is one carving from the New Testament, one from the Old, and one from Rome, and the three of them are examples of being humble. Mary comes first on every ledge. The story of the Emperor Trajan and the widow was very well known, and there is more of it in Jupiter.'],
  father: ['The Our Father', 'c15', 'Purgatorio 11.1 to 24. Dante has put the whole of it into verse, with a comment on every line. The souls in Purgatory can\'t sin any more, so they say the last petition for us. It is a very exact piece of theology, and a very generous one.'],
  oderisi: ['Oderisi of Gubbio', 'c15', 'He was an illuminator, and died in 1299. The two Guidos are Guinizelli and Cavalcanti. The one who may have been born already is generally supposed to be Dante, who says so while bent double on the terrace of the proud. Within a generation there was Petrarch.'],
  salvani: ['Provenzan Salvani', 'c15', 'He led Siena after Montaperti, and was killed in 1269. He is well up the mountain because of that one afternoon in the marketplace. The painting shows it. Dante was to know very well what it was to shake in every vein while asking for something.'],
  beatitude: ['Beatitudes', 'c15', 'As he leaves each terrace, an angel sings one of the Beatitudes from Matthew 5. This one is "Blessed are the poor in spirit." The music that is playing is a chant for it.'],
  envy: ['The envious', 'c16', 'Invidia comes from the Latin for "to look at with ill will," so it is their eyes that are closed. Hawks really were tamed in this way. They lean on each other now, and they never did before.'],
  sapia: ['Sapia', 'c16', 'She was a noblewoman of Siena, and an aunt of Provenzan Salvani. She was glad when her own side was beaten at Colle in 1269. Peter the comb-seller, Pier Pettinaio, was a Franciscan tertiary, and has been beatified. Dante\'s confession that he is more afraid of the terrace of pride is at Purgatorio 13.133 to 138.'],
  guidod: ['Guido del Duca', 'c16', 'Purgatorio 14. He was a judge, from Bertinoro in Romagna, and is in documents between 1199 and 1229. The other one is Rinieri da Calboli, who had only died in 1296. The question that he asks, about setting your heart on what can\'t be shared, is answered in the next canto.'],
  mirror: ['How there can be more', 'c16', 'Purgatorio 15.40 to 78. It is an idea that Saint Augustine has too, in The City of God XV.5: goodness isn\'t made less by being shared, but more. Virgil says that Beatrice will explain it completely.'],
  stephen: ['Three gentle people', 'c16', 'Purgatorio 15.85 to 114. They are the opposite of anger. Mary finds the boy Jesus in the Temple (Luke 2:48). Pisistratus, the ruler of Athens, is from a Roman collection of stories. Saint Stephen is from Acts 7, and the young man who was looking after the coats was Saul, who is better known as Paul.'],
  marco: ['Free will', 'c17', 'It is at Purgatorio 16, the fiftieth canto of a hundred. Marco is a courtier of whom almost nothing is known. The stars may incline us, he says, but they can\'t compel the mind. Thomas Aquinas says the same. If it weren\'t true, there would be no justice in a poem like this one. Villani has a story about him. Count Ugolino, at the height of his power, showed him round a great feast, and asked what he thought. "The wrath of God is the only thing lacking to you," said Marco.'],
  love: ['Love in seven ways', 'c17', 'Purgatorio 17.91 to 139. It is the plan of the whole mountain. Pride, envy and anger are love of a neighbour\'s harm. Sloth is love that is too slow. Greed, gluttony and lust are love of a lesser good as if it were the greatest. It comes just past the middle of the poem.'],
  lazy: ['The lazy', 'c17', 'Purgatorio 18.88 to 138. Their examples are Mary, who went "in haste" to visit Elizabeth (Luke 1:39), and Julius Caesar on his way to Spain. The one who talks as he runs was abbot of San Zeno in Verona, in the time of Barbarossa. They are the only souls on the mountain who don\'t say a prayer. They haven\'t got the breath.'],
  siren: ['The siren', 'c18', 'Purgatorio 19.1 to 33. She is ugly, and it is his looking that makes her beautiful. Nobody has settled who the lady is that calls out.'],
  adrian: ['Adrian V', 'c18', 'Ottobono Fieschi was pope for thirty-eight days in 1276. There is no other evidence that he was greedy, and Dante may have mixed him up with Adrian IV. "In the resurrection they neither marry nor are given in marriage," he says (Matthew 22:30), meaning that he isn\'t the bridegroom of the Church any longer.'],
  hugh: ['Hugh Capet', 'c18', 'Purgatorio 20.40 to 123. He was King of France from 987 to 996, and the kings who came after him were all of his family. The butcher in Paris is a legend. On 7 September 1303 the men of his descendant Philip IV broke into the palace at Anagni, and took Pope Boniface prisoner. He died a month later. Dante couldn\'t stand Boniface, and says here that it was done to Christ.'],
  quake: ['The earthquake', 'c18', 'Purgatorio 20.124 to 21.72. The mountain shakes when a soul is ready. Nobody lets him out. The test is that he finds that he wants to go. Hell shook on Good Friday, and this is Easter week, and the Gloria is the one from Bethlehem.'],
  statius: ['Statius', 'c18', 'He wrote the Thebaid, and died in about AD 96. That he was a secret Christian is Dante\'s invention, as far as anybody knows. He really does end the Thebaid by telling it not to compete with the Aeneid, but to follow a long way behind, and worship its footsteps.'],
  light: ['The lamp', 'c18', 'Purgatorio 22.64 to 73. The lines are from Virgil\'s fourth Eclogue, of about 40 BC. Virgil doesn\'t answer. He asks about Terence, and is told that he is in Limbo with the rest.'],
  forese: ['Forese Donati', 'c19', 'A friend, and a cousin of Dante\'s wife. He died in July 1296. Six sonnets survive in which the two of them insult each other. In one of them Dante says that Forese\'s wife has a cough in the middle of August. The faces with OMO in them follow an old idea that God had written "man" in every human face, with the eyes for the two Os.'],
  nella: ['Nella', 'c19', 'All that we know of her is what is in the sonnet, and what is in the poem. It has generally been taken as his apology.'],
  gentucca: ['Gentucca', 'c19', 'Purgatorio 24.37 to 48. Nobody knows for certain who she was. He was kindly treated in Lucca at some time during his exile, and this is his thanks for it. "Ladies, who have understanding of love" is the first line of a poem in the Vita Nuova. The new thing about it was that it only wanted to praise her.'],
  soul: ['Where souls come from', 'c19', 'Purgatorio 25.37 to 108. Statius gives the science of the time, from Aristotle and Albert the Great, up to the point where it stops. Then he says that God makes every human soul himself, directly, and is happy about it. The first half of the lecture has been given up long ago. The second half is also in the Catechism (366).'],
  lustful: ['The two crowds', 'c20', 'Purgatorio 26.25 to 87. One lot is calling out about Sodom, and the other about Pasiphae, who fell in love with a bull. They go opposite ways, in the same fire, and kiss when they meet. Dante put them at the very top of the mountain. It is love, and it\'s nearest to being right.'],
  guinizelli: ['Guido Guinizelli', 'c20', 'Purgatorio 26.88 to 135. He was a judge at Bologna, and died in about 1276. His best poem says that love always goes home to the gentle heart. Francesca uses the same idea, down in the second circle, as her excuse.'],
  arnaut: ['Arnaut Daniel', 'c20', 'A troubadour from Ribérac, who was writing in about 1180 to 1200. His speech is eight lines of Provençal, the longest passage in the poem that isn\'t in Italian. T. S. Eliot dedicated The Waste Land to Ezra Pound with "the better workman." The hymn that the souls sing here is Summae Deus clementiae, and it is the music that was playing.'],
  wall: ['The wall', 'c20', 'Purgatorio 27.1 to 57. Everybody has to go through it. The Cherubim\'s flaming sword was set at the edge of the garden (Genesis 3:24), and this is the same place. Pyramus and Thisbe are from Ovid. They were separated by a wall too.'],
  eyes: ['"I think I can see her eyes"', 'c20', 'The angel on the far side is singing Christ\'s words from the Last Judgement: "Come, you blessed of my Father" (Matthew 25:34). The music that is playing is the chant for them, from the Mass of the Wednesday in Easter week. In the poem it is the evening before.'],
  leah: ['Leah and Rachel', 'c20', 'They are Jacob\'s two wives, and stand for the active life and the contemplative. The sisters in the painting by Marie Spartali Stillman are the ones in the dream.'],
  crown: ['Crown and mitre', 'c20', 'Purgatorio 27.142. They are Virgil\'s last words. He doesn\'t mean that Dante needs neither Emperor nor Pope. He means that his will has been healed, and can be trusted, and so he doesn\'t need to be governed against it.'],
  matelda: ['Matelda', 'c21', 'She isn\'t named until almost the end. She may be Matilda of Tuscany, or the mystic Mechthild of Hackeborn, or somebody whom Dante knew. The psalm is 91 in the Vulgate, 92 in most Bibles. The pine wood is at Classe, outside Ravenna, and it is still there.'],
  triad: ['Three ladies again', 'c21', 'They are faith in white, hope in green, and charity in red. Beatrice wears all three colours. The seven candlesticks and the four living creatures are from the Apocalypse and from Ezekiel, and the twenty-four elders are the books of the Old Testament. The griffin, with two natures in one, is Christ.'],
  lilies: ['"Give me lilies"', 'c21', 'Aeneid VI.883. Anchises says it of Marcellus, the heir of Augustus, who died at nineteen. The angels have just sung the words with which the crowd met Christ on Palm Sunday, and they put a line of Virgil\'s next to it. It is the most that Dante could do for him.'],
  flame: ['The ancient flame', 'c21', 'Purgatorio 30.48. Agnosco veteris vestigia flammae, "I recognise the traces of the ancient flame," is what Dido says in Aeneid IV.23, when she falls in love again. He turns to Virgil to say it in Virgil\'s own words, and there is nobody to say it to. The name comes three times in three lines.'],
  name: ['Dante', 'c21', 'Purgatorio 30.55. It is the only place in the poem where his name appears. He apologises for it: "it is set down here of necessity."'],
  confession: ['What she says', 'c21', 'Purgatorio 30.103 to 31.90. People have been surprised at how harsh she is. It has the shape of a confession: he is accused, he admits it aloud, he is sorry, and then he is washed. He had tried to be let off the second part.'],
  things: ['The things in front of him', 'c21', 'What he had done isn\'t said. She mentions "false images of good," and "some girl," and a school that he had followed. He had written poems to other women, and he had written about Lady Philosophy, who comforted him after Beatrice died.'],
  lethe: ['Asperges me', 'c21', '"You will sprinkle me with hyssop, and I shall be clean," Psalm 50 in the Vulgate. It is sung at the sprinkling with holy water before Mass, and the music that is playing is that chant.'],
  tree: ['The bare tree', 'c22', 'Purgatorio 32.37 to 60. It is the tree that Adam and Eve ate from. There was an old story that the Cross was made of its wood. The griffin ties the pole of the chariot to it, wood to wood, and it comes into flower. The old commentators didn\'t agree about the rest, and nor does anybody else.'],
  chariot: ['What happened to the chariot', 'c22', 'Purgatorio 32.109 to 160. It is the history of the Church. The eagle is the emperors who persecuted her, and the fox is heresy. The feathers are the land and power that Constantine was supposed to have given to the popes. The dragon is the devil, tearing some of her away. At the end the giant, who is the King of France, drags her off into the wood. The popes went to live in France in 1309.'],
  dux: ['Five hundred and ten and five', 'c22', 'Purgatorio 33.40 to 45. In Roman numerals it is DXV, and if you turn two of the letters round you get DVX, which is Latin for a leader. People have thought of the Emperor Henry, and of Can Grande, and of Christ coming back. She says herself that it\'s dark.'],
  eunoe: ['Eunoe', 'c22', 'Lethe, forgetfulness, is a river of the ancient underworld. Dante has moved it. Eunoe, "good mind", he made up himself, out of Greek, which he couldn\'t read. The three good deeds here are invented.'],
  failing: ['What he can\'t say', 'c23', 'From here on he tells us over and over that it can\'t be told. The heavens are the spheres of Ptolemy: Moon, Mercury, Venus, Sun, Mars, Jupiter, Saturn, the fixed stars, and the ninth, which moves all the others. The blessed don\'t live in them. They come down to meet him, each in the sphere that suits them, so that he can understand.'],
  order: ['Order', 'c23', 'Paradiso 1.103 to 141. Every nature has a love built into it that carries it towards its own place, as fire goes up and a stone goes down. A human being\'s place is God. We can swerve, because we are free.'],
  boat: ['The little boat', 'c23', 'Paradiso 2.1 to 18. He tells most of his readers to go home. He excepts "you few, who have lifted up your heads in time for the bread of angels." Antonia\'s answer is invented.'],
  spots: ['The marks on the moon', 'c23', 'Paradiso 2.46 to 148. Dante had explained them himself, in an earlier book, by saying that some of the moon was thin. Here he has Beatrice tell him that he was wrong. The experiment has three mirrors, two of them at the same distance from you and one further back, and a light behind your head. It works.'],
  piccarda: ['Piccarda', 'c23', 'Piccarda Donati was a sister of Forese, and a Poor Clare. Their brother Corso took her out of the convent by force, to marry her to an ally. In the poem Corso\'s death is foretold too (Purgatorio 24.82 to 87). He is going to Hell. So there is one of that family in each place.'],
  peace: ['"In his will is our peace"', 'c23', 'Paradiso 3.85. Matthew Arnold thought it one of the lines by which other poetry could be tested. Saint Augustine is behind it: "In your gift we rest... our rest is our peace" (Confessions XIII.9.10).'],
  costanza: ['Costanza', 'c23', 'Paradiso 3.109 to 120. Constance of Sicily, 1154 to 1198, married the Emperor Henry VI, and was the mother of Frederick II. The story that she had been a nun was put about later, and it isn\'t true. Manfred called himself her grandson, at the foot of the mountain, when he could have said Frederick\'s son.'],
  vow: ['Vows', 'c23', 'Paradiso 5.13 to 84. A vow gives away your own free will, which is the best thing you\'ve got, so nothing else is worth as much. Beatrice says that the Church can change what was promised, but only for something bigger, in the proportion of six to four. She also says that a bad promise shouldn\'t have been made, and shouldn\'t be kept.'],
  justinian: ['Justinian', 'c24', 'Paradiso 6. He was Emperor from 527 to 565, and had the whole of Roman law put in order. That Pope Agapetus put his faith right is what Dante had read, and the historians aren\'t so sure. He never came to Ravenna, but he is there, in the mosaics of San Vitale, a few minutes\' walk from where Dante was writing.'],
  eagle6: ['The flight of the eagle', 'c24', 'The sixth canto of each part is about politics: Florence in Hell, Italy in Purgatory, and here the Empire. Dante believed that God had meant the world to have one emperor, for its peace, and one pope, for its soul. The third Caesar is Tiberius, because it was by the authority of Rome that Christ was judged, for all the world.'],
  romeo: ['Romeo', 'c24', 'Paradiso 6.127 to 142. Romieu de Villeneuve was the minister of the Count of Provence, and died in 1250. The four daughters did marry four kings: of France, of England, of the Romans, and of Naples. The rest is a legend. The real Romeo stayed at his post. His name was also the word for a pilgrim who had been to Rome.'],
  cur: ['Why God became man', 'c24', 'Paradiso 7.19 to 120. The argument is Saint Anselm\'s, from a book called Why God Became Man, and Anselm is in the next heaven but one. This canto also has some lines about the fall of Jerusalem, as a punishment for the death of Christ, and the game leaves them out. The Church says now that his death can\'t be charged against the Jews, either then or since (Nostra aetate, 4).'],
  charles: ['Charles Martel', 'c24', 'Paradiso 8.31 to 84. He was the eldest son of the King of Naples, and had the title of King of Hungary. He was in Florence in the spring of 1294, and died in August 1295, when he was twenty-three. The line that he quotes is the beginning of one of Dante\'s poems. The visit is history. What they said to each other then isn\'t known.'],
  vocations: ['Monks and kings', 'c24', 'Paradiso 8.94 to 148. The master is Aristotle, who said that people are made to live in cities, and that a city needs all sorts. The king who ought to have been giving sermons is Charles\'s brother Robert of Naples. He really did write sermons, nearly three hundred of them.'],
  cunizza: ['Cunizza', 'c24', 'Paradiso 9.13 to 63. Cunizza da Romano lived from about 1198 to about 1279. She ran away with Sordello, and with others, and buried several husbands. In 1265, in the house of the Cavalcanti in Florence, she signed a paper that set her family\'s slaves free. Dante was born a few weeks later, and may have seen her when he was a boy. Her brother Ezzelino was the worst tyrant in the north of Italy. He is in the river of blood (Inferno 12.110).'],
  folco: ['Folco', 'c24', 'Paradiso 9.67 to 142. Folquet of Marseille wrote love songs, and some of them have come down to us with their tunes. Then he became a Cistercian monk, and in 1205 Bishop of Toulouse, where he helped Saint Dominic to begin. He had a hand in the crusade against the heretics there too, which was a savage business. Dante doesn\'t mention that.'],
  rahab: ['Rahab', 'c24', 'Paradiso 9.112 to 126. The story is in Joshua 2 and 6. She is in Saint Matthew\'s list of the ancestors of Christ, and she is praised for her faith in the Letter to the Hebrews. The Fathers of the Church took the red cord in her window for a sign of the blood of Christ.'],
  florin: ['The cursed flower', 'c24', 'Paradiso 9.127 to 138. The gold florin was first struck in Florence in 1252, and was used all over Europe. It had the lily on one side, and Saint John the Baptist on the other. The Decretals are the book of Church law. He is saying that they read what will win them a case.'],
  sun: ['The clock', 'c25', 'Paradiso 10.139 to 146. It is one of the first mechanical clocks in literature, and tin tin is what Dante says. Each of the wise in the circle is there with somebody whom he wouldn\'t have expected.'],
  boethius: ['Boethius', 'c25', 'Paradiso 10.121 to 129. He was a Roman senator, and was put to death at Pavia in about 524. While he was waiting he wrote The Consolation of Philosophy, in which she comes to see him as a lady. Dante says that he read it when he had lost Beatrice. Boethius is buried in San Pietro in Ciel d\'Oro, in the same church as Saint Augustine, and is honoured there as a saint.'],
  siger: ['Siger of Brabant', 'c25', 'He taught at Paris, and held that philosophy may reach conclusions that faith denies. Aquinas wrote On the Unity of the Intellect against him in 1270. He was murdered by his secretary, at Orvieto, in the 1280s. The other lights in the ring are Albert, Gratian, Peter Lombard, Solomon, Dionysius, Orosius, Boethius, Isidore, Bede and Richard of Saint-Victor.'],
  francis: ['Francis', 'c25', 'Paradiso 11.43 to 117. The marriage to Lady Poverty comes from early Franciscan writings. He gave his clothes back to his father in front of the bishop, in 1206. The "first husband" is Christ, and eleven hundred years and more is the time between them.'],
  stigmata: ['The last seal', 'c25', 'In September 1224, on Mount La Verna, Francis received the wounds of Christ in his hands, feet and side. He died on 3 October 1226, at the Portiuncula, asking to be laid naked on the ground.'],
  dominic: ['Two and two', 'c25', 'It was the custom, and in places it still is, for a Franciscan to preach on the feast of Saint Dominic, and a Dominican on the feast of Saint Francis. Bonaventure was General of the Franciscans, and had to deal with the friars who followed the prophecies of Joachim of Fiore. Some of Joachim\'s teaching had been condemned in 1215, though he himself hadn\'t been.'],
  joachim: ['Joachim', 'c25', 'Paradiso 12.139 to 141. Joachim of Fiore, who died in 1202, taught that there would be three ages of the world, of the Father, of the Son and of the Spirit. A book of drawings that goes back to him shows the Trinity as three circles in three colours. Dante may have seen it.'],
  judge: ['The thorn and the rose', 'c25', 'Paradiso 13.112 to 142. Bertha and Martin are any two people at all. Everything that he says has happened in the poem already. Guido da Montefeltro was a friar when he died, and was lost at the last minute. His son Buonconte was a soldier with his throat cut, and was saved by one tear.'],
  mamas: ['Mamas', 'c25', 'Paradiso 14.61 to 66. The word is mamme, a child\'s word. Solomon is explaining the resurrection of the body. Aquinas writes, "My soul is not I" (on 1 Corinthians 15).'],
  rhyme: ['Christ', 'c26', 'Paradiso 14.104 to 108. Dante never rhymes the name of Christ with any other word. Whenever it comes at the end of a line, it is rhymed with itself, three times.'],
  anchises: ['My blood', 'c26', 'Paradiso 15.25 to 30. In the sixth book of the Aeneid, the father of Aeneas runs to meet him among the dead, and shows him what will come of his family. The two words "my blood" are there as well. At the start Dante had said that he was neither Aeneas nor Paul, and here he is greeted as both of them.'],
  cacciaguida: ['Cacciaguida', 'c26', 'He is mentioned in one document, of 1189, as the father of two sons. Everything else is from the poem. He says that he was knighted by the Emperor Conrad III, and died in the Second Crusade, in about 1147. His Latin echoes what Anchises says to Aeneas.'],
  oldflorence: ['The old city', 'c26', 'Paradiso 15.97 to 129. It is a description of a town of perhaps twenty thousand people, a century and a half before Dante\'s time. Historians don\'t altogether believe in it. The Badia, the abbey whose bells rang the hours, stood by Dante\'s house, and still does.'],
  voi: ['Sir', 'c26', 'Paradiso 16.10 to 15. The Romans were supposed to have been the first to say "voi", as if to several people, to Julius Caesar. The cough is out of the story of Lancelot. A lady coughs when she sees Queen Guinevere giving herself away. It\'s the same book that Francesca was reading.'],
  buondelmonte: ['The wedding', 'c26', 'Paradiso 16.136 to 147. Buondelmonte was engaged to a girl of the Amidei, and left her for another. On Easter morning in 1216 her family killed him, by the old bridge. The chronicles say that the Guelphs and the Ghibellines in Florence began with that. Mosca, in the ninth ditch, is the one who said that it had better be done properly.'],
  bread: ['Salt', 'c26', 'Tuscan bread is made without salt, and it was probably so in his day. "Salt" may also mean "bitter". It is the plainest account of living on other people\'s kindness that there is.'],
  exile: ['Exile', 'c26', 'He was away on an embassy when the Black Guelfs took the city, in November 1301. He never went back. For a while he plotted with the other exiles, and then he broke with them. He stayed at Verona, in the Lunigiana, perhaps at Paris, at Verona again, and lastly at Ravenna. The palaces and the stairs are real.'],
  cangrande: ['The great Lombard', 'c26', 'Paradiso 17.70 to 93. He is one of the della Scala family, who were lords of Verona, probably Bartolomeo. The boy is his brother, Can Grande, who was born in 1291. A letter that offers him the Paradiso has come down under Dante\'s name, and scholars still argue about whether he wrote it.'],
  scratch: ['"Where it itches"', 'c26', 'Paradiso 17.129: e lascia pur grattar dov\' è la rogna. Rogna is scabies. The advice is to tell the truth about powerful people while eating their bread. Dante follows it, and puts the aunt of his host in the second circle of Hell.'],
  eagle: ['The eagle', 'c27', 'The words are the first verse of the Book of Wisdom. The last letter, M, is for monarchia, and turns into the bird of the Empire. It speaks in the singular, because justice is one.'],
  indus: ['The man by the Indus', 'c27', 'Paradiso 19.67 to 111. It is the question that Limbo raises, and Dante says that it has made him hungry for a long time. The eagle doesn\'t give the answer that he expects. The Second Vatican Council teaches that people who don\'t know the Gospel through no fault of their own, and who seek God with a sincere heart, and try by grace to do his will as they know it, may be saved (Lumen Gentium 16).'],
  trajan2: ['Trajan in Heaven', 'c27', 'Paradiso 20.43 to 48 and 106 to 117. The story was that Pope Gregory the Great saw the Emperor\'s justice carved in stone, and wept for him, and prayed until he was brought back to life for long enough to believe. Saint Thomas Aquinas takes it seriously enough to explain how it could be.'],
  ripheus: ['Ripheus', 'c27', 'Aeneid II.426 to 428. He is the most just of the Trojans, and dies, dis aliter visum, "the gods saw it otherwise." Dante says that God opened his eyes to the redemption that was to come, a thousand years before there was baptism. The other pagan in the eyebrow is the Emperor Trajan. Virgil has been left in Limbo, and a man whom he made up in passing is in Heaven.'],
  ladder: ['Jacob\'s ladder', 'c28', 'Paradiso 21.25 to 42. Jacob saw it at Bethel, with the angels going up and down (Genesis 28:12). In his Rule Saint Benedict says that it stands for our life here, and that you go up it by getting humbler, and gives twelve steps.'],
  damian: ['Peter Damian', 'c28', 'Paradiso 21.43 to 135. He lived from 1007 to 1072, and was prior of the hermitage of Fonte Avellana, under Monte Catria. He was made a cardinal against his will. He used to sign himself Peter the Sinner. The monks there say that Dante stayed with them. There\'s no proof, but he does describe it as if he had.'],
  cry: ['The shout', 'c28', 'Paradiso 21.139 to 22.18. They are calling for justice on corrupt churchmen, and he is told that he will see it before he dies. The sword from above, Beatrice says, only seems late or early to the people who are waiting for it.'],
  benedict: ['Benedict', 'c28', 'He founded Monte Cassino in about 529, on the site of a temple of Apollo. Dante\'s request to see his face is the only one of its kind in Heaven. It is answered in the Rose, where he is pointed out, near Francis and Augustine. The organ piece that is playing is by Anton Bruckner, who was the organist of an abbey, and is buried under its organ.'],
  floor: ['The threshing floor', 'c28', 'Paradiso 22.151. The word is aiuola, a little patch of ground. Cicero\'s Scipio looked down in the same way in a dream. Dante is standing in the Twins, where the Sun was when he was born.'],
  rosary: ['Morning and evening', 'c29', 'Paradiso 23.88 to 90. The flower is the rose, and the name is Mary. It is one of the few places where he tells us how he prays himself. The torch that comes down is usually taken to be the angel Gabriel.'],
  regina: ['Regina caeli', 'c29', 'It is an anthem to Mary for Eastertide: "Queen of Heaven, rejoice, alleluia." The music that is playing is a setting of it by Palestrina. Dante says that the sweetness of it has never left him (Paradiso 23.129).'],
  exam: ['The examination', 'c29', 'Paradiso 24 to 26. It is conducted like a bachelor\'s examination at a medieval university. The gold answers are the ones that he gives. The definition of faith is from Hebrews 11:1, the definition of hope is from Peter Lombard, and the argument about the conversion of the world is in Augustine (The City of God XXII.5).'],
  font: ['The font', 'c29', 'Paradiso 25.1 to 12. He was baptised in the Baptistery of Florence, his "lovely Saint John\'s". He never went back, and he was never crowned there. In 1319 a scholar at Bologna offered to have him crowned if he would write in Latin. He answered that he would wait for the banks of the Arno.'],
  james: ['Saint James', 'c29', 'Paradiso 25.13 to 78. His tomb is at Compostela, in Galicia, and it was the great pilgrimage of the time, after Rome and Jerusalem. Christ took Peter, James and John up the mountain with him, and into the garden, and here they stand for faith, hope and charity.'],
  john: ['Saint John', 'c29', 'The legend that John was taken up to Heaven with his body comes from John 21:22 to 23. He denies it: only Christ and Mary have both robes. Beatrice\'s eyes give Dante his sight back, as the hand of Ananias did for Saint Paul (26.10 to 12).'],
  adam: ['Adam', 'c30', 'Paradiso 26.82 to 142. He says that he was made 6,498 years before 1300, and that he was in Eden for something over six hours. In an earlier book Dante had written that Adam spoke Hebrew. Here he has changed his mind.'],
  myplace: ['"My place, my place"', 'c30', 'Paradiso 27.22 to 27. Boniface was the lawful pope, and Dante knew it. That is why the place is empty only "in the sight of the Son of God." The repetition is like Jeremiah 7:4, "the temple of the Lord, the temple of the Lord, the temple of the Lord."'],
  snow: ['Snow going up', 'c30', 'Paradiso 27.67 to 72. The sun is in the Goat, Capricorn, from the end of December, when it snows. They had all come down from the highest heaven only to meet him, and now they\'re going home.'],
  mobile: ['The ninth heaven', 'c30', 'Paradiso 27.97 to 120. It is the last of the skies, and it carries all the others round with it once a day. Nothing is outside it except God, so it isn\'t in any place. It goes so fast because it wants so much to be near him.'],
  point: ['The point', 'c31', 'Paradiso 28.16 to 78. In the world of the senses the biggest sphere, furthest from the earth, moves the fastest. Here it is the smallest, nearest to the point. The two pictures are of the same thing, turned inside out. Mathematicians have remarked that it is a fair description of a sphere in four dimensions.'],
  angels: ['Nine choirs', 'c31', 'Paradiso 28.88 to 129. The names are in Scripture. The order is from a book called The Celestial Hierarchy, which was written in about the year 500. Everybody believed that its author was the Dionysius whom Saint Paul converted at Athens (Acts 17:34), and that Paul had told him what he saw.'],
  gregory: ['Gregory laughs', 'c31', 'Paradiso 28.133 to 135. Pope Gregory the Great had put some of the choirs in a different order. So had Dante, in the Convivio, about fifteen years before. That Gregory opened his eyes, and saw, and laughed, isn\'t in any source. It\'s one of the kindest things in the poem.'],
  creation: ['Why he made anything', 'c31', 'Paradiso 29.10 to 45. God didn\'t need the world. He made it so that there would be something else that could say "I am." Dante says that the angels were made in the same instant as everything else, and that Saint Jerome, who thought that they came long before, can be put right out of Scripture.'],
  preachers: ['Funny sermons', 'c31', 'Paradiso 29.85 to 126. The friars of Saint Anthony were allowed to let their pigs run about the streets, and people fed them. Here the pigs get fat on money that was paid for pardons that nobody had the right to give. The last thing that Beatrice explains to him in Heaven is that the Gospel has gone quiet.'],
  empyrean: ['The tenth heaven', 'c31', 'Paradiso 30.38 to 60. It isn\'t a sphere, and it isn\'t in space. It is light, and the light is made of understanding, and love, and joy, each of them out of the one before. Everybody whom he has met on the way up really lives here.'],
  rose: ['The Rose', 'c32', 'Paradiso 30.61 to 32. The river is from Apocalypse 22:1 and Daniel 7:10. It is time, and when he has drunk from it, it turns into a circle, which is eternity. One half of the Rose is for those who believed in Christ before he came, and the other half for those who came after.'],
  henry: ['The empty chair', 'c32', 'Henry VII of Luxembourg came down into Italy in 1310 to be crowned, and to make peace, and died at Buonconvento on 24 August 1313. Dante had staked all his hopes on him. In 1300 it can still be a prophecy.'],
  florence: ['From Florence', 'c32', 'Paradiso 31.39. The other two pairs are the human and the divine, and time and eternity. He has kept the joke for the thirty-first canto of Paradise, and it is still about Florence.'],
  farewell: ['The farewell', 'c32', 'Paradiso 31.79 to 93. For the first time he calls her tu, "you" as one says it to a friend, or in prayer. She smiles, and turns away. C. S. Lewis ends A Grief Observed with the last of these lines, in Italian.'],
  bernard: ['Saint Bernard', 'c32', 'The abbot of Clairvaux, 1090 to 1153, wrote so well about Mary that a good many other people\'s sermons about her were put down to him. He sends Dante\'s prayer on, as he sends everybody\'s, through her.'],
  veronica: ['The Veronica', 'c32', 'Paradiso 31.103 to 111. It was a cloth with the face of Christ on it, that was kept in Saint Peter\'s, and shown to pilgrims in the Jubilee of 1300. So the man from Croatia was in Rome in the same year that Dante was in Heaven. He asks the most natural question in the world, and the poem has two cantos left.'],
  children: ['The children', 'c32', 'Paradiso 32.40 to 84. Bernard says that since Christ came only the children who were baptised are here, and that the others are held back below. That was the common teaching then. The Catechism says now that the Church can only entrust those children to the mercy of God, and that there is good reason to hope (1261).'],
  gabriel: ['Gabriel', 'c32', 'Paradiso 32.94 to 114. It is the last meeting with an angel in the poem. It is still the moment of the Annunciation, and he\'s still saying the first words of the Hail Mary, and all Heaven is answering.'],
  virgin: ['"Virgin mother"', 'c33', 'Paradiso 33.1 to 39. Part of it is used as a hymn in the Italian Liturgy of the Hours. The music that is playing is from a Mass that Palestrina made out of a motet called O Virgo simul et Mater, which begins with nearly the same words. Nothing in the prayer is ornament. It says who she is, and then it asks for one thing.'],
  book: ['What was lost', 'c33', 'The poem now says three times in fifty lines that he has forgotten it. He has kept only the sweetness. It is a good description of prayer.'],
  volume: ['One volume', 'c33', 'Paradiso 33.85 to 87. Volume, legato con amore: "bound by love in one volume, what is scattered in leaves through the universe." Squaderna is a bookbinder\'s word, for loose gatherings of four sheets. Everything that he has seen turns out to be pages of the same book.'],
  argo: ['The shadow of the Argo', 'c33', 'Paradiso 33.94 to 96. The Argo was the first ship, and Jason sailed in her to fetch the golden fleece. It was reckoned to have been in 1223 BC, which is twenty-five centuries before. Neptune looks up from the bottom of the sea, and sees something go across his ceiling. That is what it was like to see God.'],
  circles: ['Three circles', 'c33', 'Paradiso 33.115 to 132. The Son is "reflected" from the Father, light from light, and the Spirit is breathed from both. In the second one there is a human face. He wants to know how the image fits the circle: how God can be a man.'],
  end: ['The end', 'c33', 'He isn\'t told how it fits. He is moved by it. The last lines have a wheel in them, turning evenly, and it is his own desire and will. The line in gold is Dante\'s Italian. If you want to try it aloud: la-MOR ke MO-ve il SO-le e LAL-tre STEL-le.'],
  asked: ['The people who asked', 'epi', 'Everybody on the list really asks, in the poem, to be remembered, or prayed for, or spoken for. The exceptions are Cacciaguida and Peter, who tell him to say everything, and Virgil, who asks for nothing. To have them on a list is this game\'s idea.'],
  death: ['Ravenna', 'epi', 'He went to Venice as an envoy for Guido Novello in the summer of 1321, and caught malaria on the way back. Guido gave him a poet\'s funeral, and spoke at it himself. He meant to build him a great tomb, and was driven out of the city before he could.'],
  lost: ['The last thirteen cantos', 'epi', 'Boccaccio tells it in his Life of Dante, and had it from Piero Giardino of Ravenna, who was the friend whom Jacopo woke. Nobody can check it. The words of the dream are Boccaccio\'s, slightly shortened. Both of the sons went on to write commentaries on the poem.'],
  lamp: ['The bones', 'epi', 'The friars hid them before 1519. In 1677 a Franciscan called Antonio Santi put them in the box, with a note. It was found on 27 May 1865, during repairs for the six hundredth birthday. The lamp has burned with Tuscan oil since 1908. The vote in 2008 was nineteen to five.'],
  sister: ['Sister Beatrice', 'epi', 'The payment was in an account book of 1350, of the company of Orsanmichele, which was seen by scholars and has since been lost. That Sister Beatrice was the same person as Antonia, who is named in other documents, is generally accepted, and isn\'t proved. We don\'t know when she took the veil, or who chose the name.'],
};
