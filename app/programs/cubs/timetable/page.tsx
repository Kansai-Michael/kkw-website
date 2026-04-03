import TimetablePage from "@/components/TimetablePage";
import type { MoreInfoContent } from "@/components/TimetablePage";

const OLD = "https://kansaikarategoldcoast.com.au/wp-content/uploads/sites/27/2025/02";
const BOOKING_URL = "KIHON_BOOKING_CALENDAR_URL";

export const metadata = { title: "Cubs Class Timetable | Kansai Karate Willawong" };

const moreInfo: MoreInfoContent = {
  shineHeading: "Are you ready for your child to shine?",
  shineFeatures: [
    {
      title: "Self Esteem",
      body: "It's impossible for your child to try new things and not have challenges. But at Cubs, we give them challenges on purpose. As they slowly overcome these challenges, their self esteem solidifies, becoming a rock solid foundation for their lives.",
    },
    {
      title: "Team Work",
      body: "Learning to interact with others and work towards a common goal is extremely important, and kids in Cubs do exactly that. Working together with peers helps kids cultivate interpersonal skills that will benefit them for life.",
    },
    {
      title: "Leadership",
      body: "Your child will be surrounded by positive leadership examples in class, and this matters. It can be difficult for young children to know how to choose positive actions when they're with peers. But if they're enrolled in Cubs, they'll learn firsthand how to be a positive example in their own lives.",
    },
  ],
  dividerPhoto: `${OLD}/IMG_5205-scaled.jpg`,
  classHeading: "What do kids do in Cubs classes?",
  classIntro: "Most parents understand traditional sports. There will be practices, games, and you'll have to bring snacks at least once! But what is Cubs like?",
  classItems: [
    {
      title: "Warm Ups & Stretching",
      body: "We don't just stretch to prevent injury, we stretch to increase performance, flexibility, strength and overall muscle capacity. You might not know it, but kids love to stretch, especially when they can see the results!",
    },
    {
      title: "Skill Work",
      body: "Your new karate kid will be creating deep connections between their minds and body as they learn new, amazing skills. Not just kicks and punches, but foundational movement skills that will help them realise their full physical potential.",
    },
    {
      title: "Disguising Repetition",
      body: "Cubs members take their new skills to real-world application through super fun technique drills that help embed the learning into their muscle memory.",
    },
    {
      title: "Partner and Team Work",
      body: "Students are often given challenges and drills to complete with partners and larger teams. This creates an opportunity for them to learn to interact positively with other children and be pushed by their teams to do their absolute best.",
    },
  ],
  classPhoto: `${OLD}/Cubs2.webp`,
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
      a: "That depends on your schedule and program, but many kids in Cubs do great with as little as once a week. If they love classes, we have options for them to attend more.",
    },
  ],
  closingStatement:
    "Cubs is the character enriching, healthy life building, super fun program every parent wishes their child could have.",
};

export default function CubsTimetable() {
  return (
    <TimetablePage
      name="Cubs"
      slug="cubs"
      heroImg={`${OLD}/cub1.webp`}
      headline="Unleash your child's inner superhero at Cubs!"
      subheadline="Cubs is for ages 3–4. Book a FREE First Lesson and see your little one shine."
      scheduleRows={[
        {
          label: "CUBS",
          sublabel: "3–4 YEARS",
          mon: "4:30–5:00pm",
          wed: "4:30–5:00pm",
          sat: "8:00–8:30am",
        },
      ]}
      bookingIframeUrl={BOOKING_URL}
      moreInfo={moreInfo}
    />
  );
}
