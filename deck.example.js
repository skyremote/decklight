/* DeckLight — example deck spec.
   Run:  node engine/render.js deck.example.js
   Writes deck.example.html + deck.example.pptx next to this file.

   This is a generic product/service pitch. Swap the content for your own.
   The profile is "editorial-light" — one accent colour, warm off-white paper.
   profileOverrides.accent sets your brand colour (bare hex, no '#'). */

module.exports = {
  profile: "editorial-light",
  profileOverrides: { accent: "1B9DC4", accentD: "1588A9", label: "ACME" },
  name: "Acme_Pitch",
  title: "Acme — Example Pitch Deck",
  imagesDir: "images",
  slides: [
    {
      type: "cover",
      eyebrow: "PRODUCT PITCH · 2025",
      titleParts: [
        { text: "Ship faster.", c: "ink" },
        { text: "\nStay in control.", c: "accent" },
      ],
      tagline: "The platform that gets out of your way.",
      promise: "For teams that move fast and can't afford to slow down for tooling.",
      image: "cover",
      talk: "Set the frame.\n\n\"This deck is about one thing: how do you move fast without losing quality or control. We built Acme to answer that.\""
    },
    {
      type: "statement",
      eyebrow: "THE PROBLEM",
      lines: [
        { text: "Speed kills quality.", c: "ink" },
        { text: "Until now.", c: "accent" },
      ],
      body: "Teams that move fast accumulate shortcuts. Teams that move carefully miss windows. Most tools force a choice between the two.",
      footer: "The problem every growing team faces",
      talk: "Name the tension.\n\n\"Every team I talk to describes the same thing — the faster they move, the more things break. We think that's a tooling problem, not a people problem.\""
    },
    {
      type: "bigStats",
      eyebrow: "THE COST",
      title: "The numbers behind the slowdown",
      dek: "When tooling fights your team, the cost is real.",
      items: [
        { num: "4.2h", unit: "per dev per day", label: "Lost to context-switching between tools and fixing integration failures." },
        { num: "34%", unit: "of sprints", label: "Delayed by tooling issues that weren't caught until staging or production." },
        { num: "$180k", unit: "avg annual cost", label: "Fully-loaded cost of tooling friction for a 10-person engineering team." },
      ],
      footer: "Based on 2024 industry survey, n=412",
      talk: "Ground the problem in numbers.\n\n\"These aren't dramatic — they're the quiet tax that compounds every quarter.\""
    },
    {
      type: "split",
      eyebrow: "OUR APPROACH",
      titleParts: [{ text: "One surface.\nEvery tool.", c: "ink" }],
      body: "Acme unifies your build, test, deploy, and observe workflows into one interface — without replacing the tools you already use.",
      pills: ["GitHub", "Linear", "DataDog", "PagerDuty", "Vercel", "AWS"],
      image: "split",
      footer: "Connects to your existing stack",
      talk: "Show the solution.\n\n\"We don't replace anything. We make everything work together so your team can stop context-switching and start shipping.\""
    },
    {
      type: "timelineAlt",
      eyebrow: "HOW IT WORKS",
      title: "From setup to shipping in four steps",
      phases: [
        { label: "Day 1", title: "Connect", desc: "Authorise your tools. Acme maps your stack automatically." },
        { label: "Day 2", title: "Configure", desc: "Set your workflows, team policies, and alert thresholds." },
        { label: "Week 1", title: "Ship", desc: "Your team uses one surface. Metrics start appearing immediately." },
        { label: "Week 4", title: "Optimise", desc: "Bottleneck reports tell you exactly where to focus next.", mark: "exactly" },
      ],
      footer: "Typical onboarding timeline",
      talk: "Make it concrete.\n\n\"Most teams are shipping through Acme within a day. The value becomes visible in the first week.\""
    },
    {
      type: "darkGrid",
      eyebrow: "WHY ACME",
      titleParts: [{ text: "Four things\ncompetitors can't match.", c: "ink" }],
      items: [
        { num: "01", title: "Zero lock-in", desc: "All your data is yours. Export anything at any time. No vendor dependency." },
        { num: "02", title: "Works with everything", desc: "200+ integrations. If you use it, Acme connects to it." },
        { num: "03", title: "Built for developers", desc: "CLI-first, API-first. No admin dashboards required for core workflows." },
        { num: "04", title: "Sub-second responses", desc: "Every UI action responds in under 200ms. No spinners in your workflow." },
      ],
      footer: "Differentiation",
      talk: "Name the moat.\n\n\"These aren't features — they're design decisions we made from day one that competitors would have to rebuild from scratch to match.\""
    },
    {
      type: "compare",
      eyebrow: "BEFORE / AFTER",
      title: "What your week looks like",
      dek: "Same team. Same projects. Different tooling.",
      left: {
        title: "With Acme",
        items: [
          "One tab, one surface for build-test-deploy",
          "Alerts route to the right person automatically",
          "Deploys trigger from a single approval",
          "Weekly bottleneck report lands in Slack",
        ],
      },
      right: {
        title: "Without Acme",
        items: [
          "12 tabs across GitHub, Linear, DataDog, Vercel",
          "Manually triage which alerts matter",
          "Deploy checklist in a shared doc, done by memory",
          "Engineering manager spends Friday making a report",
        ],
      },
      footer: "Workflow comparison",
      talk: "Make the contrast vivid.\n\n\"We don't have to attack competitors. Just describing the before-and-after is enough.\""
    },
    {
      type: "calculator",
      eyebrow: "PRICING",
      title: "Build the plan your team needs",
      dek: "Start with the foundation. Add what fits.",
      foundation: {
        name: "Core Platform",
        sub: "Required — includes connect, build, deploy",
        price: "$299/mo",
      },
      modules: [
        { name: "Observe — metrics, logs, alerting", price: "+$99/mo" },
        { name: "Optimise — bottleneck reports + AI suggestions", price: "+$149/mo" },
        { name: "Enterprise SSO + audit logs", price: "+$199/mo" },
      ],
      total: "from $299/mo",
      footer: "All plans billed annually · cancel any time",
      talk: "Anchor on value.\n\n\"The foundation pays for itself in the first week of tooling time saved. Everything above that is upside.\""
    },
    {
      type: "close",
      kicker: "NEXT STEP",
      title: "Let's get your team moving.",
      promise: "A 30-minute call is enough to connect your stack and see your first bottleneck report.",
      sub: "Free for 30 days. No credit card. Cancel anytime.",
      ctaPrimary: "Book a demo",
      ctaSub: "acme.io/demo",
      image: "cover",
      talk: "One clear ask.\n\n\"We don't need a long sales cycle. Book a demo, connect your stack, and you'll know in the first session if this is right for you.\""
    },
  ],
};
