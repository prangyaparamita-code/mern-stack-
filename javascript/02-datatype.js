//NUMBER
let age=35
console.log(age)
console.log(typeof(age))
//BigInt
var a=BigInt("678")
console.log(a)
console.log(typeof(a))
//string
let b="web bocket"
console.log(b)
console.log(typeof(b))
//null
const d=null
console.log(d)
console.log(typeof(d))
//undefined
let mysalary;
console.log(mysalary)
console.log(typeof(mysalary))
//boolean
let salarycredited=false
console.log(salarycredited)
console.log(typeof(salarycredited))
//Symbol
let y= Symbol("hello") 
console.log(y)
console.log(y.description)
console.log(typeof(y))

const sym1= Symbol("id")
const sym2= sym1
console.log(sym1 === sym2)

//reference datatype (array)
let arr=[1,2,3,4]
console.log(arr)
console.log(arr[2])
console.log(typeof(arr))

//object
let hari={
    "name" : "prangya lenka"
    "contact-no" : "9876543376"
    "address" : "puri"
    "carrier" : "good"
}
console.log(hari["name"])