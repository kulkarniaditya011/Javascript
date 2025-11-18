let prices=[35,50,74,42,88,100]
let discountedPrices= prices.map(p=> p*0.9);
let filter= discountedPrices.filter(dp=> dp<50);
console.log(filter);
