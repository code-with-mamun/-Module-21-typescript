const remov = ["Obito","kakashi","Minato","Madara"];
let sliced =  remov.slice(1)
// console.log(sliced);

let sliced1 = remov.slice(1,3)
// console.log(sliced1);
 

let sliced2 = remov.slice(-1)
// console.log(sliced2);

//splice 
const slide = remov.splice(1,2,"Sasukie","Itachi")
console.log(slide);
console.log(remov);

// sort
const number = [2,5,4,3,1,9,8,7]
console.log(number);
let num = number.sort()
console.log(num);

remov.sort()
console.log(remov);

// ✅slice
// let arr = [10, 20, 30, 40, 50];
// 10   20   30   40   50
// 0    1    2    3    4

// slice(1, 3) মানে:

// index 1 থেকে শুরু করো, index 3-এর আগ পর্যন্ত নাও।

// তাই:

// index 1 → 20 ✅
// index 2 → 30 ✅
// index 3 → 40 ❌

// ✅splice
// কিন্তু splice(1, 3) আলাদা ⚠️

// এখানে 3 index 3 না।

// splice(start, deleteCount) এ:

// 1 → কোথা থেকে শুরু করবে
// 3 → কতগুলো element delete করবে

// তাই:

// arr.splice(1, 3);

// মানে:

// index 1 থেকে ৩টা element delete করো।

// 10   20   30   40   50
// 0    1    2    3    4
//      ↑────────────↑
//        3 elements

// Delete হবে:

// 20
// 30
// 40

