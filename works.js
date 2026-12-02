// Keep work, paragraph, and sentence IDs stable so translations can refer to them.
// Word or phrase translations can later point to a character range in a sentence.
const works = [
  {
    id: "blue-umbrella",
    title: "The Blue Umbrella",
    description: "雨の日のバス停で、ミナは青い傘を手に取ります。",
    paragraphs: [
      {
        id: "p1",
        sentences: [
          { id: "s1", text: "Rain began to fall just as Mina reached the bus stop." },
          { id: "s2", text: "She had left her umbrella at home, so she stood under the narrow roof." },
          { id: "s3", text: "On the bench beside her lay a blue umbrella with a small paper tag." }
        ]
      },
      {
        id: "p2",
        sentences: [
          { id: "s1", text: "The tag said, “Take me if you need me.”" },
          { id: "s2", text: "Mina opened the umbrella and saw a tiny yellow star painted on the handle." },
          { id: "s3", text: "When the bus arrived, she noticed an older man getting off without a coat." }
        ]
      },
      {
        id: "p3",
        sentences: [
          { id: "s1", text: "Mina held the umbrella over him while he crossed the street." },
          { id: "s2", text: "Then she went back to the bench and left it where she had found it." },
          { id: "s3", text: "She made it onto the bus just before the doors closed." }
        ]
      }
    ]
  },
  {
    id: "quiet-morning",
    title: "A Quiet Morning",
    description: "いつもより早く起きたレオが、朝の町を散歩します。",
    paragraphs: [
      {
        id: "p1",
        sentences: [
          { id: "s1", text: "Leo woke up before his alarm and decided to go for a walk." },
          { id: "s2", text: "The street was so quiet that he could hear his own footsteps." },
          { id: "s3", text: "In the window of the bakery, a light was already on." }
        ]
      },
      {
        id: "p2",
        sentences: [
          { id: "s1", text: "The baker waved and invited Leo inside." },
          { id: "s2", text: "She was taking the first rolls out of the oven, and the whole room smelled of warm bread." },
          { id: "s3", text: "Leo bought two rolls and put them in the pockets of his coat." }
        ]
      },
      {
        id: "p3",
        sentences: [
          { id: "s1", text: "At home, he left one roll on a plate for his sister." },
          { id: "s2", text: "She came into the kitchen just as he was pouring the tea." },
          { id: "s3", text: "“How long have you been awake?” she asked." }
        ]
      }
    ]
  },
  {
    id: "library-note",
    title: "The Library Note",
    description: "図書館の本に挟まっていたメモが、ノラを次の一冊へ導きます。",
    paragraphs: [
      {
        id: "p1",
        sentences: [
          { id: "s1", text: "Nora borrowed a book about the sea from the school library." },
          { id: "s2", text: "When she opened it at home, a folded note fell onto her desk." },
          { id: "s3", text: "It had only one line: “If you liked this book, look for the one about tides.”" }
        ]
      },
      {
        id: "p2",
        sentences: [
          { id: "s1", text: "The next day, Nora asked the librarian to help her find it." },
          { id: "s2", text: "They found three books about tides, but only one had a picture of the beach near her town." },
          { id: "s3", text: "She took that one home and read it by the window." }
        ]
      },
      {
        id: "p3",
        sentences: [
          { id: "s1", text: "A week later, Nora came back to return both books." },
          { id: "s2", text: "Before putting the first book on the shelf, she slipped the note inside again." },
          { id: "s3", text: "This time, she added the title of the book about tides." }
        ]
      }
    ]
  }
];
