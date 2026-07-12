Syllabus of your training:-
1.HTML(Structuring the website)
2.CSS(Styling the web pages)
    -Bootstrap(light weight framework)
    -Tailwind
3.Java Script(For building logics or function)
    -React js(library of javascript)
    -Next js(Framework of React JS)

Backend Part:
4.Node JS(Framework)
    -Express JS
Database part:
5.MongoDB
    -Mongoose(framework)

API Integration and security:
6.restful API Integration
7.Authentication and Authorization

Artificial Intelligence:
8.Basic LLM's Model(Large Language Model)
9.Prompt Engineering
10.Chatgpt/OpenAI/Gemini etc..
11.AI Chatbot

Deployment & Devops Part:
12.Hosting in Vercal,render like cloud platform
13.use Docker / AWS for deployment and pipeline

Capstone Project:
14.build end to end MERN Stack project
15.AI Integration with MERN

--------------------**---------------------**--------------------**-----------------------**--------
----------------------------------------------------------------------------------------------------


* HTML(HYPER TEXT MARKUP LANGUAGE):-
---------**---------*---------**---------
-HTML stands for Hyper Text Markup Language.
-It is used for structuring the websites.
-HTML is the skeleton structure of a website,so we called it as markup language and also it builts on tags. 
-All the HTML written through tag lines.
-The main component/element/tag of HTML is <html>.
 Head:
 ---------
 -In head tag,we have some tag like <title> and some meta elements.
 -<title> tag contain our website title in the title bar.
 -meta elements helps us to create responsive with screen size.
 -We also attatched some external style sheet link in that head tag.
 Body:
 --------
 - Body contain all the page structure of a webpage.
 -we can design and development all the things in that body part.
 Heading:
 ---------
 -Heading is a major element in our HTML page.
 -There are 6 types of header are h1,h2,h3,h4,h5,and h6.
 - <h1> is the bigger heading and <h6> is the smaller heading.
 Paragraph:
 -----------
 -paragraph plays a major role to describe our data or information briefly.
 -It is denoted by a element <p>.
 Break tag:-
 -------------
 -It is used to break the line and creating a new line.
 -It is denoted by by <br>.
 -It is a single tag.
 Horizontal(hr) tag:
 ---------------------
 -It is used for a creating a horizontal line.
 -It is denoted by <hr>.
 -It is also a single tag.
 Image tag:
 -----------
 -When we put an image in our website ,we just need a <img> tag for put our image.
 -<img> also a single tag.
 -In that <img> tag we have some elements to configure our image in a right direction ,so we need some attributes.
 -attributes mean it's an behaviour of an HTML element.
 -In <img> tag we have some sttributes like-
  ->src (image source like image link)
  -> alt (alternate of the image like we can put image name)
  ->height(image height)
  ->width(image width)
 Anchor tag:
 -------------
 - It is used to attatch some outside links in our webpages.
 -Anchor tag contain two attributes
             ->href(hyper reference a point or page to another page)
             ->target(it means how we can open that link,it has two values:
                                                          ->_self(it opens that link in our own website itself.)
                                                          ->_blank(it will open that link by creating a new tab))
 -It is denoted by <a>.
HTML Formating:
-----------------
-To format our text in a proper way there are 10 types of formating are present.
     * <b> -> bold the text
     * <i> -> italic the text
     * <em> ->emphasize the text
     * <small> ->smaller the text
     * <ins> ->inserted the text
     * <del> ->delete the text
     * <mark> ->mark the text
     * <strong> ->stronger the text
     * <sup> ->superscript the text
     * <sub> ->subscript the text
HTML Table:-
--------------
    -As we draw a normal table to maintain our data HTML provides a table like structure.
    -<table> is the main tag of HTML table.
    -inside HTML table we have
       *<tr> : table row
       *<td> : table data
       *<th> : table heading
       EX:-sl no.   name   salary
             1     prangya  20000
             2     payal    30000
             3     seema    40000
             4     ipsita   100000
HTML List:
------------
-As our day to day life,when we store some data inside a proper format that we called our list of data.
-HTML also provides a list to store some data inside it.
-In HTML two types of Lists are there:-
       * Unordered List:-(In this list when we store that data in a un-organized form that called our Unordered List & it is denoted by <ul>. Inside <ul> tag we have <li> tag(li -> list item).We can use 'style' for bulleting the lists.).
       * Ordered List:-(When we store that data in a organized form that called ordered list & it is denoted by <ol>. Inside <ol> tag we have <li> tag.(<li>->list item).We can use 'type' to serial the lists.).
    EX:-My favourite Skills are:-(ul)
           -HTML
           -CSS
           -JS
           -Scipy
           -Pytorch
           -Django
        My favourite hobbies are:-(ol)
           -Dancing
           -singing
           -Listening Music

Block level element & inline element:
-------------------------------------
    Block level element:-
        -A block level element always starts on a new line , and the browser automatically add some space before and after the element.
        -A block level element always takes up the full width available.
        EX:-<div>,<p>,<main>,<form>,<section> etc.
    Inline element:-
        -An inline element does not start on a new line.
        -An inline element only takes up as much width as necessary.
        EX:-<span>,<label>,<button>,<sup>,<sub>,<br> etc.

Form in HTML:-
---------------
 -An HTML form is used to collect some user inputs for the data storage purpose.
 -<form> tag is the main tag  of HTML form.
 -Inside <form> tag we have lavel and input tag for take the user input.
 -There are some input tags like:-
        1.<input type="text">
        2.<input type="button">
        3.<input type="checkbox">
        4.<input type="color">
        5.<input type="date">
        6.<input type="email">
        7.<input type="file">
        8.<input type="hidden">
        9.<input type="image">
        10.<input type="month">
        11.<input type="number">
        12.<input type="password">
        13.<input type="radio">
        14.<input type="range">
        15.<input type="search">
        16.<input type="submit">
        17.<input type="time">
        18.<input type="url">
        19.<input type="week">
        20.<input type="tel">

CSS(Cascading Style Sheet):
-----------------------------
-Basically CSS is used for designing and styling our webpages.
-CSS is not a programming language,it is a Styling language.
-syntax:-
       selector{
        properties: value;
       }
    EX:-
       h1{
        color: red;
       }
      Here h1 is the selector,color is the property and red is the value of that property.
-There are three types of CSS are present like:-
       * Inline CSS
             -We used it inside the tag name.
             -It has the highest priority by compare with other types of CSS.
             -We can put our styling by creating a "style" attribute inside the tag.
       * Internal CSS
             -We used internal CSS inside <head> tag by creating a <style> tag inside it.
             -it is used in many cases for small codebase.
       * External CSS
             -We used it by creating a separate CSS file and link that file in our HTML page.
             -We can link the external CSS file by <link> tag.
             -It is most popularly used because everyone wants to see the clean code so all files have to be separated.

Selector in CSS:-
-------------------
-We used CSS selectors for selecting an external element for the shake of designing.
-There are basically 5 types of selectors:-
       1.ID selector:
           -It is a type of selector that used for unique design.
           -It is denoted by "#".
       2.Class selector
           -It is a type of selector that used for similar design in multiple element.
           -It is denoted by "." .
       3.Group selector
           -It is a type of selector that used for design more than one element by creating a group.
       4.Universal selector
           -It is a type of selector that used for design whole HTML element in a single design.
           -It is denoted by "*".
       5.Element selector
           -It is a type of selector that used for design single single element separately.
-practice Task:-
*create a simple div with an id "box".add some text content inside the div.set it's background color to 'blue'.
ANS::-
<!DOCTYPE html>
<html lang="en">
<head>
   <meta charset="UTF-8">
   <meta name="viewport" content="width=device-width, initial-scale=1.0">
   <title>Introduction</title>
</head>
<body>
   <div id="box" style="background-color: blue;">My name is prangya paramita Lenka</dix>
   </body>
</html>
*create 3 headings with h1,h2 and h3.give them all a class heading and set color of heading to red.
ANS::-
<!DOCTYPE html>
<html lang="en">
<head>
   <meta charset="UTF-8">
   <meta name="viewport" content="width=device-width, initial-scale=1.0">
   <title>Introduction</title>
   <style>
       .heading{
         color: red;
       }
   </style>
</head>
<body>
   <h1 class="heading">My name is prangya paramita Lenka</h1>
   <h2 class="heading"> i am from puri</h2>
   <h3 class="heading">Now i am persuing MCA</h3>
</body>
</html>

Properties in CSS:-
---------------------
1.color: red/blue/green etc..
2.background-color: red/green/blue etc..
3.text-align: left/right/centre
4.text-decoration: underline/overline/line-through
5.font-weight: normal/bold/bolder/100/300/900 etc..
6.font-family: italic/san-sarif/roboto/cursive etc..
7.line-height: 1/2/4/5 etc..
8.text-transform: uppercase/lowercase/capitalize etc...

Box model in CSS:-
--------------------
-It is used for properly placed the element in the right direction.
-It measures all the size of that particular element and place them.
-There are 5 types of box model are there:-
     1.height
     2.width
     3.border(border-radius)
     4.margin(left,right,top,bottom)
     5.padding(left,right,top,bottom)

Display properties in CSS:-
------------------------------
-We used display property to showcase our element in a proper form to display.
-Basically there are 4 types of display property like:-
       1.display-Inline:: It takes only the space required by the element.
       2.Display-Block:: It takes full space available in width.
       3.Display-Inline-Block:: similar to display-inline but difference is that when we apply padding over here.
       4.Display-None:: To remove element from the document flow.(none->nothing)

Flex-Box in CSS:-
--------------------
-We can use CSS flex-box to create one-dimensional design in a single page.(we have to first add display-flex).
-It has some properties like-1.display-flex
                             2.flex-direction(row/row-reverse/column/column-reverse)
                             3.justify-content(centre/space-between/space-evenly/space-around)
                                  * space-around: space between items is 2 times of space between border and 1st item(or border and last item).
                                  * space-between: There is only distance between item and item but no space between the border and 1st item(or border and last item).
                                  * space-evenly: There is equal distance between item item and between border and 1st item(or border and last item).
                             4.align-item(centre/top/buttom)
                             5.flex-wrap(wrap/no-wraap)

Grid-layout in CSS:-
----------------------
-CSS grid layout is a two dimensional layout system for the web.
-A grid is a collection of horizontal and vertical lines creating a pattern against which we can line up our design element.
-Some important properties of grid-layout:
             1.display: grid;
             2.grid-template-column: repeat(4,1fr)/100 200 300;
             3.grid-gap: 20px/30px etc..
             4.grid-auto-rows: 100px/200px/minmax(340px,400px) etc.. (or grid-auto-columns:minmax(100px,auto))  

CSS Units:-
------------
-Basically there are multiple units in css but we will discuss some important units.
     1. px(pixel)- fixed
     2. %(percentage)- percentage fully depends upon their parent element
           -EX: rakesh-100rs->20%=20rs , bikash-10,000rs->20%=2000rs  (depends upon parent element).
     3. vh(viewport height) and vw(viewport width):
           -it will increase or decrease their size as per the screen size.
     4. vmax(viewport maximum)
     5. em & rem(root units of CSS)- We can handle all the tag by a root element/tag so that it would be feasible for our content.-1rem=16px
            -EX:#parent{
            background-color: beige;
            width: 40%;
            font-size: 40px;
            }
            h1{
            font-size: 1em;
            }(when h1 is present within the parent div)
            (HERE 1em=40px)

*****pending
    -html-semantic tags
    -css-animation(scale,skew,rotate,etc....),position property ,key-frames animation

Position Property in CSS :-
------------------------------------
- the position property specify the type of positioning method uesd for an element.
- there are 5 types of position property are there ...
   1. static -> default value , it's  not change their position.
   2. relative -> the elemrnt is positioned relative to it's normal position.
   3. absolute -> the element is positioned relative to it's ancestors.
   4. fixed -> the element is positioned relative to the browser window.
   5. sticky -> the element is positioned based on the user scroll position.

Animation in CSS :-
-----------------------------
- Animation (transition):- to change the state of an object
- transition enables you to define the transition between two states of an element.
    - somer important transition properties are...
    1. transition-property: property you want to transition (font-size,color, bg color)
    2. transition-duration : 2s/ 3s/ 4s etc...
    3. transition-timing-function: ease-in/ ease-out/ ease-in-out/ linear/ steps(4) etc...
    4. transition-delay: 2s/ 3s/ 4s etc...
- transition shorthand (property names/ duration/ timing-function/delay)
      transition: font-size 2s ease-in 5s;

Animation (transform):-
-----------------------------
- it is used to apply 2D & 3D transformation to an element.
   1. Transform(Rotate) ->
      - Transform: rotate(45deg/ 90deg etc...)
      - rotate: 45deg;
      - rotateX: 45deg;
      - rotateY: 45deg;
      - rotateZ: 45deg;
    
    2. Transform(Scale) ->
       - transform: scale (2/3 etc...)
       - transform: scale (1,2)
       - transform: scaleX (0.5)
       - transform: scaleY (0.5)

    3. Transform (Skew) ->
       - transform: skew (45deg)
       - transform: skewX (45deg)
       - transform: skewY (45deg)
       - transform: skewZ (45deg)

Javascript:-
---------------
    - Javascript is used for building logics of a webpage .
    - Javascript is a highlevel programming language,used in both client side(frontend) as well as server side(backend).
    - Javascript comes from echma script so we see the latest version of java script in terms of echma script.
    - The latest version of javascript is ES16.
    - Node JS is the runtime environment of the javascript.
    
variable in javascript:-
-------------------------
- variable is a container who store digital data inside it.
- EX:-const accountid=1234(here 'const' is a variable , 'accountid' is the variable name and ,'1234' is variable value.)
- In javascript there are 3 types of variable:
              1.var -(a type of variable which is used for changing the variable value in later stage, it is used in older browser so now in these days we will don't use the most of the cases).
              2.let -(let is a type of variable which is also used for changing the variable value in later stage, it is a block scope/function scope so we have been used let most of the cases.)
                3.const-(constant)

Rules for creating the variable name:-
----------------------------------------
- Variable names are case sensitive "a" & "A" are different.
- Only letters,digits,underscrore & special character is allowed(don't use white space over here).
- Only letter,underscrore or special character(only dollar & underscrore) shoul be the first character.
- Reserved words can not be a variable name(EX: for,while,var,let,console etc...).

Data Types in JavaScript:-
----------------------------
- Datatype is an attribute associated with a piece of data that tells a computer system  how to interpret it's value.
- In datatype we used "typeof" operator to know ,what type of data it is.
- Mainly in javascript there are 2 types of datatypes:
            1.Primitive Datatype::-
                  -In javascript there are 7 types of primitive datatypes:-
                                i.Number:Number are the type of datatype those it contain some numerical values.
                                ii.Boolean: IN boolean datatypes we got boolean value like true/false.
                                iii.Undefined: the data is not define
                                iv.NULL: Nothing
                                v.bigInt: big integer value
                                vi.string: sequence of characters
                                vii.Symbol: In symbol we got one symbol of more than one value.
                                            - symbols are unique.
                                            - it is used to create hidden or private properties.
                                            - it useful in large size application.
            2.Non-primitive/reference Datatype
                  - In reference datatypes there are type of datatypes which can hold multiple element in a single frame.
                  -There are 3 types of reference datatypes:-
                                i.Array
                                ii.














Operator in JS :-
--------------------.

 - operator are key feature to do some task or operate some task.
 - ex. A+B
 - in the above example A & B are the operands & "+" sign is our operator.

 in javascript, there are 5 types of operator are there....
   1. Arithmetic operator -> (+,-,*,/,%,**)
   2. assignment operator -> (=, +=, -=, *=, /=, %=, **=)
   3. compairsion operator -> ( ==, !==, ===, <, >, <=, >=)
   4. logical operator -> Logical and (&&), Logical OR (||), Logical NOT (!)
   5. Unary operator -> Increament (++), decrement (--)

Conditional statement ->
-------------------------.
 
 - to implement some condition in the code.
 - there are 3 types of conditional statement are there...
  
  1. if-condition:-
  - if condition is true then statement is true.
  - syntax :-
  if(condition){
    statement
  }

  2. if-else-condition :-
   - if condition is true then statement is true otherwise false.
   - syntax :-
   if(condition){
    statement
   }else{
    statement
   }
  3. if-elif condition :-
   - it's check the condition multiple times , where the condition is true, it returns the statement.
   - syntax :-
   if(condition){
    statement
   }else if(condition){
    statement
   }

****Practice task :-
    write a code which give grades to student according to their score...
    1. 90-100(A)
    2. 80-89(B)
    3. 70-79(C)
    4. 60-69(D)
    5. 50-59(E)
    6. 0-49(F- Fail)

 Loops in javascript :-
------------------------.
    - loops are used to execute a piece of code again & again.
    - there are 5 types of loops are there...

  1. for loop ->
    - Syntax :-
    for(initialization; condition; updation){
      statement
    }

  ex. we want to print "javascript" 5 times...

  for(let i=1; i<=5; i++){
    console.log(javascript)
  }
Working ->
   i=1 -> javascript
   i=2 -> javascript
   i=3 -> javascript
   i=4 -> javascript
   i=5 -> javascript
   
  2. While loop
  3. do-while loop
  4. for-in loop
  5. for-of loop











String in javascript:-
  -----------------------.
  - basicaly string is a sequence of character used to represent text.
  - create a string -> let str = "Web bocket".
  - we calculate the string length -> str.length property.
  - we calcualte the string index -> str[0], str[1], str[2] etc....

String literals :-
--------------------
- it's a way to have embedded expression in string.
- it's denoted by symbol

String inter polation:-
----------------------------
-to create a string by doing substitution of placeholder.
-EX:- String text ${expression} string text.

Escape symbol in string:-
---------------------------
1.\n = new line
2.\t = new tab

String methods:-
------------------
1. str.toUppercase()
2. str.toLowercase()
3. str.trim()
4. str.slice(start. (end-1))
5. str1.conact(str2)
6. str.replace(oldVal, newVal)
7. str.replaceAll(oldVal, newVal)
8. str.charAt(idx)

Array in Javascript:-
----------------------
-Array is a collection of items which are stored in a contineous memory location.
-EX: let arr=["iron man", "bat man", "spyder man"]
-Array index starts from "0".
-Indexing of array -> arr[0],arr[1],....

Looping over an array:-
------------------------
- loop -> iteration
- syntax -> 
          for(let i =0; i< arr.length(); i++){
            statement
          }

Methods of an array:-
----------------------
-push() -> add an element to the end of an array
-pop()  -> remove from the end of an array
-concat()  -> add two or more array/join multiple array
-toString()  ->convert array to string
-unshift()   -> add an element to the to the start of an array
-shift()  -> remove an element to the start of an array
-slice()   -> return a piece of the array
-splice()  -> change original array(add, remove,replace)

*****practice question:-
- for a given array with marks of students -> [78,90,54,32,98,25,70].
find the average marks of the students.
- for a given array with price of 5items -[789,543,590,432,489]


function in javascript:-
----------------------------
-it is ablock of code that perform specific task,can be invoked or called whenever we need.
-EX: (in-build function)
      1.console.log("hello")->in this code .log is a function.
      2."abc".toUpperCase()-> in this code .toUpperCase is a function.
      3.[1,2,3].push(4)->in this code .push() is a function.
-there are 2types of function in javascript.
1.Normal function
   . Type A function:-
          function creation:-
            function function_name(){
                  //do some task
            }
          function calling:-
             function_name()
   . Type B function:-
          function creation:-
             function function_name(parameter 1, parameter 2){
                              //do some task
               }
          function calling:-
             function_name(arg_1,arg_2)
-Normal function:- function sum(a,b){
                        return a+b
                     }
                    sum(2,3)
2.Arrow function
-it is a compact way of writing a function.
-It uses map() function to retrive the backend data,filter() function for filterise our data etc.
-function creation:-
   const function_name = (parameter_1,parameter_2)=>{
                 //to do some task
   }
-function calling:-
    function_name(arg_1 , arg_2)
-Ex: const sum=(a,b)=>{
    return a+b;
    }
    sum(2,3)

****practice question:-
1.create a function using the "function " keyword that takes a string as an argument and return the number of vowels in that string

Map method/function:-
-------------------------
-create a new array with result of some operetion. The value it's callback return are used to form a new array.Normally we create a new array by calling the function in every array element.
-map does not change the original array.
-it does not execute the function for empty array.
-syntax:- arr.map(callbackFunction(value,index.array))

Filter method/function in js:-
-------------------------------
-create a new array of element that gives true for a condition/filterization.
-EX:- all even array in the given digits.
            let newArr = arr.filter((val)=>{ 
                         return val % 2 === 0;
                         })

For each loop in array:-
--------------------------
-arr.forEach(callbackfunction)
-callbackFunction:- it is a function that passed as an argument of an another function.

Advance JS:-
--------------
1. DOM
2. Event & Event handling
3. Sync and Async code(promise, .then, .catch, async & await)
4. API handling

   * DOM(Document Object Model)::
      -when a webpage is loaded ,the browser create a document object model of that page.
      -The HTML dom model is constructed as a tree like structure.
      - windows -> document -> HTML -> Head ->meta tags and title
                                    -> body ->h1,h2,img etc...
      -why we used DOM in javascript:- 
           . javascript can change all the html element in the page.
           . javascript can create, delete or edit any HTML page directly through DOM.
           . Jvascript can also access styling directly.
      - WINDOW OBJECT:::-
            -the window object represents an open window in a browser.
            -it is a browser object & it automatically created by browser.
            -it is also a global object with lots of properties & methods.
      - DOM Manipulation::-
            1. Selecting with ID -> document.getElementaryById("myID")
            2. selecting with class -> document.getElementsByClassName("myClass")
            3. selecting with Tag -> document.getElementsByTagName("p")
            4. Query selector -> - document.querySelector("id/class/tag")
                                 - document.querySelectorAll("id/class/tag")
            5. Attributes -> - getAttribute(attr) -> to get the attribute value
                             - setAttribute(attr,value) -> to set the attribute value
            6. Insert Element -> - node.append(ele) -> adds at the end of the node(inside)
                                 - node.prepend(ele) ->add at the start of the node (inside)
                                 - node.after(ele) -> adds after the node (outside)
                                 - node.before(ele) -> adds before the node(outside)
            7. Delete element -> - node.remove(ele) -> remove the node

Event in javascript :-
- The change in the state of an object is known as event.
- some famous event are....
  1. Mouse events(click, dblclick)
  2. keyboard event (keypress, keyUp, keyDown)
  3. form event (submit)
  4. print event...


Event Handling :-
- syntax :-

node.event = () =>{
  // handel here 
}

Event object :-
- it is a special object that has details about the event.
- all event handler hava access to the event objects properties & methods.
- syntax:-

node.event = (e) =>{
  //handel here 
}

- in methods you can get -> e.target, e.type etc.....

Practice task :-
Q. create a toggle button that changes the screen to dark mode when clicked & light mode when clicked again.

-------------------------------------------------------------------Date-07/july/26
online class/off

-------------------------------------------------------------------Date-08/july/26

Asyncronous :-
---------------.




ex.
console.log("one")
console.log("two")
setTimeout(() =>{
  console.log("three")
},4000) // 4000 ms = 4 s
console.log("four")
console.log("five")

out put -> one, two , four, five, three

Callback in Javascript :-
---------------------------.
- a callback function which passed as an argument of another function.

Callback hell :-
--------------.
- it is a nested callback stacked below one after another forming a pyramid structure.
- this style of programing becomes difficult to understand & manage.

Promise in javascript :-

- it is a solution of callback hell.
-Syntax :-
let promise = new promise((resolve,reject) => {
  // statement
})
- a javascript promise object can be ->>

1. pending -> the result is undefind
2. resolved -> the result is a value (fulfilled)
3. reject -> the result is an error 

- pro,ise.then ((res) => (......))
- promise.catch((err) =>{
  //statement
})
- promise.catch((err) =>{
  //statement
})

Async & Await inJS :-
- async function always return a promise.
- Syntax :-

async function myFunc(){
  //statement
}

Note :- await pauses the execution of its surrounding async function until the promise is settled.

API Handling / fetch API :-
- the fetch API provides an interface for fetching data.
- it uses Request & Response object.
- the Fetch() methods is used to fetch a data.
- Syntax :-
let demo = fetch(URL)



- json -> javascript objectbnotation

status code of node js :-
- 200 -> ok
- 201 -> created
- 202 -> accepted
- 300 -> multiple choice
- 302 -> found
- 400 -> bad request
- 402 -> payment required 
- 404 -> not found
- 406 -> noy accept
- 408 -> request timeout
- 500 -> internal server error
- 502 -> bad gateway
- 504 -> gateway timeeout



#   m e r n - s t a c k -  
 #   m e r n - s t a c k -  
 