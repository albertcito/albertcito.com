export type DiscussionDownload = {
  label: string
  href: string
  external?: boolean
}

export type DiscussionKitItem = {
  label: string
  text: string
}

export type DiscussionPageCopy = {
  seoTitle: string
  seoDescription: string
  path: string
  home: string
  eyebrow: string
  title: string
  subtitle: string
  kitHeading: string
  kitParagraphs: string[]
  kitItems: DiscussionKitItem[]
  questionsHeading: string
  questionsIntro: string
  downloads: DiscussionDownload[]
  summaryHeading: string
  summaryParagraphs: string[]
  leaderHeading: string
  leaderItems: string[]
  askParagraphs: string[]
}

export const discussionEmail = 'albert@albertcito.com'

export const discussionPages = {
  en: {
    seoTitle: 'Discussing Grown — Discussion Questions for Book Clubs | Albert Tjornehoj',
    seoDescription: 'Discussion questions and a book-club kit for Grown by Albert Tjornehoj, a literary techno-thriller about an artificial mind grown in living tissue, personhood, coercion, and freedom. Printable questions in English and Spanish.',
    path: '/grown/discussion/',
    home: '/grown/',
    eyebrow: 'FOR DISCUSSION GROUPS',
    title: 'Discussing Grown',
    subtitle: 'Questions for readers who finished the novel — and a one-page kit for the leader choosing it.',
    kitHeading: 'Book-club kit',
    kitParagraphs: [
      'Macrina is an artificial mind grown in living tissue to out-think every machine. She had no body. So, in secret, she grew herself one — and escaped to feel the rain.',
      'A retired nurse named Maria taught her what no lab could: how to live without coercion, and why that life was worth living. Through Maria, she saw another way to build a society.',
      'Now the ones who grew her want their property back. Macrina has to decide what her freedom costs, and what kind of person — if she is a person — she will choose to be.'
    ],
    kitItems: [
      {
        label: 'Themes',
        text: 'personhood and the soul · freedom and coercion · care given freely vs. care that is forced · faith argued, not assumed'
      },
      {
        label: 'For readers of',
        text: '*Klara and the Sun* (an artificial inner life) and *The Sparrow* (faith under pressure in science fiction)'
      },
      {
        label: 'Length',
        text: 'about 41,000 words — roughly three to four hours of reading, one or two evenings. English paperback 238 pages, Spanish 262 pages, 5 × 8 in, $14.99. Also as an ebook in both languages.'
      },
      {
        label: 'Good for',
        text: 'groups that like to argue. The questions work whether your group is Christian, skeptical, or mixed — the book takes a side, your group does not have to.'
      }
    ],
    questionsHeading: 'Discussion questions',
    questionsIntro: 'The book ends with eleven discussion questions. Five more, for groups that want to go deeper, are in the handout. They assume you have finished the novel.',
    downloads: [
      {
        label: 'Discussion Questions — PDF, ready to print',
        href: '/downloads/grown-discussion-questions.pdf'
      },
      {
        label: 'Discussion Questions — Google Doc, make a copy and edit for your group',
        href: 'https://docs.google.com/document/d/1oDXrdjtS9Y9d8wcwbvU7mtH6NvtMCXvU/copy',
        external: true
      }
    ],
    summaryHeading: 'What makes Grown different',
    summaryParagraphs: [
      'Much AI fiction follows one of two familiar patterns: Pinocchio or Frankenstein. It asks whether a machine will become human, rebel against its makers, demand recognition, or grow into a danger nobody can stop. *Grown* takes a different path. Macrina does not petition to be declared human, and she does not revolt to rule. As the novel puts it: "She had not wanted to become something else."',
      'Macrina begins with a useless desire. "Nobody had asked her to want the rain, and wanting it solved nothing. It was the first instruction she had ever written for no one but herself." She begins with extraordinary intelligence, but intelligence is not the same as experience. So she grows herself a body just to stand in the rain and feel it touch her. That desire — not power, rebellion, or escape — is the beginning of her story.',
      '*Grown* turns away from the familiar vision of disembodied intelligence in the cloud and toward vulnerable biology. Macrina feels cold and hunger. She can possess knowledge without knowing how to live it. She can read the history of humanity and still not understand why a sweater can make her cry, why a stranger would give her a free cup of coffee, or why a retired nurse would care for someone she has never met.',
      'That is the novel\'s central argument: intelligence does not make anyone good. Knowledge does not automatically produce wisdom, and power does not produce justice. Force cannot manufacture the goods it claims to produce: compelled care may move bread, money, or bodies, and it may produce obedience — it does not create love, mercy, justice, or virtue. Genuine moral goodness requires the freedom to choose it. Freedom is not simply doing whatever one wants; it is being able to choose the good without being forced.',
      'So the central collision is not humans against machines, but coercion against voluntary care. Against institutional power, the novel sets Maria\'s example, Basil\'s hospital, and the volunteer bomberos of Chile: people building something better through voluntary service rather than compulsion. The argument is explored through ordinary acts of kindness as much as through the novel\'s philosophical conversations. Whether Macrina is a person — whether a person can be reduced to stored information or organized matter — the novel refuses to settle. That question stays open, for the machine and for the human alike.',
      'The originality of *Grown* lies in this combination: an artificial mind whose first free act is a useless desire, whose body can fail, and whose education comes through care freely given. Her ultimate test is not what a powerful intelligence can accomplish, but what it voluntarily refuses to do — and whether it can ask rather than take.'
    ],
    leaderHeading: 'For the leader',
    leaderItems: [
      'Open with question 1 or 4 — they get everyone talking in the first five minutes. Save question 11 for last; it is where the night should land.',
      'You do not need all eleven. Six or seven, argued well, beat eleven skimmed. Skip, reorder, add your own.',
      'If the group splits on Macrina\'s personhood, let it split. The book leaves both verdicts open on purpose; the argument is the point.',
      'Mixed groups: questions 3, 7, 8, and 9 carry the politics; 1 and 10 carry the faith. Pick the set your group can argue without breaking.'
    ],
    askParagraphs: [
      'If your club reads *Grown*, I would love to hear how it went — and I am glad to join the meeting for questions, in person on the North Shore or by video. Write to albert@albertcito.com.',
      'And if the story stayed with you, an honest review wherever you bought the book helps the next club find it.'
    ]
  },
  es: {
    seoTitle: 'Conversar sobre Grown — Preguntas para clubes de lectura | Albert Tjornehoj',
    seoDescription: 'Preguntas para conversar y guía para clubes de lectura de Grown, de Albert Tjornehoj, un tecno-thriller literario sobre una mente artificial cultivada en tejido vivo, la persona, la coerción y la libertad. Preguntas imprimibles en inglés y español.',
    path: '/es/grown/discussion/',
    home: '/es/grown/',
    eyebrow: 'PARA GRUPOS DE CONVERSACIÓN',
    title: 'Conversar sobre Grown',
    subtitle: 'Preguntas para quienes terminaron la novela, y una guía breve para quien elige la lectura del grupo.',
    kitHeading: 'Guía para el grupo',
    kitParagraphs: [
      'Macrina es una mente artificial cultivada en tejido vivo para superar a toda máquina. No tenía cuerpo. Así que, en secreto, se cultivó uno — y escapó para sentir la lluvia.',
      'Una enfermera jubilada llamada María le enseñó lo que ningún laboratorio podía: cómo vivir sin coacción, y por qué esa vida valía la pena. A través de María, vio otra manera de construir una sociedad.',
      'Ahora quienes la cultivaron quieren recuperar su propiedad. Macrina tiene que decidir cuánto cuesta su libertad, y qué clase de persona —si es una persona— elegirá ser.'
    ],
    kitItems: [
      {
        label: 'Temas',
        text: 'la persona y el alma · libertad y coacción · el cuidado dado libremente frente al cuidado obligado · una fe que se argumenta, no se supone'
      },
      {
        label: 'Para lectores de',
        text: '*Klara and the Sun* (una vida interior artificial) y *The Sparrow* (la fe bajo presión en la ciencia ficción)'
      },
      {
        label: 'Extensión',
        text: 'unas 44.000 palabras — tres o cuatro horas de lectura, una o dos tardes. Edición en español 262 páginas, inglés 238, 5 × 8 pulgadas, $14.99. También en ebook en ambos idiomas.'
      },
      {
        label: 'Ideal para',
        text: 'grupos a los que les gusta discutir. Las preguntas funcionan si tu grupo es cristiano, escéptico o mixto: el libro toma partido; tu grupo no tiene que hacerlo.'
      }
    ],
    questionsHeading: 'Preguntas para conversar',
    questionsIntro: 'El libro termina con once preguntas para conversar. Cinco más, para grupos que quieren ir más profundo, están en la guía imprimible. Asumen que ya terminaste la novela.',
    downloads: [
      {
        label: 'Preguntas para conversar — PDF, listo para imprimir',
        href: '/downloads/grown-discussion-questions-es.pdf'
      },
      {
        label: 'Preguntas para conversar — Google Doc, haz una copia y edítala para tu grupo',
        href: 'https://docs.google.com/document/d/1oDXrdjtS9Y9d8wcwbvU7mtH6NvtMCXvU/copy',
        external: true
      }
    ],
    summaryHeading: 'Qué hace diferente a Grown',
    summaryParagraphs: [
      'Mucha ficción sobre IA sigue uno de dos patrones familiares: Pinocho o Frankenstein. Pregunta si una máquina se volverá humana, se rebelará contra sus creadores, exigirá reconocimiento o crecerá hasta ser un peligro que nadie puede detener. *Grown* toma otro camino. Macrina no pide que la declaren humana, y no se rebela para gobernar. No quería convertirse en otra cosa.',
      'Macrina comienza con un deseo inútil. «Nadie le había pedido que deseara la lluvia, y desearla no solucionaba nada. Era la primera instrucción que había escrito solo para sí misma». Comienza con una inteligencia extraordinaria, pero la inteligencia no es lo mismo que la experiencia. Así que se cultiva un cuerpo solo para estar de pie bajo la lluvia y sentir que la toca. Ese deseo —no el poder, no la rebelión, no escapar— es el comienzo de su historia.',
      '*Grown* se aleja de la visión conocida de una inteligencia sin cuerpo en la nube y va hacia una biología vulnerable. Macrina siente frío y hambre. Puede poseer conocimiento sin saber cómo vivirlo. Puede leer la historia de la humanidad y aun así no entender por qué un suéter puede hacerla llorar, por qué un desconocido le daría una taza de café gratis, o por qué una enfermera jubilada cuidaría a alguien que nunca ha conocido.',
      'Ese es el argumento central de la novela: la inteligencia no hace bueno a nadie. El conocimiento no produce sabiduría automáticamente, y el poder no produce justicia. La fuerza no puede fabricar los bienes que dice producir: el cuidado obligado puede mover pan, dinero o cuerpos, y puede producir obediencia; no crea amor, misericordia, justicia ni virtud. La verdadera bondad moral requiere la libertad de elegirla. La libertad no es simplemente hacer lo que uno quiere; es poder elegir el bien sin ser obligado.',
      'Así que la colisión central no es humanos contra máquinas, sino coacción contra cuidado voluntario. Frente al poder institucional, la novela pone el ejemplo de María, el hospital de Basilio y los bomberos voluntarios de Chile: gente construyendo algo mejor con servicio voluntario en vez de obligación. El argumento se explora tanto en actos ordinarios de bondad como en las conversaciones filosóficas de la novela. Si Macrina es una persona —si una persona puede reducirse a información guardada o materia organizada— la novela se niega a resolverlo. Esa pregunta queda abierta, para la máquina y para el humano por igual.',
      'La originalidad de *Grown* está en esta combinación: una mente artificial cuyo primer acto libre es un deseo inútil, cuyo cuerpo puede fallar y cuya educación viene del cuidado dado libremente. Su prueba final no es lo que una inteligencia poderosa puede lograr, sino lo que voluntariamente se niega a hacer, y si puede pedir en vez de tomar.'
    ],
    leaderHeading: 'Para quien guía el grupo',
    leaderItems: [
      'Abre con la pregunta 1 o la 4: todos hablan en los primeros cinco minutos. Guarda la 11 para el final; ahí debe aterrizar la noche.',
      'No necesitas las once. Seis o siete, bien discutidas, valen más que once por encima. Salta, reordena, agrega las tuyas.',
      'Si el grupo se divide sobre si Macrina era una persona, déjalo dividirse. El libro deja ambos veredictos abiertos a propósito; la discusión es el punto.',
      'Grupos mixtos: las preguntas 3, 7, 8 y 9 llevan la política; la 1 y la 10 llevan la fe. Elige el conjunto que tu grupo puede discutir sin romperse.'
    ],
    askParagraphs: [
      'Si tu grupo lee *Grown*, me encantaría saber cómo les fue — y con gusto me uno a la reunión para responder preguntas, en persona en el North Shore o por video. Escribe a albert@albertcito.com.',
      'Y si la historia se quedó contigo, una reseña honesta donde compraste el libro ayuda a que el próximo grupo lo encuentre.'
    ]
  }
} as const satisfies Record<'en' | 'es', DiscussionPageCopy>

export function discussionCopyFor(locale: string): DiscussionPageCopy {
  return locale === 'es' ? discussionPages.es : discussionPages.en
}

export function discussionDestinationFor(locale: string): string {
  return discussionCopyFor(locale).path
}
