export function capitalize(str){
    if(str.length === 0) return str;
    return str.toUpperCase();
}

export function reverseString(str){
    return str.split('').reverse().join('');
}