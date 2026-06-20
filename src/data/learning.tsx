import type { ComponentType } from "react";
import type { LucideIcon } from "lucide-react";
import { Binary, Braces, Database } from "lucide-react";
import { BinarySearchSim } from "@/components/learning/sims/BinarySearchSim";
import { LinearSearchSim } from "@/components/learning/sims/LinearSearchSim";
import { BubbleSortSim } from "@/components/learning/sims/BubbleSortSim";
import { systemDesign } from "./system-design";

export type TopicStatus = "available" | "coming-soon";

export interface CodeSample {
  python: string;
  javascript: string;
}

/* Rich article content — an ordered list of sections, each a list of blocks. */
export type Block =
  | { kind: "p"; text: string }
  | { kind: "list"; items: string[]; ordered?: boolean }
  | {
      kind: "callout";
      tone: "tip" | "warning" | "mistake" | "interview" | "note";
      title?: string;
      text: string;
    }
  | { kind: "table"; headers: string[]; rows: string[][] }
  | { kind: "code"; python?: string; javascript?: string; lang?: "text" | "bash"; code?: string }
  | { kind: "diagram"; Component: ComponentType };

export interface Section {
  id: string;
  title: string;
  blocks: Block[];
}

export interface Topic {
  slug: string;
  title: string;
  summary: string;
  status: TopicStatus;
  complexity?: { time: string; space: string };
  keyPoints?: string[];
  code?: CodeSample;
  Simulation?: ComponentType;
  /** Rich, multi-section article body. When present the article renders this. */
  content?: Section[];
}

export interface Subcategory {
  slug: string;
  title: string;
  topics: Topic[];
}

export interface Category {
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
  status: TopicStatus;
  subcategories: Subcategory[];
}

/* ── Code samples ─────────────────────────────────────────────────────── */

const BINARY_SEARCH_PY = `def binary_search(arr, target):
    lo, hi = 0, len(arr) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if arr[mid] == target:
            return mid
        if arr[mid] < target:
            lo = mid + 1      # discard the left half
        else:
            hi = mid - 1      # discard the right half
    return -1`;

const BINARY_SEARCH_JS = `function binarySearch(arr, target) {
  let lo = 0;
  let hi = arr.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) lo = mid + 1; // discard the left half
    else hi = mid - 1;                   // discard the right half
  }
  return -1;
}`;

const LINEAR_SEARCH_PY = `def linear_search(arr, target):
    for i, value in enumerate(arr):
        if value == target:
            return i
    return -1`;

const LINEAR_SEARCH_JS = `function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}`;

const BUBBLE_SORT_PY = `def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        swapped = False
        for j in range(n - 1 - i):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:   # already sorted — stop early
            break
    return arr`;

const BUBBLE_SORT_JS = `function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }
    if (!swapped) break; // already sorted — stop early
  }
  return arr;
}`;

/* ── Registry ─────────────────────────────────────────────────────────── */

export const categories: Category[] = [
  {
    slug: "algorithms",
    title: "Algorithms",
    description: "Searching, sorting and problem-solving techniques — explained, coded and animated.",
    icon: Binary,
    status: "available",
    subcategories: [
      {
        slug: "searching",
        title: "Searching",
        topics: [
          {
            slug: "binary-search",
            title: "Binary Search",
            summary:
              "Binary search locates a target inside a sorted array by repeatedly halving the search range. Each step compares the middle element to the target and throws away the half that cannot contain it — turning a linear scan into a logarithmic one.",
            status: "available",
            complexity: { time: "O(log n)", space: "O(1)" },
            keyPoints: [
              "Requires the input to be sorted.",
              "Halves the search space every comparison.",
              "Watch the lo/hi window converge in the simulation.",
            ],
            code: { python: BINARY_SEARCH_PY, javascript: BINARY_SEARCH_JS },
            Simulation: BinarySearchSim,
          },
          {
            slug: "linear-search",
            title: "Linear Search",
            summary:
              "Linear search walks the array from start to end, comparing each element to the target until it finds a match or runs out of elements. Simple, works on unsorted data, but scales linearly.",
            status: "available",
            complexity: { time: "O(n)", space: "O(1)" },
            keyPoints: [
              "Works on unsorted data.",
              "Checks every element until a match is found.",
              "The baseline every faster search is measured against.",
            ],
            code: { python: LINEAR_SEARCH_PY, javascript: LINEAR_SEARCH_JS },
            Simulation: LinearSearchSim,
          },
        ],
      },
      {
        slug: "sorting",
        title: "Sorting",
        topics: [
          {
            slug: "bubble-sort",
            title: "Bubble Sort",
            summary:
              "Bubble sort repeatedly steps through the list, comparing adjacent pairs and swapping them when out of order. After each pass the largest remaining value 'bubbles' to its final position. Easy to grasp, but quadratic.",
            status: "available",
            complexity: { time: "O(n²)", space: "O(1)" },
            keyPoints: [
              "Compares and swaps adjacent elements.",
              "Each pass locks in one more sorted element at the end.",
              "Stops early if a full pass makes no swaps.",
            ],
            code: { python: BUBBLE_SORT_PY, javascript: BUBBLE_SORT_JS },
            Simulation: BubbleSortSim,
          },
        ],
      },
    ],
  },
  systemDesign,
  {
    slug: "programming-languages",
    title: "Programming Languages",
    description: "Language internals, idioms and patterns across Python, JavaScript, and more.",
    icon: Braces,
    status: "coming-soon",
    subcategories: [],
  },
  {
    slug: "data-structures",
    title: "Data Structures",
    description: "Arrays, trees, graphs, hash maps — how they work and when to reach for them.",
    icon: Database,
    status: "coming-soon",
    subcategories: [],
  },
];

/* ── Lookups ──────────────────────────────────────────────────────────── */

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getTopic(
  categorySlug: string,
  topicSlug: string,
): { category: Category; subcategory: Subcategory; topic: Topic } | undefined {
  const category = getCategory(categorySlug);
  if (!category) return undefined;
  for (const subcategory of category.subcategories) {
    const topic = subcategory.topics.find((t) => t.slug === topicSlug);
    if (topic) return { category, subcategory, topic };
  }
  return undefined;
}
