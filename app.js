const weeklyLibraries = [
  {
    title: 'Checked in & ready to roam',
    cards: [
      ['Tengo una reservación.', 'I have a reservation.', 'TEN-go oo-na reh-sehr-bah-SYOHN', 'A hotel-lobby essential.'],
      ['¿A qué hora es el desayuno?', 'What time is breakfast?', 'ah keh OH-rah es el deh-sah-YOO-noh', 'A vital vacation question.'],
      ['¿Me puede recomendar un restaurante?', 'Can you recommend a restaurant?', 'meh PWEH-deh reh-koh-men-DAR oon res-tow-RAHN-teh', 'Let the local expert choose.'],
      ['La llave no funciona.', 'The key does not work.', 'lah YAH-beh noh foon-SYOH-nah', 'Tiny sentence, huge hotel power.'],
      ['¿Hay wifi?', 'Is there Wi-Fi?', 'eye wee-fee', 'A universal traveler question.']
    ],
    verb: { v: 'ir', m: 'to go — the essential verb for getting anywhere.', f: [['yo', 'voy'], ['tú', 'vas'], ['él / ella / usted', 'va'], ['nosotros', 'vamos'], ['ellos / ellas / ustedes', 'van']], q: 'Mañana yo ___ a la playa.', a: 'voy' }
  },
  {
    title: 'Market mission: snacks secured',
    cards: [
      ['Quisiera esto, por favor.', 'I would like this, please.', 'kee-SYEH-rah ES-toh por fah-VOR', 'Pointing is allowed too.'],
      ['¿Cuánto cuesta?', 'How much does it cost?', 'KWAHN-toh KWEH-stah', 'Ask before falling in love with it.'],
      ['La cuenta, por favor.', 'The bill, please.', 'lah KWEHN-tah por fah-VOR', 'The smooth ending to tapas.'],
      ['Está delicioso.', 'It is delicious.', 'eh-STAH deh-lee-SYOH-soh', 'A compliment earns a smile.'],
      ['¿Tiene algo sin gluten?', 'Do you have something gluten-free?', 'TYEH-neh AL-goh seen GLOO-tehn', 'Travel smart, snack happily.']
    ],
    verb: { v: 'querer', m: 'to want — perfect for choosing what you need.', f: [['yo', 'quiero'], ['tú', 'quieres'], ['él / ella / usted', 'quiere'], ['nosotros', 'queremos'], ['ellos / ellas / ustedes', 'quieren']], q: 'Nosotros ___ una mesa afuera.', a: 'queremos' }
  },
  {
    title: 'Getting gloriously un-lost',
    cards: [
      ['¿Dónde está la estación?', 'Where is the station?', 'DOHN-deh es-TAH lah es-tah-SYOHN', 'Useful before the train leaves.'],
      ['¿Está lejos?', 'Is it far?', 'es-TAH LEH-hohs', 'A walking-distance reality check.'],
      ['Voy a la playa.', 'I am going to the beach.', 'boy ah lah PLAH-yah', 'An excellent itinerary item.'],
      ['¿Puede llamar un taxi?', 'Can you call a taxi?', 'PWEH-deh yah-MAR oon TAHK-see', 'Your backup plan with wheels.'],
      ['Voy caminando.', 'I am walking.', 'boy kah-mee-NAHN-doh', 'Say it like a local.']
    ],
    verb: { v: 'poder', m: 'to be able to — your polite travel superpower.', f: [['yo', 'puedo'], ['tú', 'puedes'], ['él / ella / usted', 'puede'], ['nosotros', 'podemos'], ['ellos / ellas / ustedes', 'pueden']], q: '¿___ ayudarme, por favor?', a: 'puede' }
  },
  {
    title: 'A smooth day on the move',
    cards: [
      ['¿A qué hora sale el tren?', 'What time does the train leave?', 'ah keh OH-rah SAH-leh el trehn', 'Plan the next leg with confidence.'],
      ['Necesito comprar un billete.', 'I need to buy a ticket.', 'neh-seh-SEE-toh kom-PRAR oon bee-YEH-teh', 'A ticket-counter essential.'],
      ['¿Puede repetir más despacio?', 'Can you repeat more slowly?', 'PWEH-deh reh-peh-TEER mahs deh-SPAH-syoh', 'A powerful phrase for real conversations.'],
      ['Estoy buscando mi hotel.', 'I am looking for my hotel.', 'es-TOY boos-KAN-doh mee oh-TEL', 'Get oriented without panic.'],
      ['Todo está listo.', 'Everything is ready.', 'TOH-doh es-TAH LEES-toh', 'A small phrase for a smooth departure.']
    ],
    verb: { v: 'tener', m: 'to have — useful for tickets, plans, and reservations.', f: [['yo', 'tengo'], ['tú', 'tienes'], ['él / ella / usted', 'tiene'], ['nosotros', 'tenemos'], ['ellos / ellas / ustedes', 'tienen']], q: 'Yo ___ una pregunta.', a: 'tengo' }
  },
  {
    title: 'City days & easy conversations',
    cards: [
      ['¿Qué me recomienda?', 'What do you recommend?', 'keh meh reh-koh-MYEHN-dah', 'Invite a local suggestion.'],
      ['Quiero probar algo nuevo.', 'I want to try something new.', 'KYEH-roh proh-BAR AL-goh NWEH-boh', 'A brave traveler’s phrase.'],
      ['¿Dónde puedo comprar agua?', 'Where can I buy water?', 'DOHN-deh PWEH-doh kom-PRAR AH-gwah', 'A practical everyday need.'],
      ['La habitación está limpia.', 'The room is clean.', 'lah ah-bee-tah-SYOHN es-TAH LEEM-pyah', 'A useful hotel compliment.'],
      ['Nos vemos mañana.', 'See you tomorrow.', 'nohs BEH-mohs mah-NYAH-nah', 'A friendly way to say goodbye.']
    ],
    verb: { v: 'hacer', m: 'to do or make — useful for plans and activities.', f: [['yo', 'hago'], ['tú', 'haces'], ['él / ella / usted', 'hace'], ['nosotros', 'hacemos'], ['ellos / ellas / ustedes', 'hacen']], q: '¿Qué ___ hoy?', a: 'haces' }
  },
  {
    title: 'Food, coffee & local flavor',
    cards: [
      ['Una mesa para dos, por favor.', 'A table for two, please.', 'OO-nah MEH-sah pah-rah dohs por fah-VOR', 'Start the meal smoothly.'],
      ['¿Cuál es la especialidad?', 'What is the specialty?', 'kwahl es lah es-peh-syah-lee-DAHD', 'Order like an insider.'],
      ['Sin hielo, por favor.', 'Without ice, please.', 'seen YEH-loh por fah-VOR', 'Customize a simple order.'],
      ['Está muy rico.', 'It is very tasty.', 'es-TAH moo-EE REE-koh', 'A natural compliment.'],
      ['¿Aceptan tarjetas?', 'Do you accept cards?', 'ah-SEP-tahn tar-HEH-tahs', 'A smart checkout question.']
    ],
    verb: { v: 'venir', m: 'to come — useful when making plans.', f: [['yo', 'vengo'], ['tú', 'vienes'], ['él / ella / usted', 'viene'], ['nosotros', 'venimos'], ['ellos / ellas / ustedes', 'vienen']], q: 'Ellos ___ a las ocho.', a: 'vienen' }
  },
  {
    title: 'Helpful phrases for real life',
    cards: [
      ['No entiendo todavía.', 'I do not understand yet.', 'noh ehn-TYEHN-doh toh-dah-BEE-ah', 'Keep the conversation open.'],
      ['¿Puede escribirlo?', 'Can you write it down?', 'PWEH-deh es-kree-BEER-loh', 'Helpful when listening gets tough.'],
      ['Estoy aprendiendo español.', 'I am learning Spanish.', 'es-TOY ah-prehn-DYEHN-doh es-pah-NYOL', 'Invite patience and encouragement.'],
      ['¿Hay una farmacia cerca?', 'Is there a pharmacy nearby?', 'eye OO-nah far-MAH-syah SEHR-kah', 'A useful safety phrase.'],
      ['Necesito un momento.', 'I need a moment.', 'neh-seh-SEE-toh oon moh-MEHN-toh', 'Buy yourself thinking time.']
    ],
    verb: { v: 'decir', m: 'to say or tell — useful for communicating clearly.', f: [['yo', 'digo'], ['tú', 'dices'], ['él / ella / usted', 'dice'], ['nosotros', 'decimos'], ['ellos / ellas / ustedes', 'dicen']], q: 'Yo ___ la verdad.', a: 'digo' }
  },
  {
    title: 'Plans, places & possibilities',
    cards: [
      ['Vamos a caminar por el centro.', 'We are going to walk through downtown.', 'BAH-mohs ah kah-mee-NAR por el SEHN-troh', 'Make a simple plan.'],
      ['Prefiero sentarme afuera.', 'I prefer to sit outside.', 'preh-FYEH-roh sehn-TAR-meh ah-FWEH-rah', 'Choose your perfect spot.'],
      ['¿Cuánto tiempo tarda?', 'How long does it take?', 'KWAHN-toh TYEHM-poh TAR-dah', 'Set expectations for the trip.'],
      ['Está incluido.', 'It is included.', 'es-TAH een-kloo-EE-doh', 'A useful price-check phrase.'],
      ['Me gustaría volver.', 'I would like to return.', 'meh goo-stah-REE-ah vol-BER', 'Say you want to come back.']
    ],
    verb: { v: 'gustar', m: 'to like — express what you enjoy while traveling.', f: [['a mí', 'me gusta'], ['a ti', 'te gusta'], ['a él / ella', 'le gusta'], ['a nosotros', 'nos gusta'], ['a ellos', 'les gusta']], q: 'A mí me ___ la ciudad.', a: 'gusta' }
  }
];

const day = Math.floor(new Date().setHours(0, 0, 0, 0) / 86400000);
const week = Math.floor(day / 7);
const month = new Date().getFullYear() * 12 + new Date().getMonth();
const monthStart = (month % 2) * 4;
const weekInMonth = week % 4;
const currentIndex = (monthStart + weekInMonth) % weeklyLibraries.length;
const library = weeklyLibraries[currentIndex];
const previous = weeklyLibraries[(currentIndex + weeklyLibraries.length - 1) % weeklyLibraries.length];
const reviewCount = 2;
const deck = [...library.cards.map(x => [...x, 'NEW']), ...previous.cards.slice(0, reviewCount).map(x => [...x, 'REVIEW'])];
let i = 0;
const $ = id => document.getElementById(id);

$('date').textContent = new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'short', day: 'numeric' }).format(new Date());
$('title').textContent = library.title;

function render() {
  const x = deck[i];
  $('english').textContent = x[1]; $('spanish').textContent = x[0]; $('pronounce').textContent = x[2];
  $('tip').textContent = `${x[4]} · ${x[3]}`; $('speakSpanish').textContent = x[0]; $('speakEnglish').textContent = x[1];
  $('count').textContent = `${i + 1} / ${deck.length} · ${x[4]}`; $('bar').style.width = `${(i + 1) / deck.length * 100}%`;
  $('card').classList.remove('flipped');
}
function say(t) { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'es-ES'; u.rate = .82; speechSynthesis.speak(u); }
render();
$('card').onclick = () => $('card').classList.toggle('flipped'); $('card').onkeydown = e => { if (e.key === 'Enter') $('card').click(); };
$('next').onclick = () => { i = (i + 1) % deck.length; render(); }; $('prev').onclick = () => { i = (i + deck.length - 1) % deck.length; render(); };
$('listen').onclick = e => { e.stopPropagation(); say(deck[i][0]); }; $('model').onclick = () => say(deck[i][0]); $('start').onclick = () => document.querySelector('nav').scrollIntoView({ behavior: 'smooth' });
document.querySelectorAll('nav button').forEach(b => b.onclick = () => { document.querySelectorAll('nav button').forEach(x => x.classList.remove('active')); document.querySelectorAll('.panel').forEach(x => x.classList.add('hidden')); b.classList.add('active'); $(b.dataset.tab).classList.remove('hidden'); });
const R = window.SpeechRecognition || window.webkitSpeechRecognition;
if (!R) { $('record').disabled = true; $('record').textContent = 'Voice recognition unavailable'; } else $('record').onclick = () => { const r = new R(); r.lang = 'es-ES'; r.start(); r.onresult = e => { $('heard').textContent = e.results[0][0].transcript; $('feedback').textContent = '¡Muy bien! Keep practicing that rhythm.'; }; r.onerror = () => { $('feedback').textContent = 'Try again somewhere quieter.'; }; };
const verb = library.verb;
$('verbTitle').textContent = `Conjugate: ${verb.v}`; $('verbMeaning').textContent = verb.m; $('forms').innerHTML = verb.f.map(x => `<div><small>${x[0]}</small><strong>${x[1]}</strong></div>`).join(''); $('question').textContent = verb.q;
$('check').onclick = () => { $('result').textContent = $('answer').value.trim().toLowerCase() === verb.a ? '¡Perfecto! Travel-ready.' : `Today’s answer: ${verb.a}.`; };
