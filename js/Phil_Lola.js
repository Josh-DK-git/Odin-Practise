console.log("Testing");
const people = [
  "Chris",
  "Anne",
  "Colin",
  "Terri",
  "Phil",
  "Lola",
  "Sam",
  "Kay",
  "Bruce",
];

let admitted= document.querySelector(".admitted");
const refused= document.querySelector(".refused");

let listEnter=new Array();
let noEntry=["Phil","Lola"];
//this could be changed to a user input, right now its just static data
console.log(admitted.textContent);
let storeAdmitted=new Array();
let storeRefused=new Array();
let cA=0;
let cR=0;

let completeA=new String();
let completeR=new String();

for(let i=0;i<people.length;i++)
{
	console.log(people[i]);
	if(people[i]!=noEntry[0] &&  people[i]!=noEntry[1])
	{
		storeAdmitted[cA]=people[i];
		cA++;
	}
	else
	{
		storeRefused[cR]=people[i];
		cR++;
	}
}

for(let i=0;i<cA;i++)
{
	if(i!=cA-1)
	{
		completeA=completeA.concat(storeAdmitted[i]+", ");
	}
	else
	{
		completeA=completeA.concat(storeAdmitted[i]+".");
	}
}
for(let i=0;i<cR;i++)
{
	if(i!=cR-1)
	{
		completeR=completeR.concat(storeRefused[i]+", ");
	}
	else
	{
		completeR=completeR.concat(storeRefused[i]+".");
	}
}

admitted.textContent=admitted.textContent.concat(" "+completeA);
refused.textContent=refused.textContent.concat(" "+completeR);

