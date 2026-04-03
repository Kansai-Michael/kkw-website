import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Kansai Karate Willawong | Sensei Allan Reyes",
  description: "Kansai Karate Willawong is led by Sensei Allan Reyes (Sandan). Traditional Shitoryu Shukokai karate in Willawong QLD, affiliated with Kansai Karate Academy, QKA and AKF.",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Allan Reyes",
  "honorificPrefix": "Sensei",
  "jobTitle": "Head Instructor",
  "description": "Sandan (3rd Dan) Shitoryu Shukokai karate instructor. Chief instructor at Kansai Karate Willawong.",
  "worksFor": {
    "@type": "SportsActivityLocation",
    "name": "Kansai Karate Willawong",
    "url": "https://kansaikaratewillawong.com.au"
  }
};

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      <section className="bg-[#003087] text-white py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Kansai Karate Willawong</h1>
          <p className="text-xl text-white/80">
            Traditional Japanese karate, taught with genuine care for every student who walks through the door.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-3xl mx-auto space-y-12">

          {/* Sensei Allan */}
          <div>
            <h2 className="text-2xl font-bold text-[#003087] mb-4">Your Chief Instructor</h2>
            <p className="text-gray-600 mb-4">
              <strong>Sensei Allan Reyes</strong> holds a Sandan (3rd Dan) in Shitoryu Shukokai karate. As a licensed instructor under <strong>Shihan Stephen Kelly</strong> of Kansai Karate Academy, Allan brings years of dedicated training and teaching experience to every class at the Willawong dojo.
            </p>
            <p className="text-gray-600 mb-4">
              Allan built Kansai Karate Willawong on the same values that define the Kansai Karate Academy family: genuine care for students, proper traditional technique, and a warm, welcoming environment where students of all ages feel they belong.
            </p>
            <p className="text-gray-600">
              Whether you're enrolling a 3-year-old in Cubs or starting karate yourself as an adult, you'll find the same commitment to quality and kindness at every class.
            </p>
          </div>

          {/* Instructor Team */}
          <div>
            <h2 className="text-2xl font-bold text-[#003087] mb-4">The Instructor Team</h2>
            <div className="space-y-4">
              <div className="bg-gray-50 border border-gray-100 rounded-lg px-5 py-4">
                <p className="font-bold text-[#003087]">Hayden Reyes — Shodan (1st Dan)</p>
                <p className="text-gray-600 text-sm mt-1">
                  Hayden is a qualified Shodan who assists with classes across all programs. His energy and technical skill make him a favourite with junior students and adults alike.
                </p>
              </div>
              <div className="bg-gray-50 border border-gray-100 rounded-lg px-5 py-4">
                <p className="font-bold text-[#003087]">Chrystle Reyes — Junior Shodan</p>
                <p className="text-gray-600 text-sm mt-1">
                  Chrystle brings enthusiasm and a genuine passion for teaching to every session. Parents have praised her warmth and encouragement with younger students in particular.
                </p>
              </div>
            </div>
          </div>

          {/* Administration */}
          <div>
            <h2 className="text-2xl font-bold text-[#003087] mb-4">Administration</h2>
            <p className="text-gray-600">
              <strong>Marie Reyes</strong> manages the dojo's administration, handling enquiries, enrolments, and day-to-day matters with care and efficiency. You'll always receive a prompt and friendly response when you get in touch.
            </p>
          </div>

          {/* The Style */}
          <div>
            <h2 className="text-2xl font-bold text-[#003087] mb-4">The Style: Shitoryu Shukokai</h2>
            <p className="text-gray-600 mb-4">
              Kansai Karate Willawong teaches <strong>Shitoryu Shukokai</strong> — a traditional Japanese karate style known for its technical precision, powerful strikes, and emphasis on practical application.
            </p>
            <p className="text-gray-600">
              Unlike many modern martial arts schools, we teach the complete art: kata (forms), kihon (basics), kumite (sparring), and the philosophy behind each. Students who train here are learning something real, with a lineage that goes back to the heart of traditional Japanese karate.
            </p>
          </div>

          {/* Kansai Karate Academy */}
          <div>
            <h2 className="text-2xl font-bold text-[#003087] mb-4">Kansai Karate Academy</h2>
            <p className="text-gray-600 mb-4">
              Kansai Karate Willawong is a proud member of the <strong>Kansai Karate Academy</strong> network, founded in 1993 by <strong>Shihan Stephen Kelly</strong>. The Academy unites licensed dojos across Queensland under a shared commitment to proper traditional karate instruction.
            </p>
            <p className="text-gray-600">
              Being part of the Academy means our students have access to grading pathways, inter-dojo events, and the broader Kansai Karate community across Queensland.
            </p>
          </div>

          {/* Affiliations */}
          <div>
            <h2 className="text-2xl font-bold text-[#003087] mb-4">Affiliations</h2>
            <div className="flex flex-wrap gap-4">
              {[
                { name: "QKA", full: "Queensland Karate Association" },
                { name: "AKF", full: "Australian Karate Federation" },
                { name: "Kansai Karate Academy", full: "Licensed member of Kansai Karate Academy" },
              ].map((a) => (
                <div key={a.name} className="bg-gray-50 border border-gray-200 rounded-lg px-5 py-3 text-sm">
                  <span className="font-bold text-[#003087]">{a.name}</span>
                  <span className="text-gray-500 ml-2">— {a.full}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Location */}
          <div>
            <h2 className="text-2xl font-bold text-[#003087] mb-4">Our Dojo</h2>
            <p className="text-gray-600 mb-4">
              We are located at Unit 3, 14 Buttonwood Place, Willawong QLD 4110 — serving Willawong and the surrounding southern Brisbane communities.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-[#003087] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[#001A52] transition-colors"
            >
              Get in Touch
            </Link>
          </div>

        </div>
      </section>
    </>
  );
}
