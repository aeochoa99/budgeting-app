const formatCurrency = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    })

function calculateBudget(income) {
    let fiftyPercent = Math.round((income * .50) * 100) / 100;
    let thirtyPercent = Math.round((income * .30) * 100) / 100;
    let twentyPercent = Math.round((income * .20) * 100) / 100;
    
    if (fiftyPercent + thirtyPercent + twentyPercent > income) {
        thirtyPercent-= .01;
    }
    
    return [parseFloat(fiftyPercent), 
            parseFloat(thirtyPercent), 
            parseFloat(twentyPercent)];
}

function getInput() {
    const incomeInput = Number(document.querySelector('input').value);
    return incomeInput;
}

function displayBudget(budget) {
    const needs = document.querySelector('#needs');
    needs.textContent = formatCurrency.format(budget[0]);

    const wants = document.querySelector('#wants');
    wants.textContent = formatCurrency.format(budget[1]);

    const savings = document.querySelector('#savings');
    savings.textContent = formatCurrency.format(budget[2]);
}

const calculateButton = document.querySelector('button');
calculateButton.addEventListener('click', () => {
    const incomeInput = getInput();

    displayBudget(calculateBudget(incomeInput));
})