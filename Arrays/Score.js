let LeaderBoard=[
    {name:"Alice", score:88},
    {name:"Bob", score:48},
    {name:"Charlie", score:72},
    {name:"David", score:95},
    {name:"Eve", score:67}
];
LeaderBoard.sort((a,b)=> b.score-a.score)
let top=LeaderBoard.splice(0,3);
console.log(top);
