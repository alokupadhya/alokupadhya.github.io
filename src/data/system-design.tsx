import type { Category, Topic } from "./learning";
import { Network } from "lucide-react";
import { SystemArchitectureSim } from "@/components/learning/sims/SystemArchitectureSim";
import { RequestLifecycleSim } from "@/components/learning/sims/RequestLifecycleSim";
import { ScalingSim } from "@/components/learning/sims/ScalingSim";
import { buildingBlocks } from "./system-design.stage2";

/** Compact helper for not-yet-authored topics shown as dimmed "Coming soon" cards. */
const soon = (slug: string, title: string, summary: string): Topic => ({
  slug,
  title,
  summary,
  status: "coming-soon",
});

export const systemDesign: Category = {
  slug: "system-design",
  title: "System Design",
  description:
    "A complete path from absolute basics to designing real-world systems — taught the way a senior engineer would.",
  icon: Network,
  status: "available",
  subcategories: [
    /* ───────────────────────── STAGE 1 — FUNDAMENTALS ───────────────────────── */
    {
      slug: "fundamentals",
      title: "Stage 1 · Fundamentals",
      topics: [
        {
          slug: "introduction",
          title: "Introduction",
          status: "available",
          summary:
            "System design is the craft of arranging components — servers, databases, caches, load balancers, queues — so an application stays fast, reliable and scalable as traffic grows. This track teaches it from the ground up.",
          keyPoints: [
            "System design = choosing and connecting components to meet goals (speed, scale, reliability) within constraints.",
            "Every real system is built from a small set of reusable building blocks.",
            "There is rarely one right answer — it is about trade-offs.",
            "Start with the basics here, then work stage by stage to real-world designs.",
          ],
          content: [
            {
              id: "what",
              title: "What system design is",
              blocks: [
                { kind: "p", text: "System design is deciding how the pieces of a software system fit together — what components exist, how they talk, where data lives, and how the whole thing behaves under load and failure. Coding is about making one program work; system design is about making many programs work together at scale." },
                { kind: "p", text: "Mental model: think of it like designing a city, not a single house. You plan roads (networking), utilities (databases, caches), traffic control (load balancers), and emergency services (failover) so the city keeps running as it grows from a village to a metropolis." },
              ],
            },
            {
              id: "why",
              title: "Why it matters",
              blocks: [
                { kind: "p", text: "A feature that works for 100 users can collapse at 100,000. System design is what lets a product stay fast and available as usage, data, and team size grow — and it is the core of senior engineering interviews because it reveals whether you understand trade-offs, not just syntax." },
              ],
            },
            {
              id: "how",
              title: "The big picture",
              blocks: [
                { kind: "p", text: "Most scalable systems share the same backbone: clients reach a load balancer, which spreads traffic across stateless app servers; servers read and write a database, use a cache for hot data, and serve static assets from a CDN. Step through it:" },
                { kind: "diagram", Component: SystemArchitectureSim },
              ],
            },
            {
              id: "concepts",
              title: "Core ideas you will meet",
              blocks: [
                { kind: "list", items: [
                  "Scalability — handling more load by adding resources.",
                  "Availability — staying up despite failures.",
                  "Latency & throughput — how fast, and how much at once.",
                  "Consistency — every reader seeing the same data.",
                  "Trade-offs — you can rarely maximise all of the above at once.",
                ] },
              ],
            },
            {
              id: "confusion",
              title: "Common beginner confusion",
              blocks: [
                { kind: "callout", tone: "note", title: "Performance is not scalability", text: "A fast app on one machine can still fail to scale. Performance = how quickly one request is served. Scalability = whether the system keeps serving when requests multiply. You need both, and they are improved by different techniques." },
              ],
            },
          ],
        },
        {
          slug: "how-the-web-works",
          title: "How the Web Works",
          status: "available",
          summary:
            "Before designing systems, you need a crisp mental model of what actually happens when someone opens a URL — DNS, IP, TCP/TLS, and the HTTP request/response cycle.",
          keyPoints: [
            "A domain name is translated to an IP via DNS before anything else.",
            "TCP sets up a reliable connection; TLS makes it secure (HTTPS).",
            "HTTP is the request/response language between client and server.",
            "Knowing this cycle tells you exactly where to add caching, CDNs, and load balancers.",
          ],
          content: [
            {
              id: "what",
              title: "What happens when you open a URL",
              blocks: [
                { kind: "p", text: "Typing a URL kicks off a precise sequence: find the server's address, open a secure connection, ask for the page, and render what comes back. Each step is a place where real systems insert infrastructure to go faster or scale further." },
              ],
            },
            {
              id: "how",
              title: "The request lifecycle",
              blocks: [
                { kind: "diagram", Component: RequestLifecycleSim },
              ],
            },
            {
              id: "pieces",
              title: "The pieces, in plain words",
              blocks: [
                { kind: "list", items: [
                  "DNS — the internet's phone book: turns example.com into an IP address.",
                  "IP — the numeric address of a machine on the network.",
                  "TCP — a reliable, ordered connection between two machines (the handshake).",
                  "TLS — encryption on top of TCP; this is the 'S' in HTTPS.",
                  "HTTP — the request/response protocol: methods (GET/POST), status codes (200/404/500), headers, and a body.",
                ] },
              ],
            },
            {
              id: "where",
              title: "Where it matters in design",
              blocks: [
                { kind: "p", text: "Every box you will add later slots into this cycle: a CDN answers before the request reaches your server, a load balancer sits at the server's IP, and caches short-circuit the database step. Understanding the cycle is what makes those choices obvious." },
              ],
            },
            {
              id: "mistakes",
              title: "Common mistakes",
              blocks: [
                { kind: "callout", tone: "mistake", text: "Ignoring DNS and TLS costs. The first visit pays for a DNS lookup plus a TCP+TLS handshake — often 100ms+ before any data flows. Connection reuse, HTTP keep-alive, and CDNs exist largely to avoid paying this repeatedly." },
              ],
            },
            {
              id: "interview",
              title: "Interview angle",
              blocks: [
                { kind: "callout", tone: "interview", title: "\"What happens when you type a URL and hit enter?\"", text: "A classic warm-up. Answer the cycle in order — DNS → TCP → TLS → HTTP request → server processing → HTTP response → browser render — and mention where caching/CDN/load balancing fit. Showing the end-to-end path signals real systems understanding." },
              ],
            },
          ],
        },
        {
          slug: "latency-throughput",
          title: "Latency, Throughput & Performance",
          status: "available",
          summary:
            "Two numbers govern almost every design decision: latency (how long one request takes) and throughput (how many requests per second you can handle). Confusing them leads to the wrong fixes.",
          keyPoints: [
            "Latency = time per request; throughput = requests per second.",
            "They are related but improved by different techniques.",
            "Measure tail latency (p95/p99), not just the average.",
            "Know the rough latency numbers — memory vs disk vs network.",
          ],
          content: [
            {
              id: "what",
              title: "What they are",
              blocks: [
                { kind: "p", text: "Analogy: a highway. Latency is how long it takes one car to drive from A to B. Throughput is how many cars pass a point per minute. A wider highway (more lanes) raises throughput without making any single trip faster; a higher speed limit lowers latency." },
              ],
            },
            {
              id: "diff",
              title: "The difference at a glance",
              blocks: [
                { kind: "table", headers: ["", "Latency", "Throughput"], rows: [
                  ["Measures", "Time for one request", "Requests handled per second"],
                  ["Unit", "ms (p50/p95/p99)", "req/s, QPS, MB/s"],
                  ["Improved by", "Caching, closer servers, faster code/queries", "More servers, parallelism, async, batching"],
                  ["Analogy", "Speed of one car", "Cars per minute past a point"],
                ] },
              ],
            },
            {
              id: "why",
              title: "Why it matters",
              blocks: [
                { kind: "p", text: "Users feel latency directly — slow pages lose customers. The business feels throughput — it caps how many users you can serve and how much you pay. Optimising the wrong one wastes effort: adding servers will not speed up a slow database query, and faster code will not help if you are out of capacity." },
              ],
            },
            {
              id: "numbers",
              title: "Latency numbers every engineer should know",
              blocks: [
                { kind: "table", headers: ["Operation", "Rough time"], rows: [
                  ["Read from RAM", "~100 nanoseconds"],
                  ["Read from SSD", "~100 microseconds"],
                  ["Round trip within a datacenter", "~0.5 milliseconds"],
                  ["Read from spinning disk", "~10 milliseconds"],
                  ["Network round trip across continents", "~100+ milliseconds"],
                ] },
                { kind: "p", text: "The headline: memory is ~100,000x faster than network across regions. This single fact is why we cache, why we co-locate services, and why chatty cross-service calls are dangerous." },
              ],
            },
            {
              id: "mistakes",
              title: "Common mistakes",
              blocks: [
                { kind: "callout", tone: "mistake", text: "Optimising the average. Averages hide pain: if p50 is 50ms but p99 is 3s, 1 in 100 requests is awful — and a page making 100 calls almost always hits a slow one. Always track p95/p99 (tail latency)." },
              ],
            },
            {
              id: "best",
              title: "Best practices",
              blocks: [
                { kind: "list", items: [
                  "Set latency budgets (e.g. p99 < 200ms) and measure against them.",
                  "Cache the expensive, repeated work.",
                  "Do slow work asynchronously (queues) so the user is not blocked.",
                  "Reduce the number of sequential network hops per request.",
                ] },
              ],
            },
            {
              id: "interview",
              title: "Interview angle",
              blocks: [
                { kind: "callout", tone: "interview", title: "\"How would you make this endpoint faster?\"", text: "Separate the two axes out loud: 'For latency I'd cache X and cut N hops; for throughput I'd scale out and move Y to a background queue.' Then ask what the p99 target is — showing you measure the tail earns big points." },
              ],
            },
          ],
        },
        {
          slug: "vertical-vs-horizontal-scaling",
          title: "Vertical vs Horizontal Scaling",
          status: "available",
          summary:
            "When one server is not enough you have two options: make it bigger (vertical) or add more of them (horizontal). The choice shapes everything else in your design.",
          keyPoints: [
            "Vertical = scale up (bigger machine); horizontal = scale out (more machines).",
            "Vertical is simple but has a ceiling and a single point of failure.",
            "Horizontal scales further and survives failures, but needs statelessness + a load balancer.",
            "Real systems start vertical and move horizontal as they grow.",
          ],
          content: [
            {
              id: "what",
              title: "What scaling means",
              blocks: [
                { kind: "p", text: "Scaling is adding capacity to handle more load. There are exactly two directions to add it, and most architecture conversations come back to choosing between them." },
              ],
            },
            {
              id: "how",
              title: "The two directions",
              blocks: [
                { kind: "diagram", Component: ScalingSim },
              ],
            },
            {
              id: "compare",
              title: "Compared",
              blocks: [
                { kind: "table", headers: ["", "Vertical (scale up)", "Horizontal (scale out)"], rows: [
                  ["How", "Bigger machine: more CPU/RAM", "More machines behind a load balancer"],
                  ["Ceiling", "Hardware limit", "Effectively unlimited"],
                  ["Failure", "Single point of failure", "Survives node loss"],
                  ["Complexity", "Low — no code changes", "Higher — needs statelessness + coordination"],
                  ["Cost curve", "Gets expensive fast", "Near-linear with commodity machines"],
                ] },
              ],
            },
            {
              id: "where",
              title: "Where each is used",
              blocks: [
                { kind: "p", text: "Vertical scaling suits early-stage apps and components that are hard to distribute, such as a primary SQL database. Horizontal scaling is the default for stateless web/app tiers and for anything that must stay up — which is why large systems are overwhelmingly horizontal." },
              ],
            },
            {
              id: "mistakes",
              title: "Common mistakes",
              blocks: [
                { kind: "callout", tone: "mistake", text: "Leaving state on the server (in local memory or local disk). The moment you add a second server behind a load balancer, requests land on different machines — and anything stored locally is suddenly missing. Make services stateless before you scale out." },
              ],
            },
            {
              id: "interview",
              title: "Interview angle",
              blocks: [
                { kind: "callout", tone: "interview", title: "\"How do you scale this to 10x traffic?\"", text: "Say: 'Scale the stateless app tier horizontally behind a load balancer; vertically scale or shard the database; add caching to cut DB load.' Naming the order — app tier first, data tier is the hard part — shows maturity." },
              ],
            },
          ],
        },
        {
          slug: "stateless-vs-stateful",
          title: "Stateless vs Stateful Services",
          status: "available",
          summary:
            "Statelessness is the quiet superpower behind horizontal scaling. Understanding what 'state' is — and where to put it — unlocks most scaling patterns.",
          keyPoints: [
            "Stateless = the server keeps no per-user memory between requests.",
            "Stateless services scale out trivially and fail over cleanly.",
            "Push state to shared stores (DB, cache) or carry it in tokens.",
            "Some components (databases) are inherently stateful — design around them.",
          ],
          content: [
            {
              id: "what",
              title: "What 'state' means",
              blocks: [
                { kind: "p", text: "State is anything a server remembers between requests — a logged-in session, a shopping cart, an upload in progress. A stateless service keeps none of it in its own memory; everything it needs arrives with the request or is fetched from a shared store. A stateful service holds that data locally." },
              ],
            },
            {
              id: "compare",
              title: "Stateless vs stateful",
              blocks: [
                { kind: "table", headers: ["", "Stateless", "Stateful"], rows: [
                  ["Holds session/data?", "No — in request or shared store", "Yes — in local memory/disk"],
                  ["Scale out", "Trivial — any server handles any request", "Hard — requests must find their data"],
                  ["Failover", "Clean — just route elsewhere", "Risky — local data can be lost"],
                  ["Examples", "Web/API tier, function handlers", "Databases, caches, stateful sockets"],
                ] },
              ],
            },
            {
              id: "why",
              title: "Why statelessness enables scale",
              blocks: [
                { kind: "p", text: "If any server can handle any request, a load balancer can spread traffic freely, autoscalers can add/remove machines at will, and a crashed node loses nothing important. That freedom is exactly what horizontal scaling needs — so we make the app tier stateless and move state to purpose-built stateful systems." },
              ],
            },
            {
              id: "where",
              title: "Where the state actually goes",
              blocks: [
                { kind: "list", items: [
                  "Session/auth → a signed token (JWT) the client sends each time, or a shared session store (Redis).",
                  "User data → the database.",
                  "Hot/derived data → a cache.",
                  "Files/uploads → object storage (e.g. S3), not local disk.",
                ] },
              ],
            },
            {
              id: "example",
              title: "Example — a stateless handler",
              blocks: [
                { kind: "code",
                  python: "# Stateless: nothing about the user lives in this process.\ndef handle(request, db, cache):\n    user = verify_token(request.headers[\"Authorization\"])  # identity from the token\n    profile = cache.get(user.id) or db.load_profile(user.id)  # shared stores\n    return json(profile)",
                  javascript: "// Stateless: nothing about the user lives in this process.\nasync function handle(req, db, cache) {\n  const user = verifyToken(req.headers.authorization); // identity from the token\n  const profile = (await cache.get(user.id)) ?? (await db.loadProfile(user.id));\n  return json(profile);\n}",
                },
              ],
            },
            {
              id: "mistakes",
              title: "Common mistakes",
              blocks: [
                { kind: "callout", tone: "mistake", text: "Relying on sticky sessions as a scaling strategy. Pinning a user to one server (session affinity) hides statefulness instead of fixing it — that server becomes a single point of failure and breaks autoscaling. Externalise the session instead." },
              ],
            },
            {
              id: "interview",
              title: "Interview angle",
              blocks: [
                { kind: "callout", tone: "interview", title: "\"Where do you store the user's session?\"", text: "Strong answer: 'Keep the app tier stateless — use a signed token for identity and a shared store like Redis for server-side session data, so any instance can serve any request and we can scale and fail over freely.'" },
              ],
            },
          ],
        },
        {
          slug: "availability-reliability-slas",
          title: "Availability, Reliability & SLAs",
          status: "available",
          summary:
            "'Five nines' gets thrown around a lot. Here's what availability actually means, how it's measured, and how systems are built to achieve it.",
          keyPoints: [
            "Availability = the % of time the system is up and serving.",
            "Each extra 'nine' is exponentially harder and costlier.",
            "Reliability is broader — correct behaviour over time, not just uptime.",
            "You buy availability with redundancy and the removal of single points of failure.",
          ],
          content: [
            {
              id: "what",
              title: "What availability means",
              blocks: [
                { kind: "p", text: "Availability is the fraction of time your system is up and able to serve requests, usually written as a number of nines. An SLA (Service Level Agreement) is a promise about it to customers; an SLO is your internal target; an SLI is the metric you actually measure." },
              ],
            },
            {
              id: "nines",
              title: "The nines (and the downtime they allow)",
              blocks: [
                { kind: "table", headers: ["Availability", "Downtime per year", "Per day"], rows: [
                  ["99% (two nines)", "~3.65 days", "~14 min"],
                  ["99.9% (three nines)", "~8.8 hours", "~86 sec"],
                  ["99.99% (four nines)", "~52 minutes", "~8.6 sec"],
                  ["99.999% (five nines)", "~5.3 minutes", "~0.86 sec"],
                ] },
                { kind: "p", text: "Notice the jumps: going from three to five nines cuts allowed downtime from ~9 hours to ~5 minutes a year. Each nine roughly 10x's the engineering effort and cost — so pick a target that matches the product, not the maximum." },
              ],
            },
            {
              id: "vs",
              title: "Availability vs reliability",
              blocks: [
                { kind: "p", text: "They are not the same. A system can be available (responding) but unreliable (returning wrong or corrupted results). Availability asks 'is it up?'; reliability asks 'does it consistently do the right thing over time?'. You need both, and reliability is often the harder, quieter problem." },
              ],
            },
            {
              id: "how",
              title: "How you achieve it",
              blocks: [
                { kind: "list", items: [
                  "Remove single points of failure — every critical component needs a backup.",
                  "Redundancy — run multiple instances across machines, racks, and availability zones.",
                  "Automatic failover — detect failures and route around them without a human.",
                  "Health checks + load balancers — stop sending traffic to sick instances.",
                  "Graceful degradation — serve a reduced experience instead of erroring out.",
                ] },
              ],
            },
            {
              id: "mistakes",
              title: "Common mistakes",
              blocks: [
                { kind: "callout", tone: "mistake", text: "Counting the nines of each part but not the whole. If a request depends on 5 services that are each 99.9% available, the combined availability is ~99.5% — worse than any single one. Dependencies multiply; reduce them and add redundancy on the critical path." },
              ],
            },
            {
              id: "interview",
              title: "Interview angle",
              blocks: [
                { kind: "callout", tone: "interview", title: "\"How do you make this highly available?\"", text: "Answer with the recipe: 'Run redundant instances across availability zones behind a load balancer with health checks and automatic failover, eliminate single points of failure, and degrade gracefully.' Then note the cost trade-off of chasing extra nines." },
              ],
            },
          ],
        },
      ],
    },

    /* ───────────────────── STAGE 2 — CORE BUILDING BLOCKS ───────────────────── */
    buildingBlocks,

    /* ─────────────── STAGE 3 — DATA & DISTRIBUTED SYSTEMS ─────────────── */
    {
      slug: "distributed-systems",
      title: "Stage 3 · Data & Distributed Systems",
      topics: [
        soon("cap-theorem", "CAP Theorem", "Consistency, availability, partition tolerance — pick two."),
        soon("consistency-models", "Consistency Models", "Strong, eventual and causal consistency explained."),
        soon("acid-vs-base", "ACID vs BASE", "Transactional guarantees vs availability-first trade-offs."),
        soon("consistent-hashing", "Consistent Hashing", "Distributing keys so adding nodes barely reshuffles data."),
        soon("idempotency", "Idempotency & Delivery", "Exactly-once is hard — design for at-least-once safely."),
        soon("distributed-transactions", "Distributed Transactions & Saga", "Coordinating changes across services without 2PC pain."),
        soon("concurrency-locking", "Concurrency & Locking", "Race conditions, locks, and optimistic concurrency."),
      ],
    },

    /* ──────────────── STAGE 4 — SCALABILITY & RELIABILITY ──────────────── */
    {
      slug: "scalability-reliability",
      title: "Stage 4 · Scalability & Reliability",
      topics: [
        soon("rate-limiting", "Rate Limiting", "Protecting services with token-bucket and friends."),
        soon("fault-tolerance", "Fault Tolerance & Redundancy", "Designing so failures don't take you down."),
        soon("failover-dr", "Failover & Disaster Recovery", "Surviving node, zone and region loss."),
        soon("circuit-breakers", "Circuit Breakers & Backpressure", "Stopping failures from cascading."),
        soon("monolith-vs-microservices", "Monolith vs Microservices", "When to split, and the cost of splitting."),
        soon("event-driven", "Event-Driven Architecture & Pub/Sub", "Loose coupling through events."),
        soon("cqrs-event-sourcing", "CQRS & Event Sourcing", "Separating reads from writes; storing facts, not state."),
      ],
    },

    /* ──────────────── STAGE 5 — OPERATIONAL EXCELLENCE ──────────────── */
    {
      slug: "operations",
      title: "Stage 5 · Operational Excellence",
      topics: [
        soon("observability", "Observability", "Metrics, logs and traces — seeing inside a live system."),
        soon("security", "Security", "AuthN/AuthZ, encryption, DDoS and secrets."),
        soon("performance-optimization", "Performance Optimization", "Finding and fixing the real bottleneck."),
        soon("deployment-strategies", "Deployment Strategies", "Blue-green, canary and zero-downtime releases."),
      ],
    },

    /* ──────────────── STAGE 6 — REAL-WORLD SYSTEM DESIGNS ──────────────── */
    {
      slug: "case-studies",
      title: "Stage 6 · Real-World Designs",
      topics: [
        soon("url-shortener", "Design a URL Shortener", "The classic warm-up — encoding, storage, redirects."),
        soon("rate-limiter-design", "Design a Rate Limiter", "A distributed, low-latency limiter."),
        soon("news-feed", "Design a News Feed", "Fan-out on write vs read (Twitter/Instagram)."),
        soon("chat-system", "Design a Chat System", "Real-time messaging at scale (WhatsApp)."),
        soon("video-streaming", "Design Video Streaming", "Ingest, transcode and deliver (YouTube/Netflix)."),
        soon("ride-sharing", "Design a Ride-Sharing Service", "Geospatial matching in real time (Uber)."),
        soon("notification-system", "Design a Notification System", "Push/email/SMS at massive fan-out."),
      ],
    },

    /* ──────────────── STAGE 7 — INTERVIEW MASTERY ──────────────── */
    {
      slug: "interview",
      title: "Stage 7 · Interview Mastery",
      topics: [
        soon("interview-framework", "The Interview Framework", "A repeatable structure for any design question."),
        soon("capacity-estimation", "Capacity Estimation", "Back-of-the-envelope math that impresses."),
        soon("common-questions", "Common Questions & Rubric", "What interviewers actually score you on."),
        soon("communicating-tradeoffs", "Communicating Trade-offs", "Thinking out loud like a senior engineer."),
      ],
    },

    /* ──────────────── STAGE 8 — REVISION & MASTERY ──────────────── */
    {
      slug: "revision",
      title: "Stage 8 · Revision & Mastery",
      topics: [
        soon("cheat-sheet", "Cheat Sheet", "One-page revision of every concept in this track."),
        soon("mastery-checklist", "Mastery Checklist", "Confirm you understand it — and what to learn next."),
      ],
    },
  ],
};
