//we are creating a function that takesan array of fragments and returns a new array with all undefined elements removed, and logs a message starting with [COMPACTED] on the console when it removes any undefined elements
function compactFragments(array){
    const copy = structuredClone(array);//structuredClone() preserves empty slots (sparse holes) in arrays eg [{ id: 1 }, ,]
    const compacted = [];
    let hasInvalid = false;
    for(let i = 0; i < copy.length; i++){
        if(!(i in copy) || copy[i] === undefined){//If you had instead used JSON.parse(JSON.stringify([{ id: 1 }, ,])), JSON would turn the empty slot into null ([{ "id": 1 }, null]), changing the data type of that slot
            hasInvalid = true;
            continue;
        }
        compacted.push(copy[i]);
    }
    if(hasInvalid){
        console.log("[COMPACTED] removed undefined or empty slots.");
    }
    return compacted;
}
const compactedShuffledFragments = compactFragments(shuffledFragments)