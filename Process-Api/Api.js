async function getUsers(){
    try{
        const data= await fetch("https://jsonplaceholder.typicode.com/users");
        if(!data.ok){
            throw new Error(`HTTP error! status: ${data.status}`);
        }
        const users = await data.json();
        return users;
    } catch (error) {
        console.error("Error fetching users:", error);
    }
}

function processUsers(users){
    return users.forEach(user => { console.log(user.email);
    });
}

let users= await getUsers();
processUsers(users);

//implementing search feature
function searchByName(users, name){
    return users.filter(user=> user.name.toLowerCase().includes(name.toLowerCase()));
}
let search=searchByName(users, "Leanne");
console.log("Search Results:", search);