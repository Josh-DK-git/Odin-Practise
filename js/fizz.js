let output= document.querySelectorAll("p")[1];
let btn= document.querySelector("button");
let input1=0;

btn.addEventListener("click",()=>
{
	let input= document.querySelector("input").valueAsNumber;
	console.log(input);
	if(typeof input=="number")
	{
		console.log(input);
		for(let i=0;i<input;i++)
		{
			console.log(i);
			let swi=false;
			if(i%3==0 && i%5!=0)
			{
				output.textContent=output.textContent.concat("Fizz ");			
				swi=true;
			}
			else if(i%5!=0)
			{
				output.textContent=output.textContent.concat(i.toString()+" ");
				
			}
			else if(i%5==0 && i%3!=0)
			{
				output.textContent=output.textContent.concat("Buzz ");
				swi=true;
			}
			if(i%5==0 && i%3==0 && swi!=true)
			{
				output.textContent=output.textContent.concat("FizzBuzz ");
			}
		}
	}	
	else
	{
		output.textContent="Please enter a number";
	}
});



