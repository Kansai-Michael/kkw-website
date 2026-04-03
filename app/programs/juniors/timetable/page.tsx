import TimetablePage from "@/components/TimetablePage";
import type { MoreInfoContent } from "@/components/TimetablePage";

const OLD = "https://kansaikarategoldcoast.com.au/wp-content/uploads/sites/27/2025/02";
const BOOKING_URL = "KIHON_BOOKING_CALENDAR_URL";

export const metadata = { title: "Juniors Class Timetable | Kansai Karate Willawong" };

const moreInfo: MoreInfoContent = {
  shineHeading: "Are you ready for your child to shine?",
  shineFeatures: [
    {
      title: "Self Esteem",
      body: "It's impossible for your child to try new things and not have challenges. But at Juniors Karate, we give them challenges on purpose. As they slowly overcome these challenges, their self esteem solidifies, becoming a rock solid foundation for their lives.",
    },
    {
      title: "Team Work",
      body: "Learning to interact with others and work towards a common goal is extremely important, and kids in Juniors Karate do exactly that. Working together with peers helps kids cultivate interpersonal skills that will benefit them for life.",
    },
    {
      title: "Leadership",
      body: "Not only will your child be surrounded by positive leadership examples in class, as they advance they'll get opportunities to take on leadership roles of their own. They'll learn firsthand how to be a positive example in their own lives.",
    },
  ],
  dividerPhoto: `${OLD}/IMG_5205-scaled.jpg`,
  classHeading: "What do kids do in Juniors Karate classes?",
  classIntro: "Most parents understand traditional sports. There will be practices, games, and you'll have to bring snacks at least once. But what is Juniors Karate like?",
  classItems: [
    {
      title: "Warm Ups & Stretching",
      body: "We don't just stretch to prevent injury, we stretch to increase performance, flexibility, strength and overall muscle capacity. Kids love to stretch, especially when they can see the results.",
    },
    {
      title: "Skill Work",
      body: "Your new karate kid will be creating deep connections between their mind and body as they learn new, amazing skills. Not just kicks and punches, but foundational movement skills that help them realise their full physical potential.",
    },
    {
      title: "Disguising Repetition",
      body: "Juniors Karate members take their new skills to real-world application through super fun technique drills that help embed the learning into their muscle memory.",
    },
    {
      title: "Partner and Team Work",
      body: "Students are often given challenges and drills to complete with partners and teams. This creates an opportunity for them to interact positively with other children, communicate their ideas, and be pushed by their teammates to do their absolute best.",
    },
  ],
  classPhoto: `${OLD}/Juniors.webp`,
  faqs: [
    {
      q: "Can we try it before signing up?",
      a: "Yes! Our trial offers and available spaces are updated on this page regularly. Just click one of the buttons on this page to see available spaces.",
    },
    {
      q: "If we like it, how do we sign up?",
      a: "After your child's trial, we'll all know if it was the right activity for them. If it is, we'll walk you through getting started at Kansai Karate Willawong. We'll reach out before your child's trial to be sure you're 100% ready.",
    },
    {
      q: "How many classes do we attend?",
      a: "That depends on your schedule and program, but many kids in Juniors are successful with as little as once a week. If they love classes, we have options for them to attend more.",
    },
  ],
  closingStatement:
    "Juniors Karate is the character enriching, healthy life building, super fun program every parent wishes their child could have.",
};

export default function JuniorsTimetable() {
  return (
    <TimetablePage
      name="Juniors"
      slug="juniors"
      heroImg={`${OLD}/Juniors.webp`}
      headline="Take your child's skills to the next level with Juniors!"
      subheadline="Juniors is for ages 8–12. Book a FREE First Lesson and see real growth in confidence and discipline."
      scheduleRows={[
        {
          label: "JUNIORS",
          sublabel: "8–12 YEARS\n(Beg/Nov — White–Yellow+2)",
          mon: "6:15–7:00pm",
          wed: "5:15–6:00pm (Combined)",
          thu: "5:30–6:15pm",
          fri: "5:30–6:15pm",
          sat: "10:30–11:15am",
        },
        {
          label: "JUNIORS",
          sublabel: "8–12 YEARS\n(Intermediate — Orange–Blue)",
          mon: "7:00–7:45pm",
          wed: "5:15–6:00pm (Combined)",
          thu: "6:15–7:00pm",
          fri: "5:30–6:15pm",
          sat: "10:30–11:15am",
        },
        {
          label: "JUNIORS",
          sublabel: "8–12 YEARS\n(Advanced — Purple–Black)",
          mon: "7:00–7:45pm",
          wed: "6:15–7:00pm",
          thu: "6:15–7:00pm",
          fri: "6:15–7:00pm",
          sat: "10:30–11:15am",
        },
        {
          label: "Combined Group",
          sublabel: "Adults, Little Lions\n& Juniors",
          sat: "9:30–10:15am",
        },
      ]}
      bookingIframeUrl={BOOKING_URL}
      moreInfo={moreInfo}
    />
  );
}
