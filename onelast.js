function minJumps(arr) {
    let n = arr.length;

    // Edge case 1: If the array has 0 or 1 element, we are already at the end.
    if (n <= 1) return 0;

    // Edge case 2: If the first element is 0, we cannot move forward at all.
    if (arr[0] === 0) return -1;

    let jumps = 0;       // Total jumps taken so far
    let currentEnd = 0;  // The farthest index reachable with the current number of jumps
    let farthest = 0;    // The farthest index reachable from any position scanned so far

    // Loop up to the second-to-last element (n - 2).
    // Once we reach or pass n - 1, we have finished.
    for (let i = 0; i < n - 1; i++) {
        
        // Update the maximum index we can reach from index 'i'
        farthest = Math.max(farthest, i + arr[i]);

        // When 'i' reaches the boundary of our current jump, we MUST make another jump
        if (i === currentEnd) {
            
            // If we haven't progressed beyond our current boundary, we are stuck (e.g., landed on a 0)
            if (farthest === currentEnd) return -1;

            jumps++;                // Take the jump
            currentEnd = farthest;  // Set the new boundary to the farthest index found so far

            // Optimization: If the new boundary reaches or passes the last index, return early
            if (currentEnd >= n - 1) {
                return jumps;
            }
        }
    }

    // Fallback: If the loop ends without reaching the last index, it's unreachable
    return -1;
}

// Example run:
// Index 0 (val 2) -> jumps to Index 1 (val 3) -> jumps to Index 4 (end)
console.log(minJumps([1, 1, 1, 1, 4])); // Output: 2
