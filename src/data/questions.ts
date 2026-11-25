export interface QuestionOption {
  id: "A" | "B" | "C" | "D";
  text: string;
}

export interface Question {
  id: string;
  topicId: string;
  page: number;
  question: string;
  image: string | null;
  options: QuestionOption[];
  correctAnswer: "A" | "B" | "C" | "D";
  explanation: string;
}

export const QUESTIONS: Question[] = [
  {
    "id": "exam-001",
    "topicId": "official-exam",
    "page": 131,
    "question": "What can be the cause for veering off the roadway?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Excessive speed, inattentiveness, distraction, or fatigue"
      },
      {
        "id": "B",
        "text": "Driving on well-paved roads with low traffic"
      },
      {
        "id": "C",
        "text": "Observing the general speed limit"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Veering off the roadway is primarily caused by excessive speed, inattentiveness, distraction, and driver fatigue (Book Page 131, Testsheet Q1 & Page 1)."
  },
  {
    "id": "exam-002",
    "topicId": "official-exam",
    "page": 131,
    "question": "What makes a good driver?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "He treats others like partners, drives calmly and coolly and refrains from showing that he is superior"
      },
      {
        "id": "B",
        "text": "He uses every possibility to overtake, give the slip to others and show his superiority even if his manner of driving involves risks"
      },
      {
        "id": "C",
        "text": "He drives fast in order to show his abilities"
      }
    ],
    "correctAnswer": "A",
    "explanation": "A good driver treats others like partners, drives calmly and coolly, and refrains from showing superiority (Book Page 131, Testsheet Q2 & Page 5)."
  },
  {
    "id": "exam-003",
    "topicId": "official-exam",
    "page": 131,
    "question": "Which documents must you carry as a driver?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Driving licence, vehicle registration book, and insurance certificate"
      },
      {
        "id": "B",
        "text": "Only your personal passport or national identity card"
      },
      {
        "id": "C",
        "text": "A certified birth certificate"
      }
    ],
    "correctAnswer": "A",
    "explanation": "A driver must carry their driving licence, vehicle registration book, and insurance certificate (Book Page 131, Testsheet Q3 & Page 7)."
  },
  {
    "id": "exam-004",
    "topicId": "official-exam",
    "page": 131,
    "question": "Which motor vehicles must, if possible, use the hard shoulder on country roads?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Farm tractors and working machines driving at low speed, invalid carriages (wheel chairs), and donkey carts"
      },
      {
        "id": "B",
        "text": "Passenger cars travelling at 100 km/h"
      },
      {
        "id": "C",
        "text": "Express buses and minibus taxis"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Slow-moving vehicles such as farm tractors, low-speed working machines, wheelchairs, and animal-drawn carts must use the hard shoulder where available (Book Page 131, Testsheet Q4 & Page 9)."
  },
  {
    "id": "exam-005",
    "topicId": "official-exam",
    "page": 131,
    "question": "What must you reckon with in residential areas with little traffic?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Children at play often run onto the roadway and pedestrians and cyclists are frequently inattentive"
      },
      {
        "id": "B",
        "text": "Grown-ups always behave properly in traffic"
      },
      {
        "id": "C",
        "text": "Vehicles always have unconditional right of way"
      }
    ],
    "correctAnswer": "A",
    "explanation": "In quiet residential areas, children often run into the roadway suddenly and pedestrians or cyclists may be inattentive (Book Page 131, Testsheet Q5 & Page 71)."
  },
  {
    "id": "exam-006",
    "topicId": "official-exam",
    "page": 131,
    "question": "What influences the degree of centrifugal force on bends?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "The radius of the bend and the speed of the vehicle"
      },
      {
        "id": "B",
        "text": "The colour and paintwork of the vehicle"
      },
      {
        "id": "C",
        "text": "The type of audio radio installed in the car"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Centrifugal force increases with higher speed (quadratically) and with a smaller bend radius (sharper curves) (Book Page 131, Testsheet Q6 & Page 15)."
  },
  {
    "id": "exam-007",
    "topicId": "official-exam",
    "page": 131,
    "question": "What must be regularly serviced to prevent high fuel consumption and excessive pollutant emission?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Carburettor or fuel-injection system, engine air filter, and ignition system"
      },
      {
        "id": "B",
        "text": "The windscreen wiper blades and rear spoiler"
      },
      {
        "id": "C",
        "text": "The radio antenna and audio speakers"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Regular servicing of the carburettor/injection system, air filter, and ignition system ensures proper combustion and minimizes emissions (Book Page 131, Testsheet Q7 & Page 123)."
  },
  {
    "id": "exam-008",
    "topicId": "official-exam",
    "page": 131,
    "question": "What can cause skidding on bends?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Faulty shock-absorbers and insufficient or uneven tyre pressure"
      },
      {
        "id": "B",
        "text": "Driving with properly inflated tyres at a moderate speed"
      },
      {
        "id": "C",
        "text": "Keeping both hands on the steering wheel"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Worn or faulty shock absorbers and incorrect or uneven tyre pressure reduce grip and cause dangerous skidding on curves (Book Page 131, Testsheet Q8 & Page 113)."
  },
  {
    "id": "exam-009",
    "topicId": "official-exam",
    "page": 131,
    "question": "Why are you required to have a defective exhaust system repaired immediately?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Because parts of the exhaust system can drop on the roadway and because of excessive noise pollution"
      },
      {
        "id": "B",
        "text": "Because the engine oil will immediately turn solid"
      },
      {
        "id": "C",
        "text": "Because headlights will automatically switch off"
      }
    ],
    "correctAnswer": "A",
    "explanation": "A defective exhaust poses a safety hazard if parts fall off onto the roadway and creates unlawful noise pollution (Book Page 131, Testsheet Q9 & Page 123)."
  },
  {
    "id": "exam-010",
    "topicId": "official-exam",
    "page": 131,
    "question": "A faster car overtakes you on a country road and cuts into your lane. How do you react?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "You control your annoyance, remain cool and proceed as if you had not noticed this"
      },
      {
        "id": "B",
        "text": "You sound your horn and flash your headlights to point out to the other driver that he has behaved wrongly"
      },
      {
        "id": "C",
        "text": "You feel challenged and immediately start overtaking him back"
      }
    ],
    "correctAnswer": "A",
    "explanation": "A defensive driver controls irritation, maintains distance calmly, and avoids retaliation or aggressive escalation (Book Page 131, Testsheet Q10 & Page 5)."
  },
  {
    "id": "exam-011",
    "topicId": "official-exam",
    "page": 132,
    "question": "What is important with regard to the official registration plates?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "They must be securely attached at the appropriate places, always easily legible, and the rear plate must be lit up in darkness"
      },
      {
        "id": "B",
        "text": "They can be placed inside the glove compartment if dirty"
      },
      {
        "id": "C",
        "text": "They may be handwritten in pencil if damaged"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Registration plates must be securely mounted in designated positions, kept clean and legible, and illuminated at night by number plate lamps (Book Page 132, Testsheet Q11 & Page 7)."
  },
  {
    "id": "exam-012",
    "topicId": "official-exam",
    "page": 132,
    "question": "Why must the safe distance maintained be much greater on a wet roadway than on a dry roadway?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "The contact between tyres and roadway deteriorates, braking distances are greater, and wheel-spray can impair visibility"
      },
      {
        "id": "B",
        "text": "Because fuel consumption triples in the rain"
      },
      {
        "id": "C",
        "text": "Because oncoming vehicles are driving in the wrong lane"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Wet roads reduce tyre grip, substantially lengthen stopping distance, and create spray that hinders vision (Book Page 132, Testsheet Q12 & Page 25)."
  },
  {
    "id": "exam-013",
    "topicId": "official-exam",
    "page": 132,
    "question": "At which places where there is no traffic sign regulating priority does the rule 'right before left' apply?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "At crossroads and junctions"
      },
      {
        "id": "B",
        "text": "At circles (roundabouts)"
      },
      {
        "id": "C",
        "text": "At the exit of a traffic-calmed area onto a public road"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Where traffic signs or signals are absent, the standard statutory priority rule 'right before left' applies at normal crossroads and junctions (Book Page 132, Testsheet Q13 & Page 27)."
  },
  {
    "id": "exam-014",
    "topicId": "official-exam",
    "page": 132,
    "question": "Where is stopping prohibited?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "On acceleration and deceleration lanes, between lane dividers with direction arrows, and in front of driveway entrances"
      },
      {
        "id": "B",
        "text": "In designated public parking bays"
      },
      {
        "id": "C",
        "text": "In a private garage with open gates"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Stopping is strictly prohibited on highway acceleration/deceleration lanes, arrow lane dividers, and driveways (Book Page 132, Testsheet Q14 & Page 97)."
  },
  {
    "id": "exam-015",
    "topicId": "official-exam",
    "page": 132,
    "question": "What happens as a result of tyre pressures being well below the recommended levels?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Fuel consumption increases, and tyre wear and tear increases significantly"
      },
      {
        "id": "B",
        "text": "Vehicle steering becomes much lighter and sharper"
      },
      {
        "id": "C",
        "text": "Engine temperature drops drastically"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Under-inflated tyres generate excessive rolling resistance and heat, accelerating tyre wear and driving up fuel consumption (Book Page 132, Testsheet Q15 & Page 113)."
  },
  {
    "id": "exam-016",
    "topicId": "official-exam",
    "page": 132,
    "question": "Can danger arise when you turn off a well-lit road into an unlit road?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Yes, because the eyes cannot adapt to darkness quickly, making pedestrians harder to make out"
      },
      {
        "id": "B",
        "text": "No, if you have switched on dipped headlights beforehand"
      },
      {
        "id": "C",
        "text": "No, darkness increases distance perception"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Human eyesight requires time to adapt from bright lighting to darkness. Pedestrians and hazards are easily overlooked during this transition (Book Page 132, Testsheet Q16 & Page 103)."
  },
  {
    "id": "exam-017",
    "topicId": "official-exam",
    "page": 132,
    "question": "You are approaching a narrow right-hand bend at high speed. Why must you reduce speed already before entering the bend?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Because otherwise you will be thrown out of the bend to the left and braking inside the bend could cause a skid"
      },
      {
        "id": "B",
        "text": "Because the gearbox will automatically jam in fourth gear"
      },
      {
        "id": "C",
        "text": "Because you must turn the engine off before turning"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Centrifugal force pushes the vehicle to the outside of the curve (left). Braking while cornering destabilizes the car; speed must be adjusted before entering (Book Page 132, Testsheet Q17 & Page 15)."
  },
  {
    "id": "exam-018",
    "topicId": "official-exam",
    "page": 132,
    "question": "What can diminish alertness in road traffic?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Strong emotions (e.g. delight, annoyance, impatience), animated conversation, and engrossing audio programs"
      },
      {
        "id": "B",
        "text": "Drinking water before setting off"
      },
      {
        "id": "C",
        "text": "Looking at the speedometer regularly"
      }
    ],
    "correctAnswer": "A",
    "explanation": "High emotional arousal, intensive conversations, and loud or absorbing audio divert attention from driving hazards (Book Page 132, Testsheet Q18 & Page 1)."
  },
  {
    "id": "exam-019",
    "topicId": "official-exam",
    "page": 132,
    "question": "What happens as a result of tyre pressures being well below the recommended levels with regard to the environment?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Fuel consumption increases and pollutant emission increases"
      },
      {
        "id": "B",
        "text": "Pollutant emission decreases by 50%"
      },
      {
        "id": "C",
        "text": "Exhaust fumes become completely transparent"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Lower tyre pressure increases rolling drag, forcing the engine to burn more fuel and release more carbon and toxic emissions (Book Page 132, Testsheet Q19 & Page 123)."
  },
  {
    "id": "exam-020",
    "topicId": "official-exam",
    "page": 132,
    "question": "What should you understand by defensive driving?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Not insisting on your rights and allowing for other people's mistakes"
      },
      {
        "id": "B",
        "text": "Stopping as a precaution at every crossroads even when on a priority road"
      },
      {
        "id": "C",
        "text": "Driving in the middle of the road to prevent others from overtaking"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Defensive driving means anticipating hazards, staying patient, forgiving mistakes made by others, and never insisting rigidly on right of way (Book Page 132, Testsheet Q20 & Page 5)."
  },
  {
    "id": "exam-021",
    "topicId": "official-exam",
    "page": 133,
    "question": "Where must you especially reckon with obstacles on the roadway?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "On bridges, on stretches of road running through forest, and on busy stretches of road"
      },
      {
        "id": "B",
        "text": "Only inside private enclosed parking garages"
      },
      {
        "id": "C",
        "text": "Never on paved regional highways"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Bridges, forest tracks, and busy arterial routes frequently present unexpected hazards, debris, animals, or stalled vehicles (Book Page 133, Testsheet Q21 & Page 9)."
  },
  {
    "id": "exam-022",
    "topicId": "official-exam",
    "page": 133,
    "question": "You want to turn onto a road from a traffic-calmed area. A cyclist is approaching from the right. Who must wait?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "You must wait"
      },
      {
        "id": "B",
        "text": "The cyclist must wait"
      },
      {
        "id": "C",
        "text": "Both must stop and agree on who passes first"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Vehicles exiting a traffic-calmed zone or private driveway must yield right of way to all moving traffic on the public road, including cyclists (Book Page 133, Testsheet Q22 & Page 27)."
  },
  {
    "id": "exam-023",
    "topicId": "official-exam",
    "page": 133,
    "question": "Where is stopping prohibited on the roadway?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Between lane dividers when direction arrows are marked on the roadway and at designated taxi ranks"
      },
      {
        "id": "B",
        "text": "In your own private driveway"
      },
      {
        "id": "C",
        "text": "At a service petrol station"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Stopping is prohibited between lane guide lines with arrows and at public transport or taxi stops (Book Page 133, Testsheet Q23 & Page 97)."
  },
  {
    "id": "exam-024",
    "topicId": "official-exam",
    "page": 133,
    "question": "You are driving on a new road through a woodland area. What must you reckon with?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Game animals unexpectedly crossing the roadway and obstructions caused by accidents involving wildlife"
      },
      {
        "id": "B",
        "text": "There is no reason to expect animals on new roads"
      },
      {
        "id": "C",
        "text": "Animals only cross roads marked with red streetlights"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Wildlife crossing paths remain active even on newly constructed asphalt roads through wooded or bushveld areas (Book Page 133, Testsheet Q24 & Page 71)."
  },
  {
    "id": "exam-025",
    "topicId": "official-exam",
    "page": 133,
    "question": "Where is stopping prohibited regarding pedestrian facilities?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "On pedestrian crossings and up to 5 m before pedestrian crossings"
      },
      {
        "id": "B",
        "text": "More than 50 m past a pedestrian crossing"
      },
      {
        "id": "C",
        "text": "Anywhere on the left side of an empty street"
      }
    ],
    "correctAnswer": "A",
    "explanation": "To preserve clear sightlines for pedestrians, vehicles may not stop on a pedestrian crossing or within 5 metres leading up to it (Book Page 133, Testsheet Q25 & Page 97)."
  },
  {
    "id": "exam-026",
    "topicId": "official-exam",
    "page": 133,
    "question": "What can prevent you from hearing warning signals?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Having the radio on too loud, using headphones, and a noisy exhaust system"
      },
      {
        "id": "B",
        "text": "Keeping the side windows slightly open"
      },
      {
        "id": "C",
        "text": "Driving in daytime daylight"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Loud internal sound, earphones, or defective loud mufflers block vital siren and horn alerts from other road users (Book Page 133, Testsheet Q26 & Page 1)."
  },
  {
    "id": "exam-027",
    "topicId": "official-exam",
    "page": 133,
    "question": "Your vehicle loses oil. How much drinking water can a single drop of oil pollute?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Up to 600 litres"
      },
      {
        "id": "B",
        "text": "Up to 50 litres"
      },
      {
        "id": "C",
        "text": "Up to 1 litre"
      }
    ],
    "correctAnswer": "A",
    "explanation": "A single drop of motor oil can contaminate up to 600 litres of potable drinking groundwater (Book Page 133, Testsheet Q27 & Page 123)."
  },
  {
    "id": "exam-028",
    "topicId": "official-exam",
    "page": 133,
    "question": "What can cause unnecessary obstruction to traffic?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Motor vehicles breaking down from running out of fuel, proceeding too slowly without reason, and stalling in dense traffic"
      },
      {
        "id": "B",
        "text": "Driving steadily at the posted speed limit"
      },
      {
        "id": "C",
        "text": "Using proper turn signals before turning"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Running out of fuel is preventable negligence; driving unnecessarily slowly or stalling in traffic impedes lawful vehicle flow (Book Page 133, Testsheet Q28 & Page 9)."
  },
  {
    "id": "exam-029",
    "topicId": "official-exam",
    "page": 133,
    "question": "You are approaching a crossroads where the priority situation is not clear to you straightaway. What do you do?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Wait, observe and come to an agreement with others, if necessary"
      },
      {
        "id": "B",
        "text": "Always proceed when driving straight ahead"
      },
      {
        "id": "C",
        "text": "Accelerate quickly to clear the crossing before anyone else"
      }
    ],
    "correctAnswer": "A",
    "explanation": "When priority is ambiguous or obstructed, caution dictates slowing down, waiting, and communicating clearly with other drivers (Book Page 133, Testsheet Q29 & Page 27)."
  },
  {
    "id": "exam-030",
    "topicId": "official-exam",
    "page": 133,
    "question": "What can result in your qualification to drive being reviewed by authorities?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Frequent violation of traffic regulations and permanent physical handicaps affecting safe vehicle operation"
      },
      {
        "id": "B",
        "text": "Having your vehicle washed once a year"
      },
      {
        "id": "C",
        "text": "Purchasing a new replacement car"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Repeated infringements or medical and physical impairments that jeopardize driving safety trigger formal fitness re-evaluations (Book Page 133, Testsheet Q30 & Page 7)."
  },
  {
    "id": "exam-031",
    "topicId": "official-exam",
    "page": 134,
    "question": "Several deer run across the road in front of your vehicle. What must you reckon with?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "There could be stragglers following the herd, or the herd may turn back and cross the road again"
      },
      {
        "id": "B",
        "text": "There is no reason to expect any more animals"
      },
      {
        "id": "C",
        "text": "Animals will always freeze and wait for you to pass"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Wild animals move in groups; additional trailing animals frequently follow, or panicked animals may suddenly double back (Book Page 134, Testsheet Q31 & Page 71)."
  },
  {
    "id": "exam-032",
    "topicId": "official-exam",
    "page": 134,
    "question": "What is the normal Learner Licence validity period?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "12 months"
      },
      {
        "id": "B",
        "text": "6 months"
      },
      {
        "id": "C",
        "text": "18 months"
      }
    ],
    "correctAnswer": "A",
    "explanation": "A standard provisional learner licence is issued with a statutory validity period of 12 months (Book Page 134, Testsheet Q32 & Page 7)."
  },
  {
    "id": "exam-033",
    "topicId": "official-exam",
    "page": 134,
    "question": "You drive round a bend once at 30 km/h and again at 60 km/h. How does the centrifugal force change?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Centrifugal force at 60 km/h is four times as high"
      },
      {
        "id": "B",
        "text": "Centrifugal force at 60 km/h is twice as high"
      },
      {
        "id": "C",
        "text": "Centrifugal force at 60 km/h remains the same"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Centrifugal force is proportional to the square of the vehicle's speed: doubling speed (2x) increases lateral centrifugal force by 4 times (Book Page 134, Testsheet Q33 & Page 15)."
  },
  {
    "id": "exam-034",
    "topicId": "official-exam",
    "page": 134,
    "question": "What must you remember when refuelling?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Do not breathe in any fuel fumes, and do not continue refuelling when the tank is full and the automatic nozzle has switched off"
      },
      {
        "id": "B",
        "text": "Fill up until petrol overflows onto the tyres"
      },
      {
        "id": "C",
        "text": "Keep your cigarette lit to test air flow"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Fuel vapours are toxic; overfilling risks fuel spillage, fire hazards, and environmental contamination (Book Page 134, Testsheet Q34 & Page 123)."
  },
  {
    "id": "exam-035",
    "topicId": "official-exam",
    "page": 134,
    "question": "What can present a danger in road traffic?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Headlights set too high (dazzling others) and worn tyres with insufficient tread"
      },
      {
        "id": "B",
        "text": "A vehicle painted in a clean white colour"
      },
      {
        "id": "C",
        "text": "Using seatbelts correctly"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Misaligned high headlights blind oncoming traffic, while worn tread increases stopping distance and causes aquaplaning (Book Page 134, Testsheet Q35 & Page 113)."
  },
  {
    "id": "exam-036",
    "topicId": "official-exam",
    "page": 134,
    "question": "What leads frequently to serious accidents when overtaking on highways?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Not keeping a close enough eye on traffic behind and driving too close to the vehicle in front before pulling out"
      },
      {
        "id": "B",
        "text": "Driving at twice the recommended safe distance"
      },
      {
        "id": "C",
        "text": "Checking blind spots thoroughly"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Failing to check rear mirrors/blind spots for fast vehicles approaching from behind and tailgating before pulling out are leading accident causes (Book Page 134, Testsheet Q36 & Page 83)."
  },
  {
    "id": "exam-037",
    "topicId": "official-exam",
    "page": 134,
    "question": "You want to turn out of a road with a sunken kerbstone into another road. A car is coming from the right. Who must wait?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Whoever turns into a road over a sunken kerbstone must wait"
      },
      {
        "id": "B",
        "text": "The rule 'right before left' applies unconditionally"
      },
      {
        "id": "C",
        "text": "The sunken kerbstone is of no relevance"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Crossing a sunken kerbstone or driveway boundary legally requires yielding to all vehicles already travelling on the roadway (Book Page 134, Testsheet Q37 & Page 27)."
  },
  {
    "id": "exam-038",
    "topicId": "official-exam",
    "page": 134,
    "question": "You want to cross a priority road. Sight to both sides is greatly impaired by parked vehicles. What do you do?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Drive onto the crossroads slowly and carefully until you have a clear view"
      },
      {
        "id": "B",
        "text": "Pass the crossroads as quickly as possible"
      },
      {
        "id": "C",
        "text": "Sound your horn continuously and drive straight through"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Creep forward at walking pace with utmost caution until the line of sight opens up before entering the priority lane (Book Page 134, Testsheet Q38 & Page 27)."
  },
  {
    "id": "exam-039",
    "topicId": "official-exam",
    "page": 134,
    "question": "You have bought a vehicle which is still registered. What must you do?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Have it re-registered immediately and submit proof of insurance to the registration authority"
      },
      {
        "id": "B",
        "text": "Keep driving under the former owner's name indefinitely"
      },
      {
        "id": "C",
        "text": "Only report the change after 5 years"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Ownership transfers must be reported promptly with valid insurance documentation to update registration records (Book Page 134, Testsheet Q39 & Page 7)."
  },
  {
    "id": "exam-040",
    "topicId": "official-exam",
    "page": 134,
    "question": "What does 'power sound' (excessively loud music) in the car result in?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Signals from other traffic (especially sirens) are not heard, noise pollution is caused, and driver errors increase due to diversion"
      },
      {
        "id": "B",
        "text": "Improved concentration on long night drives"
      },
      {
        "id": "C",
        "text": "Quicker brake pedal reaction times"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Excessive audio volume masks emergency sirens, distracts driver attention, and creates external noise disturbance (Book Page 134, Testsheet Q40 & Page 1)."
  },
  {
    "id": "exam-041",
    "topicId": "official-exam",
    "page": 135,
    "question": "What must you do when leaving the edge of the roadway?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Check for traffic from behind and switch on your direction indicator in good time"
      },
      {
        "id": "B",
        "text": "A brief glance in the interior rear-view mirror alone is always sufficient"
      },
      {
        "id": "C",
        "text": "Accelerate immediately without checking blind spots"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Pulling out into traffic requires checking mirrors and the shoulder blind spot, and indicating intention well in advance (Book Page 135, Testsheet Q41 & Page 83)."
  },
  {
    "id": "exam-042",
    "topicId": "official-exam",
    "page": 135,
    "question": "Where is parking prohibited?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "At the edge of the roadway if this would prevent others from using designated parking areas, and before sunken kerbstones"
      },
      {
        "id": "B",
        "text": "In private parking lots designated for customers"
      },
      {
        "id": "C",
        "text": "Along streets where no stopping or parking restrictions apply"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Parking is illegal where it obstructs other marked parking spaces or blocks driveways and sunken kerbstones (Book Page 135, Testsheet Q42 & Page 97)."
  },
  {
    "id": "exam-043",
    "topicId": "official-exam",
    "page": 135,
    "question": "What must you do if a collision with a game animal is impossible to avoid?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Brake, hold the steering wheel firmly and try to maintain the direction of travel"
      },
      {
        "id": "B",
        "text": "At all costs swerve into oncoming traffic or down the embankment"
      },
      {
        "id": "C",
        "text": "Close your eyes and release the brake pedal"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Uncontrolled swerving frequently causes fatal head-on crashes or rollovers. Brake hard in a straight line and maintain steering grip (Book Page 135, Testsheet Q43 & Page 71)."
  },
  {
    "id": "exam-044",
    "topicId": "official-exam",
    "page": 135,
    "question": "An applicant for a Learner Licence is caught driving without a licence. Can this be a reason not to issue a driving licence to him?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Yes, because this creates doubts about his character and reliability as a driver"
      },
      {
        "id": "B",
        "text": "No, because only physical eyesight checks are decisive"
      },
      {
        "id": "C",
        "text": "No, driving without a licence demonstrates driving experience"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Flagrant violations before licensing demonstrate disregard for traffic law, justifying refusal on character grounds (Book Page 135, Testsheet Q44 & Page 7)."
  },
  {
    "id": "exam-045",
    "topicId": "official-exam",
    "page": 135,
    "question": "The engine and exhaust system of a vehicle have been modified or 'souped up'. What could be the effects?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Increased pollutant emission and increased noise pollution"
      },
      {
        "id": "B",
        "text": "Considerable permanent reduction in fuel consumption"
      },
      {
        "id": "C",
        "text": "Elimination of all carbon emissions"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Unauthorized exhaust tuning increases harmful air emissions and creates unlawful loud noise disturbance (Book Page 135, Testsheet Q45 & Page 123)."
  },
  {
    "id": "exam-046",
    "topicId": "official-exam",
    "page": 136,
    "question": "Other drivers indicate that your exhaust is emitting a lot of smoke. What must you do?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Have the engine checked immediately"
      },
      {
        "id": "B",
        "text": "Change the brand of fuel immediately"
      },
      {
        "id": "C",
        "text": "Nothing, since no one is in immediate danger"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Heavy exhaust smoke signals engine malfunction or burning oil; it must be inspected and repaired immediately (Book Page 136, Testsheet Q46 & Page 113)."
  },
  {
    "id": "exam-047",
    "topicId": "official-exam",
    "page": 136,
    "question": "Can a motorist's fitness to drive be impaired by even relatively small quantities of alcohol?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Yes, even small quantities of alcohol can impair fitness to drive"
      },
      {
        "id": "B",
        "text": "No, if alcohol is consumed together with coffee"
      },
      {
        "id": "C",
        "text": "No, small quantities of alcohol never affect fitness to drive"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Even low blood alcohol levels degrade reaction time, night vision, and spatial risk assessment (Book Page 136, Testsheet Q47 & Page 1)."
  },
  {
    "id": "exam-048",
    "topicId": "official-exam",
    "page": 136,
    "question": "After a long journey at about 120 km/h, you want to leave the highway. What must you remember?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Indicate in good time, reduce speed on the exit lane, and check the speedometer to ensure you do not underestimate your speed"
      },
      {
        "id": "B",
        "text": "Do not reduce speed because motorway exits can also be taken at high speed"
      },
      {
        "id": "C",
        "text": "Brake abruptly on the fast lane before signalling"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Prolonged high-speed driving causes speed adaptation (speed deception). Always check the speedometer when entering deceleration ramps (Book Page 136, Testsheet Q48 & Page 13)."
  },
  {
    "id": "exam-049",
    "topicId": "official-exam",
    "page": 136,
    "question": "The road is muddy for a short distance. What should you avoid here, if possible?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Sudden steering wheel movements, abrupt braking, and jerky acceleration"
      },
      {
        "id": "B",
        "text": "Maintaining a steady, moderate pace"
      },
      {
        "id": "C",
        "text": "Keeping both hands on the steering wheel"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Mud drastically reduces tyre adhesion. Any jerky steering, hard braking, or rapid acceleration induces loss of control or skids (Book Page 136, Testsheet Q49 & Page 9)."
  },
  {
    "id": "exam-050",
    "topicId": "official-exam",
    "page": 136,
    "question": "What must you reckon with when elderly people are crossing the roadway?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "They do not always pay attention to vehicle traffic, may stop abruptly, or turn back in the middle of the roadway"
      },
      {
        "id": "B",
        "text": "They can easily run quickly to clear the lane"
      },
      {
        "id": "C",
        "text": "They always hear approaching vehicles clearly from far away"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Elderly pedestrians often experience reduced hearing, diminished vision, and slower mobility, and may become confused in traffic (Book Page 136, Testsheet Q50 & Page 71)."
  },
  {
    "id": "exam-051",
    "topicId": "official-exam",
    "page": 136,
    "question": "What must you remember when you want to change lanes?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "You must signal your intention in time and pay careful attention to traffic following behind"
      },
      {
        "id": "B",
        "text": "You must always brake heavily before changing lanes"
      },
      {
        "id": "C",
        "text": "You do not need to signal if there are no police officers nearby"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Lane changes require timely indication and thorough mirror and shoulder checks to verify the adjacent lane is clear (Book Page 136, Testsheet Q51 & Page 83)."
  },
  {
    "id": "exam-052",
    "topicId": "official-exam",
    "page": 136,
    "question": "Where do you find information on permissible towed loads for your vehicle?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "In the vehicle registration certificate / vehicle registration book"
      },
      {
        "id": "B",
        "text": "In the general insurance policy"
      },
      {
        "id": "C",
        "text": "On the petrol pump receipt"
      }
    ],
    "correctAnswer": "A",
    "explanation": "The maximum permissible towing capacities (braked and unbraked trailers) are officially recorded in the vehicle registration certificate (Book Page 136, Testsheet Q52 & Page 113)."
  },
  {
    "id": "exam-053",
    "topicId": "official-exam",
    "page": 136,
    "question": "Who has parked legally speaking under traffic regulations?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Anyone who stops for more than 3 minutes, or anyone who leaves their vehicle"
      },
      {
        "id": "B",
        "text": "Anyone who waits at a red traffic light"
      },
      {
        "id": "C",
        "text": "Anyone who stops briefly for 10 seconds to let a passenger step out while remaining behind the wheel"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Under traffic rules, any stop exceeding 3 minutes (unless dictated by traffic flow) or leaving the vehicle constitutes parking (Book Page 136, Testsheet Q53 & Page 97)."
  },
  {
    "id": "exam-054",
    "topicId": "official-exam",
    "page": 136,
    "question": "At which time of the day do you have to reckon with increased game pass (wild animals crossing)?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "At dusk and at dawn"
      },
      {
        "id": "B",
        "text": "Only at midday noon under direct sunlight"
      },
      {
        "id": "C",
        "text": "Only on rainy Sunday afternoons"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Wildlife feeding and movement peaks during twilight hours at dusk and dawn, greatly increasing roadway collision risks (Book Page 136, Testsheet Q54 & Page 71)."
  },
  {
    "id": "exam-055",
    "topicId": "official-exam",
    "page": 136,
    "question": "A traffic jam has formed on a two-lane carriageway. Where must the channel be left clear for emergency vehicles?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Between the right-hand and the left-hand lane"
      },
      {
        "id": "B",
        "text": "All vehicles have to move to the left-hand lane"
      },
      {
        "id": "C",
        "text": "In traffic jams emergency vehicles must simply wait in line"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Drivers must form an emergency alleyway between the lanes (vehicles in right lane move right, vehicles in left lane move left) (Book Page 136, Testsheet Q55 & Page 103)."
  },
  {
    "id": "exam-056",
    "topicId": "official-exam",
    "page": 137,
    "question": "Why is a hexagonal (emission) vehicle inspection test important?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "To avoid pollution and ensure vehicle roadworthiness"
      },
      {
        "id": "B",
        "text": "To increase fuel consumption"
      },
      {
        "id": "C",
        "text": "To test the loudness of the car stereo"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Statutory emission testing ensures vehicles comply with environmental pollution limits and combustion efficiency standards (Book Page 137, Testsheet Q56 & Page 113)."
  },
  {
    "id": "exam-057",
    "topicId": "official-exam",
    "page": 137,
    "question": "In which cases must you report alterations made on your vehicle to the registration centre?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "When fitting an engine with a different power rating, or when fitting a coupling device (tow-bar)"
      },
      {
        "id": "B",
        "text": "When replacing windscreen wiper blades"
      },
      {
        "id": "C",
        "text": "When installing new floor mats"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Major structural alterations like engine swaps with differing power or adding a towing hitch require mandatory re-certification (Book Page 137, Testsheet Q57 & Page 7)."
  },
  {
    "id": "exam-058",
    "topicId": "official-exam",
    "page": 137,
    "question": "What makes a good driver in everyday traffic?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "He treats others like partners, drives calmly and coolly and refrains from showing that he is superior"
      },
      {
        "id": "B",
        "text": "He uses every possibility to overtake and cut in front"
      },
      {
        "id": "C",
        "text": "He drives fast in order to demonstrate superior skill"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Courtesy, composure, and partnership with fellow road users define competent and safe motoring (Book Page 137, Testsheet Q58 & Page 5)."
  },
  {
    "id": "exam-059",
    "topicId": "official-exam",
    "page": 137,
    "question": "Which documents must you carry when driving a motor vehicle?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Driving licence, vehicle registration book, and insurance policy"
      },
      {
        "id": "B",
        "text": "Bank credit card and utility bills"
      },
      {
        "id": "C",
        "text": "Sales purchase receipt only"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Drivers must produce a valid driving licence, vehicle registration book, and third-party insurance certificate upon lawful demand (Book Page 137, Testsheet Q59 & Page 7)."
  },
  {
    "id": "exam-060",
    "topicId": "official-exam",
    "page": 137,
    "question": "What can be the cause for veering off the roadway?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Excessive speed, inattentiveness, distraction, and fatigue"
      },
      {
        "id": "B",
        "text": "Observing speed limits and taking regular rest breaks"
      },
      {
        "id": "C",
        "text": "Driving during daytime in clear weather"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Human factors\u2014speeding, distraction (e.g. mobile phones), and falling asleep at the wheel\u2014are the primary culprits in lane run-off crashes (Book Page 137, Testsheet Q60 & Page 1)."
  },
  {
    "id": "exam-061",
    "topicId": "official-exam",
    "page": 137,
    "question": "What must you reckon with in residential areas with little traffic?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Children at play often run onto the roadway and pedestrians and cyclists are frequently inattentive"
      },
      {
        "id": "B",
        "text": "Vehicles may always travel at 80 km/h"
      },
      {
        "id": "C",
        "text": "Road surfaces are always free of any obstacles"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Residential roads have high pedestrian activity, playing children, and cyclists who may not anticipate motor vehicles (Book Page 137, Testsheet Q61 & Page 71)."
  },
  {
    "id": "exam-062",
    "topicId": "official-exam",
    "page": 137,
    "question": "You want to pull out of a row of parked vehicles into the stream of moving traffic. Behind you is a parked truck and trailer. How do you assess this situation?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Because of your restricted view, you cannot see approaching vehicles until they are very close, and they cannot see you"
      },
      {
        "id": "B",
        "text": "It is safe to pull out quickly because the truck and trailer shield you completely"
      },
      {
        "id": "C",
        "text": "Oncoming traffic must always stop and give you precedence"
      }
    ],
    "correctAnswer": "A",
    "explanation": "A large vehicle behind severely blinds your rear visibility while hiding you from passing traffic. Extreme caution is vital (Book Page 137, Testsheet Q62 & Page 83)."
  },
  {
    "id": "exam-063",
    "topicId": "official-exam",
    "page": 137,
    "question": "What must you remember in the interests of environmental protection?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Avoid running the engine unnecessarily when stationary, and avoid driving back and forth unnecessarily"
      },
      {
        "id": "B",
        "text": "Drive at the highest possible revolutions per minute in lower gears"
      },
      {
        "id": "C",
        "text": "Warm up the stationary engine for 15 minutes before driving"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Switching off idling engines and eliminating pointless short trips conserves fuel and curtails unnecessary air and noise emissions (Book Page 137, Testsheet Q63 & Page 123)."
  },
  {
    "id": "exam-064",
    "topicId": "official-exam",
    "page": 137,
    "question": "Where must you particularly reckon with dirt on the roadway and therefore danger of skidding?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Near construction sites and at junctions with farm tracks"
      },
      {
        "id": "B",
        "text": "On newly surfaced multi-lane highways"
      },
      {
        "id": "C",
        "text": "Inside city shopping mall parking basements"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Tractors and construction lorries track mud and gravel onto paved roads at farm exits and building sites, creating slippery hazards (Book Page 137, Testsheet Q64 & Page 9)."
  },
  {
    "id": "exam-065",
    "topicId": "official-exam",
    "page": 137,
    "question": "What can cause skidding on bends?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Faulty shock-absorbers and insufficient or uneven tyre pressure"
      },
      {
        "id": "B",
        "text": "Driving on dry asphalt at moderate speed"
      },
      {
        "id": "C",
        "text": "Using proper summer tyres in good condition"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Uneven tyre pressure alters handling balance, and defective shock absorbers cause wheels to lose contact with the road on bends (Book Page 137, Testsheet Q65 & Page 113)."
  },
  {
    "id": "exam-066",
    "topicId": "official-exam",
    "page": 138,
    "question": "Which motor vehicles are you allowed to drive with a Class 'B' driving licence?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Light vehicles not exceeding 3.5t GVM, pulling a light trailer not exceeding 750 kg GVM"
      },
      {
        "id": "B",
        "text": "Heavy articulated commercial freight trucks exceeding 16t"
      },
      {
        "id": "C",
        "text": "Two-wheeled solo motorcycles without sidecars"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Class 'B' permits driving passenger and light utility vehicles up to 3,500 kg gross vehicle mass, with a trailer up to 750 kg (Book Page 138, Testsheet Q66 & Page 7)."
  },
  {
    "id": "exam-067",
    "topicId": "official-exam",
    "page": 138,
    "question": "You want to drive a Taxi. Which legal requirements apply?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Class B licence held for at least 2 years and a valid PrDP for Taxi, renewed every 2 years"
      },
      {
        "id": "B",
        "text": "Any valid learner's permit without PrDP"
      },
      {
        "id": "C",
        "text": "No special permits are required for taxi operation"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Operating public passenger transport requires a 2-year driving history, a valid Professional Driving Permit (PrDP), and regular renewal (Book Page 138, Testsheet Q67 & Page 7)."
  },
  {
    "id": "exam-068",
    "topicId": "official-exam",
    "page": 138,
    "question": "Your family owns a light vehicle with GVM of 2.9t and a trailer exceeding 1.2t. Which licence do you need?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Class EB (or C1/EC1 if combined vehicle limits are exceeded), whereas Class B alone only covers trailers up to 750 kg"
      },
      {
        "id": "B",
        "text": "A standard motorcycle licence"
      },
      {
        "id": "C",
        "text": "Class B without any endorsement is sufficient for heavy trailers"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Trailers heavier than 750 kg combined with heavier towing vehicles require an articulated combination licence (EB or EC1) (Book Page 138, Testsheet Q68 & Page 7)."
  },
  {
    "id": "exam-069",
    "topicId": "official-exam",
    "page": 138,
    "question": "There are cyclists and pedestrians on the roadway. What must you remember when overtaking them?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "You may only overtake keeping a safe side distance of at least 1.5 m"
      },
      {
        "id": "B",
        "text": "You may pass within 30 cm if sounding your horn continuously"
      },
      {
        "id": "C",
        "text": "Overtaking bicycles is strictly forbidden in all circumstances"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Traffic regulations mandate maintaining a generous safety cushion (at least 1.5 metres side clearance) when passing vulnerable road users (Book Page 138, Testsheet Q69 & Page 83)."
  },
  {
    "id": "exam-070",
    "topicId": "official-exam",
    "page": 138,
    "question": "Who is responsible for the roadworthiness of a licensed vehicle on the road?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Both the driver and the owner"
      },
      {
        "id": "B",
        "text": "Only the car dealer who sold the vehicle"
      },
      {
        "id": "C",
        "text": "Only the petrol station attendant"
      }
    ],
    "correctAnswer": "A",
    "explanation": "The driver is responsible for pre-trip checks and current road safety, while the registered owner is responsible for overall maintenance (Book Page 138, Testsheet Q70 & Page 7)."
  },
  {
    "id": "exam-071",
    "topicId": "official-exam",
    "page": 138,
    "question": "Above what collision speed can serious or fatal injuries occur if you are not wearing a seat belt?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "30 km/h onwards"
      },
      {
        "id": "B",
        "text": "Only at speeds above 120 km/h"
      },
      {
        "id": "C",
        "text": "Only at speeds above 160 km/h"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Impact forces at just 30 km/h are equivalent to a fall from a multi-storey building; unbelted occupants suffer fatal head and chest trauma (Book Page 138, Testsheet Q71 & Page 103)."
  },
  {
    "id": "exam-072",
    "topicId": "official-exam",
    "page": 138,
    "question": "How important are instructions given by police officers regulating traffic?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "They must be obeyed at all times, superseding traffic lights and traffic signs"
      },
      {
        "id": "B",
        "text": "Instructions by police apply only for pedestrians"
      },
      {
        "id": "C",
        "text": "They must be obeyed only in an emergency case"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Hand signals and directions by uniform police officers take absolute precedence over road signs, priority rules, and traffic lights (Book Page 138, Testsheet Q72 & Page 41)."
  },
  {
    "id": "exam-073",
    "topicId": "official-exam",
    "page": 138,
    "question": "How do you secure a car with a manual transmission against rolling away on a downhill slope?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Apply the parking brake, engage reverse gear, and turn the front wheels towards the kerbstone"
      },
      {
        "id": "B",
        "text": "Leave the gearbox in neutral with the handbrake loose"
      },
      {
        "id": "C",
        "text": "Leave the driver's door open"
      }
    ],
    "correctAnswer": "A",
    "explanation": "On a downhill slope, set the mechanical handbrake firmly, engage reverse gear, and steer into the kerb to prevent runaway rolling (Book Page 138, Testsheet Q73 & Page 97)."
  },
  {
    "id": "exam-074",
    "topicId": "official-exam",
    "page": 138,
    "question": "You are driving in darkness with headlights on full beam. When must you dip your headlights?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "If there is oncoming traffic or a vehicle travelling not far in front of you"
      },
      {
        "id": "B",
        "text": "Only when you see a police patrol vehicle"
      },
      {
        "id": "C",
        "text": "Never on open country roads"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Full beam must be dipped whenever meeting oncoming vehicles or following behind another car to prevent blinding other drivers (Book Page 138, Testsheet Q74 & Page 103)."
  },
  {
    "id": "exam-075",
    "topicId": "official-exam",
    "page": 138,
    "question": "Are you allowed to drive only with sidelights (parking lights) in darkness?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Not at all; dipped headlights must be used for moving in darkness"
      },
      {
        "id": "B",
        "text": "Yes, if the roadway is sufficiently lit in the city"
      },
      {
        "id": "C",
        "text": "Yes, if you are driving behind another vehicle"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Sidelights (parking lights) are solely for marking stationary parked cars. Moving in darkness requires dipped or main beam headlights (Book Page 138, Testsheet Q75 & Page 103)."
  },
  {
    "id": "sign-001",
    "topicId": "road-signs",
    "page": 43,
    "question": "What do you do when you see this traffic sign?",
    "image": "/book-images/sign-crossroads-danger.png",
    "options": [
      {
        "id": "A",
        "text": "Reduce speed and be ready to brake"
      },
      {
        "id": "B",
        "text": "Accelerate to cross before other vehicles"
      },
      {
        "id": "C",
        "text": "Sound your horn and maintain speed"
      },
      {
        "id": "D",
        "text": "Stop immediately on the road"
      }
    ],
    "correctAnswer": "A",
    "explanation": "This danger warning sign indicates a hazardous crossroads ahead where priority may need to be yielded. Drivers must reduce speed and prepare to brake (Book Page 43, Q1)."
  },
  {
    "id": "sign-002",
    "topicId": "road-signs",
    "page": 43,
    "question": "What should you remember when you see this traffic sign indicating a 10% gradient?",
    "image": "/book-images/sign-steep-hill.png",
    "options": [
      {
        "id": "A",
        "text": "Braking distance is greater on downhill slopes than on level ground, and brakes may fade with prolonged use"
      },
      {
        "id": "B",
        "text": "The vehicle will automatically stop itself"
      },
      {
        "id": "C",
        "text": "Switch into neutral to save fuel"
      },
      {
        "id": "D",
        "text": "Maximum permitted speed doubles"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Steep descents substantially lengthen braking distance. Drivers must select a lower gear to utilize engine braking and avoid brake overheating (Book Page 43, Q2)."
  },
  {
    "id": "sign-003",
    "topicId": "road-signs",
    "page": 43,
    "question": "What should you remember when you see this traffic sign?",
    "image": "/book-images/sign-falling-rocks.png",
    "options": [
      {
        "id": "A",
        "text": "Avoid stopping and parking because of danger of falling rocks; there may be debris on the roadway"
      },
      {
        "id": "B",
        "text": "Rocks never fall during dry weather"
      },
      {
        "id": "C",
        "text": "You may safely picnic under the cliff face"
      },
      {
        "id": "D",
        "text": "Sound your horn at the cliffs to clear loose stones"
      }
    ],
    "correctAnswer": "A",
    "explanation": "This sign warns of rockfalls and stone hazards on the roadway. Drivers must avoid stopping or parking alongside the rock face (Book Page 43, Q3)."
  },
  {
    "id": "sign-004",
    "topicId": "road-signs",
    "page": 43,
    "question": "What do you do when you see this traffic sign?",
    "image": "/book-images/sign-road-narrows-left.png",
    "options": [
      {
        "id": "A",
        "text": "Give precedence to oncoming traffic, and employ the zipper feed-in method when two lanes merge"
      },
      {
        "id": "B",
        "text": "Force your way ahead before oncoming traffic arrives"
      },
      {
        "id": "C",
        "text": "Drive along the sidewalk"
      },
      {
        "id": "D",
        "text": "Switch on hazard lights and stop indefinitely"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Road narrowing from the left: merge smoothly using zipper feed-in and yield to oncoming vehicles where the carriageway is restricted (Book Page 43, Q4)."
  },
  {
    "id": "sign-005",
    "topicId": "road-signs",
    "page": 43,
    "question": "You see this traffic sign. What must you reckon with?",
    "image": "/book-images/sign-two-way-traffic.png",
    "options": [
      {
        "id": "A",
        "text": "Oncoming traffic and possible dazzle from oncoming vehicle lights at night"
      },
      {
        "id": "B",
        "text": "One-way traffic only"
      },
      {
        "id": "C",
        "text": "A cul-de-sac dead end ahead"
      },
      {
        "id": "D",
        "text": "No vehicles permitted in either direction"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Warns of two-way traffic after a one-way street or dual carriageway. Expect opposing vehicles and adjust lane position to the left (Book Page 43, Q5)."
  },
  {
    "id": "sign-006",
    "topicId": "road-signs",
    "page": 43,
    "question": "What does this traffic sign require of you?",
    "image": "/book-images/sign-pedestrians-crossing.png",
    "options": [
      {
        "id": "A",
        "text": "Greatest alertness, readiness to brake, and reduction in speed for pedestrians"
      },
      {
        "id": "B",
        "text": "Pedestrians must run across when they hear a car"
      },
      {
        "id": "C",
        "text": "Speed up to clear the zone before children cross"
      },
      {
        "id": "D",
        "text": "Pedestrians are not allowed on this road"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Pedestrian warning sign: requires extreme vigilance, low speed, and immediate readiness to yield to foot traffic (Book Page 43, Q6)."
  },
  {
    "id": "sign-007",
    "topicId": "road-signs",
    "page": 47,
    "question": "What must you reckon with when you see this traffic sign?",
    "image": "/book-images/sign-traffic-congestion.png",
    "options": [
      {
        "id": "A",
        "text": "Traffic congestion and vehicles driving in front suddenly braking"
      },
      {
        "id": "B",
        "text": "A motor racing track ahead"
      },
      {
        "id": "C",
        "text": "Permission to tailgate closely"
      },
      {
        "id": "D",
        "text": "End of all speed restrictions"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Warns of imminent traffic jams or queuing ahead. Anticipate sudden stops and leave generous following distance (Book Page 47, Q25)."
  },
  {
    "id": "sign-008",
    "topicId": "road-signs",
    "page": 47,
    "question": "What do you do when you see this traffic sign?",
    "image": "/book-images/sign-opening-bridge.png",
    "options": [
      {
        "id": "A",
        "text": "Check whether the bridge is passable, and stop if the bridge is swung open"
      },
      {
        "id": "B",
        "text": "Jump the gap at high speed"
      },
      {
        "id": "C",
        "text": "Sound your horn to order the bridge closed"
      },
      {
        "id": "D",
        "text": "Reverse back along the entire highway"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Opening or swing bridge warning: obey red bridge signals, barrier arms, and be prepared to stop safely (Book Page 47, Q26)."
  },
  {
    "id": "sign-009",
    "topicId": "road-signs",
    "page": 47,
    "question": "What should you remember when you see this traffic sign?",
    "image": "/book-images/sign-quayside-riverbank.png",
    "options": [
      {
        "id": "A",
        "text": "The road leads to a river bank or quayside, where water could be mistaken for the road in darkness"
      },
      {
        "id": "B",
        "text": "Car washing is permitted directly in the river"
      },
      {
        "id": "C",
        "text": "Vehicles must drive into the water to cool brakes"
      },
      {
        "id": "D",
        "text": "Swimming pool entrance ahead"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Warns of an unfenced riverbank, dock, or quayside. Poor visibility or darkness makes the water edge difficult to discern (Book Page 47, Q27)."
  },
  {
    "id": "sign-010",
    "topicId": "road-signs",
    "page": 47,
    "question": "What does this traffic sign indicate?",
    "image": "/book-images/sign-traffic-signals-ahead.png",
    "options": [
      {
        "id": "A",
        "text": "Traffic light signals ahead"
      },
      {
        "id": "B",
        "text": "Decorative street lighting for a festival"
      },
      {
        "id": "C",
        "text": "Railway crossing without gates"
      },
      {
        "id": "D",
        "text": "End of priority route"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Warns of traffic lights ahead where they might not be expected or on high-speed approaches. Be prepared to stop (Book Page 47, Q28)."
  },
  {
    "id": "sign-011",
    "topicId": "road-signs",
    "page": 47,
    "question": "What does this traffic sign indicate?",
    "image": "/book-images/sign-zebra-pedestrian.png",
    "options": [
      {
        "id": "A",
        "text": "A marked pedestrian (zebra) crossing ahead"
      },
      {
        "id": "B",
        "text": "A footpath prohibited to pedestrians"
      },
      {
        "id": "C",
        "text": "A shopping centre entrance"
      },
      {
        "id": "D",
        "text": "Jogging track crossing"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Indicates a formal zebra crossing ahead. Drivers must yield right of way to any pedestrian stepping onto the crossing (Book Page 47, Q29)."
  },
  {
    "id": "sign-012",
    "topicId": "road-signs",
    "page": 47,
    "question": "What must you reckon with when you see this traffic sign?",
    "image": "/book-images/sign-cattle-crossing.png",
    "options": [
      {
        "id": "A",
        "text": "Farm animals on the roadway and a heavily soiled, slippery roadway"
      },
      {
        "id": "B",
        "text": "Cattle will always yield to headlights"
      },
      {
        "id": "C",
        "text": "A slaughterhouse entrance ahead"
      },
      {
        "id": "D",
        "text": "No animals allowed within 5 km"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Warns of cattle, sheep, or livestock herds. Animal mud on asphalt reduces grip drastically. Animals react unpredictably (Book Page 47, Q30)."
  },
  {
    "id": "sign-013",
    "topicId": "road-signs",
    "page": 57,
    "question": "What does this traffic sign indicate?",
    "image": "/book-images/sign-zone-30-end.png",
    "options": [
      {
        "id": "A",
        "text": "The end of a zone with a permitted maximum speed of 30 km/h"
      },
      {
        "id": "B",
        "text": "Start of a 30 km/h minimum speed highway"
      },
      {
        "id": "C",
        "text": "Mandatory parking zone for 30 minutes"
      },
      {
        "id": "D",
        "text": "Prohibition of vehicles over 30 tonnes"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Signifies the termination of a 30 km/h residential zone; standard urban speed limits (typically 60 km/h) resume (Book Page 57, Q43)."
  },
  {
    "id": "sign-014",
    "topicId": "road-signs",
    "page": 57,
    "question": "Are you allowed to drive at a speed faster than 60 km/h here?",
    "image": "/book-images/sign-speed-limit-60-wet.png",
    "options": [
      {
        "id": "A",
        "text": "Yes, if the roadway is dry"
      },
      {
        "id": "B",
        "text": "No, 60 km/h applies in all weather conditions"
      },
      {
        "id": "C",
        "text": "Yes, but only in heavy rainstorms"
      },
      {
        "id": "D",
        "text": "Only if driving a heavy truck"
      }
    ],
    "correctAnswer": "A",
    "explanation": "The supplementary plate 'if WET' restricts the 60 km/h speed limit strictly to wet road surfaces. In dry conditions, normal speed limits apply (Book Page 57, Q44)."
  },
  {
    "id": "sign-015",
    "topicId": "road-signs",
    "page": 57,
    "question": "What do you do when you see this traffic sign?",
    "image": "/book-images/sign-minimum-speed-60.png",
    "options": [
      {
        "id": "A",
        "text": "You must drive at least at a speed of 60 km/h (weather/traffic permitting) and may not use this road if unable to do so"
      },
      {
        "id": "B",
        "text": "You must never exceed 60 km/h"
      },
      {
        "id": "C",
        "text": "Turn off the engine at 60 km/h"
      },
      {
        "id": "D",
        "text": "Stop after 60 metres"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Blue circular disc with white number indicates a mandatory MINIMUM speed. Vehicles unable to maintain 60 km/h are barred from using the lane (Book Page 57, Q45)."
  },
  {
    "id": "sign-016",
    "topicId": "road-signs",
    "page": 57,
    "question": "Which vehicles are you allowed to overtake where you see this traffic sign?",
    "image": "/book-images/sign-no-overtaking.png",
    "options": [
      {
        "id": "A",
        "text": "Single-track vehicles like bicycles and motorcycles without sidecars"
      },
      {
        "id": "B",
        "text": "All passenger motor cars and vans"
      },
      {
        "id": "C",
        "text": "Commercial trucks and tractor-trailers"
      },
      {
        "id": "D",
        "text": "No vehicles whatsoever"
      }
    ],
    "correctAnswer": "A",
    "explanation": "The standard 'No Overtaking' sign prohibits passing multi-track motor vehicles. Passing single-track bicycles or solo motorcycles is permitted if safe clearance exists (Book Page 57, Q46)."
  },
  {
    "id": "sign-017",
    "topicId": "road-signs",
    "page": 57,
    "question": "What do these traffic signs indicate?",
    "image": "/book-images/sign-no-overtaking-3km.png",
    "options": [
      {
        "id": "A",
        "text": "No overtaking for a distance of 3 km"
      },
      {
        "id": "B",
        "text": "No overtaking begins in 3 km distance"
      },
      {
        "id": "C",
        "text": "Overtaking zone is 3 metres wide"
      },
      {
        "id": "D",
        "text": "Maximum speed is 3 km/h"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Arrows flanking the distance ('^ 3 km ^') denote the length of the restricted zone: no overtaking for the next 3 kilometres (Book Page 57, Q47)."
  },
  {
    "id": "sign-018",
    "topicId": "road-signs",
    "page": 57,
    "question": "What do these traffic signs indicate?",
    "image": "/book-images/sign-no-overtaking-200m.png",
    "options": [
      {
        "id": "A",
        "text": "Start of a no-overtaking area 200 m ahead"
      },
      {
        "id": "B",
        "text": "No overtaking zone ends in 200 m"
      },
      {
        "id": "C",
        "text": "No overtaking applies only for 200 metres"
      },
      {
        "id": "D",
        "text": "Distance between vehicles must be 200 m"
      }
    ],
    "correctAnswer": "A",
    "explanation": "A plain distance figure without vertical arrows ('200 m') indicates the distance until the restriction begins: 200 metres ahead (Book Page 57, Q48)."
  },
  {
    "id": "sign-019",
    "topicId": "road-signs",
    "page": 67,
    "question": "What does the figure 'A 1' indicate in this traffic sign?",
    "image": "/book-images/sign-francistown-bypass.png",
    "options": [
      {
        "id": "A",
        "text": "Dual carriageway / primary national highway number A 1 leads towards Francistown"
      },
      {
        "id": "B",
        "text": "You must drive in lane A at 1 km/h"
      },
      {
        "id": "C",
        "text": "The first parking lot on the left"
      },
      {
        "id": "D",
        "text": "Toll gate fee is 1 Pula"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Letter 'A' followed by road number denotes an arterial primary national highway in Botswana (Route A1) (Book Page 67, Q40)."
  },
  {
    "id": "sign-020",
    "topicId": "road-signs",
    "page": 67,
    "question": "What does this traffic sign indicate?",
    "image": "/book-images/sign-diversion-u22.png",
    "options": [
      {
        "id": "A",
        "text": "A designated diversion / detour route for highway traffic when required"
      },
      {
        "id": "B",
        "text": "U-turn mandatory in 22 metres"
      },
      {
        "id": "C",
        "text": "Underground parking bay number 22"
      },
      {
        "id": "D",
        "text": "Unpaved dirt track starts here"
      }
    ],
    "correctAnswer": "A",
    "explanation": "The 'U' prefix with an arrow marks numbered bypass detour routes used during construction or road closures (Book Page 67, Q41)."
  },
  {
    "id": "sign-021",
    "topicId": "road-signs",
    "page": 67,
    "question": "What applies from this traffic sign onwards?",
    "image": "/book-images/sign-serowe-town.png",
    "options": [
      {
        "id": "A",
        "text": "Maximum permissible speed 60 km/h (built-up area) and free choice of lane for vehicles up to 3.5t"
      },
      {
        "id": "B",
        "text": "Speed limit is 120 km/h"
      },
      {
        "id": "C",
        "text": "Overtaking on both sides is mandatory"
      },
      {
        "id": "D",
        "text": "Motor vehicle horns must be sounded at every house"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Yellow town name entrance sign marks the start of a built-up area: general urban speed limit 60 km/h immediately comes into effect (Book Page 67, Q42)."
  },
  {
    "id": "sign-022",
    "topicId": "road-signs",
    "page": 67,
    "question": "How are vehicles with a permissible total mass up to 2.8 t allowed to be parked here?",
    "image": "/book-images/sign-parking-vehicles.png",
    "options": [
      {
        "id": "A",
        "text": "Parked halfway on the pavement/sidewalk as illustrated on the sign"
      },
      {
        "id": "B",
        "text": "Parked sideways across the road"
      },
      {
        "id": "C",
        "text": "Only parallel on the central reservation"
      },
      {
        "id": "D",
        "text": "Parking is completely forbidden for cars"
      }
    ],
    "correctAnswer": "A",
    "explanation": "The blue parking symbol illustrates the exact mandated parking position (e.g. half on kerb) for light passenger cars (Book Page 67, Q44)."
  },
  {
    "id": "prio-001",
    "topicId": "priority-right-of-way",
    "page": 27,
    "question": "Why might a driver fail to notice the 'Give Way' sign at the next crossroads?",
    "image": "/book-images/priority-night-lights.png",
    "options": [
      {
        "id": "A",
        "text": "The continuous row of street lights could mislead the driver into thinking he has priority, or road condition gives the false impression of a priority road"
      },
      {
        "id": "B",
        "text": "Because Give Way signs are made invisible at night"
      },
      {
        "id": "C",
        "text": "Because road markings never reflect light"
      },
      {
        "id": "D",
        "text": "Because street lights indicate right of way"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Visual alignment of background lights or wide asphalt can create a false optical illusion of driving on a continuous priority street (Book Page 27, Q1)."
  },
  {
    "id": "prio-002",
    "topicId": "priority-right-of-way",
    "page": 27,
    "question": "What do you have to particularly remember at crossroads and junctions in a built-up area?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Intersecting roads may have priority even though they are narrow and less well developed"
      },
      {
        "id": "B",
        "text": "The wider and better surfaced road always has automatic right of way"
      },
      {
        "id": "C",
        "text": "You never have to yield to traffic from the right in urban areas"
      },
      {
        "id": "D",
        "text": "Taxis always have unconditional priority"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Road width and asphalt quality do NOT determine statutory priority. Unless priority signs are present, the rule 'right before left' applies equally to narrow side streets (Book Page 27, Q2)."
  },
  {
    "id": "prio-003",
    "topicId": "priority-right-of-way",
    "page": 27,
    "question": "Where must you wait when arriving at a stop sign crossroads?",
    "image": "/book-images/priority-cockpit-stop-line.png",
    "options": [
      {
        "id": "A",
        "text": "At the stop line; if there is no stop line, where the cross road can be clearly seen"
      },
      {
        "id": "B",
        "text": "In the middle of the intersecting cross road"
      },
      {
        "id": "C",
        "text": "50 metres before the stop sign"
      },
      {
        "id": "D",
        "text": "Only if cross traffic sounds its horn"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Drivers must bring their vehicle to a complete standstill behind the solid white stop line before proceeding when safe (Book Page 27, Q4)."
  },
  {
    "id": "prio-004",
    "topicId": "priority-right-of-way",
    "page": 37,
    "question": "Which conduct is correct in this junction situation?",
    "image": "/book-images/junction-q44.png",
    "options": [
      {
        "id": "A",
        "text": "I must give way to the blue car coming from the right; I have priority over the red car"
      },
      {
        "id": "B",
        "text": "I have right of way over all vehicles"
      },
      {
        "id": "C",
        "text": "The red car drives first, then blue, then me"
      },
      {
        "id": "D",
        "text": "All vehicles must turn around"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Under the 'right before left' priority rule, you yield to the vehicle on your right (blue car), while the opposing red car turning across your path yields to you (Book Page 37, Q44)."
  },
  {
    "id": "prio-005",
    "topicId": "priority-right-of-way",
    "page": 37,
    "question": "Which conduct is correct in this junction situation with the cyclist and green car?",
    "image": "/book-images/junction-q45.png",
    "options": [
      {
        "id": "A",
        "text": "I must allow the cyclist to pass first; the green car proceeds after the cyclist"
      },
      {
        "id": "B",
        "text": "I drive through immediately without yielding"
      },
      {
        "id": "C",
        "text": "The green car proceeds before the cyclist"
      },
      {
        "id": "D",
        "text": "The cyclist must dismount and push their bicycle"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Straight-moving oncoming traffic (cyclist) has right of way over vehicles turning across their lane (Book Page 37, Q45)."
  },
  {
    "id": "prio-006",
    "topicId": "priority-right-of-way",
    "page": 37,
    "question": "Which conduct is correct in this situation with the cyclist and the blue truck?",
    "image": "/book-images/junction-q47.png",
    "options": [
      {
        "id": "A",
        "text": "I must allow the cyclist to proceed, and I must wait for the blue truck coming from the right"
      },
      {
        "id": "B",
        "text": "I have priority over both the cyclist and the blue truck"
      },
      {
        "id": "C",
        "text": "The blue truck must wait for me and the cyclist"
      },
      {
        "id": "D",
        "text": "I accelerate to clear the lane before the blue truck enters"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Yield to traffic from the right (blue truck) and give precedence to through traffic (cyclist) (Book Page 37, Q47)."
  },
  {
    "id": "prio-007",
    "topicId": "priority-right-of-way",
    "page": 37,
    "question": "Which conduct is correct in this priority situation with the curving priority road?",
    "image": "/book-images/junction-q48.png",
    "options": [
      {
        "id": "A",
        "text": "I proceed first because I am following the curving priority road"
      },
      {
        "id": "B",
        "text": "I must stop and wait for the yellow car coming from the side road"
      },
      {
        "id": "C",
        "text": "The yellow car has priority over me"
      },
      {
        "id": "D",
        "text": "Both vehicles must wait indefinitely"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Traffic travelling on the designated curving priority route maintains right of way over side streets joining or leaving the priority route (Book Page 37, Q48)."
  },
  {
    "id": "prio-008",
    "topicId": "priority-right-of-way",
    "page": 37,
    "question": "Which conduct is correct at a 4-way stop intersection?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "At crossings where all roads have a STOP sign, all drivers shall stop; the stopped vehicle which arrived first has priority to move off first, provided it is safe to do so"
      },
      {
        "id": "B",
        "text": "Whoever is driving the biggest truck drives through without stopping"
      },
      {
        "id": "C",
        "text": "Vehicles turning left go first, regardless of arrival order"
      },
      {
        "id": "D",
        "text": "The fastest car drives first"
      }
    ],
    "correctAnswer": "A",
    "explanation": "At an all-way (4-way) stop, every vehicle must come to a complete halt. Courtesy and right of way proceed strictly in order of arrival ('first to arrive, first to leave') (Book Page 37, Q49)."
  },
  {
    "id": "fit-001",
    "topicId": "fitness-to-drive",
    "page": 1,
    "question": "What must you do if you notice signs of fatigue when driving on open stretches of road at night (heavy eyelids, feeling chilly, sudden frights, etc.)?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Interrupt your journey immediately for an adequate rest break"
      },
      {
        "id": "B",
        "text": "Open the window slightly and increase speed to arrive sooner"
      },
      {
        "id": "C",
        "text": "Turn the radio to maximum volume and keep driving"
      },
      {
        "id": "D",
        "text": "Drink an energy drink and continue driving non-stop"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Microsleep and drowsiness cannot be overcome by willpower or loud music; only stopping for sleep restores fitness (Book Page 1, Physical ability Q2)."
  },
  {
    "id": "fit-002",
    "topicId": "fitness-to-drive",
    "page": 1,
    "question": "How can fatigue be prevented on a long journey?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "By well-timed and sufficient stops for rests, and gymnastic exercises during stops"
      },
      {
        "id": "B",
        "text": "By driving 14 hours continuously without stopping"
      },
      {
        "id": "C",
        "text": "By eating heavy meals while behind the wheel"
      },
      {
        "id": "D",
        "text": "By driving at maximum engine speed"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Planned breaks every 2 hours and light physical exercise maintain circulation and alertness (Book Page 1, Physical ability Q3)."
  },
  {
    "id": "fit-003",
    "topicId": "fitness-to-drive",
    "page": 2,
    "question": "Above which alcohol level in your blood can you expect your fitness to drive to be impaired?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "0.3 per mille (30 mg/100 ml)"
      },
      {
        "id": "B",
        "text": "1.5 per mille (150 mg/100 ml)"
      },
      {
        "id": "C",
        "text": "2.0 per mille (200 mg/100 ml)"
      },
      {
        "id": "D",
        "text": "Alcohol never impairs fitness to drive"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Impairment of judgment, vision, and peripheral hazard detection begins from 0.3 per mille (30 mg/100 ml) blood alcohol concentration (Book Page 2, Alcohol Q5)."
  },
  {
    "id": "fit-004",
    "topicId": "fitness-to-drive",
    "page": 2,
    "question": "In general, how long does it take before an alcohol level of 1.0 per mille (100 mg/100 ml) is cleared from the blood stream?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "About 10 hours"
      },
      {
        "id": "B",
        "text": "1 hour"
      },
      {
        "id": "C",
        "text": "30 minutes if you drink black coffee"
      },
      {
        "id": "D",
        "text": "2 days"
      }
    ],
    "correctAnswer": "A",
    "explanation": "The human liver breaks down alcohol at a steady rate of approximately 0.1 per mille (10 mg/100 ml) per hour. Clearing 1.0 per mille requires about 10 hours (Book Page 2, Alcohol Q6)."
  },
  {
    "id": "fit-005",
    "topicId": "fitness-to-drive",
    "page": 2,
    "question": "Which of the following are permanently or temporarily unfit to drive motor vehicles?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Persons who regularly take narcotics (e.g. hashish, heroin, cocaine), even if not intoxicated at the time of the journey"
      },
      {
        "id": "B",
        "text": "Persons who wear corrective prescription eyeglasses"
      },
      {
        "id": "C",
        "text": "Persons who drink water during their journey"
      },
      {
        "id": "D",
        "text": "Persons over 25 years old"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Regular consumption of illegal narcotics disqualifies a person from fitness to drive due to residual personality and cognitive changes (Book Page 2, Drugs Q12)."
  },
  {
    "id": "act-001",
    "topicId": "road-traffic-act",
    "page": 5,
    "question": "A car travelling behind is urging you along on a country road. The driver is obviously annoyed that you are travelling slightly slower than is permitted. How do you react?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "You let him overtake as soon as possible and refrain from paying him back for his jostling behaviour"
      },
      {
        "id": "B",
        "text": "Brake sharply to teach him a lesson"
      },
      {
        "id": "C",
        "text": "Accelerate and block him when he attempts to overtake"
      },
      {
        "id": "D",
        "text": "Stop abruptly in the middle of the roadway"
      }
    ],
    "correctAnswer": "A",
    "explanation": "De-escalating aggressive tailgaters by facilitating their pass prevents rear-end collisions and road rage (Book Page 5, Q2)."
  },
  {
    "id": "act-002",
    "topicId": "road-traffic-act",
    "page": 6,
    "question": "What is the primary basic rule of Botswana's Road Traffic Act?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Every road user must behave in such a manner that no other person is endangered, injured, obstructed, or inconvenienced more than inevitable"
      },
      {
        "id": "B",
        "text": "Faster cars always have the right to force slower vehicles off the road"
      },
      {
        "id": "C",
        "text": "Drivers need only obey traffic rules when police officers are visible"
      },
      {
        "id": "D",
        "text": "Traffic regulations apply only on public holidays"
      }
    ],
    "correctAnswer": "A",
    "explanation": "The fundamental foundation of traffic law is mutual respect, care, and avoiding danger or inconvenience to others (Book Page 6, Basic Rules Q1)."
  },
  {
    "id": "spd-001",
    "topicId": "speed-and-distance",
    "page": 13,
    "question": "What is the general maximum speed limit for passenger motor cars within built-up urban areas in Botswana unless otherwise posted?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "60 km/h"
      },
      {
        "id": "B",
        "text": "80 km/h"
      },
      {
        "id": "C",
        "text": "100 km/h"
      },
      {
        "id": "D",
        "text": "120 km/h"
      }
    ],
    "correctAnswer": "A",
    "explanation": "The statutory general speed limit in urban built-up areas is 60 km/h (Book Page 13 & Page 67)."
  },
  {
    "id": "spd-002",
    "topicId": "speed-and-distance",
    "page": 13,
    "question": "What is the general maximum speed limit for passenger cars on rural highways in Botswana unless otherwise posted?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "120 km/h"
      },
      {
        "id": "B",
        "text": "140 km/h"
      },
      {
        "id": "C",
        "text": "80 km/h"
      },
      {
        "id": "D",
        "text": "100 km/h"
      }
    ],
    "correctAnswer": "A",
    "explanation": "The standard rural highway speed limit in Botswana for light vehicles is 120 km/h (Book Page 13)."
  },
  {
    "id": "spd-003",
    "topicId": "speed-and-distance",
    "page": 25,
    "question": "What rule of thumb is used to calculate the minimum safe following distance in metres in normal dry conditions?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Half the speedometer speed reading (e.g. at 100 km/h, at least 50 metres, or the 2-second rule)"
      },
      {
        "id": "B",
        "text": "One car length regardless of speed"
      },
      {
        "id": "C",
        "text": "5 metres at all speeds"
      },
      {
        "id": "D",
        "text": "Double the speedometer reading"
      }
    ],
    "correctAnswer": "A",
    "explanation": "The safe following distance is at least half the speed reading in metres (or minimum 2 seconds separation under dry conditions) (Book Page 25)."
  },
  {
    "id": "park-001",
    "topicId": "parking-and-towing",
    "page": 97,
    "question": "At what distance behind a broken-down vehicle must a warning triangle be placed on a fast country road?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "At least 50 to 100 metres behind the vehicle, clearly visible to following traffic"
      },
      {
        "id": "B",
        "text": "1 metre behind the rear bumper"
      },
      {
        "id": "C",
        "text": "Inside the boot of the car"
      },
      {
        "id": "D",
        "text": "On the roof of the car only"
      }
    ],
    "correctAnswer": "A",
    "explanation": "On fast rural roads, oncoming drivers need sufficient warning time: place the triangle 50\u2013100 m back (or further before bends) (Book Page 97 & 101)."
  },
  {
    "id": "park-002",
    "topicId": "parking-and-towing",
    "page": 102,
    "question": "What must you remember when towing a motor vehicle with a tow rope?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "The tow rope must not exceed 5 metres, must be clearly marked with a red flag, and both vehicles must have emergency flashers or signals operating"
      },
      {
        "id": "B",
        "text": "The towed vehicle must have its engine running at full power"
      },
      {
        "id": "C",
        "text": "The rope can be 20 metres long without any flag"
      },
      {
        "id": "D",
        "text": "Anyone can sit inside the towed vehicle without holding a driving licence"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Towing regulations specify rope length limits, red warning flags in the center of the rope, and licensed drivers in both vehicles (Book Page 102)."
  },
  {
    "id": "env-001",
    "topicId": "environmental-driving",
    "page": 123,
    "question": "Which driving technique saves fuel and minimizes exhaust emissions?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Shifting up into higher gears early, anticipating traffic flow to avoid unnecessary stops, and avoiding hard acceleration"
      },
      {
        "id": "B",
        "text": "Driving in second gear at high engine revolutions"
      },
      {
        "id": "C",
        "text": "Pumping the gas pedal continuously at red traffic lights"
      },
      {
        "id": "D",
        "text": "Carrying heavy unnecessary loads on the roof rack"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Early upshifting (low revs), steady cruising speeds, and anticipatory driving reduce fuel consumption by 15\u201325% (Book Page 123\u2013125)."
  },
  {
    "id": "stat-001",
    "topicId": "statutory-regulations",
    "page": 7,
    "question": "For which vehicles is a Class B driving licence valid?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Light motor vehicles not exceeding 3,500 kg GVM, pulling a light trailer not exceeding 750 kg GVM"
      },
      {
        "id": "B",
        "text": "Heavy articulated transport trucks exceeding 16 tonnes"
      },
      {
        "id": "C",
        "text": "Commercial passenger buses carrying more than 16 passengers"
      },
      {
        "id": "D",
        "text": "Solo motorcycles"
      }
    ],
    "correctAnswer": "A",
    "explanation": "A Class B driving licence authorises driving light motor vehicles with gross vehicle mass up to 3,500 kg and towing light trailers up to 750 kg (Book Page 7, Lesson 3)."
  },
  {
    "id": "stat-002",
    "topicId": "statutory-regulations",
    "page": 7,
    "question": "What is legally required before driving a passenger public service vehicle (such as a Taxi or Call-cab)?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Holding a Class B licence for at least 2 years, reaching minimum age 21, and holding a valid Professional Driving Permit (PrDP)"
      },
      {
        "id": "B",
        "text": "Only a learner permit with an accompanying friend"
      },
      {
        "id": "C",
        "text": "No special permits are required"
      },
      {
        "id": "D",
        "text": "Holding a tractor driving licence"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Public passenger conveyance requires a minimum age of 21, 2 years of driving experience, medical clearance, and an official PrDP (Book Page 7, Lesson 3)."
  },
  {
    "id": "stat-003",
    "topicId": "statutory-regulations",
    "page": 8,
    "question": "What must you do if you change your residential address as a registered vehicle owner?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Notify the licensing and vehicle registration authority in writing within 14 days"
      },
      {
        "id": "B",
        "text": "Wait until your driving licence expires after 5 years"
      },
      {
        "id": "C",
        "text": "Inform your neighbours only"
      },
      {
        "id": "D",
        "text": "No notification is required"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Any change of permanent residential or postal address must be notified to the registration authority within 14 days (Book Page 8, Lesson 3)."
  },
  {
    "id": "route-001",
    "topicId": "traffic-routes",
    "page": 9,
    "question": "Which lane must you generally use on open multi-lane roadways in Botswana?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "The left-hand lane; the right-hand lane is reserved for overtaking and turning right"
      },
      {
        "id": "B",
        "text": "The right-hand lane continuously"
      },
      {
        "id": "C",
        "text": "Whichever lane has the smoothest tarmac"
      },
      {
        "id": "D",
        "text": "Straddling both lanes in the middle"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Traffic regulations enforce the 'keep left' rule: drive in the left-hand lane and use the right lane only for overtaking or right turns (Book Page 9, Lesson 4)."
  },
  {
    "id": "route-002",
    "topicId": "traffic-routes",
    "page": 10,
    "question": "Where must you particularly reckon with sudden, dangerous crosswinds?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "When crossing bridges, exiting forest clearings, and when overtaking high-sided commercial vehicles"
      },
      {
        "id": "B",
        "text": "Inside underground city tunnels"
      },
      {
        "id": "C",
        "text": "When stationary in a closed parking garage"
      },
      {
        "id": "D",
        "text": "Only when driving in reverse"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Sudden lateral wind gusts occur when moving from sheltered tree lines into open terrain, on elevated bridges, or passing large lorries (Book Page 10, Lesson 4)."
  },
  {
    "id": "usr-001",
    "topicId": "road-users",
    "page": 71,
    "question": "What must you reckon with when children are standing near the edge of the roadway?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "They may unexpectedly run across the road without paying attention to traffic, or push each other into the road"
      },
      {
        "id": "B",
        "text": "They will always calculate vehicle speed accurately"
      },
      {
        "id": "C",
        "text": "They always obey traffic signals flawlessly"
      },
      {
        "id": "D",
        "text": "They will wait patiently until all traffic passes"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Children have narrower visual fields, cannot accurately gauge approaching car speeds, and act impulsively (Book Page 71, Lesson 8)."
  },
  {
    "id": "usr-002",
    "topicId": "road-users",
    "page": 72,
    "question": "How must you behave towards a pedestrian carrying a white walking stick crossing the roadway?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Reduce speed, prepare to stop, and give them ample time and space to cross safely without sounding your horn"
      },
      {
        "id": "B",
        "text": "Sound your horn loudly to urge them to walk faster"
      },
      {
        "id": "C",
        "text": "Drive around them closely at normal speed"
      },
      {
        "id": "D",
        "text": "Flash high beams continuously"
      }
    ],
    "correctAnswer": "A",
    "explanation": "A white cane identifies a visually impaired person. Drivers must stop and refrain from sounding horns which cause disorientation (Book Page 72, Lesson 8)."
  },
  {
    "id": "man-001",
    "topicId": "driving-manoeuvres",
    "page": 82,
    "question": "When is overtaking strictly prohibited?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "When the road ahead cannot be seen clearly (blind rises, sharp curves), at pedestrian crossings, and where solid white lines divide lanes"
      },
      {
        "id": "B",
        "text": "Whenever driving on open straight highways"
      },
      {
        "id": "C",
        "text": "Only when driving in daylight"
      },
      {
        "id": "D",
        "text": "Whenever another car is behind you"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Overtaking is forbidden across continuous solid barrier lines, on pedestrian crossings, and anywhere forward sight distance is insufficient (Book Page 82, Lesson 9)."
  },
  {
    "id": "man-002",
    "topicId": "driving-manoeuvres",
    "page": 84,
    "question": "What must you do before turning right across oncoming traffic?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Check mirrors, signal right, position vehicle towards the center line, and yield right of way to all oncoming traffic"
      },
      {
        "id": "B",
        "text": "Turn abruptly without checking for oncoming vehicles"
      },
      {
        "id": "C",
        "text": "Sound horn and expect oncoming vehicles to halt"
      },
      {
        "id": "D",
        "text": "Turn from the far left kerb without indicating"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Right turns cross oncoming paths: drivers must position correctly near the road center and wait for clear gaps in oncoming traffic (Book Page 84, Lesson 9)."
  },
  {
    "id": "spec-001",
    "topicId": "special-situations",
    "page": 103,
    "question": "What must you do if you are dazzled by the headlights of an oncoming vehicle at night?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Look towards the left-hand edge of the roadway, guide yourself by the kerb or white edge line, and reduce speed"
      },
      {
        "id": "B",
        "text": "Stare directly into the oncoming high beams"
      },
      {
        "id": "C",
        "text": "Switch your own headlights off completely"
      },
      {
        "id": "D",
        "text": "Close your eyes until the vehicle passes"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Looking at the left roadside edge line avoids direct retinal blinding while keeping your car on course; slow down immediately (Book Page 103, Lesson 11)."
  },
  {
    "id": "spec-002",
    "topicId": "special-situations",
    "page": 104,
    "question": "How do you react if you suddenly encounter dense fog on the highway?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Reduce speed immediately, increase following distance, and switch on dipped headlights (not full beam) and fog lamps"
      },
      {
        "id": "B",
        "text": "Switch on high beams which reflect back like a white wall"
      },
      {
        "id": "C",
        "text": "Accelerate to get through the fog patch faster"
      },
      {
        "id": "D",
        "text": "Stop abruptly in the middle of the fast lane"
      }
    ],
    "correctAnswer": "A",
    "explanation": "High beams reflect off moisture droplets blinding the driver. Dipped beams illuminate beneath the fog bank; lower speed matches visibility (Book Page 104, Lesson 11)."
  },
  {
    "id": "tech-001",
    "topicId": "technical-conditions",
    "page": 113,
    "question": "What is the statutory minimum tyre tread depth required on all road tyres of light motor vehicles?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "At least 1.0 mm (with 1.6 mm recommended) across the central three-quarters of the tyre tread width"
      },
      {
        "id": "B",
        "text": "0.1 mm is sufficient"
      },
      {
        "id": "C",
        "text": "Tyres can be completely smooth without grooves"
      },
      {
        "id": "D",
        "text": "5.0 cm"
      }
    ],
    "correctAnswer": "A",
    "explanation": "Adequate tread depth is essential to disperse rainwater and avoid dangerous aquaplaning (hydroplaning) at speed (Book Page 113, Lesson 13)."
  },
  {
    "id": "tech-002",
    "topicId": "technical-conditions",
    "page": 114,
    "question": "What does it indicate if the footbrake pedal feels 'spongy' and can be pressed down almost to the floorboard?",
    "image": null,
    "options": [
      {
        "id": "A",
        "text": "Air in the hydraulic brake fluid lines or a serious brake fluid leak; the vehicle is unsafe to drive"
      },
      {
        "id": "B",
        "text": "The brakes are in perfect condition"
      },
      {
        "id": "C",
        "text": "The engine oil is too full"
      },
      {
        "id": "D",
        "text": "The power steering belt is loose"
      }
    ],
    "correctAnswer": "A",
    "explanation": "A spongy brake pedal indicates hydraulic pressure failure, air bubbles, or fluid leakage, requiring immediate workshop repair (Book Page 114, Lesson 13)."
  }
];
