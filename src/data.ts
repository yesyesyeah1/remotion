// Tesla vehicle metrics. Figures reflect Tesla's published specifications
// for each model's flagship configuration.
export type Metric = {
  label: string;
  value: string;
  unit: string;
};

export type Vehicle = {
  name: string;
  tagline: string;
  // Two accent colors used for the procedural scene gradient.
  colorA: string;
  colorB: string;
  // Body silhouette style.
  body: "sedan" | "suv" | "truck";
  metrics: Metric[];
};

export const VEHICLES: Vehicle[] = [
  {
    name: "Model S Plaid",
    tagline: "Beyond Ludicrous",
    colorA: "#0a0f1e",
    colorB: "#1f6feb",
    body: "sedan",
    metrics: [
      { label: "0–60 mph", value: "1.99", unit: "sec" },
      { label: "Range", value: "359", unit: "mi" },
      { label: "Top Speed", value: "200", unit: "mph" },
      { label: "Peak Power", value: "1,020", unit: "hp" },
    ],
  },
  {
    name: "Model 3 Performance",
    tagline: "Track-Ready",
    colorA: "#12060a",
    colorB: "#e02424",
    body: "sedan",
    metrics: [
      { label: "0–60 mph", value: "2.9", unit: "sec" },
      { label: "Range", value: "296", unit: "mi" },
      { label: "Top Speed", value: "163", unit: "mph" },
      { label: "Peak Power", value: "510", unit: "hp" },
    ],
  },
  {
    name: "Model X Plaid",
    tagline: "Falcon Wings, Warp Speed",
    colorA: "#06120f",
    colorB: "#10b981",
    body: "suv",
    metrics: [
      { label: "0–60 mph", value: "2.5", unit: "sec" },
      { label: "Range", value: "335", unit: "mi" },
      { label: "Top Speed", value: "149", unit: "mph" },
      { label: "Peak Power", value: "1,020", unit: "hp" },
    ],
  },
  {
    name: "Model Y Performance",
    tagline: "The Best-Selling EV",
    colorA: "#0d0a16",
    colorB: "#8b5cf6",
    body: "suv",
    metrics: [
      { label: "0–60 mph", value: "3.5", unit: "sec" },
      { label: "Range", value: "277", unit: "mi" },
      { label: "Top Speed", value: "155", unit: "mph" },
      { label: "Peak Power", value: "456", unit: "hp" },
    ],
  },
  {
    name: "Cybertruck Cyberbeast",
    tagline: "Built for Any Planet",
    colorA: "#0c0c0e",
    colorB: "#9aa4b2",
    body: "truck",
    metrics: [
      { label: "0–60 mph", value: "2.6", unit: "sec" },
      { label: "Range", value: "320", unit: "mi" },
      { label: "Towing", value: "11,000", unit: "lbs" },
      { label: "Peak Power", value: "845", unit: "hp" },
    ],
  },
];
