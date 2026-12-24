class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
hasDuplicate(nums) {
    const arr = new Set();
    for (let index = 0; index < nums.length; index++) {
        const element = nums[index];
        // console.log(element);
        if (arr.has(element) === true) {
            return true;
        } else {
            arr.add(element)
        }
    }
    return false
}
}
