function pyramid(str, int, bool){
    const shape = [];
    for(let i = 0; i < int; i++){
        const spaceCount = int - i - 1;
        const charCount = 2 * i + 1;
        let spaces = "";
        for(let s = 0; s < spaceCount; s++){
            spaces += " ";
        }
        let char = "";
        for(let c = 0; c < charCount; c++){
            char += str;
        }
        shape.push(spaces + char);
    }
    let body = "";
    if(bool){
        for(let r = shape.length - 1; r >= 0; r--){
            if(r < shape.length - 1){
                body += "\n";
            }
            body += shape[r];
        }
    }
    else{
        for(let r = 0; r < shape.length; r++){
            if(r > 0){
                body += "\n";
            }
            body += shape[r];
        }
    }
    return "\n" + body + "\n";
}
console.log(pyramid("*", 3, true));
console.log(pyramid("p", 5, true));
console.log("the reverse order");
console.log(pyramid("p", 5, false));