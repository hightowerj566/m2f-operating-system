// Today's Verse copy. World English Bible (public domain), quoted in full.
// A verse plus one practical line for the day. Not a teaching note.

export type VerseStage = "first" | "second" | "third" | "labor" | "home" | "general";

export interface DailyVerse {
  reference: string;
  text: string;
  action: string;
}

/** Matches the app's first post-birth phase: birth through 6 weeks. */
export const FIRST_WEEKS_HOME_DAYS = 42;

export const VERSES: Record<VerseStage, DailyVerse[]> = {
  "first": [
    {
      "reference": "Ephesians 5:25",
      "text": "Husbands, love your wives, even as Christ also loved the assembly, and gave himself up for it;",
      "action": "Do one thing today that makes her day lighter, and don't bring it up."
    },
    {
      "reference": "Colossians 3:19",
      "text": "Husbands, love your wives, and don’t be bitter against them.",
      "action": "If something about her irritates you, let it go and speak kindly."
    },
    {
      "reference": "1 Corinthians 16:14",
      "text": "Let all that you do be done in love.",
      "action": "Before you leave, ask what would help her most today and do that first."
    },
    {
      "reference": "John 13:34",
      "text": "A new commandment I give to you, that you love one another. Just as I have loved you, you also love one another.",
      "action": "Put her needs ahead of your plan for the evening."
    },
    {
      "reference": "Romans 12:10",
      "text": "In love of the brothers be tenderly affectionate to one another; in honor preferring one another;",
      "action": "Let her pick the plan tonight, and go along without a speech."
    },
    {
      "reference": "1 John 3:18",
      "text": "My little children, let’s not love in word only, or with the tongue only, but in deed and truth.",
      "action": "Skip the pep talk. Take one task off her list and finish it."
    },
    {
      "reference": "Genesis 2:24",
      "text": "Therefore a man will leave his father and his mother, and will join with his wife, and they will be one flesh.",
      "action": "Spend twenty minutes tonight with just her. Leave the phones in another room."
    },
    {
      "reference": "Ephesians 4:32",
      "text": "And be kind to one another, tender hearted, forgiving each other, just as God also in Christ forgave you.",
      "action": "If you snapped earlier, say so and ask what she needs from you tonight."
    },
    {
      "reference": "Proverbs 3:3",
      "text": "Don’t let kindness and truth forsake you. Bind them around your neck. Write them on the tablet of your heart.",
      "action": "Tell her one true thing you appreciate about how she is handling this season."
    },
    {
      "reference": "Ecclesiastes 4:9",
      "text": "Two are better than one, because they have a good reward for their labor.",
      "action": "Do the next household job with her, side by side."
    },
    {
      "reference": "John 15:12",
      "text": "“This is my commandment, that you love one another, even as I have loved you.",
      "action": "Check in before you unwind. Ask how she is, then listen."
    },
    {
      "reference": "Romans 12:9",
      "text": "Let love be without hypocrisy. Abhor that which is evil. Cling to that which is good.",
      "action": "Follow through on the one thing you already told her you would do."
    },
    {
      "reference": "Ephesians 5:28",
      "text": "Even so husbands also ought to love their own wives as their own bodies. He who loves his own wife loves himself.",
      "action": "Make sure she eats and rests before you sit down yourself."
    },
    {
      "reference": "Romans 13:10",
      "text": "Love doesn’t harm a neighbor. Love therefore is the fulfillment of the law.",
      "action": "Watch your tone tonight. If you are tired, say that instead of aiming it at her."
    }
  ],
  "second": [
    {
      "reference": "Proverbs 15:1",
      "text": "A gentle answer turns away wrath, but a harsh word stirs up anger.",
      "action": "When she is frustrated, answer softly. Don't correct her first."
    },
    {
      "reference": "Proverbs 18:13",
      "text": "He who gives answer before he hears, that is folly and shame to him.",
      "action": "Let her finish the whole story before you offer a fix."
    },
    {
      "reference": "Proverbs 19:11",
      "text": "The discretion of a man makes him slow to anger. It is his glory to overlook an offense.",
      "action": "Let a small irritation go today."
    },
    {
      "reference": "Philippians 4:5",
      "text": "Let your gentleness be known to all men. The Lord is at hand.",
      "action": "Slow your voice and your pace when you walk in the door."
    },
    {
      "reference": "1 Peter 4:8",
      "text": "And above all things be earnest in your love among yourselves, for love covers a multitude of sins.",
      "action": "If family or plans pull at her, take her side in the small stuff."
    },
    {
      "reference": "James 1:4",
      "text": "Let endurance have its perfect work, that you may be perfect and complete, lacking in nothing.",
      "action": "Stay with the hard part of the day instead of disappearing onto your phone."
    },
    {
      "reference": "Proverbs 14:29",
      "text": "He who is slow to anger has great understanding, but he who has a quick temper displays folly.",
      "action": "If you feel sharp, wait ten minutes before you reply."
    },
    {
      "reference": "Proverbs 17:17",
      "text": "A friend loves at all times; and a brother is born for adversity.",
      "action": "Show up for the ordinary part of her day, including the boring parts."
    },
    {
      "reference": "Ecclesiastes 3:1",
      "text": "For everything there is a season, and a time for every purpose under heaven:",
      "action": "Match her energy tonight. If she is tired, keep the evening quiet."
    },
    {
      "reference": "1 Thessalonians 5:11",
      "text": "Therefore exhort one another, and build each other up, even as you also do.",
      "action": "Tell her one specific thing she did well this week."
    },
    {
      "reference": "Ecclesiastes 7:9",
      "text": "Don’t be hasty in your spirit to be angry, for anger rests in the bosom of fools.",
      "action": "When you disagree, say what you heard before you say what you want."
    },
    {
      "reference": "Colossians 3:12",
      "text": "Put on therefore, as God’s chosen ones, holy and beloved, a heart of compassion, kindness, lowliness, humility, and perseverance;",
      "action": "Ask what kind of help she wants before you decide for her."
    },
    {
      "reference": "Ephesians 4:26",
      "text": "“Be angry, and don’t sin.” Don’t let the sun go down on your wrath,",
      "action": "If you are irritated with each other, clear it before you go to sleep."
    },
    {
      "reference": "Proverbs 15:4",
      "text": "A gentle tongue is a tree of life, but deceit in it crushes the spirit.",
      "action": "Swap one blunt comment today for a kinder way to say the same thing."
    }
  ],
  "third": [
    {
      "reference": "Mark 10:45",
      "text": "For the Son of Man also came not to be served, but to serve, and to give his life as a ransom for many.”",
      "action": "Take the next hard job in the house before she has to ask."
    },
    {
      "reference": "Matthew 20:26",
      "text": "It shall not be so among you, but whoever desires to become great among you shall be your servant.",
      "action": "Own dinner, the dishes, or the laundry tonight so she can sit down."
    },
    {
      "reference": "2 Timothy 1:7",
      "text": "For God didn’t give us a spirit of fear, but of power, love, and self-control.",
      "action": "When the list gets long, pick one task and finish it calmly."
    },
    {
      "reference": "Psalm 46:1",
      "text": "God is our refuge and strength, a very present help in trouble.",
      "action": "Be the steady one in the room. Handle one worry she names."
    },
    {
      "reference": "Galatians 6:9",
      "text": "Let us not be weary in doing good, for we will reap in due season, if we don’t give up.",
      "action": "Do the helpful thing again today, even if you already did it yesterday."
    },
    {
      "reference": "Philippians 4:13",
      "text": "I can do all things through Christ, who strengthens me.",
      "action": "Take the early or late job you have been putting off for her."
    },
    {
      "reference": "John 13:15",
      "text": "For I have given you an example, that you also should do as I have done to you.",
      "action": "Do the chore the way she likes it, without waiting to be asked twice."
    },
    {
      "reference": "Galatians 5:13",
      "text": "For you, brothers, were called for freedom. Only don’t use your freedom for gain to the flesh, but through love be servants to one another.",
      "action": "Ask what you can carry today, then do the answer."
    },
    {
      "reference": "Mark 9:35",
      "text": "He sat down, and called the twelve; and he said to them, “If any man wants to be first, he shall be last of all, and servant of all.”",
      "action": "Let her rest. Handle the guests, the messages, or the errand."
    },
    {
      "reference": "Psalm 121:2",
      "text": "My help comes from Yahweh, who made heaven and earth.",
      "action": "When you feel stretched, do the next useful thing for her instead of checking out."
    },
    {
      "reference": "1 Corinthians 15:58",
      "text": "Therefore, my beloved brothers, be steadfast, immovable, always abounding in the Lord’s work, because you know that your labor is not in vain in the Lord.",
      "action": "Keep the routine that helps her: the appointment, the bag, or the meal."
    },
    {
      "reference": "Isaiah 40:31",
      "text": "But those who wait for Yahweh will renew their strength. They will mount up with wings like eagles. They will run, and not be weary. They will walk, and not faint.",
      "action": "Protect a quiet hour for both of you before the week gets louder."
    },
    {
      "reference": "Psalm 37:7",
      "text": "Rest in Yahweh, and wait patiently for him. Don’t fret because of him who prospers in his way, because of the man who makes wicked plots happen.",
      "action": "When plans change, adjust the logistics so the extra work does not land on her."
    }
  ],
  "labor": [
    {
      "reference": "James 1:19",
      "text": "So, then, my beloved brothers, let every man be swift to hear, slow to speak, and slow to anger;",
      "action": "When she talks, let her finish. Then ask what she needs from you."
    },
    {
      "reference": "Psalm 46:10",
      "text": "“Be still, and know that I am God. I will be exalted among the nations. I will be exalted in the earth.”",
      "action": "Stay close, keep your voice low, and don't fill the quiet with extra plans."
    },
    {
      "reference": "Proverbs 3:5",
      "text": "Trust in Yahweh with all your heart, and don’t lean on your own understanding.",
      "action": "Follow the plan you made together. Don't invent a new one in the moment."
    },
    {
      "reference": "Psalm 55:22",
      "text": "Cast your burden on Yahweh, and he will sustain you. He will never allow the righteous to be moved.",
      "action": "Write the worries down, then put your attention back on her."
    },
    {
      "reference": "John 14:27",
      "text": "Peace I leave with you. My peace I give to you; not as the world gives, give I to you. Don’t let your heart be troubled, neither let it be fearful.",
      "action": "If the room gets tense, slow down. Say one calm thing, then do the next job."
    },
    {
      "reference": "Isaiah 26:3",
      "text": "You will keep whoever’s mind is steadfast in perfect peace, because he trusts in you.",
      "action": "Keep your phone away and your attention on her until she says otherwise."
    },
    {
      "reference": "Psalm 56:3",
      "text": "When I am afraid, I will put my trust in you.",
      "action": "If you are scared, admit it to yourself, then ask what would help in the next hour."
    },
    {
      "reference": "Philippians 4:6",
      "text": "In nothing be anxious, but in everything, by prayer and petition with thanksgiving, let your requests be made known to God.",
      "action": "When your mind starts spinning, do one concrete job: water, the bag, or a calm update."
    },
    {
      "reference": "Psalm 62:1",
      "text": "My soul rests in God alone. My salvation is from him.",
      "action": "Take one slow breath before you answer, then do exactly what she asked."
    },
    {
      "reference": "Lamentations 3:23",
      "text": "They are new every morning. Great is your faithfulness.",
      "action": "If the night was rough, start the morning by asking what she needs first."
    },
    {
      "reference": "Matthew 11:28",
      "text": "“Come to me, all you who labor and are heavily burdened, and I will give you rest.",
      "action": "Guard a stretch of quiet for her. Handle the door, the texts, and the questions."
    },
    {
      "reference": "Proverbs 16:3",
      "text": "Commit your deeds to Yahweh, and your plans shall succeed.",
      "action": "Decide your job in the room and do it without hovering."
    },
    {
      "reference": "Psalm 27:14",
      "text": "Wait for Yahweh. Be strong, and let your heart take courage. Yes, wait for Yahweh.",
      "action": "Wait with her. Don't rush the clock or the conversation."
    },
    {
      "reference": "Psalm 23:1",
      "text": "Yahweh is my shepherd: I shall lack nothing.",
      "action": "Make sure she has water, a blanket, and you close by."
    }
  ],
  "home": [
    {
      "reference": "Galatians 6:2",
      "text": "Bear one another’s burdens, and so fulfill the law of Christ.",
      "action": "Ask her what felt heavy today and take one thing off her list."
    },
    {
      "reference": "Psalm 127:3",
      "text": "Behold, children are a heritage of Yahweh. The fruit of the womb is his reward.",
      "action": "Hold the baby so she can shower, eat, or lie down."
    },
    {
      "reference": "Ecclesiastes 4:10",
      "text": "For if they fall, the one will lift up his fellow; but woe to him who is alone when he falls, and doesn’t have another to lift him up.",
      "action": "If she is struggling, take the next feed, diaper, or pile of dishes."
    },
    {
      "reference": "Hebrews 10:24",
      "text": "Let us consider how to provoke one another to love and good works,",
      "action": "Text one person who offered help and give them one specific job today."
    },
    {
      "reference": "Mark 6:31",
      "text": "He said to them, “You come apart into a deserted place, and rest awhile.” For there were many coming and going, and they had no leisure so much as to eat.",
      "action": "Block a real rest window for her and keep the house quiet while she takes it."
    },
    {
      "reference": "Psalm 103:13",
      "text": "Like a father has compassion on his children, so Yahweh has compassion on those who fear him.",
      "action": "When the baby cries, take a turn before you ask her to."
    },
    {
      "reference": "Proverbs 22:6",
      "text": "Train up a child in the way he should go, and when he is old he will not depart from it.",
      "action": "Do one baby-care task the way you agreed, start to finish."
    },
    {
      "reference": "Colossians 3:21",
      "text": "Fathers, don’t provoke your children, so that they won’t be discouraged.",
      "action": "Keep your voice soft with her and with the baby, especially when you are tired."
    },
    {
      "reference": "1 Thessalonians 5:14",
      "text": "We exhort you, brothers, admonish the disorderly, encourage the faint-hearted, support the weak, be patient toward all.",
      "action": "Give her the longer sleep stretch tonight and take the shorter one."
    },
    {
      "reference": "Romans 12:13",
      "text": "contributing to the needs of the saints; given to hospitality.",
      "action": "If she needs a quiet house, thank a visitor and send them home."
    },
    {
      "reference": "Isaiah 40:11",
      "text": "He will feed his flock like a shepherd. He will gather the lambs in his arm, and carry them in his bosom. He will gently lead those who have their young.",
      "action": "Bring her water and food before she has to ask, then take the baby."
    },
    {
      "reference": "Psalm 4:8",
      "text": "In peace I will both lay myself down and sleep, for you, Yahweh alone, make me live in safety.",
      "action": "Set up the night so she can actually lie down."
    },
    {
      "reference": "Matthew 11:29",
      "text": "Take my yoke upon you, and learn from me, for I am gentle and humble in heart; and you will find rest for your souls.",
      "action": "Move slower than you want to. Gentle hands, quiet voice, then let her rest."
    },
    {
      "reference": "Hebrews 13:16",
      "text": "But don’t forget to be doing good and sharing, for with such sacrifices God is well pleased.",
      "action": "Accept help. Ask a friend to drop a meal or run one errand."
    }
  ],
  "general": [
    {
      "reference": "Micah 6:8",
      "text": "He has shown you, O man, what is good. What does Yahweh require of you, but to act justly, to love mercy, and to walk humbly with your God?",
      "action": "Do the fair thing at home today and take a job she usually carries."
    },
    {
      "reference": "Proverbs 3:6",
      "text": "In all your ways acknowledge him, and he will make your paths straight.",
      "action": "Before you decide something that affects her, say it out loud and decide together."
    },
    {
      "reference": "Ephesians 5:33",
      "text": "Nevertheless each of you must also love his own wife even as himself; and let the wife see that she respects her husband.",
      "action": "Speak well of her around other people, and be warm when you are alone."
    },
    {
      "reference": "Proverbs 27:17",
      "text": "Iron sharpens iron; so a man sharpens his friend’s countenance.",
      "action": "Ask one trusted friend how he shows up at home, then try one idea tonight."
    },
    {
      "reference": "Romans 12:15",
      "text": "Rejoice with those who rejoice. Weep with those who weep.",
      "action": "Match her mood. Celebrate what went well, or sit with her if the day was hard."
    },
    {
      "reference": "Colossians 3:23",
      "text": "And whatever you do, work heartily, as for the Lord, and not for men,",
      "action": "Finish one home task all the way, so she does not have to check it."
    },
    {
      "reference": "Proverbs 20:7",
      "text": "A righteous man walks in integrity. Blessed are his children after him.",
      "action": "Keep the small promise you made her."
    },
    {
      "reference": "1 John 4:7",
      "text": "Beloved, let us love one another, for love is of God; and everyone who loves has been born of God, and knows God.",
      "action": "Lead with a kind word and a useful action before you bring up a problem."
    },
    {
      "reference": "Matthew 7:12",
      "text": "Therefore whatever you desire for men to do to you, you shall also do to them; for this is the law and the prophets.",
      "action": "Treat her the way you want to be treated on a tired day."
    },
    {
      "reference": "Ecclesiastes 4:12",
      "text": "If a man prevails against one who is alone, two shall withstand him; and a threefold cord is not quickly broken.",
      "action": "Don't carry the week alone. Ask her what to share, and ask one other person for help."
    },
    {
      "reference": "Proverbs 4:23",
      "text": "Keep your heart with all diligence, for out of it is the wellspring of life.",
      "action": "Notice what is making you short with her, and deal with that before you walk in."
    },
    {
      "reference": "Romans 15:2",
      "text": "Let each one of us please his neighbor for that which is good, to be building him up.",
      "action": "Pick the option that is better for her."
    },
    {
      "reference": "1 Corinthians 10:24",
      "text": "Let no one seek his own, but each one his neighbor’s good.",
      "action": "Find one need of hers you have been walking past, and meet it today."
    },
    {
      "reference": "Psalm 127:1",
      "text": "Unless Yahweh builds the house, they labor in vain who build it. Unless Yahweh watches over the city, the watchman guards it in vain.",
      "action": "Make the house calmer today: fewer extra plans, and you home when you said you would be."
    }
  ]
};

/**
 * Pregnancy week uses the same 40-week clock as the rest of the app.
 * Week 37 and later is the labor window. A recorded birth in the first 6 weeks
 * uses the home pool. No due date, or a baby older than that window, uses general.
 */
export function selectVerseStage(input: {
  pregnancyWeek: number | null;
  babyAgeDays: number | null;
}): VerseStage {
  if (input.babyAgeDays != null) {
    return input.babyAgeDays < FIRST_WEEKS_HOME_DAYS ? "home" : "general";
  }
  const week = input.pregnancyWeek;
  if (week == null) return "general";
  if (week >= 37) return "labor";
  if (week <= 13) return "first";
  if (week <= 27) return "second";
  return "third";
}

/** Same stage and calendar date always return the same verse. */
export function verseForDay(stage: VerseStage, isoDate: string): DailyVerse {
  const pool = VERSES[stage];
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match || pool.length === 0) return pool[0];
  const day = Math.floor(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])) / 86400000);
  const index = ((day % pool.length) + pool.length) % pool.length;
  return pool[index];
}
