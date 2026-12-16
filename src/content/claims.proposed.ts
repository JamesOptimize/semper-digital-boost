/**
 * Wording drafted for the new service and condition pages. None of it was on the site
 * before these pages were built, so every entry is "pending" and renders nowhere on the
 * live site until Dr. Scrimo approves it (docs/claims-for-dr-scrimo.md).
 */
import type { Claim } from "./claims";

function proposed(id: string, text: string, usedIn: string[]): Claim {
  return { id, text, usedIn, status: "pending", approvedBy: null, approvedOn: null };
}

const RED_FLAG_LEAD =
  "Chiropractic care is not the right first step for every problem. Call your medical doctor, or 911 in an emergency, if you notice any of the following:";

function condition(
  slug: string,
  parts: {
    meta: string;
    what: string[];
    causesLead: string;
    causes: string[];
    approach: string[];
    redFlags: string[];
    redFlagsClose: string;
  },
): Claim[] {
  const page = `/conditions/${slug}`;
  const out: Claim[] = [proposed(`cond-${slug}-meta`, parts.meta, [`${page} — search result description`])];
  parts.what.forEach((t, i) => out.push(proposed(`cond-${slug}-what-${i + 1}`, t, [`${page} — what it is`])));
  out.push(proposed(`cond-${slug}-causes-lead`, parts.causesLead, [`${page} — common causes`]));
  parts.causes.forEach((t, i) => out.push(proposed(`cond-${slug}-causes-${i + 1}`, t, [`${page} — common causes`])));
  parts.approach.forEach((t, i) => out.push(proposed(`cond-${slug}-approach-${i + 1}`, t, [`${page} — how care approaches it`])));
  out.push(proposed(`cond-${slug}-redflags-lead`, RED_FLAG_LEAD, [`${page} — when to see a medical doctor`]));
  parts.redFlags.forEach((t, i) => out.push(proposed(`cond-${slug}-redflags-${i + 1}`, t, [`${page} — when to see a medical doctor`])));
  out.push(proposed(`cond-${slug}-redflags-close`, parts.redFlagsClose, [`${page} — when to see a medical doctor`]));
  return out;
}

export const PROPOSED_CLAIMS: Claim[] = [
  /* ---------- Service pages: opening lines and search descriptions ---------- */
  proposed(
    "svc-page-family-intro",
    "One doctor for the whole household. Dr. Scrimo examines and adjusts every patient himself, and each visit is planned around the person on the table, whether that is a newborn, a teenager or a grandparent.",
    ["/services/family-chiropractic — opening"],
  ),
  proposed(
    "svc-page-family-meta",
    "Family chiropractic in Roswell, GA with Dr. Thomas Scrimo. One doctor for every age, with a new patient exam before any care begins.",
    ["/services/family-chiropractic — search result description"],
  ),
  proposed(
    "svc-page-sports-intro",
    "Sports chiropractic at Semper starts with how you move. Dr. Scrimo holds the Certified Chiropractic Sports Physician credential and builds each plan around your sport, your season and the demands you put on your body.",
    ["/services/sports-chiropractic — opening"],
  ),
  proposed(
    "svc-page-sports-meta",
    "Sports chiropractic in Roswell, GA from a Certified Chiropractic Sports Physician. Movement-based exams and plans built around your season.",
    ["/services/sports-chiropractic — search result description"],
  ),
  proposed(
    "svc-page-prenatal-intro",
    "Pregnancy changes how your body carries load week by week. Dr. Scrimo is Webster Certified and uses gentle, low-force techniques, with positioning adapted for each stage of pregnancy.",
    ["/services/prenatal-chiropractic — opening"],
  ),
  proposed(
    "svc-page-prenatal-meta",
    "Prenatal chiropractic in Roswell, GA with Webster Certified Dr. Thomas Scrimo. Gentle, low-force care adapted to each stage of pregnancy.",
    ["/services/prenatal-chiropractic — search result description"],
  ),
  proposed(
    "svc-page-prenatal-coordination",
    "Chiropractic care during pregnancy works alongside your prenatal care, not in place of it. Tell your OB-GYN or midwife that you are seeing a chiropractor, and tell us about any complications or restrictions they have discussed with you.",
    ["/services/prenatal-chiropractic — who it helps"],
  ),
  proposed(
    "svc-page-pediatric-intro",
    "Children are not small adults, and they are not adjusted like adults. Dr. Scrimo uses light, low-force techniques for infants and children, and a parent is in the room for every visit.",
    ["/services/pediatric-chiropractic — opening"],
  ),
  proposed(
    "svc-page-pediatric-meta",
    "Pediatric chiropractic in Roswell, GA with Dr. Thomas Scrimo. Light, low-force care for infants and children, with a parent in the room.",
    ["/services/pediatric-chiropractic — search result description"],
  ),
  proposed(
    "svc-page-pediatric-coordination",
    "Chiropractic care for children works alongside your pediatrician, not in place of them. Fever, infection, feeding problems and developmental concerns should always be assessed by your child's medical doctor.",
    ["/services/pediatric-chiropractic — who it helps"],
  ),
  proposed(
    "svc-page-veteran-intro",
    "Semper Chiropractic is owned and run by a Marine veteran. Care for service members, veterans and first responders is direct and accountable: one doctor, a clear plan, and progress you can measure.",
    ["/services/veteran-chiropractic — opening"],
  ),
  proposed(
    "svc-page-veteran-meta",
    "Chiropractic care in Roswell, GA for veterans, service members and first responders, from Marine veteran Dr. Thomas Scrimo.",
    ["/services/veteran-chiropractic — search result description"],
  ),

  /* ---------- Condition pages ---------- */
  ...condition("back-pain", {
    meta: "Back pain care in Roswell, GA. What causes back pain, how chiropractic care approaches it, and when to see a medical doctor instead.",
    what: [
      "Back pain is discomfort anywhere from the base of the ribs to the top of the hips. It can feel like a dull ache, a sharp catch when you bend or twist, or stiffness that is worst first thing in the morning. Most people have at least one episode in their life, and most episodes are mechanical, meaning they come from the joints, discs, muscles and ligaments of the spine rather than from a disease.",
      "Back pain is usually described by how long it has lasted. Acute back pain has been present for less than six weeks. Pain that lasts longer than twelve weeks is called chronic. Knowing which one you have helps set realistic expectations for recovery.",
    ],
    causesLead: "A single cause is not always found, but these are the patterns we see most often:",
    causes: [
      "Muscle or ligament strain from lifting, twisting or a sudden awkward movement",
      "Stiff or irritated joints in the lower spine or pelvis",
      "Disc irritation, sometimes with pain that travels into the buttock or leg",
      "Long periods of sitting, driving or standing in one position",
      "A return to training, yard work or sport after time off",
      "Changes in posture and load during and after pregnancy",
    ],
    approach: [
      "Care starts with an examination, not an adjustment. Dr. Scrimo takes a history, checks posture and movement, and screens nerve function to understand where the pain is coming from and whether chiropractic care is appropriate for it. If the findings point to something that needs medical imaging or a different provider, he will tell you and refer you.",
      "When care is appropriate, it may include spinal adjustments, joint mobilization, soft-tissue work and simple movement or strengthening exercises to do at home. The technique and the amount of force are matched to you. The goal is to help you move more comfortably and return to normal activity, with a plan that has a defined endpoint and is reviewed as you progress.",
      "Results vary from person to person. Some people feel a change quickly, and others need a longer course of care alongside changes to how they sit, lift and train. If you are not improving as expected, the plan is re-examined rather than simply continued.",
    ],
    redFlags: [
      "Loss of bladder or bowel control, or numbness around the groin or inner thighs",
      "New weakness, numbness or tingling in one or both legs that is getting worse",
      "Back pain after a significant fall, car accident or other injury",
      "Fever, unexplained weight loss, or a history of cancer together with new back pain",
      "Pain that is constant, severe at night, and not changed by position or rest",
    ],
    redFlagsClose:
      "These symptoms can point to conditions that need urgent medical assessment. If you are unsure, call your doctor first.",
  }),
  ...condition("neck-pain", {
    meta: "Neck pain care in Roswell, GA. Common causes, how chiropractic care approaches neck pain, and when to see a medical doctor instead.",
    what: [
      "Neck pain is discomfort between the base of the skull and the top of the shoulders. It may feel like stiffness when you turn your head, an ache that builds through the day, or a sharp pinch with certain movements. It often comes with tightness across the shoulders or between the shoulder blades, and sometimes with headaches.",
      "Most neck pain is mechanical. It comes from the joints, discs and muscles of the neck and the way they are loaded through the day, and it usually improves with time and sensible activity. Neck pain that travels into the arm, or comes with numbness or weakness, involves a nerve and is assessed differently.",
    ],
    causesLead: "Neck pain often has more than one contributing factor. Common ones include:",
    causes: [
      "Long hours at a desk, laptop or phone with the head held forward",
      "Sleeping in an awkward position or on an unsupportive pillow",
      "Muscle strain from lifting, overhead work or carrying a child",
      "Stiff or irritated joints in the neck or upper back",
      "Sports impacts and whiplash-type injuries",
      "Stress and tension held in the neck and shoulders",
    ],
    approach: [
      "Care starts with an examination. Dr. Scrimo asks how the pain began, checks how your neck and upper back move, and screens the nerves to your arms. That examination decides whether chiropractic care is appropriate, and which techniques are suitable for you.",
      "When care is appropriate, it may include gentle joint mobilization, adjustments to the neck or upper back, soft-tissue work, and exercises for posture and strength. Not everyone needs or wants a manual adjustment of the neck, and low-force alternatives are available. Every technique is explained before it is used, and nothing is done without your agreement.",
      "The goal is to help you move more comfortably and to reduce the daily habits that keep the neck irritated. Results vary from person to person, and the plan is reviewed as you progress.",
    ],
    redFlags: [
      "Sudden, severe neck pain or headache unlike anything you have had before",
      "Neck pain with dizziness, double vision, slurred speech, trouble swallowing or facial numbness",
      "Neck pain after a fall, car accident or blow to the head",
      "Weakness, numbness or loss of coordination in the arms or legs that is getting worse",
      "Neck stiffness with fever, or pain together with unexplained weight loss",
    ],
    redFlagsClose:
      "These symptoms can point to conditions that need urgent medical assessment. If you are unsure, call your doctor first.",
  }),
  ...condition("sciatica", {
    meta: "Sciatica care in Roswell, GA. What sciatica is, common causes, how chiropractic care approaches it, and when to see a medical doctor instead.",
    what: [
      "Sciatica is pain that travels along the sciatic nerve, from the lower back or buttock down the back of the leg, sometimes as far as the foot. It is a description of symptoms rather than a diagnosis. People describe it as burning, shooting or electric pain, often on one side, and it can come with tingling or numbness.",
      "Sciatica happens when a nerve root in the lower spine, or the nerve itself, is irritated or compressed. Many episodes ease over several weeks. How quickly depends on the cause, which is why an examination matters before any care begins.",
    ],
    causesLead: "The most common reasons a nerve in the lower back becomes irritated are:",
    causes: [
      "A bulging or herniated disc pressing on a nerve root",
      "Age-related narrowing of the spaces around the nerves in the lower spine",
      "Irritated joints in the lower spine or pelvis",
      "Tight muscles in the buttock that sit close to the nerve",
      "Changes in posture and load during pregnancy",
    ],
    approach: [
      "Care starts with an examination. Dr. Scrimo checks how your back and hips move, tests leg strength, reflexes and sensation, and looks for the movements that ease or aggravate the leg pain. Those findings show whether chiropractic care is appropriate, or whether imaging or a medical referral should come first.",
      "When care is appropriate, it may include gentle joint mobilization or adjustments, soft-tissue work, positions and movements that reduce pressure on the nerve, and exercises to do at home. Force and technique are matched to you, and techniques that aggravate leg symptoms are avoided.",
      "The goal is to calm the irritated nerve and help you return to normal activity. Results vary from person to person. Progress is checked regularly, and if leg symptoms are not improving, or are getting worse, Dr. Scrimo will refer you to a medical provider.",
    ],
    redFlags: [
      "Loss of bladder or bowel control, or numbness around the groin or inner thighs",
      "Leg weakness that is getting worse, or a foot that drags or drops",
      "Pain, numbness or weakness in both legs at the same time",
      "Sciatica after a significant fall, car accident or other injury",
      "Fever, unexplained weight loss, or a history of cancer together with new back or leg pain",
    ],
    redFlagsClose:
      "These symptoms can point to conditions that need urgent medical assessment. Loss of bladder or bowel control is an emergency: go to an emergency room.",
  }),
  ...condition("headaches", {
    meta: "Headache care in Roswell, GA. Headaches linked to the neck, how chiropractic care approaches them, and when to see a medical doctor instead.",
    what: [
      "A headache is pain in the head, face or upper neck. There are many types. Tension-type headaches feel like a tight band or pressure around the head. Headaches that start in the neck, called cervicogenic headaches, usually begin at the base of the skull on one side and spread forward. Migraines are a neurological condition and are often accompanied by nausea or sensitivity to light and sound.",
      "Chiropractic care is most relevant when the neck and upper back are part of the picture, for example when a headache comes with neck stiffness, or is brought on by posture or certain neck movements. Other types of headache are best managed by your medical doctor.",
    ],
    causesLead: "Headaches that involve the neck are commonly linked to:",
    causes: [
      "Stiff or irritated joints in the upper neck",
      "Tight muscles in the neck, shoulders and jaw",
      "Long hours at a desk, laptop or phone with the head held forward",
      "A previous neck injury such as whiplash",
      "Poor sleep, stress and dehydration, which can make any headache worse",
    ],
    approach: [
      "Care starts with an examination. Dr. Scrimo asks about the pattern of your headaches, including where they start, how long they last and what brings them on, then checks how your neck and upper back move and screens for signs that need medical attention. Those findings show whether the neck is likely to be contributing.",
      "When care is appropriate, it may include gentle mobilization or adjustments of the neck and upper back, soft-tissue work, and exercises for posture and neck strength. Low-force options are available, and every technique is explained before it is used.",
      "The goal is to reduce how often neck-related headaches occur and how much they interfere with your day. Results vary from person to person. If your headaches do not fit a neck-related pattern, or do not respond as expected, Dr. Scrimo will recommend that you see your medical doctor.",
    ],
    redFlags: [
      "A sudden, severe headache that reaches full strength within seconds or minutes",
      "A headache with fever, a stiff neck, confusion, a seizure or fainting",
      "A headache with weakness, numbness, vision changes or trouble speaking",
      "A headache after a blow to the head",
      "A new or changing pattern of headaches, especially after age 50",
      "Headaches that wake you from sleep or are getting steadily worse",
    ],
    redFlagsClose:
      "These symptoms can point to conditions that need urgent medical assessment. If you are unsure, call your doctor first.",
  }),
];
