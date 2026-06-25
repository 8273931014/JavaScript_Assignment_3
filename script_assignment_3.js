// Q1. Count Characters
// You are given a string S, and your task is to return an array B(having a size of 2), where B[0] contains the count of
// character A (uppercase) in string S and B[1] contains the count of character D (uppercase) in string S.
// Note: You have to complete countCharacters function. No need to take any input.

//     let s = "AAAAAAbaDDd";
//     let countA=0;
//     let countD=0;
//     for(let i=0; i<s.length; i++){
//     if(s[i]=='A'){
//         countA++;
//     } else if(s[i]=='D'){
//         countD++;
//     }
// }
// console.log(countA, countD);

// Q2. Count the Heads
// Tina is given a string S which contains the first letter of all the student names in her class. She got a curiosity to check how
// many people have their names starting from the same alphabet. So given a string S, she decided to write a code that finds
// out the count of characters that occur more than once in the string.
// Note: You have to complete Count Head function. No need to take any input.

    // let S = "prepbytes"
    // let obj = {};
    // for(let ch of s){
    //     obj[ch] = (obj[ch] || 0)+1;
    // }
    // let result = " ";

    // let keys = Object.keys(obj).sort();

    // for(let key of keys){
    //     if(obj[key]>1){
    //         result += key + obj[key];
    //     }
    // }
    // console.log(result);

// Q3. Count the Vowels
// You are given a string S containing both uppercase and lowercase letters. You need to find out the number of vowels in the
// given string.
// Note: You have to complete Count_Vowel function. No need to take any input.


    // let SS = "prepbytes";
    // let count=0;
    // for(let i = 0; i<SS.length;i++){
    //     if((SS[i]=='a' || SS[i]=='e' || SS[i]=='i' || SS[i]=='o' || SS[i]=='u') || 
    //         (SS[i]=='A'  || SS[i]=='E' || SS[i]=='I' || SS[i]=='O' || SS[i]=='U')){
    //             count++;
    //         }
    //     }
    //  console.log(count);
    

// Q4. Concatenate the Strings
// You are given two strings S1 and S2 (containing both uppercase and lowercase letters), You need to retrun a string which is the
// concatenation of both the given strings.
// Note: You have to complete Concatenate_Strings function. No need to take any input.

    // let str1 = "prep";
    // let str2 = "bytes";
    // console.log(str1+str2);

// Q5. Find Length
// You are given a string S, and your task is to return the length of the string S.
// Note: You have to solve it without using length method. You have to complete findLength function. No need to take any input

    // let str = "CeDqe"
    // let count = 0;
    // while(str[count]!==undefined){
    //     count++;
    // }
    // console.log(count);

// Q6. Find the Winner
// You are given a string S consisting of two letters A and D,where each character represent the winner of N games played between Aditya
// and Danish, where letter A represents the win of Aditya and letter D represents the win of Danish. You need to find out the that which
// player wins the maximum number of games or there is a draw between them.
// Note: You have to complete Game_Winner function. No need to take any input.

    // let a  = "AAAAAAAADDDDDDAAADDDDD"
    // let countA=0;
    // let countD=0;
    // for(let i=0; i<a.length;i++){
    //     if(a[i]=='A'){
    //         countA++;
    //     } else if(a[i]=='D'){
    //         countD++;
    //     }
    // }
    // console.log(countA,countD);
    //     if(countA<countD){
    //         console.log("Danish");
    //     } else if(countA>countD){
    //         console.log("Aditiya");
    //     } else{
    //         console.log("Draw");
    //     }

// Q7. Join Strings
// You are given two strings S and P, and your task is to concatenate them and return the concatenated string.
// Note: You have to complete joinStrings function. No need to take any input.

    // let S = "PrepBytes"
    // let P = "Technologies"
    // let w = S+P;
    // console.log(w);

// Q8. Plaindrome Check
// You are given a string S, Your task is to check wether the given string is a Palindrome or not.
// A Palindrome is a string, which turnout same when read in reverse direction. Example: "naman" is a Palindrome. String can contain
// both upppercase lowercase letters.
// Note: You have to complete Plain_Check function. No need to take any input.

    // let n = "naman"
    // let l = 0;
    // let r = n.length-1;
    // while(l<r){
    //     if(n[l]!=n[r]){
    //         console.log("false");
    //         break;
    //     } else{
    //         console.log("true");
    //     }
    //     l++;
    //     r--;
    // }

// Q9. Reverse the String
// You are given a string S, Your task is to Reverse the string. String can contain both upppercase lowercase letters. Note: You have to
// complete Reverse_String function. No need to take any input.

    // let arr = "I am Mehul Bansal";
    // let str = arr.split("");
    // let l = 0;
    // let r = str.length-1;
    // while(l<r){
    //     temp=str[r];
    //     str[r]=str[l];
    //     str[l]=temp;

    //     l++;
    //     r--;
    // }
    // console.log(str.join(""));

// Q10. Match the Strings
// You are given two strings S1 and S2, Your task is to print YES if both strings are same else print NO.
// Note: You have to complete String_Match function. No need to take any input.

    // let str1 = "Prepbytes"
    // let str2 = "Prepbytes"
    // if(str1.length != str2.length){
    //     console.log("NO");
    // } else{
    //     let same = true;

    //     for(let i = 0; i<=str1.length; i++){
    //         if(str1[i]!= str2[i]){
    //             same = false;
    //             break;
    //         }
    //     }
    //     console.log(same ? "YES" : "NO");
    // }
  
// Q11. String Replace
// You are given a string S, along with a pattern string and a text string. You need to repalce the pattern string in S to the text string.
// Note: You have to complete Replace function. No need to take any input.

//     let S = "Hi, I am You You";
//     let pattern = "You";
//     let text = "Prepbytes";

// console.log(S.replace(pattern, text));

// Q12. Split the String
// You are given a string S, Your task is to split the string with respect to spaces.
// Note: You have to complete Split_the_String function. No need to take any input.

    // let s = "Hello"
    // console.log(s.split(""));

// Q13. Count the Vowels and Consonants
// You are given a string S containing both uppercase and lowercase letters. You need to find out the number of vowels and the number of
// consonants in the given string.
// Note: You have to complete Count_Vowels function and Count_Consonants function. No need to take any in

    // let s = "Prepbytes"

    // let countV = 0;
    // let countC = 0;
    // for(let i = 0; i<s.length;i++){
    //     if("aeiouAEIOU".includes(s[i])){
    //         countV++;
            
    //     }else{ 
    //         countC++;
    //     }

    // }
    // console.log(countV, countC);