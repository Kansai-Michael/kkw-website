import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Class Timetable | Kansai Karate Willawong",
  description: "Class schedule for Kansai Karate Willawong. Monday, Wednesday, Thursday, Friday afternoons and Saturday mornings. View the full timetable and book your spot.",
};

const BOOKING_URL = "KIHON_BOOKING_CALENDAR_URL";

export default function TimetablePage() {
  return (
    <>
      <section className="bg-[#003087] text-white py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Class Timetable</h1>
          <p className="text-xl text-white/80">
            Classes run Monday, Wednesday, Thursday, and Friday afternoons plus Saturday mornings. Find a time that fits your family.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-[#003087] mb-6">2026 Weekly Schedule</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-[#003087] text-white">
                    <th className="p-3 text-left">Class</th>
                    <th className="p-3 text-left">Mon</th>
                    <th className="p-3 text-left">Wed</th>
                    <th className="p-3 text-left">Thu</th>
                    <th className="p-3 text-left">Fri</th>
                    <th className="p-3 text-left">Sat</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      cls: "Cubs (3–4 yrs)",
                      mon: "4:30–5:00pm",
                      wed: "4:30–5:00pm",
                      thu: "—",
                      fri: "—",
                      sat: "8:00–8:30am",
                    },
                    {
                      cls: "Little Lions (5–7 yrs)",
                      mon: "5:15–6:00pm",
                      wed: "5:15–6:00pm (Combined)",
                      thu: "4:30–5:15pm",
                      fri: "4:30–5:15pm",
                      sat: "8:45–9:30am",
                    },
                    {
                      cls: "Juniors Beg/Nov (White–Yellow+2)",
                      mon: "6:15–7:00pm",
                      wed: "5:15–6:00pm (Combined)",
                      thu: "5:30–6:15pm",
                      fri: "5:30–6:15pm",
                      sat: "10:30–11:15am",
                    },
                    {
                      cls: "Juniors Intermediate (Orange–Blue)",
                      mon: "7:00–7:45pm",
                      wed: "5:15–6:00pm (Combined)",
                      thu: "6:15–7:00pm",
                      fri: "5:30–6:15pm",
                      sat: "10:30–11:15am",
                    },
                    {
                      cls: "Juniors Advanced (Purple–Black)",
                      mon: "7:00–7:45pm",
                      wed: "6:15–7:00pm",
                      thu: "6:15–7:00pm",
                      fri: "6:15–7:00pm",
                      sat: "10:30–11:15am",
                    },
                    {
                      cls: "Adults & Teens 13+ (White–Blue)",
                      mon: "7:45–8:30pm",
                      wed: "5:15–6:00pm (Combined)",
                      thu: "7:00–7:45pm",
                      fri: "6:15–7:00pm",
                      sat: "11:15–12:00pm",
                    },
                    {
                      cls: "Adults & Teens 13+ (Purple–Black)",
                      mon: "7:45–8:30pm",
                      wed: "6:15–7:00pm",
                      thu: "7:00–7:45pm",
                      fri: "6:15–7:00pm",
                      sat: "11:15–12:00pm",
                    },
                    {
                      cls: "Combined Group (Adults / Little Lions / Juniors)",
                      mon: "—",
                      wed: "5:15–6:00pm",
                      thu: "—",
                      fri: "—",
                      sat: "9:30–10:15am",
                    },
                    {
                      cls: "Group Privates — Kata",
                      mon: "—",
                      wed: "—",
                      thu: "—",
                      fri: "—",
                      sat: "TBA (Tue)",
                    },
                    {
                      cls: "Group Privates — Kumite",
                      mon: "—",
                      wed: "—",
                      thu: "—",
                      fri: "—",
                      sat: "TBA (Tue)",
                    },
                    {
                      cls: "Adult Group Private Kata/Kumite",
                      mon: "—",
                      wed: "—",
                      thu: "—",
                      fri: "—",
                      sat: "TBA (Sat)",
                    },
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                      <td className="p-3 font-medium text-[#003087]">{row.cls}</td>
                      <td className="p-3 text-gray-600">{row.mon}</td>
                      <td className="p-3 text-gray-600">{row.wed}</td>
                      <td className="p-3 text-gray-600">{row.thu}</td>
                      <td className="p-3 text-gray-600">{row.fri}</td>
                      <td className="p-3 text-gray-600">{row.sat}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-gray-500">
              * Timetable subject to change. Check with Sensei for holiday schedules. Tuesday classes are Group Privates only (times TBA).
            </p>
          </div>

          {/* Kihon booking embed */}
          <div>
            <h2 className="text-2xl font-bold text-[#003087] mb-2">Book Your First Class</h2>
            <p className="text-gray-500 text-sm mb-6">
              Select your program, choose a day and time that suits you, then fill in your details to complete your booking.
            </p>
            <div className="rounded-xl overflow-hidden border border-gray-200">
              <iframe
                src={BOOKING_URL}
                width="100%"
                height="700"
                frameBorder="0"
                title="Book your first class at Kansai Karate Willawong"
                style={{ display: "block" }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
