// src/app/bank.ts
export interface Transaction {
  date: string;
  description: string;
  type: number;
  amount: number;
  balance: string;
}

export const BANK_TRANSACTIONS: Transaction[] = [
  { date: "2019-12-03", description: "HACKERBANK INC. DES:CCD+ ID: 33375894749", type: 0, amount: 1985.4, balance: "$12,234.45" },
  { date: "2019-12-02", description: "AMAZON.COM AMZN.COM/BILL", type: 1, amount: 45.99, balance: "$10,249.05" },
  { date: "2019-12-03", description: "STARBUCKS STORE 1234", type: 1, amount: 5.75, balance: "$12,228.70" },
  { date: "2019-12-01", description: "SALARY CREDIT", type: 0, amount: 3000, balance: "$10,295.04" },
  { date: "2019-11-30", description: "UBER TRIP HELP.UBER.COM", type: 1, amount: 22.5, balance: "$7,295.04" },
  { date: "2019-12-03", description: "WALMART SUPERCENTER", type: 1, amount: 125.3, balance: "$12,103.40" }
];