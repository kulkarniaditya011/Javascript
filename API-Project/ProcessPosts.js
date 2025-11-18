async function getPosts(){
    try{
        const data = await fetch("https://jsonplaceholder.typicode.com/posts")
        if(!data.ok){
            throw new Error(`HTTP error! status: ${data.status}`);
        }
        const posts = await data.json();
        return posts;
    } catch (error) {
        console.error("Error fetching posts:", error);
    }
}

function processPosts(posts){
    return posts.slice(0,5).forEach(post => {
        console.log(JSON.stringify({post}));
    });
}
let posts= await getPosts();
processPosts(posts)
