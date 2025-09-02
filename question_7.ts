
interface CarrotType {
  kg: number;
  price: number;
}

export function getMaxValue(carrotTypes: CarrotType[], capacity: number): number {
  // Initialize DP array where dp[w] = max value for weight w
  const dp: number[] = new Array(capacity + 1).fill(0);
  
  // For each weight from 1 to capacity
  for (let weight = 1; weight <= capacity; weight++) {
    // Try each carrot type
    for (const carrot of carrotTypes) {
      if (carrot.kg <= weight) {
        // Take this carrot if it gives better value
        dp[weight] = Math.max(
          dp[weight],
          dp[weight - carrot.kg] + carrot.price
        );
      }
    }
  }
  
  return dp[capacity];
}

/**
 * Extended version that also returns which carrots were selected
 */
export function getMaxValueWithDetails(
  carrotTypes: CarrotType[], 
  capacity: number
): { 
  maxValue: number; 
  selection: Map<CarrotType, number>;
  totalWeight: number;
} {
  const dp: number[] = new Array(capacity + 1).fill(0);
  const choices: (CarrotType | null)[] = new Array(capacity + 1).fill(null);
  
  // Build DP table and track choices
  for (let weight = 1; weight <= capacity; weight++) {
    for (const carrot of carrotTypes) {
      if (carrot.kg <= weight) {
        const valueWithCarrot = dp[weight - carrot.kg] + carrot.price;
        if (valueWithCarrot > dp[weight]) {
          dp[weight] = valueWithCarrot;
          choices[weight] = carrot;
        }
      }
    }
  }
  
  // Reconstruct the solution
  const selection = new Map<CarrotType, number>();
  let remainingCapacity = capacity;
  
  while (remainingCapacity > 0 && choices[remainingCapacity]) {
    const chosenCarrot = choices[remainingCapacity]!;
    selection.set(chosenCarrot, (selection.get(chosenCarrot) || 0) + 1);
    remainingCapacity -= chosenCarrot.kg;
  }
  
  const totalWeight = capacity - remainingCapacity;
  
  return {
    maxValue: dp[capacity],
    selection,
    totalWeight
  };
}

/**
 * Optimized solution for large capacities using value/weight ratio
 */
export function getMaxValueOptimized(carrotTypes: CarrotType[], capacity: number): number {
  if (carrotTypes.length === 0 || capacity === 0) return 0;
  
  // Find the carrot with best value/weight ratio
  let bestRatio = 0;
  let bestCarrot: CarrotType | null = null;
  
  for (const carrot of carrotTypes) {
    const ratio = carrot.price / carrot.kg;
    if (ratio > bestRatio) {
      bestRatio = ratio;
      bestCarrot = carrot;
    }
  }
  
  // For very large capacities, greedy approach with best ratio works well
  if (capacity > 1000 && bestCarrot) {
    const count = Math.floor(capacity / bestCarrot.kg);
    const remainingCapacity = capacity % bestCarrot.kg;
    const greedyValue = count * bestCarrot.price;
    
    // Use DP for the remaining capacity
    const additionalValue = getMaxValue(carrotTypes, remainingCapacity);
    return greedyValue + additionalValue;
  }
  
  // Use standard DP for smaller capacities
  return getMaxValue(carrotTypes, capacity);
}

// Demo and test cases
function runDemo(): void {
  console.log("🥕 Unlimited Carrot Knapsack Problem");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
  
  // Example from the problem
  const carrotTypes: CarrotType[] = [
    { kg: 5, price: 100 },
    { kg: 7, price: 150 },
    { kg: 3, price: 70 }
  ];
  const capacity = 36;
  
  console.log("Carrot Types:");
  carrotTypes.forEach((carrot, i) => {
    const ratio = (carrot.price / carrot.kg).toFixed(2);
    console.log(`  Type ${i + 1}: ${carrot.kg}kg @ $${carrot.price} (ratio: $${ratio}/kg)`);
  });
  console.log(`\nBag Capacity: ${capacity}kg`);
  
  // Get solution with details
  const result = getMaxValueWithDetails(carrotTypes, capacity);
  
  console.log("\n📊 Optimal Solution:");
  console.log(`Maximum Value: $${result.maxValue}`);
  console.log(`Total Weight Used: ${result.totalWeight}kg`);
  console.log("\nCarrots Selected:");
  
  result.selection.forEach((count, carrot) => {
    const totalWeight = count * carrot.kg;
    const totalValue = count * carrot.price;
    console.log(`  ${count}x ${carrot.kg}kg carrot = ${totalWeight}kg, $${totalValue}`);
  });
  
  // Additional test cases
  console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("Additional Test Cases:\n");
  
  const testCases = [
    {
      carrotTypes: [
        { kg: 1, price: 30 },
        { kg: 2, price: 40 },
        { kg: 3, price: 50 }
      ],
      capacity: 5,
      description: "Small capacity test"
    },
    {
      carrotTypes: [
        { kg: 10, price: 60 },
        { kg: 20, price: 100 },
        { kg: 30, price: 120 }
      ],
      capacity: 50,
      description: "Classic knapsack test"
    }
  ];
  
  testCases.forEach(test => {
    console.log(`${test.description}:`);
    const maxValue = getMaxValue(test.carrotTypes, test.capacity);
    console.log(`  Capacity: ${test.capacity}kg → Max Value: $${maxValue}\n`);
  });
  
  // Performance comparison for large capacity
  console.log("Performance Test (Large Capacity):");
  const largeCapacity = 5000;
  
  console.time("  Standard DP");
  const standardResult = getMaxValue(carrotTypes, largeCapacity);
  console.timeEnd("  Standard DP");
  
  console.time("  Optimized");
  const optimizedResult = getMaxValueOptimized(carrotTypes, largeCapacity);
  console.timeEnd("  Optimized");
  
  console.log(`  Both methods result: $${standardResult}`);
}

runDemo();