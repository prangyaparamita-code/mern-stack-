// function myFunction(){
//     console.log("today is a good day")
//     console.log("we learn js function")
// }
// myFunction()

//type B function
// function myFunction(a,b){
//     console.log(a+b)
// }
// myFunction(9,8)

////for each loop:-
// let arr =[1,2,3,4,5,6,7,8,9]
// arr.forEach(function printVal(val){
//     console.log(val)
// })
    ///OR
// let arr =[1,2,3,4,5,6,7,8,9]
// arr.forEach((val)=>{
//     console.log(val)
// })

// let arr1 = ['goa','pune','puri','mumbai']
// arr1.forEach((val)=>{
//     console.log(val)
// })

////map method
// let nums = [4,5,6,7,8,9,3,2]
// let newArr = nums.map((val)=>{
//     return val*val
// })
// console.log(nums)
// console.log(newArr)


////example of a filter method
// let arr = [2,3,4,5,6,7,8,9]
// let evenArr = arr.filter((val) =>{
//     return val % 2 === 0;
// })
// console.log(arr)
// console.log(evenArr)

////practice::FILTER OUT THAT STUDENTS SCORED OUT ABPVE 90
let marks=[89,86,34,91,32,64,92,45]
let aboveArr = marks.filter((val) =>{
    return val>=90;
})
console.log(marks)
console.log(aboveArr)