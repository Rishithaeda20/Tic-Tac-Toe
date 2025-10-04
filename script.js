const btns=document.querySelectorAll(".box");
const newbtn=document.querySelector(".new");
const reset=document.querySelector(".reset");
const msghidd=document.querySelector(".msg");
const note=document.querySelector("#msg1");
let texto=true;
let count=0;
let wincode=[[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]];
let disablebox=()=>{
    for(let btn of btns){
        btn.disabled=true;
    }
};
let enablebox=()=>{
    for(let btn of btns){
        btn.disabled=false;
        btn.innerText="";
    }
};
let showwin=(winner)=>{
    note.innerText=`Congratulations,Winner is ${winner}`;
    msghidd.classList.remove("hide");
    disablebox();
};
btns.forEach(btn=>{
btn.addEventListener("click",()=>{
    count++;
if(texto){
    console.log('clicked o');
    btn.innerText="O";
    btn.style.color="red";
    texto=false;
}
else{
    console.log('clicked x');
    btn.innerText="X";
    btn.style.color="blue";
    texto=true;
}
btn.disabled=true;
if(count<9){
checkwin();}
else{
    note.innerText=`Draw`;
    msghidd.classList.remove("hide");
}
});
});
const checkwin=()=>{
    for(let pat of wincode){
        let n1=btns[pat[0]].innerText;
        let n2=btns[pat[1]].innerText;
        let n3=btns[pat[2]].innerText;
        if(n1!=""&&n2!=""&&n3!=""){
        if(n1===n2&&n2===n3){
            showwin(n1);
        }}
    }
}
let resetbtn=()=>{
    enablebox();
    msghidd.classList.add("hide");
};
reset.addEventListener("click",resetbtn);
newbtn.addEventListener("click",resetbtn);