const calculateExpense = () => {
  const income = document.getElementById("income").value;
  const incomeNumber = Number(income);
  
  const rent = document.getElementById("rent").value;
  const rentNumber = parseFloat(rent)
  const food = document.getElementById("food").value;
  const foodNumber = parseFloat(food)
  const clothes = document.getElementById("clothes").value;
  const clothNumber = parseFloat(clothes);
  console.log(clothNumber);
  // const clothes = document.querySelectorAll("clothes").value;

  if (
    incomeNumber < 0 ||
    incomeNumber == "" ||
    foodNumber < 0 ||
    foodNumber == "" ||
    rentNumber < 0 ||
    rentNumber == "" ||
    clothNumber < 0 ||
    clothNumber == ""
  ) {
    alert("Inputs must be positive numbers");
    return;
  }
  // calculate expense
  const expense =
    foodNumber + rentNumber + clothNumber;

  // calculate balance
  const balance = incomeNumber - expense;
  //   validate income
  if (expense > incomeNumber) {
    alert("Expenses cannot be more than income");
  } else {
    // view total expense and balance
    document.getElementById("total-expense").innerText = expense;
    document.getElementById("balance").innerText = balance;
  }
 };

const calculateSavings = () => {
  // calculate saving amount
  const savePercentage = document.getElementById("save").value;
//   Validate saving percentage value
console.log('saving btn clicked');
const savePercentageNumber = parseFloat(savePercentage)
console.log(savePercentageNumber);
  if (savePercentageNumber < 0) {
    alert("Provide positive saving value");
  }
  const balance = document.getElementById('balance').innerText;
  const balanceNumber = parseFloat(balance);
  console.log(balanceNumber);
  const savingAmount = savePercentageNumber * balanceNumber / 100 ;
  console.log(savingAmount);

  // calculate remaining balance
  // const balance = document.getElementById("balance").innerText;
  const remainingBalance = balanceNumber - savingAmount;

  //   validate saving amount
  if (savingAmount > balance) {
    alert("SavingAmount is greater than balance");
  } else {
    // view saving amount and remaining balance
    document.getElementById("saving-amount").innerText = savingAmount;
    document.getElementById("remaining-balance").innerText = remainingBalance;
  }
};
