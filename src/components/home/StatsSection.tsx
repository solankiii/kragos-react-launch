import StatsCounter from "@/components/StatsCounter";

const statsData = [
  { label: "Clients", value: 500, suffix: "+" },
  { label: "Projects", value: 1800, suffix: "+" },
  { label: "Users", value: 50000, suffix: "+", displaySuffix: "50K+" },
  { label: "Apps", value: 40, suffix: "+" },
];

const StatsSection = () => <StatsCounter stats={statsData} />;

export default StatsSection;
