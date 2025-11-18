const scores = [32, 45, 91, 67, 89];

function findMax(arr, target){
    const start=0;
    const end=arr.length - 1;
    const mid= Math.floor((start + end) / 2);
    if(arr[mid] === target){
        return mid;
    }
    else if(arr[mid] < target){
        return findMax(arr.slice(mid + 1, end + 1), target);
    }
    else{       
        return findMax(arr.slice(start, mid - 1), target);
    }   
}

let result= findMax(scores, 91);
//console.log(result);
const apples= {name: "Apple"};
const oranges= {name: "Orange"};
const bananas= {name: "Banana"};

const fruits= new Map();
fruits.set(apples, 500);
fruits.set(oranges, 300);
fruits.set(bananas, 200);

console.log(fruits);
