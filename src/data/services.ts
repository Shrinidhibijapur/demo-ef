import { img, real } from "./images";

export type Exercise = {
  name: string;
  tag: string;
  muscles: string;
  steps: string[];
  cues: string[];
  scale: string;
};

export type Service = {
  slug: string;
  no: string;
  name: string;
  short: string;
  tagline: string;
  image: string;
  gallery: string[];
  summary: string;
  intro: string[];
  stats: { value: string; label: string }[];
  pillars: { title: string; body: string }[];
  whoFor: string[];
  week: { day: string; focus: string }[];
  exerciseTitle: string;
  exercises: Exercise[];
};

export const services: Service[] = [
  {
    slug: "fit-at-40",
    no: "01",
    name: "Fit at 40",
    short: "Fit at 40",
    tagline: "Strength that lasts the next forty years.",
    image: img.restWall,
    gallery: [img.stretch, img.outdoorGroup, img.coachAssist],
    summary:
      "A coached program for members in their 40s and beyond — strength, joint care and cardio built around recovery, not ego.",
    intro: [
      "After 40, muscle mass and bone density start to decline, recovery slows and old injuries get louder. None of that means training less — it means training smarter.",
      "Fit at 40 is small-group coaching with three goals: keep you strong, keep you moving freely, and keep your heart and metabolism healthy. Every session starts with a mobility primer and every block is scaled to how your joints feel that day.",
    ],
    stats: [
      { value: "3×", label: "sessions / week" },
      { value: "8", label: "max per group" },
      { value: "45′", label: "per session" },
      { value: "12 wk", label: "progress cycle" },
    ],
    pillars: [
      { title: "Strength first", body: "Resistance training two to three times a week is the most effective tool against age-related muscle loss. We use simple, repeatable lifts with clean technique." },
      { title: "Joint-friendly", body: "Trap-bar over straight-bar, box squats over deep loaded squats, landmine presses over heavy overhead work — same stimulus, less wear." },
      { title: "Mobility daily", body: "Ten minutes of hips, thoracic spine and shoulders before every session. It's the part members say they feel most in daily life." },
      { title: "Heart health", body: "Zone 2 cardio and short intervals, with heart-rate monitoring so effort is measured, not guessed." },
      { title: "Balance & power", body: "Single-leg work and light, fast movements protect against falls — the injury that matters most later on." },
      { title: "Recovery built in", body: "Deload every fourth week, sleep and protein check-ins, and no sessions on back-to-back days for the same pattern." },
    ],
    whoFor: [
      "Members aged 40+ starting out or returning after a break",
      "Anyone managing stiff joints, back niggles or desk-job posture",
      "People who want to lift without chasing max weights",
      "Clearance from your doctor if you have a cardiac or orthopaedic condition",
    ],
    week: [
      { day: "Mon", focus: "Lower body strength + hip mobility" },
      { day: "Wed", focus: "Upper body push / pull + thoracic mobility" },
      { day: "Fri", focus: "Full body + balance + intervals" },
      { day: "Sat", focus: "Optional Zone 2 walk / cycle" },
    ],
    exerciseTitle: "The Fit at 40 movement library",
    exercises: [
      { name: "Trap-Bar Deadlift", tag: "Hinge", muscles: "Glutes, hamstrings, back, grip", steps: ["Stand centred in the trap bar, feet hip-width.", "Push hips back, grab the handles, chest proud.", "Push the floor away and stand tall.", "Lower under control along the same path."], cues: ["Neutral spine", "Bar stays close", "Squeeze glutes at the top"], scale: "Start with a kettlebell deadlift from a raised block." },
      { name: "Box Squat", tag: "Squat", muscles: "Quads, glutes, core", steps: ["Stand a step in front of a box at knee height.", "Sit back until you lightly touch the box.", "Pause, keep tension, then drive up."], cues: ["Knees track over toes", "Don't flop onto the box"], scale: "Raise the box height; add a goblet weight when ready." },
      { name: "Landmine Press", tag: "Push", muscles: "Shoulders, chest, triceps", steps: ["Hold the bar end at shoulder height in a split stance.", "Press up and forward until the arm is straight.", "Lower slowly to the shoulder."], cues: ["Ribs down", "Reach through at the top"], scale: "Half-kneeling for more stability." },
      { name: "Chest-Supported Row", tag: "Pull", muscles: "Upper back, lats, rear delts", steps: ["Lie chest-down on an incline bench.", "Row dumbbells to the lower ribs.", "Pause, then lower fully."], cues: ["Shoulders away from ears", "No jerking"], scale: "Lighter dumbbells, slower tempo." },
      { name: "Split Squat", tag: "Single leg", muscles: "Quads, glutes, balance", steps: ["Take a long stride stance.", "Lower the back knee toward the floor.", "Drive through the front foot to stand."], cues: ["Torso tall", "Front heel heavy"], scale: "Hold a rig upright for balance." },
      { name: "Farmer's Carry", tag: "Carry", muscles: "Grip, core, traps", steps: ["Pick up two heavy dumbbells.", "Walk 20–30 m with short, controlled steps.", "Set down with a flat back."], cues: ["Stand tall", "Breathe through the walk"], scale: "Single-arm suitcase carry for core focus." },
      { name: "90/90 Hip Switch", tag: "Mobility", muscles: "Hip rotators", steps: ["Sit with both knees bent at 90°.", "Rotate both knees to the other side.", "Move slowly for 8–10 switches."], cues: ["Sit tall", "Use hands if needed"], scale: "Lean back on the hands." },
      { name: "Bike Intervals", tag: "Cardio", muscles: "Heart, legs", steps: ["Warm up 5 min easy.", "30 s hard / 90 s easy × 6.", "Cool down 5 min."], cues: ["Hard = can't talk", "Easy = full recovery"], scale: "Swap for Zone 2: 20–30 min conversational pace." },
    ],
  },
  {
    slug: "crossfit",
    no: "02",
    name: "CrossFit",
    short: "CrossFit",
    tagline: "Constantly varied. Coached every rep.",
    image: img.battleRopes,
    gallery: [img.kettlebell, img.pullUp, img.overheadPress],
    summary:
      "High-intensity functional training — lifting, gymnastics and conditioning — in coached classes with a whiteboard and a clock.",
    intro: [
      "CrossFit blends weightlifting, bodyweight gymnastics and metabolic conditioning into short, intense workouts (WODs). Every session is different, but the movements are the same fundamentals: squat, hinge, press, pull, carry, run, jump.",
      "Every class has a warm-up, a skill or strength piece, the WOD and a cool-down. Every workout is scaled — load, reps or movement — so a first-timer and a competitor can share the same whiteboard.",
    ],
    stats: [
      { value: "60′", label: "per class" },
      { value: "40+", label: "movements" },
      { value: "1:12", label: "coach ratio" },
      { value: "Daily", label: "new WOD" },
    ],
    pillars: [
      { title: "Weightlifting", body: "Squats, deadlifts, presses and the Olympic lifts — clean, jerk and snatch — taught progressively." },
      { title: "Gymnastics", body: "Pull-ups, push-ups, toes-to-bar, handstands and rope climbs. Bodyweight control before volume." },
      { title: "Metabolic conditioning", body: "Rowing, running, bike, jump rope and burpees — short, hard efforts that build the engine." },
      { title: "Scaling", body: "Every WOD has Rx, scaled and foundations versions. Intensity is relative to you." },
      { title: "Benchmarks", body: "Named workouts we repeat every few months so you can see your progress in seconds." },
      { title: "Community", body: "You train in a group, you finish together. It's the reason people keep showing up at 6am." },
    ],
    whoFor: [
      "Anyone who likes variety and a clock",
      "Athletes wanting all-round fitness",
      "Beginners — start with our 4-session On-Ramp",
      "Not ideal during acute injury — talk to a coach first",
    ],
    week: [
      { day: "Mon", focus: "Squat strength + short metcon" },
      { day: "Tue", focus: "Gymnastics skill + intervals" },
      { day: "Wed", focus: "Olympic lifting technique" },
      { day: "Thu", focus: "Long aerobic chipper" },
      { day: "Fri", focus: "Deadlift / press + sprint WOD" },
      { day: "Sat", focus: "Partner / team WOD" },
    ],
    exerciseTitle: "Every CrossFit movement we coach",
    exercises: [
      { name: "Air Squat", tag: "Foundation", muscles: "Quads, glutes, core", steps: ["Feet shoulder-width, toes slightly out.", "Hips back and down below parallel.", "Stand fully, hips open."], cues: ["Knees out", "Heels down", "Chest up"], scale: "Squat to a box." },
      { name: "Thruster", tag: "Barbell", muscles: "Legs, shoulders, lungs", steps: ["Front-rack the bar.", "Front squat below parallel.", "Drive up and use the momentum to press overhead."], cues: ["One fluid movement", "Elbows high in the squat"], scale: "Dumbbells or PVC pipe." },
      { name: "Kettlebell Swing", tag: "Kettlebell", muscles: "Glutes, hamstrings, back", steps: ["Hike the bell back between the legs.", "Snap the hips forward.", "Let the bell float to eye level (Russian) or overhead (American)."], cues: ["Hips, not arms", "Plank at the top"], scale: "Lighter bell, Russian height." },
      { name: "Wall Ball", tag: "Medicine ball", muscles: "Legs, shoulders", steps: ["Hold the ball at the chest facing the wall.", "Squat below parallel.", "Drive up and throw to the 3 m target."], cues: ["Catch into the next squat", "Elbows under the ball"], scale: "Lighter ball or lower target." },
      { name: "Burpee", tag: "Bodyweight", muscles: "Full body", steps: ["Drop chest and thighs to the floor.", "Push up and jump the feet in.", "Jump and clap overhead."], cues: ["Stay smooth", "Breathe on the way down"], scale: "Step back and step in." },
      { name: "Box Jump", tag: "Plyometric", muscles: "Legs, power", steps: ["Stand a foot from the box.", "Swing arms and jump, landing soft with full foot.", "Stand fully, step down."], cues: ["Land quiet", "Step down to save Achilles"], scale: "Step-ups or a lower box." },
      { name: "Pull-Up", tag: "Gymnastics", muscles: "Lats, biceps, grip", steps: ["Hang with a full grip.", "Pull until chin clears the bar.", "Lower to full extension."], cues: ["Shoulders down first", "Squeeze glutes"], scale: "Band-assisted or ring rows." },
      { name: "Toes-to-Bar", tag: "Gymnastics", muscles: "Abs, lats, grip", steps: ["Hang and kip through the shoulders.", "Lift toes to touch the bar.", "Return to the hollow hang."], cues: ["Push the bar down", "Use the rhythm"], scale: "Hanging knee raises." },
      { name: "Double-Under", tag: "Jump rope", muscles: "Calves, coordination", steps: ["Jump slightly higher than a single.", "Flick the wrists twice per jump.", "Keep elbows close to the ribs."], cues: ["Wrists, not arms", "Stay on the balls of the feet"], scale: "Single-unders × 2–3." },
      { name: "Deadlift", tag: "Barbell", muscles: "Posterior chain", steps: ["Bar over mid-foot, shins close.", "Hips and shoulders rise together.", "Lock out, lower with control."], cues: ["Brace before the pull", "Push the floor"], scale: "Lighter load or kettlebell." },
      { name: "Power Clean", tag: "Olympic", muscles: "Full body, power", steps: ["Start like a deadlift.", "Extend violently through hips and knees.", "Pull under and catch in a quarter-squat front rack."], cues: ["Bar stays close", "Fast elbows"], scale: "Hang clean from the knee." },
      { name: "Push Jerk", tag: "Olympic", muscles: "Shoulders, legs", steps: ["Dip with a vertical torso.", "Drive and punch the bar overhead.", "Re-dip to catch, then stand."], cues: ["Straight dip", "Head through"], scale: "Push press, lighter bar." },
      { name: "Snatch", tag: "Olympic", muscles: "Full body, mobility", steps: ["Wide grip, start from the floor.", "Extend and pull under the bar in one motion.", "Catch overhead in a squat and stand."], cues: ["Patience off the floor", "Lock out hard"], scale: "PVC drills, hang power snatch." },
      { name: "Row", tag: "Monostructural", muscles: "Legs, back, engine", steps: ["Legs, then hips, then arms.", "Return arms, hips, then legs.", "Ratio about 1:2 drive to recovery."], cues: ["Legs drive", "Don't rush the slide"], scale: "Fewer metres or calories." },
      { name: "Handstand Push-Up", tag: "Gymnastics", muscles: "Shoulders, triceps", steps: ["Kick up to a wall.", "Lower head to a tripod position on an abmat.", "Press back to lockout."], cues: ["Tight midline", "Tripod hands"], scale: "Pike push-ups or box HSPU." },
      { name: "Rope Climb", tag: "Gymnastics", muscles: "Grip, lats, legs", steps: ["Reach high, lift knees.", "Lock the rope between your feet.", "Stand and reach again."], cues: ["Legs do the work", "Control the descent"], scale: "Lying-to-standing rope pulls." },
    ],
  },
  {
    slug: "fat-loss",
    no: "03",
    name: "Fat Loss",
    short: "Fat Loss",
    tagline: "Measured, not guessed.",
    image: real.kslGroupClass,
    gallery: [real.kslCardioRow, img.highKnee, img.bands],
    summary:
      "Coached training plus a simple nutrition system. We track body composition, not just the scale — and we start with your numbers.",
    intro: [
      "Fat loss comes down to a sustained energy deficit, enough protein and keeping your muscle while you lose fat. The hard part is doing it for long enough without burning out.",
      "The program pairs three strength-and-conditioning sessions a week with a step target, weekly check-ins and habit-based nutrition coaching. Start with the calculator below — it gives your BMI against both WHO and Asian cut-offs and a starting calorie estimate.",
    ],
    stats: [
      { value: "0.5–1%", label: "body weight / week" },
      { value: "1.6 g", label: "protein / kg target" },
      { value: "8–10k", label: "daily steps" },
      { value: "Weekly", label: "check-ins" },
    ],
    pillars: [
      { title: "Lift to keep muscle", body: "Strength training in a deficit preserves lean mass, so what you lose is fat — not the muscle that keeps your metabolism up." },
      { title: "Moderate deficit", body: "Around 300–500 kcal below maintenance. Aggressive cuts backfire through hunger and lost training quality." },
      { title: "Protein anchor", body: "1.6 g/kg of body weight a day, built around Indian staples — dal, paneer, eggs, curd, chicken, soya." },
      { title: "Move more, outside the gym", body: "Daily steps add more to energy expenditure than most people expect. We set a target and raise it slowly." },
      { title: "Measure the right things", body: "Waist, photos, body composition and strength numbers alongside scale weight." },
      { title: "Sleep & stress", body: "Poor sleep raises appetite. Seven hours is part of the plan, not an afterthought." },
    ],
    whoFor: [
      "Anyone with a BMI or waist measurement above the healthy range",
      "Members who've tried crash diets and want something sustainable",
      "People who want accountability and weekly feedback",
      "Medical conditions (diabetes, thyroid) — we coordinate with your doctor",
    ],
    week: [
      { day: "Mon", focus: "Full-body strength + finisher" },
      { day: "Tue", focus: "Steps + 20′ Zone 2" },
      { day: "Wed", focus: "Circuit conditioning" },
      { day: "Fri", focus: "Full-body strength + intervals" },
      { day: "Sun", focus: "Weekly check-in & meal prep" },
    ],
    exerciseTitle: "Fat-loss circuit staples",
    exercises: [
      { name: "Goblet Squat", tag: "Strength", muscles: "Quads, glutes, core", steps: ["Hold a dumbbell at the chest.", "Squat between the knees.", "Drive up through the whole foot."], cues: ["Elbows inside knees", "Upright torso"], scale: "Bodyweight to a box." },
      { name: "Dumbbell RDL", tag: "Strength", muscles: "Hamstrings, glutes", steps: ["Soft knees, dumbbells at the thighs.", "Hinge until a hamstring stretch.", "Drive hips forward to stand."], cues: ["Weights slide down the legs", "Flat back"], scale: "Lighter dumbbells." },
      { name: "Sled Push", tag: "Conditioning", muscles: "Legs, lungs", steps: ["Arms long, lean into the sled.", "Short, driving steps for 15–20 m.", "Walk back to recover."], cues: ["Low body angle", "Drive the knees"], scale: "Reduce sled load." },
      { name: "Battle Ropes", tag: "Conditioning", muscles: "Shoulders, core, heart", steps: ["Athletic stance, rope ends in hand.", "Alternate fast waves for 20–30 s.", "Rest and repeat."], cues: ["Use the hips", "Keep waves reaching the anchor"], scale: "Shorter intervals." },
      { name: "Mountain Climbers", tag: "Bodyweight", muscles: "Core, hips", steps: ["Start in a high plank.", "Drive knees to chest alternately.", "Keep hips level."], cues: ["Shoulders over hands", "Steady rhythm"], scale: "Hands on a bench, slower pace." },
      { name: "Incline Walk", tag: "Zone 2", muscles: "Heart, legs", steps: ["Set 8–12% incline.", "Walk 20–40 min at conversational pace.", "Don't hold the rails."], cues: ["Nasal breathing pace", "Upright posture"], scale: "Lower incline." },
    ],
  },
  {
    slug: "muay-thai",
    no: "04",
    name: "Muay Thai",
    short: "Muay Thai",
    tagline: "The art of eight limbs.",
    image: img.fighter,
    gallery: [img.padWork, img.punch, img.glovesRed],
    summary:
      "Traditional Thai boxing — punches, kicks, knees, elbows and the clinch — with graded certifications, controlled sparring and fighter conditioning.",
    intro: [
      "Muay Thai uses fists, elbows, knees and shins — eight points of contact — plus the clinch. It's one of the most complete striking arts and one of the hardest workouts you'll do.",
      "Classes follow a set structure: skipping and shadowboxing, technique drills, pad rounds with a coach, conditioning and a cool-down. Sparring is separate, by invitation, once the fundamentals are solid.",
    ],
    stats: [
      { value: "8", label: "limbs" },
      { value: "6", label: "grades" },
      { value: "3 min", label: "rounds" },
      { value: "2×", label: "sparring / week" },
    ],
    pillars: [
      { title: "Technique", body: "Stance, guard and footwork before power. Every strike is drilled on air, then pads, then the bag." },
      { title: "Pad work", body: "Rounds with a coach holding Thai pads — the core of traditional training and where timing is built." },
      { title: "Clinch", body: "The grappling half of Muay Thai: posture, inside position, knees and off-balancing." },
      { title: "Conditioning", body: "Running, skipping, shin and core conditioning — the engine that makes technique last three rounds." },
      { title: "Controlled sparring", body: "Technical, light-contact sparring with full protective gear and a coach on the clock." },
      { title: "Wai Kru & respect", body: "Respect for coaches and partners. Ego stays at the door; partners make each other better." },
    ],
    whoFor: [
      "Complete beginners — no experience needed",
      "Anyone wanting self-defence and confidence",
      "Fighters preparing for amateur bouts",
      "Ages 14+ (under-18s with guardian consent)",
    ],
    week: [
      { day: "Mon", focus: "Fundamentals: stance, jab-cross, teep" },
      { day: "Wed", focus: "Kicks & checks + pad rounds" },
      { day: "Thu", focus: "Sparring session (graded members)" },
      { day: "Fri", focus: "Clinch & knees + conditioning" },
      { day: "Sat", focus: "Open mat / technical sparring" },
    ],
    exerciseTitle: "Fighting techniques",
    exercises: [
      { name: "Jab (Mat Trong)", tag: "Punch", muscles: "Shoulders, core", steps: ["From guard, extend the lead hand straight.", "Rotate the fist palm-down at impact.", "Snap back to guard on the same line."], cues: ["Chin tucked", "Rear hand stays home"], scale: "Shadowbox before pads." },
      { name: "Cross", tag: "Punch", muscles: "Hips, core, shoulders", steps: ["Pivot the rear foot.", "Drive the rear hand straight through the target.", "Return to guard."], cues: ["Hips turn first", "Shoulder covers chin"], scale: "Half-speed technique reps." },
      { name: "Teep", tag: "Push kick", muscles: "Hip flexors, core", steps: ["Lift the knee to the chest.", "Push the ball of the foot through the target.", "Retract and land in stance."], cues: ["Lean back slightly", "Push, don't snap"], scale: "Hold the wall for balance." },
      { name: "Roundhouse Kick (Tae Tad)", tag: "Kick", muscles: "Hips, obliques, shin", steps: ["Step out on the lead foot at 45°.", "Turn the hip over, swing the rear leg.", "Strike with the shin, follow through."], cues: ["Pivot on the ball of the foot", "Arm swings down for counterbalance"], scale: "Low kicks on the bag first." },
      { name: "Check", tag: "Defence", muscles: "Hip flexors, balance", steps: ["Lift the knee toward the elbow.", "Turn the shin slightly out to meet the kick.", "Land back in stance ready to counter."], cues: ["Knee and elbow connect", "Stay tall"], scale: "Slow partner drills." },
      { name: "Straight Knee (Khao Trong)", tag: "Knee", muscles: "Hips, core", steps: ["Grip or frame the opponent.", "Drive the hips forward as the knee rises.", "Point the toes down."], cues: ["Hips through", "Pull them onto it"], scale: "Knees on the heavy bag." },
      { name: "Horizontal Elbow (Sok Tad)", tag: "Elbow", muscles: "Shoulders, core", steps: ["Raise the elbow parallel to the floor.", "Rotate the hips and slice across.", "Return to a high guard."], cues: ["Short range", "Hand open by the head"], scale: "Pads only — no partner contact." },
      { name: "Clinch Entry", tag: "Clinch", muscles: "Neck, grip, back", steps: ["Close distance behind a strike.", "Win inside position with both hands.", "Posture up and control the head."], cues: ["Elbows tight", "Hips close"], scale: "Static partner positions." },
      { name: "Sweep", tag: "Clinch", muscles: "Balance, hips", steps: ["Control the head or arm in the clinch.", "Catch or block the planted leg.", "Turn the opponent off balance."], cues: ["Timing over strength", "Stay upright yourself"], scale: "Slow drilling on mats." },
      { name: "Shin Conditioning", tag: "Conditioning", muscles: "Shin, hips", steps: ["Light, high-volume kicks on the heavy bag.", "10 rounds of 20 each side.", "Progress volume slowly over months."], cues: ["Consistency, not pain", "Ice and rest if bruised"], scale: "Softer bag, fewer reps." },
    ],
  },
  {
    slug: "bodybuilding-strength",
    no: "05",
    name: "Bodybuilding & Strength",
    short: "Strength",
    tagline: "Progressive overload. Every week.",
    image: real.kslStrength,
    gallery: [real.kslMainFloor, img.squatBack, img.dumbbellCurl],
    summary:
      "Hypertrophy and strength programming on the platform and in the free-weight zone — splits, compound lifts, tracked loads.",
    intro: [
      "Strength and size share a foundation: big compound lifts, progressive overload and enough volume, food and sleep. The difference is emphasis — strength blocks chase heavier loads at lower reps, hypertrophy blocks chase more quality sets closer to failure.",
      "Members get a written program, a training log and a coach to check technique on the main lifts. Programs run in 8–12 week blocks with a test week at the end.",
    ],
    stats: [
      { value: "4–5", label: "days / week" },
      { value: "10–20", label: "sets / muscle / week" },
      { value: "1–3", label: "reps in reserve" },
      { value: "8–12 wk", label: "blocks" },
    ],
    pillars: [
      { title: "Progressive overload", body: "Add weight, reps or sets over time. Logged every session so progress is visible." },
      { title: "Big three", body: "Squat, bench press and deadlift form the base of every strength block." },
      { title: "Hypertrophy volume", body: "Roughly 10–20 hard sets per muscle per week, split across two sessions." },
      { title: "Smart splits", body: "Upper/Lower, Push/Pull/Legs or full-body — chosen around your schedule." },
      { title: "Fuel to grow", body: "A small calorie surplus and 1.6–2.2 g/kg of protein for building phases." },
      { title: "Technique checks", body: "Coach review on main lifts, video feedback and RPE-based loading." },
    ],
    whoFor: [
      "Lifters chasing size, strength or a first meet",
      "Beginners wanting a structured program",
      "Physique competitors in off-season",
      "Anyone stuck on a plateau",
    ],
    week: [
      { day: "Mon", focus: "Upper — strength (bench, row)" },
      { day: "Tue", focus: "Lower — strength (squat, RDL)" },
      { day: "Thu", focus: "Upper — hypertrophy (press, pull, arms)" },
      { day: "Fri", focus: "Lower — hypertrophy (deadlift, lunges)" },
      { day: "Sat", focus: "Optional: weak points & conditioning" },
    ],
    exerciseTitle: "Strength & hypertrophy library",
    exercises: [
      { name: "Back Squat", tag: "Compound", muscles: "Quads, glutes, core", steps: ["Bar on upper traps, unrack and step back.", "Brace, sit down between the hips.", "Drive up, keep the chest leading."], cues: ["Big breath, brace", "Knees track toes"], scale: "Goblet or safety-bar squat." },
      { name: "Bench Press", tag: "Compound", muscles: "Chest, shoulders, triceps", steps: ["Shoulder blades pinched, feet planted.", "Lower to the lower chest.", "Press up and slightly back."], cues: ["Bend the bar", "Leg drive"], scale: "Dumbbell press." },
      { name: "Conventional Deadlift", tag: "Compound", muscles: "Posterior chain, grip", steps: ["Bar over mid-foot.", "Pull the slack out, brace.", "Push the floor away to lockout."], cues: ["Lats tight", "Hips and chest rise together"], scale: "Trap-bar or block pull." },
      { name: "Overhead Press", tag: "Compound", muscles: "Shoulders, triceps, core", steps: ["Bar on front delts, grip just outside shoulders.", "Press straight up, head through.", "Lower to the collarbone."], cues: ["Glutes tight", "No back lean"], scale: "Seated dumbbell press." },
      { name: "Barbell Row", tag: "Compound", muscles: "Lats, upper back", steps: ["Hinge to about 45°.", "Row the bar to the belly button.", "Lower under control."], cues: ["Torso still", "Elbows drive back"], scale: "Chest-supported row." },
      { name: "Weighted Pull-Up", tag: "Compound", muscles: "Lats, biceps", steps: ["Add load via belt.", "Pull chest toward the bar.", "Full hang between reps."], cues: ["Lead with the chest", "No kipping"], scale: "Lat pulldown." },
      { name: "Romanian Deadlift", tag: "Accessory", muscles: "Hamstrings, glutes", steps: ["Start standing with the bar.", "Hinge with soft knees to mid-shin.", "Stand by driving hips forward."], cues: ["Long hamstrings", "Bar close"], scale: "Dumbbell RDL." },
      { name: "Bulgarian Split Squat", tag: "Accessory", muscles: "Quads, glutes", steps: ["Rear foot on a bench.", "Drop the back knee down.", "Drive up through the front foot."], cues: ["Slight forward lean for glutes", "Control the bottom"], scale: "Bodyweight only." },
      { name: "Incline Dumbbell Press", tag: "Hypertrophy", muscles: "Upper chest, front delts", steps: ["Bench at 30°.", "Lower dumbbells to chest level.", "Press up and slightly in."], cues: ["Deep stretch", "Don't clash the bells"], scale: "Lighter load, slower eccentric." },
      { name: "Lateral Raise", tag: "Hypertrophy", muscles: "Side delts", steps: ["Slight lean forward.", "Raise dumbbells out to shoulder height.", "Lower slowly."], cues: ["Lead with elbows", "Light and strict"], scale: "Cable or band." },
      { name: "Barbell Curl", tag: "Hypertrophy", muscles: "Biceps", steps: ["Grip shoulder-width.", "Curl without swinging.", "Lower for 2–3 seconds."], cues: ["Elbows pinned", "Full range"], scale: "EZ-bar or dumbbells." },
      { name: "Dips", tag: "Hypertrophy", muscles: "Chest, triceps", steps: ["Support on the bars, arms locked.", "Lower until shoulders are below elbows.", "Press back up."], cues: ["Slight lean for chest", "Shoulders down"], scale: "Band-assisted or bench dips." },
    ],
  },
];

export const getService = (slug?: string) => services.find((s) => s.slug === slug);

// Muay Thai-specific content
export const muayThaiGrades = [
  { level: "Khan 1", colour: "#e8edf7", title: "White · Foundations", req: "Stance, guard, footwork, jab, cross, teep, basic roundhouse. 3 months minimum." },
  { level: "Khan 2", colour: "#f5d76e", title: "Yellow · Combinations", req: "Hook, uppercut, knee, check. 3-strike combinations on pads. 4 months." },
  { level: "Khan 3", colour: "#f39c3d", title: "Orange · Defence", req: "Parries, slips, catches, counter-kicks. Cleared for technical sparring." },
  { level: "Khan 4", colour: "#5cc98a", title: "Green · Clinch", req: "Clinch entries, knees, sweeps, elbow techniques on pads." },
  { level: "Khan 5", colour: "#5aa8ff", title: "Blue · Ring craft", req: "Ring cutting, feints, rhythm. 20+ logged sparring rounds." },
  { level: "Khan 6", colour: "#c0392b", title: "Red · Fighter", req: "Coach-approved for amateur competition. Wai Kru & Ram Muay." },
];

export const sparringRules = [
  { t: "By invitation", d: "Cleared from Khan 3 after a coach assessment." },
  { t: "Full gear", d: "16 oz gloves, shin guards, mouthguard, groin guard; headgear for beginners." },
  { t: "Coach on the clock", d: "3 × 2-minute rounds to start, 1-minute rest, coach calls intensity." },
  { t: "Technical first", d: "40–50% power. The goal is timing and defence, not a knockout." },
  { t: "Matched partners", d: "Paired by weight, grade and experience." },
  { t: "Thu & Sat", d: "Two weekly sparring sessions at the KS Layout branch." },
];

export const conditioning = [
  { t: "Skipping", d: "10–15 min in every warm-up. Rhythm, calves and footwork." },
  { t: "Roadwork", d: "Easy 3–5 km runs twice a week for the aerobic base." },
  { t: "Core circuits", d: "Sit-ups, leg raises and medicine-ball work to absorb body shots." },
  { t: "Neck & clinch strength", d: "Band and partner drills for a stronger clinch posture." },
  { t: "Bag rounds", d: "5 × 3-minute rounds of kicks, knees and combinations." },
  { t: "Shin conditioning", d: "Gradual, high-volume light kicks — never by hitting hard objects." },
];

// Fat loss: BMI cut-offs and references
export const bmiReferences = [
  { label: "WHO — A healthy lifestyle: WHO recommendations (BMI classification for adults)", url: "https://www.who.int/europe/news-room/fact-sheets/item/a-healthy-lifestyle---who-recommendations" },
  { label: "WHO Expert Consultation (2004). Appropriate body-mass index for Asian populations. The Lancet, 363(9403), 157–163.", url: "https://pubmed.ncbi.nlm.nih.gov/14726171/" },
  { label: "Misra A. et al. (2009). Consensus statement for diagnosis of obesity, abdominal obesity and the metabolic syndrome for Asian Indians. JAPI, 57, 163–170.", url: "https://pubmed.ncbi.nlm.nih.gov/19582986/" },
  { label: "Mifflin M.D. et al. (1990). A new predictive equation for resting energy expenditure in healthy individuals. Am J Clin Nutr, 51(2), 241–247.", url: "https://pubmed.ncbi.nlm.nih.gov/2305711/" },
  { label: "Morton R.W. et al. (2018). A systematic review, meta-analysis and meta-regression of protein supplementation on muscle mass and strength. Br J Sports Med, 52, 376–384.", url: "https://pubmed.ncbi.nlm.nih.gov/28698222/" },
];
