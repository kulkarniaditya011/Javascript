let btn= document.getElementById('btn')
btn.addEventListener('click', ()=>{
    btn.textContent="Button Clicked!"
});

let downKey=document.getElementById('input');
downKey.addEventListener('keydown', (event)=>{
    console.log("Key pressed: "+ event.key);
    
});

let div=document.getElementById('div');
div.addEventListener('mouseover',()=>{
    div.style.backgroundColor="lightblue";
})

let list=document.getElementById('lists');
list.addEventListener('click', (event)=>{
    console.log("You Clicked on: "+event.target.textContent);
    
})

let dateDiv=document.getElementById('Date div').innerHTML="Date: "+ Date();