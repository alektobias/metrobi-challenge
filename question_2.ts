async function printWithExponentialDelay<T>(arr: T[]): Promise<void> {
  for (let i = 0; i < arr.length; i++) {
    // Calculate delay: 2^i seconds (1, 2, 4, 8, 16...)
    const DELAY_IN_MILLISECONDS = Math.pow(2, i) * 1000;
    
    await new Promise<void>(resolve => setTimeout(resolve, DELAY_IN_MILLISECONDS));
    
    const elapsedSeconds = Math.pow(2, i);
    console.log(`[${elapsedSeconds}s] ${arr[i]}`);
  }
}

export async function runExample(): Promise<void> {
  console.log('Starting at:', new Date().toLocaleTimeString());
  
  const items: string[] = ["a", "b", "c", "d"];
  await printWithExponentialDelay(items);
  
  console.log('Finished at:', new Date().toLocaleTimeString());
}

runExample();
