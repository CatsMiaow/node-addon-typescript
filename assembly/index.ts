export function loop(size: i32): i32 {
  let count: i32 = 0;
  for (let i: i32 = 0; i < size; i += 1) {
    count ^= i;
  }

  return count;
}
