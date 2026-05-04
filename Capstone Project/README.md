# bank-system
SIMPLE BANK SYSTEM

PROJECT OVERVIEW

This project is a simple banking system built using pure JavaScript.
It allows users to perform basic banking operations such as account creation, deposits, withdrawals, transfers, and viewing transaction history.

The system is menu-driven and runs in the terminal.

---

SYSTEM DESIGN

The system is built using Object-Oriented Programming (OOP) principles and includes the following classes:

* User → stores user information
* Account → handles balance and transactions
* WalletService → manages money transfers
* BankSystem → manages all accounts

Each class has a clear responsibility, making the system easy to maintain and extend.

---

DATA STRUCTURES USED

* MAP

  * Used to store accounts
  * Provides fast lookup (O(1))

* ARRAY

  * Used to store transaction history
  * Maintains order of transactions

* SET

  * Used to ensure unique account numbers

---

ALGORITHMS IMPLEMENTED

LINEAR SEARCH

Used to find accounts manually.

* Time Complexity: O(n)

---
SORTING(BUILT-IN SORT)

Used to sort accounts by balance.

* Time Complexity: O(n log n)

ERROR HANDLING

The system uses defensive programming to handle:

* Invalid input (negative amounts)
* Insufficient balance
* Duplicate account creation
* Invalid account numbers



CONCLUSION

This project demonstrates the application of OOP principles, data structures, and algorithms in building a simple and maintainable banking system.
