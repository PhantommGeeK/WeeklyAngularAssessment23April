import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BANK_TRANSACTIONS, Transaction } from '../bank';

@Component({
  selector: 'app-record-table',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './record-table.component.html',
  styleUrls: ['./record-table.component.css']
})
export class RecordTableComponent implements OnInit {
  transactions: Transaction[] = [];
  displayedTransactions: Transaction[] = [];
  selectedDate: string = '';

  ngOnInit(): void {
    this.transactions = this.getTransactions();
    this.displayedTransactions = [...this.transactions];
  }

  getTransactions(): Transaction[] {
    return BANK_TRANSACTIONS;
  }

  filterByDate(): void {
    if (!this.selectedDate) { return; }
    this.displayedTransactions = this.transactions.filter(t => t.date === this.selectedDate);
  }

  sortByAmount(): void {
    this.displayedTransactions = [...this.displayedTransactions].sort((a, b) => a.amount - b.amount);
  }
}