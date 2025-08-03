/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var findLength = function(nums1, nums2) {
  var rows = nums1.length;
  var cols = nums2.length;

  var matrix = [];

  for (var i = 0; i < rows; i++) {
    var row = [];
    for (var j = 0; j < cols; j++) {
      row.push(0);
    }
    matrix.push(row);
  }

  var maxLength = 0;
  for (var i = 0; i < rows; i++) {
    for (var j = 0; j < cols; j++) {
      if (nums1[i] === nums2[j]) {
        if (i === 0 || j === 0) {
          matrix[i][j] = 1;
        } else {
          matrix[i][j] = matrix[i - 1][j - 1] + 1;
        }
        if (matrix[i][j] > maxLength) {
          maxLength = matrix[i][j];
        }
        maxLength = Math.max(maxLength, matrix[i][j]);
      } else {
        matrix[i][j] = 0;
      }
    }
  }
  console.log(matrix);
  return maxLength;
};