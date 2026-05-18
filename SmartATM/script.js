let balance = 1000;
let transactionHistory = [];
const MAX_HISTORY = 10; // threshold before trimming oldest record

function atmTransaction(transactionType, amount) {
  if (transactionType === "Withdrawal") {
    if (amount > 0 && amount <= balance) {
      balance -= amount;
      transactionHistory.push(`Withdrawal: $${amount}`);
    } else {
      console.log("Invalid withdrawal.");
    }

  } else if (transactionType === "Deposit") {
    if (amount > 0) {
      balance += amount;
      transactionHistory.push(`Deposit: $${amount}`);
    } else {
      console.log("Invalid deposit amount.");
    }

  } else if (transactionType === "Undo") {
    const lastTx = transactionHistory.pop(); // remove last entry
    if (lastTx) {
      // Revert balance based on what was undone
      if (lastTx.startsWith("Withdrawal")) {
        const amt = parseFloat(lastTx.split("$")[1]);
        balance += amt;
      } else if (lastTx.startsWith("Deposit")) {
        const amt = parseFloat(lastTx.split("$")[1]);
        balance -= amt;
      }
      console.log(`Undone: ${lastTx}`);
    } else {
      console.log("Nothing to undo.");
    }

  } else if (transactionType === "Fee") {
    balance -= 10;
    transactionHistory.unshift("Maintenance Fee: $10"); // add to front
  }

  // Trim oldest record if history too long
  if (transactionHistory.length > MAX_HISTORY) {
    transactionHistory.shift(); // remove first item
  }

  console.log(`Balance: $${balance}`);
  console.log("History:", transactionHistory);
}