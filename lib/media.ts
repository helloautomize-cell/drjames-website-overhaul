/**
 * Dr. James's own films, visual explainers and research, as published on his
 * Instagram (@pallivathukkaljames), LinkedIn and with Badr Al Samaa Royal
 * Hospital. Files live in /public/media and are served from this site: no
 * third-party embeds, no tracking.
 *
 * To add a new post: drop the 1080px WebP in /public/media/explainers/, add one
 * entry to EXPLAINERS (newest first is not required; lists sort by date).
 */

export type TopicId =
  "sugar" | "heart" | "kidney" | "lungs" | "liver" | "thyroid" | "sleep" | "prevent";

export interface Topic {
  id: TopicId;
  label: string;
  line: string;
  /** Condition pages this topic covers; the first is the topic's main page. */
  conditions: string[];
}

export const TOPICS: Topic[] = [
  {
    id: "sugar",
    label: "Blood sugar",
    line: "Diabetes, prediabetes, weight",
    conditions: ["diabetes-and-prediabetes", "weight-management"],
  },
  {
    id: "heart",
    label: "Heart and blood pressure",
    line: "Blood pressure, cholesterol, heart risk",
    conditions: ["high-blood-pressure", "high-cholesterol", "heart-risk-assessment"],
  },
  {
    id: "lungs",
    label: "Lungs and breathing",
    line: "Asthma, coughs, chest infections, flu",
    conditions: ["asthma-and-breathing", "chest-infections-and-pneumonia", "fevers-and-infections"],
  },
  {
    id: "thyroid",
    label: "Thyroid",
    line: "Under and overactive thyroid",
    conditions: ["thyroid-disorders"],
  },
  {
    id: "liver",
    label: "Liver and gut",
    line: "Fatty liver",
    conditions: ["fatty-liver", "digestive-problems"],
  },
  {
    id: "kidney",
    label: "Kidneys",
    line: "Hydration, kidney care",
    conditions: ["kidney-problems"],
  },
  {
    id: "sleep",
    label: "Sleep and energy",
    line: "Tiredness, sleep, anaemia",
    conditions: ["sleep-apnea", "anaemia"],
  },
  {
    id: "prevent",
    label: "Check-ups and prevention",
    line: "Know your numbers, healthy habits",
    conditions: ["preventive-check-ups", "care-for-older-adults"],
  },
];

export const topicById = (id: TopicId) => TOPICS.find((t) => t.id === id)!;

export interface Explainer {
  /** Instagram short code, also the file name. */
  id: string;
  title: string;
  summary: string;
  topic: TopicId;
  /** Main condition page. */
  condition: string;
  /** Matching Health Library guide, linked only once it is published. */
  guide?: string;
  date: string;
  w: number;
  h: number;
  season?: "ramadan";
}

const IG = "https://www.instagram.com/p/";
export const igUrl = (id: string) => `${IG}${id}/`;
export const explainerSrc = (id: string) => `/media/explainers/${id}.webp`;

const P = [869, 1080] as const; // most 2026 posts are 4:5
const S = [1080, 1080] as const;
const e = (
  id: string,
  date: string,
  topic: TopicId,
  condition: string,
  title: string,
  summary: string,
  size: readonly [number, number] = S,
  extra: Partial<Explainer> = {},
): Explainer => ({ id, date, topic, condition, title, summary, w: size[0], h: size[1], ...extra });

export const EXPLAINERS: Explainer[] = [
  e(
    "DhDE2D8RVOZ",
    "2026-12-17",
    "prevent",
    "preventive-check-ups",
    "5 health resolutions your doctor wants you to make",
    "Move every day, build balanced meals, protect your sleep, know your health numbers and stay on track with treatment. Pick one habit you can keep.",
    P,
  ),
  e(
    "Dg7W3W4I3UO",
    "2026-12-14",
    "sugar",
    "diabetes-and-prediabetes",
    "Festive eating with diabetes",
    "Enjoy the celebration and plan your portions: keep regular mealtimes, fill half your plate with vegetables, choose water and keep dessert small.",
    P,
  ),
  e(
    "Dg4P_MVonRF",
    "2026-12-13",
    "lungs",
    "fevers-and-infections",
    "Cold or flu? How quickly did it start?",
    "A cold usually starts gradually with a runny or blocked nose. Flu often starts suddenly with fever, chills and body aches. Symptoms can overlap.",
    P,
  ),
  e(
    "DgwUVKOInlX",
    "2026-12-10",
    "prevent",
    "preventive-check-ups",
    "Unhealthy habits to leave behind",
    "Smoking, sitting for long periods, sugary drinks, late-night scrolling and missed medicines. Choose one habit to change and take the first step today.",
    P,
  ),
  e(
    "DgsG80ytAb4",
    "2026-12-08",
    "sugar",
    "diabetes-and-prediabetes",
    "Diabetes: small changes, better control",
    "Choose water over sugary drinks, keep meals regular and portions balanced, move more and take your medicines as advised. Start with one change.",
    P,
    { guide: "diabetes-treatment-medicines-insulin-lifestyle" },
  ),
  e(
    "DgkULe4tviU",
    "2026-12-05",
    "sleep",
    "sleep-apnea",
    "Still tired after a full night's sleep?",
    "Persistent tiredness can have several causes: poor sleep quality or sleep apnoea, stress, anaemia, thyroid problems and diabetes.",
    [881, 1080],
    { guide: "common-sleep-disorders-symptoms-health-effects" },
  ),
  e(
    "DgUzu7_RbUW",
    "2026-11-29",
    "sugar",
    "weight-management",
    "Unexplained weight gain: is there a medical cause?",
    "Hypothyroidism, PCOS, insulin resistance, some medicines and fluid retention can all cause weight gain. Persistent gain deserves a medical check.",
    P,
    { guide: "why-am-i-gaining-weight-causes" },
  ),
  e(
    "DgPICnnx6O2",
    "2026-11-27",
    "sugar",
    "diabetes-and-prediabetes",
    "When does a diabetic patient need insulin?",
    "Very high sugar, symptoms such as weight loss and thirst, when tablets are not enough, during severe illness or surgery, and always in type 1 diabetes.",
    P,
    { guide: "insulin-for-diabetes-who-needs-it" },
  ),
  e(
    "DgKTvk_RDMc",
    "2026-11-25",
    "thyroid",
    "thyroid-disorders",
    "Thyroid: a small gland with a big role",
    "An underactive thyroid brings low energy, weight gain and feeling cold. An overactive one brings a fast heartbeat, weight loss, feeling hot and tremors.",
    [988, 1080],
    { guide: "hypothyroidism-vs-hyperthyroidism-symptoms" },
  ),
  e(
    "Df4sWWgu9CO",
    "2026-11-18",
    "thyroid",
    "thyroid-disorders",
    "Thyroid health matters",
    "Hypothyroidism, hyperthyroidism and thyroiditis explained side by side. Early diagnosis, regular thyroid tests and follow-up keep the thyroid in balance.",
    S,
    { guide: "thyroiditis-types-symptoms-treatment" },
  ),
  e(
    "Dfy7jG3R_B1",
    "2026-11-16",
    "sugar",
    "diabetes-and-prediabetes",
    "5 foods to limit to reduce diabetes risk",
    "Sugary drinks, sweets, white bread and refined carbs, fried foods and processed snacks. Choose balance more often for better sugar control.",
    P,
    { guide: "can-prediabetes-be-reversed-step-by-step-guide" },
  ),
  e(
    "DfrwDskR78K",
    "2026-11-13",
    "heart",
    "weight-management",
    "Belly fat matters",
    "Excess fat around the abdomen is linked to diabetes, high blood pressure, fatty liver and heart disease. Your waist size can reveal important health risks.",
    [881, 1080],
    { guide: "how-does-obesity-affect-your-health" },
  ),
  e(
    "DflpixDIcM7",
    "2026-11-11",
    "sugar",
    "diabetes-and-prediabetes",
    "When is insulin needed?",
    "In type 1 diabetes insulin is essential. In type 2, treatment may include tablets, insulin or both, and some medicines also support weight loss.",
    [881, 1080],
    { guide: "insulin-for-diabetes-who-needs-it" },
  ),
  e(
    "Dfc-v7MRw1Q",
    "2026-11-07",
    "sleep",
    "anaemia",
    "Low haemoglobin? Find out why.",
    "Tiredness, weakness and shortness of breath can be signs of anaemia. Blood tests check haemoglobin, ferritin and vitamin B12 to find the cause.",
    [881, 1080],
    { guide: "anaemia-causes-symptoms-diagnosis-treatment" },
  ),
  e(
    "DaX5Fd2q4Ne",
    "2026-07-04",
    "liver",
    "fatty-liver",
    "Doctor's advice on fatty liver",
    "Fatty liver disease is often linked to obesity, diabetes and insulin resistance. Early lifestyle changes and good metabolic control can reduce its progression.",
    [863, 1080],
    { guide: "fatty-liver-with-diabetes-and-cholesterol" },
  ),
  e(
    "DaKDmGloXWc",
    "2026-06-29",
    "sugar",
    "weight-management",
    "Weight is more than a number",
    "Obesity is a medical condition that raises the risk of high blood pressure, diabetes and heart disease. Losing even a modest amount of weight can help.",
    [863, 1080],
    { guide: "obesity-weight-management" },
  ),
  e(
    "DaI5TLPuctm",
    "2026-06-28",
    "sleep",
    "sleep-apnea",
    "Is your smartphone affecting your sleep?",
    "Using your phone before bed can delay sleep, reduce its quality, increase fatigue and affect hormones and metabolism. Try 30 to 60 screen-free minutes first.",
    [863, 1080],
  ),
  e(
    "DaFnW33ox26",
    "2026-06-27",
    "sugar",
    "diabetes-and-prediabetes",
    "The hidden effects of diabetes",
    "Uncontrolled diabetes can damage the eyes, kidneys, nerves, heart and blood vessels, even when no symptoms are present.",
    [863, 1080],
    { guide: "diabetes-and-kidney-problems" },
  ),
  e(
    "DaCTerGIJq_",
    "2026-06-26",
    "heart",
    "high-cholesterol",
    "Cholesterol: the hidden risk",
    "High cholesterol can build plaque in the blood vessels and raise the risk of heart attack and stroke, usually without any symptoms.",
    [915, 1080],
    { guide: "cholesterol-lipids-explained-ldl-hdl-triglycerides" },
  ),
  e(
    "DZuhK_2Ix-9",
    "2026-06-18",
    "heart",
    "high-cholesterol",
    "High cholesterol doesn't hurt",
    "It causes no pain, but it can silently narrow your arteries and raise the risk of heart attack, stroke and heart disease. Regular checks find it early.",
    [863, 1080],
    { guide: "tips-to-lower-cholesterol" },
  ),
  e(
    "DZickOvR1ra",
    "2026-06-13",
    "heart",
    "heart-risk-assessment",
    "The waist that warns you",
    "The most dangerous fat in your body may be the fat around your waist. It is linked to diabetes, heart disease, high blood pressure and high cholesterol.",
    [863, 1080],
  ),
  e(
    "DZdL9MbOjjq",
    "2026-06-11",
    "thyroid",
    "thyroid-disorders",
    "Are you always tired?",
    "Weight gain, fatigue, hair loss and mood changes should not be ignored. A thyroid and hormonal assessment can find the cause.",
    [863, 1080],
    { guide: "normal-thyroid-test-still-feel-unwell" },
  ),
  e(
    "DZSIeBjoYRc",
    "2026-06-07",
    "liver",
    "fatty-liver",
    "Protect your liver before symptoms appear",
    "Fatty liver often develops silently in its early stages. The good news is that it can often be prevented or reversed with healthy lifestyle changes.",
    [863, 1080],
    { guide: "fatty-liver-disease-causes-symptoms-and-how-to-reverse-it" },
  ),
  e(
    "DZNIIIbovBX",
    "2026-06-05",
    "kidney",
    "kidney-problems",
    "Summer hydration and kidney health",
    "Drink enough water through the day, eat water-rich fruit and vegetables, and limit caffeine and sugary drinks to support your kidneys in the heat.",
    [863, 1080],
    { guide: "kidney-health-101-warning-signs-you-shouldnt-overlook" },
  ),
  e(
    "DZIJsVUIyXP",
    "2026-06-03",
    "sugar",
    "diabetes-and-prediabetes",
    "Silent complications of uncontrolled diabetes",
    "Eye damage, heart disease and kidney damage can develop quietly. Regular blood sugar checks and timely care protect them.",
    [863, 1080],
    { guide: "diabetes-and-kidney-problems" },
  ),
  e(
    "DZCcLDxInSK",
    "2026-06-01",
    "prevent",
    "preventive-check-ups",
    "Know your 5 numbers",
    "Blood pressure, blood sugar, cholesterol, BMI and waist circumference. Small numbers with a big impact on your health.",
    S,
    { guide: "diabetes-bp-cholesterol-targets" },
  ),
  e(
    "DWF5GKVCLmX",
    "2026-03-20",
    "sugar",
    "diabetes-and-prediabetes",
    "5 common diabetes myths",
    "Taking medicine is not a licence to eat anything, insulin does not mean diabetes is severe, sugar is not the only cause, herbs do not cure it, and feeling fine is not proof.",
    S,
    { guide: "feel-fine-with-prediabetes-myths-warning-signs" },
  ),
  e(
    "DWDUVLCCFeq",
    "2026-03-19",
    "sugar",
    "weight-management",
    "Obesity and SGLT2 inhibitors: a combined approach",
    "Modern diabetes care treats obesity as a core cause, aims for 10 to 15 percent weight loss where suitable, and uses SGLT2 medicines earlier to protect the heart and kidneys.",
    S,
    { guide: "weight-loss-medication-type-2-diabetes" },
  ),
  e(
    "DWAvhgqCH2V",
    "2026-03-18",
    "heart",
    "high-blood-pressure",
    "Hypertension and heart disease risk",
    "High blood pressure is a constant strain on your heart and blood vessels. Over time it stiffens the arteries and raises the risk of heart attack, stroke and heart failure.",
    S,
    { guide: "why-high-blood-pressure-has-no-symptoms-silent-killer" },
  ),
  e(
    "DV-Kr-3iB7a",
    "2026-03-17",
    "sugar",
    "diabetes-and-prediabetes",
    "The future of diabetes care is digital",
    "Continuous glucose monitors, smart insulin pens, closed-loop systems and apps that let your doctor review your readings remotely.",
    S,
    { guide: "cgm-vs-a1c-prediabetes-early-detection" },
  ),
  e(
    "DV81GnViF-F",
    "2026-03-16",
    "thyroid",
    "thyroid-disorders",
    "Thyroid disorders: when to suspect them",
    "Unexplained weight change, persistent fatigue, hair thinning, irregular periods, palpitations or feeling unusually cold or hot. A simple TSH test can check.",
    S,
    { guide: "how-often-thyroid-tests-repeated" },
  ),
  e(
    "DV7pPtYiNlG",
    "2026-03-16",
    "thyroid",
    "thyroid-disorders",
    "Hypothyroidism and fatigue during fasting",
    "Changes in sleep and routine in Ramadan can increase tiredness. Hydrate between iftar and suhoor, eat balanced meals and take medicines as advised.",
    S,
    { season: "ramadan" },
  ),
  e(
    "DV536fhCCOy",
    "2026-03-15",
    "sugar",
    "diabetes-and-prediabetes",
    "Doctor's advice for a healthier Ramadan",
    "If you have diabetes or another condition, do not skip suhoor, choose balanced iftar meals, stay hydrated and monitor your blood sugar.",
    S,
    { season: "ramadan" },
  ),
  e(
    "DVjdEb5iPyI",
    "2026-03-06",
    "thyroid",
    "thyroid-disorders",
    "Suhoor and iftar tips for thyroid patients",
    "Protein-rich suhoor, whole grains and fibre, good hydration between iftar and suhoor, and regular sleep to support hormonal balance.",
    S,
    { season: "ramadan" },
  ),
  e(
    "DVDSd3MiKPo",
    "2026-02-22",
    "sugar",
    "diabetes-and-prediabetes",
    "Normal sugar readings do not mean diabetes is cured",
    "Diabetes is a chronic condition. Even when readings are normal, ongoing treatment and monitoring are still needed.",
    S,
    { guide: "hba1c-rising-on-diabetes-medication" },
  ),
  e(
    "DU4qwIbkV65",
    "2026-02-18",
    "kidney",
    "kidney-problems",
    "Hydration during non-fasting hours",
    "Too little fluid can cause fatigue, headaches, dizziness and constipation. Sip water through the evening and limit caffeine and sugary drinks.",
    S,
    { season: "ramadan" },
  ),
  e(
    "DU2Sh-CiNM-",
    "2026-02-17",
    "heart",
    "high-blood-pressure",
    "Hypertension during Ramadan: myth vs fact",
    "Fasting does not automatically lower blood pressure, and blood pressure medicines should never be stopped during Ramadan without medical advice.",
    S,
    { season: "ramadan" },
  ),
  e(
    "DU01Y8SiF-j",
    "2026-02-16",
    "heart",
    "high-blood-pressure",
    "Managing blood pressure during Ramadan",
    "Continue prescribed medicines as advised, limit salt at suhoor and iftar, avoid fried and processed foods, and stay hydrated between iftar and suhoor.",
    S,
    { season: "ramadan" },
  ),
  e(
    "DUX__gGCCfv",
    "2026-02-05",
    "prevent",
    "preventive-check-ups",
    "Your best defence against silent diseases",
    "Regular check-ups find problems early, control long-term conditions better, reduce complications and track your health over time.",
    S,
  ),
  e(
    "DUSqFKtiJ0q",
    "2026-02-03",
    "lungs",
    "asthma-and-breathing",
    "Breathe better with proper asthma care",
    "Incorrect inhaler technique can reduce how well the medicine works. Regular follow-up helps maintain control and prevent attacks.",
    S,
    { guide: "asthma-symptoms-triggers-relief" },
  ),
  e(
    "DUJG0gXiBO9",
    "2026-01-30",
    "lungs",
    "chest-infections-and-pneumonia",
    "A persistent cough deserves proper evaluation",
    "Asthma, acid reflux, post-nasal drip and some medicines can all cause a lasting cough. Be concerned if it is dry, persistent or disturbs your sleep.",
    S,
    { guide: "cough-and-breathlessness-for-weeks" },
  ),
  e(
    "DUBA3dtCAe5",
    "2026-01-27",
    "thyroid",
    "thyroid-disorders",
    "Thyroid awareness",
    "Thyroid disorders are common and often silent, but they are easy to detect with simple blood tests. Early detection leads to better treatment.",
    S,
    { guide: "thyroid-treatment-monitoring-follow-up" },
  ),
  e(
    "DTxZi44CEuc",
    "2026-01-21",
    "prevent",
    "preventive-check-ups",
    "The impact of daily movement on health",
    "Regular physical activity supports the heart, joints and overall wellbeing. Even walking or stretching helps reduce the risks of a sedentary lifestyle.",
    S,
  ),
  e(
    "DTr3aiTCN4n",
    "2026-01-19",
    "kidney",
    "kidney-problems",
    "Water is essential for proper hydration",
    "Water supports hydration and overall health, while frequent sugary drinks can raise the risk of obesity and diabetes.",
    S,
  ),
  e(
    "DTh-DU_iII6",
    "2026-01-15",
    "sleep",
    "sleep-apnea",
    "Screen time and your health",
    "Too much screen time can affect sleep, posture, eyes and mental wellbeing. Limiting screens before bed can improve sleep quality.",
    S,
  ),
  e(
    "DTey-dSCJKU",
    "2026-01-14",
    "sugar",
    "diabetes-and-prediabetes",
    "Diabetes can be silent",
    "Many people live with high blood sugar for years without symptoms. Routine screening is recommended for adults, especially after 35 or with risk factors.",
    S,
    { guide: "diabetes-and-prediabetes-early-warning-signs-you-shouldnt-ignore" },
  ),
  e(
    "DTcI81gCNAS",
    "2026-01-13",
    "lungs",
    "chest-infections-and-pneumonia",
    "Healthy lung or pneumonia?",
    "In pneumonia, infection fills the air sacs with fluid and makes breathing harder. Early diagnosis improves recovery and reduces the risk of severe disease.",
    S,
    { guide: "when-to-see-doctor-for-shortness-of-breath" },
  ),
  e(
    "DTKU5qbCJk7",
    "2026-01-06",
    "sleep",
    "sleep-apnea",
    "How sleep and stress affect your health",
    "Poor sleep raises hunger hormones and weight gain, and chronic stress affects blood sugar. Aim for 7 to 8 hours and keep fixed sleep times.",
    S,
  ),
  e(
    "DTHo7xOiEZA",
    "2026-01-05",
    "lungs",
    "asthma-and-breathing",
    "Tips to manage asthma better",
    "Avoid dust and strong smells, use your inhaler correctly, take your treatment consistently and control indoor allergens.",
    S,
    { guide: "asthma-symptoms-triggers-relief" },
  ),
  e(
    "DTFitLDCOlo",
    "2026-01-04",
    "lungs",
    "fevers-and-infections",
    "Why get the flu vaccine?",
    "It helps protect you from seasonal flu, reduces the risk of serious illness and keeps the people around you safer. Recommended every year.",
    S,
  ),
  e(
    "DTABeUHCDYp",
    "2026-01-02",
    "heart",
    "high-blood-pressure",
    "Monitor your blood pressure",
    "Regular blood pressure monitoring helps detect hypertension early and prevent long-term complications.",
    S,
    { guide: "smartwatch-vs-cuff-blood-pressure-accuracy" },
  ),
  e(
    "DStYj65iB34",
    "2025-12-26",
    "prevent",
    "preventive-check-ups",
    "Lifestyle modification for lasting health",
    "Medicines work best alongside healthy daily habits. Water, regular routines and physical activity all support long-term metabolic and heart health.",
    S,
  ),
  e(
    "DSoPAY8iG9m",
    "2025-12-24",
    "sugar",
    "diabetes-and-prediabetes",
    "Injection techniques",
    "Keep good skin hygiene, choose the right site and angle, rotate injection sites regularly and follow your doctor's guidance.",
    S,
    { guide: "starting-insulin-types-timing-injection-technique" },
  ),
  e(
    "DSkP1UBiNRF",
    "2025-12-22",
    "lungs",
    "asthma-and-breathing",
    "How to use your inhaler correctly",
    "Shake it, remove the cap, breathe out, press and breathe in slowly, hold your breath for 10 seconds, then breathe out slowly.",
    S,
    { guide: "still-short-of-breath-with-inhaler" },
  ),
  e(
    "DSH7IEfiMuS",
    "2025-12-11",
    "lungs",
    "chest-infections-and-pneumonia",
    "Know the signs. Protect your lungs.",
    "Avoid smoking and second-hand smoke, wear a mask in dust or pollution, keep your home ventilated, and get checked if a cough lasts more than two weeks.",
    S,
    { guide: "cough-and-breathlessness-for-weeks" },
  ),
  e(
    "DSE0aXpCGAo",
    "2025-12-10",
    "lungs",
    "asthma-and-breathing",
    "Early signs of an asthma attack",
    "Chest tightness, short shallow breathing, wheezing, a racing heartbeat and night-time cough. Your body warns you early, so act before it becomes an emergency.",
    S,
    { guide: "asthma-symptoms-triggers-relief" },
  ),
  e(
    "DR_aZAcCE7y",
    "2025-12-08",
    "lungs",
    "chest-infections-and-pneumonia",
    "Smoker's cough: what every smoker needs to know",
    "A smoker's cough is the body trying to clear tar and toxins. Over time the airways' cleaning hairs are damaged and mucus builds up. Quitting is the strongest step.",
    S,
    { guide: "asthma-vs-copd-difference-symptoms" },
  ),
  e(
    "DR6qbKgiFTv",
    "2025-12-06",
    "lungs",
    "fevers-and-infections",
    "Your best defence against the flu",
    "The flu vaccine strengthens your defences, protects the people around you, and is updated every year because flu viruses change.",
    S,
  ),
  e(
    "DRuqOhWjEx4",
    "2025-12-01",
    "lungs",
    "chest-infections-and-pneumonia",
    "Bronchitis: acute or chronic?",
    "Acute bronchitis lasts 1 to 3 weeks, often after a cold or flu. Chronic bronchitis lasts 3 months or more, is linked to smoking and is part of COPD.",
    S,
  ),
  e(
    "DPp3rxsEXuQ",
    "2025-10-11",
    "lungs",
    "asthma-and-breathing",
    "The asthma diet",
    "Fruit and vegetables, omega-3 foods, whole grains and nuts can support lung health. Limit processed and fried foods, sulfites and sugary drinks.",
    S,
  ),
  e(
    "DPnWY6siCAh",
    "2025-10-10",
    "lungs",
    "asthma-and-breathing",
    "Inhaler techniques",
    "Common mistakes like not shaking the inhaler, breathing in too fast or not holding your breath stop the medicine reaching your lungs.",
    S,
    { guide: "still-short-of-breath-with-inhaler" },
  ),
  e(
    "DPaNfP1kjoN",
    "2025-10-05",
    "lungs",
    "asthma-and-breathing",
    "Understanding asthma",
    "In asthma the airway muscles tighten, the lining swells and mucus builds up, making the airways narrow. Triggers include dust, smoke, cold air, pollen and exercise.",
    S,
    { guide: "asthma-symptoms-triggers-relief" },
  ),
];

export interface Film {
  slug: string;
  title: string;
  summary: string;
  topic: TopicId;
  condition?: string;
  date: string;
  /** seconds */
  duration: number;
  w: number;
  h: number;
  kind: "Dr. James" | "Film" | "Animated" | "Patients" | "Event";
  /** WebVTT captions shipped beside the film. */
  captions?: boolean;
  transcript?: string;
  quote?: string;
  chapters?: { t: number; label: string; sub: string }[];
  instagram?: string;
  /** Language note shown under the film when it is not English. */
  language?: string;
}

export const filmSrc = (slug: string) => `/media/films/${slug}.mp4`;
export const filmPoster = (slug: string) => `/media/films/${slug}.jpg`;
export const filmCaptions = (slug: string) => `/media/films/${slug}.en.vtt`;

export const FILMS: Film[] = [
  {
    slug: "diabetes-story",
    title: "The signs he missed",
    summary:
      "A pastry chef misses the early signs of diabetes: tiredness, frequent urination, blurred vision and weight loss. At the clinic he learns it can be managed.",
    topic: "sugar",
    condition: "diabetes-and-prediabetes",
    date: "2026-11-14",
    duration: 103,
    w: 720,
    h: 720,
    kind: "Film",
    captions: true,
    instagram: "DfuchIZTHz9",
    quote: "Sugar was part of my world.",
    chapters: [
      { t: 0, label: "A life of sweetness", sub: "Before" },
      { t: 17, label: "The signs he missed", sub: "Tired, thirsty, blurred vision" },
      { t: 37.5, label: "The diagnosis", sub: "At the clinic" },
      { t: 56, label: "A plan he can keep", sub: "Food, movement, care" },
      { t: 87.5, label: "Get screened", sub: "For those who love you" },
    ],
    transcript:
      "I was always surrounded by sweetness. As a pastry chef, sugar was part of my world. Every cake, every dessert, every little taste brought me happiness. But somewhere along the way, I forgot to take care of myself. The signs were there. I just never noticed them. I was always tired. I felt the need to use the restroom more often than usual. My vision became blurry and I was losing weight without even trying. I kept telling myself it was just stress. Just another busy day. Until one day, I realized these were warning signs of diabetes. I was scared. Scared of what the results might say. Scared of how my life might change. And when the doctor told me I was at risk of diabetes, I didn't know what to think. Then he said something that gave me hope. With the right food, regular exercise, medical guidance and proper care, I could take control of my health. And when my little girl offered me something she had made with so much love, how could I say no? I took just a little and smiled. Because now I know how to make better choices for my health. And I want to be there for every little moment of her life. I once thought my health was only about me. But now I know diabetes doesn't just affect you. It affects those who love you. Don't wait. Get screened. Take care of yourself for those who love you.",
  },
  {
    slug: "small-habits",
    title: "Small habits for a healthier year",
    summary:
      "Dr. James on four habits you can keep: enough water, 20 minutes of movement, 6 to 7 hours of sleep, portion control, and a yearly check-up in January.",
    topic: "prevent",
    condition: "preventive-check-ups",
    date: "2026-01-01",
    duration: 103,
    w: 720,
    h: 1280,
    kind: "Dr. James",
    captions: true,
    instagram: "DS9EWTziGAK",
    quote: "Sleep is the best medicine and investment for the year.",
    transcript:
      "Let's be honest, every year we make New Year resolutions and forget them by February. It happens to all. Let's be different in 2026. Let's focus on achievable, small, healthy lifestyle measures. We often underestimate water intake. Adequate hydration helps our digestion. It helps us to have glowing skin and is good for our mood. Always try to drink 6 to 8 glasses of water a day. Try to carry a bottle of water. It enhances our water intake. Regarding workouts, just try to do 20 minutes of mild to moderate exercise, stretches or movements. You don't need to do intense exercise, but be consistent in your workouts. Sleep is the best medicine and investment for 2026. Try to have 6 to 7 hours of sleep, which will help us to have a good metabolism and hormone levels. It also gives you energy and a good mood. Don't be strict on your diet. Keep portion control. Add more fruits and vegetables and cut down your sugars. Finally, 2026 is here. Let's all do an annual health check-up in January itself. Let us start with small steps that will make us healthy. Wishing you all a wonderful 2026.",
  },
  {
    slug: "ramadan-with-diabetes",
    title: "Fasting safely with diabetes",
    summary:
      "Dr. James on Ramadan with diabetes: hydrate well, never skip suhoor, know the signs of low sugar, when to break the fast, and why doses may need adjusting.",
    topic: "sugar",
    condition: "diabetes-and-prediabetes",
    date: "2026-03-12",
    duration: 84,
    w: 720,
    h: 1280,
    kind: "Dr. James",
    captions: true,
    instagram: "DVyLJ8oiBgs",
    quote: "Always consult your doctor when you are in doubt.",
    transcript:
      "Assalamu alaikum. I am Dr. James from Badr Al Samaa Royal Hospital. I am an internist. I would like to give you a few tips if you are planning to fast during this Ramadan and if you are a diabetic. Make sure you hydrate very well. Try to avoid sugary, artificial juices. Make sure you are having your suhoor, which is a very important meal of the day, because many people forget to take suhoor. Always try to have high-protein, low-sugar items at suhoor time, and drink a lot of water. The most important thing a diabetic should be careful about is to avoid hypoglycaemia. How will you find out about hypoglycaemia? People will have heavy sweating, severe dizziness and hypoglycaemic feelings. When you have these feelings, make sure you check your sugar with a blood sugar measurement. If you find it very low or very high, you should break the fast and contact the doctor, and take immediate measures to avoid further hypoglycaemia. The most important aspect of diabetes management during Ramadan is to modify your doses or the timing of your medication. Always consult your doctor when you are in doubt, and continue your Ramadan fasting. Wish you all the best.",
  },
  {
    slug: "weight-is-treatable",
    title: "Weight is treatable",
    summary:
      "Obesity is more than extra weight: it raises the risk of diabetes, heart disease and high blood pressure. Treatment is planned around your health and history.",
    topic: "sugar",
    condition: "weight-management",
    date: "2026-11-22",
    duration: 36,
    w: 712,
    h: 1264,
    kind: "Animated",
    captions: true,
    instagram: "DgCgT0-xz-b",
    quote: "Obesity is more than extra weight.",
    transcript:
      "So, how has your weight loss journey been going? Dr. James, I have tried everything for weight loss but nothing works. I see. Let's look at your treatment plan and adjust it. Obesity is more than extra weight. It increases your risk of diabetes, heart disease and high blood pressure. I see. But with the right treatment, we can manage it. Today we have several effective treatments for obesity, including personalized diet plans, weight loss medications. The right treatment depends on your health, weight and medical history. Let's find what works best for you.",
  },
  {
    slug: "what-insulin-does",
    title: "What insulin actually does",
    summary:
      "Think of insulin as a key: it moves sugar from the blood into the cells for energy. Everyone with type 1 diabetes needs it, and some people with type 2.",
    topic: "sugar",
    condition: "diabetes-and-prediabetes",
    date: "2026-11-09",
    duration: 26,
    w: 712,
    h: 1264,
    kind: "Animated",
    captions: true,
    instagram: "DfhL9FUxLzt",
    quote: "Think of insulin as a key.",
    transcript:
      "Hi, I'm Dr. James. Ever wondered what insulin actually does? Think of it as a key. It helps sugar move from your blood into your cells, where it can be used for energy. People with type 1 diabetes need insulin every day. With type 2 diabetes, some people also need insulin to keep their blood sugar in a healthy range. Follow me for more.",
  },
  {
    slug: "patients-share",
    title: "Patients share their experience",
    summary:
      "Patients of Dr. James at Badr Al Samaa Royal Hospital talk about their care and recovery, in their own words.",
    topic: "prevent",
    date: "2026-12-18",
    duration: 145,
    w: 720,
    h: 1280,
    kind: "Patients",
    language: "Spoken in Hindi and Urdu",
  },
  {
    slug: "diabetes-forum",
    title: "Diabetes Education and Support Forum",
    summary:
      "Badr Al Samaa Royal Hospital hosted a diabetes education forum with specialists and patients, and launched its Diabetic Club.",
    topic: "sugar",
    condition: "diabetes-and-prediabetes",
    date: "2026-01-20",
    duration: 62,
    w: 360,
    h: 640,
    kind: "Event",
    instagram: "DTueFH5iAKD",
    language: "Music only, no speech",
  },
];

export const filmBySlug = (slug: string) => FILMS.find((f) => f.slug === slug)!;

/** Films that teach (shown in shelves); patients and events have their own places. */
export const TEACHING_FILMS = FILMS.filter((f) => f.kind !== "Patients" && f.kind !== "Event");

export const byDate = <T extends { date: string }>(a: T, b: T) => b.date.localeCompare(a.date);

export function explainersFor(opts: { topic?: TopicId; condition?: string; season?: "ramadan" }) {
  return EXPLAINERS.filter(
    (x) =>
      (!opts.topic || x.topic === opts.topic) &&
      (!opts.condition || x.condition === opts.condition) &&
      (!opts.season || x.season === opts.season),
  ).sort(byDate);
}

/** Explainers for a condition page: its own posts first, then its topic's. */
export function explainersForCondition(slug: string, limit = 10) {
  const own = EXPLAINERS.filter((x) => x.condition === slug).sort(byDate);
  const topic = TOPICS.find((t) => t.conditions.includes(slug));
  const more = topic
    ? EXPLAINERS.filter((x) => x.topic === topic.id && x.condition !== slug).sort(byDate)
    : [];
  return [...own, ...more].slice(0, limit);
}

export function filmsForCondition(slug: string) {
  const topic = TOPICS.find((t) => t.conditions.includes(slug));
  return TEACHING_FILMS.filter(
    (f) => f.condition === slug || (topic && f.topic === topic.id && !f.condition),
  ).sort(byDate);
}

export const fmtMonth = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

export const fmtDuration = (s: number) =>
  `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;

/** The 2026 peer-reviewed paper. Volume and DOI are left out until confirmed. */
export const PAPER = {
  title:
    "Determinants of healthcare infrastructure rebuilding in the MENA region post-conflict: a scoping review",
  authors: ["James Kumar Pallivathukkal", "Afsal K. T.", "Alwina Alex", "Divya Anu", "Remya Venu"],
  journal: "Journal of Health and Education",
  publisher: "Health and Education Research Network, Islamabad",
  affiliation: "Badr Al Samaa Royal Hospital, Muscat",
  published: "2026-09-15",
  url: "https://johe.pk/index.php/JHE/article/view/JOHE202606",
  licence: "Open access, CC BY-NC-ND 4.0",
  sources: 41,
  records: 3477,
  lead: "Dr. James led a review of 41 sources on what helps hospitals and health services recover after conflict in the Middle East and North Africa. It found that buildings alone are not enough: security, governance, financing and people decide whether rebuilt facilities work.",
  domains: [
    "Security and political access",
    "Legitimate governance and coordination",
    "Sustainable financing",
    "Keeping and bringing back the health workforce",
    "Networked facilities and utilities",
    "Data and learning",
    "Equity and local ownership",
  ],
  gates: [
    { t: "Gate 1", d: "Political and security feasibility" },
    { t: "Gate 2", d: "Capacity to implement" },
    { t: "Gate 3", d: "Rebuilding services as a network" },
  ],
  abstract:
    "Armed conflict damages facilities but also fractures governance, financing, workforces, supply systems and public trust. Following JBI guidance and PRISMA-ScR, the review searched PubMed/MEDLINE, Europe PMC and OpenAlex from 2015 to 2026, with WHO, World Bank and UN sources. Of 3,477 records identified, 41 sources were included, with evidence concentrated on Syria and Palestine/Gaza. Seven interacting determinant domains emerged. Physical capital was necessary but repeatedly rendered ineffective by insecurity, fragmented authority, unpaid staff, blocked procurement or absent utilities. Rebuilding should be treated as a sequenced political-institutional programme rather than a construction portfolio, using a three-gate model with equity and accountability as cross-cutting safeguards.",
  citation:
    "Pallivathukkal JK, Afsal KT, Alex A, Anu D, Venu R. Determinants of healthcare infrastructure rebuilding in the MENA region post-conflict: a scoping review. Journal of Health and Education. 2026.",
};

/** Google listing aggregate. Update the numbers and the date together. */
export const REVIEWS = {
  rating: 4.9,
  count: 501,
  checked: "December 2026",
  topics: [
    { label: "Clear explanations", n: 34 },
    { label: "Diagnosis", n: 34 },
    { label: "Attentive listener", n: 14 },
  ],
};

export const TALKS = [
  {
    date: "Jan 2021",
    title: "COVID-19 vaccine talk, in Malayalam",
    body: "A televised talk answering community questions about the vaccines.",
  },
  {
    date: "Sep 2023",
    title: "Keynote, Oman Health Exhibition",
    body: "On predictive analysis and the shift towards proactive care.",
    img: {
      src: "/media/photos/keynote-2023.webp",
      w: 1024,
      h: 496,
      alt: "Dr. James speaking on stage at the Oman Health Exhibition in front of a slide on predictive analysis",
    },
  },
  {
    date: "May 2025",
    title: "Presenting at a medical meeting",
    body: "Continuing medical education for fellow doctors.",
    img: {
      src: "/media/photos/conference-2025.webp",
      w: 750,
      h: 750,
      alt: "Dr. James presenting to doctors at a medical meeting",
    },
  },
  {
    date: "Jan 2026",
    title: "Diabetes Education and Support Forum",
    body: "Hosted at Badr Al Samaa Royal Hospital with specialists and patients.",
    film: "diabetes-forum",
  },
  {
    date: "Sep 2026",
    title: "Scoping review published",
    body: "Journal of Health and Education.",
    href: "#research",
  },
];

/** Ramadan start and Eid al-Fitr (expected dates; adjust when announced). */
const RAMADAN = [
  { start: "2027-02-08", eid: "2027-03-10" },
  { start: "2028-01-28", eid: "2028-02-27" },
  { start: "2029-01-16", eid: "2029-02-15" },
];

/** True from four weeks before Ramadan until Eid al-Fitr. */
export function ramadanSeason(now = new Date()) {
  return RAMADAN.some(({ start, eid }) => {
    const s = new Date(`${start}T00:00:00Z`).getTime() - 28 * 864e5;
    const e = new Date(`${eid}T23:59:59Z`).getTime();
    return now.getTime() >= s && now.getTime() <= e;
  });
}
