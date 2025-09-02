export function findBreakingFloor(totalFloors: number, breakingFloor: number): { 
  floor: number; 
  drops: number; 
  strategy: string[] 
} {
  const strategy: string[] = [];
  let drops = 0;
  let currentFloor = 0;
  let increment = 14; // Optimal starting increment for 100 floors
  let lastSafeFloor = 0;
  
  // First egg - use decreasing intervals
  while (currentFloor < totalFloors) {
    currentFloor = Math.min(currentFloor + increment, totalFloors);
    drops++;
    
    if (currentFloor >= breakingFloor) {
      strategy.push(`Drop #${drops}: Floor ${currentFloor} - BREAKS!`);
      break;
    } else {
      strategy.push(`Drop #${drops}: Floor ${currentFloor} - Safe`);
      lastSafeFloor = currentFloor;
      increment = Math.max(1, increment - 1); // Decrease interval
    }
  }
  
  // If first egg never broke, breaking floor is above totalFloors
  if (currentFloor >= totalFloors && currentFloor < breakingFloor) {
    return { floor: totalFloors, drops, strategy };
  }
  
  // Second egg - linear search from last safe floor
  for (let floor = lastSafeFloor + 1; floor < currentFloor; floor++) {
    drops++;
    
    if (floor >= breakingFloor) {
      strategy.push(`Drop #${drops}: Floor ${floor} - BREAKS! (Second egg)`);
      return { floor: floor - 1, drops, strategy };
    } else {
      strategy.push(`Drop #${drops}: Floor ${floor} - Safe (Second egg)`);
    }
  }
  
  // Breaking floor is exactly where first egg broke
  return { floor: currentFloor - 1, drops, strategy };
}

/**
 * Calculates the optimal starting floor for the two-egg problem
 * The formula comes from: n + (n-1) + (n-2) + ... + 1 >= totalFloors
 * Which simplifies to: n(n+1)/2 >= totalFloors
 */
export function calculateOptimalFirstDrop(totalFloors: number): number {
  // Solve n^2 + n - 2*totalFloors = 0
  // Using quadratic formula: n = (-1 + sqrt(1 + 8*totalFloors)) / 2
  return Math.ceil((-1 + Math.sqrt(1 + 8 * totalFloors)) / 2);
}

/**
 * Analyzes worst-case scenarios for the two-egg problem
 */
export function analyzeWorstCase(totalFloors: number): void {
  const optimalFirst = calculateOptimalFirstDrop(totalFloors);
  console.log(`\n🥚 Two-Egg Problem Analysis for ${totalFloors} floors`);
  console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
  console.log(`Optimal first drop: Floor ${optimalFirst}`);
  console.log(`Maximum drops needed (worst case): ${optimalFirst}`);
  
  console.log(`\nStrategy explanation:`);
  console.log(`1. Drop first egg from floor ${optimalFirst}`);
  console.log(`2. If it breaks, use second egg to check floors 1-${optimalFirst - 1} linearly`);
  console.log(`3. If safe, next drop from floor ${optimalFirst + (optimalFirst - 1)} (interval: ${optimalFirst - 1})`);
  console.log(`4. Continue with decreasing intervals: ${optimalFirst - 2}, ${optimalFirst - 3}, etc.`);
  console.log(`5. This ensures worst-case is always ${optimalFirst} drops\n`);
}

// Demonstration
function runDemonstration(): void {
  const totalFloors = 100;
  
  analyzeWorstCase(totalFloors);
  
  // Test different scenarios
  const testCases = [1, 14, 50, 87, 99, 100];
  
  console.log(`Testing different breaking floor scenarios:`);
  console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`);
  
  testCases.forEach(breakingFloor => {
    const result = findBreakingFloor(totalFloors, breakingFloor);
    console.log(`Breaking floor: ${breakingFloor}`);
    console.log(`Found floor: ${result.floor}`);
    console.log(`Drops used: ${result.drops}`);
    console.log(`─────────────────────────────\n`);
  });
  
  // Show detailed example
  console.log(`\nDetailed example for breaking floor = 50:`);
  console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`);
  const detailed = findBreakingFloor(totalFloors, 50);
  detailed.strategy.forEach(step => console.log(step));
  console.log(`\n✅ Found highest safe floor: ${detailed.floor} in ${detailed.drops} drops`);
}

runDemonstration();