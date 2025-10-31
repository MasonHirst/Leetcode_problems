/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums, target) {
    // find two indexes that sum to the target value, ideally efficiently

    // first solution
    // for (let i = 0; i < nums.length; i++) {
    //     for (let j = i + 1; j < nums.length; j++) {
    //         if (i !== j && nums[i] + nums[j] === target) {
    //             return [i, j]
    //         }
    //     }
    // }

    // second solution
    // const map = {}
    // for (let i = 0; i < nums.length; i++) {
    //     const complement = target - nums[i]
    //     if (typeof map[complement] === 'number') {
    //         console.log('hello there')
    //         return [map[complement], i]
    //     }
    //     map[nums[i]] = i
    // }

    // third solution
    const map = new Map()
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i]
        if (map.has(complement)) {
            return [map.get(complement), i]
        }
        map.set(nums[i], i)
    }
};

// const target = 21;
const target = 22;
// const nums = [1, -3, 14, 5, 17, 4, 7];
const nums = [2,7,11,15];
console.log(twoSum(nums, target));