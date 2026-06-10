export type Service = {
  id: string;
  title: string;
  description: string;
  metric: string; // e.g. "↓ 23% typical" — placeholder, no real claim
  fill: number; // 0..1, target bar width
  icon: React.ReactNode;
};

export const services: Service[] = [
  {
    id: "01",
    title: "Personalized bill review",
    description:
      "Identify contract risks and pricing structures that could increase your electricity costs.",
    metric: "↑ 12 risks scanned",
    fill: 0.92,
    icon: (
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M9 14l2 2 4-4" />
    ),
  },
  {
    id: "02",
    title: "Market timing strategy",
    description:
      "Learn when locking a rate protects your business from rising electricity markets.",
    metric: "↓ 23% typical",
    fill: 0.78,
    icon: (
      <path d="M12 2v4 M12 18v4 M4.93 4.93l2.83 2.83 M16.24 16.24l2.83 2.83 M2 12h4 M18 12h4 M4.93 19.07l2.83-2.83 M16.24 7.76l2.83-2.83 M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z" />
    ),
  },
  {
    id: "03",
    title: "Contract renewal protection",
    description:
      "Avoid costly renewals and unfavorable contract terms that many businesses overlook.",
    metric: "✓ 30-day window",
    fill: 0.85,
    icon: (
      <path d="M12 2l8 4v6c0 5-3.5 9.5-8 10-4.5-.5-8-5-8-10V6z M9 12l2 2 4-4" />
    ),
  },
  {
    id: "04",
    title: "Energy cost strategy report",
    description:
      "Receive clear guidance on the best electricity strategy based on your usage and market conditions.",
    metric: "→ 1-page brief",
    fill: 0.7,
    icon: (
      <path d="M3 3v18h18 M7 17l4-6 4 4 5-7" />
    ),
  },
];
