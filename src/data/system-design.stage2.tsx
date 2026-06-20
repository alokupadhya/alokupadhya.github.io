import type { Subcategory } from "./learning";
import {
  LoadBalancerSim,
  CacheSim,
  ReplicationSim,
  ShardingSim,
  MessageQueueSim,
} from "@/components/learning/sims/stage2";

export const buildingBlocks: Subcategory = {
  slug: "building-blocks",
  title: "Stage 2 · Core Building Blocks",
  topics: [
    /* 7 ── Load Balancers ─────────────────────────────────────────────── */
    {
      slug: "load-balancers",
      title: "Load Balancers",
      status: "available",
      summary:
        "A load balancer is the traffic cop in front of your servers — it spreads incoming requests across many machines so no single one is overwhelmed, and quietly routes around the ones that fail.",
      keyPoints: [
        "Distributes traffic across servers so you can scale out and stay available.",
        "Health checks let it stop sending traffic to failing servers automatically.",
        "L4 balances on IP/port; L7 understands HTTP and can route by path/header.",
        "Pick an algorithm (round-robin, least-connections, hashing) to match your traffic.",
      ],
      content: [
        { id: "what", title: "What it is", blocks: [
          { kind: "p", text: "A load balancer sits between clients and your fleet of servers and decides which server handles each request. Think of a receptionist at a busy clinic directing each patient to whichever doctor is free — patients never need to know how many doctors there are or which one they will see." },
          { kind: "p", text: "It is the component that makes horizontal scaling actually work: clients see one stable address, while behind it you can add, remove, or replace servers freely." },
        ]},
        { id: "how", title: "How it works", blocks: [
          { kind: "diagram", Component: LoadBalancerSim },
        ]},
        { id: "algos", title: "Balancing algorithms", blocks: [
          { kind: "table", headers: ["Algorithm", "How it chooses", "Best for"], rows: [
            ["Round-robin", "Next server in rotation", "Uniform servers & requests"],
            ["Least connections", "Server with fewest active requests", "Long-lived / uneven requests"],
            ["Weighted", "Proportional to server capacity", "Mixed hardware"],
            ["IP / consistent hash", "Same client → same server", "Cache locality, sticky needs"],
          ]},
        ]},
        { id: "l4l7", title: "L4 vs L7", blocks: [
          { kind: "table", headers: ["", "L4 (transport)", "L7 (application)"], rows: [
            ["Sees", "IP + port", "Full HTTP (path, headers, cookies)"],
            ["Can route by", "Connection only", "URL path, host, header, method"],
            ["Speed", "Faster, cheaper", "Slightly more work per request"],
            ["Examples", "Routing raw TCP", "Send /api to one pool, /img to another"],
          ]},
        ]},
        { id: "mistakes", title: "Common mistakes", blocks: [
          { kind: "callout", tone: "mistake", text: "No health checks. Without them, the balancer keeps sending traffic to a dead or sick server and users get errors. Always configure active health checks and automatic removal/re-admission." },
          { kind: "callout", tone: "warning", title: "The balancer itself is a single point of failure", text: "If there is only one, it can take everything down. Run it redundantly (active-passive or active-active) with a floating IP / DNS failover." },
        ]},
        { id: "interview", title: "Interview angle", blocks: [
          { kind: "callout", tone: "interview", title: "How do you avoid the load balancer being a single point of failure?", text: "Run multiple balancer instances across zones with health checks and a failover mechanism (floating IP, DNS, or a managed LB). Mention that managed cloud load balancers handle this for you." },
        ]},
      ],
    },

    /* 8 ── Caching ────────────────────────────────────────────────────── */
    {
      slug: "caching",
      title: "Caching",
      status: "available",
      summary:
        "Caching keeps a copy of expensive-to-compute or expensive-to-fetch data somewhere fast (usually memory) so repeated requests are served in microseconds instead of milliseconds. It is the single highest-leverage performance tool you have.",
      keyPoints: [
        "Store hot data in fast memory to cut latency and backend load.",
        "Caches can live at every layer: browser, CDN, app memory, Redis, database.",
        "The hard problems are staleness and invalidation, not lookups.",
        "Choose write and eviction policies deliberately.",
      ],
      content: [
        { id: "what", title: "What it is", blocks: [
          { kind: "p", text: "A cache is a small, fast store that holds copies of data you will likely need again. Analogy: instead of walking to the archive room (the database) for every question, you keep the documents you use most on your desk (the cache). The desk is tiny but instant." },
        ]},
        { id: "how", title: "How it works — miss then hit", blocks: [
          { kind: "diagram", Component: CacheSim },
        ]},
        { id: "where", title: "Where you can cache", blocks: [
          { kind: "list", items: [
            "Browser — assets and API responses on the user's device.",
            "CDN — static content at edge locations near users.",
            "Application memory — in-process, fastest but per-instance.",
            "Distributed cache (Redis/Memcached) — shared across all servers.",
            "Database — query and buffer caches inside the DB itself.",
          ]},
        ]},
        { id: "writes", title: "Write strategies", blocks: [
          { kind: "table", headers: ["Strategy", "Behaviour", "Trade-off"], rows: [
            ["Write-through", "Write cache + DB together", "Consistent, slower writes"],
            ["Write-back", "Write cache now, DB later", "Fast, risks loss on crash"],
            ["Write-around", "Write DB, cache on read", "Avoids caching write-only data"],
          ]},
        ]},
        { id: "evict", title: "Eviction policies", blocks: [
          { kind: "table", headers: ["Policy", "Evicts", "Use when"], rows: [
            ["LRU", "Least recently used", "Recency predicts reuse (default)"],
            ["LFU", "Least frequently used", "Some items are perennially hot"],
            ["TTL", "Anything past its expiry", "Data goes stale on a clock"],
          ]},
        ]},
        { id: "mistakes", title: "Common mistakes & failures", blocks: [
          { kind: "callout", tone: "mistake", text: "No invalidation plan. Serving stale data because nothing clears the cache when the source changes. Pick a strategy up front: TTLs, explicit deletes on write, or versioned keys." },
          { kind: "callout", tone: "warning", title: "Thundering herd / cache stampede", text: "When a hot key expires, thousands of requests miss at once and hammer the database. Mitigate with request coalescing (single-flight), staggered TTLs, or serving stale-while-revalidate." },
        ]},
        { id: "interview", title: "Interview angle", blocks: [
          { kind: "callout", tone: "interview", title: "How do you keep a cache consistent with the database?", text: "Discuss cache-aside with TTLs, explicit invalidation on writes, and the trade-off that perfect consistency is expensive — most systems accept brief staleness. Bonus: mention stampede protection." },
        ]},
      ],
    },

    /* 9 ── CDNs ───────────────────────────────────────────────────────── */
    {
      slug: "cdn",
      title: "CDNs",
      status: "available",
      summary:
        "A Content Delivery Network is a global mesh of edge servers that cache your static content close to users, so a page loads from a city near them instead of crossing the planet to your origin.",
      keyPoints: [
        "Serves content from edge locations physically near the user.",
        "Cuts latency for static assets and offloads huge traffic from your origin.",
        "Great for images, JS/CSS, video; risky for private or rapidly-changing data.",
        "Invalidation/versioning is the main operational concern.",
      ],
      content: [
        { id: "what", title: "What it is", blocks: [
          { kind: "p", text: "A CDN is like a chain of local warehouses for a retailer. Instead of shipping every order from one central factory (your origin server), popular items are stocked in warehouses worldwide, so delivery is fast and the factory is not overwhelmed." },
        ]},
        { id: "how", title: "How it works", blocks: [
          { kind: "p", text: "The user's request is routed (often via anycast DNS) to the nearest edge server. If that edge has the asset cached, it returns it immediately — a cache hit close to the user. On a miss, the edge fetches once from your origin, caches it, and serves everyone else from there." },
        ]},
        { id: "what-to", title: "What belongs on a CDN", blocks: [
          { kind: "list", items: [
            "Static assets — images, video, fonts, JS, CSS.",
            "Downloadable files and software releases.",
            "Cacheable API responses and even whole pages (with care).",
            "Not: per-user private data, or anything that must be perfectly fresh.",
          ]},
        ]},
        { id: "pushpull", title: "Push vs pull", blocks: [
          { kind: "table", headers: ["", "Pull (origin-pull)", "Push"], rows: [
            ["How content arrives", "Edge fetches from origin on first miss", "You upload to the CDN ahead of time"],
            ["Effort", "Low — automatic", "Higher — you manage uploads"],
            ["Best for", "Most websites", "Large files, predictable releases"],
          ]},
        ]},
        { id: "mistakes", title: "Common mistakes", blocks: [
          { kind: "callout", tone: "mistake", text: "Caching personalised or private content at the edge — leaking one user's data to another via shared cache keys. Mark private responses no-store / Cache-Control: private and vary on auth." },
          { kind: "callout", tone: "warning", title: "Invalidation is the hard part", text: "Edges can serve stale assets after a deploy. Use content hashing in filenames (app.9f3a.js) so new versions get new URLs, and reserve purges for emergencies." },
        ]},
        { id: "interview", title: "Interview angle", blocks: [
          { kind: "callout", tone: "interview", title: "How would you serve a global user base with low latency?", text: "Front static content with a CDN, version assets by hash, keep dynamic/personalised data off the edge, and place origin servers (and read replicas) in multiple regions." },
        ]},
      ],
    },

    /* 10 ── SQL vs NoSQL ──────────────────────────────────────────────── */
    {
      slug: "sql-vs-nosql",
      title: "SQL vs NoSQL",
      status: "available",
      summary:
        "Relational (SQL) databases store structured rows with a fixed schema and strong guarantees; NoSQL databases trade some of that for flexibility and easier horizontal scaling. Neither is 'better' — they fit different shapes of data and access.",
      keyPoints: [
        "SQL = structured, relational, strong consistency, rich queries/joins.",
        "NoSQL = flexible schema, horizontal scale, tuned for specific access patterns.",
        "NoSQL is a family: key-value, document, wide-column, graph.",
        "Choose by data shape and query pattern, not hype.",
      ],
      content: [
        { id: "what", title: "What they are", blocks: [
          { kind: "p", text: "SQL databases (PostgreSQL, MySQL) organise data into tables of rows and columns with a predefined schema and relationships you query with joins. NoSQL databases (DynamoDB, MongoDB, Cassandra, Redis) drop the rigid schema and relational model in exchange for flexibility and the ability to scale writes across many machines." },
        ]},
        { id: "compare", title: "SQL vs NoSQL at a glance", blocks: [
          { kind: "table", headers: ["", "SQL", "NoSQL"], rows: [
            ["Data model", "Tables, rows, relations", "KV / document / wide-column / graph"],
            ["Schema", "Fixed, enforced", "Flexible, per-record"],
            ["Scaling", "Mostly vertical (+ replicas)", "Built for horizontal sharding"],
            ["Consistency", "Strong (ACID)", "Often eventual (tunable)"],
            ["Queries", "Rich, ad-hoc joins", "Optimised for known access patterns"],
            ["Best when", "Relationships & integrity matter", "Massive scale, simple lookups"],
          ]},
        ]},
        { id: "types", title: "The NoSQL family", blocks: [
          { kind: "table", headers: ["Type", "Shape", "Examples / use"], rows: [
            ["Key-value", "key → blob", "Redis — caches, sessions"],
            ["Document", "JSON documents", "MongoDB — flexible records"],
            ["Wide-column", "rows with dynamic columns", "Cassandra — write-heavy, time-series"],
            ["Graph", "nodes + edges", "Neo4j — relationships, social"],
          ]},
        ]},
        { id: "choose", title: "When to use which", blocks: [
          { kind: "list", items: [
            "Reach for SQL by default — relationships, transactions, and ad-hoc queries are common and SQL is mature.",
            "Reach for NoSQL when one access pattern dominates at huge scale (e.g. a key-value lookup), or the data is naturally document/graph shaped.",
            "Real systems are polyglot: SQL for core data, Redis for caching, a search engine for text, etc.",
          ]},
        ]},
        { id: "mistakes", title: "Common mistakes", blocks: [
          { kind: "callout", tone: "mistake", text: "Choosing NoSQL for 'scale' before you need it, then discovering you need joins and transactions you no longer have. Most apps fit comfortably in a well-indexed relational database for a long time." },
        ]},
        { id: "interview", title: "Interview angle", blocks: [
          { kind: "callout", tone: "interview", title: "SQL or NoSQL for this feature — why?", text: "Anchor on access pattern and consistency needs, not popularity. Say what queries you must serve, whether you need transactions, and how big it gets. A confident 'Postgres until proven otherwise' is a strong answer." },
        ]},
      ],
    },

    /* 11 ── Database Indexing ─────────────────────────────────────────── */
    {
      slug: "database-indexing",
      title: "Database Indexing",
      status: "available",
      summary:
        "An index is a sorted lookup structure that lets the database find rows without scanning the whole table — turning a query from reading millions of rows into reading a handful. It is the difference between a query taking 2 seconds and 2 milliseconds.",
      keyPoints: [
        "An index trades extra storage and slower writes for far faster reads.",
        "It works like a book's index: jump straight to the row, no full scan.",
        "Index the columns you filter, join, and sort on — matching real queries.",
        "Over-indexing slows writes and wastes space.",
      ],
      content: [
        { id: "what", title: "What it is", blocks: [
          { kind: "p", text: "Without an index, finding a row means a full table scan — reading every row to check the condition. An index is a separate, sorted data structure (usually a B-tree) that maps column values to row locations, so the database can binary-search straight to what it needs. It is exactly the index at the back of a textbook." },
        ]},
        { id: "example", title: "Example", blocks: [
          { kind: "p", text: "Finding a user by email on a 10-million-row table scans everything — until you add an index, after which it is an instant lookup:" },
          { kind: "code", lang: "text", code: "-- Slow: full table scan of 10M rows\nSELECT * FROM users WHERE email = 'a@b.com';\n\n-- Add a sorted lookup on email\nCREATE INDEX idx_users_email ON users(email);\n\n-- Now the same query jumps straight to the row (B-tree lookup)\nSELECT * FROM users WHERE email = 'a@b.com';" },
        ]},
        { id: "tradeoff", title: "The trade-off", blocks: [
          { kind: "table", headers: ["", "With index", "Without index"], rows: [
            ["Reads matching the index", "Very fast (log n)", "Slow (full scan)"],
            ["Writes (insert/update)", "Slower — index must update too", "Faster"],
            ["Storage", "Extra space per index", "None"],
          ]},
        ]},
        { id: "types", title: "Index types to know", blocks: [
          { kind: "list", items: [
            "Single-column — filter on one column.",
            "Composite — multiple columns; order matters (leftmost-prefix rule).",
            "Covering — includes every column a query needs, so it never touches the table.",
            "Unique — enforces uniqueness and speeds lookups.",
          ]},
        ]},
        { id: "mistakes", title: "Common mistakes", blocks: [
          { kind: "callout", tone: "mistake", text: "Indexing everything. Each index slows every write and costs storage. Index for the queries you actually run, then verify with EXPLAIN that the planner uses them." },
          { kind: "callout", tone: "warning", title: "Indexes the query can't use", text: "Wrapping a column in a function (WHERE lower(email) = ...), low-cardinality columns (a boolean), or the wrong composite order all defeat the index. Match the index to the query's exact shape." },
        ]},
        { id: "interview", title: "Interview angle", blocks: [
          { kind: "callout", tone: "interview", title: "This query is slow — how do you fix it?", text: "Run EXPLAIN to see if it scans, add or fix an index on the filtered/joined/sorted columns, consider a composite or covering index, and confirm the planner now uses it. Mention the write cost of adding indexes." },
        ]},
      ],
    },

    /* 12 ── Replication ──────────────────────────────────────────────── */
    {
      slug: "replication",
      title: "Replication",
      status: "available",
      summary:
        "Replication keeps copies of your data on multiple machines. It buys you read scaling (serve reads from replicas) and high availability (if one node dies, another has the data) — at the cost of keeping the copies in sync.",
      keyPoints: [
        "Copies of data across nodes give you read scale and resilience.",
        "Single-leader is the common model: writes to the leader, reads from followers.",
        "Async replication is fast but the followers lag behind.",
        "Replication lag causes 'I just wrote it but can't see it' bugs.",
      ],
      content: [
        { id: "what", title: "What it is", blocks: [
          { kind: "p", text: "Replication means storing the same data on more than one machine. If a node fails, the others still have the data (availability); and because reads can be spread across the copies, you can serve far more read traffic than one machine could." },
        ]},
        { id: "how", title: "How it works", blocks: [
          { kind: "diagram", Component: ReplicationSim },
        ]},
        { id: "topologies", title: "Topologies", blocks: [
          { kind: "table", headers: ["Model", "Writes", "Trade-off"], rows: [
            ["Single-leader", "One leader, many followers", "Simple; leader is a write bottleneck"],
            ["Multi-leader", "Multiple writable nodes", "Write anywhere; conflict resolution"],
            ["Leaderless", "Any node (quorums)", "Highly available; complex reads (Dynamo/Cassandra)"],
          ]},
        ]},
        { id: "syncasync", title: "Synchronous vs asynchronous", blocks: [
          { kind: "table", headers: ["", "Synchronous", "Asynchronous"], rows: [
            ["Write waits for", "Replicas to confirm", "Just the leader"],
            ["Durability", "Stronger — no lag loss", "Can lose recent writes on failover"],
            ["Latency", "Higher", "Lower"],
          ]},
        ]},
        { id: "mistakes", title: "Common mistakes & failures", blocks: [
          { kind: "callout", tone: "warning", title: "Replication lag", text: "With async replication, a user can write to the leader, then read from a follower that hasn't caught up — and see old data. Fix with read-your-writes routing (read from the leader briefly after a write) or monotonic reads." },
          { kind: "callout", tone: "mistake", text: "Treating followers as a backup. Replication copies mistakes too — a bad DELETE replicates instantly. You still need real backups." },
        ]},
        { id: "interview", title: "Interview angle", blocks: [
          { kind: "callout", tone: "interview", title: "How do you scale reads, and what breaks?", text: "Add read replicas behind the leader and route reads to them. Then raise the catch: replication lag and stale reads — and how you'd handle read-your-own-writes." },
        ]},
      ],
    },

    /* 13 ── Sharding / Partitioning ──────────────────────────────────── */
    {
      slug: "sharding",
      title: "Sharding / Partitioning",
      status: "available",
      summary:
        "When data or write volume outgrows a single machine, you shard: split the data into pieces and put each piece on a different database. It is the main way to scale writes and storage beyond one server — and the source of most distributed-data pain.",
      keyPoints: [
        "Split data across machines by a shard key to scale writes & storage.",
        "Replication copies the same data; sharding splits different data.",
        "The shard key choice makes or breaks you — avoid hotspots.",
        "Cross-shard queries and rebalancing are the hard parts.",
      ],
      content: [
        { id: "what", title: "What it is", blocks: [
          { kind: "p", text: "Sharding (a.k.a. horizontal partitioning) divides one logical dataset across many databases, each holding a subset. Replication answers 'what if this machine dies?'; sharding answers 'what if the data doesn't fit on one machine, or there are too many writes for one to handle?'." },
        ]},
        { id: "how", title: "How it works", blocks: [
          { kind: "diagram", Component: ShardingSim },
        ]},
        { id: "strategies", title: "Sharding strategies", blocks: [
          { kind: "table", headers: ["Strategy", "Shard by", "Watch out for"], rows: [
            ["Range", "Key ranges (A–M, N–Z)", "Hotspots if ranges are uneven"],
            ["Hash", "hash(key) % N", "Even spread; resharding is painful"],
            ["Consistent hash", "hash ring", "Minimal reshuffle when adding nodes"],
            ["Geo / directory", "Region or lookup table", "Flexible; the lookup is a dependency"],
          ]},
        ]},
        { id: "hard", title: "The hard parts", blocks: [
          { kind: "list", items: [
            "Cross-shard queries — joining or aggregating across shards is slow and complex.",
            "Hotspots — a popular key (a celebrity, a viral post) overloads one shard.",
            "Rebalancing — adding a shard can mean moving huge amounts of data.",
            "Transactions across shards — usually avoided; see distributed transactions.",
          ]},
        ]},
        { id: "mistakes", title: "Common mistakes", blocks: [
          { kind: "callout", tone: "mistake", text: "A bad shard key. Sharding orders by date puts all of today's writes on one shard; sharding by a low-cardinality field creates hotspots. Pick a high-cardinality key that spreads load evenly — and shard only when you truly must." },
        ]},
        { id: "interview", title: "Interview angle", blocks: [
          { kind: "callout", tone: "interview", title: "How would you shard this data, and what's your shard key?", text: "Name the key, argue it spreads load evenly and matches your main query (so most queries hit one shard), and acknowledge the costs: cross-shard queries, hotspots, and rebalancing. Mention consistent hashing for elasticity." },
        ]},
      ],
    },

    /* 14 ── Message Queues ───────────────────────────────────────────── */
    {
      slug: "message-queues",
      title: "Message Queues & Async Processing",
      status: "available",
      summary:
        "A message queue lets one service hand work to another without waiting for it to finish. It decouples producers from consumers, absorbs traffic spikes, and makes slow or failure-prone work reliable through retries.",
      keyPoints: [
        "Do slow work in the background instead of blocking the user.",
        "Queues decouple services and smooth out load spikes.",
        "At-least-once delivery is normal — make consumers idempotent.",
        "Examples: send email, process video, generate reports, fan-out notifications.",
      ],
      content: [
        { id: "what", title: "What it is", blocks: [
          { kind: "p", text: "A message queue is a buffer between a producer (who has work to do) and consumers (who do it). Like the ticket rail in a restaurant kitchen: the waiter clips an order and walks away; cooks pull tickets when they are free. The waiter is never blocked, and orders are never lost." },
        ]},
        { id: "how", title: "How it works", blocks: [
          { kind: "diagram", Component: MessageQueueSim },
        ]},
        { id: "why", title: "Why use one", blocks: [
          { kind: "list", items: [
            "Responsiveness — return to the user instantly, do the slow work later.",
            "Decoupling — producer and consumer can scale, deploy, and fail independently.",
            "Spike absorption — the queue buffers bursts the workers can't handle live.",
            "Reliability — failed jobs are retried instead of lost.",
          ]},
        ]},
        { id: "delivery", title: "Delivery guarantees", blocks: [
          { kind: "table", headers: ["Guarantee", "Means", "Reality"], rows: [
            ["At-most-once", "0 or 1 delivery", "Can lose messages"],
            ["At-least-once", "1 or more deliveries", "Common default — handle duplicates"],
            ["Exactly-once", "Precisely 1", "Very hard; usually emulated via idempotency"],
          ]},
        ]},
        { id: "mistakes", title: "Common mistakes & failures", blocks: [
          { kind: "callout", tone: "mistake", text: "Assuming exactly-once. Most queues deliver at-least-once, so the same job can run twice. Make consumers idempotent (e.g. key work by an ID) so a retry is harmless." },
          { kind: "callout", tone: "warning", title: "Poison messages", text: "A message that always fails will retry forever and block the queue. Cap retries and route failures to a dead-letter queue for inspection." },
        ]},
        { id: "interview", title: "Interview angle", blocks: [
          { kind: "callout", tone: "interview", title: "How do you handle a job that might run twice?", text: "Design for at-least-once: make the consumer idempotent — dedupe by a job/idempotency key, or make the operation naturally repeatable. Mention dead-letter queues for messages that keep failing." },
        ]},
      ],
    },

    /* 15 ── API Design ───────────────────────────────────────────────── */
    {
      slug: "api-design",
      title: "API Design",
      status: "available",
      summary:
        "An API is the contract between your services and their clients. Good API design makes systems easy to integrate, evolve, and reason about; bad design leaks internals and is painful to change. The big three styles are REST, gRPC, and GraphQL.",
      keyPoints: [
        "An API is a contract — design it for clients and for change.",
        "REST is the web default; gRPC is fast service-to-service; GraphQL flexes the client.",
        "Version from day one and never break existing clients silently.",
        "Use clear resources, correct status codes, and pagination.",
      ],
      content: [
        { id: "what", title: "What it is", blocks: [
          { kind: "p", text: "An API defines how clients ask your system to do things — the endpoints, the request/response shapes, the errors. It is a promise: once clients depend on it, you must evolve it without breaking them. Treat API design as interface design, because that is exactly what it is." },
        ]},
        { id: "styles", title: "REST vs gRPC vs GraphQL", blocks: [
          { kind: "table", headers: ["", "REST", "gRPC", "GraphQL"], rows: [
            ["Style", "Resources over HTTP/JSON", "RPC over HTTP/2 + protobuf", "Query language for data"],
            ["Best for", "Public web APIs", "Internal service-to-service", "Flexible client data needs"],
            ["Strength", "Simple, cacheable, ubiquitous", "Fast, typed, streaming", "Client asks for exactly what it needs"],
            ["Cost", "Over/under-fetching", "Not browser-native, opaque", "Server complexity, caching is harder"],
          ]},
        ]},
        { id: "rest", title: "REST best practices", blocks: [
          { kind: "list", items: [
            "Model nouns (resources), not verbs: /users/123/orders, not /getUserOrders.",
            "Use HTTP methods and status codes correctly (200, 201, 400, 404, 409, 500).",
            "Version the API (/v1/…) and add fields without removing old ones.",
            "Paginate list endpoints; never return unbounded results.",
            "Return consistent, machine-readable error bodies.",
          ]},
        ]},
        { id: "example", title: "Example — a clean REST surface", blocks: [
          { kind: "code", lang: "text", code: "GET    /v1/users/123          → 200 a user\nGET    /v1/users/123/orders   → 200 paginated list\nPOST   /v1/users/123/orders   → 201 created (Location header)\nPATCH  /v1/orders/987         → 200 updated\nDELETE /v1/orders/987         → 204 no content\n\n# Errors are structured and predictable\n404  { \"error\": \"order_not_found\", \"id\": \"987\" }" },
        ]},
        { id: "mistakes", title: "Common mistakes", blocks: [
          { kind: "callout", tone: "mistake", text: "Chatty APIs and no versioning. Forcing clients to make 10 calls to render one screen kills performance; changing a response shape without a new version breaks every client at once. Design coarse-grained endpoints and version from the start." },
        ]},
        { id: "interview", title: "Interview angle", blocks: [
          { kind: "callout", tone: "interview", title: "REST or gRPC for this — and how do you version it?", text: "Pick by audience: REST/GraphQL for external clients, gRPC for internal high-throughput calls. For versioning: additive changes by default, a version prefix for breaking changes, and a deprecation window." },
        ]},
      ],
    },

    /* 16 ── Reverse Proxy & API Gateway ──────────────────────────────── */
    {
      slug: "reverse-proxy-gateway",
      title: "Reverse Proxy & API Gateway",
      status: "available",
      summary:
        "A reverse proxy is a server that sits in front of your application and forwards client requests to it. An API gateway is a reverse proxy with superpowers — the single, smart front door to a fleet of services that handles routing, auth, rate limiting and more.",
      keyPoints: [
        "A reverse proxy fronts your servers; clients only ever talk to it.",
        "An API gateway adds routing, auth, rate limiting, and aggregation.",
        "It centralises cross-cutting concerns so services stay simple.",
        "Keep it stateless and redundant — it's on every request's path.",
      ],
      content: [
        { id: "what", title: "What they are", blocks: [
          { kind: "p", text: "A forward proxy sits in front of clients (hiding them from the internet); a reverse proxy sits in front of servers (hiding them from clients). With a reverse proxy, the outside world sees one address, while it forwards requests to whichever internal service should handle them — also terminating TLS, compressing responses, and caching." },
          { kind: "p", text: "An API gateway is the reverse proxy pattern taken to its conclusion for a microservices system: one entry point that knows about all your services and applies shared policy to every request." },
        ]},
        { id: "compare", title: "Reverse proxy vs API gateway", blocks: [
          { kind: "table", headers: ["", "Reverse proxy", "API gateway"], rows: [
            ["Core job", "Forward requests to backends", "Forward + apply API policy"],
            ["Typical features", "TLS, caching, compression, LB", "+ auth, rate limiting, routing, aggregation"],
            ["Scope", "Any backend", "A fleet of (micro)services"],
            ["Examples", "Nginx, HAProxy", "Kong, AWS API Gateway, Envoy"],
          ]},
        ]},
        { id: "does", title: "What a gateway handles for you", blocks: [
          { kind: "list", items: [
            "Routing — send /users to the user service, /orders to the order service.",
            "Authentication & authorization — verify tokens once, at the edge.",
            "Rate limiting & quotas — protect backends from abuse.",
            "Aggregation — combine several service calls into one client response.",
            "Cross-cutting concerns — TLS termination, logging, metrics, CORS.",
          ]},
        ]},
        { id: "mistakes", title: "Common mistakes", blocks: [
          { kind: "callout", tone: "mistake", text: "Letting the gateway become a monolith. Pushing business logic into it recreates the very coupling microservices were meant to avoid. Keep it to routing and cross-cutting policy; business logic belongs in services." },
          { kind: "callout", tone: "warning", title: "It's on the critical path", text: "Every request flows through the gateway, so it must be stateless, horizontally scaled, and redundant — otherwise it becomes the single point of failure for your whole API." },
        ]},
        { id: "interview", title: "Interview angle", blocks: [
          { kind: "callout", tone: "interview", title: "Where do you put authentication in a microservices system?", text: "At the API gateway — verify the token once at the edge and pass a trusted identity to internal services, rather than re-implementing auth in every service. Note the gateway must be HA since it's on every request." },
        ]},
      ],
    },
  ],
};
