console.log("Innan Blocket:");
console.log(stad); // undefined
// console.log(namn); //(ReferenceError)
// console.log(ålder); //(ReferenceError)
console.log("---------------------")

{
    let namn = "Pori";
    const ålder = 29;
    var stad = "Stockholm";
    
    console.log("Inuti blocket:");
    console.log(stad);  // Stockholm
    console.log(namn);  // Pori
    console.log(ålder); // 29
}

console.log("---------------------")
console.log("Utanför blocket:");
console.log(stad);  //var är inte block-scoped. Alltså det visas.
//console.log(namn); // Krashar (ReferenceError)
//console.log(ålder); // Krashar (ReferenceError)

//UPPGIFT 2
//Variabeln hoistas alltså lyfts upp till toppen av sitt scope. 
//Detta innebär att man kan referera till den innan den deklareras utan att koden krasHchar, men värdet blir då undefined.
//var är antingen global-scoped eller function-scoped. Det ignorerar block-scope ({}). 
//Detta är anledningen till varför man inte använder så mycket var längre.
//Både let och const är block-scoped. Dem existerar enbart inom det närmaste blocket {}.
//Före blocket
//Här testar jag om variablerna existerar i det yttre scopet innan koden inuti blocket har körts.
//stad (var) utskriften blir undefined.
//Min reflektion är då att var har hoistats till toppen av scopet, så koden kraschar inte, 
//men den har inte hunnit tilldelas något värde än.
//namn (let) och ålder (const). Koden kraschar med ReferenceError eftersom dem är utanför scopet, därmed är de ogiltiga.


//Inuti blocket
//Inuti blocket har alla variabler deklarerats och tilldelats värden, så de är fullt tillgängliga.

//Efter blocket
//Här testar jag vilka variabler som "läcker ut" från blocket till det yttre scopet.
//stad (var) utskriften blir Stockholm. varför?
//var inte är block-scoped, vilket betyder att. Deklarationen i blocket ändrade det yttre scopet, och variabeln finns kvar.
//namn (let) & ålder (const): Koden kraschar med ReferenceError.
//let och const är block-scoped och förstördes när koden lämnade blocket. De är inte tillgängliga i det yttre scopet.

//Slutsats: Detta experiment visar tydligt att let och const är de säkrare valen i modern JavaScript
//Eftersom de förhindrar att variabler oavsiktligt läcker ut eller överskuggar variabler i det yttre scopet.

//UPPGIFT 3


console.log("'3' == 3 >", '3' == 3);  //Javascript försöker konvertera datatyperna vilket går alltså true.
console.log("'3' === 3 >", '3' === 3);// Här jämför vi med === datatyperna "int" samt "string", det är inte samma datatyp alltså false.


console.log("NaN === NaN >", NaN === NaN); // speciellt fall är alltid NaN === NaN = false    
console.log("null == undefined >", null == undefined); //Dessa två värden är två sidor av samma mynt alltså true
console.log("null === undefined >", null === undefined); // återigen tre st === jämför olika datatyper så false


let result = undefined ? "Truthy" : "Falsy"; //Jag var tvungen att googla denna. jag fick fram att eftersom undefined är ett Falsy-värde, hoppar JavaScript över den första delen Truthy och väljer det logiskt falska alternativet.
console.log("undefined är:", result); //här skriver JS helt enkelt ut det slutgiltiga värdet som lagrades i result, vilket är strängen "Falsy"



//Uppgift 4
let namn = "Globala Namnet Pori";
console.log("Innan blocket", namn);

const greet = function(namee) {
    console.log("Inuti funktionen", namn);
    return "Hej " + namee;
};
console.log(greet("Pori"));   

console.log("Efter blocket", namn); 



/*
Reflektion Uppgift 4: Funktioner och Scope

1. Skillnaden mellan funktionsskapande och val av variant

   a) Funktionsdeklaration (function greet(...) { ... })
    Hoistas: Hela funktionen lyfts upp till toppen av scopet.
    Kan anropas var som helst i scopet (före eller efter deklarationen).
      
   b) Funktionsuttryck (const greet = function(...) { ... })
    Hoistas inte. Endast variabeln ('greet') hoistas.
    Måste deklareras innan den anropas.
      
   c) Arrowfunktion (const greet = (name) => { ... })
    Mycket likt funktionsuttryck gällande hoisting (måste deklareras före anrop).
    Har ett enklare syntax och binder inte 'this' på samma sätt som traditionella funktioner.
      
   Jag valde Funktionsuttrycket (const greet = function(namee) { ... }). Detta var ett säkert val för mig 
   eftersom det tvingar programmeraren att deklarera funktionen innan den används, vilket minskar risken hoisting.

2. Reflektion över varifrån funktioner kan anropas (Hoisting)

   Man måste vara medveten om hoisting.
   Funktionsdeklarationer kan anropas både före och efter deras definition i koden.
   Funktionsuttryck och Arrowfunktioner måste deklareras (raden måste ha körts) innan de anropas. 
   Annars får man en 'ReferenceError' (eftersom det bara är variabelnamnet som hoistats, men inte funktionen i sig). 
   I min kod anropas 'greet' efter den är deklarerad, vilket är standard och säkert.

3. Vad som händer om variabeln/parametern 'name' ändras

   I min kod heter den globala variabeln 'namn' och parametern heter 'namee'.
   Om jag ändrar värdet på den lokala parametern 'namee' inuti funktionen, påverkas endast returvärdet. 
   Den globala variabeln 'namn' utanför funktionen förblir oförändrad.

4. Förklaring av skillnaden mellan Parameter, Variabel och Argument:

   Variabel: är en namngiven referens till ett minnesutrymme som används för att lagra ett värde.
   Parameter: är ett namngivet identiferare som listas i funktionsdefinitionen. Den fungerar som en platshållare för ett värde som funktionen förväntar sig att ta emot vid anrop.
   Argument: är det faktiska värdet eller uttrycket som skickas in till funktionen när funktionen anropas (exekveras)
*/