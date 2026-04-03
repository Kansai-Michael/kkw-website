import ProgramPage from "@/components/ProgramPage";
import type { Metadata } from "next";

const OLD = "https://kansaikarategoldcoast.com.au/wp-content/uploads/sites/27/2025/02";

export const metadata: Metadata = {
  title: "Cubs Program (Ages 3–4) | Kansai Karate Willawong",
  description: "Karate classes for 3 and 4 year olds in Willawong. Our Cubs program builds listening skills, coordination, and confidence through fun, structured movement.",
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kansaikaratewillawong.com.au" },
    { "@type": "ListItem", "position": 2, "name": "Cubs Karate (Ages 3–4)", "item": "https://kansaikaratewillawong.com.au/programs/cubs" }
  ]
};

export default function CubsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <ProgramPage
      name="Cubs"
      slug="cubs"
      heroImg={`${OLD}/cub1.webp`}
      headline="Cubs Classes at Kansai Karate Willawong set positive pathways for life!"
      subheadline="Our Cubs program for ages 3–4 teaches way more than physical skills. Your child will learn to interact in a social setting and build life lessons that will stay with them as they grow."
      introText=""
      benefitsHeading="Cubs Classes Build Benefits for Life"
      benefits={[
        {
          title: "Listening & Social Skills",
          body: "From listening skills to taking turns, our program for ages 3–4 teaches way more than physical skills. Your child will learn how to interact in a social setting and develop valuable life habits that will help them as they grow.",
        },
        {
          title: "Confidence & Coordination",
          body: "Cubs develop balance, coordination, and body awareness through age-appropriate activities. They gain confidence in their abilities and learn to try new things in a supportive, encouraging environment.",
        },
        {
          title: "Fun & Structured Learning",
          body: "Every Cubs class is designed to be fun first, with structured activities that keep little ones engaged. Short, energetic sessions ensure they stay focused and leave with a smile every time.",
        },
      ]}
      whyHeading="Why Kids Love Cubs Classes at Willawong"
      whyFeatures={[
        { title: "Age Appropriate", body: "Classes designed specifically for 3–4 year olds — not watered-down adult classes. Every activity suits little bodies and little minds." },
        { title: "Safe Environment", body: "A nurturing, safe space led by Sensei Allan's team where little ones feel comfortable to explore and try new things." },
        { title: "Social Development", body: "Learning to take turns, follow instructions, and interact with peers in a positive setting from the very first class." },
        { title: "Parent Friendly", body: "Convenient class times on Monday, Wednesday, and Saturday that fit around family schedules. Parents can watch from the viewing area." },
      ]}
      testimonial={{
        text: "Wanted to enrol my 3yo and am so happy I did — from the beginning we got a friendly warm welcome. The young instructors Hayden and Chrystle have a great passion to teach.",
        author: "Cubs parent, Willawong",
      }}
      ctaHeading="This could be the best thing you've ever done for your child."
      ctaText="Cubs Classes Build Benefits for Life"
      secondaryImages={[
        `${OLD}/cub1.webp`,
        `${OLD}/cub1.webp`,
        `${OLD}/cub1.webp`,
      ]}
    />
    </>
  );
}
