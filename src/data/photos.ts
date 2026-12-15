export type Photo = {
  id: string;
  file: string;
  chapter: number;
  caption: string;
  alt: string;
  credit?: string;
  source?: "stock" | "personal";
  width: number;
  height: number;
};

// Replace the suggested filenames with the group's photographs in public/photos/.
export const photos: Photo[] = [
  { id: "01-kalka-mail", file: "01-kalka-mail.jpg", chapter: 1, caption: "The Kalka Mail pulled out of Howrah", alt: "The seven friends aboard the Kalka Mail as it leaves Howrah", width: 1230, height: 923 },
  { id: "01-railway-chai", file: "01-railway-chai.jpg", chapter: 1, caption: "Endless cups of railway chai", alt: "Railway chai during the journey from Howrah", width: 1447, height: 1087 },
  { id: "01-kalka-arrival", file: "01-kalka-arrival.jpg", chapter: 1, caption: "By the time Kalka appeared", alt: "Arrival at Kalka after the train journey from Howrah", width: 1230, height: 923 },
  { id: "02-toy-train-station", file: "02-toy-train-station.jpg", chapter: 2, caption: "The little train that climbs the sky", alt: "The narrow-gauge toy train waiting at Kalka station", width: 1230, height: 923 },
  { id: "02-tunnel-light", file: "02-tunnel-light.jpg", chapter: 2, caption: "Dark tunnels, then sudden light", alt: "The toy train emerging from a dark tunnel in the hills", width: 1230, height: 923 },
  { id: "02-chole-bhature", file: "02-chole-bhature.jpg", chapter: 2, caption: "No meal has tasted quite like that one", alt: "Chole bhature eaten at a small toy train station in the cold", width: 1447, height: 1087 },
  { id: "03-shimla-mall", file: "03-shimla-mall.jpg", chapter: 3, caption: "We wandered the Mall", alt: "The friends walking along the Mall in Shimla", width: 1599, height: 1200 },
  { id: "03-christ-church", file: "03-christ-church.jpg", chapter: 3, caption: "Pale and quiet against the sky", alt: "Christ Church in Shimla against the sky", width: 1599, height: 1200 },
  { id: "03-gaiety-theatre", file: "03-gaiety-theatre.jpg", chapter: 3, caption: "Its old walls full of stories", alt: "The old walls of the Gaiety Theatre in Shimla", width: 1599, height: 1200 },
  { id: "04-road-to-sangla", file: "04-road-to-sangla.jpg", chapter: 4, caption: "The road became a ribbon", alt: "The road winding along the mountainside toward Sangla", width: 1599, height: 1200 },
  { id: "04-river-road", file: "04-river-road.jpg", chapter: 4, caption: "A river kept us company all the way", alt: "The green-blue river beside the road to Sangla", width: 1599, height: 1200 },
  { id: "04-sangla-snow-mountain", file: "04-sangla-snow-mountain.jpg", chapter: 4, caption: "We just stood and stared", alt: "The first snow-capped mountain seen near Sangla", width: 1599, height: 1200 },
  { id: "05-chitkul-village", file: "05-chitkul-village.jpg", chapter: 5, caption: "A village at the edge of the world", alt: "A quiet village in Chitkul surrounded by Himalayan scenery", width: 1599, height: 1200 },
  { id: "05-stream-fields", file: "05-stream-fields.jpg", chapter: 5, caption: "Small streams rippled through the fields", alt: "A small stream running through fields near Chitkul", width: 1599, height: 1200 },
  { id: "05-chitkul-lunch", file: "05-chitkul-lunch.jpg", chapter: 5, caption: "A Bengali meal in the lap of the Himalayas", alt: "Dim bhaja, torkari and dal served at a wooden shack in Chitkul", width: 1599, height: 1200 },
  { id: "06-apple-country", file: "06-apple-country.jpg", chapter: 6, caption: "The road wound through apple country", alt: "The road through apple country from Chitkul toward Kalpa", width: 1599, height: 1200 },
  { id: "06-sudden-waterfall", file: "06-sudden-waterfall.jpg", chapter: 6, caption: "Past sudden waterfalls", alt: "A waterfall beside the winding road to Kalpa", width: 1599, height: 1200 },
  { id: "06-wide-valley", file: "06-wide-valley.jpg", chapter: 6, caption: "The Himalayas rising in layers", alt: "Wide valley and layered Himalayan mountains along the road to Kalpa", width: 1599, height: 1200 },
  { id: "07-kalpa-morning", file: "07-kalpa-morning.jpg", chapter: 7, caption: "Cold, quiet and lovely", alt: "Morning in Kalpa beneath the Himalayan mountains", width: 1599, height: 1200 },
  { id: "07-chini-gram", file: "07-chini-gram.jpg", chapter: 7, caption: "Quiet and timeless", alt: "Chini Gram with the mountains rising behind it", width: 1599, height: 1200 },
  { id: "07-kalpa-visit", file: "07-kalpa-visit.jpg", chapter: 7, caption: "We set out for local sightseeing", alt: "The friends visiting local temples and villages near Kalpa", width: 1599, height: 1200 },
  { id: "08-sarahan-evening", file: "08-sarahan-evening.jpg", chapter: 8, caption: "We reached it by night", alt: "Evening in Sarahan after arriving by night", width: 1599, height: 1200 },
  { id: "08-bhimakali-temple", file: "08-bhimakali-temple.jpg", chapter: 8, caption: "A place of quiet wonder", alt: "Bhimakali Temple in Sarahan", width: 1599, height: 1200 },
  { id: "08-seven-wishes", file: "08-seven-wishes.jpg", chapter: 8, caption: "Seven friends with seven wishes", alt: "The friends visiting Bhimakali Temple together", width: 1599, height: 1200 },
  { id: "09-shimla-lamps", file: "09-shimla-lamps.jpg", chapter: 9, caption: "In the glow of the lamps", alt: "The friends walking in Shimla in the evening lamp glow", width: 1599, height: 1200 },
  { id: "09-last-morning", file: "09-last-morning.jpg", chapter: 9, caption: "One last time", alt: "The friends on their last morning in Shimla", width: 1599, height: 1200 },
  { id: "09-back-home", file: "09-back-home.jpg", chapter: 9, caption: "The journey ended there, but not the memory", alt: "The train journey home from Kalka to Howrah", width: 1599, height: 1200 },
];

export const photoForChapter = (chapter: number): Photo => photos.find((photo) => photo.chapter === chapter) ?? photos[0]!;
