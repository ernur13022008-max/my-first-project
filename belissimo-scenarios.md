# Belissimo: келесі видеоларға идеялар мен толық сценарийлер

## 1. Алғашқы 5 видеоны талдау

| # | Модель | Не болады | Әдіс |
|---|--------|-----------|------|
| 1 | Kling 3.0 | Қызғылт қабырға, мәрмәр үстел, стақандағы құлпынай. Belissimo логотипі бар құмырадан шоколад құйылады, соңында «жүректен жүрекке» жазуы шығады | start/end frame, 7 сек |
| 2 | Veo 3.1 | Бордо бетте жалғыз құлпынай, үстінен қара шоколад құйылады (макро) | text-to-video, 8 сек |
| 3 | Veo 3.1 | Сол сахна, басқа вариант | text-to-video, 8 сек |
| 4 | Kling 3.0 | Шоколадталған құлпынайдың үстіне ақ шоколадтан жіңішке сызықтар салынады | start/end frame, 5 сек |
| 5 | Kling 3.0 | Үстіне кокос үгіндісі себіледі | start/end frame, 3 сек |

**Ниша:** шоколадтағы құлпынай мен десерттің премиум food-жарнамасы (Belissimo бренді, қазақ тілді аудитория).

**Сіздің стиліңіз:**
- 9:16 вертикаль, макро, камера қозғалмайды (locked-off)
- Жылы жұмсақ жарық сол жақ жоғарыдан, бордо және қызғылт түстер
- Сұйықтықтың нақты физикасы: шоколадтың жылтыры, тұтқырлығы
- Бір кадрдың соңы келесі кадрдың басы болатын «тізбек» (start → end frame): құйылу → сызық → кокос
- Дыбыс: ASMR, музыка не дауыс жоқ
- Слоган: **«жүректен жүрекке»**

**Не күшейтуге болады:**
1. **Хук.** Қазір алғашқы 1 секунд тыныш тұрады. TikTok/Reels-те бірінші кадрда бірден әрекет болуы керек.
2. **Әңгіме.** Видеолар әдемі, бірақ эмоция мен «кімге арналған» деген сезім аз. Слоган жүрек туралы, сондықтан сыйлау сәтін көрсету керек.
3. **Маусым.** Бүгін 21 желтоқсан: Жаңа жыл сатылымның ең ыстық кезеңі.
4. **Серия.** Бір форматты қайталап, рубрика жасау аудиторияны ұстап қалады.

---

## 2. Идеялар тізімі

| # | Атауы | Түрі | Ұзақтығы | Неге істейді |
|---|-------|------|----------|-------------|
| 1 | **Жаңажылдық құлпынай** | Тізбек (3 кадр) | ~15 сек | Маусымға сай, сатылымға тікелей әсер етеді |
| 2 | **Бір тістем (ASMR)** | Бір кадр, макро | 6–8 сек | Ең мықты хук: шоколадтың сырт етіп сынуы |
| 3 | **Ақ пен қара** | Симметрия | 8 сек | Көзге жағымды, қайталап көргісі келеді (loop) |
| 4 | **Жүректен жүрекке (сыйлық сәті)** | Мини-әңгіме, 4 кадр | ~15 сек | Эмоция, слоганды толық ашады |
| 5 | **Жүрекше қорап** | Тізбек (3 кадр) | ~12 сек | Өнімнің толық көрінісі, тапсырыс беруге шақырады |

Барлық промптар ағылшынша жазылған (Higgsfield-те солай жақсы жұмыс істейді). Әр видеоның соңында қазақша мәтін мен caption бар.

---

## 3. Толық сценарийлер

### Видео 1. «Жаңажылдық құлпынай» ❄️

**Идея:** сіздің тізбегіңіздің жаңажылдық нұсқасы. Құлпынай шоколадқа малынады → алтын жалатылған шоколад сызықтары → үстіне «қар» (ақ шоколад үгіндісі) жауады, артта шыршаның оттары жыпылықтайды.

**Модель:** алдымен Nano Banana / Soul арқылы 4 кадр сурет (start/end), сосын Kling 3.0 немесе Seedance 2.6 (start/end frame).

#### Кадрларға арналған суреттер (image prompts)

**Frame A (бастапқы):**
```
Ultra-realistic macro food photography, vertical 9:16. A single fresh glossy red strawberry held by its green leaves with silver tweezers, hanging just above a small dark ceramic bowl filled with melted glossy dark chocolate. Background: deep burgundy, softly blurred warm golden Christmas tree bokeh lights. Warm soft key light from top-left, shallow depth of field, premium chocolate advertisement, no text, no logo.
```

**Frame B:** сол сахна, құлпынай толық қара шоколадта, табақшаның үстінде тұр.
**Frame C:** сол құлпынайда жіңішке алтын жалатылған ақ шоколад сызықтары.
**Frame D:** үстінде ақ шоколад үгіндісі («қар»), жанында кішкентай алтын жұлдыз-безендіру, артта «Жаңа жылыңызбен!» деп кішкентай алтын жазу.

#### Кадр 1 (A → B, 5 сек): «Малыну»
```
Ultra-realistic extreme macro food commercial shot, 5 seconds, vertical 9:16. <<<start_frame>>> is the opening: a strawberry held by silver tweezers above a bowl of melted dark chocolate. <<<end_frame>>> is the closing: the same strawberry fully coated in glossy dark chocolate resting on a burgundy surface.

Timeline: 0.0-0.4s the tweezers immediately start lowering the strawberry (no still opening). 0.4-2.0s the strawberry dips slowly into the chocolate up to its leaves, thick glossy chocolate rising around it. 2.0-3.5s it lifts out, a long silky chocolate string stretches and breaks, excess chocolate drips back into the bowl. 3.5-5.0s the strawberry is placed on the surface and the shot settles exactly on <<<end_frame>>>.

Static locked-off camera. Warm golden Christmas bokeh lights twinkle softly in the background. Realistic viscous chocolate physics, photorealistic, shallow depth of field.

Sound: thick chocolate dipping and dripping, a soft tap as the strawberry is set down, faint distant jingle bells. No voice.

Avoid: morphing, extra strawberries, hands, faces, text, camera movement, zoom, cartoon, plastic CGI look.
```

#### Кадр 2 (B → C, 4 сек): «Алтын сызықтар»
```
Ultra-realistic extreme macro food commercial shot, 4 seconds. <<<start_frame>>>: dark chocolate strawberry on burgundy surface. <<<end_frame>>>: the same strawberry with thin diagonal golden-shimmer white chocolate lines.

Timeline: 0.0-0.3s a thin stream of shimmering gold-tinted white chocolate enters from the top edge. 0.3-3.2s it sweeps side to side laying thin clean diagonal lines from top to bottom, edible gold shimmer catching the light. 3.2-4.0s the stream stops, matching <<<end_frame>>>.

Static locked-off camera, golden Christmas bokeh twinkling in background, identical lighting throughout.

Sound: soft silky drizzle, tiny sparkle chime at the end.

Avoid: thick lines, clumps, splashing, morphing, extra strawberries, hands, text, camera movement.
```

#### Кадр 3 (C → D, 5 сек): «Қар жауады»
```
Ultra-realistic extreme macro food commercial shot, 5 seconds, slow motion. <<<start_frame>>>: strawberry with golden lines. <<<end_frame>>>: the same strawberry dusted with fine white chocolate shavings like snow, a tiny gold star decoration beside it, small golden text "Жаңа жылыңызбен!" on the background.

Timeline: 0.0-3.0s fine white chocolate shavings fall slowly like snowflakes, landing on the top of the strawberry and the surface around it. 3.0-4.0s the background Christmas lights glow brighter. 4.0-5.0s the golden text gently fades in exactly as in <<<end_frame>>>.

Static locked-off camera, warm cozy holiday mood.

Sound: very soft falling sound, warm music-box melody begins at 3s. No voice.

Avoid: real snow, glitter, morphing, extra strawberries, hands, camera movement.
```

**Монтаждағы мәтін:**
- 0–2 сек: «Жаңа жылға не сыйлайсыз? 🎁»
- Соңында: «Belissimo · жүректен жүрекке · Тапсырыс: директ»

**Caption:** Жаңа жылдың ең тәтті сыйлығы осында ❄️🍓 Мерекелік жиынтыққа тапсырыс директке! #шоколадтықұлпынай #жаңажыл #сыйлық #belissimo

---

### Видео 2. «Бір тістем» (ASMR) 🍓

**Идея:** ең мықты хук. Бірінші кадрда шоколад «сырт» етіп сынады, ішінен шырынды құлпынай көрінеді. Бет көрсетілмейді, тек ерін мен тіс (немесе құлпынай өздігінен «тістеліп» тұрғандай).

**Модель:** Seedance 2.6 (бір кадр, 6–8 сек). Start frame: бүтін шоколадталған құлпынай (видео 1-дің Frame D-сын немесе ескі 5-видеоның соңғы кадрын қолдануға болады).

```
Ultra-realistic extreme macro ASMR food commercial, vertical 9:16, 7 seconds, slow motion 120fps look.

<<<start_frame>>>: a dark chocolate strawberry with white drizzle lines and coconut flakes on a glossy burgundy surface, held up by two fingers of a hand with natural nude manicure.

Timeline:
0.0-0.5s HOOK: the hand immediately lifts the strawberry toward the camera, close to the lens.
0.5-2.0s a bite from the side: the thick dark chocolate shell cracks sharply into clean shards, tiny chocolate crumbs fly off in slow motion.
2.0-4.0s the camera holds on the bitten strawberry in extreme macro: the juicy bright red inside with white core and seeds is revealed, a single drop of strawberry juice slowly runs down over the chocolate edge.
4.0-6.0s the strawberry slowly rotates 45 degrees in the fingers showing the cross-section and the thick chocolate layer.
6.0-7.0s hold, perfectly still.

Camera: static locked-off, very shallow depth of field, focus on the bite. Warm soft light from top-left, burgundy background.

Sound: very loud crisp chocolate crack (ASMR), a juicy wet sound, soft crumbs falling. No music, no voice.

Avoid: face, full mouth, teeth visible, morphing, strawberry changing shape, extra strawberries, text, logo, camera shake, cartoon, plastic CGI look.
```

**Монтаждағы мәтін:**
- 0 сек: «Дыбысын қосыңыз 🔊»
- 4 сек: «Шоколад қалыңдығы: 3 мм. Құлпынай: таңертең жиналған»

**Caption:** Осы дыбыс үшін ғана көріңіз 🔊🍓 #asmr #шоколад #құлпынай #belissimo

**Кеңес:** бұл форматты рубрика қылыңыз: «Бір тістем #1, #2, #3», әр жолы басқа безендіру (кокос, пісте, қызыл барқыт үгіндісі).

---

### Видео 3. «Ақ пен қара» ⚫⚪

**Идея:** симметриялы кадр. Екі құлпынай бір уақытта екі табаққа малынады: сол жақта қара, оң жақта ақ шоколад. Соңында екеуі ортада түйісіп, жүрек пішінін жасайды. Loop болатындай жасалады.

**Модель:** Kling 3.0 start/end frame.

**Start frame (сурет):**
```
Ultra-realistic macro food photography, vertical 9:16, perfect mirror symmetry. Two fresh red strawberries held by silver tweezers from above, left one above a bowl of melted dark chocolate, right one above a bowl of melted white chocolate. Background split vertically: left half deep burgundy, right half soft blush pink. Warm soft top light. No text.
```

**End frame (сурет):** екі шоколадталған құлпынай ортада ұшымен түйісіп, бірге жүрек пішінін жасайды, сол жағы қара, оң жағы ақ. Төменде «жүректен жүрекке» деген жұқа алтын жазу.

**Видео промпт:**
```
Ultra-realistic macro food commercial, 8 seconds, vertical 9:16, perfect mirror symmetry. <<<start_frame>>> to <<<end_frame>>>.

Timeline:
0.0-0.3s both tweezers start moving down at the same time.
0.3-2.5s both strawberries dip into their bowls in perfect sync: left into dark chocolate, right into white chocolate.
2.5-4.5s both lift out in sync, chocolate strings stretch and break symmetrically, drops fall back.
4.5-7.0s both strawberries move toward the center and are placed tip-to-tip, tilted, forming a heart shape: dark on the left, white on the right.
7.0-8.0s the text "жүректен жүрекке" fades in below, settling on <<<end_frame>>>.

Static locked-off camera, symmetrical composition, identical lighting on both sides.

Sound: two synchronized chocolate dips, drips, a soft tap, soft warm piano note at 7s.

Avoid: asymmetry, morphing, extra strawberries, hands, faces, camera movement, cartoon look.
```

**Caption:** Сіз қайсысын таңдайсыз: қара ма, ақ па? 🖤🤍 Комментарийге жазыңыз! #belissimo #шоколадтықұлпынай

(Комментарийге сұрақ қою алгоритмге көмектеседі.)

---

### Видео 4. «Жүректен жүрекке» (сыйлық сәті) ❤️

**Идея:** слоганды әңгіме арқылы ашу. Тек қолдар көрінеді (кейіпкердің беті жоқ, сондықтан AI-дің бет өзгеруі проблемасы болмайды).

**Модель:** Seedance 2.6, timed multishot (hard cuts), 15 сек. Референс суреттер: Belissimo қорабы (Elements-ке сақтаңыз), сыйлық алатын қыздың қолы (сақина, маникюр).

```
SCENE CONTEXT
A short emotional gift moment, vertical 9:16, 15 seconds. Only hands are shown, no faces. A man's hands give a Belissimo gift box of chocolate strawberries to a woman's hands at a cozy cafe table in the evening.

FORMAT MODE
Timed multishot with HARD CUTs at 3.0s, 6.5s and 10.5s. Same hands, same box, same table in every cut.

CUT 1 (0.0-3.0s): Top-down close shot of a wooden cafe table with a cup of tea and warm candle light. A man's hand in a dark wool coat sleeve slides a square cream gift box with a satin burgundy ribbon and a small "Belissimo" logo toward the camera. Handheld, slight natural shake.

CUT 2 (3.0-6.5s): Close-up of a woman's hands with a thin gold ring and nude manicure. She slowly pulls the satin ribbon, it slides loose with a soft rustle, and she lifts the lid.

CUT 3 (6.5-10.5s): Top-down macro reveal inside the box: nine chocolate strawberries arranged in a heart shape — dark chocolate, white drizzle, coconut flakes, gold shimmer. Warm candle light glints on the glossy chocolate. Slow push-in 10 cm.

CUT 4 (10.5-15.0s): Inside the lid a small handwritten card reads "жүректен жүрекке". The woman's fingers touch the card, then her other hand reaches across the table and holds the man's hand. Hold still.

LIGHTING: warm 2700K candle and cafe light, soft bokeh fairy lights in background.
COLOR: burgundy, cream, warm gold, natural skin tones.
AUDIO: soft cafe ambience, ribbon rustle, box lid opening, a quiet happy exhale from the woman, warm soft piano from cut 3. No speech.
STYLE: ultra-realistic, cinematic, film grain, natural motion.
AVOID: faces, extra fingers, distorted hands, morphing strawberries, wrong text on the card, cartoon look.
```

**Монтаждағы мәтін:**
- 0 сек: «Сөзбен айта алмағанды…»
- 10 сек: «…Belissimo айтады ❤️»

**Caption:** Кейде бір қорап мың сөзден артық 🍓❤️ Жақыныңызға жүректен жүрекке сыйлық жасаңыз. Тапсырыс: директ. #сыйлық #belissimo #жүректенжүрекке

---

### Видео 5. «Жүрекше қорап» 🎁

**Идея:** өнімді толық көрсету. Бос жүрек пішінді қорапқа құлпынайлар бір-бірлеп жоғарыдан түсіп орналасады, соңында қақпағы жабылып, лента байланады. Тапсырыс беруге шақыратын видео.

**Модель:** Kling 3.0 (start/end frame), 3 кадр, әрқайсысы 4 сек.

**Кадр 1 (бос қорап → жартылай толы):**
```
Ultra-realistic top-down product commercial, vertical 9:16, 4 seconds. <<<start_frame>>>: an empty heart-shaped burgundy velvet gift box on a blush pink marble table, soft daylight. <<<end_frame>>>: the box half filled with chocolate strawberries.

Timeline: 0.0-4.0s chocolate strawberries drop one by one from above the frame in slow motion, each one landing softly into its place with a gentle bounce, filling the box from the left side of the heart. Rhythmic, satisfying placement.

Static top-down locked camera. Sound: soft satisfying "tap" on each landing, in rhythm.
Avoid: hands, morphing, strawberries merging, wrong count, camera movement.
```

**Кадр 2 (жартылай → толық):** промпт сол, оң жағы толады, соңғы құлпынай (алтын жалатылған) дәл ортаға түседі.

**Кадр 3 (толық → жабық қорап):**
```
<<<start_frame>>>: full heart box of chocolate strawberries. <<<end_frame>>>: closed heart-shaped box with a burgundy satin bow and a small gold "Belissimo" logo, text "жүректен жүрекке" on the table below.
Timeline: 0.0-2.0s the lid lowers from above and closes softly. 2.0-3.5s a satin ribbon wraps itself around the box and ties into a bow. 3.5-4.0s the text appears, settling on <<<end_frame>>>.
Static top-down camera. Sound: soft lid thud, satin swish, a warm chime.
```

**Монтаждағы мәтін:**
- 0 сек: «Жүрек қорап: 12 құлпынай 🍓»
- Соңында: бағасы + «Жеткізу 2 сағатта» (өзіңіздің нақты шарттарыңызды жазыңыз)

**Caption:** Ең сатылымды жиынтық қайта сатылымда ❤️ Жаңа жылға алдын ала тапсырыс беріңіз! #belissimo #сыйлыққорап

---

## 4. Жариялау жоспары (2 апта)

| Күн | Видео | Мақсаты |
|-----|-------|---------|
| 1 | №2 «Бір тістем» | Қарау саны (хук) |
| 3 | №1 «Жаңажылдық құлпынай» | Маусым, сатылым |
| 5 | №3 «Ақ пен қара» | Комментарий, белсенділік |
| 7 | №5 «Жүрекше қорап» | Тапсырыс |
| 9 | «Бір тістем #2» (пісте үгіндісі) | Рубриканы жалғастыру |
| 11 | №4 «Жүректен жүрекке» | Эмоция, бренд |
| 13 | Жаңажылдық «Бір тістем #3» | Соңғы тапсырыстар |

## 5. Higgsfield бойынша кеңестер

1. **Elements-ке сақтаңыз:** Belissimo қорабын, логотипті, бордо фонды. Сонда әр видеода бренд бірдей шығады.
2. **Хук:** «0.0–1.0s still» деп жазбаңыз. Әрекет бірінші кадрдан басталсын (жоғарыдағы промптарда солай).
3. **Тізбек әдісі:** алдыңғы видеоның соңғы кадрын келесісінің start frame-і етіңіз, сонда монтажда бәрі бір видео сияқты болады.
4. **Қазақ мәтінін** AI-дан шығармаған дұрыс (әріптер бұзылуы мүмкін). Жазуларды CapCut-та қосыңыз, ал промптта тек «бос орын» қалдырыңыз.
5. **Дыбыс:** ASMR видеоларға музыка қоспаңыз. Сіздің алғашқы видеоларыңыздағыдай таза дыбыс жақсы жұмыс істейді.
