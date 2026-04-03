import ProgramPage from "@/components/ProgramPage";
import type { Metadata } from "next";

const OLD = "https://kansaikarategoldcoast.com.au/wp-content/uploads/sites/27/2025/02";

export const metadata: Metadata = {
  title: "Juniors Program (Ages 8–12) | Kansai Karate Willawong",
  description: "Karate classes for 8–12 year olds in Willawong. Juniors builds discipline, resilience, and technical karate skills across three levels: Beginner, Intermediate, and Advanced.",
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kansaikaratewillawong.com.au" },
    { "@type": "ListItem", "position": 2, "name": "Juniors Karate (Ages 8–12)", "item": "https://kansaikaratewillawong.com.au/programs/juniors" }
  ]
};

export default function JuniorsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <ProgramPage
      name="Juniors"
      slug="juniors"
      heroImg={`${OLD}/Juniors.webp`}
      headline="Kansai Karate Willawong Junior Classes set positive pathways for life!"
      subheadline="Martial arts is one of the best possible activities for children. They'll learn real karate skills, but more importantly they'll build the mental and emotional tools they need to conquer challenges at school and beyond."
      introText=""
      benefitsHeading="Junior Classes Build Benefits for Life"
      benefits={[
        {
          title: "Three Levels — the Right Class Every Time",
          body: "We run Beginner/Novice (White–Yellow+2), Intermediate (Orange–Blue), and Advanced (Purple–Black) classes for this age group. Nobody feels out of their depth and nobody is held back. Your child will be placed in the right class from day one.",
        },
        {
          title: "Mental & Emotional Growth",
          body: "They'll build the mental and emotional skills necessary to conquer challenges like high school, exams, and growing up into a healthy, balanced adult. Martial arts is one of the best activities for this.",
        },
        {
          title: "Real Technique & Physical Development",
          body: "Kata, kumite, and conditioning. Students at this age can absorb genuine technique and start to develop their own karate style. They'll gain strength, flexibility, and coordination that lasts a lifetime.",
        },
      ]}
      whyHeading="Why Kids Love Junior Classes at Willawong"
      whyFeatures={[
        { title: "Mental Toughness", body: "Learning to push through difficulty, handle setbacks, and keep going. Skills that transfer directly to school, sport, and everyday life." },
        { title: "Positive Peer Group", body: "Training alongside other motivated kids creates friendships built on shared challenge — a very different dynamic to school friendships." },
        { title: "Grading & Clear Progress", body: "Clear belt milestones and the option to enter regional and state competitions through QKA and AKF affiliations." },
        { title: "Great Instructors", body: "Taught by Sensei Allan Reyes (Sandan) and assisted by Hayden Reyes (Shodan) and Chrystle Reyes (Junior Shodan) — a team who genuinely love teaching kids." },
      ]}
      testimonial={{
        text: "A fantastic place to learn karate and make friends.",
        author: "Junior student parent, Willawong",
      }}
      ctaHeading="This could be the best thing you've ever done for your child."
      ctaText="Junior Classes Build Benefits for Life"
      secondaryImages={[
        `${OLD}/Juniors.webp`,
        `${OLD}/Juniors.webp`,
        `${OLD}/Juniors.webp`,
      ]}
    />
    </>
  );
}
