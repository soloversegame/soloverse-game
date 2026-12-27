 export interface Subtype {
  name: string;
  description: string;
  nested?: string[]; // Optional nested bullet points
}

export interface GlossaryEntry {
  title: string;
  definition: string;
  subtypes?: Subtype[]; // The '?' means other terms don't need this field at all
  example?: string; // Optional field—no nulls needed on other terms
  searchable?: boolean; // Optional field to indicate if the term should be searchable
}

export const glossary: Record<string, GlossaryEntry> = {
  "draw": {
    title: "Draw",
    definition: "Take Cards from the Deck, while following Trap Effects."
  },
  "deal": {
    title: "Deal",
    definition: "Take Cards from the Deck, while ignoring all Trap Effects."
  },
  "playable-turn": {
    title: "Playable Turn",
    definition: "Start Your Turn while not facing Card Effects, allowing You to chose any Card You want to Play."
  },
  "miss-their-turn": {
    title: "Miss Their Turn",
    definition: "A Card Effect that prevents You from Playing that Turn. Generally additional Effects like Draw Effects are added, but not always."
  },
  // Complex term with subtypes and nested lists
  "targeted": {
    title: "Targeted",
    definition: "A Card Effect that affects another Player or Card Effect.",
    subtypes: [
      {
        name: "Targeting Types",
        description: "",
        nested: [
          '<strong>Self Targeting:</strong> Only You are affected.',
          '<strong>Next Targeting:</strong> The Next Player in Play Order.',
          '<strong>Group Targeting:</strong> Everyone in the Game.',
          '<strong>Specific Targeting:</strong> A Specific Player of Your Choice.'
        ]
      },
      {
        name: "Unique Targeting Types",
        description: "",
        nested: [
          '<strong>Victory Targeting:</strong> This is what <strong>"Anti-Fun"</strong> uses to stop someone from Winning.',
          '<strong>Unknown Targeting:</strong> Multiple Targeting Types available.',
          '<strong>Assassin Targeting:</strong> Only Targets the Effects of the Assassin Chaos Card.',
          '<strong>Conceptual Targeting:</strong> Targets the Rules of the Game.'
        ]
      }
    ]
  },
  "stackable": {
    title: "Stackable",
    definition: "A Card that can be Played to continue and build the Effect onto another Player."
  },
  "respond-in-kind": {
    title: "Respond in Kind",
    definition: 'The action of placing a Playable Card that allows You to <a href="#glossary:stackable">Stack</a> an Effect onto another Player or <a href="#glossary:counter">Counter</a> that Effect back at the previous Player. Responding in Kind is not considered a Playable Turn.'
  },
  "counter": {
    title: "Counter",
    definition: "A Card Effect that generally throws a Counterable Effect back at the Player that Targeted You. Some Counter Effects prevent certain Game Conditions.",
    example: '<strong>"Anti-Fun"</strong> allows You to cancel a Player\'s Win.'
  },
  "reveal": {
    title: "Reveal",
    definition: "Show a Card from Your Hand, generally to Activate a Counter Effect.",
    example: '<strong>"Nou"</strong> allows You to Reveal it to be excluded from a Group Targeting Effect.'
  },
  "deactivate": {
    title: "Deactivate",
    definition: "A sub-stage of certain Card Effects that sits between Their Activation and Finalisation. These Chaos Card Effects stay in Play, then, when certain Conditions have been fulfilled, They Deactivate. At which point They are Finalised and placed on the Discards."
  },
  "finalise": {
    title: "Finalise",
    definition: "The resolution of Card Effects."
  },
  "emulated": {
    title: "Emulated",
    definition: "A Card Property, Class, or Targeting Type that a Card officially operates as in a specific Game Mode, even if the physical Card's printed icon or layout does not display it.",
    example: 'In <strong>Deck-Builder</strong>, <strong>"Discard Chaos Cards"</strong> is Emulated as <strong>Specific Targeting</strong>; in 2-Player <strong>Crazy 8\'s</strong>, a Card placed upside-down in the Deck is Emulated as a <strong>Trap Class</strong> Chaos Card.'
  },
  "what-are-the-coloured-boxes": {
    title: "What are the Coloured Boxes?",
    definition: "Please note that each Box represents part of the Soloverse, that is to say, different Games You can Play with this one Deck. Soloverse allows you to focus on a Game Style that Suits Your Group the Most. Here at Soloverse, however, we recommend beginning with [01-A] Crazy 8's [Tutorial] as that's the Game Everyone knows.",
    searchable: false
  },
  "how-to-use-the-rulebook-hub": {
    title: "How to Use the Rulebook Hub",
    definition: "Once a Game has been selected from the Coloured Boxes below, You will find 2 specific Rulebook Types split across the Screen:",
    subtypes: [
      {
        name: "Rulebook Types",
        description: "",
        nested: [
          '<strong>On the Left/Top:</strong> XX Soloverse - GAME NAME [Game Rulebook]. This Rulebook explains how to Play the Chosen Game.',
          '<strong>On the Right/Bottom:</strong> XX Soloverse - GAME NAME [Definitions Rulebook]. This Rulebook explains what each Card in the Game does.'
        ]
      },
      {
        name: "Further Notes",
        description: "",
        nested: [
          'Since my Card Rules are Digital, I am able to alter their Definitions, both allowing me to Balance them & allow Me to add more Game Modes over Time, expanding how much fun You can have in the Soloverse!',
          'Also know that each additional Game that has been added to the Game, has kept the Card Definitions as close to the Originals in Crazy 8\'s as possible.'
        ]
      }
    ],
    searchable: false
  },
  "how-to-use-the-search-function": {
    title: "How to Use the Search Function",
    definition: "We have also added 2 \"SEARCH\" Bars, one above the Coloured Boxes and one below the Coloured Boxes [but also above the Rulebooks themselves]. This allows You to Search for any Glossary Term or Card Definition across all of the Soloverse Games. You can even filter these results by the specific Game that You are Playing without needing to use the Rulebook itself.",
    searchable: false
  },
  "how-to-use-the-modal-windows": {
    title: "Popup Window Reference Links",
    definition: "Just like these Introductory Notes, Inside these Rulebooks are Links to Glossary Terms and Card Definitions. Clicking on these Links will open a Popup Window with the Definition of the Glossary Term or full Definition Rules for the Card Name You Clicked on.",
    searchable: false
  },
  "how-to-use-the-split-screen-function": {
    title: "How to Use the Split Screen Rulebook Function",
    definition: "Finally, You'll also find a \"VIEW OPTIONS\" Button on the Top Right of each Rulebook Title. This Button will allow you to choose a variety of Rulebook View Layouts, including:",
    subtypes: [
      {
        name: "Rulebook Types",
        description: "",
        nested: [
          '<strong>Standard: Game Rules and Card Rules</strong> This is the Default Layout, and is the most useful for referencing both the Game Rules and the Card Definitions at the same time while learning the Game Basics.',
          '<strong>Only Game Rules:</strong> Just the Specific Game\'s Rules.',
          '<strong>Only Card Definitions:</strong> Just the Specific Game\'s Card Definitions. You will mostly likely end up only needing this Rulebook after You\'ve Learned the Game Rules.'
        ]
      },
    ],
    searchable: false
  },
  "deck-builder-level-up-deck": {
    title: "What is Your Level Up Deck?",
    definition: "A Side Deck consisting of [from Bottom to Top]: A random Chaos Draw +5, A random Chaos Draw +4, A random Chaos Draw +3. A random Chaos Draw +2. You May only Flip over the Top Card of Your Level Up Deck.",
  },
  "deck-builder-personal-deck": {
    title: "What is Your Personal Deck?",
    definition: "Your own Deck that starts with the Numbers 0-9, Reverse, Skip and Draw +2. It is upgraded by Buying Chaos Cards and Higher XP Cards from the 4 Tiered-Trade Rows and by Scrapping Lower Valued Cards.",
  },
  "deck-builder-draw": {
    title: "Draw",
    definition: "Take Cards from Your Personal Deck."
  },
  "deck-builder-personal-discards": {
    title: "What are Your Personal Discards?",
    definition: "Your own Discard Pile where the Cards You Buy, You Play and Discard go to. When Your Personal Deck is empty, Shuffle Your Personal Discards to re-form Your Personal Deck.",
  },
  "deck-builder-discard": {
    title: "Discarding in the Deck-Builder",
    definition: "Separate from Playing, Discarded Cards go to Your Personal Discards. Discarding Chaos Cards is considered a Cost to Buy from the Tiered 3-4 Trade Rows and Level Up Deck. As the Name suggests, you do not Play These Chaos Cards, but Discard them. Therefore You do not also receive Their Effects.",
  },
  "deck-builder-scrap": {
    title: "Scrapping in the Deck-Builder",
    definition: "Scrapping a Card removes it from the Game. Scrapping Lower Valued Cards from Your Personal Deck Strengthens it. Scrapping High Valued Cards from the Trade Rows before an Opponent can Claim it is highly Strategic.",
  },
  "deck-builder-table-card": {
    title: "Table Cards in the Deck-Builder",
    definition: "These Cards are Played face-up in front of You when either Gained from the Trade Rows or Drawn from the Deck. They will stay there until Activated or Discard by another Card Effect.",
  },
  "karma-burn-the-discards": {
    title: "Burn the Discards",
    definition: "Remove the entire Discards from the Game, creating the Burn Deck.",
  },
  "karma-reset-the-discards": {
    title: "Reset the Discards",
    definition: "Allows the next Player to Play any Numbered Valued Card They wish, no matter how Low [or High…]. But does not Remove/Burn the Discards from the Game.",
  },
  "karma-face-up-table-cards": {
    title: "Face Up Table Cards",
    definition: "You must Discard Your Hand Cards to start Discarding Your face-up Table Cards. When You do, Each face-up Table Card must be Playable & Finalisable. If not, Pick Up the entire Discards.",
  },
  "karma-face-down-table-cards": {
    title: "Face Down Table Cards",
    definition: "You must Discard Your Hand Cards and Your face-up Table Cards to start Discarding Your face-down Table Cards. When You do, Each face-down Table Card must be Playable & Finalisable. If not, Pick Up the entire Discards.",
  }
};