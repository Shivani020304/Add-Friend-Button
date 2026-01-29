let istatus = document.querySelector('h2');
let btn = document.getElementById('add');
//let remove = document.getElementById('remove');

let check=0;
btn.addEventListener("click",function(){
    if(check===0){
    istatus.textContent="Friends";
    istatus.style.color="green";
    btn.innerHTML="Remove Friend";
    btn.style.backgroundColor="gray";
    check=1;

    }else{
        istatus.textContent="Stranger";
    istatus.style.color="red";
    btn.innerHTML="Add Friend"
    btn.style.backgroundColor="#cf6cae"
    check=0;
    }
})





// remove.addEventListener("click",function(){
//     istatus.textContent="Stranger";
//     istatus.style.color="Red";
// })