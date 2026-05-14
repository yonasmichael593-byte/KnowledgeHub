import { useState, useEffect, useCallback } from "react";

// ─── Design tokens ────────────────────────────────────────────────────────────
const C = {
  sage: "#4A7C59",
  sageLight: "#E8F2EC",
  sageMid: "#6B9E7A",
  amber: "#E8A020",
  amberLight: "#FEF3DC",
  coral: "#E05C4B",
  coralLight: "#FDECEA",
  sky: "#3A7BD5",
  skyLight: "#EBF2FD",
  plum: "#6C4FA3",
  plumLight: "#F1EDF9",
  cream: "#FDFAF5",
  warmGray: "#F4F1EB",
  border: "#E5E0D5",
  text: "#2C2416",
  textMid: "#6B6354",
  textLight: "#9B9285",
  white: "#FFFFFF",
};

const PLANS = [
  {
    id: "free",
    name: "Sprout",
    price: 0,
    period: "",
    tagline: "Start your screen-free journey",
    color: C.sage,
    bg: C.sageLight,
    features: [
      "5 activity ideas/month",
      "Basic morning routine",
      "1 child profile",
      "Community scripts",
    ],
    missing: ["Parent script coach", "AI activity generator", "Homework coach", "Unlimited routines"],
  },
  {
    id: "monthly",
    name: "Bloom",
    price: 9.99,
    period: "/mo",
    tagline: "Everything a family needs",
    color: C.sky,
    bg: C.skyLight,
    popular: true,
    features: [
      "Unlimited activity ideas",
      "All 7 routine templates",
      "3 child profiles",
      "Full script coach library",
      "Homework conflict coach",
      "AI activity generator",
    ],
    missing: ["Family sharing (5 members)", "Priority support"],
  },
  {
    id: "yearly",
    name: "Bloom Annual",
    price: 79.99,
    period: "/yr",
    badge: "Save 33%",
    tagline: "Best value for committed families",
    color: C.plum,
    bg: C.plumLight,
    features: [
      "Everything in Bloom",
      "3 child profiles",
      "Downloadable routine PDFs",
      "New content first",
      "Email support",
    ],
    missing: ["Family sharing (5 members)"],
  },
  {
    id: "family",
    name: "Village",
    price: 14.99,
    period: "/mo",
    tagline: "Share with your whole village",
    color: C.amber,
    bg: C.amberLight,
    features: [
      "Everything in Bloom Annual",
      "5 family member accounts",
      "Unlimited child profiles",
      "Co-parent collaboration",
      "Priority support",
      "Early feature access",
    ],
    missing: [],
  },
];

const SCRIPTS = {
  "Screen Time Conflicts": [
    {
      situation: "Child refuses to stop YouTube",
      age: "5–8",
      script: `"I can see you're really enjoying this video. Our timer says we have 2 minutes left — let's watch the end of this part together, then you get to pick what we do next. You choose: building LEGOs or drawing your favorite animal?"`,
      tip: "Always offer a positive alternative immediately. Never just say 'stop'.",
    },
    {
      situation: "Gaming meltdown when time is up",
      age: "8–12",
      script: `"I know stopping mid-game feels unfair. Next time, I'll give you a 10-minute and 5-minute warning so you can find a good stopping point. For now, let's take 3 deep breaths together. What's the coolest thing that happened in your game today?"`,
      tip: "Validate the feeling before redirecting. Ask about the game to show genuine interest.",
    },
    {
      situation: "Requesting screens at restaurants",
      age: "4–10",
      script: `"Our family rule is that restaurants are talking time. I've got our 'restaurant kit' — want to pick: the story dice, the drawing pad, or the question cards? You get to be the host tonight and ask us questions."`,
      tip: "Prepare a small 'analog kit' in your bag before leaving home.",
    },
    {
      situation: "Boredom immediately triggers screen requests",
      age: "6–12",
      script: `"Boredom is actually your brain's way of getting creative! Before screens, let's do the '5-minute boredom buster.' I'll time you — can you build something using only what's in this room? If you still want a screen after, we'll talk about it."`,
      tip: "Research shows 5–10 minutes of unstructured boredom leads to creative play 70% of the time.",
    },
    {
      situation: "Bedtime screen resistance",
      age: "7–14",
      script: `"Screens make your brain think it's still daytime, and then you can't sleep well and tomorrow feels hard. Let's do our wind-down swap — you pick: audiobook, reading, or talking about your day? I'll stay with you for the first 10 minutes."`,
      tip: "Frame it as 'brain science' not rules. Kids respond better to understanding the 'why'.",
    },
    {
      situation: "Travel — 'I need my iPad'",
      age: "5–12",
      script: `"The iPad is our last resort today — first we do our Travel Adventure game. Every time you spot something from this list, you get a sticker. When you fill a row, you pick the next music we listen to. Ready? Let's start!"`,
      tip: "Prepare a printed 'travel bingo' card before any trip over 30 minutes.",
    },
  ],
  "Tantrums & Meltdowns": [
    {
      situation: "Full meltdown after screen removed",
      age: "3–7",
      script: `"I see you're having really big feelings right now. I'm going to sit right here with you. You don't have to talk yet. [Wait 2–3 minutes in calm silence.] When you're ready, we can figure this out together."`,
      tip: "During a meltdown, no negotiating. Just presence. Save the conversation for after calm.",
    },
    {
      situation: "Escalating anger about screen limits",
      age: "8–14",
      script: `"I'm not going to argue about this right now because I don't want us to say things we regret. Take 10 minutes in your room. I'll come check on you and we can talk about what happened calmly — I do want to hear your side."`,
      tip: "Returning to the conversation shows respect. Many parents skip this step.",
    },
  ],
  "Homework Conflicts": [
    {
      situation: "'I can't do homework without music/YouTube'",
      age: "9–15",
      script: `"Let's try an experiment — we'll do 20 minutes silent, then 20 minutes with your music, and track which session you got more done. You pick the order. I'll do my own work next to you."`,
      tip: "Making it a curiosity experiment reduces power struggles immediately.",
    },
    {
      situation: "Procrastination to game instead",
      age: "10–16",
      script: `"Here's our deal: 30 minutes focused homework — I'll set the timer — then 25 minutes gaming. After that, we assess where you are. This way you actually get more gaming time because we're not fighting about it."`,
      tip: "The Pomodoro technique works exceptionally well for screen-resistant teens.",
    },
    {
      situation: "Homework refusal / I hate school",
      age: "8–13",
      script: `"I hear you — school can be exhausting. You don't have to love it. But let's get it done so the rest of your evening is YOURS. Tell me the ONE thing you dislike most about tonight's homework. Let's start with something else first."`,
      tip: "Starting with the easiest task builds momentum. Always end the session with acknowledgment.",
    },
  ],
};

const ROUTINES = {
  Morning: {
    icon: "🌅",
    color: C.amber,
    bg: C.amberLight,
    steps: [
      { time: "6:30", label: "Wake up + stretch", duration: 10, tip: "Open curtains first — natural light resets the body clock" },
      { time: "6:40", label: "Brush teeth + wash face", duration: 10, tip: "Audiobook or fun podcast makes this feel like a treat" },
      { time: "6:50", label: "Get dressed independently", duration: 10, tip: "Lay clothes out night before to remove morning decisions" },
      { time: "7:00", label: "Breakfast together", duration: 20, tip: "No screens at breakfast. Use this for a daily connection question." },
      { time: "7:20", label: "Pack bag + check list", duration: 10, tip: "Printed checklist on fridge — kids love checking off tasks" },
      { time: "7:30", label: "Family huddle / affirmation", duration: 5, tip: "One thing each person is looking forward to today" },
      { time: "7:35", label: "Leave for school", duration: 0, tip: "" },
    ],
  },
  "After School": {
    icon: "🎒",
    color: C.sageMid,
    bg: C.sageLight,
    steps: [
      { time: "3:00", label: "Snack + decompress time", duration: 20, tip: "This is critical — kids need 20 min of unstructured wind-down" },
      { time: "3:20", label: "Outdoor or physical play", duration: 30, tip: "Non-negotiable. Physical movement improves homework focus by 30%" },
      { time: "3:50", label: "Homework block", duration: 45, tip: "Same spot, same time every day. Environment = habit" },
      { time: "4:35", label: "Free choice activity", duration: 45, tip: "Earned and meaningful. Let them choose within pre-agreed options" },
      { time: "5:20", label: "Help with dinner prep", duration: 20, tip: "Cooking together builds life skills and connection" },
    ],
  },
  Bedtime: {
    icon: "🌙",
    color: C.plum,
    bg: C.plumLight,
    steps: [
      { time: "7:00", label: "Screens off — no exceptions", duration: 0, tip: "Place devices outside bedroom. This is the single most impactful change." },
      { time: "7:00", label: "Bath or shower", duration: 20, tip: "Warm water lowers core body temperature, triggering sleep onset" },
      { time: "7:20", label: "Pajamas + tidy room", duration: 10, tip: "Tidy environment = calmer mind at bedtime" },
      { time: "7:30", label: "Reading together", duration: 20, tip: "Rotate: parent reads, child reads, audiobook. All build vocabulary." },
      { time: "7:50", label: "Gratitude + connection chat", duration: 10, tip: "Ask: best part of day, hardest part, one thing they're proud of" },
      { time: "8:00", label: "Lights out", duration: 0, tip: "" },
    ],
  },
  Weekends: {
    icon: "☀️",
    color: C.coral,
    bg: C.coralLight,
    steps: [
      { time: "8:00", label: "Slow morning — no rushing", duration: 60, tip: "Weekends are for restoration. Don't schedule the morning." },
      { time: "9:00", label: "Family breakfast + planning", duration: 30, tip: "Let each family member pitch one activity for the day" },
      { time: "9:30", label: "Outdoor adventure block", duration: 90, tip: "At minimum: a walk. Target: nature, movement, discovery." },
      { time: "11:00", label: "Creative or hobby time", duration: 60, tip: "Craft, music, cooking, building — anything hands-on" },
      { time: "12:00", label: "Lunch + rest", duration: 60, tip: "" },
      { time: "1:00", label: "Family project or errands", duration: 90, tip: "Include kids in real-world tasks — they love feeling capable" },
      { time: "2:30", label: "Free play / reading", duration: 60, tip: "" },
      { time: "4:00", label: "Optional screen time window", duration: 60, tip: "If earned and agreed — set timer, no negotiation" },
      { time: "5:00", label: "Family dinner prep", duration: 60, tip: "" },
    ],
  },
};

const ACTIVITIES = [
  { name: "Cardboard City", ages: [4,9], time: 45, energy: "low", location: "indoor", mood: "creative", materials: "cardboard boxes, markers, scissors", goal: "creativity", description: "Build a whole city from cardboard — houses, roads, shops. Add toy cars and people." },
  { name: "Nature Scavenger Hunt", ages: [5,12], time: 30, energy: "high", location: "outdoor", mood: "adventurous", materials: "printed list, bag", goal: "exploration", description: "Find 20 things from nature: a round rock, a yellow leaf, something that smells nice..." },
  { name: "Kitchen Science Lab", ages: [6,12], time: 40, energy: "medium", location: "indoor", mood: "curious", materials: "baking soda, vinegar, food coloring", goal: "learning", description: "Volcano, elephant toothpaste, color mixing experiments. Wear old clothes!" },
  { name: "Story Stones", ages: [4,8], time: 30, energy: "low", location: "indoor", mood: "calm", materials: "smooth stones, paint or markers", goal: "creativity", description: "Paint simple characters on stones, then use them to make up stories together." },
  { name: "Obstacle Course", ages: [4,10], time: 30, energy: "high", location: "indoor", mood: "energetic", materials: "pillows, tape, chairs, blankets", goal: "movement", description: "Design and run an indoor obstacle course — time each other and try to beat your record." },
  { name: "Recipe Together", ages: [5,14], time: 60, energy: "medium", location: "indoor", mood: "calm", materials: "pantry staples", goal: "life skills", description: "Let the child pick a simple recipe and lead the cooking. You're the helper today." },
  { name: "Puddle Science", ages: [3,7], time: 20, energy: "high", location: "outdoor", mood: "adventurous", materials: "rain boots, old clothes", goal: "exploration", description: "After rain: measure puddle depth, experiment with what floats, make leaf boats." },
  { name: "Letter to Future Self", ages: [8,16], time: 30, energy: "low", location: "indoor", mood: "reflective", materials: "paper, envelope, pen", goal: "reflection", description: "Write a letter to be opened in 1 year. Draw, describe feelings, make predictions." },
  { name: "Blanket Fort Architecture", ages: [5,11], time: 45, energy: "medium", location: "indoor", mood: "creative", materials: "blankets, pillows, chairs, clothespins", goal: "creativity", description: "Plan and build the most epic fort. Add flashlights and read inside it." },
  { name: "Bird Watch & Journal", ages: [6,14], time: 30, energy: "low", location: "outdoor", mood: "calm", materials: "notebook, pencil, maybe binoculars", goal: "nature", description: "Sit quietly and draw or describe every bird you see. Look up names afterward." },
  { name: "DIY Puppet Show", ages: [4,9], time: 60, energy: "medium", location: "indoor", mood: "creative", materials: "socks, googly eyes, glue, cardboard stage", goal: "creativity", description: "Make sock puppets and write a script. Perform for family or teddy bears." },
  { name: "Cloud Gazing & Journaling", ages: [5,14], time: 20, energy: "low", location: "outdoor", mood: "calm", materials: "blanket, notebook", goal: "reflection", description: "Lie back and find shapes in clouds. Draw your favorites and make up their stories." },
];

// ─── Utility ──────────────────────────────────────────────────────────────────
function Tag({ label, color, bg }) {
  return (
    <span style={{ background: bg || C.sageLight, color: color || C.sage, fontSize: 11, fontWeight: 600, letterSpacing: "0.04em", padding: "2px 8px", borderRadius: 20, display: "inline-block" }}>
      {label}
    </span>
  );
}

function Card({ children, style = {} }) {
  return (
    <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 16, padding: "20px 24px", ...style }}>
      {children}
    </div>
  );
}

function SectionHeader({ title, subtitle }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: C.text, margin: 0, fontFamily: "Georgia, serif" }}>{title}</h2>
      {subtitle && <p style={{ color: C.textMid, fontSize: 14, margin: "4px 0 0" }}>{subtitle}</p>}
    </div>
  );
}

function Button({ children, onClick, primary, small, color, style = {} }) {
  const bg = primary ? (color || C.sage) : C.white;
  const txt = primary ? C.white : (color || C.sage);
  return (
    <button onClick={onClick} style={{ background: bg, color: txt, border: `1.5px solid ${color || C.sage}`, borderRadius: 10, padding: small ? "6px 14px" : "10px 22px", fontSize: small ? 13 : 14, fontWeight: 600, cursor: "pointer", transition: "all 0.15s", ...style }}>
      {children}
    </button>
  );
}

// ─── AI Call via Anthropic API ────────────────────────────────────────────────
async function callClaude(prompt, systemPrompt = "") {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: systemPrompt || "You are a warm, expert child development specialist and family coach. Respond in a helpful, practical, parent-friendly tone. Keep responses concise and actionable.",
      messages: [{ role: "user", content: prompt }],
    }),
  });
  const data = await res.json();
  return data.content?.[0]?.text || "Unable to generate response. Please try again.";
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
function Dashboard({ user, setPage, subscription }) {
  const plan = PLANS.find(p => p.id === subscription) || PLANS[0];
  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  const streak = 7;

  const kpis = [
    { label: "Screen-Free Streak", value: `${streak} days`, icon: "🔥", color: C.coral, bg: C.coralLight },
    { label: "Activities Done", value: "23", icon: "⭐", color: C.amber, bg: C.amberLight },
    { label: "Routines Active", value: "3", icon: "📋", color: C.sage, bg: C.sageLight },
    { label: "Scripts Used", value: "11", icon: "💬", color: C.plum, bg: C.plumLight },
  ];

  const quickActions = [
    { label: "Get Activity Idea", page: "activities", icon: "🎨", color: C.sage },
    { label: "Parent Script", page: "scripts", icon: "💬", color: C.sky },
    { label: "Build Routine", page: "routines", icon: "📋", color: C.amber },
    { label: "Homework Help", page: "homework", icon: "📚", color: C.coral },
  ];

  const tips = [
    "Boredom is the birthplace of creativity. Resist the urge to fill every moment.",
    "Outdoor time before homework improves focus by up to 30%.",
    "Co-regulation before correction: calm yourself first, then address behavior.",
    "Screen-free dinners are linked to higher academic achievement and lower anxiety.",
    "Children with bedtime routines fall asleep 37 minutes faster on average.",
  ];
  const tip = tips[new Date().getDay() % tips.length];

  return (
    <div>
      {/* Hero greeting */}
      <div style={{ background: `linear-gradient(135deg, ${C.sage} 0%, ${C.sageMid} 100%)`, borderRadius: 20, padding: "28px 32px", marginBottom: 24, color: C.white, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: -20, top: -20, fontSize: 120, opacity: 0.12 }}>🌿</div>
        <p style={{ margin: 0, fontSize: 13, opacity: 0.85, fontWeight: 500 }}>{today}</p>
        <h1 style={{ margin: "6px 0 4px", fontSize: 26, fontWeight: 800, fontFamily: "Georgia, serif" }}>
          Good morning, {user?.name?.split(" ")[0] || "Parent"} 👋
        </h1>
        <p style={{ margin: "0 0 16px", opacity: 0.88, fontSize: 15 }}>Your family is on a <strong>{streak}-day</strong> screen-free streak. Keep it going!</p>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Button onClick={() => setPage("activities")} primary style={{ background: "rgba(255,255,255,0.22)", border: "1.5px solid rgba(255,255,255,0.5)", color: C.white, fontSize: 13, padding: "7px 16px" }}>
            🎨 Get Activity Idea
          </Button>
          {subscription === "free" && (
            <Button onClick={() => setPage("pricing")} primary style={{ background: "rgba(255,255,255,0.9)", border: "none", color: C.sage, fontSize: 13, padding: "7px 16px" }}>
              ✨ Upgrade to Bloom
            </Button>
          )}
        </div>
      </div>

      {/* KPI cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 14, marginBottom: 24 }}>
        {kpis.map(k => (
          <div key={k.label} style={{ background: k.bg, borderRadius: 14, padding: "16px 18px", border: `1px solid ${k.color}22` }}>
            <div style={{ fontSize: 24 }}>{k.icon}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: k.color, margin: "4px 0 2px" }}>{k.value}</div>
            <div style={{ fontSize: 12, color: C.textMid, fontWeight: 500 }}>{k.label}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <Card style={{ marginBottom: 20 }}>
        <h3 style={{ margin: "0 0 14px", fontSize: 15, fontWeight: 700, color: C.text }}>Quick Actions</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 10 }}>
          {quickActions.map(a => (
            <button key={a.label} onClick={() => setPage(a.page)} style={{ background: C.warmGray, border: `1px solid ${C.border}`, borderRadius: 12, padding: "14px 12px", cursor: "pointer", textAlign: "center", transition: "all 0.15s" }}>
              <div style={{ fontSize: 22, marginBottom: 6 }}>{a.icon}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: C.text }}>{a.label}</div>
            </button>
          ))}
        </div>
      </Card>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
        {/* Today's tip */}
        <Card style={{ background: C.amberLight, borderColor: `${C.amber}44` }}>
          <div style={{ fontSize: 18, marginBottom: 8 }}>💡</div>
          <h4 style={{ margin: "0 0 6px", fontSize: 13, fontWeight: 700, color: C.amber }}>TODAY'S INSIGHT</h4>
          <p style={{ margin: 0, fontSize: 14, color: C.text, lineHeight: 1.6 }}>{tip}</p>
        </Card>

        {/* Plan status */}
        <Card style={{ background: plan.bg, borderColor: `${plan.color}33` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <Tag label={plan.name} color={plan.color} bg={`${plan.color}22`} />
              <p style={{ margin: "8px 0 4px", fontSize: 14, fontWeight: 700, color: C.text }}>
                {plan.price === 0 ? "Free Plan" : `$${plan.price}${plan.period}`}
              </p>
              <p style={{ margin: 0, fontSize: 12, color: C.textMid }}>{plan.tagline}</p>
            </div>
          </div>
          {subscription === "free" && (
            <button onClick={() => setPage("pricing")} style={{ marginTop: 12, fontSize: 12, fontWeight: 600, color: plan.color, background: "none", border: "none", cursor: "pointer", padding: 0, textDecoration: "underline" }}>
              Upgrade for full access →
            </button>
          )}
        </Card>
      </div>

      {/* Child profiles preview */}
      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>Child Profiles</h3>
          <Button small color={C.sage}>+ Add Child</Button>
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {[{ name: "Emma", age: 8, mood: "😊", streak: 7 }, { name: "Luca", age: 11, mood: "😤", streak: 3 }].map(child => (
            <div key={child.name} style={{ flex: 1, background: C.warmGray, borderRadius: 12, padding: 16, textAlign: "center" }}>
              <div style={{ width: 48, height: 48, borderRadius: "50%", background: C.sageLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, margin: "0 auto 8px" }}>
                {child.mood}
              </div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{child.name}</div>
              <div style={{ color: C.textMid, fontSize: 12 }}>Age {child.age} · {child.streak}d streak 🔥</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ─── SCRIPT COACH ─────────────────────────────────────────────────────────────
function ScriptCoach({ subscription }) {
  const [category, setCategory] = useState(Object.keys(SCRIPTS)[0]);
  const [selected, setSelected] = useState(null);
  const [aiScript, setAiScript] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [situation, setSituation] = useState("");
  const [childAge, setChildAge] = useState("8");
  const locked = subscription === "free";

  async function generateCustomScript() {
    if (!situation.trim()) return;
    setAiLoading(true);
    setAiScript("");
    try {
      const text = await callClaude(
        `Create a practical parent script for this situation: "${situation}". Child age: ${childAge}. Format: 1) The exact words to say (in quotes), 2) A 1-sentence coaching tip. Keep it warm, empathetic, and actionable.`,
        "You are a parenting coach specializing in screen-free family life and positive discipline. Be warm, practical, and evidence-based."
      );
      setAiScript(text);
    } catch {
      setAiScript("Failed to generate. Please try again.");
    }
    setAiLoading(false);
  }

  return (
    <div>
      <SectionHeader title="Parent Script Coach 💬" subtitle="Evidence-based scripts for the hardest parenting moments" />

      {/* AI Custom Script Generator */}
      <Card style={{ marginBottom: 20, background: C.skyLight, borderColor: `${C.sky}33` }}>
        <h3 style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 700, color: C.sky }}>✨ Generate a Custom Script</h3>
        <p style={{ margin: "0 0 14px", fontSize: 13, color: C.textMid }}>Describe your specific situation and get a personalized script</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <textarea
            value={situation}
            onChange={e => setSituation(e.target.value)}
            placeholder="e.g. My 9-year-old cries every time I ask them to stop Minecraft, and has started hiding the iPad under their pillow..."
            disabled={locked}
            rows={3}
            style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: `1px solid ${C.border}`, fontSize: 14, resize: "vertical", boxSizing: "border-box", background: locked ? C.warmGray : C.white }}
          />
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <label style={{ fontSize: 13, color: C.textMid }}>Child's age:</label>
            <select value={childAge} onChange={e => setChildAge(e.target.value)} disabled={locked} style={{ padding: "6px 10px", borderRadius: 8, border: `1px solid ${C.border}`, fontSize: 13 }}>
              {[3,4,5,6,7,8,9,10,11,12,13,14,15,16].map(a => <option key={a} value={a}>{a}</option>)}
            </select>
            <Button primary color={C.sky} onClick={generateCustomScript} style={{ opacity: locked ? 0.5 : 1 }}>
              {aiLoading ? "Generating..." : locked ? "🔒 Upgrade to Use" : "Generate Script"}
            </Button>
          </div>
        </div>
        {aiScript && (
          <div style={{ marginTop: 16, background: C.white, borderRadius: 12, padding: 16, border: `1px solid ${C.sky}33` }}>
            <p style={{ margin: 0, fontSize: 14, color: C.text, lineHeight: 1.7, whiteSpace: "pre-wrap" }}>{aiScript}</p>
          </div>
        )}
      </Card>

      {/* Category tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {Object.keys(SCRIPTS).map(cat => (
          <button key={cat} onClick={() => { setCategory(cat); setSelected(null); }} style={{ padding: "7px 14px", borderRadius: 20, border: `1.5px solid ${category === cat ? C.sage : C.border}`, background: category === cat ? C.sage : C.white, color: category === cat ? C.white : C.textMid, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
            {cat}
          </button>
        ))}
      </div>

      {/* Scripts list */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {SCRIPTS[category].map((s, i) => (
          <Card key={i} style={{ cursor: "pointer", border: selected === i ? `2px solid ${C.sage}` : `1px solid ${C.border}` }} onClick={() => setSelected(selected === i ? null : i)}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15, color: C.text, marginBottom: 4 }}>{s.situation}</div>
                <Tag label={`Ages ${s.age}`} />
              </div>
              <span style={{ fontSize: 18, color: C.textLight }}>{selected === i ? "▲" : "▼"}</span>
            </div>
            {selected === i && (
              <div style={{ marginTop: 16 }}>
                <div style={{ background: C.sageLight, borderLeft: `4px solid ${C.sage}`, borderRadius: "0 8px 8px 0", padding: "14px 16px", marginBottom: 12 }}>
                  <p style={{ margin: 0, fontSize: 15, color: C.text, fontStyle: "italic", lineHeight: 1.7 }}>{s.script}</p>
                </div>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <span style={{ fontSize: 16 }}>💡</span>
                  <p style={{ margin: 0, fontSize: 13, color: C.textMid, lineHeight: 1.6 }}><strong>Coach tip:</strong> {s.tip}</p>
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── ROUTINE BUILDER ──────────────────────────────────────────────────────────
function RoutineBuilder({ subscription }) {
  const [active, setActive] = useState("Morning");
  const [customSteps, setCustomSteps] = useState({});
  const [editing, setEditing] = useState(null);
  const [newStep, setNewStep] = useState({ time: "", label: "", duration: 15, tip: "" });

  const routine = ROUTINES[active];
  const steps = customSteps[active] || routine.steps;

  function addStep() {
    if (!newStep.label) return;
    setCustomSteps(prev => ({ ...prev, [active]: [...(prev[active] || routine.steps), { ...newStep }] }));
    setNewStep({ time: "", label: "", duration: 15, tip: "" });
  }

  function removeStep(idx) {
    setCustomSteps(prev => ({ ...prev, [active]: steps.filter((_, i) => i !== idx) }));
  }

  const totalMinutes = steps.reduce((a, s) => a + (s.duration || 0), 0);

  return (
    <div>
      <SectionHeader title="Family Routine Builder 📋" subtitle="Create screen-free structure that works for your family" />

      {/* Routine selector */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {Object.keys(ROUTINES).map(r => (
          <button key={r} onClick={() => setActive(r)} style={{ padding: "8px 16px", borderRadius: 20, border: `1.5px solid ${active === r ? ROUTINES[r].color : C.border}`, background: active === r ? ROUTINES[r].color : C.white, color: active === r ? C.white : C.textMid, fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
            {ROUTINES[r].icon} {r}
          </button>
        ))}
      </div>

      {/* Stats bar */}
      <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
        {[
          { label: "Steps", value: steps.length },
          { label: "Total time", value: `${totalMinutes} min` },
          { label: "Screen-free", value: "100%" },
        ].map(s => (
          <div key={s.label} style={{ background: routine.bg, borderRadius: 10, padding: "10px 16px", flex: 1, textAlign: "center", border: `1px solid ${routine.color}33` }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: routine.color }}>{s.value}</div>
            <div style={{ fontSize: 12, color: C.textMid }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Steps */}
      <div style={{ position: "relative", marginBottom: 24 }}>
        <div style={{ position: "absolute", left: 28, top: 0, bottom: 0, width: 2, background: `${routine.color}33`, zIndex: 0 }} />
        {steps.map((step, i) => (
          <div key={i} style={{ display: "flex", gap: 16, marginBottom: 14, position: "relative", zIndex: 1 }}>
            <div style={{ width: 56, flexShrink: 0, textAlign: "center" }}>
              <div style={{ width: 56, height: 56, borderRadius: "50%", background: routine.color, display: "flex", alignItems: "center", justifyContent: "center", color: C.white, fontWeight: 700, fontSize: 13 }}>
                {step.time || i + 1}
              </div>
            </div>
            <div style={{ flex: 1, background: C.white, border: `1px solid ${C.border}`, borderRadius: 12, padding: "12px 16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: C.text }}>{step.label}</div>
                  {step.duration > 0 && <div style={{ fontSize: 12, color: C.textMid, margin: "2px 0 0" }}>{step.duration} minutes</div>}
                </div>
                <button onClick={() => removeStep(i)} style={{ background: "none", border: "none", cursor: "pointer", color: C.textLight, fontSize: 16, padding: "0 4px" }}>✕</button>
              </div>
              {step.tip && (
                <div style={{ marginTop: 8, fontSize: 12, color: C.textMid, background: C.warmGray, borderRadius: 8, padding: "6px 10px" }}>
                  💡 {step.tip}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add step */}
      <Card style={{ background: C.warmGray }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 700, color: C.text }}>+ Add Custom Step</h4>
        <div style={{ display: "grid", gridTemplateColumns: "80px 1fr 80px", gap: 10, marginBottom: 10 }}>
          <input value={newStep.time} onChange={e => setNewStep(p => ({ ...p, time: e.target.value }))} placeholder="7:30" style={{ padding: "8px 10px", borderRadius: 8, border: `1px solid ${C.border}`, fontSize: 13 }} />
          <input value={newStep.label} onChange={e => setNewStep(p => ({ ...p, label: e.target.value }))} placeholder="Step name" style={{ padding: "8px 10px", borderRadius: 8, border: `1px solid ${C.border}`, fontSize: 13 }} />
          <input value={newStep.duration} onChange={e => setNewStep(p => ({ ...p, duration: Number(e.target.value) }))} type="number" placeholder="15 min" style={{ padding: "8px 10px", borderRadius: 8, border: `1px solid ${C.border}`, fontSize: 13 }} />
        </div>
        <input value={newStep.tip} onChange={e => setNewStep(p => ({ ...p, tip: e.target.value }))} placeholder="Optional coaching tip..." style={{ width: "100%", padding: "8px 10px", borderRadius: 8, border: `1px solid ${C.border}`, fontSize: 13, marginBottom: 10, boxSizing: "border-box" }} />
        <Button primary color={routine.color} onClick={addStep}>Add Step</Button>
      </Card>
    </div>
  );
}

// ─── ACTIVITY GENERATOR ───────────────────────────────────────────────────────
function ActivityGenerator({ subscription }) {
  const [filters, setFilters] = useState({ age: 8, mood: "", location: "", energy: "", time: 30, goal: "" });
  const [results, setResults] = useState([]);
  const [aiActivity, setAiActivity] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const locked = subscription === "free";

  function search() {
    const filtered = ACTIVITIES.filter(a =>
      filters.age >= a.ages[0] && filters.age <= a.ages[1] &&
      filters.time >= a.time &&
      (!filters.mood || a.mood === filters.mood) &&
      (!filters.location || a.location === filters.location) &&
      (!filters.energy || a.energy === filters.energy)
    );
    setResults(filtered.length ? filtered : ACTIVITIES.slice(0, 3));
    setSearched(true);
    setAiActivity("");
  }

  async function generateAI() {
    if (locked) return;
    setAiLoading(true);
    setAiActivity("");
    try {
      const text = await callClaude(
        `Suggest 1 unique, creative screen-free activity for a ${filters.age}-year-old child who is feeling ${filters.mood || "neutral"}, has ${filters.time} minutes, is ${filters.location || "anywhere"}, has ${filters.energy || "medium"} energy. Goal: ${filters.goal || "fun"}. Include: activity name, step-by-step instructions, why it's developmentally good for this age, and one variation if it gets boring.`,
        "You are a child development expert and creative play specialist. Suggest original, joyful, hands-on activities that don't require screens."
      );
      setAiActivity(text);
    } catch {
      setAiActivity("Failed to generate. Please try again.");
    }
    setAiLoading(false);
  }

  const FilterSelect = ({ label, field, options }) => (
    <div>
      <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.textMid, marginBottom: 4 }}>{label}</label>
      <select value={filters[field]} onChange={e => setFilters(p => ({ ...p, [field]: e.target.value }))} style={{ width: "100%", padding: "8px 10px", borderRadius: 8, border: `1px solid ${C.border}`, fontSize: 13, background: C.white }}>
        <option value="">Any</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );

  return (
    <div>
      <SectionHeader title="Activity Generator 🎨" subtitle="Screen-free ideas matched to your child's age, mood, and moment" />

      <Card style={{ marginBottom: 20 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 12, marginBottom: 16 }}>
          <div>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.textMid, marginBottom: 4 }}>Child's age: {filters.age}</label>
            <input type="range" min={3} max={16} value={filters.age} onChange={e => setFilters(p => ({ ...p, age: Number(e.target.value) }))} style={{ width: "100%" }} />
          </div>
          <div>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.textMid, marginBottom: 4 }}>Time available: {filters.time} min</label>
            <input type="range" min={10} max={120} step={10} value={filters.time} onChange={e => setFilters(p => ({ ...p, time: Number(e.target.value) }))} style={{ width: "100%" }} />
          </div>
          <FilterSelect label="Mood" field="mood" options={["calm", "energetic", "creative", "adventurous", "curious", "reflective"]} />
          <FilterSelect label="Location" field="location" options={["indoor", "outdoor"]} />
          <FilterSelect label="Energy level" field="energy" options={["low", "medium", "high"]} />
          <FilterSelect label="Goal" field="goal" options={["creativity", "exploration", "learning", "movement", "life skills", "nature", "reflection"]} />
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Button primary color={C.sage} onClick={search}>🔍 Find Activities</Button>
          <Button color={C.sky} primary={false} onClick={generateAI} style={{ opacity: locked ? 0.6 : 1 }}>
            {aiLoading ? "✨ Generating..." : locked ? "🔒 AI Ideas (Upgrade)" : "✨ Generate Unique Idea"}
          </Button>
        </div>
      </Card>

      {aiActivity && (
        <Card style={{ marginBottom: 20, background: C.skyLight, borderColor: `${C.sky}44` }}>
          <h4 style={{ margin: "0 0 10px", color: C.sky, fontSize: 14, fontWeight: 700 }}>✨ AI-Generated Activity</h4>
          <p style={{ margin: 0, fontSize: 14, lineHeight: 1.8, color: C.text, whiteSpace: "pre-wrap" }}>{aiActivity}</p>
        </Card>
      )}

      {searched && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 }}>
          {results.map((a, i) => (
            <Card key={i} style={{ borderTop: `4px solid ${[C.sage, C.amber, C.coral, C.plum, C.sky][i % 5]}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                <h4 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: C.text }}>{a.name}</h4>
                <Tag label={`${a.time} min`} color={C.textMid} bg={C.warmGray} />
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
                <Tag label={`Ages ${a.ages[0]}–${a.ages[1]}`} />
                <Tag label={a.location} color={a.location === "outdoor" ? C.sageMid : C.plum} bg={a.location === "outdoor" ? C.sageLight : C.plumLight} />
                <Tag label={a.energy} color={C.amber} bg={C.amberLight} />
              </div>
              <p style={{ margin: "0 0 10px", fontSize: 14, color: C.textMid, lineHeight: 1.6 }}>{a.description}</p>
              <div style={{ fontSize: 12, color: C.textMid }}>
                <strong>Materials:</strong> {a.materials}
              </div>
            </Card>
          ))}
        </div>
      )}

      {!searched && (
        <div style={{ textAlign: "center", padding: "40px 20px", color: C.textLight }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🎯</div>
          <p style={{ fontSize: 15 }}>Set your filters above and click "Find Activities" to get matched ideas</p>
        </div>
      )}
    </div>
  );
}

// ─── HOMEWORK COACH ───────────────────────────────────────────────────────────
function HomeworkCoach({ subscription }) {
  const [timerRunning, setTimerRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [phase, setPhase] = useState("focus"); // focus | break
  const [aiHelp, setAiHelp] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [situation, setSituation] = useState("");
  const locked = subscription === "free";

  useEffect(() => {
    let interval;
    if (timerRunning && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else if (timeLeft === 0) {
      setTimerRunning(false);
      setPhase(p => p === "focus" ? "break" : "focus");
      setTimeLeft(phase === "focus" ? 5 * 60 : 25 * 60);
    }
    return () => clearInterval(interval);
  }, [timerRunning, timeLeft, phase]);

  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const seconds = String(timeLeft % 60).padStart(2, "0");
  const progress = phase === "focus" ? 1 - timeLeft / (25 * 60) : 1 - timeLeft / (5 * 60);

  async function getHelp() {
    if (!situation.trim() || locked) return;
    setAiLoading(true);
    setAiHelp("");
    try {
      const text = await callClaude(
        `Parent needs help with this homework situation: "${situation}". Provide: 1) Exact script to say to child right now, 2) Why this works psychologically, 3) One practical strategy to prevent this recurring. Be specific and warm.`,
        "You are a homework coach and educational psychologist specializing in screen-free study habits and positive motivation for children."
      );
      setAiHelp(text);
    } catch {
      setAiHelp("Failed to generate. Please try again.");
    }
    setAiLoading(false);
  }

  const strategies = [
    { title: "Same time, same place", icon: "📍", desc: "Routine beats willpower. Pick one spot and one daily time. After 2 weeks, it becomes automatic." },
    { title: "Hardest task first", icon: "🏔️", desc: "Tackle the most daunting subject first while mental energy is highest. Easy wins follow naturally." },
    { title: "Tech stays out of reach", icon: "📵", desc: "Phones in another room (not silent—physically absent) improves retention by 26%." },
    { title: "The 2-minute start rule", icon: "⚡", desc: "Procrastination is about starting, not finishing. Just begin for 2 minutes. Momentum takes over." },
    { title: "Reward with specificity", icon: "🎁", desc: "Vague rewards don't motivate. 'After 30 focused minutes, you get 20 minutes of your game' works." },
    { title: "Work alongside them", icon: "👥", desc: "Do your own work nearby. Co-presence without assistance. Kids focus better when a calm adult is near." },
  ];

  return (
    <div>
      <SectionHeader title="Homework Conflict Coach 📚" subtitle="Turn homework battles into calm, productive sessions" />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
        {/* Focus Timer */}
        <Card style={{ textAlign: "center", background: phase === "focus" ? C.coralLight : C.sageLight, borderColor: phase === "focus" ? `${C.coral}44` : `${C.sage}44` }}>
          <h3 style={{ margin: "0 0 4px", fontSize: 14, fontWeight: 700, color: phase === "focus" ? C.coral : C.sage }}>
            {phase === "focus" ? "🎯 Focus Time" : "🌿 Break Time"}
          </h3>
          <div style={{ fontSize: 48, fontWeight: 800, fontFamily: "monospace", color: C.text, margin: "16px 0 8px" }}>
            {minutes}:{seconds}
          </div>
          <div style={{ background: C.border, borderRadius: 4, height: 6, marginBottom: 16, overflow: "hidden" }}>
            <div style={{ height: "100%", background: phase === "focus" ? C.coral : C.sage, width: `${progress * 100}%`, borderRadius: 4, transition: "width 1s linear" }} />
          </div>
          <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
            <Button primary color={phase === "focus" ? C.coral : C.sage} onClick={() => setTimerRunning(t => !t)}>
              {timerRunning ? "⏸ Pause" : "▶ Start"}
            </Button>
            <Button color={C.textMid} onClick={() => { setTimerRunning(false); setTimeLeft(phase === "focus" ? 25 * 60 : 5 * 60); }}>Reset</Button>
          </div>
          <div style={{ marginTop: 12, display: "flex", gap: 8, justifyContent: "center" }}>
            <button onClick={() => { setPhase("focus"); setTimeLeft(25 * 60); setTimerRunning(false); }} style={{ fontSize: 11, padding: "4px 10px", borderRadius: 20, border: `1px solid ${C.border}`, background: phase === "focus" ? C.coral : C.white, color: phase === "focus" ? C.white : C.textMid, cursor: "pointer" }}>25 min</button>
            <button onClick={() => { setPhase("focus"); setTimeLeft(15 * 60); setTimerRunning(false); }} style={{ fontSize: 11, padding: "4px 10px", borderRadius: 20, border: `1px solid ${C.border}`, background: C.white, color: C.textMid, cursor: "pointer" }}>15 min</button>
          </div>
        </Card>

        {/* AI Help */}
        <Card style={{ background: C.plumLight, borderColor: `${C.plum}33` }}>
          <h3 style={{ margin: "0 0 8px", fontSize: 14, fontWeight: 700, color: C.plum }}>🧠 Get Coaching Help</h3>
          <textarea value={situation} onChange={e => setSituation(e.target.value)} placeholder="Describe what's happening right now: 'My 10yo keeps opening YouTube every time I turn away...'" disabled={locked} rows={4} style={{ width: "100%", padding: "8px 12px", borderRadius: 8, border: `1px solid ${C.border}`, fontSize: 13, resize: "none", boxSizing: "border-box", background: locked ? C.warmGray : C.white, marginBottom: 10 }} />
          <Button primary color={C.plum} onClick={getHelp} style={{ opacity: locked ? 0.6 : 1, width: "100%", textAlign: "center" }}>
            {aiLoading ? "Thinking..." : locked ? "🔒 Upgrade to Use" : "Get Coaching Script"}
          </Button>
        </Card>
      </div>

      {aiHelp && (
        <Card style={{ marginBottom: 20, background: C.plumLight, borderColor: `${C.plum}33` }}>
          <h4 style={{ margin: "0 0 10px", color: C.plum, fontSize: 14, fontWeight: 700 }}>Your Personalized Coaching Script</h4>
          <p style={{ margin: 0, fontSize: 14, lineHeight: 1.8, color: C.text, whiteSpace: "pre-wrap" }}>{aiHelp}</p>
        </Card>
      )}

      {/* Strategies */}
      <h3 style={{ fontSize: 16, fontWeight: 700, color: C.text, marginBottom: 14 }}>Proven Homework Strategies</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
        {strategies.map((s, i) => (
          <Card key={i} style={{ borderLeft: `4px solid ${[C.coral, C.amber, C.plum, C.sage, C.sky, C.sageMid][i]}` }}>
            <div style={{ fontSize: 20, marginBottom: 6 }}>{s.icon}</div>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{s.title}</div>
            <p style={{ margin: 0, fontSize: 13, color: C.textMid, lineHeight: 1.6 }}>{s.desc}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── PRICING ──────────────────────────────────────────────────────────────────
function Pricing({ onSubscribe, current }) {
  const [billing, setBilling] = useState("monthly");
  const [loading, setLoading] = useState(null);

  async function handleSubscribe(planId) {
    if (planId === "free") { onSubscribe("free"); return; }
    setLoading(planId);
    await new Promise(r => setTimeout(r, 1800));
    // In production: redirect to Stripe checkout
    onSubscribe(planId);
    setLoading(null);
  }

  const displayed = billing === "yearly"
    ? PLANS.map(p => p.id === "monthly" ? null : p).filter(Boolean)
    : PLANS.filter(p => p.id !== "yearly");

  return (
    <div>
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <h2 style={{ fontSize: 28, fontWeight: 800, color: C.text, fontFamily: "Georgia, serif", margin: "0 0 8px" }}>Choose Your Plan</h2>
        <p style={{ color: C.textMid, fontSize: 15, margin: "0 0 20px" }}>Join 12,000+ families raising screen-free kids</p>
        <div style={{ display: "inline-flex", background: C.warmGray, borderRadius: 30, padding: 4, gap: 4 }}>
          {["monthly", "yearly"].map(b => (
            <button key={b} onClick={() => setBilling(b)} style={{ padding: "8px 20px", borderRadius: 26, border: "none", background: billing === b ? C.white : "transparent", color: billing === b ? C.text : C.textMid, fontWeight: 600, fontSize: 13, cursor: "pointer", boxShadow: billing === b ? "0 1px 4px rgba(0,0,0,0.1)" : "none", transition: "all 0.2s" }}>
              {b === "monthly" ? "Monthly" : "Yearly · Save 33%"}
            </button>
          ))}
        </div>
      </div>

      {/* Trial banner */}
      <div style={{ background: `linear-gradient(135deg, ${C.amber} 0%, ${C.coral} 100%)`, borderRadius: 16, padding: "16px 24px", marginBottom: 28, display: "flex", justifyContent: "space-between", alignItems: "center", color: C.white }}>
        <div>
          <div style={{ fontWeight: 800, fontSize: 15 }}>🎁 14-Day Free Trial on all paid plans</div>
          <div style={{ fontSize: 13, opacity: 0.9 }}>Full access. No credit card required to start.</div>
        </div>
        <Tag label="Limited offer" color={C.amber} bg="rgba(255,255,255,0.2)" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
        {displayed.map(plan => (
          <div key={plan.id} style={{ background: C.white, border: plan.popular ? `2px solid ${plan.color}` : `1px solid ${C.border}`, borderRadius: 18, padding: "24px 20px", position: "relative", display: "flex", flexDirection: "column" }}>
            {plan.popular && <div style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)", background: plan.color, color: C.white, fontSize: 11, fontWeight: 700, padding: "4px 14px", borderRadius: 20 }}>MOST POPULAR</div>}
            {plan.badge && <div style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)", background: plan.color, color: C.white, fontSize: 11, fontWeight: 700, padding: "4px 14px", borderRadius: 20 }}>{plan.badge}</div>}
            <div style={{ marginBottom: 12 }}>
              <Tag label={plan.name} color={plan.color} bg={plan.bg} />
            </div>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.text, lineHeight: 1 }}>
              {plan.price === 0 ? "Free" : `$${plan.price}`}
              <span style={{ fontSize: 14, fontWeight: 400, color: C.textMid }}>{plan.period}</span>
            </div>
            <p style={{ fontSize: 13, color: C.textMid, margin: "6px 0 16px" }}>{plan.tagline}</p>
            <div style={{ flex: 1 }}>
              {plan.features.map(f => (
                <div key={f} style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 8, fontSize: 13 }}>
                  <span style={{ color: plan.color, fontWeight: 700, flexShrink: 0 }}>✓</span>
                  <span style={{ color: C.text }}>{f}</span>
                </div>
              ))}
              {plan.missing?.map(f => (
                <div key={f} style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 8, fontSize: 13, opacity: 0.4 }}>
                  <span style={{ flexShrink: 0 }}>—</span>
                  <span style={{ color: C.textMid }}>{f}</span>
                </div>
              ))}
            </div>
            <button onClick={() => handleSubscribe(plan.id)} disabled={current === plan.id || loading === plan.id} style={{ marginTop: 20, width: "100%", padding: "12px", borderRadius: 12, border: "none", background: current === plan.id ? C.warmGray : plan.color, color: current === plan.id ? C.textMid : C.white, fontWeight: 700, fontSize: 14, cursor: current === plan.id ? "default" : "pointer", transition: "all 0.2s" }}>
              {loading === plan.id ? "Processing..." : current === plan.id ? "Current Plan" : plan.price === 0 ? "Start Free" : "Start Free Trial"}
            </button>
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: 28, color: C.textLight, fontSize: 13 }}>
        🔒 Secured by Stripe · Cancel anytime · 30-day money-back guarantee
      </div>
    </div>
  );
}

// ─── AUTH ─────────────────────────────────────────────────────────────────────
function Auth({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit() {
    setError("");
    if (!form.email || !form.password) { setError("Please fill in all fields."); return; }
    if (mode === "signup" && !form.name) { setError("Please enter your name."); return; }
    if (form.password.length < 8) { setError("Password must be at least 8 characters."); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    onLogin({ name: form.name || "Parent", email: form.email });
    setLoading(false);
  }

  return (
    <div style={{ minHeight: "100vh", background: C.cream, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div style={{ width: "100%", maxWidth: 420 }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 52, marginBottom: 8 }}>🌿</div>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: C.text, fontFamily: "Georgia, serif", margin: "0 0 6px" }}>Screen-Free Childhood</h1>
          <p style={{ color: C.textMid, fontSize: 15, margin: 0 }}>Raising kids who love real life</p>
        </div>
        <Card>
          <div style={{ display: "flex", marginBottom: 24, background: C.warmGray, borderRadius: 10, padding: 4, gap: 4 }}>
            {["login", "signup"].map(m => (
              <button key={m} onClick={() => setMode(m)} style={{ flex: 1, padding: "8px", borderRadius: 8, border: "none", background: mode === m ? C.white : "transparent", fontWeight: 600, fontSize: 14, cursor: "pointer", color: mode === m ? C.text : C.textMid }}>
                {m === "login" ? "Log In" : "Sign Up"}
              </button>
            ))}
          </div>
          {mode === "signup" && (
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.textMid, marginBottom: 4 }}>Your name</label>
              <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="Jane Smith" style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: `1px solid ${C.border}`, fontSize: 14, boxSizing: "border-box" }} />
            </div>
          )}
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.textMid, marginBottom: 4 }}>Email address</label>
            <input type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} placeholder="you@example.com" style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: `1px solid ${C.border}`, fontSize: 14, boxSizing: "border-box" }} />
          </div>
          <div style={{ marginBottom: 6 }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.textMid, marginBottom: 4 }}>Password</label>
            <input type="password" value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} placeholder="Min. 8 characters" style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: `1px solid ${C.border}`, fontSize: 14, boxSizing: "border-box" }} />
          </div>
          {error && <p style={{ color: C.coral, fontSize: 13, margin: "8px 0 0" }}>{error}</p>}
          <button onClick={handleSubmit} disabled={loading} style={{ width: "100%", marginTop: 20, padding: "14px", background: C.sage, color: C.white, border: "none", borderRadius: 12, fontWeight: 700, fontSize: 15, cursor: "pointer" }}>
            {loading ? "Please wait..." : mode === "login" ? "Log In" : "Create Account"}
          </button>
          {mode === "login" && <p style={{ textAlign: "center", margin: "12px 0 0", fontSize: 13, color: C.textMid }}>
            <button style={{ background: "none", border: "none", color: C.sky, cursor: "pointer", fontSize: 13 }}>Forgot password?</button>
          </p>}
          <p style={{ textAlign: "center", margin: "16px 0 0", fontSize: 13, color: C.textMid }}>
            By continuing, you agree to our <span style={{ color: C.sky, cursor: "pointer" }}>Terms</span> & <span style={{ color: C.sky, cursor: "pointer" }}>Privacy Policy</span>
          </p>
        </Card>
        <p style={{ textAlign: "center", marginTop: 20, fontSize: 13, color: C.textLight }}>
          🔒 256-bit SSL encryption · GDPR compliant · No data sold
        </p>
      </div>
    </div>
  );
}

// ─── APP SHELL ────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("dashboard");
  const [subscription, setSubscription] = useState("free");
  const [menuOpen, setMenuOpen] = useState(false);

  const nav = [
    { id: "dashboard", label: "Home", icon: "🏠" },
    { id: "scripts", label: "Scripts", icon: "💬" },
    { id: "routines", label: "Routines", icon: "📋" },
    { id: "activities", label: "Activities", icon: "🎨" },
    { id: "homework", label: "Homework", icon: "📚" },
    { id: "pricing", label: "Plans", icon: "✨" },
  ];

  if (!user) return <Auth onLogin={u => setUser(u)} />;

  const pages = {
    dashboard: <Dashboard user={user} setPage={setPage} subscription={subscription} />,
    scripts: <ScriptCoach subscription={subscription} />,
    routines: <RoutineBuilder subscription={subscription} />,
    activities: <ActivityGenerator subscription={subscription} />,
    homework: <HomeworkCoach subscription={subscription} />,
    pricing: <Pricing onSubscribe={s => { setSubscription(s); setPage("dashboard"); }} current={subscription} />,
  };

  const plan = PLANS.find(p => p.id === subscription) || PLANS[0];

  return (
    <div style={{ minHeight: "100vh", background: C.cream, fontFamily: "-apple-system, 'Segoe UI', sans-serif" }}>
      {/* Top Nav */}
      <div style={{ background: C.white, borderBottom: `1px solid ${C.border}`, padding: "0 20px", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 58 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 22 }}>🌿</span>
            <span style={{ fontWeight: 800, fontSize: 15, color: C.text, fontFamily: "Georgia, serif" }}>Screen-Free Childhood</span>
          </div>
          {/* Desktop nav */}
          <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
            {nav.map(n => (
              <button key={n.id} onClick={() => setPage(n.id)} style={{ padding: "6px 12px", borderRadius: 8, border: "none", background: page === n.id ? C.sageLight : "transparent", color: page === n.id ? C.sage : C.textMid, fontWeight: page === n.id ? 700 : 500, fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
                <span>{n.icon}</span>
                <span style={{ display: window.innerWidth < 640 ? "none" : "inline" }}>{n.label}</span>
              </button>
            ))}
          </div>
          {/* User pill */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Tag label={plan.name} color={plan.color} bg={plan.bg} />
            <div style={{ width: 34, height: 34, borderRadius: "50%", background: C.sageLight, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13, color: C.sage }}>
              {user.name?.[0]?.toUpperCase() || "P"}
            </div>
          </div>
        </div>
      </div>

      {/* Page content */}
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "28px 20px 60px" }}>
        {pages[page] || pages.dashboard}
      </div>

      {/* Bottom nav mobile */}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: C.white, borderTop: `1px solid ${C.border}`, display: "flex", padding: "8px 0 12px", zIndex: 100 }}>
        {nav.map(n => (
          <button key={n.id} onClick={() => setPage(n.id)} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 2, background: "none", border: "none", cursor: "pointer", padding: "4px 0" }}>
            <span style={{ fontSize: 18 }}>{n.icon}</span>
            <span style={{ fontSize: 9, fontWeight: 600, color: page === n.id ? C.sage : C.textLight }}>{n.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
