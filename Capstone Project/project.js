const readline = require("readline");

// ===== USER =====
class User {
  constructor(id, name) {
    this.id = id;
    this.name = name;
  }
}

// ===== ACCOUNT =====
class Account {
  #balance = 0;

  constructor(accountNumber, user) {
    this.accountNumber = accountNumber;
    this.user = user;
    this.transactions = [];
  }

  getBalance() {
    return this.#balance;
  }

  deposit(amount) {
    if (amount <= 0) throw new Error("Amount must be greater than 0");
    this.#balance += amount;
    this.transactions.push({ type: "DEPOSIT", amount });
  }

  withdraw(amount) {
    if (amount <= 0) throw new Error("Amount must be greater than 0");
    if (amount > this.#balance) throw new Error("Insufficient balance");
    this.#balance -= amount;
    this.transactions.push({ type: "WITHDRAW", amount });
  }

  addTransaction(type, amount) {
    this.transactions.push({ type, amount });
  }

  showTransactions() {
    console.log("\n====== TRANSACTION HISTORY ======");
    if (this.transactions.length === 0) {
      console.log("No transactions found.");
      return;
    }

    this.transactions.forEach((t, i) => {
      console.log(`${i + 1}. ${t.type} | Amount: ${t.amount}`);
    });
  }
}

// ===== SERVICE =====
class WalletService {
  transfer(from, to, amount) {
    from.withdraw(amount);
    to.deposit(amount);

    from.addTransaction("TRANSFER OUT", amount);
    to.addTransaction("TRANSFER IN", amount);
  }
}

// ===== BANK SYSTEM =====
class BankSystem {
  constructor() {
    this.accounts = new Map();
  }

  createAccount(accountNumber, name) {
    if (this.accounts.has(accountNumber)) {
      console.log("❌ Account already exists");
      return;
    }

    const user = new User(accountNumber, name);
    const account = new Account(accountNumber, user);

    this.accounts.set(accountNumber, account);

    console.log("✅ Account created successfully");
  }

  getAccount(accNo) {
    return this.accounts.get(accNo);
  }

  showAllAccounts() {
    console.log("\n====== ALL ACCOUNTS ======");
    this.accounts.forEach(acc => {
      console.log(`Account: ${acc.accountNumber} | Name: ${acc.user.name}`);
    });
  }
}

// ===== APP =====
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const bank = new BankSystem();
const wallet = new WalletService();

// ===== MENU =====
function showMenu() {
  console.log(`
====================================
        🏦 SIMPLE BANK SYSTEM
====================================
1. Create Account
2. Deposit Money
3. Withdraw Money
4. Transfer Money
5. Check Balance
6. View Transactions
7. View All Accounts
0. Exit
====================================
`);
}

function start() {
  showMenu();

  rl.question("Select an option: ", choice => {
    switch (choice) {

      case "1":
        rl.question("Enter Account Number: ", acc => {
          rl.question("Enter Name: ", name => {
            bank.createAccount(acc, name);
            start();
          });
        });
        break;

      case "2":
        rl.question("Enter Account Number: ", acc => {
          const account = bank.getAccount(acc);
          if (!account) return console.log("❌ Account not found"), start();

          rl.question("Enter Amount: ", amt => {
            try {
              account.deposit(Number(amt));
              console.log("✅ Deposit successful");
            } catch (e) {
              console.log("❌", e.message);
            }
            start();
          });
        });
        break;

      case "3":
        rl.question("Enter Account Number: ", acc => {
          const account = bank.getAccount(acc);
          if (!account) return console.log("❌ Account not found"), start();

          rl.question("Enter Amount: ", amt => {
            try {
              account.withdraw(Number(amt));
              console.log("✅ Withdrawal successful");
            } catch (e) {
              console.log("❌", e.message);
            }
            start();
          });
        });
        break;

      case "4":
        rl.question("From Account: ", from => {
          rl.question("To Account: ", to => {
            const acc1 = bank.getAccount(from);
            const acc2 = bank.getAccount(to);

            if (!acc1 || !acc2) {
              console.log("❌ Invalid accounts");
              return start();
            }

            rl.question("Enter Amount: ", amt => {
              try {
                wallet.transfer(acc1, acc2, Number(amt));
                console.log("✅ Transfer successful");
              } catch (e) {
                console.log("❌", e.message);
              }
              start();
            });
          });
        });
        break;

      case "5":
        rl.question("Enter Account Number: ", acc => {
          const account = bank.getAccount(acc);
          if (!account) return console.log("❌ Account not found"), start();

          console.log(`💰 Balance: ${account.getBalance()}`);
          start();
        });
        break;

      case "6":
        rl.question("Enter Account Number: ", acc => {
          const account = bank.getAccount(acc);
          if (!account) return console.log("❌ Account not found"), start();

          account.showTransactions();
          start();
        });
        break;

      case "7":
        bank.showAllAccounts();
        start();
        break;

      case "0":
        console.log("👋 Thank you for using our bank system");
        rl.close();
        break;

      default:
        console.log("❌ Invalid option");
        start();
    }
  });
}

// START
console.log("Welcome to the Bank System");
start();