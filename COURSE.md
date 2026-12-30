# Lesson plan

Course 1 (lessons 1-16) in full, course 2 (lessons 17-32) in outline. Together about 500 words, CEFR A1.
`npm run plan` prints it with the Thai sentences. The tests check that no sentence uses a word before its lesson, and that words come back.

How to read it: a word is its permanent ID, then the Thai, then the meaning. `where:2` means the second spelling of a word.
Main words belong to the topic. Borrowed words come from other topics and make real sentences possible.
Sentences leave out the polite endings, the lessons add them. `i-m` is what a man says; the lessons also have it the way a woman says it.
- `-` a sentence of the lesson.
- `Dialog:` the setting of the dialog that ends the lesson. `>` the partner's line, `<` the learner's line. It is heard first, then the learner plays their part, as Tom or as Mali.
- `?` a question about the dialog, asked after it was heard, and its short answer. Tom stands for the part the learner chose, Tom or Mali. `!` a question about the learner's own life. Both are tried in one lesson first.
- `Tiles:` words without a clear picture, with the exact text on their tile. Everything else is drawn. Words without an English word get a symbol: polite endings, question, softly.
- `Confusable:` words that sound or mean nearly the same. Within a lesson they don't come new in the same part. In brackets: a word of this lesson and the older or later one it is mixed up with, with its lesson; they are never offered together before both are known well. See `METHOD.md`.
For course 2 (lessons 17 to 32) this file has the outline. The sentences, dialogs and questions are in `tools/lessons/17-20.txt` and so on, the words with their transliteration and what their picture shows in `tools/lessons/words-17-32.txt`.
The plan says which words a lesson has, not how they are divided into parts. That is decided when the lesson is built, by the rule in `METHOD.md`, "How many words in a part".
No word has to be forced into a later lesson: the word memory asks for each one again in the review that opens the next lessons.

## Drawing rules from the review
- Money: baht is one coin; cash is notes next to a crossed-out card; pay is a hand-over; total is several things in one bracket; reduce is a price tag dropping; cheap and expensive are the same thing with two tags; how-much is a shopper pointing at a blank tag.
- Meat is a plate with the animal; cooking is the action (wok, oil, charcoal).
- Sweet is cake, salty is salted fish, sour is lime with a pucker, sugar is a bowl with a spoon.
- Tonight is today's calendar box with a moon; night is a bed with moons counted.
- Leave pulls away from someone waving; arrive is someone being greeted.
- Broken shows a dead phone only. Blue is navy.
- Weekdays are one week strip with the place lit, in the Thai day colours.
- Family is one tree with the person lit.

## Settled points of language
- Two is สอง everywhere, also in phone numbers. Clothes are อันนี้ like everything else. The rainy season is หน้าฝน.
- Everyday spoken forms are recorded, not spelling: ไหม sounds like มั้ย, ฉัน like ชั้น, เขา like เค้า.
- Phrases of two parts (ขอโทษ ไม่เข้าใจ; ไม่ไกล สิบนาที) are recorded with a pause.
- Recordings to measure first: เผ็ดครับ (tone), นี่เพื่อน (heard as มีเพื่อน), ทอม and มะลิ (names).

# Course 1

## 1. Meeting someone
Topic: First contact
Can do: greet, ask a name, say how you are
Main: hello สวัสดี hello, polite-m ครับ polite ending (man), polite-f ค่ะ/คะ polite ending (woman), i-m ผม I (man), i-f ฉัน I (woman), you คุณ you, name ชื่อ name, what อะไร what, who ใคร who, this นี่ this, friend เพื่อน friend, fine สบายดี fine, thanks ขอบคุณ thank you, yes ใช่ that is right, not ไม่ not, question ไหม yes-or-no question
Patterns: X name what; this who; X question; not X
Confusable: i-m i-f; polite-m polite-f; not question
- you name what | What is your name?
- i-m name tom | My name is Tom.
- this who | Who is this?
- you fine question | How are you?
- not yes | No, that's not right.
- this friend i-m | This is my friend.
- friend yes question | A friend, right?
- name lek | His name is Lek.
Dialog: You meet Nok in the street. You know each other already. She asks how you are and who the friend beside you is.
With: nok, a woman you know
> hello you fine question | Hello. How are you?
< fine thanks | I'm fine, thank you.
> this who friend yes question | Who is this? A friend, right?
< yes this friend i-m | Yes, this is my friend.
> name what | What is his name?
< name lek | His name is Lek.
? friend name what | What is the friend called? > name lek
! you name what | What is your name?

## 2. Getting along
Topic: First contact
Can do: survive a chat: say you don't understand, ask for it slowly, answer the questions every visitor gets
Main: sorry ขอโทษ sorry, never-mind ไม่เป็นไร never mind, he-she เขา he or she, speak พูด speak, thai ไทย Thai, english อังกฤษ English, can ได้ can, understand เข้าใจ understand, slowly ช้าๆ slowly, again อีกครั้ง once more, a-little นิดหน่อย a little, like ชอบ like
Borrowed: eat กิน eat, drink ดื่ม drink, spicy เผ็ด spicy, coffee กาแฟ coffee, and-you แล้วคุณล่ะ and you?
Patterns: X can question; not X; X can a-little
Tiles: can=can; again=again; never-mind=never mind; and-you=and you?
Confusable: he-she understand; (a-little: softly 4, less 12)
- speak thai can question | Can you speak Thai?
- speak thai can a-little | I can speak a little Thai.
- sorry | Sorry.
- i-m not understand | I don't understand.
- not can | No, I can't.
- speak slowly can question | Can you speak slowly?
- speak again can question | Can you say it again?
- never-mind | Never mind, that's all right.
- he-she name what | What is his name?
- he-she speak english can | She can speak English.
- eat spicy can question | Can you eat spicy food?
- not like eat spicy | I don't like spicy food.
- you like coffee question | Do you like coffee?
- i-m like and-you | I do. And you?
- i-m not drink coffee | I don't drink coffee.
- friend like eat what | What does your friend like to eat?
Dialog: Lunch with Lek. He asks what you can speak and eat. He talks fast, so you ask him to say it again.
With: lek, a man
> you speak thai can question | Can you speak Thai?
< can a-little | Yes, a little.
> eat spicy can question | Can you eat spicy food?
< sorry speak again can question | Sorry, can you say that again?
> you eat spicy can question | Can you eat spicy food?
< can like eat spicy | Yes, I like spicy food.
? tom speak thai can question | Can Tom speak Thai? > can a-little
? tom like eat spicy question | Does Tom like spicy food? > like
! like coffee question | Do you like coffee?
Note: The other words of this lesson are drawn already.

## 3. Come in, sit down
Topic: Actions and objects
Can do: follow simple requests, ask where something is, say where you come from
Note: The learner's own country, chosen under "About you", is one more word of this lesson (`own.js`). Without a choice it is England.
Main: stand ยืน stand, sit นั่ง sit, walk เดิน walk, stop หยุด stop, come มา come, go ไป go, look ดู look, listen ฟัง listen, here ตรงนี้ here, there ตรงนั้น there, table โต๊ะ table, chair เก้าอี้ chair
Borrowed: where ที่ไหน/ไหน where, be-at อยู่ be somewhere, toilet ห้องน้ำ toilet, water น้ำ water, from จาก from
Patterns: do X (requests); X be-at where; X here can question
Tiles: where=where?; be-at=is at; from=from
Confusable: here there; (where: in 4)
- toilet be-at where | Where is the toilet?
- toilet be-at there | The toilet is over there.
- sit here can question | Can I sit here?
- you come from where:2 | Where do you come from?
- i-m come from english | I come from England.
- go drink coffee | I'm going for a coffee.
- walk slowly | Walk slowly.
- stop here | Stop here.
- look this | Look at this.
- listen again | Listen once more.
- stand there | Stand over there.
- friend sit chair | My friend is sitting on the chair.
- table be-at there | The table is over there.
- drink water question | Would you like some water?
- he-she be-at where | Where is he?
- come here | Come over here.
- go where:2 | Where are you going?
Dialog: You visit Nok at home. She asks you in and offers water. You ask where the toilet is.
With: nok, a woman
> hello come sit here | Hello. Come and sit here.
< thanks | Thank you.
> drink water question | Would you like some water?
< drink toilet be-at where | Yes, I would. Where is the toilet?
> be-at there | It is over there.
< there yes question thanks | Over there, right? Thank you.
? tom drink what | What does Tom drink? > drink water
? tom go where:2 | Where does Tom go? > go toilet
! you come from where:2 | Where do you come from?
Note: Own country: the learner should choose it once from a list; recorded with both voices, used here and in 17. Not built yet: the example answer is England.

## 4. Things at home
Topic: Actions and objects
Can do: ask for things, say where things are and whose they are
Main: pick-up หยิบ pick up, put วาง put down, give ให้ give, open เปิด open, close ปิด close, door ประตู door, window หน้าต่าง window, phone โทรศัพท์ phone, bag กระเป๋า bag, glass แก้ว glass, on บน on, under ใต้ under, in ใน in
Borrowed: ask-for ขอ may I have, have มี have, and กับ and, with, softly หน่อย makes a request friendly, look-for หา look for
Patterns: ask-for X; X be-at on/in/under Y; have X question; X i-m, X you
Tiles: ask-for=may I have; have=have; and=and
Confusable: open close; in on under; (softly: a-little 2)
- ask-for water | May I have some water?
- ask-for water and coffee | May I have water and coffee?
- have water question | Do you have water?
- not have | No, I don't.
- phone you be-at where | Where is your phone?
- phone be-at in bag | The phone is in the bag.
- bag be-at under chair | The bag is under the chair.
- in bag have what | What is in the bag?
- open door | Open the door.
- open window softly | Open the window, please.
- close window | Close the window.
- put on table softly | Put it on the table, please.
- glass be-at on table | The glass is on the table.
- pick-up bag give softly | Pass me the bag, please.
- look-for what | What are you looking for?
- look-for bag | I'm looking for the bag.
- phone i-m be-at where | Where is my phone?
Dialog: Lek can't find his phone. You help him look and find it in his bag under the chair.
With: lek, a man
> phone i-m be-at where | Where is my phone?
< be-at on table question | Is it on the table?
> on table not have | It is not on the table.
< bag you be-at where | Where is your bag?
> bag be-at under chair | The bag is under the chair.
< phone be-at in bag | The phone is in the bag.
? phone be-at where | Where is the phone? > be-at in bag
? bag be-at on table yes question | The bag is on the table, right? > not yes be-at under chair
! in bag you have what | What do you have in your bag?
Note: The word that makes a request friendly has no English word: it gets a symbol.

## 5. Counting
Topic: Numbers and money
Can do: count, order a number of things, give a phone number
Main: zero ศูนย์ 0, one หนึ่ง/เอ็ด 1 (the second form after ten), two สอง 2, three สาม 3, four สี่ 4, five ห้า 5, six หก 6, seven เจ็ด 7, eight แปด 8, nine เก้า 9, ten สิบ 10, how-many กี่ how many
Borrowed: person คน person, bottle ขวด bottle, take เอา take, want, phone-number เบอร์โทร phone number, bye บ๊ายบาย bye (casual)
Patterns: X number unit; how-many unit; take X
Tiles: how-many=how many?; take=I'd like
Confusable: two three; four ten; five nine; how-many (what 1); (five: look-for 4)
- have how-many person | How many people are there?
- four person | Four people.
- have friend ten person | I have ten friends.
- take water one bottle | I'd like one bottle of water.
- take coffee two glass | I'd like two coffees.
- ask-for water three bottle | Three bottles of water, please.
- take how-many bottle | How many bottles would you like?
- ask-for phone-number can question | Can I have your phone number?
- zero eight nine | Zero eight nine.
- bye lek | Bye, Lek.
- five six seven | Five six seven.
- in glass have what | What is in the glass?
- not take thanks | No, thank you.
Dialog: You have friends coming. Nok helps you shop and asks how many people and how many bottles.
With: nok, a woman
> friend come how-many person | How many friends are coming?
< come four person | Four.
> take water how-many bottle | How many bottles of water would you like?
< take five bottle | Five bottles.
> take coffee question | Would you like coffee?
< not take thanks | No, thank you.
? who come | Who is coming? > friend
? tom take what | What does Tom take? > take water
! you have friend person thai how-many person | How many Thai friends do you have?
Note: First part: bottle, how-many and two, so that numbers can be used at once; then person, take and more numbers, three to a part. Zero and phone-number come last. The second form of one is only used from lesson 6.

## 6. How much?
Topic: Numbers and money
Can do: ask a price, bargain, agree a fare
Main: twenty ยี่สิบ 20, hundred ร้อย 100, thousand พัน 1000, baht บาท baht, money เงิน money, how-much เท่าไหร่ how much, expensive แพง expensive, cheap ถูก cheap, reduce ลด lower the price, pay จ่าย pay, total ทั้งหมด altogether
Borrowed: very มาก very, but แต่ but, tuk-tuk ตุ๊กตุ๊ก tuk-tuk, hotel โรงแรม hotel
Patterns: X how-much; X very; go X how-much
Tiles: very=very; but=but
Confusable: twenty two ten; (how-much: how-many 5)
- this how-much | How much is this?
- total how-much | How much is it altogether?
- twenty baht | Twenty baht.
- five ten baht | Fifty baht.
- ten one:2 baht | Eleven baht.
- three ten five baht | Thirty-five baht.
- hundred five ten baht | A hundred and fifty baht.
- two hundred baht | Two hundred baht.
- one thousand baht | One thousand baht.
- expensive very | Very expensive.
- reduce softly can question | Can you lower the price a little?
- cheap very | Very cheap.
- like but expensive | I like it, but it's expensive.
- go hotel how-much | How much to the hotel?
- go hotel hundred baht can question | To the hotel for a hundred baht?
- money be-at in bag | The money is in the bag.
- tuk-tuk be-at where | Where is the tuk-tuk?
- i-m pay | I'll pay.
- hundred twenty baht | A hundred and twenty baht.
Dialog: You show a tuk-tuk driver your hotel on the phone and agree the fare. It is too much at first.
With: a driver, a man
> go where:2 | Where to?
< go hotel how-much | How much to the hotel?
> two hundred baht | Two hundred baht.
< expensive very hundred baht can question | That is very expensive. A hundred baht?
> hundred twenty baht | A hundred and twenty.
< can thanks | All right, thank you.
? tom pay how-much | How much does Tom pay? > hundred twenty baht
? two hundred baht expensive question | Is two hundred baht expensive? > expensive very
! phone you expensive question | Is your phone expensive?
Note: Total is drawn as several things in one bracket.

## 7. Take me there
Topic: Taking rides
Can do: take a taxi, motorbike or songthaew, and get out where you want
Main: taxi แท็กซี่ taxi, songthaew สองแถว songthaew, motorbike มอเตอร์ไซค์ motorbike, airport สนามบิน airport, helmet หมวกกันน็อก helmet, get-on ขึ้น get on, get-off ลง get off, meter มิเตอร์ taxi meter, park จอด stop the car, call เรียก/เรียกว่า call, far ไกล far, fast เร็ว fast, in-front ข้างหน้า in front, ahead, long-time นาน a long time
Borrowed: minute นาที minute, too เกินไป/ไป too much
Patterns: go X how-many minute; X here can question; X too
Tiles: long-time=a long time; too=too
Confusable: get-on get-off; (park: stop 3); (too: go 3); (far: near 10)
- go airport how-much | How much to the airport?
- open meter can question | Can you turn on the meter?
- park here can question | Can you stop here?
- get-off here | I'll get off here.
- park in-front can question | Can you stop up ahead?
- get-on songthaew here | Get on the songthaew here.
- far question | Is it far?
- not far ten minute | Not far, ten minutes.
- go airport long-time question | Does it take long to the airport?
- ask-for helmet | A helmet, please.
- fast too | Too fast!
- tuk-tuk expensive too | The tuk-tuk is too expensive.
- motorbike fast very | Motorbikes are very fast.
- call taxi give softly | Call me a taxi, please.
- go airport how-many minute | How many minutes to the airport?
- taxi be-at where | Where is the taxi?
- slowly softly | A bit slower, please.
Dialog: You show a taxi driver your hotel on the phone. He drives a bit too fast.
With: a driver, a man
> go where:2 | Where to?
< go hotel open meter can question | To the hotel. Can you turn on the meter?
> can hotel not far | Yes. The hotel is not far.
< fast too slowly softly | Too fast. A bit slower, please.
> hotel be-at in-front | The hotel is up ahead.
< park here can question thanks | Can you stop here? Thank you.
? tom go where:2 | Where is Tom going? > go hotel
? hotel far question | Is the hotel far? > not far
! you like sit motorbike question | Do you like riding on a motorbike?

## 8. At the market
Topic: Shopping
Can do: say what you want to buy, choose by colour and size
Main: buy ซื้อ buy, market ตลาด market, shirt เสื้อ shirt, shoes รองเท้า shoes, hat หมวก hat, colour สี colour, red แดง red, white ขาว white, black ดำ black, big ใหญ่ big, small เล็ก small, beautiful สวย beautiful
Borrowed: that นั่น that, this-one อันนี้ this one, that-one อันนั้น that one, want-to อยาก would like to, or หรือ or, language ภาษา language
Patterns: want-to X; have colour X question; X or Y
Tiles: want-to=want to; or=or; that=that; this-one=this one; that-one=that one; language=language
Confusable: this-one that-one that; buy shirt; (this-one: this 1); (colour: four 5)
- want-to buy shirt | I'd like to buy a shirt.
- want-to go market | I'd like to go to the market.
- market be-at where | Where is the market?
- that what | What is that?
- this-one how-much | How much is this one?
- take that-one | I'll take that one.
- have colour red question | Do you have it in red?
- white or black | White or black?
- this-one colour what | What colour is this one?
- hat beautiful very | The hat is very beautiful.
- shoes small very | The shoes are very small.
- shirt big very | The shirt is very big.
- go buy shoes | I'm going to buy shoes.
- take water or coffee | Would you like water or coffee?
- this language thai call:2 what | What is this called in Thai?
Dialog: At the market you look for a shirt. In the end you buy a hat.
With: a seller, a woman
> look-for what | What are you looking for?
< want-to buy shirt have colour white question | I'd like to buy a shirt. Do you have it in white?
> have this-one two hundred baht | Yes. This one is two hundred baht.
< small too hat how-much | It is too small. How much is the hat?
> that-one hundred baht | That one is a hundred baht.
< beautiful very take hat | It is beautiful. I'll take the hat.
? shirt how-much | How much is the shirt? > two hundred baht
? tom buy what | What does Tom buy? > buy hat
! you like colour what | What colour do you like?
Note: อันนี้ is right for everything. Sellers also say ตัวนี้ for clothes; it is not taught.

## 9. Does it fit?
Topic: Shopping
Can do: try something on, ask for another size, change something
Main: try-on ลอง try, size ไซส์ size, trousers กางเกง trousers, fit พอดี it fits, new ใหม่ new, old เก่า old, blue น้ำเงิน blue, green เขียว green, yellow เหลือง yellow, other อื่น other, broken เสีย broken, exchange เปลี่ยน change, exchange, shop ร้าน shop
Borrowed: which-one อันไหน which one, good ดี good, today วันนี้ today, already แล้ว already, than-this กว่านี้ more than this
Patterns: X already; have X other question; which-one X
Tiles: other=other; good=good; which-one=which one?; already=already; than-this=than this
Confusable: blue green; old new; (new: not, question 1); (old: nine 5)
- try-on can question | Can I try it on?
- have size big question | Do you have a big size?
- have colour other question | Do you have another colour?
- trousers colour blue | Blue trousers.
- green or yellow | Green or yellow?
- this-one new question | Is this one new?
- bag old very | The bag is very old.
- phone broken already | The phone is broken.
- exchange can question | Can I exchange it?
- which-one good | Which one is good?
- take which-one | Which one would you like?
- today shop close | The shop is closed today.
- shop open already | The shop is open now.
- buy already | I've bought it.
- have size big than-this question | Do you have a bigger size?
- fit question | Does it fit?
- trousers small too | The trousers are too small.
Dialog: The trousers you bought today are too small. You change them.
With: a shop assistant, a man
> want-to exchange what | What would you like to change?
< exchange trousers small too | These trousers. They are too small.
> have size big than-this try-on question | There is a bigger size. Would you like to try it on?
< try-on have colour blue question | Yes. Do you have it in blue?
> have this-one fit question | We do. Does this one fit?
< fit take this-one | It fits. I'll take this one.
? tom exchange what | What does Tom change? > exchange trousers
? trousers new colour what | What colour are the new trousers? > colour blue
! today you buy what | What have you bought today?

## 10. Left, right, straight on
Topic: Directions and help
Can do: ask the way and follow the answer
Main: left ซ้าย left, right ขวา right, straight ตรงไป straight on, turn เลี้ยว turn, arrive ถึง arrive, go-back กลับ go back, near ใกล้ near, behind ข้างหลัง behind, next-to ข้างๆ next to, road ถนน road, soi ซอย side street, traffic-light ไฟแดง traffic light, lost หลงทาง lost
Borrowed: how ยังไง how, home บ้าน home, temple วัด temple, help ช่วย/ช่วยด้วย help
Patterns: turn X; X be-at next-to Y; arrive X turn Y
Tiles: how=how?
Confusable: left right; next-to behind; (near: far 7); (go-back: and 4)
- temple be-at where | Where is the temple?
- go temple how | How do I get to the temple?
- straight already turn left | Straight on, then turn left.
- arrive traffic-light turn right | Turn right at the traffic light.
- temple be-at next-to hotel | The temple is next to the hotel.
- in-front have traffic-light | There's a traffic light ahead.
- hotel be-at near market | The hotel is near the market.
- toilet be-at behind | The toilet is at the back.
- lost already | I'm lost.
- this road what | Which road is this?
- hotel be-at in soi | The hotel is in the side street.
- go-back hotel | I'm going back to the hotel.
- go-back home how | How do I get home?
- shop be-at next-to temple | The shop is next to the temple.
- temple be-at near question | Is the temple near?
- help:2 | Help!
- help softly lost already | Please help me, I'm lost.
Dialog: You are lost and ask a passer-by the way to the temple.
With: a passer-by, a woman
> go where:2 | Where are you going?
< go temple lost already | To the temple. I'm lost.
> straight arrive traffic-light turn left | Straight on. At the traffic light turn left.
< turn left yes question far question | Left, right? Is it far?
> not far temple be-at next-to market | Not far. The temple is next to the market.
< understand already thanks | I understand. Thank you.
? arrive traffic-light turn left or turn right | Left or right at the traffic light? > turn left
? temple be-at where | Where is the temple? > be-at next-to market
! home you be-at near what | What is your home near to?
Note: Directions belong together here.

## 11. Are you hungry?
Topic: Food
Can do: say what you like to eat, answer "have you eaten yet?"
Main: hungry หิว hungry, rice ข้าว rice, noodles ก๋วยเตี๋ยว noodles, chicken ไก่ chicken, pork หมู pork, fish ปลา fish, shrimp กุ้ง shrimp, beef เนื้อ beef, stir-fried ผัด stir-fried, deep-fried ทอด deep-fried, grilled ย่าง grilled, delicious อร่อย delicious
Borrowed: we เรา we, now ตอนนี้ now, yet หรือยัง yet?, not-yet ยัง not yet, food อาหาร food, each-other กัน each other; let's, after an action
Patterns: X yet; food + way of cooking; go X each-other
Tiles: we=we; now=now; yet=yet?; not-yet=not yet; each-other=let's
Confusable: stir-fried deep-fried grilled; (rice: white 8); (chicken: far 7, near 10)
- hungry question | Are you hungry?
- hungry already | I'm hungry now.
- eat rice yet | Have you eaten yet?
- not-yet | Not yet.
- eat already | I've already eaten.
- now hungry very | I'm very hungry now.
- want-to eat noodles | I'd like to eat noodles.
- go and who | Who are you going with?
- take rice stir-fried shrimp | I'd like shrimp fried rice.
- chicken deep-fried delicious very | The fried chicken is delicious.
- i-m not eat pork | I don't eat pork.
- he-she like eat fish | He likes to eat fish.
- rice and chicken grilled | Rice with grilled chicken.
- chicken grilled delicious | The grilled chicken is delicious.
- you eat beef question | Do you eat beef?
- like food thai question | Do you like Thai food?
- hungry water question | Are you thirsty?
- today eat what good | What shall we eat today?
- we go eat rice each-other | Let's go and eat.
Dialog: You and Nok are hungry. You agree on what to eat.
With: nok, a woman
> eat rice yet | Have you eaten yet?
< not-yet hungry very | Not yet. I'm very hungry.
> want-to eat what | What would you like to eat?
< want-to eat noodles and-you | I'd like noodles. And you?
> want-to eat rice stir-fried shrimp | I'd like shrimp fried rice.
< go eat each-other | Let's go and eat.
? tom eat rice yet | Has Tom eaten yet? > not-yet
? nok want-to eat what | What does Nok want to eat? > rice stir-fried shrimp
! you like eat food thai what | What Thai food do you like?

## 12. Not too spicy
Topic: Food
Can do: say how you want your food, warn about an allergy
Main: sweet หวาน sweet, salty เค็ม salty, sour เปรี้ยว sour, chilli พริก chilli, sugar น้ำตาล sugar, egg ไข่ egg, vegetable ผัก vegetable, fruit ผลไม้ fruit, banana กล้วย banana, full อิ่ม full, allergic แพ้ allergic, peanut ถั่วลิสง peanut, put-in ใส่ put in, less น้อย little, not much, kilo กิโล/กิโลละ kilo
Borrowed: morning ตอนเช้า in the morning
Patterns: not put-in X; X less; allergic X
Tiles: less=not much
Confusable: sweet sour salty; (egg: chicken 11); (less: a-little 2, softly 4); (vegetable: stir-fried 11)
- not put-in chilli | No chilli, please.
- put-in sugar a-little | Just a little sugar.
- put-in egg question | Would you like egg in it?
- spicy less | Not too spicy, please.
- sweet less | Less sweet, please.
- stir-fried vegetable not spicy | Stir-fried vegetables, not spicy.
- spicy too | Too spicy.
- expensive too:2 | Too expensive.
- shoes big too | The shoes are too big.
- salty very | Very salty.
- i-m allergic peanut | I'm allergic to peanuts.
- allergic shrimp question | Are you allergic to shrimp?
- full already | I'm full.
- like fruit what | What fruit do you like?
- fruit sour very | The fruit is very sour.
- banana sweet very | The banana is very sweet.
- morning eat what | What do you eat in the morning?
- morning drink coffee | In the morning I drink coffee.
- this-one kilo:2 how-much | How much is a kilo of this?
Dialog: You order noodles, not too spicy and without peanuts.
With: a cook, a woman
> take what | What would you like?
< take noodles chicken spicy less | Chicken noodles, not too spicy.
> put-in egg question | Would you like egg in it?
< put-in but not put-in peanut i-m allergic | Yes. But no peanuts, please. I'm allergic.
> delicious question | Is it good?
< delicious very full already | Very good. I'm full.
? tom allergic what | What is Tom allergic to? > allergic peanut
? tom eat peanut can question | Can Tom eat peanuts? > not can
! morning you eat what | What do you eat in the morning?

## 13. At the restaurant
Topic: Ordering
Can do: order a whole meal, get it to take away, and pay
Main: restaurant ร้านอาหาร restaurant, menu เมนู menu, order สั่ง order, recommend แนะนำ recommend, tea ชา tea, beer เบียร์ beer, hot ร้อน hot, cold เย็น cold, ice น้ำแข็ง ice, plate จาน plate, bill เช็คบิล the bill, please, vegetarian มังสวิรัติ vegetarian, takeaway ห่อกลับบ้าน wrap it to take home, run-out หมด sold out
Borrowed: wait รอ wait, enough พอ enough, more อีก another, more
Patterns: ask-for X number unit; have what X question; X run-out already
Tiles: recommend=recommend; enough=enough; more=one more
Confusable: hot cold; (tea: slowly 2); (enough: fit 9)
- ask-for menu | May I have the menu?
- have what recommend question | What do you recommend?
- order already | I've ordered.
- coffee hot one glass | One hot coffee.
- tea cold sweet very | The Thai iced tea is very sweet.
- ask-for ice a-little | A little ice, please.
- take beer two bottle | Two bottles of beer, please.
- take beer more one bottle | One more bottle of beer, please.
- have food vegetarian question | Do you have vegetarian food?
- restaurant be-at where | Where is the restaurant?
- wait how-many minute | How many minutes do we wait?
- wait five minute | Wait five minutes.
- enough already | That's enough.
- bill | The bill, please.
- tea hot too | The tea is too hot.
- take rice stir-fried chicken two plate | Two plates of chicken fried rice.
- takeaway can question | Can you wrap it to take home?
- fish run-out already | The fish has run out.
Dialog: You have been waiting a long time for your food. The fish has run out.
With: a waiter, a man
> order yet | Have you ordered yet?
< order already wait long-time already | Yes. I've been waiting a long time.
> sorry fish run-out already | Sorry, the fish has run out.
< take chicken ask-for beer more one bottle | Then chicken. And one more bottle of beer, please.
> take what more question | Would you like anything else?
< enough already thanks | That's enough, thank you.
? have fish question | Is there any fish? > run-out already
? tom take what | What does Tom take? > take chicken and beer
! you like drink tea or coffee | Do you prefer tea or coffee?

## 14. Booking a room
Topic: Ordering
Can do: book a table or a room, and pay for it
Main: reserve จอง book, room ห้อง room, night คืน night, key กุญแจ key, aircon แอร์ air conditioning, vacant ว่าง free, not taken, free ฟรี free of charge, wifi ไวไฟ wifi, towel ผ้าเช็ดตัว towel, cash เงินสด cash, card บัตร card, change ทอน give change
Borrowed: tonight คืนนี้ tonight, tomorrow พรุ่งนี้ tomorrow, use ใช้ use, password รหัส password, cash-machine ตู้เอทีเอ็ม cash machine
Patterns: reserve X number unit; have X vacant question; tomorrow X
Tiles: reserve=reserve; use=use
Confusable: night tonight; free vacant; (change: exchange 9)
- want-to reserve table tonight | I'd like to book a table for tonight.
- reserve room two night | Book a room for two nights.
- have room vacant question | Do you have a room?
- room have aircon question | Does the room have air conditioning?
- key room be-at where | Where is the room key?
- water free question | Is the water free?
- change three ten baht | Thirty baht change.
- tomorrow go where:2 | Where are you going tomorrow?
- tomorrow we go market | Tomorrow we're going to the market.
- have wifi free question | Is there free wifi?
- ask-for towel | A towel, please.
- pay cash | I'll pay cash.
- pay card can question | Can I pay by card?
- not have cash | I don't have any cash.
- use card can question | Can I use a card?
- ask-for password wifi softly | May I have the wifi password?
- cash-machine be-at where | Where is the cash machine?
Dialog: You booked a room, but the hotel can't find your name. There is still one free.
With: a receptionist, a woman
> reserve room yet | Have you booked a room?
< reserve already name tom | Yes. The name is Tom.
> sorry not have name you but have room vacant | Sorry, your name isn't here. But there is a free room.
< have aircon question two night how-much | Does it have air conditioning? How much are two nights?
> have two night one thousand baht | Yes. Two nights, a thousand baht.
< take pay cash | I'll take it. I'll pay cash.
? room have aircon question | Does the room have air conditioning? > have
? tom pay card or cash | Does Tom pay by card or in cash? > pay cash
! tomorrow you go where:2 | Where are you going tomorrow?
Note: The name is that of the part the learner plays.

## 15. When does it leave?
Topic: Taking rides
Can do: buy a ticket, ask when it leaves and arrives
Main: car รถ car, any vehicle, bus รถเมล์ city bus, train รถไฟ train, boat เรือ boat, plane เครื่องบิน plane, station สถานี station, ticket ตั๋ว ticket, sheet ใบ unit for tickets, leave ออก leave, oclock โมง o'clock, 6 in the morning to 6 in the evening, afternoon บ่าย afternoon, 1 to 4, evening-hour ทุ่ม evening hour, counted from 7 pm: one is 7 pm, two is 8 pm, traffic-jam รถติด traffic jam
Borrowed: when เมื่อไหร่ when, hour ชั่วโมง hour, day วัน day, on-holiday เที่ยว travel for fun
Patterns: X leave how-many oclock; X when; afternoon number oclock (one in the afternoon is afternoon oclock, without the number); number evening-hour
Tiles: sheet=piece; when=when?
Confusable: car bus train; oclock afternoon evening-hour hour; leave arrive
- train leave how-many oclock | What time does the train leave?
- boat leave eight oclock | The boat leaves at eight in the morning.
- buy ticket where | Where do I buy a ticket?
- ticket total how-much | How much are the tickets altogether?
- bus go airport question | Does the bus go to the airport?
- park car here can question | Can I park the car here?
- today traffic-jam very | There's a lot of traffic today.
- go station train how-many minute | How many minutes to the railway station?
- plane arrive already | The plane has arrived.
- train arrive how-many oclock | What time does the train arrive?
- car leave afternoon two oclock | The bus leaves at two in the afternoon.
- train arrive two evening-hour | The train arrives at eight in the evening.
- ask-for ticket two sheet | Two tickets, please.
- go bangkok when | When are you going to Bangkok?
- walk one hour | One hour on foot.
- come on-holiday how-many day | How many days are you here for?
- on-holiday ten day | Ten days on holiday.
Dialog: You want two train tickets to Chiang Mai. The train has already left, but there is another one tonight.
With: a ticket seller, a woman
> go where:2 | Where to?
< go chiang-mai ticket two sheet how-much | To Chiang Mai. How much are two tickets?
> sorry train leave already | Sorry, the train has already left.
< have train more question leave how-many oclock | Is there another train? What time does it leave?
> have leave two evening-hour two sheet eight hundred baht | Yes, at eight in the evening. Eight hundred baht for two.
< take two sheet thanks | Two, please. Thank you.
? tom go where:2 | Where is Tom going? > go chiang-mai
? tom take ticket how-many sheet | How many tickets does Tom take? > two sheet
! you come on-holiday how-many day | How many days are you on holiday?
Note: Clock times are shown as a clock with the sun or the moon. Pictures of the evening hours show both the clock and the Thai count.

## 16. Getting help
Topic: Directions and help
Can do: get help when something goes wrong, say what hurts
Main: hospital โรงพยาบาล hospital, pharmacy ร้านขายยา pharmacy, doctor หมอ doctor, medicine ยา medicine, sick ไม่สบาย ill, hurt เจ็บ it hurts, stomach ท้อง stomach, ache ปวด ache, fever ไข้ fever, police ตำรวจ police, passport พาสปอร์ต passport, gone หาย missing
Borrowed: around-here แถวนี้ around here, know รู้ know, need ต้อง have to, only before an action, phone-call โทร make a call
Patterns: help X can question; need + action; X gone; ache X
Tiles: around-here=near here; know=know; need=have to
Confusable: hurt ache; need stomach; (fever: egg 12); (phone-call: call 7, phone 4)
- help i-m softly can question | Can you help me, please?
- help call doctor can question | Can you call a doctor?
- i-m sick | I'm ill.
- hurt here | It hurts here.
- need go hospital | I have to go to hospital.
- around-here have pharmacy question | Is there a pharmacy nearby?
- want-to buy medicine | I'd like to buy medicine.
- passport gone | My passport is gone.
- need phone-call call police | I have to call the police.
- not know | I don't know.
- ache stomach very | I have a bad stomach ache.
- have fever question | Do you have a fever?
- stomach broken | I have diarrhoea.
Dialog: Your bag is gone, with your passport. The police have found it.
With: a policeman, a man
> have what give help question | How can I help?
< bag i-m gone passport be-at in bag | My bag is gone. My passport is in the bag.
> bag colour what gone where | What colour is the bag? Where did you lose it?
< colour black gone on car songthaew | Black. I lost it on the songthaew.
> this-one yes question | Is it this one?
< yes thanks very | Yes! Thank you very much.
? bag colour what | What colour is the bag? > colour black
? passport be-at where | Where is the passport? > be-at in bag
! home you be-at near hospital question | Is your home near a hospital?

# Course 2

## 17. My family and me
Topic: Everyday life
Can do: say who is who, how old you are and what you do
Words: family ครอบครัว family, father พ่อ father, mother แม่ mother, older-sibling พี่ older brother or sister, younger-sibling น้อง younger brother or sister, child ลูก son or daughter, husband สามี husband, wife ภรรยา wife, partner แฟน boyfriend or girlfriend, also husband or wife, marry แต่งงาน marry, be เป็น be, of ของ of, belonging to, age อายุ age, year ปี year, work ทำงาน work, at ที่ at, do ทำ do, make
Patterns: X be Y; X age how-much; X age number year; have X how-many person; mother of i-m; work what
Tiles: be=is; of=of; at=at; do=do
Confusable: older-sibling younger-sibling; older-sibling year; husband wife; work do
Dialog: You show Nok a family photo. She asks who is who.
Note: Own country and own job are the learner's own answers. Ages only of adults: for small children Thai uses another word than ปี.

## 18. Street food
Topic: Everyday life
Can do: order and buy at a food stall
Words: papaya-salad ส้มตำ papaya salad, sticky-rice ข้าวเหนียว sticky rice, curry แกง curry, mango มะม่วง mango, coconut มะพร้าว coconut, lime มะนาว lime, fish-sauce น้ำปลา fish sauce, boil ต้ม boil, taste ชิม taste, milk นม milk, bread ขนมปัง bread, juice น้ำผลไม้ juice, spoon ช้อน spoon, fork ส้อม fork, bag-unit ถุง bag, unit for food to take away, skewer ไม้ stick, unit for grilled food
Patterns: take X number bag-unit; put-in X a-little; X have question
Confusable: mango lime; coconut mango; sticky-rice (rice 11); (skewer: question 1)
Dialog: At a food stall you order papaya salad and sticky rice to take away. The cook asks how spicy.

## 19. Days and plans
Topic: Everyday life
Can do: agree a day and a time
Words: monday วันจันทร์ Monday, tuesday วันอังคาร Tuesday, wednesday วันพุธ Wednesday, thursday วันพฤหัส Thursday, friday วันศุกร์ Friday, saturday วันเสาร์ Saturday, sunday วันอาทิตย์ Sunday, yesterday เมื่อวาน yesterday, week อาทิตย์ week, month เดือน month, coming หน้า next, after week or month, ago ที่แล้ว last, after week or month, half ครึ่ง half past, meet เจอ meet, will จะ will, dont อย่า don't, before an action, na นะ makes it friendly
Patterns: X will Y; meet each-other monday; two evening-hour half; week coming; week ago; monday vacant question; dont late
Tiles: will=will; dont=don't
Confusable: tuesday thursday; sunday week; coming ago
Dialog: You and Lek agree when to meet next week. The first day does not suit him.
Note: Weekdays are one week strip in the Thai day colours, with the English name. Next and last week are drawn as a calendar with the row lit.

## 20. An ordinary day
Topic: Everyday life
Can do: tell someone about your day
Words: wake-up ตื่น wake up, shower อาบน้ำ take a shower, sleep นอน sleep, cook ทำอาหาร cook, wash ซักผ้า wash clothes, read อ่าน read, rest พัก rest, finished เสร็จ finished, before ก่อน before, then แล้วก็ and then, every ทุก every, sometimes บางครั้ง sometimes, noon เที่ยง noon, evening ตอนเย็น late afternoon and early evening, late สาย late, not on time, early-hour ตี hour from 1 to 5 in the night, before the number, midnight เที่ยงคืน midnight
Patterns: X then Y; X finished already; every day X; sometimes X; early-hour two; midnight
Tiles: finished=finished; before=before; then=then; every=every; sometimes=sometimes
Confusable: before after; (noon: on-holiday 15); midnight noon
Dialog: Nok asks about your day: when you get up, what you do, when you sleep.

## 21. Finding a room
Topic: Living here
Can do: look at a room and rent it
Words: bed เตียง bed, kitchen ครัว kitchen, bedroom ห้องนอน bedroom, light ไฟ light, fan พัดลม fan, fridge ตู้เย็น fridge, television ทีวี television, lift ลิฟต์ lift, rent เช่า rent, rent-price ค่าเช่า the rent, deposit มัดจำ deposit, clean สะอาด/สะอาดๆ clean, dirty สกปรก dirty, noisy เสียงดัง noisy, quiet เงียบ/เงียบๆ quiet, per ละ per, ten-thousand หมื่น 10000
Patterns: rent-price month per how-much; have X question; X too
Tiles: deposit=deposit; per=per; rent-price=the rent
Confusable: noisy quiet; clean dirty
Dialog: You look at a room. You ask the rent and the deposit, and whether it is quiet.

## 22. Weather and nature
Topic: Living here
Can do: talk about the weather and make a plan around it
Words: sunshine แดด sunshine, rain ฝนตก it is raining, rainy-season หน้าฝน rainy season, weather อากาศ weather, cold-weather หนาว cold (weather), umbrella ร่ม umbrella, sea ทะเล sea, island เกาะ island, mountain ภูเขา mountain, river แม่น้ำ river, tree ต้นไม้ tree, maybe อาจจะ maybe, if ถ้า if, why ทำไม why, because เพราะ because
Patterns: if X will Y; X maybe Y; why not X; X because Y
Tiles: weather=weather; maybe=maybe; if=if; why=why?; because=because
Confusable: why because; cold-weather (cold 13); rain rainy-season
Dialog: You and a friend want to go to an island. It may rain.

## 23. Free time
Topic: Living here
Can do: say what you do for fun, suggest doing something together
Words: play เล่น play, song เพลง song, film หนัง film, football ฟุตบอล football, swim ว่ายน้ำ swim, run วิ่ง run, dance เต้น dance, sing ร้องเพลง sing, take-photo ถ่ายรูป take a photo, see เห็น see, learn เรียน learn, book หนังสือ book, fun สนุก fun, boring น่าเบื่อ boring, often บ่อย often, together ด้วยกัน together, also ก็ also, before the action
Patterns: like X; go X together question; X often; i-m also like
Tiles: see=see; often=often; together=together; also=also; boring=boring
Confusable: song sing; film book; play dance; fun boring; (together: each-other 11); (see: look 3)
Dialog: Lek asks what you like doing. You agree on something for the weekend.

## 24. My body
Topic: Living here
Can do: tell a doctor what hurts
Words: head หัว head, hair ผม hair, face หน้า face, eye ตา eye, ear หู ear, mouth ปาก mouth, tooth ฟัน tooth, arm แขน arm, hand มือ hand, leg ขา leg, foot เท้า foot, back หลัง back, cough ไอ cough, better ดีขึ้น better, times ครั้ง times, how often, pill เม็ด pill, unit for tablets, after หลังจาก after
Patterns: ache X; X better already; day how-many times; times number pill; hurt X
Tiles: better=better; times=times; after=after
Confusable: arm leg; (face: coming 19); (back: behind 10); (hair: i-m 1); (times: again 2)
Dialog: At the doctor: you say what hurts and for how many days, and hear how often to take the pills.
Note: Words that sound like another one are only asked inside a phrase. The learner only sees people touch their own head.

## 25. People and feelings
Topic: People and town
Can do: describe someone, say how you feel and why
Words: man ผู้ชาย man, woman ผู้หญิง woman, kid เด็ก child, old-person แก่ old (of people), tall สูง tall, short เตี้ย short, fat อ้วน fat, thin ผอม thin, kind ใจดี kind, funny ตลก funny, love รัก love, happy ดีใจ glad, sad เสียใจ sad or upset (not for saying sorry), angry โกรธ angry, afraid กลัว afraid, tired เหนื่อย tired, a-lot เยอะ a lot, more-than กว่า more than
Patterns: X because Y; X very but Y
Tiles: kind=kind; more-than=more than
Confusable: sad angry; short tall; (happy: kind); (old-person: old 9); (a-lot: very 6); (kid: child 17)
Dialog: You look for a friend in a crowd and describe him to Nok.
Note: แก่, อ้วน and เตี้ย are blunt when said to someone's face.

## 26. Work and study
Topic: People and town
Can do: say what you do
Words: job งาน job, company บริษัท company, office ออฟฟิศ office, school โรงเรียน school, teacher ครู teacher, student นักเรียน school pupil, uni-student นักศึกษา university student, computer คอมพิวเตอร์ computer, internet อินเทอร์เน็ต internet, customer ลูกค้า customer, busy ยุ่ง busy, start เริ่ม start, difficult ยาก difficult, easy ง่าย easy
Patterns: X be teacher; work at X; X difficult question
Tiles: job=job; start=start; difficult=difficult; easy=easy
Confusable: student uni-student; difficult easy; (job: work 17); (difficult: want-to 8)
Dialog: You meet a new neighbour. You ask each other about your work.
Note: Own job: the learner chooses it from a list, as in 17.

## 27. On the phone
Topic: People and town
Can do: call, send a message, agree to talk later
Words: phone-hello ฮัลโหล hello on the phone, moment แป๊บนึง one moment, later ทีหลัง later, hear ได้ยิน hear, send ส่ง send, message ข้อความ message, line ไลน์ Line app, ask ถาม ask, answer ตอบ answer a message, battery แบต battery, charge ชาร์จ charge, address ที่อยู่ address, remember จำได้ remember; not remember is จำไม่ได้, forget ลืม forget
Patterns: not hear; X later; send X give i-m; remember not can
Tiles: later=later; moment=one moment; hear=hear; remember=remember; forget=forget
Confusable: ask answer; remember forget; (hear: listen 3); (ask: ask-for 4)
Dialog: You call Nok, but you can hardly hear her. You agree to write instead.

## 28. In town
Topic: People and town
Can do: get everyday things done
Words: bank ธนาคาร bank, withdraw กดเงิน take out money at a machine, post-office ไปรษณีย์ post office, supermarket ซูเปอร์มาร์เก็ต supermarket, corner-shop เซเว่น convenience store, mall ห้าง shopping mall, hairdresser ร้านตัดผม hairdresser, laundry ร้านซักรีด laundry, park-garden สวน park, bridge สะพาน bridge, building ตึก building, city เมือง city, opposite ตรงข้าม opposite, map แผนที่ map, price ราคา price, sell ขาย sell
Patterns: withdraw where; X sell what; price X; X be-at opposite Y
Confusable: supermarket corner-shop mall
Dialog: You need cash and a haircut. Lek tells you where to go.

## 29. A long trip
Topic: Travel and saying goodbye
Can do: travel through the country
Words: coach รถทัวร์ long-distance bus, trip เที่ยว one run of a bus, train or boat, first แรก first, last สุดท้าย last, next ต่อไป next, luggage กระเป๋าเดินทาง suitcase, seat ที่นั่ง seat, return-ticket ไปกลับ return, one-way เที่ยวเดียว one way, miss-ride ตกรถ miss a bus or train, visa วีซ่า visa, country ประเทศ country, westerner ฝรั่ง western foreigner, drive ขับรถ drive a car, driver คนขับ driver, petrol น้ำมัน petrol, danger อันตราย dangerous, ever เคย have ever
Patterns: train trip last leave how-many oclock; drive go X; need have X
Tiles: trip=trip; ever=ever; next=next; country=country
Confusable: first last next; coach (bus 15); (trip: on-holiday 15)
Dialog: You have missed the last bus and ask when the first one leaves tomorrow.
Note: First, last and next are drawn as a row of buses with the place lit.

## 30. Comparing things
Topic: Travel and saying goodbye
Can do: compare and say what you like better
Words: most ที่สุด most, same เหมือนกัน the same, different ต่างกัน different, long ยาว long, short-length สั้น short (of things), heavy หนัก heavy, light-weight เบา light, correct ถูกต้อง correct, wrong ผิด wrong, only แค่ only, think คิดว่า think that, wear ใส่ wear, repair ซ่อม repair, find หาเจอ find; not find is หาไม่เจอ, enter เข้า go in
Patterns: X expensive more-than Y; X most; think X
Tiles: most=most; only=only; think=I think
Confusable: same different; correct wrong; long short-length; (wear: put-in 12); (correct: cheap 6); (repair: fork 18); (enter: rice 11)
Dialog: You choose between two bags with Nok.

## 31. Birthdays and dates
Topic: Travel and saying goodbye
Can do: say dates, talk about birthdays
Words: january มกราคม January, february กุมภาพันธ์ February, march มีนาคม March, april เมษายน April, may พฤษภาคม May, june มิถุนายน June, july กรกฎาคม July, august สิงหาคม August, september กันยายน September, october ตุลาคม October, november พฤศจิกายน November, december ธันวาคม December, date วันที่ date, before the number, birthday วันเกิด birthday, born เกิด be born, gift ของขวัญ gift
Patterns: date number month; birthday date how-much; born year
Tiles: date=date
Confusable: june july; march may; january november
Dialog: Lek has a birthday next month. You ask the date and plan a gift with Nok.
Note: Months are calendar pages with the English name, three to a part. Date is in the first part, so that months can be used at once. New year is year and new.

## 32. Looking back, saying goodbye
Topic: Travel and saying goodbye
Can do: talk about photos of your trip, say what you have done, say goodbye
Words: just เพิ่ง just now, soon เร็วๆนี้ soon, plan แผน plan, ready พร้อม ready, visit ไปเยี่ยม visit a person, dog หมา dog, cat แมว cat, elephant ช้าง elephant, bird นก bird, monkey ลิง monkey, smile ยิ้ม smile, everyone ทุกคน everyone, good-luck โชคดี good luck, miss-someone คิดถึง miss someone, photo รูป photo
Patterns: ever X question; just X; not-yet not X; miss-someone you; see photo
Tiles: just=just; soon=soon; plan=plan; ready=ready; good-luck=good luck
Confusable: just soon; (dog: come 3)
Dialog: Your last day. You look at your photos with Nok and Lek and say goodbye.
Note: Nok also means bird. Here it is used on purpose, as a joke.
