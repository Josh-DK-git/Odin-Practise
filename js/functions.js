
let btns=document.querySelectorAll("button");
let p=document.querySelectorAll("p");

let addNum=(ten,svn)=>ten+svn;
let multiply=(a,b)=>a*b;
let clicked=false;

function capitilize(input)
{
	let temp=input;
	let firstL=input.charAt(0);
	input=input.slice(1);
	input=input.toLowerCase();
	let output=temp+" has been changed to "+firstL.toUpperCase().concat(input);
	return output;
}

function lastLetter(p1,click,p2)
{
	let len=p1.textContent.length;
	let lastL=p1.textContent.slice(len-1);
	if(!clicked)
	{
		p2.textContent=p2.textContent.concat(lastL);
	}
	else
	{
		let lenP=p2.textContent.length;
		p2.textContent=p2.textContent.slice(0,lenP-1);
		p2.textContent=p2.textContent.concat(lastL);
	}
}


btns[0].addEventListener("click",()=>
{
	p[0].textContent=addNum(10,7);	
	
});

btns[1].addEventListener("click",()=>
{
	p[1].textContent=multiply(3,2);	
	
});

btns[2].addEventListener("click",()=>
{
	
	let option=document.querySelector("select");
	p[4].textContent=capitilize(option.value);	
	console.log("Clicking");
	
});

btns[3].addEventListener("click",()=>
{
	lastLetter(p[5],clicked,p[6]);
	clicked=true;
});

console.log("Data");
