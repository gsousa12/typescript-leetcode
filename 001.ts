// Two Sum
function twoSum(nums: number[], target: number): number[] {
  const numsMap = new Map();

  for (let i = 0; i < nums.length; i++) {
    let wanted = target - nums[i];
    if (numsMap.has(wanted)) {
      return [numsMap.get(wanted), i];
    }
    numsMap.set(nums[i], i);
  }
  return [];
}
