import { Users, Split, Server, Zap, Database, Layers, Cpu } from "lucide-react";
import { FlowDiagram, type FlowNode, type FlowEdge, type FlowStep } from "./FlowDiagram";

const BLUE = "#38bdf8";
const VIOLET = "#a78bfa";
const EMERALD = "#34d399";
const AMBER = "#fbbf24";
const ROSE = "#fb7185";

/* ── Load Balancer — round-robin distribution + health check ───────────── */
const LB_NODES: FlowNode[] = [
  { id: "client", label: "Clients", icon: Users, color: BLUE, x: 9, y: 50 },
  { id: "lb", label: "Load Balancer", icon: Split, color: VIOLET, x: 36, y: 50 },
  { id: "s1", label: "Server A", icon: Server, color: EMERALD, x: 74, y: 18 },
  { id: "s2", label: "Server B", icon: Server, color: EMERALD, x: 74, y: 50 },
  { id: "s3", label: "Server C", icon: Server, color: EMERALD, x: 74, y: 82 },
];
const LB_EDGES: FlowEdge[] = [
  { id: "c-lb", from: "client", to: "lb" },
  { id: "lb-s1", from: "lb", to: "s1" },
  { id: "lb-s2", from: "lb", to: "s2" },
  { id: "lb-s3", from: "lb", to: "s3" },
];
const LB_STEPS: FlowStep[] = [
  { note: "Every request hits one entry point — the load balancer.", nodes: ["client", "lb"], edges: ["c-lb"] },
  { note: "Request 1 → Server A. Round-robin sends each new request to the next server.", nodes: ["lb", "s1"], edges: ["c-lb", "lb-s1"] },
  { note: "Request 2 → Server B.", nodes: ["lb", "s2"], edges: ["c-lb", "lb-s2"] },
  { note: "Request 3 → Server C.", nodes: ["lb", "s3"], edges: ["c-lb", "lb-s3"] },
  { note: "Request 4 → back to Server A. The cycle repeats, spreading load evenly.", nodes: ["lb", "s1"], edges: ["lb-s1"] },
  { note: "Server B fails its health check, so the balancer stops routing to it — no user sees an error.", nodes: ["lb", "s1", "s3"], edges: ["lb-s1", "lb-s3"] },
];
export const LoadBalancerSim = () => <FlowDiagram nodes={LB_NODES} edges={LB_EDGES} steps={LB_STEPS} />;

/* ── Cache — miss then hit ─────────────────────────────────────────────── */
const CACHE_NODES: FlowNode[] = [
  { id: "app", label: "App Server", icon: Server, color: BLUE, x: 12, y: 52 },
  { id: "cache", label: "Cache", icon: Zap, color: AMBER, x: 50, y: 20 },
  { id: "db", label: "Database", icon: Database, color: ROSE, x: 88, y: 52 },
];
const CACHE_EDGES: FlowEdge[] = [
  { id: "app-cache", from: "app", to: "cache" },
  { id: "cache-db", from: "cache", to: "db" },
  { id: "db-cache", from: "db", to: "cache" },
  { id: "cache-app", from: "cache", to: "app" },
];
const CACHE_STEPS: FlowStep[] = [
  { note: "A request needs data. The app checks the cache first.", nodes: ["app", "cache"], edges: ["app-cache"] },
  { note: "Cache miss — the data isn't there yet.", nodes: ["cache"] },
  { note: "So the app falls back to the database (slower, on disk).", nodes: ["cache", "db"], edges: ["cache-db"] },
  { note: "The result is written back into the cache for next time.", nodes: ["db", "cache"], edges: ["db-cache"] },
  { note: "The next request for the same data is a cache hit — served from memory, ~100x faster.", nodes: ["app", "cache"], edges: ["app-cache", "cache-app"] },
];
export const CacheSim = () => <FlowDiagram nodes={CACHE_NODES} edges={CACHE_EDGES} steps={CACHE_STEPS} height={230} />;

/* ── Replication — leader / followers ──────────────────────────────────── */
const REP_NODES: FlowNode[] = [
  { id: "client", label: "Writes", icon: Users, color: BLUE, x: 10, y: 50 },
  { id: "leader", label: "Leader", icon: Database, color: AMBER, x: 42, y: 50 },
  { id: "f1", label: "Follower", icon: Database, color: EMERALD, x: 80, y: 20 },
  { id: "f2", label: "Follower", icon: Database, color: EMERALD, x: 80, y: 80 },
];
const REP_EDGES: FlowEdge[] = [
  { id: "c-leader", from: "client", to: "leader" },
  { id: "leader-f1", from: "leader", to: "f1" },
  { id: "leader-f2", from: "leader", to: "f2" },
];
const REP_STEPS: FlowStep[] = [
  { note: "All writes go to a single leader (the primary).", nodes: ["client", "leader"], edges: ["c-leader"] },
  { note: "The leader streams every change to its followers (replicas).", nodes: ["leader", "f1", "f2"], edges: ["leader-f1", "leader-f2"] },
  { note: "Reads can be served by any follower — read capacity scales with replicas.", nodes: ["f1", "f2"] },
  { note: "If the leader dies, a follower is promoted to leader (failover) and writes resume.", nodes: ["f1"] },
];
export const ReplicationSim = () => <FlowDiagram nodes={REP_NODES} edges={REP_EDGES} steps={REP_STEPS} />;

/* ── Sharding — partition by key ───────────────────────────────────────── */
const SHARD_NODES: FlowNode[] = [
  { id: "router", label: "Router", icon: Split, color: VIOLET, x: 12, y: 50 },
  { id: "s1", label: "Shard 1", icon: Database, color: EMERALD, x: 76, y: 18 },
  { id: "s2", label: "Shard 2", icon: Database, color: EMERALD, x: 76, y: 50 },
  { id: "s3", label: "Shard 3", icon: Database, color: EMERALD, x: 76, y: 82 },
];
const SHARD_EDGES: FlowEdge[] = [
  { id: "r-s1", from: "router", to: "s1" },
  { id: "r-s2", from: "router", to: "s2" },
  { id: "r-s3", from: "router", to: "s3" },
];
const SHARD_STEPS: FlowStep[] = [
  { note: "Too much data for one database, so it's split across shards by a key (e.g. user_id).", nodes: ["router"] },
  { note: "user_id 0–1M → Shard 1.", nodes: ["router", "s1"], edges: ["r-s1"] },
  { note: "user_id 1M–2M → Shard 2.", nodes: ["router", "s2"], edges: ["r-s2"] },
  { note: "user_id 2M–3M → Shard 3.", nodes: ["router", "s3"], edges: ["r-s3"] },
  { note: "Each shard owns a slice of the data — storage and write throughput scale horizontally.", nodes: ["s1", "s2", "s3"], edges: ["r-s1", "r-s2", "r-s3"] },
];
export const ShardingSim = () => <FlowDiagram nodes={SHARD_NODES} edges={SHARD_EDGES} steps={SHARD_STEPS} />;

/* ── Message Queue — producer / queue / workers ────────────────────────── */
const MQ_NODES: FlowNode[] = [
  { id: "prod", label: "Producer", icon: Server, color: BLUE, x: 11, y: 50 },
  { id: "queue", label: "Queue", icon: Layers, color: AMBER, x: 45, y: 50 },
  { id: "w1", label: "Worker", icon: Cpu, color: EMERALD, x: 82, y: 26 },
  { id: "w2", label: "Worker", icon: Cpu, color: EMERALD, x: 82, y: 74 },
];
const MQ_EDGES: FlowEdge[] = [
  { id: "p-q", from: "prod", to: "queue" },
  { id: "q-w1", from: "queue", to: "w1" },
  { id: "q-w2", from: "queue", to: "w2" },
];
const MQ_STEPS: FlowStep[] = [
  { note: "Instead of doing slow work inline, the producer publishes a job to the queue.", nodes: ["prod", "queue"], edges: ["p-q"] },
  { note: "The job waits in the queue — the producer responds to the user immediately.", nodes: ["queue"] },
  { note: "A worker pulls the next job and processes it in the background.", nodes: ["queue", "w1"], edges: ["q-w1"] },
  { note: "Add more workers to drain the queue faster when load spikes.", nodes: ["queue", "w1", "w2"], edges: ["q-w1", "q-w2"] },
  { note: "If a worker crashes mid-job, the job returns to the queue and is retried — nothing is lost.", nodes: ["queue", "w2"], edges: ["q-w2"] },
];
export const MessageQueueSim = () => <FlowDiagram nodes={MQ_NODES} edges={MQ_EDGES} steps={MQ_STEPS} />;
