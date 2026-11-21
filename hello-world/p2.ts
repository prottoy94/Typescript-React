function formatTemp(value: number | string, unit: "C" | "F" = "C"): string {
  let celsius: number;
  if (typeof value === "number") {
    celsius = value;              // narrowed to number
  } else {
    celsius = parseFloat(value);  // narrowed to string
  }

  if (unit === "F") {
    return `${(celsius * 9) / 5 + 32}°F`;
  }
  return `${celsius}°C`;
}

console.log(formatTemp(30));
console.log(formatTemp("25.5", "F"));
console.log(formatTemp(100, "F"));