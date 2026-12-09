class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        if (nums.length <= 2) return Math.max(...nums);

        function line(arr) {
            const memo = new Map();
            const dfs = (i) => {
                if (i >= arr.length) return 0;
                if (memo.has(i)) return memo.get(i);

                const val = Math.max(
                    arr[i] + dfs(i + 2), //Include
                    dfs(i + 1),
                ); //Skip
                memo.set(i, val);
                return val;
            };
            return dfs(0);
        }

        return Math.max(line(nums.slice(0, -1)), line(nums.slice(1)));
    }
}
