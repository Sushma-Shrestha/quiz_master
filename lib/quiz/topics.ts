export const TOPICS = [
  {
    id: "ml",
    name: "Machine Learning",
    emoji: "🤖",
    color: "from-purple-500 to-pink-600",
    description: "Test your knowledge of AI, neural networks, and ML concepts!",
  },
  {
    id: "cs",
    name: "Computer Science",
    emoji: "💻",
    color: "from-blue-500 to-cyan-600",
    description:
      "Core CS fundamentals: algorithms, data structures, and programming!",
  },
] as const;

export type TopicId = (typeof TOPICS)[number]["id"];

export const TOPIC_BY_ID = Object.fromEntries(
  TOPICS.map((t) => [t.id, t]),
) as Record<TopicId, (typeof TOPICS)[number]>;

export function getTopicName(id: string) {
  return (TOPIC_BY_ID as Record<string, { name: string }>)[id]?.name ?? id;
}
