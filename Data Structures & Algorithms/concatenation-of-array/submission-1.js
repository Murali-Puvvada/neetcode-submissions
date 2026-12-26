class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums) {
        const n = nums.length;
        let res = new Array(n * 2);
        for (let i = 0; i < n; i++) {
            res[i] = res[i + n] = nums[i];
        }
        return res;
    }
}
