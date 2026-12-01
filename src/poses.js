var FRONT = F({ sw: 14, hw: 7, a1u: -80, a1f: -80, a2u: 260, a2f: 260, l1t: -88, l1s: -88, l1f: 0, l2t: 268, l2s: 268, l2f: 180 });
function FR(o) { return Object.assign({}, FRONT, o); }
var LYING = { t1: 180, t2: 180, hd: 168, a1u: 0, a1f: 0, a2u: 0, a2f: 0, l1t: 0, l1s: 0, l1f: 90, l2t: 0, l2s: 0, l2f: 90 };
var PRONE = { t1: 0, t2: 0, hd: 12, a1u: 180, a1f: 180, a2u: 180, a2f: 180, l1t: 180, l1s: 180, l1f: 180, l2t: 180, l2s: 180, l2f: 180 };
var KNEEL = { l1t: -90, l1s: 180, l1f: 180, l2t: -90, l2s: 180, l2f: 180 };
var TABLE = Object.assign({ t1: 12, t2: 12, hd: -5 }, KNEEL);
var SEATED = { t1: 90, t2: 90, hd: 90, a1u: -95, a1f: -95, a2u: -95, a2f: -95, l1t: 0, l1s: 0, l1f: 90, l2t: 0, l2s: 0, l2f: 90 };
var SIT = { l1t: -5, l1s: 183, l1f: 180, l2t: 185, l2s: -3, l2f: 0 };

var POSES = {
  balasana: {
    name: 'Bālāsana', en: "Child's Pose", anchor: 'k1', sc: 1.4, e: ['low', 'mid'],
    m: ['anxious', 'overwhelmed', 'tired', 'sad', 'grieving', 'peaceful'],
    frames: [
      { p: F(KNEEL), cap: 'Kneel with your knees hip-width apart.' },
      { p: F({ t1: -10, t2: 0, hd: -10, a1u: -15, a1f: -15, a2u: -18, a2f: -18, l1t: -25, l1s: 180, l1f: 180, l2t: -27, l2s: 180, l2f: 180 }), cap: 'Sit back and fold forward. Rest your forehead on the mat.' }
    ],
    steps: ['Kneel on the mat, knees hip-width apart, and sit back toward your heels.', 'Fold forward and rest your forehead on the mat, arms long ahead of you.', 'Breathe into the back of your ribs. Stay for 1 to 3 minutes.'],
    note: 'Place a folded blanket between hips and heels if sitting back is uncomfortable. Go gently with knee pain.'
  },
  uttanasana: {
    name: 'Uttānāsana', en: 'Standing Forward Fold', sc: 1.05, e: ['low', 'mid'],
    m: ['angry', 'anxious', 'frustrated', 'overwhelmed', 'restless'],
    frames: [
      { p: F({}), cap: 'Stand tall, feet hip-width apart.' },
      { p: F({ t1: -100, t2: -90, hd: -92, a1u: -92, a1f: 0, a2u: -90, a2f: -8, l1t: -60, l1s: -76, l2t: -63, l2s: -80 }), cap: 'Exhale and fold forward. Let the head and arms hang heavy.' }
    ],
    steps: ['Stand with feet hip-width apart and soften your knees.', 'Hinge from the hips and fold forward. Hold opposite elbows and let the head hang.', 'Sway gently and breathe out slowly for 5 to 10 breaths. Roll up slowly.'],
    note: 'Keep the knees bent if your hamstrings or lower back feel strained.'
  },
  setu: {
    name: 'Setu Bandhāsana', en: 'Bridge Pose', anchor: 'an1', sc: 1.3, e: ['mid', 'high'],
    m: ['sad', 'doubting', 'unmotivated', 'anxious', 'grieving'],
    frames: [
      { p: F({ t1: 180, t2: 180, hd: 168, a1u: 0, a1f: 0, a2u: 0, a2f: 0, l1t: 62, l1s: -67, l1f: 0, l2t: 58, l2s: -62, l2f: 0 }), cap: 'Lie on your back, knees bent, feet flat on the mat.' },
      { p: F({ t1: 225, t2: 215, hd: 168, a1u: 0, a1f: 0, a2u: 0, a2f: 0, l1t: 8, l1s: -64, l1f: 0, l2t: 12, l2s: -76, l2f: 0 }), cap: 'Press into your feet and lift your hips. Open the chest.' }
    ],
    steps: ['Lie on your back, knees bent, feet flat and hip-width apart.', 'Press into your feet and lift your hips. Keep your neck relaxed.', 'Breathe for 5 to 8 breaths, then lower down one vertebra at a time.'],
    note: 'Keep your head still while the hips are lifted.'
  },
  catcow: {
    name: 'Mārjāryāsana · Bitilāsana', en: 'Cat–Cow', seq: [0, 1, 2], sc: 1.25, e: ['mid'],
    m: ['restless', 'scattered', 'anxious', 'frustrated', 'unmotivated', 'peaceful'],
    frames: [
      { p: F(Object.assign({ t1: 12, t2: 12, hd: -5, a1u: -90, a1f: -90, a2u: -90, a2f: -90 }, KNEEL)), cap: 'Hands under shoulders, knees under hips.' },
      { p: F(Object.assign({ t1: -12, t2: 35, hd: 55, a1u: -90, a1f: -90, a2u: -90, a2f: -90 }, KNEEL)), cap: 'Inhale: drop the belly, lift the chest and tailbone.' },
      { p: F(Object.assign({ t1: 28, t2: -6, hd: -60, a1u: -90, a1f: -90, a2u: -90, a2f: -90 }, KNEEL)), cap: 'Exhale: round the spine and let the head drop.' }
    ],
    steps: ['Come to hands and knees, wrists under shoulders, knees under hips.', 'Inhale: drop the belly, lift the chest and tailbone.', 'Exhale: round the spine and tuck the chin. Repeat 8 to 10 rounds, one breath per movement.'],
    note: 'Pad the knees with a folded blanket if they feel tender.'
  },
  viparita: {
    name: 'Viparīta Karaṇī', en: 'Legs Up the Wall', prop: 'wall', sc: 1.1, e: ['low'],
    m: ['tired', 'anxious', 'overwhelmed', 'restless', 'grieving'],
    frames: [
      { p: F(LYING), cap: 'Lie on your back beside a wall.' },
      { p: F(Object.assign({}, LYING, { l1t: 88, l1s: 92, l1f: 182, l2t: 86, l2s: 90, l2f: 180 })), cap: 'Swing your legs up the wall. Let them be heavy.' }
    ],
    steps: ['Sit sideways beside a wall, then swing your legs up as you lie back.', 'Rest your arms by your sides, palms up. Let the legs be heavy.', 'Stay for 5 to 10 minutes, breathing slowly. Bend the knees and roll to one side to come out.'],
    note: 'A folded blanket under the hips is optional. Skip this one if you have been advised to avoid inversions.'
  },
  savasana: {
    name: 'Śavāsana', en: 'Corpse Pose', seq: [0, 1], sc: 1.35, e: ['low'],
    m: ['overwhelmed', 'tired', 'anxious', 'grieving', 'peaceful', 'restless'],
    frames: [
      { p: F({ t1: 180, t2: 180, hd: 168, a1u: 0, a1f: 0, a2u: -4, a2f: -4, l1t: 0, l1s: 0, l1f: 70, l2t: 0, l2s: 0, l2f: 76 }), cap: 'Exhale: the belly softens and sinks.' },
      { p: F({ t1: 166, t2: 194, hd: 168, a1u: 0, a1f: 0, a2u: -4, a2f: -4, l1t: 0, l1s: 0, l1f: 70, l2t: 0, l2s: 0, l2f: 76 }), cap: 'Inhale: let the breath lift the belly on its own.' }
    ],
    steps: ['Lie on your back, legs relaxed, arms a little away from the body, palms up.', 'Close your eyes and let the whole body become heavy.', 'Breathe naturally and stay for 5 to 10 minutes.'],
    note: 'Cover yourself with a blanket to stay warm.'
  },
  bhujanga: {
    name: 'Bhujaṅgāsana', en: 'Cobra Pose', sc: 1.35, e: ['mid', 'high'],
    m: ['sad', 'lonely', 'doubting', 'unmotivated', 'tired'],
    frames: [
      { p: F({ t1: 0, t2: 0, hd: 12, a1u: 150, a1f: -32, a2u: 154, a2f: -34, l1t: 180, l1s: 180, l1f: 180, l2t: 180, l2s: 180, l2f: 180 }), cap: 'Lie on your belly, hands beneath your shoulders.' },
      { p: F({ t1: 35, t2: 60, hd: 65, a1u: 245, a1f: -25, a2u: 248, a2f: -27, l1t: 180, l1s: 180, l1f: 180, l2t: 180, l2s: 180, l2f: 180 }), cap: 'Press into your hands and lift the chest. Hips stay down.' }
    ],
    steps: ['Lie on your belly, hands under the shoulders, elbows tucked in.', 'Press into the hands and lift the chest, keeping the hips on the mat.', 'Keep the shoulders soft and the neck long. Hold 3 to 5 breaths, then lower slowly.'],
    note: 'Lift only as far as feels easy on your lower back.'
  },
  urdhva: {
    name: 'Ūrdhva Hastāsana', en: 'Upward Salute', front: true, e: ['mid', 'high'],
    m: ['joyful', 'excited', 'grateful', 'unmotivated', 'doubting'],
    frames: [
      { p: FR({}), cap: 'Stand tall. Feet together, shoulders soft.' },
      { p: FR({ a1u: 104, a1f: 104, a2u: 76, a2f: 76 }), cap: 'Inhale and sweep the arms overhead, palms together.' }
    ],
    steps: ['Stand with feet together, weight even, shoulders relaxed.', 'Inhale and sweep the arms up and overhead, palms together.', 'Look up gently and feel the whole body lengthen. Hold for 5 breaths.'],
    note: 'If your shoulders feel tight, keep the arms shoulder-width apart.'
  },
  virabhadra: {
    name: 'Vīrabhadrāsana II', en: 'Warrior II', front: true, e: ['high', 'mid'],
    m: ['doubting', 'angry', 'frustrated', 'excited', 'unmotivated', 'lonely'],
    frames: [
      { p: FR({}), cap: 'Begin standing tall.' },
      { p: FR({ a1u: 0, a1f: 0, a2u: 180, a2f: 180, l1t: -15, l1s: -90, l2t: 218, l2s: 218 }), cap: 'Step wide, bend the front knee, arms long at shoulder height.' }
    ],
    steps: ['Step your feet wide apart. Turn the right foot out and bend the right knee over the ankle.', 'Extend the arms to the sides at shoulder height and gaze over the front hand.', 'Ground through both feet. Hold 5 breaths, then switch sides.'],
    note: 'Shorten the stance if the front knee drifts past the ankle.'
  },
  vriksha: {
    name: 'Vṛkṣāsana', en: 'Tree Pose', front: true, e: ['mid'],
    m: ['scattered', 'restless', 'anxious', 'doubting', 'peaceful'],
    frames: [
      { p: FR({}), cap: 'Stand tall and shift your weight onto the left foot.' },
      { p: FR({ a1u: -60, a1f: 148, a2u: 240, a2f: 32, l1t: -35, l1s: -175, l1f: -100, l2t: 270, l2s: 270 }), cap: 'Place the foot on the inner thigh and bring the hands to the chest.' }
    ],
    steps: ['Stand tall and shift your weight onto your left foot.', 'Place the right foot on the inner calf or thigh, never on the knee.', 'Bring the hands to the chest and fix your gaze on one point. Hold 5 to 8 breaths, then switch.'],
    note: 'Keep a hand near a wall until your balance feels steady.'
  },
  tadasana: {
    name: 'Tāḍāsana · Añjali Mudrā', en: 'Mountain Pose, Prayer Hands', front: true, e: ['low', 'mid'],
    m: ['grateful', 'peaceful', 'scattered', 'joyful', 'anxious'],
    frames: [
      { p: FR({}), cap: 'Stand tall. Feet together, weight even.' },
      { p: FR({ a1u: -60, a1f: 148, a2u: 240, a2f: 32 }), cap: 'Bring your palms together at the heart.' }
    ],
    steps: ['Stand with feet together, weight even and the crown of the head lifting.', 'Inhale to lengthen. Exhale and bring the palms together at your heart.', 'Close your eyes and breathe for 5 to 10 breaths.'],
    note: 'Soften your knees if you feel locked or unsteady.'
  },
  utkatasana: {
    name: 'Utkaṭāsana', en: 'Chair Pose', anchor: 'an1', e: ['high'],
    m: ['unmotivated', 'frustrated', 'angry', 'excited', 'doubting'],
    frames: [
      { p: F({}), cap: 'Stand with feet together.' },
      { p: F({ t1: 65, t2: 70, hd: 72, a1u: 70, a1f: 70, a2u: 72, a2f: 72, l1t: -30, l1s: -100, l2t: -32, l2s: -98 }), cap: 'Sit back as if into a chair, arms reaching up.' }
    ],
    steps: ['Stand with feet together or hip-width apart.', 'Bend the knees and sit the hips back as if lowering into a chair.', 'Reach the arms up beside the ears and breathe for 5 breaths.'],
    note: 'Keep the knees over the ankles. Come up if your thighs or knees complain.'
  },
  downdog: {
    name: 'Adho Mukha Śvānāsana', en: 'Downward-Facing Dog', anchor: 'h1', e: ['mid', 'high'],
    m: ['unmotivated', 'frustrated', 'restless', 'angry', 'sad', 'tired'],
    frames: [
      { p: F(TABLE), cap: 'Begin on hands and knees.' },
      { p: F({ t1: -52, t2: -52, hd: -62, a1u: -52, a1f: -52, a2u: -52, a2f: -52, l1t: -110, l1s: 250, l1f: 360, l2t: -110, l2s: 250, l2f: 360 }), cap: 'Lift the hips up and back. Press the floor away.' }
    ],
    steps: ['Start on hands and knees, hands slightly ahead of the shoulders.', 'Tuck the toes and lift the hips up and back, forming an upside-down V.', 'Keep the knees soft, press the hands down and breathe for 5 breaths.'],
    note: 'Bend the knees as much as you like. Rest in child\'s pose whenever you need.'
  },
  plank: {
    name: 'Phalakāsana', en: 'Plank Pose', anchor: 'h1', e: ['high'],
    m: ['doubting', 'unmotivated', 'angry', 'excited', 'frustrated'],
    frames: [
      { p: F(TABLE), cap: 'Begin on hands and knees.' },
      { p: F({ t1: 20, t2: 20, hd: 5, a1u: -90, a1f: -90, a2u: -90, a2f: -90, l1t: -160, l1s: 200, l1f: 325, l2t: -160, l2s: 200, l2f: 325 }), cap: 'Step the feet back. One long line from head to heels.' }
    ],
    steps: ['Start on hands and knees, hands under the shoulders.', 'Step the feet back and straighten the legs into one long line.', 'Draw the belly in, press the floor away and breathe for 5 breaths.'],
    note: 'Drop the knees to the mat any time to make it easier.'
  },
  vira1: {
    name: 'Vīrabhadrāsana I', en: 'Warrior I', anchor: 'an1', e: ['high'],
    m: ['doubting', 'excited', 'unmotivated', 'joyful', 'angry'],
    frames: [
      { p: F({}), cap: 'Stand tall.' },
      { p: F({ a1u: 90, a1f: 90, a2u: 92, a2f: 92, hd: 100, l1t: -10, l1s: -90, l2t: -145, l2s: -145 }), cap: 'Step back, bend the front knee and reach the arms up.' }
    ],
    steps: ['Step one foot back about a leg-length apart, back foot angled out.', 'Bend the front knee over the ankle and lift the arms overhead.', 'Press through the back heel and hold for 5 breaths. Switch sides.'],
    note: 'Shorten the stance if the front knee or lower back feels strained.'
  },
  anjaneyasana: {
    name: 'Añjaneyāsana', en: 'Low Lunge', anchor: 'an1', e: ['mid', 'high'],
    m: ['sad', 'unmotivated', 'tired', 'restless', 'frustrated'],
    frames: [
      { p: F({}), cap: 'Stand tall.' },
      { p: F({ t1: 95, t2: 100, hd: 105, a1u: 100, a1f: 100, a2u: 98, a2f: 98, l1t: 0, l1s: -90, l2t: -107, l2s: -180, l2f: -180 }), cap: 'Step back, lower the back knee and lift the arms.' }
    ],
    steps: ['From hands and knees, step one foot forward between the hands.', 'Lower the back knee, lift the torso and reach the arms up.', 'Sink the hips forward gently and breathe for 5 breaths. Switch sides.'],
    note: 'Pad the back knee with a folded blanket.'
  },
  trikonasana: {
    name: 'Trikoṇāsana', en: 'Triangle Pose', front: true, e: ['mid', 'high'],
    m: ['frustrated', 'doubting', 'scattered', 'restless', 'excited'],
    frames: [
      { p: FR({}), cap: 'Stand tall.' },
      { p: FR({ t1: 30, t2: 30, hd: 42, a1u: -90, a1f: -90, a2u: 90, a2f: 90, l1t: -58, l1s: -58, l2t: 238, l2s: 238 }), cap: 'Step wide, reach to the side and open one arm to the sky.' }
    ],
    steps: ['Step your feet wide, turn the right foot out and extend the arms to the sides.', 'Reach over the right leg, then lower the right hand to the shin and lift the left arm.', 'Open the chest, breathe for 5 breaths and switch sides.'],
    note: 'Rest the lower hand on a block or the shin, not the knee.'
  },
  paschimottanasana: {
    name: 'Paścimottānāsana', en: 'Seated Forward Fold', e: ['low'],
    m: ['anxious', 'angry', 'overwhelmed', 'restless', 'scattered'],
    frames: [
      { p: F(SEATED), cap: 'Sit tall with your legs stretched forward.' },
      { p: F(Object.assign({}, SEATED, { t1: 40, t2: 10, hd: -10, a1u: -13, a1f: -13, a2u: -15, a2f: -15 })), cap: 'Hinge forward from the hips and reach toward your feet.' }
    ],
    steps: ['Sit with the legs straight ahead and the spine tall.', 'Inhale to lengthen, then fold forward from the hips.', 'Rest the hands on the legs or feet. Breathe slowly for 5 to 10 breaths.'],
    note: 'Sit on a folded blanket and bend the knees if your back rounds a lot.'
  },
  navasana: {
    name: 'Nāvāsana', en: 'Boat Pose', e: ['high'],
    m: ['doubting', 'unmotivated', 'excited', 'angry', 'frustrated'],
    frames: [
      { p: F(SEATED), cap: 'Sit tall with the legs stretched forward.' },
      { p: F({ t1: 120, t2: 120, hd: 115, a1u: 0, a1f: 0, a2u: 3, a2f: 3, l1t: 45, l1s: 45, l1f: 45, l2t: 45, l2s: 45, l2f: 45 }), cap: 'Lean back and lift the legs. Arms parallel to the floor.' }
    ],
    steps: ['Sit with knees bent and feet on the floor.', 'Lean back slightly and lift the feet, then straighten the legs if you can.', 'Reach the arms forward, keep the chest lifted and hold for 3 to 5 breaths.'],
    note: 'Keep the knees bent and the hands behind the thighs if your back rounds.'
  },
  sukhasana: {
    name: 'Sukhāsana', en: 'Easy Seat', front: true, e: ['low', 'mid'],
    m: ['peaceful', 'grateful', 'scattered', 'anxious', 'lonely'],
    frames: [
      { p: FR(Object.assign({ a1u: -60, a1f: -44, a2u: 240, a2f: 224 }, SIT)), cap: 'Sit cross-legged, spine tall, hands on the knees.' },
      { p: FR(Object.assign({ a1u: -60, a1f: 148, a2u: 240, a2f: 32 }, SIT)), cap: 'Bring the palms together at your heart and breathe.' }
    ],
    steps: ['Sit cross-legged on a folded blanket so the hips sit above the knees.', 'Lengthen the spine and rest your hands on your knees.', 'Close your eyes and follow the breath for 2 to 5 minutes.'],
    note: 'Sit higher on cushions if your knees rise above your hips.'
  },
  vajrasana: {
    name: 'Vajrāsana', en: 'Thunderbolt Pose', anchor: 'k1', sc: 1.2, e: ['low', 'mid'],
    m: ['peaceful', 'grateful', 'scattered', 'anxious', 'sad'],
    frames: [
      { p: F(KNEEL), cap: 'Kneel on the mat.' },
      { p: F({ t1: 90, t2: 90, hd: 90, a1u: -78, a1f: -78, a2u: -80, a2f: -80, l1t: -25, l1s: 180, l1f: 180, l2t: -27, l2s: 180, l2f: 180 }), cap: 'Sit back on your heels with the spine tall.' }
    ],
    steps: ['Kneel with the knees together and the tops of the feet on the mat.', 'Sit back on the heels and rest the hands on the thighs.', 'Lengthen the spine and breathe slowly for 2 to 5 minutes.'],
    note: 'Place a cushion between hips and heels if the knees or ankles feel tight.'
  },
  ustrasana: {
    name: 'Uṣṭrāsana', en: 'Camel Pose', anchor: 'k1', sc: 1.15, e: ['high'],
    m: ['sad', 'lonely', 'doubting', 'unmotivated', 'joyful'],
    frames: [
      { p: F(KNEEL), cap: 'Kneel tall.' },
      { p: F(Object.assign({ t1: 100, t2: 125, hd: 135, a1u: -120, a1f: -33, a2u: -122, a2f: -35 }, KNEEL)), cap: 'Hands to the lower back. Lift the chest and arch gently.' }
    ],
    steps: ['Kneel with the knees hip-width apart and the hands on the lower back.', 'Press the hips forward and lift the chest as you arch back.', 'Keep the neck long and breathe for 3 to 5 breaths. Come up slowly.'],
    note: 'Keep the hands on the lower back. Go only as far as feels comfortable.'
  },
  salabhasana: {
    name: 'Śalabhāsana', en: 'Locust Pose', sc: 1.35, e: ['mid', 'high'],
    m: ['unmotivated', 'doubting', 'tired', 'sad', 'frustrated'],
    frames: [
      { p: F(PRONE), cap: 'Lie on your belly, arms along the body.' },
      { p: F({ t1: 15, t2: 30, hd: 40, a1u: 170, a1f: 170, a2u: 172, a2f: 172, l1t: 162, l1s: 162, l1f: 162, l2t: 164, l2s: 164, l2f: 164 }), cap: 'Lift the chest, arms and legs off the mat.' }
    ],
    steps: ['Lie on your belly with the arms along the body, palms up.', 'Inhale and lift the head, chest, arms and legs together.', 'Hold for 3 to 5 breaths, then lower slowly and rest.'],
    note: 'Lift only as high as feels comfortable on the lower back.'
  },
  apanasana: {
    name: 'Apānāsana', en: 'Knees to Chest', sc: 1.3, e: ['low'],
    m: ['anxious', 'tired', 'sad', 'overwhelmed', 'grieving', 'restless'],
    frames: [
      { p: F(LYING), cap: 'Lie on your back.' },
      { p: F(Object.assign({}, LYING, { a1u: 27, a1f: 27, a2u: 30, a2f: 30, l1t: 110, l1s: -60, l1f: 30, l2t: 112, l2s: -62, l2f: 28 })), cap: 'Draw both knees toward the chest and hold them.' }
    ],
    steps: ['Lie on your back with the legs extended.', 'Draw both knees toward the chest and hold the shins.', 'Rock gently side to side and breathe slowly for 5 to 10 breaths.'],
    note: 'Keep the head down and the neck relaxed.'
  },
  malasana: {
    name: 'Mālāsana', en: 'Garland Pose', anchor: 'an1', e: ['mid'],
    m: ['anxious', 'restless', 'grieving', 'grateful', 'unmotivated'],
    frames: [
      { p: F({}), cap: 'Stand with feet wider than the hips.' },
      { p: F({ t1: 80, t2: 80, hd: 85, a1u: -60, a1f: 70, a2u: -62, a2f: 72, l1t: 35, l1s: -110, l1f: 0, l2t: 37, l2s: -112, l2f: 0 }), cap: 'Lower into a deep squat with the palms together.' }
    ],
    steps: ['Stand with the feet wider than the hips and the toes turned slightly out.', 'Lower into a squat and bring the palms together at the chest.', 'Press the elbows gently against the knees and breathe for 5 breaths.'],
    note: 'Place a folded blanket under the heels or hips if they lift.'
  },
  sphinx: {
    name: 'Salamba Bhujaṅgāsana', en: 'Sphinx Pose', sc: 1.35, e: ['low', 'mid'],
    m: ['sad', 'lonely', 'grieving', 'tired', 'peaceful'],
    frames: [
      { p: F({ t1: 0, t2: 0, hd: 12, a1u: 180, a1f: 0, a2u: 182, a2f: 0, l1t: 180, l1s: 180, l1f: 180, l2t: 180, l2s: 180, l2f: 180 }), cap: 'Lie on your belly, forearms on the mat.' },
      { p: F({ t1: 30, t2: 45, hd: 60, a1u: 270, a1f: 0, a2u: 268, a2f: 0, l1t: 180, l1s: 180, l1f: 180, l2t: 180, l2s: 180, l2f: 180 }), cap: 'Press the forearms down and lift the chest gently.' }
    ],
    steps: ['Lie on your belly with the elbows under the shoulders and forearms on the mat.', 'Press the forearms down and lift the chest, keeping the hips grounded.', 'Breathe into the heart for 5 to 10 breaths.'],
    note: 'Keep the lift small if you feel any pinch in the lower back.'
  },
  ardhauttan: {
    name: 'Ardha Uttānāsana', en: 'Half Forward Fold', sc: 1.05, e: ['mid'],
    m: ['scattered', 'unmotivated', 'restless', 'frustrated'],
    frames: [
      { p: F({}), cap: 'Stand tall.' },
      { p: F({ t1: 0, t2: 0, hd: 5, a1u: -90, a1f: -90, a2u: -92, a2f: -92 }), cap: 'Lengthen forward until the back is flat.' }
    ],
    steps: ['Stand with the feet hip-width apart.', 'Hinge forward from the hips and lengthen the spine until the back is flat.', 'Rest the fingertips on the shins or blocks. Breathe for 3 to 5 breaths.'],
    note: 'Bend the knees as much as you need to keep the spine long.'
  },
  urdhvamukha: {
    name: 'Ūrdhva Mukha Śvānāsana', en: 'Upward-Facing Dog', sc: 1.2, e: ['high'],
    m: ['sad', 'lonely', 'doubting', 'unmotivated', 'excited', 'joyful'],
    frames: [
      { p: F({ t1: 0, t2: 0, hd: 12, a1u: 150, a1f: -32, a2u: 154, a2f: -34, l1t: 180, l1s: 180, l1f: 180, l2t: 180, l2s: 180, l2f: 180 }), cap: 'Lie on your belly, hands beside the chest.' },
      { p: F({ t1: 50, t2: 70, hd: 80, a1u: 270, a1f: 270, a2u: 268, a2f: 268, l1t: 184, l1s: 184, l1f: 180, l2t: 184, l2s: 184, l2f: 180 }), cap: 'Straighten the arms and lift the chest and thighs.' }
    ],
    steps: ['Lie on your belly with the hands beside the lower ribs.', 'Press into the hands, straighten the arms and lift the chest and thighs off the mat.', 'Keep the shoulders soft and breathe for 3 to 5 breaths.'],
    note: 'Try cobra or sphinx first if your lower back feels sensitive.'
  },
  sarvangasana: {
    name: 'Sarvāṅgāsana', en: 'Supported Shoulder Stand', anchor: 'neck', sc: 1.1, e: ['mid'],
    m: ['anxious', 'restless', 'tired', 'scattered', 'unmotivated'],
    frames: [
      { p: F(LYING), cap: 'Lie on your back.' },
      { p: F({ t1: 255, t2: 255, hd: 165, a1u: 20, a1f: 120, a2u: 22, a2f: 122, l1t: 92, l1s: 92, l1f: 90, l2t: 90, l2s: 90, l2f: 90 }), cap: 'Lift the legs and hips, hands supporting the back.' }
    ],
    steps: ['Lie on your back, arms by your sides.', 'Lift the legs and hips, supporting the lower back with both hands.', 'Keep the neck still and breathe for 5 to 10 breaths. Lower slowly.'],
    note: 'Skip this one if you have neck problems or have been advised to avoid inversions.'
  },
  halasana: {
    name: 'Halāsana', en: 'Plow Pose', anchor: 'neck', sc: 1.05, e: ['low'],
    m: ['overwhelmed', 'anxious', 'angry', 'restless', 'frustrated'],
    frames: [
      { p: F({ t1: 255, t2: 255, hd: 165, a1u: 20, a1f: 120, a2u: 22, a2f: 122, l1t: 92, l1s: 92, l1f: 90, l2t: 90, l2s: 90, l2f: 90 }), cap: 'Begin in a supported shoulder stand.' },
      { p: F({ t1: 255, t2: 255, hd: 165, a1u: 0, a1f: 0, a2u: 0, a2f: 0, l1t: 208, l1s: 208, l1f: 215, l2t: 210, l2s: 210, l2f: 217 }), cap: 'Lower the legs overhead toward the floor behind you.' }
    ],
    steps: ['From a supported shoulder stand, lower the toes overhead to the floor.', 'Release the arms along the floor or clasp the hands behind the back.', 'Breathe for 5 to 10 breaths. Roll down slowly.'],
    note: 'Skip this one if you have neck problems. Rest the feet on a chair if they do not reach the floor.'
  },
  matsyasana: {
    name: 'Matsyāsana', en: 'Fish Pose', sc: 1.35, e: ['low', 'mid'],
    m: ['sad', 'lonely', 'grieving', 'tired', 'doubting'],
    frames: [
      { p: F(LYING), cap: 'Lie on your back, legs together.' },
      { p: F(Object.assign({}, LYING, { t1: 145, t2: 220, hd: 160 })), cap: 'Lift the chest and let the head rest back gently.' }
    ],
    steps: ['Lie on your back with the hands under the hips, palms down.', 'Press into the forearms and lift the chest, letting the head rest back.', 'Breathe for 5 to 8 breaths. Lift the head and lower slowly.'],
    note: 'Keep very little weight on the head. Support the chest with a rolled blanket if you wish.'
  },
  parsvakonasana: {
    name: 'Utthita Pārśvakoṇāsana', en: 'Extended Side Angle', front: true, e: ['high'],
    m: ['angry', 'frustrated', 'doubting', 'excited', 'lonely'],
    frames: [
      { p: FR({}), cap: 'Stand tall.' },
      { p: FR({ t1: 40, t2: 40, hd: 52, a1u: -90, a1f: -90, a2u: 40, a2f: 40, l1t: -15, l1s: -90, l2t: 218, l2s: 218 }), cap: 'Step wide, bend the front knee and reach one arm overhead.' }
    ],
    steps: ['Step the feet wide and bend the right knee over the ankle.', 'Lower the right hand toward the shin and reach the left arm over the ear.', 'Open the chest toward the sky. Hold 5 breaths and switch sides.'],
    note: 'Rest the lower forearm on the thigh if reaching the floor strains you.'
  },
  ardhachandra: {
    name: 'Ardha Candrāsana', en: 'Half Moon Pose', front: true, e: ['high', 'mid'],
    m: ['scattered', 'restless', 'doubting', 'excited', 'joyful'],
    frames: [
      { p: FR({}), cap: 'Stand tall and find a point to focus on.' },
      { p: FR({ t1: -10, t2: -10, hd: 20, a1u: -90, a1f: -90, a2u: 90, a2f: 90, l1t: -90, l1s: -90, l2t: 180, l2s: 180, l2f: 90 }), cap: 'Tilt sideways, lift one leg and open the top arm.' }
    ],
    steps: ['Stand with the feet apart and bend forward onto the right hand, resting it on a block.', 'Lift the left leg level with the hip and open the left arm up.', 'Gaze softly and breathe for 3 to 5 breaths. Lower slowly and switch.'],
    note: 'Practise beside a wall if your balance feels unsteady.'
  },
  goddess: {
    name: 'Utkaṭa Koṇāsana', en: 'Goddess Pose', front: true, e: ['high'],
    m: ['doubting', 'angry', 'frustrated', 'excited', 'unmotivated'],
    frames: [
      { p: FR({}), cap: 'Stand tall.' },
      { p: FR({ a1u: 0, a1f: 90, a2u: 180, a2f: 90, l1t: -25, l1s: -90, l2t: 205, l2s: 270 }), cap: 'Step wide, sink into the legs and bend the elbows up.' }
    ],
    steps: ['Step the feet wide and turn the toes out.', 'Bend the knees over the ankles and raise the arms like a cactus.', 'Hold for 5 breaths, feeling strong and rooted.'],
    note: 'Narrow the stance if the knees feel stressed.'
  },
  star: {
    name: 'Utthita Tāḍāsana', en: 'Star Pose', front: true, e: ['high'],
    m: ['joyful', 'excited', 'grateful', 'lonely', 'doubting'],
    frames: [
      { p: FR({}), cap: 'Stand tall.' },
      { p: FR({ a1u: 50, a1f: 50, a2u: 130, a2f: 130, l1t: -65, l1s: -65, l2t: 245, l2s: 245 }), cap: 'Step the feet wide and open the arms into a star.' }
    ],
    steps: ['Stand tall and step the feet wide.', 'Raise the arms into a wide V and open the chest.', 'Smile, breathe in and enjoy taking up space. Hold for 5 breaths.'],
    note: 'Bend the knees slightly if the stance feels too wide.'
  },
  sidebend: {
    name: 'Standing Side Bend', en: 'Ardha Cakrāsana', front: true, e: ['mid'],
    m: ['restless', 'frustrated', 'scattered', 'tired', 'joyful'],
    frames: [
      { p: FR({}), cap: 'Stand tall.' },
      { p: FR({ t1: 80, t2: 55, hd: 50, a1u: 80, a1f: 80, a2u: 60, a2f: 60 }), cap: 'Reach up and arc gently to one side.' }
    ],
    steps: ['Stand with the feet together and the arms overhead, palms joined.', 'Exhale and bend slowly to the right, keeping both hips level.', 'Breathe into the left side of the ribs, then switch sides.'],
    note: 'Keep the movement small if you feel any strain in the lower back.'
  },
  backbend: {
    name: 'Standing Backbend', en: 'Anuvittāsana', anchor: 'an1', e: ['mid', 'high'],
    m: ['sad', 'unmotivated', 'joyful', 'doubting', 'excited'],
    frames: [
      { p: F({}), cap: 'Stand tall.' },
      { p: F({ t1: 100, t2: 130, hd: 150, a1u: 145, a1f: 145, a2u: 147, a2f: 147, l1t: -100, l1s: -100, l2t: -100, l2s: -100 }), cap: 'Reach the arms up and back, press the hips forward and arch.' }
    ],
    steps: ['Stand with the feet hip-width apart and reach the arms overhead.', 'Press the hips forward and lift the chest as you arch back gently.', 'Breathe for 3 breaths, then rise slowly. Keep the hands on the lower back if that feels safer.'],
    note: 'Keep the neck long and the arch small if you feel dizzy.'
  },
  dandasana: {
    name: 'Daṇḍāsana', en: 'Staff Pose', e: ['low', 'mid'],
    m: ['scattered', 'peaceful', 'restless', 'anxious'],
    frames: [
      { p: F(Object.assign({}, SEATED, { t1: 75, t2: 80, hd: 80 })), cap: 'Sit with the legs forward, shoulders slumped.' },
      { p: F(SEATED), cap: 'Lengthen the spine, press the palms down and lift the chest.' }
    ],
    steps: ['Sit with the legs straight, feet flexed and the hands beside the hips.', 'Press the palms down and lengthen the spine upward.', 'Breathe evenly and hold for 5 to 10 breaths.'],
    note: 'Sit on a folded blanket and bend the knees if the back rounds.'
  },
  vira3: {
    name: 'Vīrabhadrāsana III', en: 'Warrior III', anchor: 'an1', e: ['high'],
    m: ['scattered', 'doubting', 'excited', 'restless', 'unmotivated'],
    frames: [
      { p: F({}), cap: 'Stand tall and fix your gaze on one spot.' },
      { p: F({ t1: 0, t2: 0, hd: 5, a1u: 0, a1f: 0, a2u: 2, a2f: 2, l1t: -90, l1s: -90, l2t: -180, l2s: -180, l2f: 90 }), cap: 'Hinge forward and lift the back leg into one long line.' }
    ],
    steps: ['Stand on the left foot with the arms forward.', 'Hinge forward and lift the right leg until the body is one line.', 'Keep the hips level and hold for 3 to 5 breaths. Switch sides.'],
    note: 'Rest the hands on a wall or chair if balance feels shaky.'
  },
  baddha: {
    name: 'Baddha Koṇāsana', en: 'Bound Angle Pose', front: true, e: ['low'],
    m: ['anxious', 'sad', 'lonely', 'grieving', 'peaceful', 'tired'],
    frames: [
      { p: FR({ l1t: -15, l1s: 177, l1f: 270, l2t: 195, l2s: 3, l2f: 270, a1u: -60, a1f: -44, a2u: 240, a2f: 224 }), cap: 'Sit tall with the soles of the feet together.' },
      { p: FR({ l1t: -15, l1s: 177, l1f: 270, l2t: 195, l2s: 3, l2f: 270, a1u: -96, a1f: -92, a2u: 276, a2f: 272 }), cap: 'Hold the feet and let the knees drop open.' }
    ],
    steps: ['Sit with the soles of the feet together and the knees falling open.', 'Hold the feet or ankles and lengthen the spine.', 'Breathe slowly for 1 to 3 minutes.'],
    note: 'Sit on a folded blanket and support the knees with cushions if they float high.'
  }
};
