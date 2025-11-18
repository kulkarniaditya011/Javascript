async function fetchData(){
    try{
        let data= await fetch(`https://jsonplaceholder.typicode.com/users/qwerty`)
        if(!data.ok){
            throw new Error(`HTTP error! status: ${data.status}`);
        }
          let response= await data.json();
          console.log(`name: ${response.name}, email: ${response.email}`);
          
    }catch(error){
        console.error('Error fetching data:', error);
    }
}
fetchData();