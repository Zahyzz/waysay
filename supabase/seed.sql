-- WaYaSay Seed Data: 30 Jamaican Patois Challenges
-- Starting from 2026-03-13

INSERT INTO challenges (date, phrase, phonetic, difficulty, dialect, correct_meaning, wrong_options, cultural_context, example_sentence) VALUES

-- Day 1
('2026-03-13', 'Wah gwaan', 'wah gwaan', 'easy', 'jamaican',
 'What is going on? A casual greeting.',
 ARRAY['I am leaving now', 'That food is delicious', 'I do not understand you'],
 'The most iconic Jamaican greeting. Derived from "What is going on?" it is used universally across Jamaica as a casual hello. You will hear it from Kingston to Montego Bay, from elders to youth.',
 'Mi buck up mi bredrin and say "Wah gwaan, everything criss?"'),

-- Day 2
('2026-03-14', 'Mi deh yah', 'mee deh yah', 'easy', 'jamaican',
 'I am here. I am doing fine.',
 ARRAY['I am hungry', 'I want to go home', 'I am feeling sick'],
 'The standard response to "Wah gwaan." It literally means "I am here" but carries the deeper meaning of "I am alive, I am present, I am okay." It reflects a Jamaican philosophy of resilience and gratitude.',
 'Him ask mi how mi doing, mi tell him "Mi deh yah, just a hold a meditation."'),

-- Day 3
('2026-03-15', 'Nyam', 'nyam', 'easy', 'jamaican',
 'To eat food.',
 ARRAY['To sleep deeply', 'To dance wildly', 'To run quickly'],
 'One of the most widely used Patois words. "Nyam" comes from West African languages, specifically Wolof. It has survived centuries and is used across the Caribbean. You will find cognates in many African diaspora communities.',
 'Come mek wi nyam some curry goat before it done.'),

-- Day 4
('2026-03-16', 'Likkle more', 'likl mohr', 'easy', 'jamaican',
 'See you later. Goodbye for now.',
 ARRAY['Give me a little more food', 'You need to try harder', 'Wait a small moment'],
 'A warm Jamaican farewell that literally translates to "a little more" — meaning "in a little more time, we will meet again." It carries an optimism that parting is temporary.',
 'Aight mi a go now, likkle more, seen?'),

-- Day 5
('2026-03-17', 'Irie', 'eye-ree', 'easy', 'jamaican',
 'Everything is good. A state of peace and contentment.',
 ARRAY['Feeling angry and frustrated', 'Being very tired', 'A type of Jamaican fruit'],
 'Deeply connected to Rastafari culture, "irie" describes a positive, peaceful vibration. It became globally known through reggae music. Bob Marley and other artists helped spread this word worldwide.',
 'Di vibes irie tonight, just good music and good people.'),

-- Day 6
('2026-03-18', 'Bomboclaat', 'bom-bo-claat', 'medium', 'jamaican',
 'A strong Jamaican exclamation expressing shock or frustration.',
 ARRAY['A type of traditional bread', 'A friendly greeting to elders', 'A Jamaican board game'],
 'One of the strongest expletives in Jamaican Patois. The word has complex historical origins tied to cloth and the body. In recent years it went viral on social media as a reaction meme, though many Jamaicans noted the cultural context was lost.',
 'Him crash di car and all mi could say was "Bomboclaat!"'),

-- Day 7
('2026-03-19', 'Dutty', 'duh-tee', 'easy', 'jamaican',
 'Dirty, filthy, or sometimes used to mean impressive.',
 ARRAY['Pretty and clean', 'Expensive and rare', 'Quiet and shy'],
 'Literally means dirty, but in dancehall culture it flipped to also mean raw, gritty, and impressive. "Dutty wine" is a famous dance move. The word shows how Jamaican language reclaims and transforms English words.',
 'Look how dutty yuh shoes dem stay, go clean dem up.'),

-- Day 8
('2026-03-20', 'Bashment', 'bash-ment', 'easy', 'jamaican',
 'A big party or dance event.',
 ARRAY['A punishment from your parents', 'A quiet prayer gathering', 'A serious business meeting'],
 'From "bash" meaning a party, with the Jamaican suffix "-ment." Bashment also became a genre name for uptempo dancehall music popular in the 2000s. Any big event with music, dancing, and vibes qualifies.',
 'Di bashment last night was wild, music neva stop till sunrise.'),

-- Day 9
('2026-03-21', 'Pickney', 'pik-nee', 'easy', 'jamaican',
 'A child or children.',
 ARRAY['A small garden', 'A kitchen tool', 'A type of fish'],
 'Derived from the Portuguese word "pequeno" meaning small. This word arrived in Jamaica through the history of Portuguese-speaking traders and colonizers in the Caribbean. It is used with warmth and affection across all Caribbean nations.',
 'Di pickney dem a play inna di yard after school.'),

-- Day 10
('2026-03-22', 'Galang', 'gah-lang', 'medium', 'jamaican',
 'Go along, go away, or carry on.',
 ARRAY['Come closer to me', 'Sit down and rest', 'Sing a song together'],
 'A contraction of "go along." It can be dismissive ("galang from yah!") or encouraging ("galang and do yuh ting"). The tone completely changes the meaning, which is a key feature of Patois communication.',
 'Galang go do yuh homework before yuh madda come home.'),

-- Day 11
('2026-03-23', 'Bredrin', 'bred-rin', 'easy', 'jamaican',
 'A close male friend, brother figure.',
 ARRAY['A type of Jamaican bread', 'Your biological sister', 'An enemy or rival'],
 'From "brethren," this word emphasizes the deep bonds of friendship in Jamaican culture. Your bredrin is more than a friend — he is someone you trust with your life. The Rastafari movement reinforced this usage.',
 'Mi and mi bredrin grow up together from primary school days.'),

-- Day 12
('2026-03-24', 'Facety', 'fay-stee', 'medium', 'jamaican',
 'Being rude, disrespectful, or having too much attitude.',
 ARRAY['Being very generous', 'Looking attractive today', 'Feeling extremely happy'],
 'From "feisty" but with a distinctly Jamaican twist. When your grandmother calls you facety, you have crossed a line. It describes someone who is being forward, rude, or presumptuous. Often directed at children who talk back to adults.',
 'Nuh come facety wid mi, mi is yuh elder.'),

-- Day 13
('2026-03-25', 'Fenke-fenke', 'fen-keh fen-keh', 'hard', 'jamaican',
 'Weak, flimsy, or of poor quality.',
 ARRAY['Very strong and sturdy', 'Brightly colored', 'Extremely spicy food'],
 'A reduplication word (common in West African-influenced Creoles) that emphasizes weakness or flimsiness. Used to describe anything from a poorly built structure to someone who is physically weak or unreliable. The repetition adds emphasis.',
 'Dat chair fenke-fenke, nuh sit down pon it or it ago bruk.'),

-- Day 14
('2026-03-26', 'Criss', 'kriss', 'medium', 'jamaican',
 'Looking good, stylish, or in excellent condition.',
 ARRAY['Feeling very cold', 'Being extremely angry', 'Completely broken down'],
 'Possibly derived from "crisp." When something is criss, it is clean, sharp, and impressive. Used for people, outfits, cars, or anything that looks top-notch. A high compliment in Jamaican culture.',
 'Yow, yuh new kicks dem criss! Where yuh get dem?'),

-- Day 15
('2026-03-27', 'Duppy', 'duh-pee', 'medium', 'jamaican',
 'A ghost or evil spirit.',
 ARRAY['A cute puppy dog', 'A traditional dessert', 'A type of dance move'],
 'Rooted in West African spiritual beliefs, duppies are taken seriously in Jamaican folk culture. "Duppy stories" are told to children at night. "Duppy know who fi frighten" is a famous proverb meaning bullies only pick on those they think are weak.',
 'Mi nah walk through dat cemetery at night, too much duppy deh bout.'),

-- Day 16
('2026-03-28', 'Boonoonoonoos', 'boo-noo-noo-noos', 'hard', 'jamaican',
 'A term of endearment meaning beautiful, wonderful, or precious.',
 ARRAY['An ugly or frightening thing', 'A large cooking pot', 'A dangerous situation'],
 'One of the most playful and affectionate words in Patois. The length of the word itself feels like a warm embrace. It is used for babies, loved ones, or anything that fills you with delight. Miss Lou (Louise Bennett-Coverley) famously used this word.',
 'Come here mi boonoonoonoos, mek mi give yuh a big hug.'),

-- Day 17
('2026-03-29', 'Tun up', 'tun up', 'easy', 'jamaican',
 'Turn up the energy. Something exciting or lit.',
 ARRAY['Turn down the music', 'Fall asleep quickly', 'Feeling depressed'],
 'From "turn up" — to increase volume or intensity. In dancehall culture, when the DJ says "tun up," the crowd goes wild. It evolved into an adjective: "di party tun up" means the party was amazing.',
 'Selector tun up di music, a vibes time now!'),

-- Day 18
('2026-03-30', 'Labrish', 'lah-brish', 'medium', 'jamaican',
 'Gossip or idle chatter.',
 ARRAY['Hard physical labor', 'A traditional song', 'Cooking instructions'],
 'Every culture has a word for gossip, and Jamaica has labrish. Often associated with "under di mango tree" culture where neighbors gather and share news. Miss Lou elevated labrish to an art form in her poetry and performances.',
 'All dem a do a labrish bout people business from morning.'),

-- Day 19
('2026-03-31', 'Cho!', 'cho', 'medium', 'jamaican',
 'An exclamation of annoyance, dismissal, or frustration.',
 ARRAY['A word meaning hello', 'A request for food', 'An expression of agreement'],
 'A versatile Jamaican interjection. "Cho!" can express everything from mild annoyance to deep frustration. It is often accompanied by a teeth-sucking sound (steups). The word is short but packs enormous emotional range.',
 'Cho! Mi forget mi phone a yard again.'),

-- Day 20
('2026-04-01', 'Yard', 'yahd', 'easy', 'jamaican',
 'Home, or Jamaica itself.',
 ARRAY['A unit of measurement', 'A type of vehicle', 'A garden tool'],
 'In Jamaica, "yard" means your home, your property, your base. But for Jamaicans abroad, "yard" means Jamaica itself. "Mi deh a yard" could mean at home or in Jamaica. "Yaad man" is someone from Jamaica. The word carries deep feelings of belonging.',
 'Mi nuh inna no argument, mi a go back a mi yard.'),

-- Day 21
('2026-04-02', 'Bandulu', 'ban-doo-loo', 'hard', 'jamaican',
 'A scam, hustle, or something obtained by trickery.',
 ARRAY['A type of bandage', 'A musical instrument', 'A religious ceremony'],
 'When something is bandulu, it is fake, counterfeit, or obtained through deception. "Bandulu business" refers to shady dealings. The word is used both seriously and humorously, depending on context.',
 'Dat watch look nice but it a bandulu, him get it fi cheap.'),

-- Day 22
('2026-04-03', 'Jook', 'jook', 'medium', 'jamaican',
 'To poke, stab, or prick something.',
 ARRAY['To sing a melody', 'To cook rice', 'To fall asleep'],
 'A versatile word with West African roots. "Jook" can mean a physical poke, but also has extended meanings in dancehall culture. "Jook mi" in a dance context has suggestive undertones. A "jook" can also refer to a prickle or thorn.',
 'Careful wid dat pin, yuh ago jook somebody.'),

-- Day 23
('2026-04-04', 'Tallawah', 'tal-ah-wah', 'hard', 'jamaican',
 'Strong, fearless, and resilient despite small size.',
 ARRAY['Very tall in height', 'Extremely wealthy', 'Feeling lazy and tired'],
 'Jamaica motto is "Out of many, one people" but the spirit is "we likkle but we tallawah." This word from the Maroons (escaped enslaved Africans who fought the British) captures Jamaican resilience. Small island, massive cultural impact.',
 'Jamaica likkle but wi tallawah, nuh underestimate wi.'),

-- Day 24
('2026-04-05', 'Mash up', 'mash up', 'easy', 'jamaican',
 'To break, destroy, or to dominate completely.',
 ARRAY['To cook mashed potatoes', 'To whisper quietly', 'To paint a picture'],
 'Dual meaning: it can mean to destroy something ("yuh mash up mi phone") or to absolutely kill it in a performance ("she mash up di stage"). Context determines whether it is destruction or domination.',
 'Di performer mash up di stage last night, crowd go crazy.'),

-- Day 25
('2026-04-06', 'Ting', 'ting', 'easy', 'jamaican',
 'Thing. Also used to refer to a situation or a romantic interest.',
 ARRAY['A bell sound', 'A type of drink only', 'A formal meeting'],
 'Yes it means "thing" but it is so much more. "A wah di ting?" means what is the situation. "She a mi ting" means romantic interest. "Ting and ting" means miscellaneous stuff. One tiny word, infinite uses in Patois.',
 'Yow, a wah di ting wid yuh and har? Unnu still a talk?'),

-- Day 26
('2026-04-07', 'Stoosh', 'stoosh', 'medium', 'jamaican',
 'Stuck up, acting high-class, or pretentious.',
 ARRAY['Very poor and humble', 'Being extremely clumsy', 'Feeling very hungry'],
 'When someone acts like they are better than everyone else, they are stoosh. It describes uppity behavior, someone who has forgotten their roots or puts on airs. Not always negative — can be playful teasing.',
 'Since she move to uptown, she get real stoosh and nah talk to nobody.'),

-- Day 27
('2026-04-08', 'Pree', 'pree', 'medium', 'jamaican',
 'To observe, watch closely, or think about something.',
 ARRAY['To pray in church', 'To cook a meal', 'To clean the house'],
 'A relatively modern Patois word that went international through Toronto slang and UK culture. "Pree" means to study something carefully, observe without interfering, or to deeply consider. "Pree dat" means look at that or consider that.',
 'Pree di ting before yuh make yuh decision, nuh rush.'),

-- Day 28
('2026-04-09', 'Waah', 'waah', 'medium', 'jamaican',
 'Want to, or want.',
 ARRAY['A sound of crying', 'Water in Patois', 'A type of drum'],
 'A contraction of "want to" that is fundamental to Patois sentence construction. "Mi waah" means "I want to." It shows how Patois creates efficient, rhythmic speech by contracting English phrases into punchy syllables.',
 'Mi waah go beach today but rain a fall.'),

-- Day 29
('2026-04-10', 'Leggo beast', 'leh-go beest', 'hard', 'jamaican',
 'Someone wild, unruly, or behaving without restraint.',
 ARRAY['A pet that escaped', 'A vegetarian meal', 'A type of reggae song'],
 'Literally "let go beast" — an animal released from its leash. Used to describe someone acting wild, untamed, with no manners or home training. Often used humorously but can be a sharp insult depending on tone.',
 'After two drinks she turn leggo beast pon di dance floor.'),

-- Day 30
('2026-04-11', 'Ackee and saltfish', 'ak-ee and salt-fish', 'easy', 'jamaican',
 'Jamaica national dish, a breakfast staple.',
 ARRAY['A popular Jamaican dance move', 'A type of Jamaican music genre', 'A card game played in Jamaica'],
 'Ackee (brought from West Africa) and salted codfish (from the Atlantic trade) combined to create Jamaica most beloved dish. Ackee is technically a fruit that must be properly prepared — unripe ackee is toxic. Every Jamaican has strong opinions about who makes it best.',
 'Sunday morning nah right without ackee and saltfish wid some fried dumpling.');
