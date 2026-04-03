import Link from "next/link";

const OLD = "https://kansaikarategoldcoast.com.au/wp-content/uploads/sites/27/2025/02";

const HERO_IMG = `${OLD}/Juniors.webp`;
const BADGE_IMG = `${OLD}/KKA-Logo-Trans-background.png`;
const DOJO_INTERIOR = `${OLD}/IMG_5205-scaled.jpg`;
const KIDS_PHOTO = `${OLD}/Lillions2.webp`;
const ADULTS_PHOTO = `${OLD}/adultgoogle6.webp`;

const programs = [
  {
    name: "Cubs",
    age: "Ages 3–4",
    href: "/programs/cubs",
    img: `${OLD}/cub1.webp`,
    description:
      "From listening skills to taking turns, our Cubs program for ages 3–4 teaches way more than physical skills. Your child will learn to interact in a social setting and build valuable life habits in a safe, fun environment.",
  },
  {
    name: "Little Lions",
    age: "Ages 5–7",
    href: "/programs/little-lions",
    img: `${OLD}/Lillionsgoogle.webp`,
    description:
      "There's nothing more satisfying than watching your 5–7 year old gain physical and social skills that will benefit them for life. Your little one will learn focus, self-confidence and discipline while getting a great workout.",
  },
  {
    name: "Juniors",
    age: "Ages 8–12",
    href: "/programs/juniors",
    img: `${OLD}/Juniors.webp`,
    description:
      "Martial arts is one of the best activities for children. They'll learn real karate technique across three class levels — Beginner, Intermediate, and Advanced — and build the mental and emotional skills to tackle any challenge.",
  },
  {
    name: "Adults & Teens",
    age: "Ages 13+",
    href: "/programs/adults",
    img: `${OLD}/adultsgoogle4.webp`,
    description:
      "Teens and adults train together in a supportive, structured environment. Whether you're looking for fitness, self-defence, or a challenge that means something — our classes are designed for real people at any stage of life.",
  },
];

const whyFeatures = [
  {
    icon: "🏯",
    title: "Genuine Traditional Style",
    body: "We teach Shitoryu Shukokai — a classical Japanese karate system known for its technical precision and practical application. You're learning the real art, not a watered-down version.",
  },
  {
    icon: "🎽",
    title: "Part of Kansai Karate Academy",
    body: "Kansai Karate Willawong is a licensed dojo under Kansai Karate Academy, founded by Shihan Stephen Kelly. Our instructors are trained, graded, and accountable to a proven national network.",
  },
  {
    icon: "👨‍👩‍👧‍👦",
    title: "Family-First Environment",
    body: "From Cubs through to Adults, every class is run with genuine care. We know most families are busy — our class times are designed to fit real schedules without sacrificing quality.",
  },
  {
    icon: "📈",
    title: "Clear Progression",
    body: "Belt gradings give students visible milestones to work toward. Every student knows where they stand and what comes next — a motivating structure that keeps kids and adults coming back.",
  },
];

const aboutFeatures = [
  {
    icon: "🥋",
    title: "Sensei Allan Reyes — Sandan (3rd Dan)",
    body: "Allan has trained and taught Shitoryu Shukokai karate for many years. As a Sandan and licensed Kansai Karate Academy instructor, he brings genuine expertise and a warm teaching style to every class.",
  },
  {
    icon: "⭐",
    title: "A Family Teaching Team",
    body: "Sensei Allan is supported by Hayden Reyes (Shodan) and Chrystle Reyes (Junior Shodan) — a dedicated instructing team who bring energy, care, and technical skill to every session.",
  },
  {
    icon: "🤝",
    title: "Administration by Marie Reyes",
    body: "Marie Reyes manages the dojo's administration, making sure enquiries, enrolments, and day-to-day matters are handled promptly and warmly. You'll always get a friendly response.",
  },
  {
    icon: "🏅",
    title: "QKA & AKF Affiliated",
    body: "Kansai Karate Willawong is affiliated with the Queensland Karate Association (QKA) and the Australian Karate Federation (AKF), giving students access to grading and competition pathways.",
  },
];

const testimonials = [
  {
    text: "A wonderful, welcoming environment with kind and encouraging instructors.",
    author: "Karate parent, Willawong",
  },
  {
    text: "A fantastic place to learn karate and make friends.",
    author: "Karate parent, Willawong",
  },
  {
    text: "Wanted to enrol my 3yo and am so happy I did — from the beginning we got a friendly warm welcome. The young instructors Hayden and Chrystle have a great passion to teach.",
    author: "Cubs parent, Willawong",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section
        className="relative flex items-center justify-center text-white"
        style={{
          minHeight: "100vh",
          backgroundImage: `url(${HERO_IMG})`,
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
        }}
      >
        {/* Blue-tinted dark overlay */}
        <div
          className="absolute inset-0"
          style={{ background: "rgba(10, 30, 80, 0.62)" }}
        />
        <div className="relative z-10 text-center px-4 flex flex-col items-center">
          {/* Badge */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BADGE_IMG}
            alt="Kansai Karate Academy"
            className="w-32 md:w-40 mb-8"
          />
          {/* H1 */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl text-white max-w-3xl mx-auto leading-snug font-bold mb-4">
            Traditional Karate for Families in Willawong
          </h1>
          <p className="text-xl md:text-2xl text-white/85 max-w-2xl mx-auto mb-8 leading-relaxed">
            Led by <span className="text-[#FFB800] font-semibold">Sensei Allan Reyes</span> (Sandan), Kansai Karate Willawong is a warm, family-focused dojo where students of all ages learn real karate in a supportive community.
          </p>
          <Link
            href="/#programs"
            className="inline-block bg-[#FFB800] text-white font-bold text-lg px-10 py-4 rounded-lg hover:bg-[#E6A500] transition-colors uppercase tracking-widest"
          >
            Book a Free Trial
          </Link>
        </div>
      </section>

      {/* ── PROGRAMS ── */}
      <section id="programs" className="py-16 px-4" style={{ background: "#5B7DB1" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Proudly serving Willawong and the surrounding community.
            </h2>
            <p className="text-white/70 text-lg">
              Find the Kansai Karate program for you:
            </p>
          </div>

          {/* Top row — 3 cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            {programs.slice(0, 3).map((p) => (
              <div
                key={p.href + p.name}
                className="relative rounded overflow-hidden flex flex-col"
                style={{ minHeight: "380px" }}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${p.img})` }}
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "rgba(10,20,50,0.78)" }}
                />
                <div className="relative z-10 flex flex-col h-full p-6">
                  <h3 className="text-2xl font-bold text-white mb-1">
                    {p.name}
                    <br />
                    <span className="text-xl font-normal">({p.age})</span>
                  </h3>
                  <p className="text-white/75 text-sm mt-3 leading-relaxed flex-1">
                    {p.description}
                  </p>
                  <Link
                    href={p.href}
                    className="mt-6 block text-center border border-white text-white font-bold py-3 hover:bg-white hover:text-[#5B7DB1] transition-colors uppercase tracking-widest text-sm"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom row — 1 full-width card */}
          <div className="grid grid-cols-1 gap-4">
            {programs.slice(3).map((p) => (
              <div
                key={p.href + p.name}
                className="relative rounded overflow-hidden flex flex-col"
                style={{ minHeight: "280px" }}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${p.img})` }}
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "rgba(10,20,50,0.78)" }}
                />
                <div className="relative z-10 flex flex-col md:flex-row h-full p-6 md:items-center gap-6">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-1">
                      {p.name}
                      {p.age && (
                        <>
                          <br />
                          <span className="text-xl font-normal">({p.age})</span>
                        </>
                      )}
                    </h3>
                    <p className="text-white/75 text-sm mt-3 leading-relaxed">
                      {p.description}
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <Link
                      href={p.href}
                      className="inline-block text-center border border-white text-white font-bold py-3 px-8 hover:bg-white hover:text-[#5B7DB1] transition-colors uppercase tracking-widest text-sm"
                    >
                      Learn More
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE KANSAI KARATE WILLAWONG ── */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
          {/* Photo — 1/3 */}
          <div className="rounded-lg overflow-hidden aspect-[4/5] bg-cover bg-center"
            style={{ backgroundImage: `url(${DOJO_INTERIOR})` }}
          />
          {/* Features — 2/3 */}
          <div className="md:col-span-2">
            <p className="text-gray-400 text-sm uppercase tracking-widest mb-3">
              Traditional karate done right
            </p>
            <h2 className="text-3xl font-bold text-gray-900 mb-4 leading-snug">
              Why families choose Kansai Karate Willawong
            </h2>
            <hr className="border-gray-300 mb-8 w-16" />
            <div className="grid grid-cols-2 gap-8">
              {whyFeatures.map((f) => (
                <div key={f.title}>
                  <div className="text-2xl mb-2">{f.icon}</div>
                  <h3 className="font-bold text-gray-800 mb-2">{f.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT SENSEI ALLAN ── */}
      <section className="py-16 px-4" style={{ background: "#5B7DB1" }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
          {/* Features — 2/3 */}
          <div className="md:col-span-2">
            <p className="text-white/60 text-sm uppercase tracking-widest mb-3">
              Your instructor team
            </p>
            <h2 className="text-3xl font-bold text-white mb-4 leading-snug">
              About Sensei Allan Reyes and the Willawong team
            </h2>
            <hr className="border-white/30 mb-8 w-16" />
            <div className="grid grid-cols-2 gap-8">
              {aboutFeatures.map((f) => (
                <div key={f.title}>
                  <div className="text-2xl mb-2">{f.icon}</div>
                  <h3 className="font-bold text-white mb-2">{f.title}</h3>
                  <p className="text-white/75 text-sm leading-relaxed">{f.body}</p>
                </div>
              ))}
            </div>
          </div>
          {/* Photo — 1/3 */}
          <div className="rounded-lg overflow-hidden aspect-[4/5] bg-cover bg-center"
            style={{ backgroundImage: `url(${KIDS_PHOTO})` }}
          />
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <p className="text-gray-400 text-sm uppercase tracking-widest mb-3 text-center">
            What our families say
          </p>
          <h2 className="text-3xl font-bold text-gray-900 mb-10 leading-snug text-center">
            What parents say about Kansai Karate Willawong
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-gray-50 border border-gray-100 rounded-xl p-6 flex flex-col">
                <p className="text-gray-600 text-sm leading-relaxed flex-1 italic">
                  &ldquo;{t.text}&rdquo;
                </p>
                <p className="mt-4 text-sm font-semibold text-[#5B7DB1]">— {t.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-4" style={{ background: "#5B7DB1" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Ready to Try a Free Class?
          </h2>
          <p className="text-white/80 mb-8 text-lg">
            No experience needed. No commitment required. Just bring yourself and see what Kansai Karate Willawong is all about.
          </p>
          <Link
            href="/#programs"
            className="inline-block border-2 border-white text-white font-bold text-lg px-12 py-4 hover:bg-white hover:text-[#5B7DB1] transition-colors uppercase tracking-widest"
          >
            Book a Free Trial
          </Link>
        </div>
      </section>
    </>
  );
}
