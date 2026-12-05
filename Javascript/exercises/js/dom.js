/*
<p>Hey I'm red!</p>
    <h3>I'm a blue h3!</h3>
    <div style="background-color:pink;border:1px solid black;">
		<h1>Im in a div</h1>
		<p>ME TOO!</p>
    </div>
    	
    </div>
*/
console.log("testing");
let p1a=document.createElement("p");
p1a.textContent="Hey I'm red!";

let h3a=document.createElement("h3");
h3a.textContent="I'm a blue h3!";

let div1a=document.createElement("div");
div1a.setAttribute("style","background-color:pink;border:1px solid black;");

let h1a=document.createElement("h1");
h1a.textContent="Im in a div";

let p1b=document.createElement("p");
p1b.textContent="ME TOO!";

div1a.append(h1a);
div1a.append(p1b);

let btn1= document.querySelector("button");
btn1.setAttribute("style","width:100%;height:100vh; font-size:100px; background-color:none; border:none;")
btn1.textContent="Click me bro!!!";
btn1.addEventListener("click",(e)=>
{
	document.body.append(p1a);
	document.body.append(h3a);
	document.body.append(div1a);
	e.target.style.cursor="none";
	console.log(e);
});




