export type Chapter = {
  number: number;
  title: string;
  stop: string;
  altitude: string;
  paragraphs: string[];
  quote?: string;
};

export const journeyTeaser = "We called ourselves Udaan, which means 'flight.' In November 2014 we gave ourselves eight or nine days to be airborne, and the Himalayas were where we wanted to land.";
export const routeIntro = "Somewhere in that climb, a song began among us.";
export const routeStopLines = [
  "At Kalka, our pre-booked toy train was waiting, narrow-gauge and unhurried, like something out of a storybook.",
  "Shimla welcomed us with lights scattered across the hillsides like fallen stars.",
  "By eight in the evening we reached Sangla, wrapped in a cold we had never known.",
  "In the morning we continued through the Himalayas to Chitkul, the most beautiful place I had ever visited.",
  "But when we reached Kalpa, every dizzy mile was forgiven.",
  "The next day we set out for Sarahan and reached it by night.",
  "We reached Shimla late in the evening and celebrated with a grand dinner and drinks.",
  "The next morning we visited a few nearby temples one last time, then set off for Kalka to catch the train to Howrah.",
] as const;

export const chapters: Chapter[] = [
  {
    number: 1,
    title: "Seven dreamers, one train.",
    stop: "Howrah to Kalka (Kalka Mail)",
    altitude: "",
    paragraphs: [
      "There were seven of us: Kush, Bicky, Sagor, Tota, Nantu, Labh and me. We called ourselves Udaan, which means 'flight.' In November 2014 we gave ourselves eight or nine days to be airborne, and the Himalayas were where we wanted to land.",
      "The Kalka Mail pulled out of Howrah with seven restless hearts aboard. Somewhere between the sleepless chatter, the rattle of the tracks and endless cups of railway chai, the plains of Bengal slid away behind us. By the time Kalka appeared, the air had already turned crisp and clean, as if the mountains were sending a message ahead.",
    ],
  },
  {
    number: 2,
    title: "The little train that climbs the sky.",
    stop: "Kalka to Shimla (toy train)",
    altitude: "656 m → 2,205 m",
    paragraphs: [
      "At Kalka, our pre-booked toy train was waiting, narrow-gauge and unhurried, like something out of a storybook. It chugged out of the station and began its slow spiral into the hills. Every few minutes the world rearranged itself: dark tunnels, then sudden light, then pine forests leaning over the track, then valleys opening wide beneath us.",
      "We got down at every small station, and each one looked like a postcard someone had forgotten to mail. We took photographs there, with chai in our hands and cameras clicking without pause. At one of those stations we ate chole bhature, hot and glistening, in the cold mountain air. I still believe no meal has tasted quite like that one.",
      "As the altitude rose, the scenery changed with it. The green thickened into deodar and pine, the air thinned and sharpened, and the sunlight turned softer and more golden. Somewhere in that climb, a song began among us. It was an old favourite, hummed first by one, then joined by another, until all seven voices were carrying it up the mountain.",
    ],
  },
  {
    number: 3,
    title: "Shimla: evening on the Ridge.",
    stop: "Shimla",
    altitude: "2,205 m",
    paragraphs: [
      "Shimla welcomed us with lights scattered across the hillsides like fallen stars. We booked a hotel, ate lunch and rested our tired legs, then walked out into the afternoon. We wandered the Mall, climbed to the Kali temple and stood outside Christ Church, pale and quiet against the sky. We lingered near the Gaiety Theatre, its old walls full of stories, and photographed everything. Ice cream in the Himalayan cold felt like a small, glorious rebellion.",
      "Before we slept, we booked our SUV for the next morning. The Kinnaur Kailash corridor was calling.",
    ],
  },
  {
    number: 4,
    title: "The road to Sangla.",
    stop: "Sangla",
    altitude: "2,680 m · reached by 8 in the evening",
    paragraphs: [
      "Morning came with Himalayan chill and the promise of the unknown. Our SUV carried us into the deep hills, and the road became a ribbon, sometimes generous, sometimes frightening. It clung to the mountainside with a dizzying drop on one edge. A river kept us company all the way, loud and green-blue and glacier-cold, never leaving our side.",
      "We stopped on the way for parathas, steaming and buttery, wrapped in the smell of woodsmoke. Mountain air makes hunger honest, and we ate like kings.",
      "By eight in the evening we reached Sangla, wrapped in a cold we had never known. And there, in the last light, we saw it for the first time: a snow-capped mountain, close enough to feel real. We just stood and stared. That night we sat together over dinner, chatting, laughing and sharing a little warmth in our glasses, and let the day end gently.",
    ],
  },
  {
    number: 5,
    title: "Chitkul: where the world feels new.",
    stop: "Chitkul",
    altitude: "3,450 m",
    paragraphs: [
      "In the morning we continued through the Himalayas to Chitkul, the most beautiful place I had ever visited. In 2014 it still felt untouched, quiet and pure, a village that seemed to exist at the edge of the world.",
      "Furry dogs padded about like gentle guardians. Small streams rippled through the fields. There was a school with a playground, where the laughter of children mixed with the mountain wind. We met locals who spoke simply and smiled easily. One of them told us about the Ayurvedic hospital, which was a lifeline for the village. There was no other hospital for miles, he explained, and the people relied on it completely.",
      "We ate lunch in a small wooden shack of a restaurant (I've forgotten its name, but never its warmth). We had dim bhaja, torkari and dal, a Bengali meal in the lap of the Himalayas. It tasted of home and of far away at the same time.",
    ],
  },
  {
    number: 6,
    title: "The winding way to Kalpa.",
    stop: "Chitkul to Kalpa",
    altitude: "",
    paragraphs: [
      "Leaving Chitkul, we turned toward Kalpa. The road wound through apple country, past sudden waterfalls and across wide valleys, with the Himalayas rising in layers behind each turn. The constant swaying of the SUV made some of us feel unwell, and we laughed about it later. But when we reached Kalpa, every dizzy mile was forgiven.",
    ],
  },
  {
    number: 7,
    title: "Kalpa: cold, quiet and lovely.",
    stop: "Kalpa and Chini Gram",
    altitude: "2,960 m",
    paragraphs: [
      "The weather in Kalpa was bitterly chilly, the kind of cold that makes you grateful for every blanket. We had our little drinks and dinner, then slept deeply.",
      "In the morning we set out for local sightseeing. We visited the temples nearby, met the children and the villagers, and admired the beautiful women of the hills in their traditional dress. For lunch we went to the nearby market. Then we headed to Chini Gram, quiet and timeless, where the mountains seemed to hold their breath around us.",
    ],
  },
  {
    number: 8,
    title: "Sarahan: ash and blessings.",
    stop: "Sarahan · Bhimakali Temple",
    altitude: "2,313 m",
    paragraphs: [
      "The next day we set out for Sarahan and reached it by night. We stayed in a hotel, and I will always remember that evening for a small, silly mishap: a stray cigarette ash burned a tiny hole in my T-shirt. It is still the souvenir I treasure most.",
      "In the morning we visited the Bhimakali Temple, a place of quiet wonder. Puja was offered, and we bowed together, seven friends with seven wishes.",
    ],
  },
  {
    number: 9,
    title: "Back to Shimla, and back home.",
    stop: "Sarahan to Shimla to Kalka to Howrah",
    altitude: "",
    paragraphs: [
      "We reached Shimla late in the evening and celebrated with a grand dinner and drinks. Then we walked the nearby streets in the glow of the lamps, feeling both content and a little sad. The next morning we visited a few nearby temples one last time, then set off for Kalka to catch the train to Howrah.",
      "The journey ended there, but not the memory.",
    ],
  },
];

export const foodEntries = [
  { name: "Chole bhature", place: "At a small toy train station", description: "hot and glistening, eaten in the cold mountain air." },
  { name: "Parathas", place: "On the road to Sangla", description: "steaming and buttery, wrapped in woodsmoke." },
  { name: "Dim bhaja, torkari and dal", place: "At a wooden shack in Chitkul", description: "a Bengali lunch in the lap of the Himalayas." },
] as const;

export const songPassage = "It started on the toy train, one voice and then another. After that it followed us up every hairpin bend, through the chill of Sangla and down from Chitkul. It was always the same old favourite, and always seven voices.";

export const finalLine = "We were Udaan. And for those few days, we truly flew.";
