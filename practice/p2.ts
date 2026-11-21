/*
  Problem 2: Temperature formatter
  (union types, narrowing, default parameters)

  Write a function formatTemp(value, unit) where:
    - value can be a number OR a string (e.g. 30 or "25.5")
    - unit can only be "C" or "F", and defaults to "C"
    - it returns a string like "30°C", or converts to Fahrenheit
      when unit is "F"  (formula: C x 9/5 + 32)

  Test it with:
    formatTemp(30)
    formatTemp("25.5", "F")
    formatTemp(100, "F")

  Expected output:
    30°C
    77.9°F
    212°F
*/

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
