class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    longestPalindrome(s) {
        //Loop through each char and Find Palindrome
        let maxLen = 0;
        let startIdx = 0;

        for (let i = 0; i < s.length; i++) {
            let l = i;
            let r = i;
            while (l >= 0 && r < s.length && s.charAt(l) === s.charAt(r)) { //Odd Length
                if (r - l + 1 > maxLen) {
                    maxLen = r - l + 1;
                    startIdx = l;
                }
                l--;
                r++;
            }

            l = i;
            r = i + 1;
            while (l >= 0 && r < s.length && s.charAt(l) === s.charAt(r)) { //Even Length
                if (r - l + 1 > maxLen) {
                    maxLen = r - l + 1;
                    startIdx = l;
                }
                l--;
                r++;
            }
        }

        return s.slice(startIdx, startIdx + maxLen);
    }
}
