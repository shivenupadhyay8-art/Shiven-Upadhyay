const name=document.querySelector(".name");
const age=document.querySelector(".age");
const country=document.querySelector(".country");
const button=document.querySelector(".btn");
button.addEventListener("click",hello);

const res=document.querySelector(".result");


function  hello(){
  const p1=document.createElement("p");
  p1.textContent=name.value;
  const p2=document.createElement("p");
  p2.textContent=age.value;
  const p3=document.createElement("p");
  p3.textContent=country.value;



  res.appendChild(p1);
  res.appendChild(p2);
  res.appendChild(p3);

}


