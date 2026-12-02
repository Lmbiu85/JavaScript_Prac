//the most akward posible way to grasp this challenge
function traceSplice(arr1, arr2, index){
    const arrCopy = arr2.slice(); //making a copy of arr2 so that any changes does not affect arr2.
    for(let i = 0; i < arr1.length; i++){
        const targetIndex = index + i;
        console.log(`.....Inserting ${arr1[i]} at index ${targetIndex}....`)
        for(let j = arrCopy.length; j > targetIndex; j--){
            arrCopy[j] = arrCopy[j - 1];
            console.log(`----j = ${j}: shifted left item right into`, [...arrCopy]);
        }
        arrCopy[targetIndex] = arr1[i];
        console.log(`___Placed ${arr1[i]} into `, [...arrCopy])
    }
    return arrCopy;
}
console.log(traceSplice([1, 2], ["a", "b"], 1));