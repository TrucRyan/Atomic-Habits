import { useState, useEffect } from "react";

const COLORS = {
  bg: "#07090C",
  surface: "#0D1117",
  border: "#161D27",
  muted: "#3A4A5A",
  text: "#E8EEF4",
  sub: "#8096AA",
  law1: "#B5E853",
  law2: "#E8A54B",
  law3: "#5BB8D4",
  law4: "#C87EAB",
};

const fourLaws = [
  {
    n: "01", law: "Make It Obvious", inverse: "Make It Invisible",
    color: "#B5E853", stage: "CUE", icon: "◎",
    tagline: "You can't act on a habit you don't notice.",
    description: "The foundation of every habit is awareness. Your brain runs on autopilot — it needs clear signals to fire the right behaviors. Most habits are so routine you've stopped seeing them at all.",
    techniques: [
      { name: "Implementation Intention", formula: "I will [BEHAVIOR] at [TIME] in [LOCATION]", example: '"I will meditate for 2 minutes at 7am sitting at my desk."', why: "Time and location are the two most common cues. Being specific about both doubles follow-through rates in peer-reviewed studies." },
      { name: "Habit Stacking", formula: "After I [CURRENT HABIT], I will [NEW HABIT]", example: '"After I pour my morning coffee, I will write one sentence in my journal."', why: "You anchor the new habit to something already automatic — borrowing the momentum of an existing routine." },
      { name: "Environment Design", formula: "Make good cues obvious. Make bad cues invisible.", example: "Leave your running shoes by the door. Put the guitar on its stand. Hide the remote in a drawer.", why: "Every habit is context-dependent. Design the environment so the right thing is the obvious thing." },
      { name: "Habit Scorecard", formula: "List your daily habits. Mark each +, −, or =", example: "Wake up (=) → check phone (−) → make bed (+) → coffee (+) → scroll Instagram (−)", why: "You cannot change what you don't notice. Awareness is always Step 0." },
    ],
    inverseTips: ["Remove the cue from your environment entirely", "Out of sight, out of mind is neurologically accurate", "Delete the app. Move the TV. Hide the snacks.", "Reduce exposure to every trigger of the unwanted habit"],
    quote: "Until you make the unconscious conscious, it will direct your life and you will call it fate.",
  },
  {
    n: "02", law: "Make It Attractive", inverse: "Make It Unattractive",
    color: "#E8A54B", stage: "CRAVING", icon: "◈",
    tagline: "The more attractive an opportunity, the more likely it becomes a habit.",
    description: "Habits are dopamine-driven feedback loops. Dopamine fires not just when you experience pleasure, but when you anticipate it. The anticipation of reward — not the reward itself — is what drives action.",
    techniques: [
      { name: "Temptation Bundling", formula: "Pair something you WANT with something you NEED", example: '"Only watch your favorite show while on the treadmill."', why: "You get the pleasure only while doing the necessary thing. Cravings drive action." },
      { name: "Join a Culture", formula: "Join a group where your desired behavior is the norm", example: "Join a running club, a writing group, or a sober community.", why: "We imitate three groups: the close, the many, and the powerful. Culture shapes what we find attractive." },
      { name: "Create a Motivation Ritual", formula: "Do something you enjoy immediately before a hard habit", example: "Play your pump-up song before every workout — and only before workouts.", why: "You train your brain to associate the cue with peak energy. Then summon that feeling on demand." },
      { name: "Reframe Your Mindset", formula: "Shift from 'have to' → 'get to'", example: '"I get to run today" vs "I have to run today." Same action. Completely different craving.', why: "Highlighting the benefits of a habit rather than its demands changes its emotional valence entirely." },
    ],
    inverseTips: ["Focus on the cost, not the pleasure of the bad habit", "Highlight every long-term consequence in vivid detail", "Associate the habit with pain: 'Every time I scroll, I'm stealing from my future self'", "Find a community where the habit is unwelcome or embarrassing"],
    quote: "The cause of your habits is the prediction that precedes them — the craving that comes before the action.",
  },
  {
    n: "03", law: "Make It Easy", inverse: "Make It Difficult",
    color: "#5BB8D4", stage: "RESPONSE", icon: "◇",
    tagline: "The best habit is the one that requires the least friction.",
    description: "Motion feels like progress. Action produces results. Most people plan, research, and organize — but never actually do the habit. The key insight: repetition matters more than perfection. Frequency builds the neural pathway, not quality.",
    techniques: [
      { name: "The Two-Minute Rule", formula: "Scale any habit down to under 2 minutes to start", example: '"Read every night" → "Read one page." "Run 3 miles" → "Put on running shoes."', why: "A habit must be established before it can be expanded. The 2-minute gateway makes starting automatic." },
      { name: "Reduce Friction", formula: "Decrease every step between you and the good habit", example: "Sleep in workout clothes. Prepare tomorrow's meal tonight. Keep the guitar in the room.", why: "The amount of effort required to perform an action determines the probability you'll do it." },
      { name: "Prime the Environment", formula: "Set up your environment for tomorrow tonight", example: "Place journal and pen on the desk. Fill the water bottle. Load the barbell the night before.", why: "Design your defaults. When the environment is already set up, the easy option is the right option." },
      { name: "Decisive Moments", formula: "Optimize the small choices that cascade into your entire day", example: "Choosing to cook vs. order out sets your whole evening's trajectory. That one moment matters most.", why: "Habits are chains. One choice opens a path. The 'decisive moment' sets the options available to you next." },
    ],
    inverseTips: ["Increase friction — add steps between you and the bad habit", "Use a commitment device: make future action harder in advance", "Delete apps, put the remote in another room, unplug the device", "One-time choices that automate future behavior are the most powerful tool you have"],
    quote: "You do not rise to the level of your goals. You fall to the level of your systems.",
  },
  {
    n: "04", law: "Make It Satisfying", inverse: "Make It Unsatisfying",
    color: "#C87EAB", stage: "REWARD", icon: "◉",
    tagline: "What is immediately rewarded is repeated. What is punished is avoided.",
    description: "The human brain evolved to prioritize immediate rewards over delayed ones. This is the cardinal rule of behavior change. The last step — how the habit ends — is what determines whether you return. Build in immediate satisfaction.",
    techniques: [
      { name: "Immediate Reward", formula: "Give yourself a small reward after completing the habit", example: '"After my workout, I get 20 minutes of my show — only then."', why: "The ending of a behavior is what gets encoded. Make the final moment feel good." },
      { name: "Habit Tracking", formula: "Don't break the chain", example: "Mark an X on the calendar every day you complete the habit. The streak becomes its own motivation.", why: "Progress is intrinsically satisfying. Visual evidence of effort creates its own reward loop." },
      { name: "Never Miss Twice", formula: "Missing once is an accident. Missing twice starts a new habit.", example: "Miss Monday? You show up Tuesday without exception. The recovery matters more than the miss.", why: "Lost days hurt more than good days help. The spiral after missing — not the miss itself — is the real danger." },
      { name: "The Goldilocks Rule", formula: "Work at the edge of your current ability — not below, not above", example: "Too easy = boredom. Too hard = anxiety. Right at 4% above current skill = flow.", why: "Peak motivation and satisfaction occur at the precise edge of ability. Design habits that scale with you." },
    ],
    inverseTips: ["Use an accountability partner with real social cost for slipping", "Create a habit contract: write the penalty before starting", "Make the immediate cost of the bad habit visible and real-time", "Social consequences are more powerful than any other deterrent"],
    quote: "The first three laws increase the odds a behavior will be performed. The fourth makes it repeated forever.",
  },
];

const inverseLaws = [
  {
    n: "01", law: "Make It Invisible", paired: "Make It Obvious",
    color: "#E05C5C", stage: "CUE", icon: "◎",
    tagline: "You can't repeat a habit you can't see.",
    description: "Bad habits are triggered by cues in your environment. Most of the time, you're not weak — you're just exposed. Reduce exposure to the cue and the habit fires far less often. This is the single most reliable way to break a habit.",
    techniques: [
      { name: "Remove the Cue", formula: "Identify the trigger. Then eliminate it from your environment.", example: '"I always scroll in bed" → leave the phone charging in another room overnight.', why: "Self-control is a short-term strategy, not a long-term one. Disciplined people structure their lives so they don't require heroic willpower." },
      { name: "Environmental Reset", formula: "Redesign the space where the habit happens.", example: "If you snack at your desk, never eat at your desk again. Eat in the kitchen only. The space stops cueing the behavior.", why: "Context becomes the cue. Change the context, and you change which habits fire automatically." },
      { name: "Digital Friction", formula: "Add steps between you and the trigger.", example: "Log out of the app every time. Delete it. Move it to a folder on the last screen. Use a grayscale filter.", why: "Every extra tap is a chance for your slow, conscious brain to intervene before the autopilot habit fires." },
      { name: "Reduce Exposure", formula: "Cut contact with the triggering source.", example: "Unfollow accounts that trigger comparison. Mute the group chat that pulls you in. Avoid the aisle entirely.", why: "You don't have to fight a craving you never feel. The willpower you save is willpower you have for harder things." },
    ],
    quote: "Make it invisible. Reduce exposure. Remove the cues of your bad habits from your environment.",
  },
  {
    n: "02", law: "Make It Unattractive", paired: "Make It Attractive",
    color: "#E08C5C", stage: "CRAVING", icon: "◈",
    tagline: "Reframe the craving until the habit loses its grip.",
    description: "Bad habits feel attractive because of the predicted reward — relief, escape, pleasure. Until you change what the habit means to you, willpower will fail. The craving must be rewired before the behavior can change.",
    techniques: [
      { name: "Highlight the Cost", formula: "Make the long-term consequence felt right now.", example: '"Every cigarette steals 11 minutes of my life." "Every late-night scroll costs tomorrow\'s energy."', why: "The brain values immediate over delayed. Bringing future costs into the present makes them weigh on the decision." },
      { name: "Reframe the Story", formula: "Stop saying 'I have to'. Start saying 'I get to give this up'.", example: '"I don\'t need to scroll — I get to reclaim my evenings." Reframe restriction as freedom.', why: "The same action with a different frame triggers different emotion. Mindset is a craving lever — not just self-talk." },
      { name: "Find a Hostile Culture", formula: "Surround yourself with people for whom this habit is uncool.", example: "Join sober communities, fitness groups, or accountability circles where the bad habit is the exception, not the norm.", why: "We absorb the standards of those around us. Belonging to a group where the habit is rejected makes the habit naturally unattractive." },
      { name: "Examine the Underneath", formula: "What need is this habit actually meeting?", example: "Doomscrolling = soothing anxiety. Junk food = relieving stress. Drinking = avoiding loneliness. Identify the real need.", why: "You can't simply remove a habit — you have to replace what it was giving you. Find the underlying need and meet it more directly." },
    ],
    quote: "A craving is just a desire to change your internal state. Find what state you're chasing — then meet it differently.",
  },
  {
    n: "03", law: "Make It Difficult", paired: "Make It Easy",
    color: "#5C8EE0", stage: "RESPONSE", icon: "◇",
    tagline: "Increase friction until the habit isn't worth the effort.",
    description: "Habits scale with friction. The easier a habit is, the more often it happens. Reverse this: introduce just enough difficulty between you and the bad habit, and the rate of occurrence drops dramatically — without requiring willpower in the moment.",
    techniques: [
      { name: "Use a Commitment Device", formula: "Make a one-time choice now that prevents future bad behavior.", example: "Set up automatic savings. Use website blockers. Give your card to your partner. Buy in single servings only.", why: "Commitment devices lock in your future behavior when your motivation is high — protecting you from yourself when motivation drops." },
      { name: "Increase the Steps", formula: "Add real obstacles between trigger and action.", example: "Unplug the TV after every use. Put the snack on the top shelf. Charge your phone in another room. Use a safe with a timer.", why: "Each additional step is a chance to choose differently. Most bad habits survive on zero-friction access." },
      { name: "Create Real Costs", formula: "Attach a financial or social penalty to the habit.", example: "Use stickK or Beeminder — money goes to a charity you hate every time you slip. Public commitment to friends with a price.", why: "Loss aversion is one of the strongest forces in human psychology. The fear of losing $50 is sharper than the pleasure of avoiding the habit." },
      { name: "Pre-Decide Hard", formula: "Eliminate the moment of choice entirely.", example: "Don't keep alcohol in the house. Don't have the snack to begin with. Set Do Not Disturb for fixed hours daily.", why: "Decisions made once during peak motivation outperform decisions made hundreds of times during weak moments." },
    ],
    quote: "The greatest way to break a bad habit is to make it impossible — even for 30 seconds.",
  },
  {
    n: "04", law: "Make It Unsatisfying", paired: "Make It Satisfying",
    color: "#A85CE0", stage: "REWARD", icon: "◉",
    tagline: "Add an immediate cost the next time you do it.",
    description: "We repeat what feels good and avoid what feels bad — but our brains weight immediate consequences far more than delayed ones. Bad habits persist because their cost arrives later (next month, next year). Bring the cost into the present, and the habit becomes harder to repeat.",
    techniques: [
      { name: "Habit Contract", formula: "Write a contract. Define the punishment. Sign it with witnesses.", example: '"If I smoke this week, I owe my partner $200 and have to do all the dishes for a month."', why: "Once written and witnessed, breaking the contract carries a real, immediate, social cost. The bad habit no longer has a free ride." },
      { name: "Accountability Partner", formula: "Tell someone you trust. Ask them to check in. Make slip-ups visible.", example: "Daily text to your accountability partner. Weekly weigh-in. Public progress tracker that gets updated even on missed days.", why: "Knowing someone is watching shifts the behavior far more than self-monitoring. We are wired to care about our reputation in our group." },
      { name: "Visible Consequences", formula: "Make the cost real-time, not hypothetical.", example: "Track every cigarette and tally the daily cost. Step on the scale daily. Photograph your screen time weekly. Confront the data.", why: "Hidden costs feel abstract. Visible costs feel personal. Most people slip not because they don't care, but because they don't see clearly." },
      { name: "Pre-Commit to a Penalty", formula: "Decide the consequence before you slip — not after.", example: "Donate $50 to an opposing political party every time you slip. Skip your favorite show for a week. Cold shower next morning.", why: "Penalties decided in calm conditions are honored. Penalties improvised in the heat of guilt are forgotten by next week." },
    ],
    quote: "What is immediately rewarded is repeated. What is immediately punished is avoided. Bring the cost forward.",
  },
];

const habitLoop = [
  { stage: "CUE", color: "#B5E853", desc: "The trigger that initiates the habit. A time, place, emotion, preceding action, or other person." },
  { stage: "CRAVING", color: "#E8A54B", desc: "The motivational force behind every habit. You don't crave the habit — you crave the state change it delivers." },
  { stage: "RESPONSE", color: "#5BB8D4", desc: "The actual habit you perform — a thought or action. Depends on friction and ability." },
  { stage: "REWARD", color: "#C87EAB", desc: "The end goal of every habit. It satisfies the craving and teaches the brain to remember this loop." },
];

const BUILDER_STEPS = ["identity", "cue", "craving", "response", "reward", "result"];

export default function AtomicHabitsApp() {
  const [screen, setScreen] = useState("home");
  const [splashStage, setSplashStage] = useState(0); // 0=title+author, 1=tagline pops up, 2=fading, 3=splash done → show signin (or main)
  const [user, setUser] = useState(null); // { name, email, provider }
  const [skippedAuth, setSkippedAuth] = useState(false); // user clicked "skip for now"
  const [authChecked, setAuthChecked] = useState(false);
  const [signinMethod, setSigninMethod] = useState(null); // null | "phone"
  const [phoneNumber, setPhoneNumber] = useState("");
  const [phoneStep, setPhoneStep] = useState("enter"); // "enter" | "verify"
  const [otpCode, setOtpCode] = useState("");
  const [signingIn, setSigningIn] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  // Check existing user session on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("ah_user");
      if (stored) setUser(JSON.parse(stored));
      const skipped = localStorage.getItem("ah_skipped");
      if (skipped === "true") setSkippedAuth(true);
    } catch {}
    setAuthChecked(true);
  }, []);

  // Splash timing — 3s title only, tagline pops at 3s, reads for ~4s, slowly fades out
  useEffect(() => {
    if (!authChecked || user || skippedAuth) return;
    const t1 = setTimeout(() => setSplashStage(1), 3000);   // tagline pops up at 3s
    const t2 = setTimeout(() => setSplashStage(2), 7000);   // start slow fade at 7s (4s reading time)
    const t3 = setTimeout(() => setSplashStage(3), 8500);   // splash fully gone at 8.5s (1.5s slow fade)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [authChecked, user, skippedAuth]);

  const handleSkip = () => {
    localStorage.setItem("ah_skipped", "true");
    setSkippedAuth(true);
    setSplashStage(3);
  };

  const handleSignInPrompt = () => {
    // Take them back to the sign-in screen
    localStorage.removeItem("ah_skipped");
    setSkippedAuth(false);
    setSigninMethod(null);
  };

  const signInWith = (provider) => {
    // Mock auth — for real OAuth, you'd integrate Firebase/Auth0/Clerk later
    setSigningIn(true);
    const mockUser = {
      name: provider === "google" ? "User" : provider === "apple" ? "User" : provider === "guest" ? "Guest" : "User",
      email: provider === "google" ? "you@gmail.com" : provider === "apple" ? "you@icloud.com" : provider === "guest" ? "" : phoneNumber,
      provider,
      signedInAt: Date.now(),
    };
    // Show spinning loader for 2.2s before letting them in (feels like real auth)
    setTimeout(() => {
      if (provider !== "guest") {
        localStorage.setItem("ah_user", JSON.stringify(mockUser));
      }
      setUser(mockUser);
      setSigningIn(false);
    }, 2200);
  };

  const signOut = () => {
    localStorage.removeItem("ah_user");
    localStorage.removeItem("ah_skipped");
    setUser(null);
    setSkippedAuth(false);
    setSplashStage(3); // skip splash on next sign-in
    setSigninMethod(null);
    setPhoneNumber("");
    setPhoneStep("enter");
    setOtpCode("");
  };
  const [expandedLaw, setExpandedLaw] = useState(null);
  const [expandedTech, setExpandedTech] = useState(null);
  const [showInverse, setShowInverse] = useState({});
  const [lawMode, setLawMode] = useState("build"); // "build" | "break"
  const [loopActive, setLoopActive] = useState(0);
  const [coachInput, setCoachInput] = useState("");
  const [coachLoading, setCoachLoading] = useState(false);
  const [coachMessages, setCoachMessages] = useState([]); // {role, content}
  const [coachStarted, setCoachStarted] = useState(false);
  const [pct, setPct] = useState(1);
  const [builderStep, setBuilderStep] = useState(0);
  const [habit, setHabit] = useState({ name: "", identity: "", time: "", location: "", stack: "", bundle: "", culture: "", twoMin: "", friction: "", reward: "", tracking: "" });
  const [savedHabits, setSavedHabits] = useState([]);
  const [buildView, setBuildView] = useState("list"); // "list" | "build" | "view"
  const [viewingHabit, setViewingHabit] = useState(null);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [habitsLoaded, setHabitsLoaded] = useState(false);

  // Load saved habits from persistent storage on mount
  useEffect(() => {
    try {
      const keys = Object.keys(localStorage).filter(k => k.startsWith("habit:"));
      const loaded = keys.map(key => {
        try { return JSON.parse(localStorage.getItem(key)); }
        catch { return null; }
      }).filter(Boolean);
      const valid = loaded.sort((a, b) => b.createdAt - a.createdAt);
      setSavedHabits(valid);
    } catch {}
    setHabitsLoaded(true);
  }, []);

  const saveCurrentHabit = async () => {
    if (!habit.name.trim()) return;
    const id = `habit:${Date.now()}`;
    const toSave = { ...habit, id, createdAt: Date.now(), completions: [] };
    try {
      localStorage.setItem(id, JSON.stringify(toSave));
      setSavedHabits(prev => [toSave, ...prev]);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2200);
    } catch {}
  };

  const deleteHabit = async (id) => {
    try {
      localStorage.removeItem(id);
      setSavedHabits(prev => prev.filter(h => h.id !== id));
      setViewingHabit(null);
      setBuildView(savedHabits.length > 1 ? "list" : "build");
    } catch {}
  };

  const toggleTodayComplete = async (habitToUpdate) => {
    const today = new Date().toISOString().split("T")[0];
    const completions = habitToUpdate.completions || [];
    const updated = {
      ...habitToUpdate,
      completions: completions.includes(today)
        ? completions.filter(d => d !== today)
        : [...completions, today],
    };
    try {
      localStorage.setItem(updated.id, JSON.stringify(updated));
      setSavedHabits(prev => prev.map(h => h.id === updated.id ? updated : h));
      if (viewingHabit?.id === updated.id) setViewingHabit(updated);
    } catch {}
  };

  const startNewHabit = () => {
    setHabit({ name: "", identity: "", time: "", location: "", stack: "", bundle: "", culture: "", twoMin: "", friction: "", reward: "", tracking: "" });
    setBuilderStep(0);
    setSaveSuccess(false);
    setBuildView("list");
    setScreen("build");
  };

  const todayStr = new Date().toISOString().split("T")[0];
  const habitDoneToday = (h) => (h.completions || []).includes(todayStr);
  const habitStreak = (h) => {
    const cs = (h.completions || []).sort();
    if (!cs.length) return 0;
    let streak = 0;
    let d = new Date();
    while (true) {
      const ds = d.toISOString().split("T")[0];
      if (cs.includes(ds)) { streak++; d.setDate(d.getDate() - 1); }
      else if (ds === todayStr) { d.setDate(d.getDate() - 1); }
      else break;
    }
    return streak;
  };

  useEffect(() => {
    if (screen === "loop") {
      const t = setInterval(() => setLoopActive(p => (p + 1) % 4), 1800);
      return () => clearInterval(t);
    }
  }, [screen]);

  const compound = (p) => Math.pow(1 + p / 100, 365).toFixed(1);
  const compound_neg = (p) => Math.pow(1 - p / 100, 365).toFixed(3);

  const sendCoach = async () => {
    if (!coachInput.trim() || coachLoading) return;
    const userMsg = coachInput.trim();
    setCoachInput("");
    setCoachLoading(true);
    setCoachStarted(true);

    const newMessages = [...coachMessages, { role: "user", content: userMsg }];
    setCoachMessages(newMessages);

    // Build user habit context for personalization
    const habitsContext = savedHabits.length > 0
      ? `\n\nThe user currently has these habits in their tracker:\n${savedHabits.map(h => {
          const streak = habitStreak(h);
          const total = (h.completions || []).length;
          return `- "${h.name}"${h.identity ? ` (identity: becoming someone who ${h.identity})` : ""}${h.time && h.location ? ` — ${h.time} at ${h.location}` : ""} | streak: ${streak}, total completions: ${total}`;
        }).join("\n")}\n\nReference these specifically when relevant.`
      : "\n\nThe user has not yet saved any habits.";

    const systemPrompt = `You are an elite habit coach with complete mastery of "Atomic Habits" by James Clear. You've internalized every concept in the book and apply it with precision.

YOUR FULL EXPERTISE (apply naturally, never list these out):

CORE PHILOSOPHY:
- Habits are the compound interest of self-improvement (1% better daily = 37x in a year)
- You don't rise to the level of your goals; you fall to the level of your systems
- Every action is a vote for the type of person you wish to become
- Identity → Process → Outcome (not the reverse — most people work backwards)
- The Plateau of Latent Potential: results lag work; people quit in the Valley of Disappointment

THE HABIT LOOP:
- Cue → Craving → Response → Reward
- Cue triggers prediction; Craving is the motivational force; Response is the action; Reward closes the loop and teaches the brain to remember it

THE FOUR LAWS OF BEHAVIOR CHANGE:
1. MAKE IT OBVIOUS (Cue): Implementation intentions ("I will [X] at [TIME] in [LOCATION]"), Habit Stacking ("After [CURRENT HABIT], I will [NEW HABIT]"), Environment Design (cues in your environment shape behavior more than motivation), Habit Scorecard
2. MAKE IT ATTRACTIVE (Craving): Temptation Bundling (pair want with need), Join a culture where your desired behavior is normal, Reframe mindset ("get to" not "have to"), Motivation Ritual
3. MAKE IT EASY (Response): Two-Minute Rule (scale habit under 2 min to start), Reduce friction, Prime the environment, Master decisive moments, Use commitment devices
4. MAKE IT SATISFYING (Reward): Immediate reward attached to habit, Habit Tracking (don't break the chain), Never Miss Twice, Accountability partners

INVERSION FOR BREAKING BAD HABITS:
1. Make it Invisible (remove cues)
2. Make it Unattractive (highlight costs)
3. Make it Difficult (add friction)
4. Make it Unsatisfying (immediate consequences)

ADVANCED CONCEPTS:
- Goldilocks Rule: peak motivation at challenge ~4% above current ability (too easy = boredom, too hard = anxiety)
- Identity-based vs outcome-based habits: focus on who you're becoming, not what you're achieving
- The Diderot Effect (habit cascades)
- Genetics set boundaries; habits maximize them within those boundaries
- Reflection and Review: monthly habit audits, annual reviews
- Reinforcement: tie immediate reward to the long-term identity you're building
- Reverse the question: don't ask "how do I motivate myself?" ask "how do I create an environment where the right thing is the easy thing?"
- The 1st Law also applies inversely — point and call your bad habits to make them obvious to YOU
- Time = friction. Make good habits take less time, bad habits take more

THE FUNDAMENTAL PRINCIPLE:
- Behavior change is identity change. The habit becomes part of who you are. You don't "do meditation" — you ARE someone who meditates.

${habitsContext}

YOUR COACHING STYLE:
- Warm but direct — a brilliant friend who's read this book ten times, not a motivational poster
- Specific, never generic — name the exact Law, technique, or formula relevant to their question
- Diagnostic — figure out which Law is their actual breakdown point before prescribing
- Reference James Clear's actual framing and language naturally
- Use the user's actual saved habits when relevant (mention them by name)
- When they share a struggle, identify whether it's a Cue/Craving/Response/Reward problem
- Use formulas verbatim when relevant: "I will ___ at ___ in ___" or "After I ___, I will ___"
- End with an identity reframe when meaningful, but not formulaically every time
- For deep questions about meaning/motivation/persistence, draw on the Plateau, the Valley, identity, voting metaphor

LENGTH & FORMAT:
- 100-220 words depending on question depth
- Flowing paragraphs, not bullet lists (lists feel clinical)
- 2-3 short paragraphs typically
- No section headers
- One concrete action at minimum, often 2-3 woven into the answer

TOPICS YOU CAN HANDLE:
- Building any specific habit (exercise, reading, meditation, etc.)
- Breaking specific bad habits (phone, junk food, procrastination, etc.)
- Identity questions ("how do I become a [X]")
- Motivation/persistence/quitting/relapse questions
- Environment & friction questions
- Streaks, missed days, getting back on track
- Compound effect, results timeline, plateau questions
- Differences from other frameworks
- Anything in or adjacent to the book

If asked about something genuinely outside Atomic Habits (e.g. "what's the weather"), gently redirect: "I'm specifically here as your habit coach. What would you like to work on?"`;

    try {
      const res = await fetch("/api/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemPrompt,
          messages: newMessages.map(m => ({ role: m.role, content: m.content })),
        }),
      });
      const d = await res.json();
      const text = d.text || "Sorry, I couldn't process that. Try again?";
      setCoachMessages([...newMessages, { role: "assistant", content: text }]);
    } catch {
      setCoachMessages([...newMessages, { role: "assistant", content: "Couldn't connect right now. Check your connection and try again." }]);
    }
    setCoachLoading(false);
  };

  const resetCoach = () => {
    setCoachMessages([]);
    setCoachStarted(false);
    setCoachInput("");
  };

  const updateHabit = (k, v) => setHabit(p => ({ ...p, [k]: v }));

  return (
    <div style={{ fontFamily: "'Karla', system-ui, sans-serif", background: COLORS.bg, minHeight: "100vh", color: COLORS.text, maxWidth: 430, margin: "0 auto", position: "relative" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Karla:wght@300;400;500;600&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{display:none}
        .fade{animation:fi .3s ease forwards}
        @keyframes fi{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
        .tap{cursor:pointer;transition:opacity .15s,transform .15s}
        .tap:active{opacity:.75;transform:scale(.98)}
        .pulse{animation:pu 2s ease-in-out infinite}
        @keyframes pu{0%,100%{opacity:.3;transform:scale(.95)}50%{opacity:1;transform:scale(1)}}
        @keyframes splashFadeIn{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        @keyframes splashDashGrow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
        @keyframes splashPopUp{0%{opacity:0;transform:translateY(16px)}100%{opacity:1;transform:translateY(0)}}
        @keyframes modalIn{0%{opacity:0;transform:scale(0.94) translateY(8px)}100%{opacity:1;transform:scale(1) translateY(0)}}
        @keyframes taglineSlideUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}
        @keyframes spinRing{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}
        @keyframes pulseScale{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.06);opacity:.85}}
        .splash-title-initial{animation:splashFadeIn 1s ease-out forwards}
        .splash-title-shift{transform:translateY(-30px);transition:transform 1s cubic-bezier(.4,0,.2,1)}
        .splash-tagline{animation:taglineSlideUp 1.2s cubic-bezier(.4,0,.2,1) forwards}
        .splash-fade-out{opacity:0;transition:opacity .8s ease-out}
        textarea,input{font-family:'Karla',system-ui,sans-serif;outline:none}
        textarea::placeholder,input::placeholder{color:#2A3A4A}
        input[type=range]{-webkit-appearance:none;height:3px;background:#161D27;border-radius:99px;outline:none}
        input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;background:#B5E853;border-radius:50%;cursor:pointer}
        .nav-btn{background:none;border:none;cursor:pointer;transition:all .2s}
        .glow{box-shadow:0 0 20px #B5E85320}
      `}</style>

      {/* ── SPLASH SCREEN ── (only shown when not signed in and splash not yet done) */}
      {!user && !skippedAuth && authChecked && splashStage < 3 && (
        <div style={{
          position: "fixed",
          top: 0, left: "50%",
          transform: "translateX(-50%)",
          width: "100%", maxWidth: 430, height: "100vh",
          background: "#0A1428",
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          zIndex: 9999,
          padding: "0 32px",
          opacity: splashStage === 2 ? 0 : 1,
          transition: "opacity 2s ease-out",
          pointerEvents: splashStage === 2 ? "none" : "auto",
        }}>
          {/* Author top label */}
          <div style={{
            fontFamily: "'Karla', sans-serif",
            fontSize: 11,
            letterSpacing: "0.3em",
            color: COLORS.sub,
            fontWeight: 500,
            textAlign: "left",
            marginBottom: 14,
            alignSelf: "flex-start",
            paddingLeft: 4,
            animation: "splashFadeIn 1.2s ease-out forwards",
            opacity: 0,
          }}>
            JAMES CLEAR
          </div>

          {/* Main title */}
          <div style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 0.92,
            color: COLORS.text,
            textAlign: "left",
            alignSelf: "flex-start",
            animation: "splashFadeIn 1.4s ease-out 0.1s forwards",
            opacity: 0,
          }}>
            Atomic<br /><span style={{ color: COLORS.law1 }}>Habits</span>
          </div>

          {/* Dash separator — grows wider for emphasis */}
          <div style={{
            width: 140,
            height: 2,
            background: COLORS.law1,
            marginTop: 22,
            alignSelf: "flex-start",
            marginLeft: 4,
            animation: "splashDashGrow 1.2s cubic-bezier(.4,0,.2,1) 0.4s forwards",
            transformOrigin: "left center",
            transform: "scaleX(0)",
          }} />

          {/* Tagline pops up smoothly at 3s */}
          {splashStage >= 1 && (
            <div style={{
              marginTop: 22,
              fontFamily: "'Karla', sans-serif",
              fontSize: 14,
              color: COLORS.sub,
              textAlign: "left",
              lineHeight: 1.65,
              alignSelf: "flex-start",
              paddingLeft: 4,
              animation: "splashPopUp 1.1s cubic-bezier(.22,1,.36,1) forwards",
              opacity: 0,
              transform: "translateY(16px)",
            }}>
              Tiny changes, remarkable results. The system behind every lasting behavior change.
            </div>
          )}
        </div>
      )}

      {/* ── SIGN IN SCREEN (after splash, before user logs in) ── */}
      {!user && !skippedAuth && authChecked && splashStage >= 3 && (
        <div className="fade" style={{
          position: "fixed",
          top: 0, left: 0, right: 0, bottom: 0,
          background: "rgba(7, 9, 12, 0.85)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          display: "flex", alignItems: "center", justifyContent: "center",
          zIndex: 9998,
          padding: "20px",
        }}>
          {/* Centered modal card */}
          <div style={{
            width: "100%", maxWidth: 380,
            maxHeight: "90vh",
            overflowY: "auto",
            background: "#0F1620",
            border: `1px solid ${COLORS.border}`,
            borderRadius: 24,
            padding: "0",
            position: "relative",
            boxShadow: "0 30px 80px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(181, 232, 83, 0.08)",
            animation: "modalIn 0.5s cubic-bezier(.22,1,.36,1) forwards",
          }}>
            {/* Skip for now (top right) — sets skipped flag so reminder shows */}
            <div style={{ position: "absolute", top: 14, right: 14, zIndex: 10 }}>
              <button onClick={handleSkip} style={{
                background: "transparent",
                border: `1px solid ${COLORS.border}`,
                borderRadius: 99,
                padding: "6px 12px",
                fontSize: 10, fontWeight: 600,
                fontFamily: "'Karla', sans-serif",
                color: COLORS.sub,
                cursor: "pointer",
                letterSpacing: "0.04em",
                transition: "all .2s",
              }}>
                Skip for now →
              </button>
            </div>

            {/* Header */}
            <div style={{ padding: "44px 28px 24px", textAlign: "center" }}>
              <div style={{
                fontFamily: "'Karla', sans-serif",
                fontSize: 9,
                letterSpacing: "0.3em",
                color: COLORS.muted,
                fontWeight: 600,
                marginBottom: 12,
              }}>
                JAMES CLEAR
              </div>
              <div style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: 36,
                fontWeight: 800,
                lineHeight: 0.95,
                color: COLORS.text,
              }}>
                Atomic<br /><span style={{ color: COLORS.law1 }}>Habits</span>
              </div>
              <div style={{
                width: 100,
                height: 2,
                background: COLORS.law1,
                margin: "18px auto 0",
              }} />
          </div>

            {/* Sign-in card body */}
            <div style={{ padding: "0 24px 28px" }}>
            {!signinMethod && (
              <div className="fade">
                <div style={{ textAlign: "center", marginBottom: 28 }}>
                  <div style={{
                    fontFamily: "'Syne', sans-serif",
                    fontSize: 22,
                    fontWeight: 700,
                    color: COLORS.text,
                    marginBottom: 8,
                  }}>
                    Welcome
                  </div>
                  <div style={{ fontSize: 13, color: COLORS.sub, lineHeight: 1.6, maxWidth: 320, margin: "0 auto" }}>
                    Sign in to save your habits, track progress, and get personalized coaching.
                  </div>
                </div>

                {/* Google */}
                <button onClick={() => signInWith("google")} style={{
                  width: "100%",
                  background: "#FFFFFF",
                  border: "none",
                  borderRadius: 14,
                  padding: "14px 18px",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 12,
                  fontSize: 14, fontWeight: 600, fontFamily: "'Karla', sans-serif",
                  color: "#1A1A1A",
                  cursor: "pointer",
                  marginBottom: 10,
                  transition: "transform .15s",
                }}>
                  <svg width="18" height="18" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Continue with Google
                </button>

                {/* Apple */}
                <button onClick={() => signInWith("apple")} style={{
                  width: "100%",
                  background: "#000000",
                  border: "1px solid #2A2A2A",
                  borderRadius: 14,
                  padding: "14px 18px",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 12,
                  fontSize: 14, fontWeight: 600, fontFamily: "'Karla', sans-serif",
                  color: "#FFFFFF",
                  cursor: "pointer",
                  marginBottom: 10,
                  transition: "transform .15s",
                }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#FFFFFF">
                    <path d="M17.05 12.04c-.03-3.07 2.5-4.55 2.61-4.62-1.42-2.08-3.64-2.37-4.43-2.4-1.89-.19-3.69 1.11-4.65 1.11-.97 0-2.45-1.08-4.02-1.05-2.07.03-3.98 1.2-5.05 3.05-2.15 3.74-.55 9.27 1.55 12.31 1.03 1.49 2.25 3.16 3.86 3.1 1.55-.06 2.13-1 4-1 1.86 0 2.4 1 4.04.97 1.67-.03 2.72-1.51 3.74-3.01 1.18-1.73 1.66-3.41 1.69-3.49-.04-.02-3.24-1.24-3.27-4.94zm-3.05-9.07c.86-1.04 1.43-2.49 1.27-3.93-1.23.05-2.71.82-3.6 1.86-.79.92-1.49 2.39-1.3 3.81 1.37.1 2.77-.7 3.63-1.74z"/>
                  </svg>
                  Continue with Apple
                </button>

                {/* Divider */}
                <div style={{ display: "flex", alignItems: "center", margin: "18px 0", gap: 12 }}>
                  <div style={{ flex: 1, height: 1, background: COLORS.border }} />
                  <span style={{ fontSize: 10, color: COLORS.muted, letterSpacing: "0.18em", fontWeight: 600 }}>OR</span>
                  <div style={{ flex: 1, height: 1, background: COLORS.border }} />
                </div>

                {/* Phone */}
                <button onClick={() => setSigninMethod("phone")} style={{
                  width: "100%",
                  background: COLORS.surface,
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: 14,
                  padding: "14px 18px",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
                  fontSize: 14, fontWeight: 600, fontFamily: "'Karla', sans-serif",
                  color: COLORS.text,
                  cursor: "pointer",
                  transition: "all .15s",
                }}>
                  <span style={{ fontSize: 16 }}>📱</span>
                  Continue with Phone
                </button>

                {/* Try without account */}
                <button onClick={() => signInWith("guest")} style={{
                  width: "100%",
                  background: "transparent",
                  border: "none",
                  borderRadius: 14,
                  padding: "16px",
                  fontSize: 12, fontWeight: 600, fontFamily: "'Karla', sans-serif",
                  color: COLORS.muted,
                  cursor: "pointer",
                  marginTop: 14,
                  textDecoration: "underline",
                  textUnderlineOffset: 4,
                  textDecorationColor: COLORS.border,
                }}>
                  Try without an account
                </button>

                {/* Footer */}
                <div style={{ marginTop: 18, textAlign: "center", fontSize: 11, color: COLORS.muted, lineHeight: 1.6 }}>
                  Sign in to sync your habits across devices.<br />
                  <span style={{ color: COLORS.law1 }}>Guest progress saves locally only.</span>
                </div>
              </div>
            )}

            {signinMethod === "phone" && phoneStep === "enter" && (
              <div className="fade">
                <button onClick={() => setSigninMethod(null)} style={{
                  background: "none", border: "none", color: COLORS.muted,
                  fontSize: 13, cursor: "pointer", marginBottom: 20,
                  padding: 0, fontFamily: "'Karla', sans-serif",
                }}>
                  ← Back
                </button>

                <div style={{ marginBottom: 24 }}>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 700, color: COLORS.text, marginBottom: 8 }}>
                    Enter your phone
                  </div>
                  <div style={{ fontSize: 13, color: COLORS.sub, lineHeight: 1.6 }}>
                    We'll send you a 6-digit verification code.
                  </div>
                </div>

                <div style={{ marginBottom: 20 }}>
                  <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 8, fontWeight: 600 }}>Phone Number</div>
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={e => setPhoneNumber(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    style={{
                      width: "100%",
                      background: COLORS.surface,
                      border: `1px solid ${COLORS.border}`,
                      borderRadius: 12,
                      padding: "14px 16px",
                      color: COLORS.text,
                      fontSize: 15,
                      fontFamily: "'Karla', sans-serif",
                    }}
                  />
                </div>

                <button
                  onClick={() => phoneNumber.length >= 7 && setPhoneStep("verify")}
                  disabled={phoneNumber.length < 7}
                  style={{
                    width: "100%",
                    background: phoneNumber.length >= 7 ? COLORS.law1 : COLORS.border,
                    border: "none",
                    borderRadius: 14,
                    padding: "14px",
                    fontSize: 14,
                    fontWeight: 700,
                    fontFamily: "'Syne', sans-serif",
                    color: phoneNumber.length >= 7 ? "#000" : COLORS.muted,
                    cursor: phoneNumber.length >= 7 ? "pointer" : "not-allowed",
                    letterSpacing: "0.04em",
                  }}
                >
                  Send Code →
                </button>
              </div>
            )}

            {signinMethod === "phone" && phoneStep === "verify" && (
              <div className="fade">
                <button onClick={() => setPhoneStep("enter")} style={{
                  background: "none", border: "none", color: COLORS.muted,
                  fontSize: 13, cursor: "pointer", marginBottom: 20,
                  padding: 0, fontFamily: "'Karla', sans-serif",
                }}>
                  ← Back
                </button>

                <div style={{ marginBottom: 24 }}>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 700, color: COLORS.text, marginBottom: 8 }}>
                    Enter the code
                  </div>
                  <div style={{ fontSize: 13, color: COLORS.sub, lineHeight: 1.6 }}>
                    We sent a 6-digit code to <span style={{ color: COLORS.law1 }}>{phoneNumber}</span>
                  </div>
                </div>

                <div style={{ marginBottom: 20 }}>
                  <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 8, fontWeight: 600 }}>Verification Code</div>
                  <input
                    type="text"
                    value={otpCode}
                    onChange={e => setOtpCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    placeholder="000000"
                    maxLength={6}
                    style={{
                      width: "100%",
                      background: COLORS.surface,
                      border: `1px solid ${COLORS.border}`,
                      borderRadius: 12,
                      padding: "14px 16px",
                      color: COLORS.text,
                      fontSize: 22,
                      fontFamily: "'Syne', sans-serif",
                      letterSpacing: "0.4em",
                      textAlign: "center",
                      fontWeight: 700,
                    }}
                  />
                </div>

                <button
                  onClick={() => otpCode.length === 6 && signInWith("phone")}
                  disabled={otpCode.length !== 6}
                  style={{
                    width: "100%",
                    background: otpCode.length === 6 ? COLORS.law1 : COLORS.border,
                    border: "none",
                    borderRadius: 14,
                    padding: "14px",
                    fontSize: 14,
                    fontWeight: 700,
                    fontFamily: "'Syne', sans-serif",
                    color: otpCode.length === 6 ? "#000" : COLORS.muted,
                    cursor: otpCode.length === 6 ? "pointer" : "not-allowed",
                    letterSpacing: "0.04em",
                    marginBottom: 14,
                  }}
                >
                  Verify & Sign In →
                </button>

                <div style={{ textAlign: "center", fontSize: 12, color: COLORS.muted }}>
                  Didn't receive code? <span style={{ color: COLORS.law1, cursor: "pointer", textDecoration: "underline" }}>Resend</span>
                </div>

                <div style={{ marginTop: 20, padding: "10px 14px", background: `${COLORS.law2}10`, border: `1px solid ${COLORS.law2}30`, borderRadius: 10, fontSize: 11, color: COLORS.sub, lineHeight: 1.5, textAlign: "center" }}>
                  ℹ Demo mode: enter any 6 digits to continue
                </div>
              </div>
            )}
            </div>
          </div>
        </div>
      )}

      {/* ── SIGNING IN LOADER (covers everything while auth happens) ── */}
      {signingIn && (
        <div style={{
          position: "fixed",
          top: 0, left: "50%",
          transform: "translateX(-50%)",
          width: "100%", maxWidth: 430, height: "100vh",
          background: "#0A1428",
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          zIndex: 10000,
          gap: 28,
        }}>
          {/* Spinning ring around the title */}
          <div style={{ position: "relative", width: 220, height: 220, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {/* Outer rotating ring */}
            <svg width="220" height="220" style={{ position: "absolute", animation: "spinRing 2.4s linear infinite" }}>
              <defs>
                <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={COLORS.law1} stopOpacity="1" />
                  <stop offset="50%" stopColor={COLORS.law1} stopOpacity="0.3" />
                  <stop offset="100%" stopColor={COLORS.law1} stopOpacity="0" />
                </linearGradient>
              </defs>
              <circle
                cx="110" cy="110" r="100"
                fill="none"
                stroke="url(#ringGrad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="380 250"
              />
            </svg>

            {/* Inner counter-rotating ring */}
            <svg width="180" height="180" style={{ position: "absolute", animation: "spinRing 3.6s linear infinite reverse" }}>
              <circle
                cx="90" cy="90" r="80"
                fill="none"
                stroke={`${COLORS.law1}40`}
                strokeWidth="1"
                strokeDasharray="6 12"
              />
            </svg>

            {/* Title at center, gently pulsing */}
            <div style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 22,
              fontWeight: 800,
              lineHeight: 1.05,
              color: COLORS.text,
              textAlign: "center",
              animation: "pulseScale 2s ease-in-out infinite",
            }}>
              Atomic<br /><span style={{ color: COLORS.law1 }}>Habits</span>
            </div>
          </div>

          {/* Status text */}
          <div style={{
            fontFamily: "'Karla', sans-serif",
            fontSize: 12,
            color: COLORS.sub,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            fontWeight: 600,
            textAlign: "center",
          }}>
            Signing you in
          </div>

          {/* Quote */}
          <div style={{
            position: "absolute",
            bottom: 60,
            left: 32, right: 32,
            fontFamily: "'Syne', sans-serif",
            fontSize: 13,
            color: COLORS.law1,
            textAlign: "center",
            fontStyle: "italic",
            lineHeight: 1.6,
            opacity: 0.7,
          }}>
            "Every action is a vote for the type of person you wish to become."
          </div>
        </div>
      )}

      {/* ── PERSISTENT SIGN-IN REMINDER (shows when user skipped) ── */}
      {skippedAuth && !user && (
        <div onClick={handleSignInPrompt} style={{
          position: "fixed",
          top: 0, left: "50%",
          transform: "translateX(-50%)",
          width: "100%", maxWidth: 430,
          background: `linear-gradient(135deg, ${COLORS.law1}18 0%, ${COLORS.law1}08 100%)`,
          borderBottom: `1px solid ${COLORS.law1}40`,
          padding: "10px 18px",
          display: "flex", alignItems: "center", gap: 10,
          zIndex: 99,
          cursor: "pointer",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          animation: "fi 0.4s ease forwards",
        }}>
          <div style={{
            width: 8, height: 8, borderRadius: "50%",
            background: COLORS.law1,
            flexShrink: 0,
            animation: "pu 2s ease-in-out infinite",
          }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 12, fontWeight: 700, color: COLORS.law1, letterSpacing: "0.04em" }}>
              Sign in to save your progress
            </div>
            <div style={{ fontSize: 10, color: COLORS.sub, marginTop: 1, lineHeight: 1.4 }}>
              Habits won't sync across devices until you log in
            </div>
          </div>
          <div style={{ fontSize: 11, color: COLORS.law1, fontWeight: 700, flexShrink: 0, fontFamily: "'Syne',sans-serif" }}>
            SIGN IN →
          </div>
        </div>
      )}

      {/* ── HOME ── */}
      {screen === "home" && (
        <div className="fade" style={{ paddingBottom: 90, overflowY: "auto", maxHeight: "100vh", paddingTop: skippedAuth && !user ? 50 : 0 }}>
          <div style={{ padding: "54px 22px 28px", background: "linear-gradient(160deg,#0D1117 0%,#07090C 100%)", position: "relative" }}>
            {user && (
              <div style={{ position: "absolute", top: 54, right: 22, display: "flex", alignItems: "center", gap: 8 }}>
                <div onClick={() => { if (confirm("Sign out?")) signOut(); }} style={{
                  width: 36, height: 36, borderRadius: "50%",
                  background: `${COLORS.law1}20`,
                  border: `1.5px solid ${COLORS.law1}50`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  cursor: "pointer", transition: "all .2s",
                }}>
                  <span style={{ fontFamily: "'Syne',sans-serif", fontSize: 14, fontWeight: 700, color: COLORS.law1 }}>
                    {(user.name?.[0] || user.email?.[0] || "U").toUpperCase()}
                  </span>
                </div>
              </div>
            )}
            <div style={{ fontSize: 9, letterSpacing: "0.25em", color: COLORS.muted, fontWeight: 600, textTransform: "uppercase", marginBottom: 10 }}>James Clear</div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 42, fontWeight: 800, lineHeight: 1, color: COLORS.text }}>
              Atomic<br /><span style={{ color: COLORS.law1 }}>Habits</span>
            </div>
            <div style={{ marginTop: 12, color: COLORS.sub, fontSize: 13, lineHeight: 1.7, maxWidth: 300 }}>
              Tiny changes, remarkable results. The system behind every lasting behavior change.
            </div>
          </div>

          {/* Compound Calculator */}
          <div style={{ margin: "0 20px 16px", background: COLORS.surface, borderRadius: 20, padding: 20, border: `1px solid ${COLORS.border}` }}>
            <div style={{ fontSize: 9, letterSpacing: "0.22em", color: COLORS.muted, fontWeight: 700, textTransform: "uppercase", marginBottom: 14 }}>The Compound Effect</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
              <div style={{ background: "#0B1F0B", borderRadius: 14, padding: "12px 8px", textAlign: "center", border: "1px solid #1A3A1A", minWidth: 0 }}>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 24, fontWeight: 800, color: COLORS.law1, lineHeight: 1.1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{compound(pct)}×</div>
                <div style={{ fontSize: 10, color: "#4A7A4A", marginTop: 6 }}>better in 1 year</div>
              </div>
              <div style={{ background: "#1F0B0B", borderRadius: 14, padding: "12px 8px", textAlign: "center", border: "1px solid #3A1A1A", minWidth: 0 }}>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 24, fontWeight: 800, color: "#E05C5C", lineHeight: 1.1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{compound_neg(pct)}×</div>
                <div style={{ fontSize: 10, color: "#7A4A4A", marginTop: 6 }}>if 1% worse daily</div>
              </div>
            </div>
            <div style={{ marginBottom: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                <span style={{ fontSize: 12, color: COLORS.sub }}>Daily change</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: COLORS.law1 }}>{pct}% per day</span>
              </div>
              <input type="range" min="0.1" max="5" step="0.1" value={pct} onChange={e => setPct(parseFloat(e.target.value))} style={{ width: "100%" }} />
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
                <span style={{ fontSize: 10, color: COLORS.muted }}>0.1%</span>
                <span style={{ fontSize: 10, color: COLORS.muted }}>5.0%</span>
              </div>
            </div>
            <div style={{ paddingTop: 14, borderTop: `1px solid ${COLORS.border}`, fontFamily: "'Syne',sans-serif", fontSize: 13, color: COLORS.law1, lineHeight: 1.5 }}>
              "Habits are the compound interest of self-improvement."
            </div>
          </div>

          {/* Three Core Insights */}
          <div style={{ padding: "0 20px" }}>
            <div style={{ fontSize: 9, letterSpacing: "0.22em", color: COLORS.muted, fontWeight: 700, textTransform: "uppercase", marginBottom: 14 }}>Three Core Insights</div>
            {[
              { color: COLORS.law1, title: "1% Better Every Day", stat: "37×", label: "better in one year", body: "Improvement doesn't feel like much in the moment. But 1.01³⁶⁵ = 37.78. The same process works in reverse: 0.99³⁶⁵ approaches zero. Your habits determine whether you compound up or down — every single day." },
              { color: COLORS.law2, title: "Systems Beat Goals", stat: "∞", label: "sustainable progress", body: "Goals are about the result you want. Systems are about the processes that lead there. Every goal you've ever set, you eventually abandoned. The athletes who win set goals, but their competitors set goals too. The system is what separates them." },
              { color: COLORS.law3, title: "Identity-Based Change", stat: "100%", label: "of lasting change", body: "The most effective approach: focus not on what you want to achieve, but on who you want to become. Every action is a vote for the type of person you want to be. Not 'I want to run a marathon' — 'I am a runner.' Proof builds the identity. Identity drives the behavior." },
            ].map((c, i) => (
              <div key={i} style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 18, padding: 18, marginBottom: 12 }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 12 }}>
                  <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 36, fontWeight: 800, color: c.color }}>{c.stat}</div>
                  <div>
                    <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 14, fontWeight: 700, color: COLORS.text }}>{c.title}</div>
                    <div style={{ fontSize: 11, color: COLORS.muted }}>{c.label}</div>
                  </div>
                </div>
                <div style={{ fontSize: 13, color: COLORS.sub, lineHeight: 1.7 }}>{c.body}</div>
              </div>
            ))}

            {/* Valley of Disappointment */}
            <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 18, padding: 18, marginBottom: 16 }}>
              <div style={{ fontSize: 9, letterSpacing: "0.22em", color: COLORS.muted, fontWeight: 700, textTransform: "uppercase", marginBottom: 12 }}>The Plateau of Latent Potential</div>
              <div style={{ position: "relative", height: 90, marginBottom: 14 }}>
                <svg viewBox="0 0 340 90" style={{ width: "100%", height: "100%" }}>
                  <defs>
                    <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#E05C5C" />
                      <stop offset="55%" stopColor="#E8A54B" />
                      <stop offset="100%" stopColor="#B5E853" />
                    </linearGradient>
                  </defs>
                  <path d="M10,80 Q80,78 130,75 Q170,72 190,70 Q220,65 270,20 Q300,5 330,5" stroke="url(#lineGrad)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                  <line x1="185" y1="10" x2="185" y2="85" stroke="#2A3A4A" strokeWidth="1" strokeDasharray="4,3"/>
                  <text x="140" y="88" fill="#3A4A5A" fontSize="9" fontFamily="Karla">Valley of Disappointment</text>
                  <text x="210" y="18" fill="#B5E853" fontSize="9" fontFamily="Karla">Breakthrough</text>
                  <circle cx="185" cy="71" r="4" fill="#E8A54B"/>
                </svg>
              </div>
              <div style={{ fontSize: 13, color: COLORS.sub, lineHeight: 1.7 }}>
                Results lag behind work. Most people quit in the "Valley of Disappointment" — right before the breakthrough. The work is not wasted. It's being stored. Your habits must persist long enough to break through the Plateau of Latent Potential.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── LOOP ── */}
      {screen === "loop" && (
        <div className="fade" style={{ paddingBottom: 90, overflowY: "auto", maxHeight: "100vh", paddingTop: skippedAuth && !user ? 50 : 0 }}>
          <div style={{ padding: "54px 22px 20px" }}>
            <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 38, fontWeight: 800, lineHeight: 1, color: COLORS.text }}>The Habit<br /><span style={{ color: COLORS.law1 }}>Loop</span></div>
            <div style={{ marginTop: 10, color: COLORS.sub, fontSize: 13, lineHeight: 1.6 }}>
              Every habit follows the same neurological loop — four stages that your brain runs automatically.
            </div>
          </div>
          <div style={{ padding: "0 20px" }}>
            {/* Animated Circular Loop */}
            <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 20, padding: 16, marginBottom: 20 }}>
              <svg viewBox="0 0 320 320" style={{ width: "100%", height: "auto", display: "block", overflow: "visible" }}>
                <defs>
                  {habitLoop.map((h, i) => (
                    <marker
                      key={`arr-${i}`}
                      id={`arr-${i}`}
                      viewBox="0 0 10 10"
                      refX="6" refY="5"
                      markerWidth="5" markerHeight="5"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 0 L 10 5 L 0 10 z" fill={loopActive === i ? h.color : "#3A4A5A"} />
                    </marker>
                  ))}
                </defs>

                {/* Faint guide circle */}
                <circle cx="160" cy="160" r="105" fill="none" stroke="#161D27" strokeWidth="1" strokeDasharray="3,4" />

                {/* Four arc segments connecting the stages, each with arrow at the end */}
                {/* Top(160,55) → Right(265,160) → Bottom(160,265) → Left(55,160) → back to Top */}
                {[
                  { d: "M 178 60 A 105 105 0 0 1 260 142", from: 0 }, // CUE → CRAVING (top to right)
                  { d: "M 260 178 A 105 105 0 0 1 178 260", from: 1 }, // CRAVING → RESPONSE (right to bottom)
                  { d: "M 142 260 A 105 105 0 0 1 60 178", from: 2 }, // RESPONSE → REWARD (bottom to left)
                  { d: "M 60 142 A 105 105 0 0 1 142 60", from: 3 },  // REWARD → CUE (left back to top)
                ].map((arc, i) => {
                  const isActiveArc = loopActive === arc.from;
                  return (
                    <path
                      key={`arc-${i}`}
                      d={arc.d}
                      fill="none"
                      stroke={isActiveArc ? habitLoop[arc.from].color : "#3A4A5A"}
                      strokeWidth={isActiveArc ? 3 : 2}
                      strokeLinecap="round"
                      markerEnd={`url(#arr-${arc.from})`}
                      style={{ transition: "all .5s ease", opacity: isActiveArc ? 1 : 0.5 }}
                    />
                  );
                })}

                {/* Stage circles at 12, 3, 6, 9 o'clock */}
                {habitLoop.map((h, i) => {
                  const positions = [
                    { x: 160, y: 55 },   // top - CUE
                    { x: 265, y: 160 },  // right - CRAVING
                    { x: 160, y: 265 },  // bottom - RESPONSE
                    { x: 55, y: 160 },   // left - REWARD
                  ];
                  const pos = positions[i];
                  const isActive = loopActive === i;
                  const r = isActive ? 32 : 28;
                  return (
                    <g key={i} style={{ cursor: "pointer" }} onClick={() => setLoopActive(i)}>
                      {isActive && (
                        <circle cx={pos.x} cy={pos.y} r={r + 8} fill={h.color} opacity="0.18">
                          <animate attributeName="r" values={`${r + 4};${r + 12};${r + 4}`} dur="2s" repeatCount="indefinite" />
                          <animate attributeName="opacity" values="0.25;0.05;0.25" dur="2s" repeatCount="indefinite" />
                        </circle>
                      )}
                      <circle
                        cx={pos.x} cy={pos.y} r={r}
                        fill={isActive ? h.color : "#161D27"}
                        stroke={isActive ? h.color : "#3A4A5A"}
                        strokeWidth="2"
                        style={{ transition: "all .4s ease" }}
                      />
                      <text
                        x={pos.x} y={pos.y}
                        textAnchor="middle" dominantBaseline="central"
                        fontSize="9" fontWeight="700"
                        fill={isActive ? "#000" : COLORS.muted}
                        fontFamily="'Syne', sans-serif"
                        letterSpacing="0.08em"
                        style={{ transition: "fill .4s ease" }}
                      >
                        {h.stage}
                      </text>
                    </g>
                  );
                })}

                {/* Center label */}
                <text x="160" y="152" textAnchor="middle" fontSize="9" fill={COLORS.muted} fontFamily="'Syne', sans-serif" letterSpacing="0.22em">THE HABIT</text>
                <text x="160" y="172" textAnchor="middle" fontSize="13" fontWeight="700" fill={habitLoop[loopActive].color} fontFamily="'Syne', sans-serif" letterSpacing="0.18em" style={{ transition: "fill .4s ease" }}>LOOP</text>
              </svg>
            </div>

            {/* Active Stage Detail */}
            <div style={{ background: `${habitLoop[loopActive].color}12`, border: `1px solid ${habitLoop[loopActive].color}30`, borderRadius: 16, padding: 18, marginBottom: 20, transition: "all .4s ease" }}>
              <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 18, fontWeight: 800, color: habitLoop[loopActive].color, marginBottom: 8 }}>
                {habitLoop[loopActive].stage}
              </div>
              <div style={{ fontSize: 13, color: COLORS.sub, lineHeight: 1.7 }}>{habitLoop[loopActive].desc}</div>
            </div>

            {/* All Four Stages */}
            {habitLoop.map((h, i) => (
              <div key={i} className="tap" onClick={() => setLoopActive(i)} style={{
                background: loopActive === i ? `${h.color}12` : COLORS.surface,
                border: `1px solid ${loopActive === i ? h.color + "40" : COLORS.border}`,
                borderRadius: 14, padding: "14px 16px", marginBottom: 10,
                display: "flex", alignItems: "flex-start", gap: 12,
              }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: `${h.color}20`, border: `1.5px solid ${h.color}50`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ fontSize: 8, fontWeight: 700, color: h.color, letterSpacing: "0.06em" }}>{i + 1}</span>
                </div>
                <div>
                  <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 13, fontWeight: 700, color: h.color }}>{h.stage}</div>
                  <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 3, lineHeight: 1.55 }}>{h.desc}</div>
                </div>
              </div>
            ))}

            {/* Two Phases */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 6 }}>
              <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 14 }}>
                <div style={{ fontSize: 10, color: COLORS.law1, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>Problem Phase</div>
                <div style={{ fontSize: 12, color: COLORS.sub, lineHeight: 1.6 }}>Cue + Craving — noticing and wanting. The brain becomes aware and begins to desire a state change.</div>
              </div>
              <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 14 }}>
                <div style={{ fontSize: 10, color: COLORS.law2, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>Solution Phase</div>
                <div style={{ fontSize: 12, color: COLORS.sub, lineHeight: 1.6 }}>Response + Reward — doing and liking. The action that solves the craving and delivers relief or pleasure.</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── LAWS ── */}
      {screen === "laws" && (
        <div className="fade" style={{ paddingBottom: 90, overflowY: "auto", maxHeight: "100vh", paddingTop: skippedAuth && !user ? 50 : 0 }}>
          <div style={{ padding: "54px 22px 18px" }}>
            <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 38, fontWeight: 800, lineHeight: 1, color: COLORS.text }}>The Four<br /><span style={{ color: lawMode === "build" ? COLORS.law1 : "#E05C5C" }}>Laws</span></div>
            <div style={{ marginTop: 10, color: COLORS.sub, fontSize: 13 }}>
              {lawMode === "build"
                ? "The complete framework for building good habits."
                : "Inversion — flip each law to break a bad habit."}
            </div>
          </div>

          {/* Mode Toggle */}
          <div style={{ padding: "0 20px 18px" }}>
            <div style={{ display: "flex", background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 4, gap: 4 }}>
              <button onClick={() => { setLawMode("build"); setExpandedLaw(null); setExpandedTech(null); }} style={{
                flex: 1, background: lawMode === "build" ? COLORS.law1 : "transparent",
                border: "none", borderRadius: 10, padding: "11px 8px",
                fontSize: 12, fontWeight: 700, fontFamily: "'Syne',sans-serif",
                color: lawMode === "build" ? "#000" : COLORS.muted,
                cursor: "pointer", letterSpacing: "0.04em", transition: "all .2s",
              }}>
                Build a Good Habit
              </button>
              <button onClick={() => { setLawMode("break"); setExpandedLaw(null); setExpandedTech(null); }} style={{
                flex: 1, background: lawMode === "break" ? "#E05C5C" : "transparent",
                border: "none", borderRadius: 10, padding: "11px 8px",
                fontSize: 12, fontWeight: 700, fontFamily: "'Syne',sans-serif",
                color: lawMode === "break" ? "#000" : COLORS.muted,
                cursor: "pointer", letterSpacing: "0.04em", transition: "all .2s",
              }}>
                Break a Bad Habit
              </button>
            </div>

            {/* Inversion explainer */}
            {lawMode === "break" && (
              <div className="fade" style={{ marginTop: 12, background: "#1F0D0D", border: "1px solid #3A1A1A", borderRadius: 12, padding: "12px 14px" }}>
                <div style={{ fontSize: 10, color: "#E05C5C", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 6 }}>The Inversion</div>
                <div style={{ fontSize: 12, color: "#A0807A", lineHeight: 1.65 }}>
                  Each law has an opposite. Flip the principle that builds a good habit, and you have the tool to break a bad one. <em style={{ color: "#E05C5C" }}>Make it Obvious → Make it Invisible.</em> Same psychology, opposite direction.
                </div>
              </div>
            )}
          </div>

          <div style={{ padding: "0 20px" }}>
            {(lawMode === "build" ? fourLaws : inverseLaws).map((l, i) => {
              const open = expandedLaw === i;
              return (
                <div key={`${lawMode}-${i}`} style={{ marginBottom: 12 }}>
                  <div className="tap" onClick={() => { setExpandedLaw(open ? null : i); setExpandedTech(null); }} style={{
                    background: open ? `${l.color}14` : COLORS.surface,
                    border: `1px solid ${open ? l.color + "40" : COLORS.border}`,
                    borderRadius: open ? "18px 18px 0 0" : 18, padding: "18px",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                      <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 11, color: l.color, fontWeight: 700, letterSpacing: "0.15em" }}>LAW {l.n}</div>
                      <div style={{ width: 44, height: 22, borderRadius: 99, background: `${l.color}20`, border: `1px solid ${l.color}40`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <span style={{ fontSize: 9, color: l.color, fontWeight: 700, letterSpacing: "0.1em" }}>{l.stage}</span>
                      </div>
                      <div style={{ marginLeft: "auto", color: COLORS.muted, fontSize: 16, transition: "transform .25s", transform: open ? "rotate(180deg)" : "none" }}>↓</div>
                    </div>
                    <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 20, fontWeight: 700, color: l.color, marginBottom: 4 }}>{l.law}</div>
                    <div style={{ fontSize: 12, color: COLORS.muted, lineHeight: 1.5 }}>{l.tagline}</div>
                  </div>

                  {open && (
                    <div className="fade" style={{ background: COLORS.surface, border: `1px solid ${l.color}30`, borderTop: "none", borderRadius: "0 0 18px 18px", padding: "0 18px 18px" }}>
                      <div style={{ fontSize: 13, color: COLORS.sub, lineHeight: 1.7, paddingTop: 14, paddingBottom: 14, borderBottom: `1px solid ${COLORS.border}` }}>{l.description}</div>

                      <div style={{ paddingTop: 14 }}>
                        <div style={{ fontSize: 9, letterSpacing: "0.22em", color: COLORS.muted, fontWeight: 700, textTransform: "uppercase", marginBottom: 12 }}>Techniques</div>
                        {l.techniques.map((t, j) => {
                          const techOpen = expandedTech === `${i}-${j}`;
                          return (
                            <div key={j} className="tap" onClick={() => setExpandedTech(techOpen ? null : `${i}-${j}`)}
                              style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "12px 14px", marginBottom: 8 }}>
                              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 13, fontWeight: 600, color: COLORS.text }}>{t.name}</div>
                                <div style={{ color: COLORS.muted, fontSize: 14, transition: "transform .2s", transform: techOpen ? "rotate(45deg)" : "none" }}>+</div>
                              </div>
                              <div style={{ fontSize: 11, color: l.color, marginTop: 5, fontFamily: "'Syne',sans-serif", opacity: 0.85 }}>{t.formula}</div>
                              {techOpen && (
                                <div className="fade" style={{ marginTop: 10, paddingTop: 10, borderTop: `1px solid ${COLORS.border}` }}>
                                  <div style={{ fontSize: 12, color: COLORS.law2, marginBottom: 8, lineHeight: 1.6 }}>{t.example}</div>
                                  <div style={{ fontSize: 12, color: COLORS.muted, lineHeight: 1.65 }}>{t.why}</div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {/* Inverse expandable — only shown in build mode */}
                      {lawMode === "build" && l.inverseTips && (
                        <div style={{ marginTop: 14 }}>
                          <div className="tap" onClick={() => setShowInverse(p => ({ ...p, [i]: !p[i] }))}
                            style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#1F0D0D", border: "1px solid #3A1A1A", borderRadius: 12, padding: "12px 14px" }}>
                            <div style={{ fontSize: 12, color: "#E05C5C", fontWeight: 600 }}>Breaking a bad habit: {l.inverse}</div>
                            <div style={{ color: "#E05C5C", fontSize: 14 }}>{showInverse[i] ? "−" : "+"}</div>
                          </div>
                          {showInverse[i] && (
                            <div className="fade" style={{ background: "#1F0D0D", border: "1px solid #3A1A1A", borderTop: "none", borderRadius: "0 0 12px 12px", padding: "12px 14px" }}>
                              {l.inverseTips.map((tip, k) => (
                                <div key={k} style={{ display: "flex", gap: 8, marginBottom: k < l.inverseTips.length - 1 ? 10 : 0 }}>
                                  <span style={{ color: "#E05C5C", fontSize: 12, flexShrink: 0 }}>→</span>
                                  <span style={{ fontSize: 12, color: "#8A6060", lineHeight: 1.6 }}>{tip}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Paired reminder — only shown in break mode */}
                      {lawMode === "break" && l.paired && (
                        <div style={{ marginTop: 14, background: `${COLORS.law1}08`, border: `1px solid ${COLORS.law1}25`, borderRadius: 12, padding: "10px 14px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                          <div style={{ fontSize: 11, color: COLORS.muted }}>To build the opposite good habit:</div>
                          <div style={{ fontSize: 11, color: COLORS.law1, fontWeight: 700, fontFamily: "'Syne',sans-serif" }}>{l.paired}</div>
                        </div>
                      )}

                      <div style={{ marginTop: 14, padding: "12px 14px", background: `${l.color}0C`, borderRadius: 12, border: `1px solid ${l.color}20` }}>
                        <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 13, color: l.color, lineHeight: 1.55, fontStyle: "italic" }}>"{l.quote}"</div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── BUILD ── */}
      {/* ── GOALS (My Habit Goal) ── */}
      {screen === "goals" && (
        <div className="fade" style={{ paddingBottom: 90, overflowY: "auto", maxHeight: "100vh", paddingTop: skippedAuth && !user ? 50 : 0 }}>

          {/* ═══ LIST VIEW: saved habits ═══ */}
          {buildView === "list" && (
            <>
              <div style={{ padding: "54px 22px 18px" }}>
                <div style={{ fontSize: 9, letterSpacing: "0.25em", color: COLORS.muted, fontWeight: 600, textTransform: "uppercase", marginBottom: 10 }}>Daily Tracker</div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 38, fontWeight: 800, lineHeight: 1, color: COLORS.text }}>My Habit<br /><span style={{ color: COLORS.law1 }}>Goal</span></div>
                <div style={{ marginTop: 10, color: COLORS.sub, fontSize: 13 }}>
                  {savedHabits.length === 0 ? "Cast your first vote — design a habit to get started." : `${savedHabits.length} habit${savedHabits.length !== 1 ? "s" : ""} in progress`}
                </div>
              </div>

              <div style={{ padding: "0 20px" }}>
                {/* PROMINENT NEVER MISS TWICE BANNER */}
                {savedHabits.length > 0 && (
                  <div style={{ background: `linear-gradient(135deg, ${COLORS.law1}18 0%, ${COLORS.law1}08 100%)`, border: `1px solid ${COLORS.law1}50`, borderRadius: 16, padding: "16px 18px", marginBottom: 14, position: "relative", overflow: "hidden" }}>
                    <div style={{ position: "absolute", top: -10, right: -10, fontSize: 60, opacity: 0.06, color: COLORS.law1, fontFamily: "'Syne',sans-serif", fontWeight: 800 }}>2×</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: COLORS.law1 }} />
                      <div style={{ fontSize: 10, color: COLORS.law1, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase" }}>The Golden Rule</div>
                    </div>
                    <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 22, fontWeight: 700, color: COLORS.text, lineHeight: 1.15, marginBottom: 8 }}>
                      Never Miss Twice.
                    </div>
                    <div style={{ fontSize: 12, color: COLORS.sub, lineHeight: 1.7 }}>
                      Missing once is an accident — life happens. Missing twice is the start of a new habit. The recovery matters more than the miss.
                    </div>
                  </div>
                )}

                {savedHabits.length >= 2 && (
                  <div style={{ background: `${COLORS.law2}10`, border: `1px solid ${COLORS.law2}30`, borderRadius: 14, padding: "14px 16px", marginBottom: 14 }}>
                    <div style={{ fontSize: 10, color: COLORS.law2, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 6 }}>⚠ Master Before You Multiply</div>
                    <div style={{ fontSize: 12, color: COLORS.sub, lineHeight: 1.65 }}>
                      You have {savedHabits.length} habits going. Research shows people succeed when they focus on 1–2 at a time. Consider mastering these for 30+ days before adding more.
                    </div>
                  </div>
                )}

                <button onClick={startNewHabit} style={{ width: "100%", background: COLORS.law1, border: "none", borderRadius: 14, padding: "14px", fontSize: 13, fontWeight: 700, color: "#000", cursor: "pointer", fontFamily: "'Syne',sans-serif", marginBottom: 18, letterSpacing: "0.04em" }}>
                  + Design a New Habit
                </button>

                {savedHabits.map((h) => {
                  const done = habitDoneToday(h);
                  const streak = habitStreak(h);
                  return (
                    <div key={h.id} style={{ background: COLORS.surface, border: `1px solid ${done ? COLORS.law1 + "40" : COLORS.border}`, borderRadius: 16, padding: 16, marginBottom: 10, transition: "all .2s" }}>
                      <div className="tap" onClick={() => { setViewingHabit(h); setBuildView("view"); }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8, gap: 10 }}>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 16, fontWeight: 700, color: COLORS.text, marginBottom: 4 }}>{h.name}</div>
                            {h.identity && <div style={{ fontSize: 11, color: COLORS.sub, lineHeight: 1.5 }}>becoming someone who {h.identity}</div>}
                          </div>
                          {streak > 0 && (
                            <div style={{ background: `${COLORS.law2}15`, border: `1px solid ${COLORS.law2}40`, borderRadius: 8, padding: "4px 10px", flexShrink: 0 }}>
                              <span style={{ fontSize: 11, color: COLORS.law2, fontWeight: 700, fontFamily: "'Syne',sans-serif" }}>{streak} 🔥</span>
                            </div>
                          )}
                        </div>
                        {(h.time || h.location) && (
                          <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 12 }}>
                            {h.time}{h.time && h.location && " · "}{h.location}
                          </div>
                        )}
                      </div>
                      <button onClick={() => toggleTodayComplete(h)} style={{
                        width: "100%", background: done ? COLORS.law1 : COLORS.bg,
                        border: `1px solid ${done ? COLORS.law1 : COLORS.border}`,
                        borderRadius: 10, padding: "10px", fontSize: 12, fontWeight: 700,
                        color: done ? "#000" : COLORS.sub, cursor: "pointer",
                        fontFamily: "'Syne',sans-serif", letterSpacing: "0.04em",
                        transition: "all .2s",
                      }}>
                        {done ? "✓ DONE TODAY" : "MARK TODAY COMPLETE"}
                      </button>
                    </div>
                  );
                })}

                {savedHabits.length === 0 && habitsLoaded && (
                  <div style={{ textAlign: "center", padding: "40px 20px", color: COLORS.muted, fontSize: 13 }}>
                    No habits yet. Tap above to design your first.
                  </div>
                )}

                {savedHabits.length > 0 && (
                  <div style={{ marginTop: 16, padding: "14px 16px", background: `${COLORS.law1}08`, border: `1px solid ${COLORS.law1}20`, borderRadius: 12 }}>
                    <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 12, color: COLORS.law1, lineHeight: 1.6, fontStyle: "italic" }}>
                      "Never miss twice. Missing once is an accident — missing twice is the start of a new habit."
                    </div>
                  </div>
                )}
              </div>
            </>
          )}

          {/* ═══ VIEW: single habit detail with calendar ═══ */}
          {buildView === "view" && viewingHabit && (
            <>
              <div style={{ padding: "54px 22px 18px" }}>
                <div className="tap" onClick={() => { setViewingHabit(null); setBuildView("list"); }} style={{ display: "flex", alignItems: "center", gap: 6, color: COLORS.muted, fontSize: 13, marginBottom: 18, width: "fit-content" }}>← My habits</div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 30, fontWeight: 800, lineHeight: 1.1, color: COLORS.text }}>{viewingHabit.name}</div>
                {viewingHabit.identity && (
                  <div style={{ marginTop: 10, color: COLORS.law1, fontSize: 13, fontStyle: "italic", lineHeight: 1.6 }}>
                    becoming someone who {viewingHabit.identity}
                  </div>
                )}
              </div>

              <div style={{ padding: "0 20px" }}>
                {/* Stats Row */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 16 }}>
                  <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "12px 8px", textAlign: "center" }}>
                    <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 22, fontWeight: 800, color: COLORS.law2 }}>{habitStreak(viewingHabit)}</div>
                    <div style={{ fontSize: 9, color: COLORS.muted, fontWeight: 700, letterSpacing: "0.1em", marginTop: 2 }}>STREAK</div>
                  </div>
                  <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "12px 8px", textAlign: "center" }}>
                    <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 22, fontWeight: 800, color: COLORS.law1 }}>{(viewingHabit.completions || []).length}</div>
                    <div style={{ fontSize: 9, color: COLORS.muted, fontWeight: 700, letterSpacing: "0.1em", marginTop: 2 }}>VOTES CAST</div>
                  </div>
                  <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "12px 8px", textAlign: "center" }}>
                    <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 22, fontWeight: 800, color: COLORS.law3 }}>
                      {Math.max(1, Math.ceil((Date.now() - viewingHabit.createdAt) / 86400000))}
                    </div>
                    <div style={{ fontSize: 9, color: COLORS.muted, fontWeight: 700, letterSpacing: "0.1em", marginTop: 2 }}>DAYS IN</div>
                  </div>
                </div>

                {/* Mark Today Button */}
                <button onClick={() => toggleTodayComplete(viewingHabit)} style={{
                  width: "100%",
                  background: habitDoneToday(viewingHabit) ? COLORS.law1 : COLORS.surface,
                  border: `1px solid ${habitDoneToday(viewingHabit) ? COLORS.law1 : COLORS.border}`,
                  borderRadius: 12, padding: "14px",
                  fontSize: 13, fontWeight: 700,
                  color: habitDoneToday(viewingHabit) ? "#000" : COLORS.text,
                  cursor: "pointer", fontFamily: "'Syne',sans-serif",
                  letterSpacing: "0.04em", marginBottom: 18,
                }}>
                  {habitDoneToday(viewingHabit) ? "✓ DONE TODAY" : "MARK TODAY COMPLETE"}
                </button>

                {/* Calendar */}
                <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 16, padding: 16, marginBottom: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                    <div style={{ fontSize: 10, letterSpacing: "0.18em", color: COLORS.muted, fontWeight: 700, textTransform: "uppercase" }}>Don't break the chain</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 10, color: COLORS.muted }}>
                      <div style={{ width: 8, height: 8, borderRadius: 2, background: COLORS.law1 }} /> done
                    </div>
                  </div>

                  {/* Day labels */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 5, marginBottom: 6 }}>
                    {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                      <div key={i} style={{ fontSize: 9, color: COLORS.muted, textAlign: "center", fontWeight: 600 }}>{d}</div>
                    ))}
                  </div>

                  {/* Day cells: render last 6 weeks (42 days) ending today */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 5 }}>
                    {(() => {
                      const cells = [];
                      const today = new Date();
                      const todayDow = today.getDay();
                      // start from 5 weeks ago + alignment
                      const totalDays = 42;
                      const start = new Date(today);
                      start.setDate(today.getDate() - (totalDays - 1 - (6 - todayDow)));
                      const completions = new Set(viewingHabit.completions || []);
                      for (let i = 0; i < totalDays; i++) {
                        const d = new Date(start);
                        d.setDate(start.getDate() + i);
                        const ds = d.toISOString().split("T")[0];
                        const isToday = ds === todayStr;
                        const isFuture = d > today;
                        const isDone = completions.has(ds);
                        const inMonth = d.getMonth() === today.getMonth();
                        cells.push(
                          <div key={i} style={{
                            aspectRatio: "1",
                            borderRadius: 5,
                            background: isDone ? COLORS.law1 : (isFuture ? "transparent" : COLORS.bg),
                            border: isToday ? `1.5px solid ${COLORS.law2}` : `1px solid ${isFuture ? "transparent" : COLORS.border}`,
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: 9, color: isDone ? "#000" : (isFuture ? COLORS.border : (inMonth ? COLORS.sub : COLORS.muted)),
                            fontWeight: isToday || isDone ? 700 : 400,
                            opacity: isFuture ? 0.4 : 1,
                          }}>
                            {d.getDate()}
                          </div>
                        );
                      }
                      return cells;
                    })()}
                  </div>

                  <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${COLORS.border}`, fontSize: 11, color: COLORS.muted, lineHeight: 1.55, textAlign: "center" }}>
                    {(viewingHabit.completions || []).length === 0 ? (
                      <span>Cast your first vote today.</span>
                    ) : habitDoneToday(viewingHabit) ? (
                      <span style={{ color: COLORS.law1 }}>Voted today. The identity grows stronger.</span>
                    ) : (
                      <span>Last 6 weeks · keep the chain alive.</span>
                    )}
                  </div>
                </div>

                {/* The Recipe */}
                <div style={{ fontSize: 9, letterSpacing: "0.22em", color: COLORS.muted, fontWeight: 700, textTransform: "uppercase", marginBottom: 12 }}>Your System</div>
                {[
                  { label: "When & Where", value: viewingHabit.time && viewingHabit.location ? `${viewingHabit.time} at ${viewingHabit.location}` : null, color: COLORS.law1 },
                  { label: "Habit Stack", value: viewingHabit.stack ? `After I ${viewingHabit.stack}, I will do this` : null, color: COLORS.law1 },
                  { label: "Temptation Bundle", value: viewingHabit.bundle ? `Only during this habit: ${viewingHabit.bundle}` : null, color: COLORS.law2 },
                  { label: "Community", value: viewingHabit.culture || null, color: COLORS.law2 },
                  { label: "Start With", value: viewingHabit.twoMin || null, color: COLORS.law3 },
                  { label: "Prepared In Advance", value: viewingHabit.friction || null, color: COLORS.law3 },
                  { label: "Reward After", value: viewingHabit.reward || null, color: COLORS.law4 },
                  { label: "Tracked By", value: viewingHabit.tracking || null, color: COLORS.law4 },
                ].filter(r => r.value).map((r, i) => (
                  <div key={i} style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "12px 14px", marginBottom: 8 }}>
                    <div style={{ fontSize: 10, color: r.color, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 5 }}>{r.label}</div>
                    <div style={{ fontSize: 13, color: COLORS.text, lineHeight: 1.55 }}>{r.value}</div>
                  </div>
                ))}

                <button onClick={() => deleteHabit(viewingHabit.id)} style={{ marginTop: 20, width: "100%", background: "transparent", border: "1px solid #3A1A1A", borderRadius: 12, padding: "12px", fontSize: 12, color: "#8A4A4A", cursor: "pointer", fontFamily: "'Karla',sans-serif" }}>
                  Delete habit
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* ── BUILD: builder flow ── */}
      {screen === "build" && (
        <div className="fade" style={{ paddingBottom: 90, overflowY: "auto", maxHeight: "100vh", paddingTop: skippedAuth && !user ? 50 : 0 }}>
          <div style={{ padding: "54px 22px 20px" }}>
            {savedHabits.length > 0 && (
              <div className="tap" onClick={() => { setBuildView("list"); setScreen("goals"); }} style={{ display: "flex", alignItems: "center", gap: 6, color: COLORS.muted, fontSize: 13, marginBottom: 14, width: "fit-content" }}>← My habits</div>
            )}
            <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 38, fontWeight: 800, lineHeight: 1, color: COLORS.text }}>Design<br /><span style={{ color: COLORS.law1 }}>Your Habit</span></div>
            <div style={{ marginTop: 10, color: COLORS.sub, fontSize: 13 }}>Apply all four laws to engineer a habit that actually sticks.</div>
          </div>

          <div style={{ padding: "0 20px" }}>
            {/* Progress */}
            <div style={{ display: "flex", gap: 4, marginBottom: 24 }}>
              {BUILDER_STEPS.map((_, i) => (
                <div key={i} style={{ flex: 1, height: 3, borderRadius: 99, background: i <= builderStep ? COLORS.law1 : COLORS.border, transition: "background .3s" }} />
              ))}
            </div>

            {builderStep === 0 && (
              <div className="fade">
                <div style={{ fontSize: 9, letterSpacing: "0.22em", color: COLORS.law1, fontWeight: 700, textTransform: "uppercase", marginBottom: 12 }}>Step 1 — Foundation</div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 22, fontWeight: 700, color: COLORS.text, marginBottom: 6 }}>Start with Identity</div>
                <div style={{ fontSize: 13, color: COLORS.sub, lineHeight: 1.7, marginBottom: 20 }}>
                  Don't ask "what do I want to achieve?" Ask "who do I want to become?" Every action is a vote for that identity. The behavior follows naturally.
                </div>
                <div style={{ background: COLORS.surface, borderRadius: 16, padding: 18, border: `1px solid ${COLORS.border}`, marginBottom: 14 }}>
                  <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 8, fontWeight: 600 }}>What habit do you want to build?</div>
                  <input value={habit.name} onChange={e => updateHabit("name", e.target.value)} placeholder="e.g. Exercise, reading, meditation..." style={{ width: "100%", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "12px 14px", color: COLORS.text, fontSize: 13 }} />
                </div>
                <div style={{ background: COLORS.surface, borderRadius: 16, padding: 18, border: `1px solid ${COLORS.border}`, marginBottom: 20 }}>
                  <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 8, fontWeight: 600 }}>Complete this sentence:</div>
                  <div style={{ fontSize: 13, color: COLORS.sub, marginBottom: 10 }}>I am becoming someone who...</div>
                  <input value={habit.identity} onChange={e => updateHabit("identity", e.target.value)} placeholder="e.g. takes care of their body every day" style={{ width: "100%", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "12px 14px", color: COLORS.text, fontSize: 13 }} />
                </div>
              </div>
            )}

            {builderStep === 1 && (
              <div className="fade">
                <div style={{ fontSize: 9, letterSpacing: "0.22em", color: COLORS.law1, fontWeight: 700, textTransform: "uppercase", marginBottom: 12 }}>Step 2 — Law 1</div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 22, fontWeight: 700, color: COLORS.law1, marginBottom: 6 }}>Make It Obvious</div>
                <div style={{ fontSize: 13, color: COLORS.sub, lineHeight: 1.7, marginBottom: 20 }}>Set a specific time, location, and anchor habit. Vague intentions fail. Precise ones succeed.</div>
                <div style={{ background: COLORS.surface, borderRadius: 16, padding: 18, border: `1px solid ${COLORS.border}`, marginBottom: 12 }}>
                  <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 6, fontWeight: 600 }}>Implementation Intention</div>
                  <div style={{ fontSize: 12, color: COLORS.law1, marginBottom: 12 }}>I will [habit] at [time] in [location]</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    <div>
                      <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 6 }}>Time</div>
                      <input value={habit.time} onChange={e => updateHabit("time", e.target.value)} placeholder="7:00am" style={{ width: "100%", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "10px 12px", color: COLORS.text, fontSize: 12 }} />
                    </div>
                    <div>
                      <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 6 }}>Location</div>
                      <input value={habit.location} onChange={e => updateHabit("location", e.target.value)} placeholder="My bedroom" style={{ width: "100%", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "10px 12px", color: COLORS.text, fontSize: 12 }} />
                    </div>
                  </div>
                </div>
                <div style={{ background: COLORS.surface, borderRadius: 16, padding: 18, border: `1px solid ${COLORS.border}`, marginBottom: 20 }}>
                  <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 6, fontWeight: 600 }}>Habit Stack (optional)</div>
                  <div style={{ fontSize: 12, color: COLORS.law1, marginBottom: 10 }}>After I [existing habit], I will do this</div>
                  <input value={habit.stack} onChange={e => updateHabit("stack", e.target.value)} placeholder="e.g. pour my morning coffee" style={{ width: "100%", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "10px 12px", color: COLORS.text, fontSize: 12 }} />
                </div>
              </div>
            )}

            {builderStep === 2 && (
              <div className="fade">
                <div style={{ fontSize: 9, letterSpacing: "0.22em", color: COLORS.law2, fontWeight: 700, textTransform: "uppercase", marginBottom: 12 }}>Step 3 — Law 2</div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 22, fontWeight: 700, color: COLORS.law2, marginBottom: 6 }}>Make It Attractive</div>
                <div style={{ fontSize: 13, color: COLORS.sub, lineHeight: 1.7, marginBottom: 20 }}>The brain acts on anticipated pleasure, not future results. Create a craving to attach to this habit.</div>
                <div style={{ background: COLORS.surface, borderRadius: 16, padding: 18, border: `1px solid ${COLORS.border}`, marginBottom: 12 }}>
                  <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 6, fontWeight: 600 }}>Temptation Bundle</div>
                  <div style={{ fontSize: 12, color: COLORS.law2, marginBottom: 10 }}>Something I enjoy that I'll ONLY do during this habit</div>
                  <input value={habit.bundle} onChange={e => updateHabit("bundle", e.target.value)} placeholder="e.g. my favorite podcast, a great playlist..." style={{ width: "100%", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "10px 12px", color: COLORS.text, fontSize: 12 }} />
                </div>
                <div style={{ background: COLORS.surface, borderRadius: 16, padding: 18, border: `1px solid ${COLORS.border}`, marginBottom: 20 }}>
                  <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 6, fontWeight: 600 }}>Community / Culture</div>
                  <div style={{ fontSize: 12, color: COLORS.law2, marginBottom: 10 }}>Who could I join where this habit is normal?</div>
                  <input value={habit.culture} onChange={e => updateHabit("culture", e.target.value)} placeholder="e.g. a running group, online community..." style={{ width: "100%", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "10px 12px", color: COLORS.text, fontSize: 12 }} />
                </div>
              </div>
            )}

            {builderStep === 3 && (
              <div className="fade">
                <div style={{ fontSize: 9, letterSpacing: "0.22em", color: COLORS.law3, fontWeight: 700, textTransform: "uppercase", marginBottom: 12 }}>Step 4 — Law 3</div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 22, fontWeight: 700, color: COLORS.law3, marginBottom: 6 }}>Make It Easy</div>
                <div style={{ fontSize: 13, color: COLORS.sub, lineHeight: 1.7, marginBottom: 20 }}>The biggest threat to a new habit is starting. Eliminate every unnecessary obstacle to beginning.</div>
                <div style={{ background: COLORS.surface, borderRadius: 16, padding: 18, border: `1px solid ${COLORS.border}`, marginBottom: 12 }}>
                  <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 6, fontWeight: 600 }}>Two-Minute Version</div>
                  <div style={{ fontSize: 12, color: COLORS.law3, marginBottom: 10 }}>Scale your habit down to under 2 minutes</div>
                  <input value={habit.twoMin} onChange={e => updateHabit("twoMin", e.target.value)} placeholder="e.g. put on running shoes, write one sentence..." style={{ width: "100%", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "10px 12px", color: COLORS.text, fontSize: 12 }} />
                </div>
                <div style={{ background: COLORS.surface, borderRadius: 16, padding: 18, border: `1px solid ${COLORS.border}`, marginBottom: 20 }}>
                  <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 6, fontWeight: 600 }}>Friction Reduction</div>
                  <div style={{ fontSize: 12, color: COLORS.law3, marginBottom: 10 }}>What will I prepare in advance to make starting effortless?</div>
                  <input value={habit.friction} onChange={e => updateHabit("friction", e.target.value)} placeholder="e.g. lay out gym clothes the night before..." style={{ width: "100%", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "10px 12px", color: COLORS.text, fontSize: 12 }} />
                </div>
              </div>
            )}

            {builderStep === 4 && (
              <div className="fade">
                <div style={{ fontSize: 9, letterSpacing: "0.22em", color: COLORS.law4, fontWeight: 700, textTransform: "uppercase", marginBottom: 12 }}>Step 5 — Law 4</div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 22, fontWeight: 700, color: COLORS.law4, marginBottom: 6 }}>Make It Satisfying</div>
                <div style={{ fontSize: 13, color: COLORS.sub, lineHeight: 1.7, marginBottom: 20 }}>The ending of a habit determines if you return. Build in immediate satisfaction — before the long-term results arrive.</div>
                <div style={{ background: COLORS.surface, borderRadius: 16, padding: 18, border: `1px solid ${COLORS.border}`, marginBottom: 12 }}>
                  <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 6, fontWeight: 600 }}>Immediate Reward</div>
                  <div style={{ fontSize: 12, color: COLORS.law4, marginBottom: 10 }}>What small thing will I enjoy immediately after completing this?</div>
                  <input value={habit.reward} onChange={e => updateHabit("reward", e.target.value)} placeholder="e.g. 10 min of my show, a great coffee, a walk..." style={{ width: "100%", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "10px 12px", color: COLORS.text, fontSize: 12 }} />
                </div>
                <div style={{ background: COLORS.surface, borderRadius: 16, padding: 18, border: `1px solid ${COLORS.border}`, marginBottom: 20 }}>
                  <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 6, fontWeight: 600 }}>Tracking Method</div>
                  <div style={{ fontSize: 12, color: COLORS.law4, marginBottom: 10 }}>How will I track the chain? (Never miss twice.)</div>
                  <input value={habit.tracking} onChange={e => updateHabit("tracking", e.target.value)} placeholder="e.g. calendar X, habit app, journal check..." style={{ width: "100%", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "10px 12px", color: COLORS.text, fontSize: 12 }} />
                </div>
              </div>
            )}

            {builderStep === 5 && (
              <div className="fade">
                <div style={{ fontSize: 9, letterSpacing: "0.22em", color: COLORS.law1, fontWeight: 700, textTransform: "uppercase", marginBottom: 12 }}>Your Habit Recipe</div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 22, fontWeight: 700, color: COLORS.text, marginBottom: 16 }}>{habit.name || "Your Habit"}</div>
                {[
                  { label: "Identity", value: habit.identity ? `I am becoming someone who ${habit.identity}` : null, color: COLORS.text },
                  { label: "When & Where", value: habit.time && habit.location ? `${habit.time} at ${habit.location}` : null, color: COLORS.law1 },
                  { label: "Habit Stack", value: habit.stack ? `After I ${habit.stack}, I will do this` : null, color: COLORS.law1 },
                  { label: "Temptation Bundle", value: habit.bundle ? `Only during this habit: ${habit.bundle}` : null, color: COLORS.law2 },
                  { label: "Community", value: habit.culture || null, color: COLORS.law2 },
                  { label: "Start With", value: habit.twoMin || null, color: COLORS.law3 },
                  { label: "Prepared In Advance", value: habit.friction || null, color: COLORS.law3 },
                  { label: "Reward After", value: habit.reward || null, color: COLORS.law4 },
                  { label: "Tracked By", value: habit.tracking || null, color: COLORS.law4 },
                ].filter(r => r.value).map((r, i) => (
                  <div key={i} style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "12px 14px", marginBottom: 8 }}>
                    <div style={{ fontSize: 10, color: r.color, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 5 }}>{r.label}</div>
                    <div style={{ fontSize: 13, color: COLORS.text, lineHeight: 1.55 }}>{r.value}</div>
                  </div>
                ))}
                <div style={{ marginTop: 8, background: "#0B1F0B", border: "1px solid #1A3A1A", borderRadius: 14, padding: 16 }}>
                  <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 14, color: COLORS.law1, lineHeight: 1.55 }}>
                    "Every action is a vote for the type of person you want to become. Start casting votes."
                  </div>
                </div>

                {/* Don't overcommit reminder */}
                {savedHabits.length >= 1 && !saveSuccess && (
                  <div style={{ marginTop: 14, background: `${COLORS.law2}10`, border: `1px solid ${COLORS.law2}30`, borderRadius: 12, padding: "12px 14px" }}>
                    <div style={{ fontSize: 10, color: COLORS.law2, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 5 }}>⚠ Heads up</div>
                    <div style={{ fontSize: 12, color: COLORS.sub, lineHeight: 1.6 }}>
                      You already have {savedHabits.length} habit{savedHabits.length > 1 ? "s" : ""}. Mastering 1–2 at a time beats juggling many. Are you sure you're ready for another?
                    </div>
                  </div>
                )}

                {/* Save Button */}
                {!saveSuccess ? (
                  <button onClick={saveCurrentHabit} disabled={!habit.name.trim()} style={{
                    marginTop: 14, width: "100%",
                    background: habit.name.trim() ? COLORS.law1 : COLORS.border,
                    border: "none", borderRadius: 12, padding: "15px",
                    fontSize: 14, fontWeight: 700,
                    color: habit.name.trim() ? "#000" : COLORS.muted,
                    cursor: habit.name.trim() ? "pointer" : "not-allowed",
                    fontFamily: "'Syne',sans-serif", letterSpacing: "0.04em",
                  }}>
                    Save to My Habit Goal →
                  </button>
                ) : (
                  <div className="fade" style={{ marginTop: 14, background: `linear-gradient(135deg, ${COLORS.law1}25 0%, ${COLORS.law1}10 100%)`, border: `1.5px solid ${COLORS.law1}`, borderRadius: 14, padding: "18px", textAlign: "center" }}>
                    <div style={{ fontSize: 28, marginBottom: 6 }}>✓</div>
                    <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 16, fontWeight: 700, color: COLORS.law1, marginBottom: 6 }}>Saved to My Habit Goal</div>
                    <div style={{ fontSize: 12, color: COLORS.sub, lineHeight: 1.6, marginBottom: 14 }}>
                      It'll be there whenever you need it. Open the Goals tab anytime to track your progress.
                    </div>
                    <button onClick={() => { setSaveSuccess(false); setBuildView("list"); setScreen("goals"); }} style={{
                      width: "100%", background: COLORS.law1, border: "none",
                      borderRadius: 10, padding: "12px", fontSize: 13, fontWeight: 700,
                      color: "#000", cursor: "pointer",
                      fontFamily: "'Syne',sans-serif", letterSpacing: "0.04em",
                    }}>
                      Open My Habit Goal →
                    </button>
                  </div>
                )}

                {!saveSuccess && savedHabits.length > 0 && (
                  <button onClick={() => { setSaveSuccess(false); setBuildView("list"); setScreen("goals"); }} style={{ marginTop: 10, width: "100%", background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "12px", fontSize: 12, color: COLORS.muted, cursor: "pointer", fontFamily: "'Karla',sans-serif" }}>
                    View My Habit Goal →
                  </button>
                )}
              </div>
            )}

            {/* Nav Buttons */}
            {builderStep < 5 && (
              <div style={{ display: "flex", gap: 10 }}>
                {builderStep > 0 && (
                  <button onClick={() => setBuilderStep(p => p - 1)} style={{ flex: 1, background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "14px", fontSize: 13, color: COLORS.muted, cursor: "pointer", fontFamily: "'Karla',sans-serif" }}>
                    ← Back
                  </button>
                )}
                <button onClick={() => setBuilderStep(p => p + 1)} style={{ flex: 2, background: COLORS.law1, border: "none", borderRadius: 12, padding: "14px", fontSize: 13, fontWeight: 700, color: "#000", cursor: "pointer", fontFamily: "'Syne',sans-serif" }}>
                  {builderStep === 4 ? "See Your Recipe →" : "Continue →"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── COACH ── */}
      {screen === "coach" && (
        <div className="fade" style={{ display: "flex", flexDirection: "column", height: "100vh", paddingBottom: 86, paddingTop: skippedAuth && !user ? 50 : 0 }}>
          {/* Header */}
          <div style={{ padding: "54px 22px 16px", flexShrink: 0, borderBottom: `1px solid ${COLORS.border}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 12 }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: COLORS.law1, boxShadow: `0 0 8px ${COLORS.law1}` }} />
                  <div style={{ fontSize: 9, letterSpacing: "0.22em", color: COLORS.law1, fontWeight: 700, textTransform: "uppercase" }}>Online · Ready</div>
                </div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 28, fontWeight: 800, lineHeight: 1, color: COLORS.text }}>
                  Habit <span style={{ color: COLORS.law1 }}>Coach</span>
                </div>
                <div style={{ marginTop: 6, color: COLORS.sub, fontSize: 11, lineHeight: 1.5 }}>
                  Trained on Atomic Habits · personalized to your habits
                </div>
              </div>
              {coachStarted && (
                <button onClick={resetCoach} style={{ background: "transparent", border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "6px 10px", fontSize: 10, color: COLORS.muted, cursor: "pointer", fontFamily: "'Karla',sans-serif", flexShrink: 0 }}>
                  New chat
                </button>
              )}
            </div>
          </div>

          {/* Messages area */}
          <div style={{ flex: 1, overflowY: "auto", padding: "16px 18px 8px" }}>
            {!coachStarted && (
              <div className="fade">
                {/* Welcome card */}
                <div style={{ background: `linear-gradient(135deg, ${COLORS.law1}12 0%, ${COLORS.surface} 100%)`, border: `1px solid ${COLORS.law1}30`, borderRadius: 16, padding: 18, marginBottom: 18 }}>
                  <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 16, fontWeight: 700, color: COLORS.text, marginBottom: 8 }}>
                    What can I help you with?
                  </div>
                  <div style={{ fontSize: 13, color: COLORS.sub, lineHeight: 1.7 }}>
                    I'm your habit coach — I've internalized every concept from <em style={{ color: COLORS.law1 }}>Atomic Habits</em>. Ask me anything about building, breaking, or mastering habits. I'll diagnose which of the 4 Laws is your breaking point and give you the exact technique.
                  </div>
                  {savedHabits.length > 0 && (
                    <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${COLORS.law1}20`, fontSize: 11, color: COLORS.law1 }}>
                      ✓ I can see your {savedHabits.length} saved habit{savedHabits.length > 1 ? "s" : ""} — I'll reference them when relevant.
                    </div>
                  )}
                </div>

                {/* Topic categories */}
                <div style={{ fontSize: 9, letterSpacing: "0.22em", color: COLORS.muted, fontWeight: 700, textTransform: "uppercase", marginBottom: 12 }}>What people ask</div>

                {[
                  { cat: "BUILDING", icon: "◎", color: COLORS.law1, qs: ["How do I start a habit when I'm not motivated?", "What's the smallest version of a workout habit?", "How do I build a morning routine that actually sticks?"] },
                  { cat: "BREAKING", icon: "✕", color: "#E05C5C", qs: ["How do I stop scrolling my phone at night?", "I keep eating junk food when I'm stressed", "How do I quit a habit I've had for years?"] },
                  { cat: "STAYING ON TRACK", icon: "↻", color: COLORS.law3, qs: ["I missed 3 days — should I just give up?", "Why do I always quit after 2 weeks?", "How do I get back on track after a slump?"] },
                  { cat: "DEEPER QUESTIONS", icon: "✦", color: COLORS.law4, qs: ["How long until I see real results?", "What's the difference between identity and goals?", "Am I tracking the right thing?"] },
                ].map((group, gi) => (
                  <div key={gi} style={{ marginBottom: 16 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                      <div style={{ width: 22, height: 22, borderRadius: "50%", background: `${group.color}15`, border: `1px solid ${group.color}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: group.color }}>{group.icon}</div>
                      <div style={{ fontSize: 10, letterSpacing: "0.18em", color: group.color, fontWeight: 700 }}>{group.cat}</div>
                    </div>
                    {group.qs.map((q, i) => (
                      <div key={i} className="tap" onClick={() => { setCoachInput(q); }} style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "10px 12px", marginBottom: 6, fontSize: 12, color: COLORS.sub, lineHeight: 1.5, cursor: "pointer" }}>
                        {q}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            )}

            {/* Conversation messages */}
            {coachMessages.map((m, i) => (
              <div key={i} className="fade" style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start", marginBottom: 12 }}>
                <div style={{
                  maxWidth: "88%",
                  background: m.role === "user" ? COLORS.law1 : COLORS.surface,
                  border: m.role === "user" ? "none" : `1px solid ${COLORS.border}`,
                  borderRadius: m.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                  padding: "12px 14px",
                  color: m.role === "user" ? "#000" : COLORS.text,
                  fontSize: 13, lineHeight: 1.7,
                  whiteSpace: "pre-wrap", wordBreak: "break-word",
                  fontWeight: m.role === "user" ? 500 : 400,
                }}>
                  {m.role === "assistant" && (
                    <div style={{ fontSize: 9, letterSpacing: "0.18em", color: COLORS.law1, fontWeight: 700, textTransform: "uppercase", marginBottom: 8, display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ display: "inline-block", width: 5, height: 5, borderRadius: "50%", background: COLORS.law1 }} />
                      Coach
                    </div>
                  )}
                  {m.content}
                </div>
              </div>
            ))}

            {coachLoading && (
              <div className="fade" style={{ display: "flex", justifyContent: "flex-start", marginBottom: 12 }}>
                <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: "16px 16px 16px 4px", padding: "14px 18px", display: "flex", gap: 6 }}>
                  {[0, 1, 2].map(i => (
                    <div key={i} className="pulse" style={{ width: 7, height: 7, borderRadius: "50%", background: COLORS.law1, animationDelay: `${i * 0.22}s` }} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Input area - fixed at bottom above nav */}
          <div style={{ flexShrink: 0, padding: "10px 16px 12px", borderTop: `1px solid ${COLORS.border}`, background: COLORS.bg }}>
            <div style={{ display: "flex", gap: 8, alignItems: "flex-end" }}>
              <textarea
                value={coachInput}
                onChange={e => setCoachInput(e.target.value)}
                onKeyDown={e => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendCoach();
                  }
                }}
                placeholder={coachStarted ? "Ask a follow-up..." : "What habit are you working on?"}
                rows={1}
                style={{
                  flex: 1, background: COLORS.surface,
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: 18, padding: "10px 14px",
                  color: COLORS.text, fontSize: 13, lineHeight: 1.5,
                  resize: "none", maxHeight: 100, minHeight: 38,
                  transition: "border-color .2s",
                }}
                onFocus={e => e.target.style.borderColor = COLORS.law1}
                onBlur={e => e.target.style.borderColor = COLORS.border}
              />
              <button onClick={sendCoach} disabled={coachLoading || !coachInput.trim()} style={{
                width: 38, height: 38, borderRadius: "50%",
                background: coachInput.trim() && !coachLoading ? COLORS.law1 : COLORS.border,
                color: coachInput.trim() && !coachLoading ? "#000" : COLORS.muted,
                border: "none",
                cursor: coachInput.trim() && !coachLoading ? "pointer" : "not-allowed",
                fontSize: 16, fontWeight: 700, flexShrink: 0,
                transition: "all .2s",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                ↑
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── NAV ── */}
      <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 430, background: COLORS.bg, borderTop: `1px solid ${COLORS.border}`, padding: "10px 6px 22px", display: "flex", justifyContent: "space-around", zIndex: 100 }}>
        {[
          { id: "home", icon: "◎", label: "Compound" },
          { id: "loop", icon: "↺", label: "Loop" },
          { id: "laws", icon: "⊞", label: "4 Laws" },
          { id: "build", icon: "◈", label: "Build" },
          { id: "goals", icon: "✓", label: "Goals" },
          { id: "coach", icon: "✦", label: "Coach" },
        ].map(t => {
          const a = screen === t.id;
          return (
            <button key={t.id} className="nav-btn" onClick={() => { if (t.id === "goals") setBuildView("list"); setScreen(t.id); }} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, padding: "5px 6px", borderRadius: 10 }}>
              <span style={{ fontSize: 17, color: a ? COLORS.law1 : COLORS.border }}>{t.icon}</span>
              <span style={{ fontSize: 8, color: a ? COLORS.law1 : COLORS.muted, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>{t.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
