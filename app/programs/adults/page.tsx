import ProgramPage from "@/components/ProgramPage";
import type { Metadata } from "next";

const OLD = "https://kansaikarategoldcoast.com.au/wp-content/uploads/sites/27/2025/02";

export const metadata: Metadata = {
  title: "Adults & Teens Karate (13+) | Kansai Karate Willawong",
  description: "Karate classes for teens and adults (13+) in Willawong. Teens and adults train together in a supportive, structured environment. Fitness, self-defence, and real karate skills.",
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kansaikaratewillawong.com.au" },
    { "@type": "ListItem", "position": 2, "name": "Adults & Teens Karate (13+)", "item": "https://kansaikaratewillawong.com.au/programs/adults" }
  ]
};

export default function AdultsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <ProgramPage
      name="Adults & Teens Karate"
      slug="adults"
      heroImg={`${OLD}/adultsgoogle4.webp`}
      headline="Adults & Teens Karate at Kansai Karate Willawong — for real people at any stage of life!"
      subheadline="Teens and adults (13+) train together in a supportive, structured environment. Whether you're looking for fitness, self-defence, or a challenge that actually means something — you'll find it here."
      introText=""
      benefitsHeading="Adults & Teens Classes Build Benefits for Life"
      benefits={[
        {
          title: "Teens and Adults Together",
          body: "Our 13+ class brings teens and adults together in a shared journey. This creates a mature, respectful training environment where students support each other regardless of age. Teens thrive in the company of adult role models.",
        },
        {
          title: "More Than Just a Workout",
          body: "Our classes were designed for the average person. You'll build skills step by step, without having to be a superstar to see improvement. Stick with it, and you'll see your abilities soar — and your confidence with it.",
        },
        {
          title: "Real Skills That Last",
          body: "It's more than just learning impressive moves — it's proprioception, balance, agility, and more. Physical and mental skills that will remain with and benefit you for the rest of your life.",
        },
      ]}
      whyHeading="Why Teens & Adults Love Kansai Karate Willawong"
      whyFeatures={[
        { title: "Curriculum", body: "Our classes are designed for the average person. You'll build skills step by step, without having to be a superstar to see improvement." },
        { title: "Community", body: "You'll be surrounded by peers striving towards the same goals, day in, day out. You'll build friendships and be supported on your individual journey." },
        { title: "Mental Health", body: "You must take time for your own mental health. Our classes help you clear your mind, accomplish your goals, and be more healthy from the inside out." },
        { title: "Physical Skills", body: "Proprioception, balance, agility and more — physical skills that will remain with and benefit you for the rest of your life." },
      ]}
      testimonial={{
        text: "I started as a complete beginner. Six months in and I am fitter than I have been in years. Great community, great instructors.",
        author: "Adult student, Willawong",
      }}
      ctaHeading="This could be the best thing you've ever done for yourself."
      ctaText="Adults & Teens Classes Build Benefits for Life"
      secondaryImages={[
        `${OLD}/adultsgoogle4.webp`,
        `${OLD}/adultgoogle6.webp`,
        `${OLD}/adultsgoogle4.webp`,
      ]}
    />
    </>
  );
}
