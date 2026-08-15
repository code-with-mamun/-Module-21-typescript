const sensei = ["kakashi","Minato","Jiraya","Tobiram"]
console.log(sensei);
const hasItem = sensei.includes("Jiraya")
console.log(hasItem);   

if (sensei.includes("Madara")){
    console.log("I am sure he is fighting");
} else {
    console.log("he is eliminated");
}

//concat
const anime =["Tobi","Pain","otsusuki"]
const adding = sensei.concat(anime)
console.log(adding);


//join
const gost = ["M","a","d","a","r","a"]
const joined = gost.join("") //here we can also others operation
console.log(joined);
console.log(adding.indexOf("Pain"));
