const arr= [1,2,3,4];

let double=arr.map(n=> n*2);

//console.log(double); 

const nums=[-4,-2,-6,0,3, 6, 8, 11, 14, 17, 20];
let even=nums.filter(n=> n%2===0);

//console.log(even);

let sum=nums.reduce((accumulator, currValue)=> accumulator+currValue,0);
//console.log(sum);

let find =nums.find(n=> n>10);
//console.log(find);

let findPos=nums.some(n=> n>0);
console.log(findPos);
