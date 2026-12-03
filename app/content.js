// Curated content. Everything under `facts` comes from the linked sources.
// Everything under `scenarios` is editorial speculation and is labeled that way in the UI.

export const LIVE_TOPIC = {
  label: "Live topic",
  updated: "Curated Dec 3, 2026",
  title: "Claude, lattices & the post-quantum internet",
  facts: [
    "Nov 30: Anthropic published four theoretical papers on lattice-based cryptography, with a Lean formalization. Reporting says the results were found with an internal Claude model.",
    "Dec 1: Cloudflare said deployed post-quantum encryption is still safe, calling the new quantum attack a “galactic algorithm.” It added that 73% of human traffic to its network is already post-quantum encrypted.",
    "Dec 2–3: Anthropic, Cloudflare and other big tech companies backed U.S. government guidance to move quickly to NIST post-quantum standards.",
  ],
  sources: [
    { name: "Cloudflare", url: "https://blog.cloudflare.com/pq-is-still-safe/" },
    { name: "Anthropic papers", url: "https://github.com/anthropics/formal-math/tree/main/lattices" },
    { name: "Joint statement", url: "https://www.anthropic.com/news/joint-statement-post-quantum-cryptography" },
    { name: "CNBC", url: "https://www.cnbc.com/2026/12/03/tech-microsoft-anthropic-quantum-crypto-nsa-warning.html" },
  ],
};

// confidence: 1–5, an editorial gut call, not a probability or a forecast model.
export const CONFIDENCE_LABELS = ["", "Long shot", "Low", "Plausible", "Likely", "Very likely"];

export const SCENARIOS = [
  {
    year: 2027,
    theme: "AI-assisted cybersecurity",
    headline: "AI becomes the cryptographer’s red team",
    body: "Before a new cipher is trusted, AI models attack its math as part of routine review. Bugs in the theory get caught in weeks instead of decades.",
    why: "Anthropic has already used Claude to find weaknesses in cryptography: the HAWK and reduced-round AES results in July, then the lattice papers in November.",
    uncertainty: "Whether cryptographers and standards bodies will trust results found by AI without very long human review.",
    confidence: 4,
  },
  {
    year: 2028,
    theme: "AI scientific discoveries",
    headline: "Machine-checked proofs become the norm",
    body: "AI-found results arrive with formal proofs that computers can check. Peer review shifts from “is this proof right?” to “is this the right question?”",
    why: "The lattice papers shipped with a Lean formalization, which lets anyone check the reasoning against precise definitions.",
    uncertainty: "A formal proof only checks what was written down. Humans still have to confirm it matches the real-world claim.",
    confidence: 3,
  },
  {
    year: 2029,
    theme: "Post-quantum internet infrastructure",
    headline: "The quantum-safe internet is the default",
    body: "Post-quantum key exchange is simply how the web works, and post-quantum certificates follow. Old-style encryption becomes a legacy setting.",
    why: "Cloudflare reports 73% of human traffic is already post-quantum encrypted, and major companies just backed fast migration to NIST standards.",
    uncertainty: "Post-quantum signatures and certificates are harder to roll out than key exchange, and long-tail systems migrate slowly.",
    confidence: 4,
  },
  {
    year: 2030,
    theme: "AI agents & autonomous technology",
    headline: "Agents that patch crypto on their own",
    body: "AI agents watch for new cryptographic research and propose upgrades across codebases automatically. Moving to a new algorithm becomes a pull request, not a project.",
    why: "If AI keeps finding theoretical weaknesses, teams will need “crypto agility”: the ability to swap algorithms quickly, at scale.",
    uncertainty: "Handing security-critical changes to autonomous agents raises its own risks, and organizations may resist.",
    confidence: 2,
  },
  {
    year: 2031,
    theme: "Digital security & computing",
    headline: "Security stops betting on a single kind of math",
    body: "Systems combine different families of cryptography so one breakthrough can’t break everything. Blockchains, including Bitcoin, face real pressure to adopt quantum-safe signatures.",
    why: "Anthropic said its results lower long-term confidence in structured lattices, the basis of today’s main NIST post-quantum standards.",
    uncertainty: "The timeline depends on real quantum hardware, and nobody knows when a cryptographically useful quantum computer will arrive.",
    confidence: 3,
  },
];


// Alternate timelines: same facts, different assumptions. All speculative.
export const TIMELINES = [
  {
    id: "A",
    name: "The Steady Shift",
    tagline: "The migration goes roughly to plan.",
    scenarios: SCENARIOS,
  },
  {
    id: "B",
    name: "The Acceleration",
    tagline: "AI-driven discovery keeps speeding up.",
    scenarios: [
      {
        year: 2027,
        theme: "AI-assisted cybersecurity",
        headline: "AI finds the flaw before attackers do",
        body: "Labs and vendors run frontier models against widely used crypto libraries before each release. Finding weaknesses becomes a race between defenders and attackers using the same tools.",
        why: "Claude’s July results on HAWK and reduced-round AES, and the November lattice papers, show models can already do real cryptanalysis.",
        uncertainty: "The same capability helps attackers, and it is unclear who gets access to the strongest models first.",
        confidence: 3,
      },
      {
        year: 2028,
        theme: "AI scientific discoveries",
        headline: "AI co-authors become ordinary in math",
        body: "A growing share of new results in number theory and cryptography start from an AI suggestion. Human mathematicians spend more time choosing problems and checking meaning.",
        why: "Anthropic credited an internal Claude model with the lattice results and released machine-checkable Lean proofs alongside them.",
        uncertainty: "Journals, funders and universities have not settled how to credit or review AI-originated work.",
        confidence: 3,
      },
      {
        year: 2029,
        theme: "Post-quantum internet infrastructure",
        headline: "The internet gets a backup kind of math",
        body: "Big platforms deploy non-lattice algorithms alongside lattice ones, just in case. “Don’t trust one family” becomes standard practice.",
        why: "Anthropic said its results lower long-term confidence in structured lattices, and NIST already standardized a hash-based signature scheme (SLH-DSA) as a different foundation.",
        uncertainty: "Non-lattice schemes are often larger or slower, so adding them has real performance costs.",
        confidence: 3,
      },
      {
        year: 2030,
        theme: "AI agents & autonomous technology",
        headline: "Every AI agent signs its own actions",
        body: "Agents that buy, book and deploy on our behalf carry cryptographic identities. Services check a post-quantum signature before trusting what an agent did.",
        why: "As agents act online, proving who did what depends on digital signatures, the harder and slower half of the post-quantum migration.",
        uncertainty: "There is no agreed standard yet for agent identity, and competing approaches could fragment it.",
        confidence: 2,
      },
      {
        year: 2031,
        theme: "Digital security & computing",
        headline: "“Q-Day” drills become routine",
        body: "Governments, banks and cloud providers rehearse what happens if classical public-key encryption fails overnight. Crypto agility is audited like fire safety.",
        why: "The NSA-related guidance and the joint industry statement in December 2026 put post-quantum readiness on the agenda at the highest level.",
        uncertainty: "Without a visible quantum milestone, urgency may fade and budgets may move elsewhere.",
        confidence: 3,
      },
    ],
  },
  {
    id: "C",
    name: "The Slow Burn",
    tagline: "Reality turns out more gradual than the headlines.",
    scenarios: [
      {
        year: 2027,
        theme: "AI-assisted cybersecurity",
        headline: "The hype cools, the lesson stays",
        body: "Experts agree the lattice results never changed practical security. The episode becomes a case study in reading AI research claims carefully.",
        why: "Cloudflare called the attack a “galactic algorithm,” and some researchers publicly criticized how the results were framed.",
        uncertainty: "A follow-up result that makes the attack more practical would flip this story quickly.",
        confidence: 4,
      },
      {
        year: 2028,
        theme: "AI scientific discoveries",
        headline: "Human review becomes the bottleneck",
        body: "AI systems produce more candidate results than experts can check. Formal proofs help, but deciding what matters is still slow human work.",
        why: "Even with Lean proofs, people must confirm that the formal statements match the claims in the papers.",
        uncertainty: "Better tools for checking formal statements could remove much of this bottleneck.",
        confidence: 3,
      },
      {
        year: 2029,
        theme: "Post-quantum internet infrastructure",
        headline: "The web is quantum-safe. The long tail isn’t.",
        body: "Browsers and big platforms finish the switch. Old routers, industrial controllers and embedded devices stay on classical crypto for years.",
        why: "Large providers can upgrade fast (Cloudflare already reports 73% of human traffic is post-quantum), but many devices are hard or impossible to update.",
        uncertainty: "Regulation or a security incident could force faster replacement of legacy hardware.",
        confidence: 4,
      },
      {
        year: 2030,
        theme: "AI agents & autonomous technology",
        headline: "Agents draft the fix, humans sign off",
        body: "AI agents prepare cryptographic upgrades and patches, but people still approve every change. Speed improves without full autonomy.",
        why: "Security-critical changes carry high risk, and organizations tend to keep a human in the loop for them.",
        uncertainty: "If agents build a strong safety track record, pressure to remove the human step will grow.",
        confidence: 3,
      },
      {
        year: 2031,
        theme: "Digital security & computing",
        headline: "Bitcoin is still debating",
        body: "The quantum-safe migration for Bitcoin remains an open argument. Without an immediate threat, consensus moves slowly.",
        why: "Coverage of the lattice papers noted that Bitcoin’s elliptic-curve signatures weren’t affected, which lowers short-term urgency.",
        uncertainty: "A major quantum hardware milestone could change priorities almost overnight.",
        confidence: 2,
      },
    ],
  },
];

// The one "surprise" scenario. Unexpected, plausible, still speculative.
export const FUTURE_SHOCK = {
  year: 2031,
  theme: "Future shock",
  headline: "AI invents a new kind of cryptography",
  body: "The same tools that found attacks on lattices propose a completely new family of encryption, with machine-checked proofs. For the first time, a candidate standard is designed mostly by an AI.",
  why: "AI is already producing original, formally verified results in lattice mathematics. The skills that break constructions can also help design them.",
  uncertainty: "New cryptography needs years of public attack attempts before anyone trusts it, however it was designed.",
  confidence: 1,
};
