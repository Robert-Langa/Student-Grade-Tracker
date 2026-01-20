let studentGrades = [];
const gradeElement = document.getElementById('grades');
const summaryElement = document.getElementById('summary');
const errorsElement = document.getElementById('errors');

function addGrade() {
    let nextGradeInput = document.getElementById('grade').value;
    let nextGrade = parseFloat(nextGradeInput);

    if (isNaN(nextGrade) || nextGrade < 0 || nextGrade > 100) {
        gradeElement.innerHTML = ``;
        summaryElement.innerHTML = ``;
        errorsElement.innerHTML = `<p>Please enter a valid grade between 0 and 100%</p>`;

    }

    else {
        studentGrades.push(nextGrade);
        gradeElement.innerHTML = `<p>Grades: ${studentGrades.join(', ')}%</p>`;
        errorsElement.innerHTML = ``;
        summaryElement.innerHTML = ``;
        document.getElementById('grade').value = '';
    }

}

function showSummary() {
    if (studentGrades.length === 0) {
        errorsElement.innerHTML = `<p>There are no grades to summarize, please enter grades.</p>`;
        summaryElement.innerHTML = ``;
    }

    else {
        let highestGrade = 0;
        let lowestGrade = studentGrades[0];
        let gradeSum = 0;
        for(let i = 0; i < studentGrades.length; i++){
            if (studentGrades[i] > highestGrade )  highestGrade = studentGrades[i];{
                console.log(highestGrade);
            }
        }

        for (let i = 1; i < studentGrades.length; i++){
            if (lowestGrade > studentGrades[i]  ) lowestGrade = studentGrades[i];{
                console.log(lowestGrade);
                }
        }

        for (let i = 0; i < studentGrades.length; i++) {
            gradeSum += studentGrades[i];
        }


        let averageGrade = gradeSum / studentGrades.length;
        errorsElement.innerHTML = ``;

        // Alternatives you showed us in class for in case the loops are not working
        // let highestGrade = Math.max(...studentGrades);
        // let lowestGrade = Math.min(...studentGrades);
        summaryElement.innerHTML = `<p>Average: ${averageGrade.toFixed(2)}%, Highest: ${highestGrade}%,Lowest: ${lowestGrade}%</p>`
    }


}

function removeGrade() {
    let gradeInput = prompt("What grade would you like to remove?");
    const gradeToRemove = parseFloat(gradeInput);

    if (isNaN(gradeToRemove)) {
        errorsElement.innerHTML = `<p>Please enter a valid grade between 0 and 100% that you would like to remove in the text box above</p>`;
        summaryElement.innerHTML = ``;
        return;
    }

    const index = studentGrades.indexOf(gradeToRemove);
    if (index !== -1) {
        studentGrades.splice(index, 1);
        gradeElement.innerHTML = studentGrades.length ? `<p>Grades: ${studentGrades.join(', ')}%</p>` : `<p>No grades available.</p>`;
        errorsElement.innerHTML = ``;
        summaryElement.innerHTML = `<p>The grade ${gradeToRemove} has been removed.</p>`;

    }

    else {
        errorsElement.innerHTML = `<p>The grade ${gradeToRemove} was not found try to remove grades that are present under grades tab.</p>`;
        summaryElement.innerHTML = ``;
    }

    document.getElementById('grade').value = '';
}


function updateGrade() {
    let gradeToUpdateInput = prompt("What grade would you like to update?");
    const gradeToUpdate = parseFloat(gradeToUpdateInput);

    if (isNaN(gradeToUpdate)) {
        errorsElement.innerHTML = `<p>Please enter a grade between 1 and 100% from the grades list.</p>`;
        return;
    }

    const index = studentGrades.indexOf(gradeToUpdate);
    if (index === -1) {
        errorsElement.innerHTML = `<p>The grade ${gradeToUpdate} was not found in the grades list please update grades that are in the grades list.</p>`;
        return;
    }

    let newGradeInput = prompt("What grade would you like to update it to?");
    const newGrade = parseFloat(newGradeInput);

    if (isNaN(newGrade) || newGrade < 0 || newGrade > 100) {
        errorsElement.innerHTML = `<p>Please enter a valid grade between 0 and 100% for the update.</p>`;
        return;
    }


    studentGrades[index] = newGrade;

    gradeElement.innerHTML = `<p>Grades: ${studentGrades.join(', ')}%</p>`;
    errorsElement.innerHTML = ``;
    summaryElement.innerHTML = `<p>The grade ${gradeToUpdate}% was changed to ${newGrade}%.</p>`;
}


