function mergeSort(arr) {
  console.log("input", arr);
  // YOUR CODE HERE
  // Base case
  if (arr.length <= 1) return arr;
  // Find the middle
  let middle = Math.floor(arr.length / 2);
  console.log("middle", middle);
  // Create left and right and merge them
  let leftArr = mergeSort(arr.splice(0, middle));
  console.log("left array", leftArr);
  let rightArr = mergeSort(arr)
  console.log("right array", rightArr);
  // Pass merged left and right into merge
  return merge(leftArr, rightArr);
}

// HELPER FUNCTION: merge two sorted arrays
function merge(arr1, arr2) {
  let result = [];

  while (arr1.length && arr2.length) {
    if (arr1[0] <= arr2[0]) {
      result.push(arr1.shift());
    } else {
      result.push(arr2.shift());
    }
  }

  return result.concat(arr1, arr2);
}

module.exports = mergeSort;
