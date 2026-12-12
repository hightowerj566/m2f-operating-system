// Deliberate weekly pairings: each lesson explains how to live out its verse
// in the member's current pregnancy week. Scripture text stays in dailyVerses.

export interface PregnancyVerseLesson {
  reference: string;
  action: string;
}

export const PREGNANCY_VERSE_LESSONS: Record<number, PregnancyVerseLesson> = {
  4: {
    reference: "Ephesians 5:25",
    action: "Christlike love is willing to carry a cost. Stock easy food and water, then take one household job off her plate without keeping score.",
  },
  5: {
    reference: "Colossians 3:19",
    action: "Nausea and exhaustion are not her being difficult. Pick up dinner and keep your tone gentle when food aversions change the plan.",
  },
  6: {
    reference: "1 Corinthians 16:14",
    action: "Love is in the unglamorous details. Take out the trash and keep strong-smelling foods away before she has to ask.",
  },
  7: {
    reference: "John 13:34",
    action: "Love as Christ loved means giving her your energy, not your leftovers. Handle the evening routine so she can lie down early.",
  },
  8: {
    reference: "Romans 12:10",
    action: "Honor her when emotions and nausea peak. Ask what she needs right now, and resist correcting her feelings.",
  },
  9: {
    reference: "1 John 3:18",
    action: "Love becomes real in deeds. Keep simple snacks nearby and refill her water without waiting to be asked.",
  },
  10: {
    reference: "Genesis 2:24",
    action: "Becoming one means showing up as one team. Put the appointment on your calendar and be there if she wants you.",
  },
  11: {
    reference: "Ephesians 4:32",
    action: "Tenderness keeps pregnancy from becoming only logistics. Plan one unrushed date and give her your full attention.",
  },
  12: {
    reference: "Proverbs 3:3",
    action: "Faithfulness protects her voice. Decide together when and how to tell family, and do not get ahead of her.",
  },
  13: {
    reference: "Ecclesiastes 4:9",
    action: "You are not her assistant; you are her partner. Choose one major prep task and carry it forward together.",
  },
  14: {
    reference: "Ecclesiastes 3:1",
    action: "This season needs connection, not just preparation. Reconnect with a walk, a long hug, or an evening without planning.",
  },
  15: {
    reference: "1 Peter 4:8",
    action: "Earnest love notices discomfort. Offer the back rub, but let her tell you what actually helps.",
  },
  16: {
    reference: "Proverbs 18:13",
    action: "Be fully present before responding. When she says she felt movement, stop what you are doing and share the moment.",
  },
  17: {
    reference: "Colossians 3:12",
    action: "Kindness never makes her changing body the punch line. Help with maternity clothes without commentary or comparison.",
  },
  18: {
    reference: "1 Thessalonians 5:11",
    action: "Your voice can build up both of them. Read or talk to the baby, and tell her what you admire about how she is carrying this season.",
  },
  19: {
    reference: "Proverbs 15:1",
    action: "A soft response lowers the temperature when aches make everything harder. Offer ten quiet minutes and a foot rub without your phone.",
  },
  20: {
    reference: "Proverbs 17:17",
    action: "Love shows up when it matters. Be at the anatomy scan if you can, and listen to her hopes and fears before making plans.",
  },
  21: {
    reference: "James 1:4",
    action: "Steadfastness looks patient in small moments. When she wants you to feel the baby kick, stay until the moment comes.",
  },
  22: {
    reference: "Galatians 6:2",
    action: "Bear the burden with her. Elevate her feet, bring water, and take the next job so she can settle.",
  },
  23: {
    reference: "Hebrews 13:16",
    action: "Doing good is often ordinary. Bring the extra pillow, refill her water, and take care of the evening cleanup.",
  },
  24: {
    reference: "Psalm 56:3",
    action: "Fear is not weakness. Ask what she is afraid of, listen without fixing, and remind her you are facing it together.",
  },
  25: {
    reference: "Galatians 6:9",
    action: "Faithful service is repetitive. Choose one recurring chore and make it yours for good, not just for today.",
  },
  26: {
    reference: "Philippians 4:5",
    action: "Gentleness makes room for what she needs. Help her get comfortable for sleep and adjust your evening instead of resenting the interruption.",
  },
  27: {
    reference: "Ecclesiastes 4:10",
    action: "You are in this together. Put the appointments on your calendar and arrange work so you can be there when possible.",
  },
  28: {
    reference: "Mark 10:45",
    action: "Serve rather than waiting to be served. Drive her to the glucose test and make the long appointment easier on her.",
  },
  29: {
    reference: "Matthew 20:26",
    action: "Greatness at home looks like carrying the load. Take the groceries and the heavy jobs because she is already carrying enough.",
  },
  30: {
    reference: "1 Corinthians 15:58",
    action: "Steady work builds a peaceful home. Say yes to one nesting project and finish the crib without making her manage you.",
  },
  31: {
    reference: "2 Timothy 1:7",
    action: "Self-control starts with preparation. Learn the difference between Braxton Hicks and labor so you can respond calmly instead of reacting.",
  },
  32: {
    reference: "John 13:15",
    action: "Follow a servant's example in the dark hours. Take the late-night chore and let her stay in bed.",
  },
  33: {
    reference: "Proverbs 16:3",
    action: "Commit the plan, then do the work. Pack the hospital bag together so she is not carrying the mental checklist alone.",
  },
  34: {
    reference: "Psalm 121:2",
    action: "God is your source of help, so you do not have to carry this alone. Install the car seat and have it checked as one calm act of preparation.",
  },
  35: {
    reference: "Galatians 5:13",
    action: "Use your freedom to serve. Set up the diaper station now so you can care for the baby without waking her for directions.",
  },
  36: {
    reference: "James 1:19",
    action: "Understand before you speak for her. Talk through the birth plan until you can explain her preferences clearly and calmly.",
  },
  37: {
    reference: "Psalm 46:1",
    action: "Be a steady refuge, not another source of pressure. Keep your phone charged and the tank full, then stay available.",
  },
  38: {
    reference: "Psalm 46:10",
    action: "Stillness is strength when every twinge feels significant. Stay calm, follow the care team's guidance, and keep your voice low.",
  },
  39: {
    reference: "Proverbs 19:11",
    action: "Slow yourself down. Do not ask for constant updates; cook dinner, rub her back, and let her set the pace.",
  },
  40: {
    reference: "Psalm 55:22",
    action: "Give your anxiety to God, then carry the pressure around her. Field family questions so she is not answering constant requests for updates.",
  },
  41: {
    reference: "Proverbs 3:5",
    action: "Trust does not mean having every answer. Follow the care team's guidance, keep your plans flexible, and stay near.",
  },
  42: {
    reference: "Isaiah 26:3",
    action: "Peace begins with where you place your attention. Pray, put the phone down, and give her calm, undivided presence.",
  },
};
