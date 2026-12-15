/*

Haan, aapka concept 90% bilkul sahi hai! Bas ek chhota sa correction yeh hai ki dono hi Union Types hain 
(kyunki dono mein | pipe symbol use hua hai), farq sirf is baat ka hai ki aap union ke andar general types daal rahe hain ya exact values.

1. ID ko Union Type kyun kehte hain?

• Broad / General Types. Yahan aap string | number likh rahe hain, jo broad categories hain (yani koi bhi text ya koi bhi number).
• Sirf primitives hi nahi: Union type mein aap objects ya interfaces bhi daal sakte hain (jaise User | Admin), 
  tab bhi woh ek general Union Type hi kehlata hai.

2. Status ko Literal Union Type kyun kehte hain?

• "Literal" ka matlab hota hai "exact value". Jab aap string na likhkar seedha "success" likhte hain, toh TypeScript mein "success" 
   khud ek type ban jaata hai—jise String Literal Type kehte hain.
• Jab aap aise 2 ya zyada exact values ko | se jodte hain ("success" | "error" | "loading"), toh usse Literal Union Type kehte hain.
• Yeh sirf strings tak limited nahi hai; aap Number Literals bhi bana sakte hain (jaise type DiceRoll = 1 | 2 | 3 | 4 | 5 | 6;).

Ek Line Mein Summary

• string | number (Union): Koi bhi string ya koi bhi number chalega.
• "success" | "error" (Literal Union): Sirf yahi exact fixed values chalengi, aur kuch nahi.

*/
