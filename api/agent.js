const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const styleLabels = {
  culture: "Culture & local life",
  nature: "Nature & scenery",
  food: "Food & cafe hopping",
  slow: "Slow travel & relaxation",
};

const budgetMultipliers = {
  budget: 0.85,
  mid: 1,
  comfort: 1.35,
};

const destinations = [
  {
    name: "Nan",
    region: "Northern Thailand",
    persona: "heritage mountains",
    summary: "A calm northern province known for temples, mountain roads, art, and slow local life.",
    bestMonths: ["Nov", "Dec", "Jan"],
    tags: ["mountain", "heritage", "temple", "slow", "scenic"],
    alternatives: ["Phrae", "Uthai Thani"],
    budgetRange: {
      budget: "$35",
      mid: "$55",
      comfort: "$82",
    },
    monthlyCrowd: [34, 32, 31, 29, 26, 24, 28, 30, 36, 52, 72, 76],
    styleBoost: {
      culture: 10,
      nature: 8,
      food: 4,
      slow: 7,
    },
    reasons: {
      high: ["cool season", "popular mountain escape", "strong photo spots"],
      medium: ["pleasant weather", "regional holiday traffic"],
      low: ["off-peak month", "quieter local pace"],
    },
    transport: [
      { mode: "Flight", detail: "Short domestic flight from Bangkok, then taxi into town." },
      { mode: "Bus", detail: "Overnight coach works well for budget travelers." },
      { mode: "Private car", detail: "Best for mountain loops and rural viewpoints." },
    ],
    activities: {
      culture: [
        { title: "Temple walk", detail: "Visit Wat Phumin and nearby heritage streets at an easy pace." },
        { title: "Local art stop", detail: "See mural culture, craft shops, and riverside cafes." },
        { title: "Night market", detail: "Try local snacks and handmade textiles." },
      ],
      nature: [
        { title: "Doi Samer Dao", detail: "Watch sunrise or stargaze if road conditions are good." },
        { title: "Mountain drive", detail: "Take a scenic route through quiet villages and rice valleys." },
        { title: "River viewpoint", detail: "Stop for slow photo breaks and easy walks." },
      ],
      food: [
        { title: "Northern breakfast", detail: "Start with local coffee and regional dishes." },
        { title: "Cafe loop", detail: "Mix heritage cafes with riverside dessert spots." },
        { title: "Street dinner", detail: "Choose simple Thai dishes in the town center." },
      ],
      slow: [
        { title: "Old town stay", detail: "Book a small guesthouse and explore on foot." },
        { title: "Riverside afternoon", detail: "Relax with coffee and easy cycling." },
        { title: "Craft shopping", detail: "Pick up low-pressure souvenirs from local makers." },
      ],
    },
  },
  {
    name: "Phrae",
    region: "Northern Thailand",
    persona: "wooden old town",
    summary: "A softer, less visited alternative with teak houses, local charm, and gentle culture.",
    bestMonths: ["Nov", "Dec", "Jan"],
    tags: ["heritage", "old-town", "temple", "slow", "local-life"],
    alternatives: ["Nan", "Uthai Thani"],
    budgetRange: {
      budget: "$32",
      mid: "$48",
      comfort: "$75",
    },
    monthlyCrowd: [26, 24, 25, 23, 21, 20, 22, 24, 28, 38, 48, 50],
    styleBoost: {
      culture: 11,
      nature: 6,
      food: 4,
      slow: 8,
    },
    reasons: {
      high: ["festival timing", "winter escape from larger cities"],
      medium: ["comfortable season", "domestic long weekend interest"],
      low: ["less famous destination", "steady local atmosphere"],
    },
    transport: [
      { mode: "Flight", detail: "Regional flight options are limited, so plan ahead." },
      { mode: "Bus", detail: "Good value overnight buses from Bangkok." },
      { mode: "Train + road", detail: "Pair nearby train access with a short road transfer." },
    ],
    activities: {
      culture: [
        { title: "Old teak houses", detail: "Walk through heritage neighborhoods with minimal rush." },
        { title: "Local museum stop", detail: "Get context on northern trade and local life." },
        { title: "Temple circuit", detail: "Combine calm temples with neighborhood coffee stops." },
      ],
      nature: [
        { title: "Soft countryside ride", detail: "Easy road trip through rice fields and villages." },
        { title: "Hill viewpoint", detail: "Short scenic detours rather than hard trekking." },
        { title: "Morning river walk", detail: "Quiet start with photo-friendly light." },
      ],
      food: [
        { title: "Family-run lunch", detail: "Try approachable local dishes in small restaurants." },
        { title: "Dessert cafe", detail: "Slow afternoon in a locally designed cafe." },
        { title: "Evening market", detail: "Sample snacks without large tourist crowds." },
      ],
      slow: [
        { title: "Bicycle old town", detail: "Short distances make this city comfortable for slow travel." },
        { title: "Tea and reading", detail: "Ideal for travelers who want calm downtime." },
        { title: "Craft browsing", detail: "Browse handmade goods and textiles at a relaxed pace." },
      ],
    },
  },
  {
    name: "Loei",
    region: "Northeastern Thailand",
    persona: "cool-season mountains",
    summary: "A scenic province with winter views, soft adventure, and a strong mountain identity.",
    bestMonths: ["Nov", "Dec", "Jan"],
    tags: ["mountain", "nature", "scenic", "cool-season", "slow"],
    alternatives: ["Nakhon Phanom", "Nan"],
    budgetRange: {
      budget: "$36",
      mid: "$58",
      comfort: "$88",
    },
    monthlyCrowd: [40, 35, 30, 28, 22, 20, 21, 23, 29, 43, 70, 74],
    styleBoost: {
      culture: 5,
      nature: 12,
      food: 3,
      slow: 7,
    },
    reasons: {
      high: ["winter viewpoints", "mountain season", "weekend road trips"],
      medium: ["good climate", "regional travel demand"],
      low: ["wet season softness", "fewer peak-season photo trips"],
    },
    transport: [
      { mode: "Flight", detail: "Limited domestic flights, useful when available." },
      { mode: "Bus", detail: "Direct overnight buses from Bangkok are common." },
      { mode: "Private car", detail: "Best for national park stops and viewpoints." },
    ],
    activities: {
      culture: [
        { title: "Local town market", detail: "See northeastern daily life and simple local dishes." },
        { title: "Riverside stop", detail: "Pair a scenic break with local snacks." },
        { title: "Festival timing", detail: "If dates align, local events add color without beach-level crowds." },
      ],
      nature: [
        { title: "Phu Ruea viewpoints", detail: "Chase cool air, mountain panoramas, and short walks." },
        { title: "Sunrise route", detail: "Leave early to beat the busiest photo windows." },
        { title: "National park day", detail: "Combine nature stops with café breaks." },
      ],
      food: [
        { title: "Isan lunch", detail: "Try grilled meats, salads, and sticky rice in casual spots." },
        { title: "Mountain cafe", detail: "Easy scenic cafes work well for midday breaks." },
        { title: "Town dinner", detail: "Relaxed evening meal with low tourist pressure." },
      ],
      slow: [
        { title: "Cool weather hideaway", detail: "Book a simple mountain stay and stay flexible." },
        { title: "Scenic coffee route", detail: "Move slowly between viewpoints and cafes." },
        { title: "Short walks", detail: "Keep the trip light and restorative rather than busy." },
      ],
    },
  },
  {
    name: "Nakhon Phanom",
    region: "Northeastern Thailand",
    persona: "mekong riverside",
    summary: "A relaxed Mekong city with river promenades, Vietnamese-Thai food, and cross-border atmosphere.",
    bestMonths: ["Nov", "Dec", "Jan", "Feb"],
    tags: ["riverside", "walkable", "food", "slow", "culture"],
    alternatives: ["Uthai Thani", "Phrae"],
    budgetRange: {
      budget: "$30",
      mid: "$46",
      comfort: "$72",
    },
    monthlyCrowd: [25, 23, 22, 24, 26, 27, 29, 30, 32, 39, 52, 55],
    styleBoost: {
      culture: 9,
      nature: 5,
      food: 8,
      slow: 10,
    },
    reasons: {
      high: ["cool riverfront season", "domestic festival travel"],
      medium: ["pleasant evenings", "steady heritage interest"],
      low: ["less known internationally", "strong local rhythm"],
    },
    transport: [
      { mode: "Flight", detail: "Domestic flight from Bangkok, then a short transfer into the city." },
      { mode: "Bus", detail: "Budget-friendly overnight option." },
      { mode: "Car", detail: "Useful if combining nearby Mekong provinces." },
    ],
    activities: {
      culture: [
        { title: "River promenade", detail: "Walk the Mekong in the early evening." },
        { title: "Temple and heritage route", detail: "Mix spiritual landmarks with civic history." },
        { title: "Cross-cultural quarter", detail: "Notice Lao and Vietnamese influences in town life." },
      ],
      nature: [
        { title: "Mekong sunrise", detail: "Very easy nature experience with no complex logistics." },
        { title: "Riverside cycling", detail: "Flat routes suit most visitors." },
        { title: "Soft day trip", detail: "Add a nearby scenic stop without a rushed schedule." },
      ],
      food: [
        { title: "Vietnamese breakfast", detail: "One of the best casual food angles in the province." },
        { title: "Coffee by the river", detail: "Great for foreigners seeking an easy base." },
        { title: "Night market bites", detail: "Approachable local dining at modest prices." },
      ],
      slow: [
        { title: "Riverfront hotel stay", detail: "Comfortable and easy for first-time Thailand visitors." },
        { title: "Sunset downtime", detail: "A good pick if you want fewer checklists." },
        { title: "Walkable center", detail: "No pressure to move quickly between sights." },
      ],
    },
  },
  {
    name: "Trat",
    region: "Eastern Thailand",
    persona: "quiet coast gateway",
    summary: "A coastal province that can be used as a gentler base for island and seaside travel.",
    bestMonths: ["Dec", "Jan", "Feb", "Mar"],
    tags: ["coast", "island-gateway", "nature", "slow", "seafood"],
    alternatives: ["Ranong", "Chanthaburi"],
    budgetRange: {
      budget: "$38",
      mid: "$60",
      comfort: "$96",
    },
    monthlyCrowd: [58, 55, 52, 46, 38, 32, 30, 31, 35, 44, 62, 72],
    styleBoost: {
      culture: 4,
      nature: 10,
      food: 5,
      slow: 11,
    },
    reasons: {
      high: ["dry-season coast", "island access", "holiday demand"],
      medium: ["solid beach weather", "weekend seaside traffic"],
      low: ["rainy season softness", "fewer international beach plans"],
    },
    transport: [
      { mode: "Bus + ferry", detail: "Common budget route from Bangkok for coastal travel." },
      { mode: "Private transfer", detail: "Most comfortable option for direct movement." },
      { mode: "Domestic hop", detail: "Limited air connectivity depending on the exact route." },
    ],
    activities: {
      culture: [
        { title: "Old town stop", detail: "Mix small-town life with seafood dining." },
        { title: "Local market", detail: "Best for easy cultural contact and snacks." },
        { title: "Fisherman vibe", detail: "Observe working waterfront life instead of resort-only travel." },
      ],
      nature: [
        { title: "Coastal day", detail: "Soft beach time or island gateway plan." },
        { title: "Mangrove route", detail: "Add a low-intensity nature stop inland." },
        { title: "Boat outing", detail: "Good for travelers wanting light adventure." },
      ],
      food: [
        { title: "Seafood lunch", detail: "Fresh seafood is the easiest local highlight." },
        { title: "Waterfront cafe", detail: "Pair food with relaxed views." },
        { title: "Night market", detail: "Simple evening grazing works well here." },
      ],
      slow: [
        { title: "Two-slow-day stay", detail: "Base yourself and avoid over-scheduling." },
        { title: "Easy coast rhythm", detail: "Best for recovery days after Bangkok." },
        { title: "Sunset dinner", detail: "Keep evenings simple and scenic." },
      ],
    },
  },
  {
    name: "Chanthaburi",
    region: "Eastern Thailand",
    persona: "riverside food town",
    summary: "A colorful eastern city with food, riverside heritage, and easier local exploration.",
    bestMonths: ["Dec", "Jan", "Feb", "Jun"],
    tags: ["food", "riverside", "heritage", "slow", "city-break"],
    alternatives: ["Trat", "Uthai Thani"],
    budgetRange: {
      budget: "$34",
      mid: "$52",
      comfort: "$80",
    },
    monthlyCrowd: [42, 39, 38, 36, 33, 41, 35, 33, 34, 38, 44, 48],
    styleBoost: {
      culture: 8,
      nature: 7,
      food: 11,
      slow: 8,
    },
    reasons: {
      high: ["fruit season", "food interest", "easy road access"],
      medium: ["balanced city break", "weekend demand from Bangkok"],
      low: ["less resort pressure", "more spread-out visitors"],
    },
    transport: [
      { mode: "Bus", detail: "Straightforward road trip or direct bus from Bangkok." },
      { mode: "Private car", detail: "Most flexible if you want nearby coast and countryside." },
      { mode: "Van", detail: "A practical mid-budget option for independent travelers." },
    ],
    activities: {
      culture: [
        { title: "Waterfront quarter", detail: "Walk historic streets and the cathedral area." },
        { title: "Local craft stop", detail: "Good for browsing with less stress than larger cities." },
        { title: "Community market", detail: "See regional products and urban local life." },
      ],
      nature: [
        { title: "Short waterfall trip", detail: "Add a simple green stop without losing city comfort." },
        { title: "Countryside fruit route", detail: "Especially interesting during the right season." },
        { title: "Riverside evening", detail: "A very accessible outdoor experience." },
      ],
      food: [
        { title: "Street food loop", detail: "Strong destination for snacks, noodles, and local sweets." },
        { title: "Cafe + river break", detail: "Easy urban pace for first-time visitors." },
        { title: "Seafood dinner", detail: "Regional seafood is widely available." },
      ],
      slow: [
        { title: "One-neighborhood afternoon", detail: "Stay local and avoid over-planning." },
        { title: "Coffee and market day", detail: "Best for travelers who want comfort and low stress." },
        { title: "Riverside hotel", detail: "Good urban base with less hassle." },
      ],
    },
  },
  {
    name: "Ranong",
    region: "Southern Thailand",
    persona: "rainy green escape",
    summary: "A peaceful southern province with hot springs, islands, and a softer travel scene than major beach hubs.",
    bestMonths: ["Jan", "Feb", "Mar"],
    tags: ["coast", "green", "wellness", "slow", "island-gateway"],
    alternatives: ["Trat", "Nakhon Phanom"],
    budgetRange: {
      budget: "$37",
      mid: "$57",
      comfort: "$90",
    },
    monthlyCrowd: [40, 39, 37, 34, 30, 28, 24, 23, 25, 29, 34, 38],
    styleBoost: {
      culture: 3,
      nature: 10,
      food: 5,
      slow: 11,
    },
    reasons: {
      high: ["good sea access", "comfortable south season"],
      medium: ["balanced shoulder travel", "nature appeal"],
      low: ["heavier rain patterns", "lower mainstream demand"],
    },
    transport: [
      { mode: "Flight", detail: "Shortest route from Bangkok when schedules align." },
      { mode: "Bus", detail: "Cheaper but longer for adventurous budget travelers." },
      { mode: "Boat transfer", detail: "Needed if you continue toward island stays." },
    ],
    activities: {
      culture: [
        { title: "Local market walk", detail: "Taste southern flavors without resort pricing." },
        { title: "Town heritage stop", detail: "Small-scale but easy to understand." },
        { title: "Border atmosphere", detail: "Notice the region's unique trading identity." },
      ],
      nature: [
        { title: "Hot springs", detail: "Easy nature-meets-wellness stop." },
        { title: "Island day", detail: "Best when sea conditions are friendly." },
        { title: "Green scenery drive", detail: "Ranong shines when you keep a flexible plan." },
      ],
      food: [
        { title: "Southern breakfast", detail: "Strong spices and local coffee for a memorable start." },
        { title: "Seafood lunch", detail: "Regional seafood is a practical highlight." },
        { title: "Night market", detail: "Casual setting for sampling several dishes." },
      ],
      slow: [
        { title: "Spa-style pacing", detail: "Excellent for travelers who want rest more than checklists." },
        { title: "Rain-friendly cafes", detail: "The city works well even when the weather turns soft." },
        { title: "Two-base trip", detail: "Town stay plus a light island extension." },
      ],
    },
  },
  {
    name: "Uthai Thani",
    region: "Central Thailand",
    persona: "slow river town",
    summary: "A very gentle central province with temple views, riverside calm, and low tourist pressure.",
    bestMonths: ["Nov", "Dec", "Jan", "Feb"],
    tags: ["riverside", "slow", "culture", "temple", "local-life"],
    alternatives: ["Phrae", "Nakhon Phanom"],
    budgetRange: {
      budget: "$28",
      mid: "$44",
      comfort: "$68",
    },
    monthlyCrowd: [20, 19, 18, 18, 18, 19, 20, 21, 22, 24, 30, 34],
    styleBoost: {
      culture: 8,
      nature: 6,
      food: 5,
      slow: 12,
    },
    reasons: {
      high: ["regional event timing", "winter weekend escapes"],
      medium: ["pleasant weather", "small but growing curiosity"],
      low: ["still under the radar", "very light tourist density"],
    },
    transport: [
      { mode: "Train + taxi", detail: "Useful for visitors who like simple overland travel." },
      { mode: "Private car", detail: "Most convenient from Bangkok." },
      { mode: "Van", detail: "Low-cost route for local-style travel." },
    ],
    activities: {
      culture: [
        { title: "Temple hill stop", detail: "A landmark with panoramic town views." },
        { title: "Local market visit", detail: "See authentic daily life with very few tourists." },
        { title: "Riverside evening", detail: "Easy walk with a calm local atmosphere." },
      ],
      nature: [
        { title: "Soft countryside detour", detail: "Simple drives and relaxed viewpoints." },
        { title: "River photography", detail: "Best for slow mornings and sunset light." },
        { title: "Park stop", detail: "Keep the nature plan easy and compact." },
      ],
      food: [
        { title: "Traditional lunch", detail: "Low-cost local restaurants are part of the charm." },
        { title: "Market snacks", detail: "Good for curious travelers without a strict plan." },
        { title: "Quiet dinner", detail: "Comfortable town dining with no rush." },
      ],
      slow: [
        { title: "Do less, enjoy more", detail: "This destination is built for soft pacing." },
        { title: "Riverside stay", detail: "Ideal for couples or solo travelers needing calm." },
        { title: "Short reset trip", detail: "A useful alternative to busier cultural hubs." },
      ],
    },
  },
];

function findDestination(name) {
  return destinations.find(
    (destination) => destination.name.toLowerCase() === String(name || "").trim().toLowerCase()
  );
}

function getCrowdLabel(score) {
  if (score >= 70) return "Busy";
  if (score >= 45) return "Moderate";
  return "Quiet";
}

function getReasonSet(score, destination) {
  if (score >= 70) return destination.reasons.high;
  if (score >= 45) return destination.reasons.medium;
  return destination.reasons.low;
}

function buildTransport(origin, destination) {
  return destination.transport.map((option) => ({
    ...option,
    detail: `From ${origin}: ${option.detail}`,
  }));
}

function sanitizeOrigin(value) {
  return (
    String(value || "Bangkok")
      .replace(/[<>]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 60) || "Bangkok"
  );
}

function normalizeDestinationData() {
  destinations.forEach((destination) => {
    Object.values(destination.activities).forEach((activities) => {
      activities.forEach((activity) => {
        if (activity.detail.includes("caf")) {
          activity.detail = activity.detail.replace(/caf\S*\sbreaks/, "cafe breaks");
        }
      });
    });
  });
}

function estimateCost(destination, budget) {
  const multiplier = budgetMultipliers[budget] || 1;
  const baseMid = Number(destination.budgetRange.mid.replace("$", ""));
  const estimate = Math.round(baseMid * multiplier * 2.1);
  const low = Math.round(estimate * 0.88);
  const high = Math.round(estimate * 1.15);

  return {
    estimate: `$${low}-${high} total for 2 days`,
    perDay: `$${Math.round(estimate / 2)} / day`,
  };
}

function buildItinerary(destination, style) {
  const picks = destination.activities[style] || destination.activities.slow;
  return [
    { slot: "Day 1 morning", plan: `Arrive and settle in, then start with ${picks[0].detail}` },
    { slot: "Day 1 afternoon", plan: `${picks[1].detail} Keep travel distances short for a relaxed first day.` },
    { slot: "Day 1 evening", plan: `${picks[2].detail} Finish with an easy local dinner.` },
    { slot: "Day 2 morning", plan: `Enjoy a slow breakfast, revisit your favorite area, and leave buffer time for photos or coffee.` },
  ];
}

function getBudgetAnchor(destination) {
  return Number(destination.budgetRange.mid.replace("$", ""));
}

function buildSimilarityDetails(source, candidate, style) {
  const sharedTags = source.tags.filter((tag) => candidate.tags.includes(tag));
  let score = sharedTags.length * 16;

  if (source.region === candidate.region) {
    score += 10;
  }

  if ((candidate.styleBoost[style] || 0) >= 8) {
    score += 9;
  }

  const budgetGap = Math.abs(getBudgetAnchor(source) - getBudgetAnchor(candidate));
  score += Math.max(0, 10 - budgetGap / 2);

  if (source.alternatives.includes(candidate.name)) {
    score += 8;
  }

  return {
    score,
    sharedTags,
  };
}

function humanizeTags(tags) {
  const labels = {
    mountain: "mountain scenery",
    heritage: "heritage atmosphere",
    temple: "temple culture",
    slow: "slow-travel pacing",
    scenic: "photo-friendly scenery",
    "old-town": "old-town charm",
    "local-life": "local daily life",
    nature: "nature access",
    "cool-season": "cool-season appeal",
    riverside: "riverside feel",
    walkable: "walkable center",
    food: "food focus",
    culture: "cultural stops",
    coast: "coastal access",
    "island-gateway": "island gateway vibes",
    seafood: "seafood options",
    "city-break": "easy city-break energy",
    green: "lush scenery",
    wellness: "wellness-style downtime",
  };

  return tags.map((tag) => labels[tag] || tag);
}

function chooseAlternative(destination, month, style) {
  const candidates = destinations
    .filter((candidate) => candidate.name !== destination.name)
    .filter(Boolean)
    .map((candidate) => {
      const crowdScore = candidate.monthlyCrowd[month - 1] + (candidate.styleBoost[style] || 0);
      const similarity = buildSimilarityDetails(destination, candidate, style);
      const score = similarity.score - crowdScore * 0.55;
      return {
        candidate,
        score,
        crowdScore,
        similarity,
      };
    })
    .sort((left, right) => right.score - left.score);

  if (!candidates.length) {
    return null;
  }

  const { candidate, crowdScore, similarity } = candidates[0];
  const sharedLabels = humanizeTags(similarity.sharedTags).slice(0, 2);
  const matchReason = sharedLabels.length
    ? `Shares ${sharedLabels.join(" and ")}`
    : "Matches the same travel mood";

  return {
    name: candidate.name,
    persona: candidate.persona,
    score: crowdScore,
    why: `${candidate.name} is usually calmer in ${monthNames[month - 1]}`,
    matchReason,
  };
}

async function buildAiSummary(payload) {
  const token = process.env.HF_API_TOKEN;
  if (!token) {
    return null;
  }

  const response = await fetch("https://router.huggingface.co/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "openai/gpt-oss-20b",
      messages: [
        {
          role: "system",
          content:
            "You are a warm travel assistant for international visitors in Thailand. Write concise, practical English. Avoid marketing fluff. Keep it under 90 words.",
        },
        {
          role: "user",
          content:
            `Destination: ${payload.destination}. Month: ${payload.monthName}. ` +
            `Crowd score: ${payload.crowdScore} (${payload.crowdLabel}). ` +
            `Travel style: ${payload.styleLabel}. Reasons: ${payload.reasons.join(", ")}. ` +
            `Alternative: ${payload.alternative ? payload.alternative.name : "none"}. ` +
            `Cost: ${payload.cost.estimate}. ` +
            "Write a short recommendation for a first-time foreign traveler.",
        },
      ],
      temperature: 0.7,
      max_tokens: 160,
    }),
  });

  if (!response.ok) {
    return null;
  }

  const data = await response.json();
  return data?.choices?.[0]?.message?.content?.trim() || null;
}

function buildFallbackSummary(payload) {
  if (payload.crowdScore >= 70 && payload.alternative) {
    return `${payload.destination} is likely to feel busy in ${payload.monthName}, especially for ${payload.styleLabel.toLowerCase()} travelers. If you prefer a smoother experience, ${payload.alternative.name} offers a similar mood with less pressure on transport, viewpoints, and popular photo spots.`;
  }

  if (payload.crowdScore >= 45) {
    return `${payload.destination} should feel manageable in ${payload.monthName}, but expect some activity around its best-known areas. Plan early starts and keep one flexible backup stop if you want a calmer day.`;
  }

  return `${payload.destination} looks like a comfortable choice in ${payload.monthName}. It should suit travelers who want a more local, less crowded version of Thailand without giving up memorable food, scenery, or culture.`;
}

function sanitizeCatalogItem(destination) {
  return {
    name: destination.name,
    region: destination.region,
    persona: destination.persona,
    summary: destination.summary,
    bestMonths: destination.bestMonths,
    budgetRange: destination.budgetRange,
  };
}

async function createRecommendation(body) {
  const destination = findDestination(body.destination) || destinations[0];
  const month = Math.max(1, Math.min(12, Number(body.month) || 11));
  const style = styleLabels[body.style] ? body.style : "culture";
  const origin = sanitizeOrigin(body.origin);
  const budget = budgetMultipliers[body.budget] ? body.budget : "mid";

  const crowdScore = Math.min(100, destination.monthlyCrowd[month - 1] + (destination.styleBoost[style] || 0));
  const crowdLabel = getCrowdLabel(crowdScore);
  const reasons = getReasonSet(crowdScore, destination);
  const alternative = crowdScore >= 60 ? chooseAlternative(destination, month, style) : null;
  const cost = estimateCost(destination, budget);

  const payload = {
    destination: destination.name,
    destinationPersona: destination.persona,
    monthName: monthNames[month - 1],
    crowdScore,
    crowdLabel,
    styleLabel: styleLabels[style],
    reasons,
    alternative,
    cost,
  };

  const summary = (await buildAiSummary(payload)) || buildFallbackSummary(payload);

  return {
    ...payload,
    summary,
    transport: buildTransport(origin, destination),
    activities: destination.activities[style] || destination.activities.slow,
    itinerary: buildItinerary(destination, style),
  };
}

normalizeDestinationData();

module.exports = async function handler(req, res) {
  if (req.method === "GET" && req.query.catalog === "1") {
    res.status(200).json({
      destinations: destinations.map(sanitizeCatalogItem),
    });
    return;
  }

  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  try {
    const recommendation = await createRecommendation(req.body || {});
    res.status(200).json(recommendation);
  } catch (error) {
    res.status(500).json({
      error: "Unable to generate recommendation",
      detail: error.message,
    });
  }
};
