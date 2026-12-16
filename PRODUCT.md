# Product

Drafted 2026-12-16 overnight from CLAUDE.md, memory-bank/projectbrief.md and Adam's chat instructions, because Adam was away. **Adam: confirm or correct this in the morning.**

## Register
brand (Persuade): the site's job is to make a worried visitor feel safe enough to call or book.

## Users
- Parents of kids and teens (ages 5 and up) with anxiety, behavior or school struggles, often on a phone, sometimes in a hard moment.
- Adults looking for therapy. Families on Medicaid/SoonerCare. Schools and pediatricians referring families.
- They arrive anxious and short on time. They need to see: this is safe, they take my insurance, I can be seen this week, here is how to reach someone.

## Product purpose
Safe Harbor Behavioral Health is a licensed therapy practice in the Tulsa area (Oklahoma). The website exists to get a worried person to a call or a booked appointment, and to be found on Google for local therapy searches.

## Brand personality
Calm, warm, trustworthy, modern. A harbor: shelter, steadiness, a light that guides you in. Premium and gentle, never clinical, never salesy, never flashy.

## Brand commitments (do not change)
- Colors: the existing navy, teal and cream tokens in tailwind.config.ts. No new hues (no purple).
- The moving boat hero on the home page (ScrollHarborHero) stays exactly as it is.
- Moving 3D imagery stays, restyled to feel modern and calming, never removed.
- Logo: navy and gold lighthouse.

## Anti-references
- Cold hospital or insurance-company look. Stock-template "wellness" gloss. Loud sales popups. Anything bouncy, neon or gimmicky. Pages that bury the phone number or the booking action.

## Strategic principles
1. A visitor should know within seconds: it is safe here, they take my insurance (Medicaid/SoonerCare), I can call or schedule right now.
2. The 988 crisis line is visible on every page. Medicaid/SoonerCare is prominent. Mobile first.
3. Calm motion only: slow, eased, never bouncy. Respect reduced-motion.
4. Readable first: strong contrast, large tap targets, plain 8th-grade language.

## Truth rules (never violate)
- One office phone: (918) 553-5746. Host: https://www.safeharborbehavioralhealth.com
- Claim only what is live: no medication management or psychiatric services, ages 5 and up, no CARF accreditation, no invented clinicians, testimonials, reviews or numbers.
- src/data/locations.ts is production data: never modify.
- Use the words therapy and therapist.
