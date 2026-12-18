(() => {
  "use strict";

  const auth = window.QikoAuth;
  const session = auth && auth.requireAuth();
  if (!auth || !session) return;

  const isGuest = Boolean(session.guest || (auth.isGuest && auth.isGuest()));
  const authUserEl = document.getElementById("auth-user");
  const authLogoutEl = document.getElementById("auth-logout");
  if (authUserEl) authUserEl.textContent = isGuest ? "Guest link" : session.email || "";
  if (authLogoutEl) {
    if (isGuest) {
      authLogoutEl.hidden = true;
    } else {
      authLogoutEl.addEventListener("click", () => auth.logout());
    }
  }

  const POSTS = [
    {
      id: "P01",
      date: "2026-12-17",
      format: "Static",
      topic: "Is your company AI ready?",
      hook: "Is your company AI ready?",
      status: "Draft",
      claims: "posts/P01/claims.md",
      slides: [
        { src: "posts/P01/exports/P01_v8_option-c.png", tag: "Draft" },
        { src: "posts/P01/exports/P01_v2_option-c2.png", tag: "Draft" },
        { src: "posts/P01/exports/P01_v2_option-a.png", tag: "Archive" },
        { src: "posts/P01/exports/P01_v10_option-b.png", tag: "Archive" },
        { src: "posts/P01/exports/P01_v2_option-d.png", tag: "Archive" },
        { src: "posts/P01/exports/P01_v6_option-e.png", tag: "Archive" },
      ],
      caption: `Is your company AI ready?

Not “do you use AI tools” — but whether AI systems can find your business, understand what you offer, and trust the information you publish.

Search and AI answers are different discovery experiences. If buyers ask an assistant before they reach your site, it is worth checking how you show up.

Explore Signal and see how your business appears in AI answers.
→ https://qiko.ai
(CTA destination pending Ali confirmation)

#AIvisibility #Signal #Qiko`,
    },
    {
      id: "P02",
      date: "2026-12-19",
      format: "Carousel",
      topic: "The four layers of AI readiness",
      hook: "Found is step one. Recommended takes three more.",
      status: "Draft",
      claims: "posts/P02/claims.md",
      slides: [
        { src: "posts/P02/exports/P02_v3_gates-01.png", tag: "Draft" },
        { src: "posts/P02/exports/P02_v3_gates-02.png", tag: "Draft" },
        { src: "posts/P02/exports/P02_v3_gates-03.png", tag: "Draft" },
        { src: "posts/P02/exports/P02_v3_gates-04.png", tag: "Draft" },
        { src: "posts/P02/exports/P02_v3_gates-05.png", tag: "Draft" },
        { src: "posts/P02/exports/P02_v3_gates-06.png", tag: "Draft" },
        { src: "posts/P02/exports/P02_v5_slide-01.png", tag: "Archive" },
        { src: "posts/P02/exports/P02_v4_slide-02.png", tag: "Archive" },
        { src: "posts/P02/exports/P02_v4_slide-03.png", tag: "Archive" },
        { src: "posts/P02/exports/P02_v4_slide-04.png", tag: "Archive" },
        { src: "posts/P02/exports/P02_v4_slide-05.png", tag: "Archive" },
        { src: "posts/P02/exports/P02_v4_slide-06.png", tag: "Archive" },
        { src: "posts/P02/exports/P02_v1_studio-01.png", tag: "Archive" },
        { src: "posts/P02/exports/P02_v1_studio-02.png", tag: "Archive" },
        { src: "posts/P02/exports/P02_v1_studio-03.png", tag: "Archive" },
        { src: "posts/P02/exports/P02_v1_studio-04.png", tag: "Archive" },
        { src: "posts/P02/exports/P02_v1_studio-05.png", tag: "Archive" },
        { src: "posts/P02/exports/P02_v1_studio-06.png", tag: "Archive" },
      ],
      caption: `Getting found by AI is step one. Getting recommended takes three more.

Follow one traveller question through the four gates:
1. Found: do you appear for the question guests actually ask?
2. Understood: are your details specific enough to answer it?
3. Trusted: do your hours, prices and phone match everywhere?
4. Acted on: is there one clear way to book, call or enquire?

Each slide has a two-minute test you can run today. Save this and send it to whoever runs your website.

Want to see where you stand? Explore Signal.
→ https://qiko.ai

Examples use a sample hotel name.

#AIvisibility #Signal #Qiko`,
    },
    {
      id: "P03",
      date: "2026-12-21",
      format: "Carousel",
      topic: "Google vs AI",
      hook: "Google vs AI. 10 links to click. Or 1 answer to trust.",
      status: "Draft",
      claims: "posts/P03/claims.md",
      slides: [
        { src: "posts/P03/exports/P03_v2_slide-01.png", tag: "Draft" },
        { src: "posts/P03/exports/P03_v1_slide-02.png", tag: "Draft" },
        { src: "posts/P03/exports/P03_v1_slide-03.png", tag: "Draft" },
        { src: "posts/P03/exports/P03_v6_static.png", tag: "Archive" },
      ],
      caption: `Google vs AI.

10 links to click. Or 1 answer to trust.

Search habits are shifting faster in the UAE: 60% of travellers already plan trips with AI (ATM Travel Trends Report 2025), against a 48% global average. AI Mode queries run longer, with more follow-ups (Google Year in Search 2026, UAE).

Ranking gets clicks. Clarity gets cited.
1. Answer real questions
2. Keep facts consistent
3. Track citations, not ranks

Save this for your next search audit.
→ https://qiko.ai

#AIvisibility #Signal #Qiko`,
    },
    {
      id: "P04",
      date: "2026-12-23",
      format: "Carousel",
      topic: "Would AI recommend your hotel to this guest?",
      hook: "Would AI recommend your hotel to this guest?",
      status: "Draft",
      claims: "posts/P04/claims.md",
      slides: [
        { src: "posts/P04/exports/P04_v4_slide-01.png", tag: "Draft" },
        { src: "posts/P04/exports/P04_v4_slide-02.png", tag: "Draft" },
        { src: "posts/P04/exports/P04_v4_slide-03.png", tag: "Draft" },
        { src: "posts/P04/exports/P04_v4_slide-04.png", tag: "Draft" },
        { src: "posts/P04/exports/P04_v3_slide-01.png", tag: "Archive" },
        { src: "posts/P04/exports/P04_v3_slide-02.png", tag: "Archive" },
        { src: "posts/P04/exports/P04_v3_slide-03.png", tag: "Archive" },
        { src: "posts/P04/exports/P04_v3_slide-04.png", tag: "Archive" },
        { src: "posts/P04/exports/P04_v3_slide-05.png", tag: "Archive" },
        { src: "posts/P04/exports/P04_v3_slide-06.png", tag: "Archive" },
      ],
      caption: `Would AI recommend your hotel to this guest?

Travellers no longer search "5-star hotel". They ask with real filters: shaded kids' pool, interconnecting rooms, late check-out, quiet dining, under 30 min from DXB.

Generic promises lose. Tangible details win.
1. Name real amenities in plain HTML
2. Publish clear policies
3. Test the exact prompt guests ask

If it is buried in a PDF, AI cannot recommend it.

Save this for your next hotel content audit.
→ https://qiko.ai

Illustrative prompt only. Not a live AI answer or ranking.

#AIvisibility #Hotels #Signal #Qiko`,
    },
    {
      id: "P05",
      date: "2026-12-25",
      format: "Static",
      topic: "Christmas greeting",
      hook: "Merry Christmas. Wishing you peace, joy, and a bright 2027.",
      status: "Draft",
      claims: "posts/P05/claims.md",
      slides: [
        { src: "posts/P05/exports/P05_v1_option-c.png", tag: "Draft" },
        { src: "posts/P05/exports/P05_v1_option-d.png", tag: "Draft" },
        { src: "posts/P05/exports/P05_v1_option-e.png", tag: "Draft" },
        { src: "posts/P05/exports/P05_v4_option-a.png", tag: "Archive" },
        { src: "posts/P05/exports/P05_v4_option-b.png", tag: "Archive" },
      ],
      caption: `Merry Christmas.

Wishing you peace, joy, and a bright 2027.

From all of us at Qiko
→ https://qiko.ai`,
    },
    {
      id: "P06",
      date: "2026-12-28",
      format: "Carousel",
      topic: "Are you making the most of your data?",
      hook: "Are you making the most of your data?",
      status: "Draft",
      claims: "posts/P06/claims.md",
      slides: [
        { src: "posts/P06/exports/P06_v2_slide-01.png", tag: "Draft" },
        { src: "posts/P06/exports/P06_v2_slide-02.png", tag: "Draft" },
        { src: "posts/P06/exports/P06_v2_slide-03.png", tag: "Draft" },
        { src: "posts/P06/exports/P06_v2_slide-04.png", tag: "Draft" },
        { src: "posts/P06/exports/P06_v2_slide-05.png", tag: "Draft" },
        { src: "posts/P06/exports/P06_v2_slide-06.png", tag: "Draft" },
        { src: "posts/P06/exports/P06_v1_slide-01.png", tag: "Archive" },
        { src: "posts/P06/exports/P06_v1_slide-02.png", tag: "Archive" },
        { src: "posts/P06/exports/P06_v1_slide-03.png", tag: "Archive" },
        { src: "posts/P06/exports/P06_v1_slide-04.png", tag: "Archive" },
        { src: "posts/P06/exports/P06_v1_slide-05.png", tag: "Archive" },
        { src: "posts/P06/exports/P06_v1_slide-06.png", tag: "Archive" },
      ],
      caption: `Collecting data and using it are different things.

A hotel might hear the same guest questions every week, spread across an inbox, a spreadsheet and the front desk. The useful part is the pattern, and what a person chooses to do with it.

The hotel and the enquiries in this carousel are fictional. Qiko is not claiming to connect those systems or to act on them automatically.

What repeating question is sitting in your own data?`,
    },
    {
      id: "P07",
      date: "2026-12-30",
      format: "Carousel",
      topic: "Is AI getting your business right?",
      hook: "Is AI getting your business right? 4 live tests to run today.",
      status: "Draft",
      claims: "posts/P07/claims.md",
      slides: [
        { src: "posts/P07/exports/P07_v1_slide-01.png", tag: "Draft" },
        { src: "posts/P07/exports/P07_v1_slide-02.png", tag: "Draft" },
        { src: "posts/P07/exports/P07_v1_slide-03.png", tag: "Draft" },
        { src: "posts/P07/exports/P07_v1_slide-04.png", tag: "Draft" },
        { src: "posts/P07/exports/P07_v1_slide-05.png", tag: "Draft" },
        { src: "posts/P07/exports/P07_v1_slide-06.png", tag: "Draft" },
        { src: "posts/P07/exports/P07_v1_option-a.png", tag: "Archive" },
        { src: "posts/P07/exports/P07_v3_static.png", tag: "Archive" },
      ],
      caption: `Is AI getting your business right?

Four live tests to run today, with the exact prompts to try:
1. Accuracy: hours, address, cancellation
2. Discovery: unbranded category shortlist
3. Details: amenities and policies
4. Sources: which pages get cited

Save and share this check with your team. Run it every quarter.
→ https://qiko.ai

#AIvisibility #Signal #Qiko`,
    },
    {
      id: "P08",
      date: "2027-01-01",
      format: "Static",
      topic: "A new year for how people discover",
      hook: "A new year for how people discover. Less searching. More asking.",
      status: "Draft",
      claims: "posts/P08/claims.md",
      slides: [
        { src: "posts/P08/exports/P08_v1_option-a.png", tag: "Draft" },
        { src: "posts/P08/exports/P08_v2_static.png", tag: "Archive" },
      ],
      caption: `Happy New Year.

A new year for how people discover.
Less searching. More asking. Show up where decisions start.

→ https://qiko.ai

#AIvisibility #Signal #Qiko`,
    },
    {
      id: "P09",
      date: "2027-01-04",
      format: "Carousel",
      topic: "Five checks for AI visibility",
      hook: "Five AI visibility checks for your business.",
      status: "Draft",
      claims: "posts/P09/claims.md",
      slides: [
        { src: "posts/P09/exports/P09_v2_slide-01.png", tag: "Draft" },
        { src: "posts/P09/exports/P09_v2_slide-02.png", tag: "Draft" },
        { src: "posts/P09/exports/P09_v2_slide-03.png", tag: "Draft" },
        { src: "posts/P09/exports/P09_v2_slide-04.png", tag: "Draft" },
        { src: "posts/P09/exports/P09_v2_slide-05.png", tag: "Draft" },
        { src: "posts/P09/exports/P09_v2_slide-06.png", tag: "Draft" },
        { src: "posts/P09/exports/P09_v2_slide-07.png", tag: "Draft" },
        { src: "posts/P09/exports/P09_v1_slide-01.png", tag: "Archive" },
        { src: "posts/P09/exports/P09_v1_slide-02.png", tag: "Archive" },
        { src: "posts/P09/exports/P09_v1_slide-03.png", tag: "Archive" },
        { src: "posts/P09/exports/P09_v1_slide-04.png", tag: "Archive" },
        { src: "posts/P09/exports/P09_v1_slide-05.png", tag: "Archive" },
        { src: "posts/P09/exports/P09_v1_slide-06.png", tag: "Archive" },
        { src: "posts/P09/exports/P09_v1_slide-07.png", tag: "Archive" },
      ],
      caption: `Five checks worth saving before you assume an assistant can recommend you.

1. Can people reach your public website?
2. Are your services described in plain language?
3. Do your name, address and hours match across public pages?
4. Are your claims backed by something a reader can check?
5. What does an AI answer actually say about you?

These are diagnostic checks, not guaranteed ranking factors. The last one is a snapshot, not a verdict.

Save this, share it with your team, and explore Signal if you want a structured look at the same questions.
→ https://qiko.ai
(CTA destination pending Ali confirmation. Use it only if the approved assessment covers these checks.)`,
    },
    {
      id: "P10",
      date: "2027-01-07",
      format: "Carousel",
      topic: "AI visibility: claim vs evidence",
      hook: "Does a beautiful website make you AI ready?",
      status: "Draft",
      claims: "posts/P10/claims.md",
      slides: [
        { src: "posts/P10/exports/P10_v4_slide-01.png", tag: "Draft" },
        { src: "posts/P10/exports/P10_v2_slide-02.png", tag: "Draft" },
        { src: "posts/P10/exports/P10_v2_slide-03.png", tag: "Draft" },
        { src: "posts/P10/exports/P10_v2_slide-04.png", tag: "Draft" },
        { src: "posts/P10/exports/P10_v2_slide-05.png", tag: "Draft" },
        { src: "posts/P10/exports/P10_v2_slide-06.png", tag: "Draft" },
        { src: "posts/P10/exports/P10_v1_slide-01.png", tag: "Archive" },
        { src: "posts/P10/exports/P10_v1_slide-02.png", tag: "Archive" },
        { src: "posts/P10/exports/P10_v1_slide-03.png", tag: "Archive" },
        { src: "posts/P10/exports/P10_v1_slide-04.png", tag: "Archive" },
        { src: "posts/P10/exports/P10_v1_slide-05.png", tag: "Archive" },
        { src: "posts/P10/exports/P10_v1_slide-06.png", tag: "Archive" },
      ],
      caption: `Does a beautiful website make you AI ready?

Design helps people find their way. Assistants also need clear, specific information they can interpret.

Try a simple test:
1. Open your public pages.
2. Ask one real question about your business.
3. Compare the answer with what your site actually says.

The sites in this carousel are fictional and labelled illustrative. No score is shown, and a design tweak does not guarantee a recommendation.

Measure before you assume.
→ https://qiko.ai
(CTA destination pending Ali confirmation)

#AIvisibility #Signal #Qiko`,
    },
    {
      id: "P11",
      date: "2027-01-11",
      format: "Reel",
      topic: "Which hotel does AI actually pick?",
      hook: "Which hotel does AI actually pick?",
      status: "Draft",
      claims: "sources/P11-experiment.md",
      video: "posts/P11/exports/P11_v5_reel.mp4",
      poster: "posts/P11/exports/P11_v1_option-a.png",
      slides: [
        { src: "posts/P11/exports/P11_v1_option-a.png", tag: "Draft" },
        { src: "posts/P11/exports/P11_v5_reel.mp4", tag: "Draft" },
        { src: "posts/P11/exports/P11_v6_cover.png", tag: "Archive" },
      ],
      caption: `Which hotel does AI actually pick?

Find a quiet Dubai beach hotel with a shaded kids' pool.

Watch the live prompt test, then ask: would your hotel make the shortlist?

This reel uses a logged snapshot. It is not a definitive ranking. Answers can change by model, date and settings.

→ https://qiko.ai

#AIvisibility #Signal #Qiko`,
    },
    {
      id: "P12",
      date: "2027-01-15",
      format: "Reel",
      topic: "Same question. Two very different answers.",
      hook: "Same question. Two very different answers.",
      status: "Draft",
      claims: "sources/P12-experiment.md",
      video: "posts/P12/exports/P12_v2_reel.mp4",
      poster: "posts/P12/exports/P12_v1_option-a.png",
      slides: [
        { src: "posts/P12/exports/P12_v1_option-a.png", tag: "Draft" },
        { src: "posts/P12/exports/P12_v2_reel.mp4", tag: "Draft" },
        { src: "posts/P12/exports/P12_v2_cover.png", tag: "Archive" },
      ],
      caption: `Same question. Two very different answers.

Watch the real recordings: Google vs Gemini, then the comparison and verdict.

One logged snapshot. Not a hotel ranking. SERPs and answers change.

→ https://qiko.ai

#AIvisibility #Signal #Qiko #FactOrHype`,
    },
    {
      id: "P14",
      date: "2027-01-19",
      format: "Static",
      topic: "Skip the 5-year predictions. Check what AI says today.",
      hook: "Skip the 5-year predictions. Check what AI says today.",
      status: "Draft",
      claims: "posts/P14/claims.md",
      slides: [
        { src: "posts/P14/exports/P14_v1_option-a.png", tag: "Draft" },
        { src: "posts/P14/exports/P14_v6_slide-01.png", tag: "Archive" },
      ],
      caption: `Skip the 5-year predictions.
Check what AI says today.

Forecasts make headlines. Live AI answers shape today's shortlists.

Signal looks at what an assistant can use today. It does not predict 2029.
→ https://qiko.ai

#AIvisibility #Signal #Qiko`,
    },
    {
      id: "P15",
      date: "2027-01-21",
      format: "Carousel",
      topic: "What changed in AI this week.",
      hook: "What changed in AI this week.",
      status: "Draft",
      claims: "posts/P15/claims.md",
      slides: [
        { src: "posts/P15/exports/P15_v1_option-a.png", tag: "Draft" },
        { src: "posts/P15/exports/P15_v2_slide-01.png", tag: "Archive" },
        { src: "posts/P15/exports/P15_v1_slide-02.png", tag: "Archive" },
        { src: "posts/P15/exports/P15_v1_slide-03.png", tag: "Archive" },
        { src: "posts/P15/exports/P15_v1_slide-04.png", tag: "Archive" },
        { src: "posts/P15/exports/P15_v1_slide-05.png", tag: "Archive" },
        { src: "posts/P15/exports/P15_v1_slide-06.png", tag: "Archive" },
      ],
      caption: `What changed in AI this week.

Real footage. Verified facts. No hype.

Tool tested · Real use case · Verdict
→ https://qiko.ai

#AIvisibility #Signal #Qiko #AIWatch`,
    },
    {
      id: "P18",
      date: "2027-01-23",
      format: "Reel",
      topic: "Your customer just asked AI. Did it name you?",
      hook: "Your customer just asked AI. Did it name you?",
      status: "Draft",
      claims: "posts/P18/claims.md",
      video: "posts/P18/exports/P18_v1_reel.mp4",
      poster: "posts/P18/exports/P18_v3_template.png",
      slides: [
        { src: "posts/P18/exports/P18_v3_template.png", tag: "Draft" },
        { src: "posts/P18/exports/P18_v1_reel.mp4", tag: "Draft" },
        { src: "posts/P18/exports/P18_v2_template.png", tag: "Archive" },
        { src: "posts/P18/exports/P18_v1_template.png", tag: "Archive" },
      ],
      caption: `Your customer just asked AI.
Did it name you?

People still search. Buyers also ask, and the shortlist can look different.

This Prompt Stack reel is a reusable Signal template:
Hook → show the exact prompt → show what came back → one clear CTA.

No rankings. No hype. Just a logged ask and a logged answer.

Check what assistants can use today.
→ https://qiko.ai

#AIvisibility #Signal #Qiko #Reels`,
    },
    {
      id: "P19",
      date: "2027-01-26",
      format: "Reel",
      topic: "AI is unlocking hard science startups.",
      hook: "AI is unlocking hard science startups.",
      status: "Draft",
      claims: "posts/P19/claims.md",
      video: "posts/P19/exports/P19_v1_reel.mp4",
      poster: "posts/P19/exports/P19_v5_template.png",
      slides: [
        { src: "posts/P19/exports/P19_v5_template.png", tag: "Draft" },
        { src: "posts/P19/exports/P19_v1_reel.mp4", tag: "Draft" },
        { src: "posts/P19/exports/P19_v4_template.png", tag: "Archive" },
        { src: "posts/P19/exports/P19_v3_template.png", tag: "Archive" },
        { src: "posts/P19/exports/P19_v2_template.png", tag: "Archive" },
        { src: "posts/P19/exports/P19_v1_template.png", tag: "Archive" },
      ],
      caption: `AI is unlocking hard science startups.

AI in startups is moving fast, especially where hard science can take on bigger problems.

Apply AI across most of science and new possibilities open up. What is not blocked by the laws of physics may turn out to be achievable.

What scientific breakthrough do you think AI unlocks next?

→ https://qiko.ai

#AIvisibility #Signal #Qiko #Reels`,
    },
    {
      id: "P20",
      date: "2027-01-28",
      format: "Reel",
      topic: "AI Builds Real Jobs.",
      hook: "AI Builds Real Jobs.",
      status: "Draft",
      claims: "posts/P20/claims.md",
      video: "posts/P20/exports/P20_v1_reel.mp4",
      poster: "posts/P20/exports/P20_v1_poster.png",
      slides: [
        { src: "posts/P20/exports/P20_v1_poster.png", tag: "Draft" },
        { src: "posts/P20/exports/P20_v1_reel.mp4", tag: "Draft" },
      ],
      caption: `AI builds real jobs.

Not just software. Real trades and tools for everyone.

AI is unlike previous waves. It is creating demand in construction, electrician work, and plumbing, and it is giving people a new tool rather than only replacing one.

Will AI create more jobs than it changes?

Drop your take.
→ https://qiko.ai

#AIvisibility #Signal #Qiko #Reels #FutureOfWork`,
    },
    {
      id: "AIW01",
      date: "2027-01-17",
      format: "Carousel",
      topic: "Qiko AI Watch / 01 · GPT-6.3 Astra",
      hook: "GPT-6.3 Astra is here. Look what people are already building.",
      status: "Draft",
      claims: "posts/AIW01/claims.md",
      slides: [
        { src: "posts/AIW01/exports/AIW01_v1_01-cover.png", tag: "Draft" },
        { src: "posts/AIW01/exports/AIW01_v3_02-document.png", tag: "Draft" },
        { src: "posts/AIW01/exports/AIW01_v3_03-cars.png", tag: "Draft" },
        { src: "posts/AIW01/exports/AIW01_v3_04-car-diagnosis.png", tag: "Draft" },
        { src: "posts/AIW01/exports/AIW01_v3_05-property-tour.png", tag: "Draft" },
        { src: "posts/AIW01/exports/AIW01_v3_06-football.png", tag: "Draft" },
        { src: "posts/AIW01/exports/AIW01_v3_07-tennis.png", tag: "Draft" },
        { src: "posts/AIW01/exports/AIW01_v3_08-environment.png", tag: "Draft" },
        { src: "posts/AIW01/exports/AIW01_v3_09-water-simulation.png", tag: "Draft" },
        { src: "posts/AIW01/exports/AIW01_v1_10-closing.png", tag: "Draft" },
        { src: "posts/AIW01/exports/AIW01_v1_02-document.png", tag: "Archive" },
        { src: "posts/AIW01/exports/AIW01_v1_03-cars.png", tag: "Archive" },
        { src: "posts/AIW01/exports/AIW01_v2_02-document.png", tag: "Archive" },
        { src: "posts/AIW01/exports/AIW01_v2_03-cars.png", tag: "Archive" },
      ],
      caption: `AI is no longer just about understanding text.

With GPT-6.3 Astra, creators are exploring what happens when AI can interpret motion, sound, images and real-world environments together.

From reconstructing documents and identifying passing cars to building immersive 3D environments, these early experiments offer a glimpse into what's becoming possible.

But the bigger question for businesses is this:

As AI becomes better at understanding the world, how well does it understand your business?

Can it find you? Understand what you offer? Trust your information? Recommend you?

That's where AI readiness comes in.

Swipe through eight experiments worth seeing.

Discover Qiko Signal at qiko.ai.

Original demonstrations credited on each slide. These are individual experiments, not independently validated performance benchmarks.

#Qiko #AIVisibility #AIReadiness #ArtificialIntelligence #GPT63 #BusinessIntelligence #AgentEconomy`,
    },
  ];

  const track = document.getElementById("timeline-track");
  const stage = document.getElementById("timeline-stage");
  const navTrack = document.getElementById("timeline-nav");
  const navInner = document.getElementById("timeline-nav-inner");
  const viewer = document.getElementById("ig-viewer");
  const searchInput = document.getElementById("search");
  const mediaEl = document.getElementById("ig-media");
  const imgEl = document.getElementById("ig-img");
  const videoEl = document.getElementById("ig-video");
  const prevBtn = document.getElementById("ig-prev");
  const nextBtn = document.getElementById("ig-next");
  const dotsEl = document.getElementById("ig-dots");
  const counterEl = document.getElementById("ig-counter");

  const isVideoSrc = (src) => /\.mp4($|\?)/i.test(src || "");
  const slideSrc = (slide) => (typeof slide === "string" ? slide : slide?.src || "");
  const slideTag = (slide) => {
    if (typeof slide === "string") return "Draft";
    const tag = String(slide?.tag || "Draft");
    return tag.toLowerCase() === "archive" ? "Archive" : "Draft";
  };
  const postSlides = (post) => (Array.isArray(post.slides) ? post.slides : []);
  const postThumb = (post) => {
    const frames = postSlides(post).map(slideSrc);
    return post.poster || frames.find((s) => !isVideoSrc(s)) || frames[0] || "";
  };
  const postAsset = (post, index = 0) => {
    const frames = postSlides(post);
    const asset = slideSrc(frames[index]);
    if (post.video && (post.format === "Reel" || isVideoSrc(asset) || isVideoSrc(post.video))) {
      if (isVideoSrc(asset)) return asset;
    }
    return asset || "";
  };
  const postHasTag = (post, tag) => postSlides(post).some((s) => slideTag(s) === tag);
  const activeSlides = (post) => {
    const slides = postSlides(post);
    if (state.tag === "all") return slides;
    return slides.filter((s) => slideTag(s) === state.tag);
  };

  const svgImageIcon = (size = 12) =>
    `<svg viewBox="0 0 16 16" width="${size}" height="${size}" fill="none" aria-hidden="true"><rect x="1.5" y="2.5" width="13" height="11" rx="1.5" stroke="currentColor" stroke-width="1.4"/><circle cx="5.2" cy="6" r="1.2" fill="currentColor"/><path d="M2.5 11.5l3.2-3.2a1 1 0 011.3 0L10 11l1.4-1.4a1 1 0 011.3 0l1.3 1.3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const svgReelIcon = (size = 12) =>
    `<svg viewBox="0 0 16 16" width="${size}" height="${size}" fill="none" aria-hidden="true"><rect x="2" y="1.5" width="12" height="13" rx="2.5" stroke="currentColor" stroke-width="1.4"/><path d="M6.2 5.2v5.6L11 8 6.2 5.2z" fill="currentColor"/></svg>`;
  const formatIconHtml = (format, size = 12) =>
    format === "Reel"
      ? `<span class="fmt-icon is-reel" title="Reel">${svgReelIcon(size)}</span>`
      : `<span class="fmt-icon is-image" title="${esc(format || "Image")}">${svgImageIcon(size)}</span>`;

  function stopVideo() {
    if (!videoEl) return;
    videoEl.pause();
    videoEl.removeAttribute("src");
    videoEl.load();
    videoEl.hidden = true;
  }

  const state = {
    format: "all",
    month: "all",
    status: "all",
    tag: "all",
    query: "",
    activeId: null,
    activePost: null,
    slideIndex: 0,
    mainX: 0,
    navX: 0,
  };

  const esc = (value) =>
    String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const fmtDate = (iso) =>
    new Date(`${iso}T12:00:00`).toLocaleDateString("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  const dayLabel = (iso) =>
    new Date(`${iso}T12:00:00`).toLocaleDateString("en-GB", {
      day: "numeric",
    });

  const weekdayLabel = (iso) =>
    new Date(`${iso}T12:00:00`).toLocaleDateString("en-GB", {
      weekday: "short",
    });

  const monthTitle = (ym) => {
    const [y, m] = ym.split("-").map(Number);
    return new Date(y, m - 1, 1).toLocaleDateString("en-GB", {
      month: "long",
      year: "numeric",
    });
  };

  const monthOf = (iso) => iso.slice(0, 7);

  const toIso = (date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  };

  function eachDay(startIso, endIso) {
    const days = [];
    const cursor = new Date(`${startIso}T12:00:00`);
    const end = new Date(`${endIso}T12:00:00`);
    while (cursor <= end) {
      days.push(toIso(cursor));
      cursor.setDate(cursor.getDate() + 1);
    }
    return days;
  }

  function filteredPosts() {
    const q = state.query.trim().toLowerCase();
    return POSTS.filter((post) => {
      if (state.format !== "all" && post.format !== state.format) return false;
      if (state.month !== "all" && monthOf(post.date) !== state.month) return false;
      if (state.status !== "all" && post.status !== state.status) return false;
      if (state.tag !== "all") {
        const tagged = activeSlides(post);
        if (!tagged.length && !(state.tag === "Draft" && !postSlides(post).length)) return false;
      }
      if (!q) return true;
      const hay = [post.id, post.topic, post.hook, post.format, post.status, post.caption]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function maxScroll(inner, viewport) {
    return Math.max(0, inner.scrollWidth - viewport.clientWidth);
  }

  function applyTransforms() {
    track.style.transform = `translate3d(${state.mainX}px, 0, 0)`;
    navInner.style.transform = `translate3d(${state.navX}px, 0, 0)`;
  }

  function setMainX(x, animate, opts = {}) {
    const max = maxScroll(track, stage);
    state.mainX = -clamp(-x, 0, max);
    if (animate) track.style.transition = "transform 0.28s ease";
    else track.style.transition = "none";
    applyTransforms();
    // Skip when selecting a card — sync would overwrite active before scroll settles.
    if (opts.sync !== false) syncActiveFromScroll();
  }

  function setNavX(x, animate) {
    const max = maxScroll(navInner, navTrack);
    state.navX = -clamp(-x, 0, max);
    if (animate) navInner.style.transition = "transform 0.28s ease";
    else navInner.style.transition = "none";
    applyTransforms();
  }

  function syncActiveFromScroll() {
    const cards = [...track.querySelectorAll(".tl-card")];
    if (!cards.length) return;
    const center = stage.clientWidth / 2;
    let best = cards[0];
    let bestDist = Infinity;
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const mid = rect.left + rect.width / 2;
      const dist = Math.abs(mid - center);
      if (dist < bestDist) {
        bestDist = dist;
        best = card;
      }
    });
    setActiveId(best.dataset.id, false);
  }

  function setActiveId(id, scrollTo) {
    state.activeId = id;
    const post = POSTS.find((p) => p.id === id);
    const activeDate = post ? post.date : null;

    track.querySelectorAll(".tl-card").forEach((card) => {
      card.classList.toggle("active", card.dataset.id === id);
    });
    navInner.querySelectorAll(".nav-marker").forEach((marker) => {
      marker.classList.toggle("active", marker.dataset.date === activeDate);
    });

    if (!scrollTo) return;
    const card = track.querySelector(`.tl-card[data-id="${id}"]`);
    const marker = activeDate
      ? navInner.querySelector(`.nav-marker[data-date="${activeDate}"]`)
      : null;
    if (card) {
      const target = -(card.offsetLeft - (stage.clientWidth - card.offsetWidth) / 2);
      setMainX(target, true, { sync: false });
    }
    if (marker) {
      const target = -(marker.offsetLeft - (navTrack.clientWidth - marker.offsetWidth) / 2);
      setNavX(target, true);
    }
  }

  function groupPostsByDate(posts) {
    const groups = [];
    const map = new Map();
    posts.forEach((post) => {
      if (!map.has(post.date)) {
        const group = { date: post.date, posts: [], count: 0, firstId: post.id };
        map.set(post.date, group);
        groups.push(group);
      }
      const group = map.get(post.date);
      group.posts.push(post);
      group.count = group.posts.length;
    });
    return groups;
  }

  function enableDrag(viewport, getX, setX) {
    let pointerActive = false;
    let dragging = false;
    let startX = 0;
    let origin = 0;
    let moved = 0;
    let pointerId = null;
    viewport._dragMoved = false;

    viewport.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      pointerActive = true;
      dragging = false;
      moved = 0;
      viewport._dragMoved = false;
      startX = event.clientX;
      origin = getX();
      pointerId = event.pointerId;
    });

    viewport.addEventListener("pointermove", (event) => {
      if (!pointerActive || event.pointerId !== pointerId) return;
      const dx = event.clientX - startX;
      moved = Math.max(moved, Math.abs(dx));
      if (!dragging && moved < 8) return;
      if (!dragging) {
        dragging = true;
        viewport._dragMoved = true;
        viewport.classList.add("dragging");
        try {
          viewport.setPointerCapture(event.pointerId);
        } catch (_) {
          /* ignore */
        }
      }
      setX(origin + dx, false);
    });

    const endPointer = (event) => {
      if (!pointerActive || (event && pointerId != null && event.pointerId !== pointerId)) return;
      if (moved > 8) viewport._dragMoved = true;
      pointerActive = false;
      dragging = false;
      pointerId = null;
      viewport.classList.remove("dragging");
      // Keep _dragMoved true through the following click event, then clear.
      if (viewport._dragMoved) {
        window.setTimeout(() => {
          viewport._dragMoved = false;
        }, 0);
      }
    };

    viewport.addEventListener("pointerup", endPointer);
    viewport.addEventListener("pointercancel", endPointer);

    viewport.addEventListener(
      "wheel",
      (event) => {
        if (Math.abs(event.deltaX) < Math.abs(event.deltaY) && Math.abs(event.deltaY) < 2) return;
        event.preventDefault();
        const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
        setX(getX() - delta, false);
      },
      { passive: false }
    );
  }

  enableDrag(stage, () => state.mainX, (x, animate) => setMainX(x, animate));
  enableDrag(navTrack, () => state.navX, (x, animate) => setNavX(x, animate));

  function renderTimeline() {
    const posts = filteredPosts();
    document.getElementById("stat-visible").textContent = String(posts.length);

    if (!posts.length) {
      navInner.innerHTML = "";
      track.innerHTML = `<p class="empty">No posts match these filters.</p>`;
      state.mainX = 0;
      state.navX = 0;
      applyTransforms();
      return;
    }

    const dateGroups = groupPostsByDate(posts);
    const byDate = new Map(dateGroups.map((g) => [g.date, g]));
    const startIso = posts[0].date;
    const endIso = posts[posts.length - 1].date;
    const allDays = eachDay(startIso, endIso);

    const months = [];
    allDays.forEach((iso) => {
      const ym = monthOf(iso);
      if (!months.length || months[months.length - 1].ym !== ym) {
        months.push({ ym, days: [] });
      }
      months[months.length - 1].days.push(iso);
    });

    navInner.innerHTML = months
      .map((month) => {
        const cells = month.days
          .map((iso) => {
            const group = byDate.get(iso);
            if (!group) {
              return `
              <span class="nav-marker is-empty" aria-hidden="true">
                <span class="nm-wd">${esc(weekdayLabel(iso))}</span>
                <span class="nm-day">${esc(dayLabel(iso))}</span>
              </span>`;
            }
            const label = group.count === 1 ? "1 post" : `${group.count} posts`;
            const ids = group.posts.map((p) => p.id).join(", ");
            const hasReel = group.posts.some((p) => p.format === "Reel");
            const hasImage = group.posts.some((p) => p.format !== "Reel");
            const icons = [
              hasImage ? `<span class="nm-icon nm-image">${svgImageIcon(12)}</span>` : "",
              hasReel ? `<span class="nm-icon nm-reel">${svgReelIcon(12)}</span>` : "",
            ].join("");
            return `
            <button type="button" class="nav-marker has-post" data-date="${esc(iso)}" data-id="${esc(group.firstId)}" aria-label="${esc(fmtDate(iso))}: ${esc(label)} (${esc(ids)})">
              <span class="nm-wd">${esc(weekdayLabel(iso))}</span>
              <span class="nm-day">${esc(dayLabel(iso))}</span>
              <span class="nm-icons">${icons}</span>
            </button>`;
          })
          .join("");

        return `
        <section class="cal-month">
          <p class="cal-month-label">${esc(monthTitle(month.ym))}</p>
          <div class="cal-days">${cells}</div>
        </section>`;
      })
      .join("");

    track.innerHTML = posts
      .map((post) => {
        const reelClass = post.format === "Reel" ? " is-reel" : "";
        const allFrames = postSlides(post).length
          ? postSlides(post)
          : [{ src: postThumb(post), tag: "Draft" }].filter((s) => slideSrc(s));
        const frames =
          state.tag === "all" ? allFrames : allFrames.filter((s) => slideTag(s) === state.tag);
        const maxTiles = 20;
        const overflow = frames.length > maxTiles;
        const shown = overflow ? frames.slice(0, maxTiles - 1) : frames;
        const mosaicN = overflow ? maxTiles : frames.length;
        const hasDraft = postHasTag(post, "Draft") || !postSlides(post).length;
        const hasArchive = postHasTag(post, "Archive");
        const tiles =
          shown
            .map((slide, i) => {
              const src = slideSrc(slide);
              const tag = slideTag(slide);
              const video = isVideoSrc(src);
              const visual = video
                ? `<video src="${esc(src)}" ${post.poster ? `poster="${esc(post.poster)}"` : ""} muted playsinline preload="metadata"></video>`
                : `<img src="${esc(src)}" alt="" loading="lazy" draggable="false" />`;
              const label = video ? "video" : "image";
              return `<button type="button" class="tl-tile" data-index="${i}" aria-label="Open ${esc(post.id)} ${label} ${i + 1} · ${tag}">${visual}<span class="tl-tile-tag${tag === "Archive" ? " is-archive" : ""}">${tag}</span>${frames.length > 1 ? `<span class="tl-num">${i + 1}</span>` : ""}</button>`;
            })
            .join("") +
          (overflow
            ? `<button type="button" class="tl-tile tl-tile-more" data-index="${maxTiles - 1}" aria-label="Open ${esc(post.id)} · ${frames.length} items"><span class="tl-more">20+</span></button>`
            : "");
        return `
        <article class="tl-card${reelClass}" data-id="${esc(post.id)}">
          <div class="tl-media">
            <div class="tl-mosaic" data-n="${mosaicN}">${tiles}</div>
            <div class="tl-badges">
              <span class="badge">${esc(post.id)}</span>
              ${hasDraft && state.tag !== "Archive" ? `<span class="badge draft">Draft</span>` : ""}
              ${hasArchive && state.tag !== "Draft" ? `<span class="badge archive">Archive</span>` : ""}
            </div>
          </div>
          <div class="tl-body">
            <span class="tl-date">${esc(fmtDate(post.date))}</span>
            <div class="tl-title-row">
              <span class="tl-format-icon">${formatIconHtml(post.format, 12)}</span>
              <h2 class="tl-topic">${esc(post.topic)}</h2>
            </div>
            <p class="tl-hook">${esc(post.hook)}</p>
          </div>
        </article>`;
      })
      .join("");

    state.mainX = 0;
    state.navX = 0;
    applyTransforms();
    const firstId = posts[0].id;
    setActiveId(state.activeId && posts.some((p) => p.id === state.activeId) ? state.activeId : firstId, false);
  }

  function designId(post, index, asset) {
    const file = String(asset || "").split("/").pop().replace(/\.[a-z0-9]+$/i, "");
    const match = file.match(/^([A-Za-z0-9]+)_v(\d+)_(.+)$/);
    if (match) return `${match[1]}-${match[3]} · v${match[2]}`;
    return file ? `${post.id}-${file}` : `${post.id}-${index + 1}`;
  }

  function viewerHash(postId, index = 0) {
    const safeId = String(postId || "").trim();
    if (!safeId) return "";
    return index > 0 ? `#${safeId}/${index + 1}` : `#${safeId}`;
  }

  function parseViewerHash(hash = location.hash) {
    const raw = String(hash || "").replace(/^#/, "").trim();
    if (!raw || raw === "memory" || raw.startsWith("memory/")) return null;
    const match = raw.match(/^([A-Za-z][A-Za-z0-9]*)(?:\/(\d+))?$/);
    if (!match) return null;
    const id = match[1];
    if (!POSTS.some((post) => post.id === id)) return null;
    const slide = match[2] ? Number(match[2]) : 1;
    return { id, index: Number.isFinite(slide) ? Math.max(0, slide - 1) : 0 };
  }

  function syncViewerHash(postId, index = 0) {
    const next = viewerHash(postId, index);
    if (!next) return;
    if (location.hash === next) return;
    history.replaceState(null, "", `${location.pathname}${location.search}${next}`);
  }

  function clearViewerHash() {
    if (!parseViewerHash(location.hash)) return;
    history.replaceState(null, "", `${location.pathname}${location.search}`);
  }

  function shareViewerUrl(postId, index = 0) {
    const url = new URL(location.href);
    url.searchParams.set("g", "true");
    url.hash = viewerHash(postId, index).slice(1);
    return url.toString();
  }

  function showSlide() {
    const post = state.activePost;
    if (!post) return;
    const slides = activeSlides(post);
    const slide = slides[state.slideIndex];
    const asset = slideSrc(slide) || postAsset(post, state.slideIndex);
    const tag = slideTag(slide);
    const idEl = document.getElementById("ig-design-id");
    if (idEl) idEl.textContent = designId(post, state.slideIndex, asset);
    const tagEl = document.getElementById("ig-asset-tag");
    if (tagEl) {
      tagEl.textContent = tag;
      tagEl.classList.toggle("is-archive", tag === "Archive");
      tagEl.hidden = !asset;
    }
    const usingVideo = isVideoSrc(asset);
    const frame = imgEl.closest(".ig-frame");
    if (frame) frame.style.aspectRatio = "";

    const openLink = document.getElementById("ig-open");
    if (openLink) openLink.href = asset;

    if (usingVideo) {
      imgEl.hidden = true;
      imgEl.removeAttribute("src");
      stopVideo();
      videoEl.hidden = false;
      videoEl.poster = post.poster || "";
      videoEl.src = post.video || asset;
      videoEl.play().catch(() => {});
      const multiVideo = slides.length > 1;
      prevBtn.hidden = !multiVideo;
      nextBtn.hidden = !multiVideo;
      dotsEl.hidden = !multiVideo;
      counterEl.hidden = !multiVideo;
      if (multiVideo) {
        const index = state.slideIndex;
        prevBtn.disabled = index === 0;
        nextBtn.disabled = index === slides.length - 1;
        counterEl.textContent = `${index + 1}/${slides.length}`;
        dotsEl.innerHTML = slides
          .map((s, i) => `<span class="${i === index ? "on" : ""}" title="${esc(slideTag(s))}"></span>`)
          .join("");
      }
      return;
    }

    stopVideo();
    imgEl.hidden = false;
    imgEl.src = asset;
    imgEl.alt = `${post.id} slide ${state.slideIndex + 1} · ${tag}`;

    const total = slides.length;
    const index = state.slideIndex;
    const multi = total > 1;
    prevBtn.hidden = !multi;
    nextBtn.hidden = !multi;
    dotsEl.hidden = !multi;
    counterEl.hidden = !multi;
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === total - 1;
    counterEl.textContent = `${index + 1}/${total}`;
    dotsEl.innerHTML = slides
      .map((s, i) => `<span class="${i === index ? "on" : ""}" title="${esc(slideTag(s))}"></span>`)
      .join("");
  }

  function openViewer(id, index = 0) {
    const post = POSTS.find((p) => p.id === id);
    if (!post) return;

    state.activePost = post;
    const slides = activeSlides(post);
    const last = Math.max(0, slides.length - 1);
    state.slideIndex = Math.min(Math.max(0, index), last);
    setActiveId(id, true);

    const metaTag =
      state.tag === "Archive"
        ? "Archive"
        : state.tag === "Draft"
          ? "Draft"
          : postHasTag(post, "Archive")
            ? "Draft + Archive"
            : post.status;
    document.getElementById("ig-meta").textContent = `Hussain - ${metaTag} · ${fmtDate(post.date)}`;
    document.getElementById("ig-format").textContent = post.format;
    document.getElementById("ig-caption-text").textContent = post.caption;
    document.getElementById("ig-date").textContent = fmtDate(post.date);
    document.getElementById("ig-id").textContent = `${post.id} · ${post.format}`;
    document.getElementById("ig-title").textContent = post.topic;
    document.getElementById("ig-hook").textContent = post.hook;
    document.getElementById("ig-claims").href = post.claims;
    document.getElementById("ig-open").href = slideSrc(slides[state.slideIndex]) || "";

    const isReel = post.format === "Reel" || Boolean(post.video);
    const postEl = viewer.querySelector(".ig-post");
    mediaEl.classList.toggle("reel-frame", isReel);
    mediaEl.classList.toggle("feed-frame", !isReel);
    if (postEl) {
      postEl.classList.toggle("is-reel", isReel);
      postEl.classList.toggle("is-feed", !isReel);
    }
    showSlide();
    document.getElementById("ig-open").href = slideSrc(activeSlides(post)[state.slideIndex]) || "";
    syncViewerHash(post.id, state.slideIndex);

    viewer.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeViewer() {
    stopVideo();
    imgEl.hidden = false;
    viewer.hidden = true;
    document.body.style.overflow = "";
    state.activePost = null;
    clearViewerHash();
    const copyBtn = document.getElementById("ig-copy-caption");
    if (copyBtn) {
      copyBtn.textContent = "Copy";
      copyBtn.classList.remove("is-copied");
    }
    const designBtn = document.getElementById("ig-copy-design");
    if (designBtn) {
      designBtn.textContent = "Copy";
      designBtn.classList.remove("is-copied");
    }
  }

  async function copyCaption() {
    const text = document.getElementById("ig-caption-text")?.textContent || "";
    const btn = document.getElementById("ig-copy-caption");
    if (!text || !btn) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const range = document.createRange();
      const node = document.getElementById("ig-caption-text");
      range.selectNodeContents(node);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      document.execCommand("copy");
      sel.removeAllRanges();
    }
    btn.textContent = "Copied";
    btn.classList.add("is-copied");
    window.clearTimeout(copyCaption._t);
    copyCaption._t = window.setTimeout(() => {
      btn.textContent = "Copy";
      btn.classList.remove("is-copied");
    }, 1600);
  }

  function stepSlide(delta) {
    const post = state.activePost;
    if (!post) return;
    const next = state.slideIndex + delta;
    if (next < 0 || next >= activeSlides(post).length) return;
    state.slideIndex = next;
    showSlide();
    syncViewerHash(post.id, state.slideIndex);
  }

  function bindChipGroup(rootId, key, attr) {
    const root = document.getElementById(rootId);
    root.addEventListener("click", (event) => {
      const chip = event.target.closest(".chip");
      if (!chip) return;
      state[key] = chip.dataset[attr] || "all";
      root.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === chip));
      renderTimeline();
      if (viewer.hidden || !state.activePost) return;
      const stillVisible = filteredPosts().some((p) => p.id === state.activePost.id);
      if (!stillVisible || !activeSlides(state.activePost).length) {
        closeViewer();
        return;
      }
      openViewer(state.activePost.id, Math.min(state.slideIndex, activeSlides(state.activePost).length - 1));
    });
  }

  bindChipGroup("filter-format", "format", "format");
  bindChipGroup("filter-month", "month", "month");
  bindChipGroup("filter-status", "status", "status");
  bindChipGroup("filter-tag", "tag", "tag");

  searchInput.addEventListener("input", () => {
    state.query = searchInput.value;
    renderTimeline();
  });

  track.addEventListener("click", (event) => {
    if (stage._dragMoved) return;
    const card = event.target.closest(".tl-card");
    if (!card || !card.dataset.id) return;
    event.preventDefault();
    const tile = event.target.closest(".tl-tile");
    const index = tile ? Number(tile.dataset.index) || 0 : 0;
    setActiveId(card.dataset.id, true);
    openViewer(card.dataset.id, index);
  });

  navInner.addEventListener("click", (event) => {
    if (navTrack._dragMoved) return;
    const marker = event.target.closest(".nav-marker");
    if (!marker || !marker.dataset.id) return;
    event.preventDefault();
    setActiveId(marker.dataset.id, true);
  });

  document.getElementById("nav-prev").addEventListener("click", () => {
    setMainX(state.mainX + Math.min(320, stage.clientWidth * 0.7), true);
    setNavX(state.navX + Math.min(220, navTrack.clientWidth * 0.55), true);
  });

  document.getElementById("nav-next").addEventListener("click", () => {
    setMainX(state.mainX - Math.min(320, stage.clientWidth * 0.7), true);
    setNavX(state.navX - Math.min(220, navTrack.clientWidth * 0.55), true);
  });

  viewer.addEventListener("click", (event) => {
    if (event.target.closest("[data-close]")) closeViewer();
  });

  document.getElementById("ig-copy-caption").addEventListener("click", () => {
    copyCaption();
  });

  document.getElementById("ig-copy-design").addEventListener("click", async (event) => {
    const btn = event.currentTarget;
    const post = state.activePost;
    if (!post) return;
    const link = shareViewerUrl(post.id, state.slideIndex);
    const design = document.getElementById("ig-design-id")?.textContent || "";
    const text = design ? `${design}\n${link}` : link;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return;
    }
    btn.textContent = "Copied";
    btn.classList.add("is-copied");
    window.clearTimeout(btn._t);
    btn._t = window.setTimeout(() => {
      btn.textContent = "Copy";
      btn.classList.remove("is-copied");
    }, 1600);
  });

  prevBtn.addEventListener("click", () => stepSlide(-1));
  nextBtn.addEventListener("click", () => stepSlide(1));

  document.addEventListener("keydown", (event) => {
    if (!viewer.hidden) {
      if (event.key === "Escape") closeViewer();
      if (event.key === "ArrowLeft") stepSlide(-1);
      if (event.key === "ArrowRight") stepSlide(1);
      return;
    }
    if (event.key === "ArrowLeft") {
      setMainX(state.mainX + 280, true);
      setNavX(state.navX + 160, true);
    }
    if (event.key === "ArrowRight") {
      setMainX(state.mainX - 280, true);
      setNavX(state.navX - 160, true);
    }
  });

  let touchX = null;
  mediaEl.addEventListener(
    "touchstart",
    (event) => {
      touchX = event.changedTouches[0].clientX;
    },
    { passive: true }
  );
  mediaEl.addEventListener(
    "touchend",
    (event) => {
      if (touchX == null) return;
      const dx = event.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) < 40) return;
      stepSlide(dx < 0 ? 1 : -1);
    },
    { passive: true }
  );

  window.addEventListener("resize", () => {
    setMainX(state.mainX, false);
    setNavX(state.navX, false);
  });

  window.addEventListener("hashchange", () => {
    const target = parseViewerHash(location.hash);
    if (!target) {
      if (!viewer.hidden) closeViewer();
      return;
    }
    if (
      state.activePost &&
      state.activePost.id === target.id &&
      state.slideIndex === target.index &&
      !viewer.hidden
    ) {
      return;
    }
    openViewer(target.id, target.index);
  });

  renderTimeline();

  const bootTarget = parseViewerHash(location.hash);
  if (bootTarget) {
    openViewer(bootTarget.id, bootTarget.index);
  }
})();

