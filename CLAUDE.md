@AGENTS.md

# Kansai Karate Willawong — kkw-website CLAUDE.md

## Site Overview

| Item | Detail |
|---|---|
| Site name | Kansai Karate Willawong |
| Domain | kansaikaratewillawong.com.au |
| Live URL | https://kkw-website.vercel.app (staging) |
| Local path | `C:\Users\micha\Claude-Projects\kkw-website` |
| Stack | Next.js 16, Tailwind CSS v4, TypeScript |
| Hosting | Vercel (auto-deploys on `git push` to `main`) |

## Dojo Facts

- **Address:** Unit 3, 14 Buttonwood Place, Willawong QLD 4110
- **Phone:** 0421 366 355
- **Email:** info@kansaikaratewillawong.com.au
- **Head Instructor:** Sensei Allan Reyes (Sandan — 3rd Dan)
- **Instructors:** Hayden Reyes (Shodan), Chrystle Reyes (Junior Shodan)
- **Admin Manager:** Marie Reyes
- **Facebook:** https://www.facebook.com/kansaikaratewillawong
- **Instagram:** https://www.instagram.com/kansaikaratewillawong
- **Style:** Shitoryu Shukokai — traditional Japanese karate
- **Affiliation:** Kansai Karate Academy (Shihan Stephen Kelly), QKA, AKF

## Programs

| Program | Ages | URL |
|---|---|---|
| Cubs | 3–4 yrs | /programs/cubs |
| Little Lions | 5–7 yrs | /programs/little-lions |
| Juniors | 8–12 yrs | /programs/juniors |
| Adults & Teens | 13+ yrs | /programs/adults |

Note: There is NO separate Teens page — teens (13+) train with adults in a combined class.

## Timetable (2026)

| Class | Mon | Wed | Thu | Fri | Sat |
|---|---|---|---|---|---|
| Cubs (3–4 yrs) | 4:30–5:00pm | 4:30–5:00pm | — | — | 8:00–8:30am |
| Little Lions (5–7 yrs) | 5:15–6:00pm | 5:15–6:00pm (Combined) | 4:30–5:15pm | 4:30–5:15pm | 8:45–9:30am |
| Juniors Beg/Nov (White–Yellow+2) | 6:15–7:00pm | 5:15–6:00pm (Combined) | 5:30–6:15pm | 5:30–6:15pm | 10:30–11:15am |
| Juniors Intermediate (Orange–Blue) | 7:00–7:45pm | 5:15–6:00pm (Combined) | 6:15–7:00pm | 5:30–6:15pm | 10:30–11:15am |
| Juniors Advanced (Purple–Black) | 7:00–7:45pm | 6:15–7:00pm | 6:15–7:00pm | 6:15–7:00pm | 10:30–11:15am |
| Adults & Teens 13+ (White–Blue) | 7:45–8:30pm | 5:15–6:00pm (Combined) | 7:00–7:45pm | 6:15–7:00pm | 11:15–12:00pm |
| Adults & Teens 13+ (Purple–Black) | 7:45–8:30pm | 6:15–7:00pm | 7:00–7:45pm | 6:15–7:00pm | 11:15–12:00pm |
| Combined Group (Adults/Little Lions/Juniors) | — | 5:15–6:00pm | — | — | 9:30–10:15am |
| Group Privates Kata | TBA (Tue) | — | — | — | — |
| Group Privates Kumite | TBA (Tue) | — | — | — | — |
| Adult Group Private Kata/Kumite | — | — | — | — | TBA |

Tuesday = Group Privates only (times TBA). No regular classes on Tuesday.

## Kihon Booking URLs (PLACEHOLDER — replace when Kihon forms are set up)

| Program | Form URL |
|---|---|
| Cubs | `KIHON_CUBS_URL` |
| Little Lions | `KIHON_LITTLE_LIONS_URL` |
| Juniors | `KIHON_JUNIORS_URL` |
| Adults & Teens | `KIHON_ADULTS_URL` |
| Booking calendar | `KIHON_BOOKING_CALENDAR_URL` |

## Brand Colours

| Variable | Hex | Used For |
|---|---|---|
| `--kkgc-blue` | `#5B7DB1` | Nav, section backgrounds, CTAs |
| `--kkgc-blue-dark` | `#4A6DA0` | Hover states, darker panels |
| `--kkgc-yellow` | `#FFB800` | Accent, buttons, highlights |
| Table header blue | `#003087` | Timetable table headers only |

## Pages Built

| Path | Description |
|---|---|
| `/` | Homepage |
| `/programs/cubs` | Cubs program page |
| `/programs/cubs/timetable` | Cubs timetable |
| `/programs/little-lions` | Little Lions program page |
| `/programs/little-lions/timetable` | Little Lions timetable |
| `/programs/juniors` | Juniors program page |
| `/programs/juniors/timetable` | Juniors timetable |
| `/programs/adults` | Adults & Teens program page (13+) |
| `/programs/adults/timetable` | Adults & Teens timetable |
| `/timetable` | Full timetable page |
| `/about` | About page — Sensei Allan, team, style |
| `/thank-you` | Post-booking confirmation page |
| `/api/contact` | Form handler → n8n webhook |

## Outstanding / Next Steps

1. **Kihon forms** — set up program registration forms in Kihon, replace all `KIHON_*_URL` placeholders
2. **Kihon booking calendar** — replace `KIHON_BOOKING_CALENDAR_URL` with live URL
3. **n8n webhook** — build lead intake workflow, add `N8N_WEBHOOK_URL` to Vercel env vars (webhook name: `kkw-lead`)
4. **Testimonials** — replace placeholder quotes with real Google reviews when available
5. **Real photos** — replace KKGC placeholder images with actual Willawong dojo photos
6. **Google Maps embed** — add correct embed URL for Willawong dojo address
7. **SEO audit** — run after content is final
8. **Privacy Policy & Terms** — write Australian-compliant versions
9. **Domain cutover** — when ready: point kansaikaratewillawong.com.au DNS to Vercel

## Other Kansai Karate Locations (shown in footer)

- Gold Coast (Upper Coomera): https://kansaikarategoldcoast.com.au
- Sumner Park / Springfield / Moggill: https://www.kansaikarate.com.au
- Tarragindi: https://kansaikaratetarragindi.com.au
- Clayfield: https://www.karateclayfield.com
