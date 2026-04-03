import ProgramPage from "@/components/ProgramPage";
import type { Metadata } from "next";

const OLD = "https://kansaikarategoldcoast.com.au/wp-content/uploads/sites/27/2025/02";

export const metadata: Metadata = {
  title: "Little Lions Program (Ages 5–7) | Kansai Karate Willawong",
  description: "Karate classes for 5, 6, and 7 year olds in Willawong. Little Lions builds focus, respect, and real karate foundations in a fun, structured environment.",
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kansaikaratewillawong.com.au" },
    { "@type": "ListItem", "position": 2, "name": "Little Lions Karate (Ages 5–7)", "item": "https://kansaikaratewillawong.com.au/programs/little-lions" }
  ]
};

export default function LittleLionsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <ProgramPage
      name="Little Lions"
      slug="little-lions"
      heroImg={`${OLD}/Lillionsgoogle.webp`}
      headline="Little Lions Classes at Kansai Karate Willawong set positive pathways for life!"
      subheadline="There's nothing more satisfying than watching your 5–7 year old gain physical and social skills that will benefit them for life."
      introText=""
      benefitsHeading="Little Lions Classes Build Benefits for Life"
      benefits={[
        {
          title: "Focus, Self-Confidence and Discipline",
          body: "Your little one will learn focus, self-confidence and discipline while getting a great full-body workout. Little Lions teaches fantastic karate moves plus vital interpersonal skills they'll carry into school and beyond.",
        },
        {
          title: "Parents love it too",
          body: "Parents love Little Lions because they see the benefits at home and at school. Better focus, improved behaviour, and a child who is genuinely excited to get to their activity every week.",
        },
        {
          title: "Structured Activity That Kids Actually Enjoy",
          body: "Everything we do is intentionally structured based on our extensive experience. Kids at Kansai Karate Willawong like the structure, because it makes them feel safe and cared for.",
        },
      ]}
      whyHeading="Why Kids Love Little Lions Classes at Willawong"
      whyFeatures={[
        { title: "Amazing Classes", body: "Kids love classes at Kansai Karate because they're unbelievably fun — but parents love them because they build benefits for life." },
        { title: "Structured Activity", body: "Everything we do is intentionally structured. Kids actually like the structure, because it makes them feel safe and cared for." },
        { title: "Full Inclusion", body: "The culture at Kansai Karate Willawong is one of inclusion — no cliques, no cool kids club. Every child feels like they belong." },
        { title: "Awesome Fun!", body: "We guarantee that when they leave, it will have been 100% worth it, every time. Their excitement to come back says it all." },
      ]}
      testimonial={{
        text: "A wonderful, welcoming environment with kind and encouraging instructors.",
        author: "Little Lions parent, Willawong",
      }}
      ctaHeading="This could be the best thing you've ever done for your child."
      ctaText="Little Lions Classes Build Benefits for Life"
      secondaryImages={[
        `${OLD}/Lillionsgoogle3.webp`,
        `${OLD}/lilgoogle4.webp`,
        `${OLD}/llllllllllll.webp`,
      ]}
    />
    </>
  );
}
