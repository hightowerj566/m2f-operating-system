// Today's Verse copy. Scripture quotations are from the ESV® Bible (The Holy
// Bible, English Standard Version®), copyright © 2001 by Crossway, a publishing
// ministry of Good News Publishers. Used by permission. All rights reserved.
// A verse plus one practical lesson for the member's current journey stage.

import { PREGNANCY_VERSE_LESSONS } from "./pregnancyVerseLessons";

export type VerseStage = "first" | "second" | "third" | "labor" | "home" | "general";

export interface DailyVerse {
  reference: string;
  text: string;
  action: string;
}

export interface VerseJourney {
  pregnancyWeek: number | null;
  babyAgeDays: number | null;
}

/** Matches the app's first post-birth phase: birth through 6 weeks. */
export const FIRST_WEEKS_HOME_DAYS = 42;

export const VERSES: Record<VerseStage, DailyVerse[]> = {
  "first": [
    {
      "reference": "Ephesians 5:25",
      "text": "Husbands, love your wives, as Christ loved the church and gave himself up for her,",
      "action": "Do one thing today that makes her day lighter, and don't bring it up."
    },
    {
      "reference": "Colossians 3:19",
      "text": "Husbands, love your wives, and do not be harsh with them.",
      "action": "If something about her irritates you, let it go and speak kindly."
    },
    {
      "reference": "1 Corinthians 16:14",
      "text": "Let all that you do be done in love.",
      "action": "Before you leave, ask what would help her most today and do that first."
    },
    {
      "reference": "John 13:34",
      "text": "A new commandment I give to you, that you love one another: just as I have loved you, you also are to love one another.",
      "action": "Put her needs ahead of your plan for the evening."
    },
    {
      "reference": "Romans 12:10",
      "text": "Love one another with brotherly affection. Outdo one another in showing honor.",
      "action": "Let her pick the plan tonight, and go along without a speech."
    },
    {
      "reference": "1 John 3:18",
      "text": "Little children, let us not love in word or talk but in deed and in truth.",
      "action": "Skip the pep talk. Take one task off her list and finish it."
    },
    {
      "reference": "Genesis 2:24",
      "text": "Therefore a man shall leave his father and his mother and hold fast to his wife, and they shall become one flesh.",
      "action": "Spend twenty minutes tonight with just her. Leave the phones in another room."
    },
    {
      "reference": "Ephesians 4:32",
      "text": "Be kind to one another, tenderhearted, forgiving one another, as God in Christ forgave you.",
      "action": "If you snapped earlier, say so and ask what she needs from you tonight."
    },
    {
      "reference": "Proverbs 3:3",
      "text": "Let not steadfast love and faithfulness forsake you; bind them around your neck; write them on the tablet of your heart.",
      "action": "Tell her one true thing you appreciate about how she is handling this season."
    },
    {
      "reference": "Ecclesiastes 4:9",
      "text": "Two are better than one, because they have a good reward for their toil.",
      "action": "Do the next household job with her, side by side."
    },
    {
      "reference": "John 15:12",
      "text": "This is my commandment, that you love one another as I have loved you.",
      "action": "Check in before you unwind. Ask how she is, then listen."
    },
    {
      "reference": "Romans 12:9",
      "text": "Let love be genuine. Abhor what is evil; hold fast to what is good.",
      "action": "Follow through on the one thing you already told her you would do."
    },
    {
      "reference": "Ephesians 5:28",
      "text": "In the same way husbands should love their wives as their own bodies. He who loves his wife loves himself.",
      "action": "Make sure she eats and rests before you sit down yourself."
    },
    {
      "reference": "Romans 13:10",
      "text": "Love does no wrong to a neighbor; therefore love is the fulfilling of the law.",
      "action": "Watch your tone tonight. If you are tired, say that instead of aiming it at her."
    }
  ],
  "second": [
    {
      "reference": "Proverbs 15:1",
      "text": "A soft answer turns away wrath, but a harsh word stirs up anger.",
      "action": "When she is frustrated, answer softly. Don't correct her first."
    },
    {
      "reference": "Proverbs 18:13",
      "text": "If one gives an answer before he hears, it is his folly and shame.",
      "action": "Let her finish the whole story before you offer a fix."
    },
    {
      "reference": "Proverbs 19:11",
      "text": "Good sense makes one slow to anger, and it is his glory to overlook an offense.",
      "action": "Let a small irritation go today."
    },
    {
      "reference": "Philippians 4:5",
      "text": "Let your reasonableness be known to everyone. The Lord is at hand;",
      "action": "Slow your voice and your pace when you walk in the door."
    },
    {
      "reference": "1 Peter 4:8",
      "text": "Above all, keep loving one another earnestly, since love covers a multitude of sins.",
      "action": "If family or plans pull at her, take her side in the small stuff."
    },
    {
      "reference": "James 1:4",
      "text": "And let steadfastness have its full effect, that you may be perfect and complete, lacking in nothing.",
      "action": "Stay with the hard part of the day instead of disappearing onto your phone."
    },
    {
      "reference": "Proverbs 14:29",
      "text": "Whoever is slow to anger has great understanding, but he who has a hasty temper exalts folly.",
      "action": "If you feel sharp, wait ten minutes before you reply."
    },
    {
      "reference": "Proverbs 17:17",
      "text": "A friend loves at all times, and a brother is born for adversity.",
      "action": "Show up for the ordinary part of her day, including the boring parts."
    },
    {
      "reference": "Ecclesiastes 3:1",
      "text": "For everything there is a season, and a time for every matter under heaven:",
      "action": "Match her energy tonight. If she is tired, keep the evening quiet."
    },
    {
      "reference": "1 Thessalonians 5:11",
      "text": "Therefore encourage one another and build one another up, just as you are doing.",
      "action": "Tell her one specific thing she did well this week."
    },
    {
      "reference": "Ecclesiastes 7:9",
      "text": "Be not quick in your spirit to become angry, for anger lodges in the heart of fools.",
      "action": "When you disagree, say what you heard before you say what you want."
    },
    {
      "reference": "Colossians 3:12",
      "text": "Put on then, as God's chosen ones, holy and beloved, compassionate hearts, kindness, humility, meekness, and patience,",
      "action": "Ask what kind of help she wants before you decide for her."
    },
    {
      "reference": "Ephesians 4:26",
      "text": "Be angry and do not sin; do not let the sun go down on your anger,",
      "action": "If you are irritated with each other, clear it before you go to sleep."
    },
    {
      "reference": "Proverbs 15:4",
      "text": "A gentle tongue is a tree of life, but perverseness in it breaks the spirit.",
      "action": "Swap one blunt comment today for a kinder way to say the same thing."
    }
  ],
  "third": [
    {
      "reference": "Mark 10:45",
      "text": "For even the Son of Man came not to be served but to serve, and to give his life as a ransom for many.",
      "action": "Take the next hard job in the house before she has to ask."
    },
    {
      "reference": "Matthew 20:26",
      "text": "It shall not be so among you. But whoever would be great among you must be your servant,",
      "action": "Own dinner, the dishes, or the laundry tonight so she can sit down."
    },
    {
      "reference": "2 Timothy 1:7",
      "text": "for God gave us a spirit not of fear but of power and love and self-control.",
      "action": "When the list gets long, pick one task and finish it calmly."
    },
    {
      "reference": "Psalm 46:1",
      "text": "God is our refuge and strength, a very present help in trouble.",
      "action": "Be the steady one in the room. Handle one worry she names."
    },
    {
      "reference": "Galatians 6:9",
      "text": "And let us not grow weary of doing good, for in due season we will reap, if we do not give up.",
      "action": "Do the helpful thing again today, even if you already did it yesterday."
    },
    {
      "reference": "Philippians 4:13",
      "text": "I can do all things through him who strengthens me.",
      "action": "Take the early or late job you have been putting off for her."
    },
    {
      "reference": "John 13:15",
      "text": "For I have given you an example, that you also should do just as I have done to you.",
      "action": "Do the chore the way she likes it, without waiting to be asked twice."
    },
    {
      "reference": "Galatians 5:13",
      "text": "For you were called to freedom, brothers. Only do not use your freedom as an opportunity for the flesh, but through love serve one another.",
      "action": "Ask what you can carry today, then do the answer."
    },
    {
      "reference": "Mark 9:35",
      "text": "And he sat down and called the twelve. And he said to them, “If anyone would be first, he must be last of all and servant of all.”",
      "action": "Let her rest. Handle the guests, the messages, or the errand."
    },
    {
      "reference": "Psalm 121:2",
      "text": "My help comes from the Lord, who made heaven and earth.",
      "action": "When you feel stretched, do the next useful thing for her instead of checking out."
    },
    {
      "reference": "1 Corinthians 15:58",
      "text": "Therefore, my beloved brothers, be steadfast, immovable, always abounding in the work of the Lord, knowing that in the Lord your labor is not in vain.",
      "action": "Keep the routine that helps her: the appointment, the bag, or the meal."
    },
    {
      "reference": "Isaiah 40:31",
      "text": "but they who wait for the Lord shall renew their strength; they shall mount up with wings like eagles; they shall run and not be weary; they shall walk and not faint.",
      "action": "Protect a quiet hour for both of you before the week gets louder."
    },
    {
      "reference": "Psalm 37:7",
      "text": "Be still before the Lord and wait patiently for him; fret not yourself over the one who prospers in his way, over the man who carries out evil devices!",
      "action": "When plans change, adjust the logistics so the extra work does not land on her."
    }
  ],
  "labor": [
    {
      "reference": "James 1:19",
      "text": "Know this, my beloved brothers: let every person be quick to hear, slow to speak, slow to anger;",
      "action": "When she talks, let her finish. Then ask what she needs from you."
    },
    {
      "reference": "Psalm 46:10",
      "text": "“Be still, and know that I am God. I will be exalted among the nations, I will be exalted in the earth!”",
      "action": "Stay close, keep your voice low, and don't fill the quiet with extra plans."
    },
    {
      "reference": "Proverbs 3:5",
      "text": "Trust in the Lord with all your heart, and do not lean on your own understanding.",
      "action": "Follow the plan you made together. Don't invent a new one in the moment."
    },
    {
      "reference": "Psalm 55:22",
      "text": "Cast your burden on the Lord, and he will sustain you; he will never permit the righteous to be moved.",
      "action": "Write the worries down, then put your attention back on her."
    },
    {
      "reference": "John 14:27",
      "text": "Peace I leave with you; my peace I give to you. Not as the world gives do I give to you. Let not your hearts be troubled, neither let them be afraid.",
      "action": "If the room gets tense, slow down. Say one calm thing, then do the next job."
    },
    {
      "reference": "Isaiah 26:3",
      "text": "You keep him in perfect peace whose mind is stayed on you, because he trusts in you.",
      "action": "Keep your phone away and your attention on her until she says otherwise."
    },
    {
      "reference": "Psalm 56:3",
      "text": "When I am afraid, I put my trust in you.",
      "action": "If you are scared, admit it to yourself, then ask what would help in the next hour."
    },
    {
      "reference": "Philippians 4:6",
      "text": "do not be anxious about anything, but in everything by prayer and supplication with thanksgiving let your requests be made known to God.",
      "action": "When your mind starts spinning, do one concrete job: water, the bag, or a calm update."
    },
    {
      "reference": "Psalm 62:1",
      "text": "For God alone my soul waits in silence; from him comes my salvation.",
      "action": "Take one slow breath before you answer, then do exactly what she asked."
    },
    {
      "reference": "Lamentations 3:23",
      "text": "they are new every morning; great is your faithfulness.",
      "action": "If the night was rough, start the morning by asking what she needs first."
    },
    {
      "reference": "Matthew 11:28",
      "text": "Come to me, all who labor and are heavy laden, and I will give you rest.",
      "action": "Guard a stretch of quiet for her. Handle the door, the texts, and the questions."
    },
    {
      "reference": "Proverbs 16:3",
      "text": "Commit your work to the Lord, and your plans will be established.",
      "action": "Decide your job in the room and do it without hovering."
    },
    {
      "reference": "Psalm 27:14",
      "text": "Wait for the Lord; be strong, and let your heart take courage; wait for the Lord!",
      "action": "Wait with her. Don't rush the clock or the conversation."
    },
    {
      "reference": "Psalm 23:1",
      "text": "The Lord is my shepherd; I shall not want.",
      "action": "Make sure she has water, a blanket, and you close by."
    }
  ],
  "home": [
    {
      "reference": "Galatians 6:2",
      "text": "Bear one another's burdens, and so fulfill the law of Christ.",
      "action": "Ask her what felt heavy today and take one thing off her list."
    },
    {
      "reference": "Psalm 127:3",
      "text": "Behold, children are a heritage from the Lord, the fruit of the womb a reward.",
      "action": "Hold the baby so she can shower, eat, or lie down."
    },
    {
      "reference": "Ecclesiastes 4:10",
      "text": "For if they fall, one will lift up his fellow. But woe to him who is alone when he falls and has not another to lift him up!",
      "action": "If she is struggling, take the next feed, diaper, or pile of dishes."
    },
    {
      "reference": "Hebrews 10:24",
      "text": "And let us consider how to stir up one another to love and good works,",
      "action": "Text one person who offered help and give them one specific job today."
    },
    {
      "reference": "Mark 6:31",
      "text": "And he said to them, “Come away by yourselves to a desolate place and rest a while.” For many were coming and going, and they had no leisure even to eat.",
      "action": "Block a real rest window for her and keep the house quiet while she takes it."
    },
    {
      "reference": "Psalm 103:13",
      "text": "As a father shows compassion to his children, so the Lord shows compassion to those who fear him.",
      "action": "When the baby cries, take a turn before you ask her to."
    },
    {
      "reference": "Proverbs 22:6",
      "text": "Train up a child in the way he should go; even when he is old he will not depart from it.",
      "action": "Do one baby-care task the way you agreed, start to finish."
    },
    {
      "reference": "Colossians 3:21",
      "text": "Fathers, do not provoke your children, lest they become discouraged.",
      "action": "Keep your voice soft with her and with the baby, especially when you are tired."
    },
    {
      "reference": "1 Thessalonians 5:14",
      "text": "And we urge you, brothers, admonish the idle, encourage the fainthearted, help the weak, be patient with them all.",
      "action": "Give her the longer sleep stretch tonight and take the shorter one."
    },
    {
      "reference": "Romans 12:13",
      "text": "Contribute to the needs of the saints and seek to show hospitality.",
      "action": "If she needs a quiet house, thank a visitor and send them home."
    },
    {
      "reference": "Isaiah 40:11",
      "text": "He will tend his flock like a shepherd; he will gather the lambs in his arms; he will carry them in his bosom, and gently lead those that are with young.",
      "action": "Bring her water and food before she has to ask, then take the baby."
    },
    {
      "reference": "Psalm 4:8",
      "text": "In peace I will both lie down and sleep; for you alone, O Lord, make me dwell in safety.",
      "action": "Set up the night so she can actually lie down."
    },
    {
      "reference": "Matthew 11:29",
      "text": "Take my yoke upon you, and learn from me, for I am gentle and lowly in heart, and you will find rest for your souls.",
      "action": "Move slower than you want to. Gentle hands, quiet voice, then let her rest."
    },
    {
      "reference": "Hebrews 13:16",
      "text": "Do not neglect to do good and to share what you have, for such sacrifices are pleasing to God.",
      "action": "Accept help. Ask a friend to drop a meal or run one errand."
    }
  ],
  "general": [
    {
      "reference": "Micah 6:8",
      "text": "He has told you, O man, what is good; and what does the Lord require of you but to do justice, and to love kindness, and to walk humbly with your God?",
      "action": "Do the fair thing at home today and take a job she usually carries."
    },
    {
      "reference": "Proverbs 3:6",
      "text": "In all your ways acknowledge him, and he will make straight your paths.",
      "action": "Before you decide something that affects her, say it out loud and decide together."
    },
    {
      "reference": "Ephesians 5:33",
      "text": "However, let each one of you love his wife as himself, and let the wife see that she respects her husband.",
      "action": "Speak well of her around other people, and be warm when you are alone."
    },
    {
      "reference": "Proverbs 27:17",
      "text": "Iron sharpens iron, and one man sharpens another.",
      "action": "Ask one trusted friend how he shows up at home, then try one idea tonight."
    },
    {
      "reference": "Romans 12:15",
      "text": "Rejoice with those who rejoice, weep with those who weep.",
      "action": "Match her mood. Celebrate what went well, or sit with her if the day was hard."
    },
    {
      "reference": "Colossians 3:23",
      "text": "Whatever you do, work heartily, as for the Lord and not for men,",
      "action": "Finish one home task all the way, so she does not have to check it."
    },
    {
      "reference": "Proverbs 20:7",
      "text": "The righteous who walks in his integrity— blessed are his children after him!",
      "action": "Keep the small promise you made her."
    },
    {
      "reference": "1 John 4:7",
      "text": "Beloved, let us love one another, for love is from God, and whoever loves has been born of God and knows God.",
      "action": "Lead with a kind word and a useful action before you bring up a problem."
    },
    {
      "reference": "Matthew 7:12",
      "text": "So whatever you wish that others would do to you, do also to them, for this is the Law and the Prophets.",
      "action": "Treat her the way you want to be treated on a tired day."
    },
    {
      "reference": "Ecclesiastes 4:12",
      "text": "And though a man might prevail against one who is alone, two will withstand him—a threefold cord is not quickly broken.",
      "action": "Don't carry the week alone. Ask her what to share, and ask one other person for help."
    },
    {
      "reference": "Proverbs 4:23",
      "text": "Keep your heart with all vigilance, for from it flow the springs of life.",
      "action": "Notice what is making you short with her, and deal with that before you walk in."
    },
    {
      "reference": "Romans 15:2",
      "text": "Let each of us please his neighbor for his good, to build him up.",
      "action": "Pick the option that is better for her."
    },
    {
      "reference": "1 Corinthians 10:24",
      "text": "Let no one seek his own good, but the good of his neighbor.",
      "action": "Find one need of hers you have been walking past, and meet it today."
    },
    {
      "reference": "Psalm 127:1",
      "text": "Unless the Lord builds the house, those who build it labor in vain. Unless the Lord watches over the city, the watchman stays awake in vain.",
      "action": "Make the house calmer today: fewer extra plans, and you home when you said you would be."
    }
  ],
};

/**
 * Pregnancy week uses the same 40-week clock as the rest of the app.
 * Week 37 and later is the labor window. A recorded birth in the first 6 weeks
 * uses the home pool. No due date, or a baby older than that window, uses general.
 */
export function selectVerseStage(input: VerseJourney): VerseStage {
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

/** Same stage, calendar date and journey offset always return the same verse. */
export function verseForDay(stage: VerseStage, isoDate: string, journeyOffset = 0): DailyVerse {
  const pool = VERSES[stage];
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match || pool.length === 0) return pool[0];
  const day = Math.floor(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])) / 86400000);
  const index = (((day + Math.trunc(journeyOffset)) % pool.length) + pool.length) % pool.length;
  return pool[index];
}

const VERSE_BY_REFERENCE = new Map(
  Object.values(VERSES).flat().map((verse) => [verse.reference, verse]),
);

/**
 * Pregnancy uses a deliberate verse-and-lesson pair for each week. Keeping the
 * pair together all week prevents an unrelated rotating verse from being
 * attached to the lesson. Home and general guidance still rotate by date.
 */
export function verseForJourney(input: VerseJourney, isoDate: string): DailyVerse {
  if (input.babyAgeDays == null && input.pregnancyWeek != null) {
    const week = Math.min(42, Math.max(4, Math.trunc(input.pregnancyWeek)));
    const pairing = PREGNANCY_VERSE_LESSONS[week];
    const verse = VERSE_BY_REFERENCE.get(pairing?.reference);
    if (verse && pairing) return { ...verse, action: pairing.action };
  }

  const stage = selectVerseStage(input);
  const journeyOffset = stage === "home"
    ? Math.floor(Math.max(0, input.babyAgeDays ?? 0) / 7)
    : 0;
  return verseForDay(stage, isoDate, journeyOffset);
}
