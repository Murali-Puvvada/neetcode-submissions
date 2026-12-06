class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @returns {boolean}
     */
    validTree(n, edges) {
        if (edges.length > n - 1) return false;

        const adj = new Map();
        for (let i = 0; i < n; i++) {
            adj.set(i, []);
        }

        for (let [src, dst] of edges) {
            adj.get(src).push(dst);
            adj.get(dst).push(src);
        }

        const visit = new Set();

        const dfs = (node, parent) => {
            if (visit.has(node)) return false;

            visit.add(node);

            for (let nei of adj.get(node)) {
                if (nei === parent) {
                    continue;
                }
                if (!dfs(nei, node)) {
                    return false;
                }
            }

            return true;
        };

        return dfs(0, -1) && visit.size === n;
    }
}
