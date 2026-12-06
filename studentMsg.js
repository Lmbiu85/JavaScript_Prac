function getAverage(array){
    if(array.length === 0){
        return 0;
    }
    let sum = 0;
    for(const num of array){
        sum += num;
    }
    return sum / array.length;
}
function getGrade(score){
  if(score < 0){
    return 0;
  }else if(score === 100){
    return "A+";
  }else if(score >= 90 && score <= 99){
    return "A";
  }else if(score >= 80 && score <= 89){
    return "B";
  }else if(score >= 70 && score <= 79){
    return "C";
  }else if(score >= 60 && score <= 69){
    return "D";
  }else if(score >= 0 && score <= 59){
    return "F";
  }
}
function hasPassingGrade(score){
  if(getGrade(score) === "A"){
    return true;
  }else if(getGrade(score) === "F"){
    return false;
  }else{
    return true;
  }
}
function studentMsg(arrScore, studentScore){
  const average = getAverage(arrScore);
  const grade = getGrade(studentScore);
  if(grade === "F"){
    return `Class average: ${average}. Your grade: ${grade}. You failed the course.`;
  }else{
    return `Class average: ${average}. Your grade: ${grade}. You passed the course.`;
  }
}
console.log(studentMsg([92, 88, 12, 77, 57, 100, 67, 38, 97, 89], 37));
console.log(
  studentMsg([56, 23, 89, 42, 75, 11, 68, 34, 91, 19], 100)
);