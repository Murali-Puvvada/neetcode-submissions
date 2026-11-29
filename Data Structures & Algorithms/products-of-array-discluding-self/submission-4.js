class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        const n = nums.length;
        let prefixArr = new Array(n).fill(1);
        let postfixArr = new Array(n).fill(1);
        let res = new Array(n).fill(1);

        let prefix = 1
        for (let i = 0; i < n; i++) {
            prefixArr[i] = prefix;
            prefix *= nums[i]
        }

        let postfix = 1
        for (let i = n - 1; i >= 0; i--) {
            postfixArr[i] = postfix
            postfix *= nums[i]
        }

        for (let i = 0; i < n; i++) {
            res[i] = prefixArr[i] * postfixArr[i];
        }

        return res;
    }
}
