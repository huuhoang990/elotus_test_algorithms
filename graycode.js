/**
 * @param {number} n
 * @return {number[]}
 */
var grayCode = function(n) {
  if (n === 0) {
    return [0];
  }

  result = [0, 1];

  for (let i = 2; i <= n; i++) {
    var num = i - 1;
    const length = result.length;
    const prefix = 1 << num;
    console.log(prefix.toString(2));

    for (var j = length - 1; j >= 0; j--) {
      console.log(result[j]);
      console.log(prefix);
      result.push(result[j] + prefix);
    }
  }

  return result;
};