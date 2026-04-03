import TimetablePage from "@/components/TimetablePage";
import type { MoreInfoContent } from "@/components/TimetablePage";

const OLD = "https://kansaikarategoldcoast.com.au/wp-content/uploads/sites/27/2025/02";
const BOOKING_URL = "KIHON_BOOKING_CALENDAR_URL";

export const metadata = { title: "Adults & Teens Timetable | Kansai Karate Willawong" };

const moreInfo: MoreInfoContent = {
  shineHeading: "This isn't your average workout class",
  shineFeatures: [
    {
      title: "Physical",
      body: "If you're looking for physical change, you'll see it after starting with us. We WILL make you stronger, faster, more flexible — and in the process you'll start to look better and feel better.",
    },
    {
      title: "Emotional",
      body: "Self-defence isn't just about stopping bad situations. What about the daily challenges we all face — judgement from others, work stress, family pressure? Being emotionally fit is vital, and this class will help you cultivate that.",
    },
    {
      title: "Spiritual",
      body: "Are you able to connect with your inner sense of peace and calm? Our classes will help you find your inner self through hard work and overcoming challenges.",
    },
    {
      title: "Environmental",
      body: "Where you spend your time and who you spend it with has a huge effect on your quality of life. Stepping regularly into a culture of success and positivity is vital to your own personal growth.",
    },
    {
      title: "Social",
      body: "It's not always easy to make friends as an adult. Interacting, making friends, learning and contributing are vital to our wellbeing — and classes at Kansai Karate Willawong are built around this.",
    },
    {
      title: "Mental",
      body: "Staying mentally sharp is often the difference in a self-defence situation. The mental benefits of training regularly will spill over into your life outside of class — our students say they feel more aware and connected.",
    },
  ],
  dividerPhoto: `${OLD}/adultsgoogle2.jpg`,
  classHeading: "What do members do in Adults & Teens classes?",
  classIntro: "Most people know what the gym is like. There are sweaty machines and too many people. But what is Adults & Teens Karate like?",
  classItems: [
    {
      title: "Warm Ups & Stretching",
      body: "We don't just stretch to prevent injury, we stretch to increase performance, flexibility, strength and overall muscle capacity. When you're taught how to do it well, stretching is amazing.",
    },
    {
      title: "Skill Work",
      body: "You'll begin creating deep connections between your mind and body as you learn new, amazing skills. Not just kicks and punches, but foundational movement skills that help you realise your full physical potential.",
    },
    {
      title: "Building Muscle Memory",
      body: "Adults & Teens members take their new skills to real-world application through technique drills that help embed the learning deep into muscle memory.",
    },
    {
      title: "Partner and Team Work",
      body: "Members are often given challenges and drills to complete with partners, teams and groups. This creates an opportunity to learn from and support your fellow students as you all strive to be the best version of yourselves.",
    },
  ],
  classPhoto: `${OLD}/ADULTS-3.jpg`,
  faqs: [
    {
      q: "Can I try it before signing up?",
      a: "Yes! Our trial offers and available spaces are updated on this page regularly. Just click one of the buttons on this page to see available spaces.",
    },
    {
      q: "If I like it, how do I sign up?",
      a: "After your trial, you'll have a better idea of whether it's right for you. If it is, we'll walk you through getting started at Kansai Karate Willawong. We'll reach out before your trial to be sure you're 100% ready.",
    },
    {
      q: "How many classes do I attend?",
      a: "That depends on your schedule, but many adults and teens do great with as little as twice a week. If you love classes, we have options for you to attend more.",
    },
  ],
  closingStatement:
    "Adults & Teens Karate at Kansai Karate Willawong is 100% worth it.",
  closingSubtext: "Trial class spaces go fast — take advantage of our no-strings-attached offer today.",
};

export default function AdultsTimetable() {
  return (
    <TimetablePage
      name="Adults & Teens Karate"
      slug="adults"
      heroImg={`${OLD}/adultsgoogle4.webp`}
      headline="Real karate for real people — teens and adults welcome."
      subheadline="Book a FREE First Lesson and find out why our students keep coming back."
      scheduleRows={[
        {
          label: "ADULTS & TEENS",
          sublabel: "13+ YEARS\n(White–Blue)",
          mon: "7:45–8:30pm",
          wed: "5:15–6:00pm (Combined)",
          thu: "7:00–7:45pm",
          fri: "6:15–7:00pm",
          sat: "11:15–12:00pm",
        },
        {
          label: "ADULTS & TEENS",
          sublabel: "13+ YEARS\n(Purple–Black)",
          mon: "7:45–8:30pm",
          wed: "6:15–7:00pm",
          thu: "7:00–7:45pm",
          fri: "6:15–7:00pm",
          sat: "11:15–12:00pm",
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
