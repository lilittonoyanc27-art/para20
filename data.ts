import { GrammarItem, ConjugationQuestion, ParticiplePair, ActivityQuestion, BattleQuestion } from './types';

export const grammarExplanations: GrammarItem[] = [
  {
    id: 'intro',
    title: {
      am: 'Ի՞նչ է Pretérito Perfecto-ն',
      ru: 'Что такое Pretérito Perfecto?'
    },
    content: {
      am: 'Pretérito Perfecto-ն (ներկա վաղակատար ժամանակաձև) օգտագործվում է այն գործողությունների համար, որոնք կատարվել են անցյալում, սակայն սերտորեն կապված են ներկայի հետ կամ տեղի են ունեցել մի ժամանակահատվածում, որը դեռ չի ավարտվել (օրինակ՝ այսօր, այս շաբաթ, այս տարի):\n\nԱյն կազմվում է երկու մասից՝\n1. **HABER** օժանդակ բայը ներկա ժամանակով\n2. Հիմնական բայի **Participio**-ն (դերբայը):',
      ru: 'Pretérito Perfecto (настоящее совершенное время) используется для выражения действий, совершенных в прошлом, но тесно связанных с настоящим или произошедших в период времени, который еще не закончился (например: сегодня, на этой неделе, в этом году).\n\nОно образуется из двух частей:\n1. Вспомогательный глагол **HABER** в настоящем времени.\n2. **Participio** (причастие) смыслового глагола.'
    },
    examples: [
      {
        spanish: 'Hoy he desayunado muy bien.',
        translationAm: 'Այսօր ես շատ լավ նախաճաշել եմ։',
        translationRu: 'Сегодня я очень хорошо позавтракал.',
        explanation: {
          am: '«Hoy»-ը (այսօր) դեռ չի ավարտվել, ուստի օգտագործում ենք Pretérito Perfecto:',
          ru: '«Hoy» (сегодня) еще не закончилось, поэтому мы используем Pretérito Perfecto.'
        }
      },
      {
        spanish: 'Ernesto ha viajado a Armenia.',
        translationAm: 'Էռնեստոն ճամփորդել է Հայաստան (նրա կյանքի փորձն է):',
        translationRu: 'Эрнесто путешествовал в Армению (это его жизненный опыт).'
      }
    ]
  },
  {
    id: 'haber',
    title: {
      am: 'Օժանդակ բայը՝ HABER',
      ru: 'Вспомогательный глагол: HABER'
    },
    content: {
      am: 'HABER բայը խոնարհվում է հետևյալ կերպ ներկա ժամանակում։ Առանց սրա անհնար է կազմել Pretérito Perfecto! Ուշադրություն դարձրեք՝ **H** տառը չի արտասանվում։',
      ru: 'Глагол HABER спрягается следующим образом в настоящем времени. Без него невозможно образовать Pretérito Perfecto! Обратите внимание: буква **H** не произносится.'
    },
    examples: [
      {
        spanish: 'Yo HE',
        translationAm: 'Ես եմ (օժանդակ բայ)',
        translationRu: 'Я (вспом. глагол)'
      },
      {
        spanish: 'Tú HAS',
        translationAm: 'Դու ես (օժանդակ բայ)',
        translationRu: 'Ты (вспом. глагол)'
      },
      {
        spanish: 'Él / Ella / Usted HA',
        translationAm: 'Նա է / Դուք (հարգական) եք',
        translationRu: 'Он / Она / Вы (вежл.)'
      },
      {
        spanish: 'Nosotros / Nosotras HEMOS',
        translationAm: 'Մենք ենք',
        translationRu: 'Мы'
      },
      {
        spanish: 'Vosotros / Vosotras HABÉIS',
        translationAm: 'Դուք եք (իսպանական խոսակցական)',
        translationRu: 'Вы (дружеское во множ. числе в Испании)'
      },
      {
        spanish: 'Ellos / Ellas / Ustedes HAN',
        translationAm: 'Իրենք են / Դուք եք',
        translationRu: 'Они / Вы (вежл. во множ. числе)'
      }
    ]
  },
  {
    id: 'participio',
    title: {
      am: 'Դերբայի կազմությունը (Participio)',
      ru: 'Образование причастия (Participio)'
    },
    content: {
      am: 'Կանոնավոր բայերի դեպքում Participio-ն կազմվում է շատ հեշտ նախածանցներով՝\n\n* **-AR** վերջավորությամբ բայերի համար ավելանում է **-ADO** (կարդում ենք՝ *ադո*):\n  * *Hablar* (խոսել) ➔ *Hablado*\n  * *Cantar* (երգել) ➔ *Cantado*\n* **-ER** և **-IR** վերջավորությամբ բայերի համար ավելանում է **-IDO** (կարդում ենք՝ *իդո*):\n  * *Comer* (ուտել) ➔ *Comido*\n  * *Vivir* (ապրել) ➔ *Vivido*',
      ru: 'Для правильных глаголов Participio образуется очень легко с помощью суффиксов:\n\n* Для глаголов на **-AR** добавляется **-ADO**:\n  * *Hablar* (говорить) ➔ *Hablado*\n  * *Cantar* (петь) ➔ *Cantado*\n* Для глаголов на **-ER** и **-IR** добавляется **-IDO**:\n  * *Comer* (есть) ➔ *Comido*\n  * *Vivir* (жить) ➔ *Vivido*'
    },
    examples: [
      {
        spanish: 'Pedro ha cantado una bonita canción.',
        translationAm: 'Պեդրոն գեղեցիկ երգ է երգել։',
        translationRu: 'Педро спел красивую песню.'
      }
    ]
  },
  {
    id: 'irregulars',
    title: {
      am: 'Անկանոն բայեր (Irregulares)',
      ru: 'Неправильные причастия (Irregulares)'
    },
    content: {
      am: 'Այս բայերն ունեն յուրահատուկ Participio-ի ձևեր, որոնք պետք է պարզապես անգիր սովորել! Էռնեստոն պատրաստել է ամենակարևորների ցուցակը ձեզ համար։',
      ru: 'Эти глаголы имеют особые формы Participio, которые нужно просто запомнить! Эрнесто подготовил для вас список самых важных.'
    },
    examples: [
      {
        spanish: 'ABRIR (բացել) ➔ ABIERTO',
        translationAm: 'Բացված (открыл, открытый)',
        translationRu: 'Открыл / Выданный'
      },
      {
        spanish: 'ESCRIBIR (գրել) ➔ ESCRITO',
        translationAm: 'Գրված (написал, написанный)',
        translationRu: 'Написал / Письменный'
      },
      {
        spanish: 'HACER (անել) ➔ HECHO',
        translationAm: 'Արված / արել է (сделал, сделанный)',
        translationRu: 'Сделал / Сделанный'
      },
      {
        spanish: 'DECIR (ասել) ➔ DICHO',
        translationAm: 'Ասված / ասել է (сказал, сказанный)',
        translationRu: 'Сказал / Сказанное'
      },
      {
        spanish: 'VER (տեսնել) ➔ VISTO',
        translationAm: 'Տեսած (увидел, увиденный)',
        translationRu: 'Увидел / Виденный'
      },
      {
        spanish: 'VOLVER (վերադառնալ) ➔ VUELTO',
        translationAm: 'Վերադարձած (вернулся, вернувшийся)',
        translationRu: 'Вернулся'
      },
      {
        spanish: 'PONER (դնել) ➔ PUESTO',
        translationAm: 'Դրված (поставил, поставленный)',
        translationRu: 'Поставил / Положенный'
      },
      {
        spanish: 'ROMPER (կոտրել/պատռել) ➔ ROTO',
        translationAm: 'Կոտրված (сломал, сломанный)',
        translationRu: 'Сломал / Разбит'
      }
    ]
  },
  {
    id: 'markers',
    title: {
      am: 'Ժամանակի ցուցիչներ (Marcadores)',
      ru: 'Маркеры времени (Marcadores)'
    },
    content: {
      am: 'Pretérito Perfecto-ն գրեթե միշտ ուղեկցվում է ժամանակի ցուցիչներով, որոնք ցույց են տալիս ներկայի հետ կապը։ Օրինակ՝\n\n* **Hoy** (այսօր)\n* **Este año / mes / siglo** (այս տարի / ամիս / դար)\n* **Esta semana** (այս շաբաթ)\n* **Ya** (արդեն) / **Todavía no** (դեռ ոչ)\n* **Alguna vez** (երբևէ) / **Nunca** (երբեք)\n* **Últimamente** (վերջերս)',
      ru: 'Pretérito Perfecto почти всегда сопровождается маркерами времени, указывающими связь с настоящим. Например:\n\n* **Hoy** (сегодня)\n* **Este año / mes / siglo** (в этом году / месяце / веке)\n* **Esta semana** (на этой неделе)\n* **Ya** (уже) / **Todavía no** (еще не)\n* **Alguna vez** (когда-либо) / **Nunca** (никогда)\n* **Últimamente** (в последнее время)'
    },
    examples: [
      {
        spanish: '¿Has estado alguna vez en Armenia?',
        translationAm: 'Դու երբևէ եղե՞լ ես Հայաստանում։',
        translationRu: 'Ты когда-либо был в Армении?'
      },
      {
        spanish: 'Todavía no he terminado de comer.',
        translationAm: 'Ես դեռ չեմ ավարտել ուտելը։',
        translationRu: 'Я еще не закончил есть.'
      }
    ]
  }
];

// Game 1: "El Tesoro de los Verbos"
export const conjugationQuestions: ConjugationQuestion[] = [
  {
    id: 1,
    verb: 'hablar',
    pronoun: 'yo',
    translation: {
      am: 'Ես խոսեցի / խոսել եմ  (խոսել)',
      ru: 'Я поговорил / говорил сегодня (разговаривать)'
    },
    correctAnswer: 'he hablado',
    options: ['he hablado', 'has hablado', 'hemos hablado', 'hablo'],
    tip: {
      am: '«Yo»-ի դեպքում օժանդակ բայը «he» է, իսկ «hablar»-ի համար՝ «hablado»։',
      ru: 'Для «yo» вспомогательный глагол — «he», а для «hablar» причастие — «hablado».'
    }
  },
  {
    id: 2,
    verb: 'comer',
    pronoun: 'tú',
    translation: {
      am: 'Դու կերար / կերել ես  (ուտել)',
      ru: 'Ты поел / ел сегодня (есть/кушать)'
    },
    correctAnswer: 'has comido',
    options: ['has comido', 'ha comido', 'he comido', 'has comedo'],
    tip: {
      am: '«Tú» երկրորդ դեմքի համար HABER-ը դառնում է «has», իսկ «comer» բայի դեպքում՝ «comido»։',
      ru: 'Для «tú» глагол HABER переходит в «has», а для «comer» причастие будет «comido».'
    }
  },
  {
    id: 3,
    verb: 'escribir',
    pronoun: 'nosotros',
    translation: {
      am: 'Մենք գրեցինք / գրել ենք  (գրել)',
      ru: 'Мы написали сегодня (писать)'
    },
    correctAnswer: 'hemos escrito',
    options: ['hemos escrito', 'hemos escribido', 'han escrito', 'hemos escribido'],
    tip: {
      am: 'Զգո՜ւշացիր, «escribir»-ը անկանոն բայ է, դրա Participio-ն է «escrito», ոչ թե «escribido»։ «Nosotros»-ի համար՝ «hemos»։',
      ru: 'Осторожно! «escribir» — неправильный глагол, его причастие — «escrito», а не «escribido». Для «nosotros» используется «hemos».'
    }
  },
  {
    id: 4,
    verb: 'hacer',
    pronoun: 'él / ella / usted',
    translation: {
      am: 'Նա արեց / արել է (անել)',
      ru: 'Он/Она сделали сегодня / Вы (вежл.) сделали (делать)'
    },
    correctAnswer: 'ha hecho',
    options: ['ha hecho', 'ha hacido', 'ha hado', 'he hecho'],
    tip: {
      am: '«Hacer»-ը անկանոն է, դառնում է «hecho»։ «Él / ella / usted»-ի համար HABER-ը «ha» է։',
      ru: '«Hacer» — неправильный глагол, его форма — «hecho». Для «él / ella / usted» вспомогательный глагол — «ha».'
    }
  },
  {
    id: 5,
    verb: 'vivir',
    pronoun: 'ellos / ellas / ustedes',
    translation: {
      am: 'Իրենք ապրեցին / ապրել են (ապրել)',
      ru: 'Они/Вы (вежл. мн.) пожили / жили в этом году (жить)'
    },
    correctAnswer: 'han vivido',
    options: ['han vivido', 'han vivedo', 'hemos vivido', 'habéis vivido'],
    tip: {
      am: '«Ellos / ellas / ustedes»-ի համար օգտագործվում է «han», իսկ «vivir» բայի դեպքում՝ «vivido»։',
      ru: 'Для «ellos / ellas / ustedes» используется вспомогательный глагол «han», а для «vivir» — «vivido».'
    }
  },
  {
    id: 6,
    verb: 'ver',
    pronoun: 'vosotros',
    translation: {
      am: 'Դուք տեսաք / տեսել եք  (տեսնել)',
      ru: 'Вы увидели / видели (видеть)'
    },
    correctAnswer: 'habéis visto',
    options: ['habéis visto', 'habéis vedo', 'hemos visto', 'han visto'],
    tip: {
      am: '«Ver»-ը անկանոն է, դառնում է «visto»։ «Vosotros»-ի համար ընտրում ենք «habéis»։',
      ru: '«Ver» — неправильный глагол, превращается в «visto». Для «vosotros» выбираем «habéis».'
    }
  },
  {
    id: 7,
    verb: 'abrir',
    pronoun: 'él / ella / usted',
    translation: {
      am: 'Նա բացեց / բացել է (բացել)',
      ru: 'Он/Она открыли сегодня (открыть)'
    },
    correctAnswer: 'ha abierto',
    options: ['ha abierto', 'ha abrido', 'ha abrido', 'he abierto'],
    tip: {
      am: '«Abrir»-ի դերբայը անկանոն է՝ «abierto»։ «Él / ella / usted»-ի համար օժանդակ բայը «ha» է։',
      ru: 'Причастие от «abrir» неправильное — «abierto». Вспомогательный глагол для «él / ella / usted» — «ha».'
    }
  }
];

export const participlePairs: ParticiplePair[] = [
  {
    id: 1,
    infinitive: 'hablar',
    participle: 'hablado',
    isIrregular: false,
    translation: { am: 'խոսել', ru: 'разговаривать' }
  },
  {
    id: 2,
    infinitive: 'comer',
    participle: 'comido',
    isIrregular: false,
    translation: { am: 'ուտել', ru: 'есть / кушать' }
  },
  {
    id: 3,
    infinitive: 'vivir',
    participle: 'vivido',
    isIrregular: false,
    translation: { am: 'ապրել', ru: 'жить' }
  },
  {
    id: 4,
    infinitive: 'escribir',
    participle: 'escrito',
    isIrregular: true,
    translation: { am: 'գրել', ru: 'писать' }
  },
  {
    id: 5,
    infinitive: 'hacer',
    participle: 'hecho',
    isIrregular: true,
    translation: { am: 'անել / պատրաստել', ru: 'делать / приготовить' }
  },
  {
    id: 6,
    infinitive: 'abrir',
    participle: 'abierto',
    isIrregular: true,
    translation: { am: 'բացել', ru: 'открывать' }
  },
  {
    id: 7,
    infinitive: 'ver',
    participle: 'visto',
    isIrregular: true,
    translation: { am: 'տեսնել', ru: 'видеть / смотреть' }
  },
  {
    id: 8,
    infinitive: 'volver',
    participle: 'vuelto',
    isIrregular: true,
    translation: { am: 'վերադառնալ', ru: 'возвращаться' }
  },
  {
    id: 9,
    infinitive: 'romper',
    participle: 'roto',
    isIrregular: true,
    translation: { am: 'կոտրել / պատռել', ru: 'ломать / рвать' }
  },
  {
    id: 10,
    infinitive: 'decir',
    participle: 'dicho',
    isIrregular: true,
    translation: { am: 'ասել', ru: 'сказать / говорить' }
  },
  {
    id: 11,
    infinitive: 'estudiar',
    participle: 'estudiado',
    isIrregular: false,
    translation: { am: 'սովորել', ru: 'учиться / изучать' }
  },
  {
    id: 12,
    infinitive: 'cerrar',
    participle: 'cerrado',
    isIrregular: false,
    translation: { am: 'փակել', ru: 'закрывать' }
  }
];

export const activityQuestions: ActivityQuestion[] = [
  {
    id: 1,
    character: 'pedro',
    imageRepresentation: '🍳🍕😋',
    options: ['Pedro ha comido una pizza', 'Pedro ha roto un vaso', 'Pedro ha estudiado español'],
    correctOption: 'Pedro ha comido una pizza',
    translation: {
      am: 'Պեդրոն պիցցա է կերել։',
      ru: 'Педро съел пиццу.'
    },
    explanation: {
      am: 'Խոհարարական գլխարկն ու համեղ պիցցան նշանակում են՝ նա կերել է (ha comido)։',
      ru: 'Поварской колпак и пицца означают, что он поел (ha comido).'
    }
  },
  {
    id: 2,
    character: 'ernesto',
    imageRepresentation: '📚📖✍️',
    options: ['Ernesto ha dormido mucho', 'Ernesto ha escrito un poema', 'Ernesto ha leído un libro'],
    correctOption: 'Ernesto ha leído un libro',
    translation: {
      am: 'Էռնեստոն գիրք է կարդացել։',
      ru: 'Эрнесто прочитал книгу.'
    },
    explanation: {
      am: 'Գիրքն ու ակնոցը ցույց են տալիս, որ նա կարդացել է (ha leído)։',
      ru: 'Книга и очки показывают, что он прочитал (ha leído).'
    }
  },
  {
    id: 3,
    character: 'pedro',
    imageRepresentation: '☕🍳🥐',
    options: ['Pedro ha hecho el desayuno', 'Pedro ha bailado flamenco', 'Pedro ha roto un plato'],
    correctOption: 'Pedro ha hecho el desayuno',
    translation: {
      am: 'Պեդրոն նախաճաշ է պատրաստել։',
      ru: 'Педро приготовил завтрак.'
    },
    explanation: {
      am: 'Սուրճը, տապակը և կրուասանը նշանակում են, որ նա պատրաստել է (ha hecho) նախաճաշը։',
      ru: 'Кофе, сковорода и круассан означают, что он приготовил (ha hecho) завтрак.'
    }
  },
  {
    id: 4,
    character: 'ernesto',
    imageRepresentation: '✈️🎒🇪🇸',
    options: ['Ernesto ha vuelto de Madrid', 'Ernesto ha jugado fútbol', 'Ernesto ha cerrado los ojos'],
    correctOption: 'Ernesto ha vuelto de Madrid',
    translation: {
      am: 'Էռնեստոն վերադարձել է Մադրիդից։',
      ru: 'Эрнесто вернулся из Мадрида.'
    },
    explanation: {
      am: 'Ինքնաթիռն ու Իսպանիայի դրոշակը ցույց են տալիս, որ նա վերադարձել է (ha vuelto)։',
      ru: 'Самолет и флаг Испании показывают, что он вернулся (ha vuelto).'
    }
  },
  {
    id: 5,
    character: 'pedro',
    imageRepresentation: '🔑🔓🚪',
    options: ['Pedro ha cerrado la puerta', 'Pedro ha abierto la tienda', 'Pedro ha comprado pan'],
    correctOption: 'Pedro ha abierto la tienda',
    translation: {
      am: 'Պեդրոն բացել է խանութը։',
      ru: 'Педро открыл магазин.'
    },
    explanation: {
      am: 'Բանալին ու բաց դուռը ցույց են տալիս, որ նա բացել է (abierto) իր խանութը։',
      ru: 'Ключ и открытая дверь показывают, что он открыл (abierto) свой магазин.'
    }
  },
  {
    id: 6,
    character: 'ernesto',
    imageRepresentation: '💻✉️🪶',
    options: ['Ernesto ha escrito un correo', 'Ernesto ha roto su ordenador', 'Ernesto ha cantado rap'],
    correctOption: 'Ernesto ha escrito un correo',
    translation: {
      am: 'Էռնեստոն էլեկտրոնային նամակ է գրել։',
      ru: 'Эрнесто написал электронное письмо.'
    },
    explanation: {
      am: 'Նա նստած է համակարգչի դիմաց և գրում է (ha escrito):',
      ru: 'Он сидит за компьютером и пишет (ha escrito).'
    }
  }
];

// Game 4: "Atrapa las Estrellas Auxiliares" (represented in logic dynamically using pronouns and answers)
export const pronounAuxRelations = [
  { pronoun: 'Yo', correct: 'he' },
  { pronoun: 'Tú', correct: 'has' },
  { pronoun: 'Él / Ella / Usted', correct: 'ha' },
  { pronoun: 'Nosotros / Nosotras', correct: 'hemos' },
  { pronoun: 'Vosotros / Vosotras', correct: 'habéis' },
  { pronoun: 'Ellos / Ellas / Ustedes', correct: 'han' }
];

// Game 5: "La Batalla de las Frases"
export const battleQuestions: BattleQuestion[] = [
  {
    id: 1,
    sentence: 'Pedro ha hecho un pastel delicioso hoy.',
    isValid: true,
    translation: {
      am: 'Պեդրոն այսօր համեղ տորթ է պատրաստել։',
      ru: 'Педро приготовил вкусный торт сегодня.'
    },
    explanation: {
      am: 'Կատարյա՜լ է։ «Hacer» բայի դերբայը անկանոն է՝ «hecho», իսկ «Pedro»-ի համար Haber-ը՝ «ha»:',
      ru: 'Идеально! Причастие глагола «hacer» — неправильное «hecho», а для «Pedro» глагол-помощник — «ha».'
    }
  },
  {
    id: 2,
    sentence: '¿Has escribido la tarea para hoy?',
    isValid: false,
    correction: '¿Has escrito la tarea para hoy?',
    translation: {
      am: 'Դու գրե՞լ ես այսօրվա տնայինդ։',
      ru: 'Ты написал домашнее задание на сегодня?'
    },
    explanation: {
      am: 'Զգո՜ւշացիր։ «Escribir» բայը խորամանկ է, դրա անկանոն դերբայը «escrito»-ն է, ոչ թե «escribido»:',
      ru: 'Внимание! Глагол «escribir» хитрый, его причастие — неправильная форма «escrito», а не «escribido».'
    }
  },
  {
    id: 3,
    sentence: 'Nosotros han viajado mucho por España.',
    isValid: false,
    correction: 'Nosotros hemos viajado mucho por España.',
    translation: {
      am: 'Մենք շատ ենք ճամփորդել Իսպանիայով։',
      ru: 'Мы много путешествовали по Испании.'
    },
    explanation: {
      am: '«Nosotros»-ի համար Haber բայի ճիշտ ձևն է «hemos», ոչ թե «han» (որը նախատեսված է ellos-ի համար)։',
      ru: 'Для местоимения «Nosotros» правильная форма HABER — «hemos», а не «han» (которое нужно для ellos).'
    }
  },
  {
    id: 4,
    sentence: 'Esta semana he visto a Ernesto en la biblioteca.',
    isValid: true,
    translation: {
      am: 'Այս շաբաթ ես տեսել եմ Էռնեստոյին գրադարանում։',
      ru: 'На этой неделе я видел Эрнесто в библиотеке.'
    },
    explanation: {
      am: 'Ամեն ինչ ճիշտ է։ «Esta semana»-ն դեռ չավարտված ժամանակ է, «ver» դառնում է «visto», իսկ «yo»-ի համար Haber-ը՝ «he»:',
      ru: 'Все верно! «Esta semana» — еще не закончившееся время, «ver» меняется на «visto», а для «yo» вспомогательный глагол — «he».'
    }
  },
  {
    id: 5,
    sentence: 'Ellos han vuelto de las vacaciones de verano.',
    isValid: true,
    translation: {
      am: 'Իրենք վերադարձել են ամառային արձակուրդներից։',
      ru: 'Они вернулись с летних каникул.'
    },
    explanation: {
      am: 'Գերազանց է։ «Volver» ➔ «vuelto» (անկանոն), իսկ «ellos» ➔ «han»:',
      ru: 'Отлично! «Volver» ➔ «vuelto» (неправильное причастие), а «ellos» ➔ «han».'
    }
  },
  {
    id: 6,
    sentence: 'El perro de Ernesto ha rompido el libro.',
    isValid: false,
    correction: 'El perro de Ernesto ha roto el libro.',
    translation: {
      am: 'Էռնեստոյի շունը պատռել է գիրքը։',
      ru: 'Собака Эрнесто порвала книгу.'
    },
    explanation: {
      am: 'Օ՜հ, ոչ, շնիկը չարաճճի է, բայց նաև քերականությունը պետք է շտկել! «Romper»-ի դերբայը անկանոն է՝ «roto» (ոչ թե rompido)։',
      ru: 'О нет, песик напроказил, но и грамматику нужно исправить! У глагола «romper» форма причастия — «roto» (а не «rompido»).'
    }
  },
  {
    id: 7,
    sentence: 'Yo has ganado seis partidos de tenis.',
    isValid: false,
    correction: 'Yo he ganado seis partidos de tenis.',
    translation: {
      am: 'Ես թենիսի վեց խաղ եմ հաղթել։',
      ru: 'Я выиграл шесть теннисных матчей.'
    },
    explanation: {
      am: 'Խառնաշփոթ է! «Yo»-ի հետ պետք է օգտագործել «he», իսկ «has»-ը պատկանում է «tú»-ին։',
      ru: 'Путаница! С местоимением «yo» нужно использовать «he», в то время как «has» относится только к «tú».'
    }
  }
];