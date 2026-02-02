let arr = [1, 2, 3, 4, 5, 6, 7, 8];

arr.forEach((i,index) => {
  arr[index] = i + 3;})

console.log(arr)

for (const i in arr){
  arr[i] = arr[i] + 3
}

console.log(arr);
