// a function that groups words in an array according to the length of the words and returns an object
function groupByLength(words){
    
    if(!Array.isArray(words) || words.length === 0){
        return {};
    }
    const group = {};
    for(const word of words){
        //getting the length of each word in the array
        const wordLength = word.length;
        //checking the word length, if a word with the same word length of a word we check is found we skip it, else we create it.
        if(!group[wordLength]){
                const matches = [];
                    for(const eachWod of words){
                if(eachWod.length === wordLength){
                    matches.push(eachWod);
                }
            }
            group[wordLength] = matches; 
        }   
    }
    return group;
}
console.log(groupByLength(["cat", "dog", "apple", "pear", "banana", "ant"]));