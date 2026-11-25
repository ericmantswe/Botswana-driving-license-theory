export interface Topic {
  id: string;
  title: string;
  lessonNumber: number | string;
  description: string;
  questionCount: number;
  iconName: string;
}

export const TOPICS: Topic[] = [
  {
    "id": "official-exam",
    "title": "Official Final Theory Examination",
    "lessonNumber": "Exam",
    "description": "Comprehensive 75-question examination directly from the official test sheets (Classes B and EB, Book Pages 131\u2013138).",
    "iconName": "GraduationCap",
    "questionCount": 75
  },
  {
    "id": "road-signs",
    "title": "Road Signs & Traffic Facilities",
    "lessonNumber": 7,
    "description": "Danger warning signs, regulatory signs, mandatory directions, informatory signs, and railway level crossings.",
    "iconName": "AlertTriangle",
    "questionCount": 35
  },
  {
    "id": "priority-right-of-way",
    "title": "Right of Way & Priority",
    "lessonNumber": 6,
    "description": "Junction priority, right-before-left rule, traffic light signals, police officer hand signals, and complex intersections.",
    "iconName": "GitMerge",
    "questionCount": 23
  },
  {
    "id": "fitness-to-drive",
    "title": "Fitness to Drive",
    "lessonNumber": 1,
    "description": "Physical capability, fatigue management, alcohol blood levels, medications, narcotics, and emotional readiness.",
    "iconName": "UserCheck",
    "questionCount": 12
  },
  {
    "id": "road-traffic-act",
    "title": "Driver Personality & Traffic Act",
    "lessonNumber": 2,
    "description": "Defensive driving, consideration towards others, reacting to aggressive drivers, and basic rules of the road.",
    "iconName": "Shield",
    "questionCount": 8
  },
  {
    "id": "statutory-regulations",
    "title": "Statutory Regulations & Licensing",
    "lessonNumber": 3,
    "description": "Driver licensing categories, PrDP requirements, learner permits, vehicle registration, and documentation.",
    "iconName": "FileText",
    "questionCount": 9
  },
  {
    "id": "traffic-routes",
    "title": "Traffic Routes: Use, Risks and Importance",
    "lessonNumber": 4,
    "description": "Choosing lanes, motorway and dual carriageway rules, road conditions, dirt tracks, and hazards.",
    "iconName": "MapPin",
    "questionCount": 8
  },
  {
    "id": "speed-and-distance",
    "title": "Speed, Distance & Warning Signals",
    "lessonNumber": 5,
    "description": "Safe following distances, braking distances, centrifugal forces on bends, stopping distance formulas, and horns.",
    "iconName": "Gauge",
    "questionCount": 10
  },
  {
    "id": "road-users",
    "title": "Different Road Users",
    "lessonNumber": 8,
    "description": "Interactions with pedestrians, children, elderly people, cyclists, domestic livestock, and wild game.",
    "iconName": "Users",
    "questionCount": 10
  },
  {
    "id": "driving-manoeuvres",
    "title": "Driving Manoeuvres",
    "lessonNumber": 9,
    "description": "Overtaking rules, lane changing, turning across oncoming traffic, reversing, and U-turns.",
    "iconName": "Compass",
    "questionCount": 10
  },
  {
    "id": "parking-and-towing",
    "title": "Parked Vehicles, Securing & Towing",
    "lessonNumber": 10,
    "description": "Parking prohibitions, securing cars on slopes, warning triangles, breakdown precautions, and towing trailers.",
    "iconName": "Car",
    "questionCount": 8
  },
  {
    "id": "special-situations",
    "title": "Behaviour in Special Situations & Infringements",
    "lessonNumber": 11,
    "description": "Night driving, headlight dazzling, sudden fog, emergency vehicle channels, and demerit points.",
    "iconName": "LifeBuoy",
    "questionCount": 8
  },
  {
    "id": "technical-conditions",
    "title": "Technical Conditions & Loading",
    "lessonNumber": 13,
    "description": "Tyre pressures, braking systems, vehicle lights, towing weight limits, and passenger safety.",
    "iconName": "Wrench",
    "questionCount": 8
  },
  {
    "id": "environmental-driving",
    "title": "Environmentally-Sensitive Driving",
    "lessonNumber": 14,
    "description": "Fuel conservation, emission controls, noise pollution prevention, and eco-friendly driving habits.",
    "iconName": "Leaf",
    "questionCount": 5
  }
];
