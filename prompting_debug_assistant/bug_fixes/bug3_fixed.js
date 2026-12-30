function calculateAverage(scores) {
    if (scores.length === 0) {
        return 0;
    }
    let sum = 0;
    for (let i = 0; i < scores.length; i++) {
        sum += scores[i];
    }
    return sum / scores.length;
}

function displayReport(studentName, scores) {
    const avg = calculateAverage(scores);
    console.log(`Student: ${studentName}`);
    console.log(`Scores: ${scores.join(", ")}`);
    console.log(`Average Score: ${avg.toFixed(2)}`);
    if (avg >= 50) {
        console.log("Status: Passed");
    } else {
        console.log("Status: Failed");
    }
}

displayReport("Ali", [80, 90, 70, 40]);
