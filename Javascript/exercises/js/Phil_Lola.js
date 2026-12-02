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
;for(let i=0;i<people.length;i++)
{
	if(people[i]==noEntry[0] || people[i]==noEntry[1])
	{
		refused.textContent=refused.textContent.concat(" "+people[i]);
	}
	else
	{
		admitted.textContent=admitted.textContent(" "+people[i]);
	}
}
