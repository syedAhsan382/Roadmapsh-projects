function getLetterGrade(score) {
    if(score >= 80) {
        return "A";
    }
    else if(score >= 70) {
        return "B";
    }
    else if(score >= 60) {
        return "C";
    }
    else if(score >= 50) {
        return "D"
    }
    else {
        return "F";
    }
    
}

function hasPassed(score) {
    if(score >= 50) {
        return true;
    } else {
        return false;
    }   

}

function getFeedback(grade) {
    if(grade >= 80) {
        return "Excellent Work";
    }
    else if(grade >= 70) {
        return "Good Word";
    }
    else if(grade >= 60) {
        return "Need more Hardwork";
    }
    else if(grade >= 50) {
        return "You passed";
    }
    else {
        return "Keep Practicing";
    }
}

function createGradeReport(name, score) {
    const grade = getLetterGrade(score);

    return {
        name, 
        score, 
        grade,
        passed: hasPassed(score),
        feedback: getFeedback(score),
    } ;
}

console.log(createGradeReport('Ava', 90));
console.log(createGradeReport('Ali', 70));
console.log(createGradeReport('Ahsan', 92));