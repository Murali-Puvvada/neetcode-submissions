class TrieNode {
    constructor() {
        this.children = new Map();
        this.isEndOfWord = false;
    }
}
class WordDictionary {
    constructor() {
        this.root = new TrieNode();
    }

    /**
     * @param {string} word
     * @return {void}
     */
    addWord(word) {
        let cur = this.root;

        for (let c of word) {
            if (!cur.children.has(c)) {
                cur.children.set(c, new TrieNode());
            }
            cur = cur.children.get(c);
        }

        cur.isEndOfWord = true;
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word) {
        const dfs = (index, node) => {
            let cur = node;
            for (let i = index; i < word.length; i++) {
                const c = word[i];
                if (c === ".") {
                    for (const child of cur.children.values()) {
                        if (dfs(i + 1, child)) return true;
                    }
                    return false;
                }

                if (!cur.children.has(c)) {
                    return false;
                }
                cur = cur.children.get(c);
            }
            return cur.isEndOfWord;
        };

        return dfs(0, this.root);
    }
}
