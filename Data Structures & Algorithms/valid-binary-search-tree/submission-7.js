/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {boolean}
     */
    isValidBST(root) {
        const dfs = (node, l, r) => {
            if (!node) {
                return true;
            }
            if (l < node.val && node.val < r) {
                return dfs(node.left, l, node.val) && dfs(node.right, node.val, r);
            } else {
                return false;
            }
        };

        return dfs(root, -Infinity, Infinity);
    }
}
