// With that in mind, write functions that accomplish the following:
// Take an array of numbers and return the sum.
// let arrayNum = [1, 2, 3, 4, 5];
// function sumNum(arr){
//     let tempsum=0;
//     for(let i=0;i<arr.length;i++){
//         tempsum+=arr[i];
//     }
//     return(tempsum);

// }
// let sum=sumNum(arrayNum);
// console.log("Sum of all the numbers in the array is:",sum);

// Take an array of numbers and return the average.

// function avgNum(arr) {
//     let tempsum = 0;
//     for (let i = 0; i < arr.length; i++) {
//         tempsum += arr[i];
//     }
//     return (tempsum/arr.length);

// }
// let avg = avgNum(arrayNum);
// console.log("Avg of all the numbers in the array is:", avg);
// Take an array of strings and return the longest string.
// let longStr = ["Hello", "Hello world! i am Nidhi","Hello World"]
// function longest(str){
//     let tempComp="";
//     for(let i=0;i<str.length;i++){
//         if(tempComp.length<str[i].length){
//             tempComp = str[i];
//         }

//     }
//     return(tempComp);
// }
// let mylongstring=longest(longStr);
// console.log("Longest string in the array is :",mylongstring);

// Take an array of strings, and a number and return an array of the strings that are longer than the given number.
// For example, stringsLongerThan(['say', 'hello', 'in', 'the', 'morning'], 3); would return ["hello", "morning"].
// let longStr = ["Hello", "Hello world! i am Nidhi", "Hello World"]
// function longest(str,num) {
//     let tempComp = [];
//     for (let i = 0; i < str.length; i++) {
//         if (str[i].length>num) {
//             tempComp.push(str[i]);
//         }

//     }
//     return (tempComp);
// }
// let number=6;
// let mylongstring = longest(longStr,number);
// console.log(`String longer than length ${number} is : ${mylongstring}`);


// Take a number, n, and print every number between 1 and n without using loops.Use recursion.

// let num = 5;
// function printNum(nos) {
//     if (nos != 0) {        
//         console.log(nos);
//         nos = nos - 1;
//         printNum(nos);
//     }
// }
// printNum(num);

// Use callback functions alongside Array methods to accomplish the following:
// Sort the array by age.
// Filter the array to remove entries with an age greater than 50.
// Map the array to change the “occupation” key to “job” and increment every age by 1.
// Use the reduce method to calculate the sum of the ages.
// Then use the result to calculate the average age.

let arr = [{ id: "42", name: "Bruce", occupation: "Knight", age: "41" },
{ id: "48", name: "Barry", occupation: "Runner", age: "25" },
{ id: "57", name: "Bob", occupation: "Fry Cook", age: "19" },
{ id: "63", name: "Blaine", occupation: "Quiz Master", age: "58" },
{ id: "7", name: "Bilbo", occupation: "None", age: "111" }]
//main function
function sortAge(testArr) {
    ageArr = [];
    sortedarr = [];
    newtestarr = [];
    // grabbing the ages 
    for (let i = 0; i < testArr.length; i++) {
        ageArr.push(testArr[i].age);
    }
    // sort first the ages
    sortedarr = ageArrSort(ageArr);
    // now sort the parent array accoring to age array
    newtestarr=sortarray(testArr, sortedarr);
    
    console.log(newtestarr);

}
// sorting ages
function ageArrSort(ageArr) {
    let ageremove = [];
    temp = false;
    for (let i = 0; i < ageArr.length; i++) {
        for (let j = 0; j < ageArr.length; j++) {
            if (ageArr[i] - ageArr[j] > 0) {
                ageremove = ageArr.splice(i, 1);
                ageArr.splice(j, 0, ageremove[0]);
                ageremove = [];
            }
        }


    }
    ageArr.reverse();
    return (ageArr);
}
// sorting the array
function sortarray(testArr, sortedarr) {
    for (let i = 0; i < testArr.length; i++) {
        for (j = 0; j < testArr.length; j++) {
            if (sortedarr[i] == testArr[j].age) {
                newtestarr.push(testArr[j]);
            }

        }
    }
    return(newtestarr);
}

sortAge(arr);