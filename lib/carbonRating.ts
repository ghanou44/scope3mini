export function getCarbonRating(total: number) {
  if (total <= 0.20)
    return {
      grade: "A+",
      label: "Excellent",
    };

  if (total <= 0.50)
    return {
      grade: "A",
      label: "Excellent",
    };

  if (total <= 0.80)
    return {
      grade: "B",
      label: "Good",
    };

  if (total <= 1.20)
    return {
      grade: "C",
      label: "Average",
    };

  return {
    grade: "D",
    label: "Needs Improvement",
  };
}