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
    if (!this.selectedDate) {
      this.displayedTransactions = [];
      return;
    }

    const normalizedDate = this.normalizeDateInput(this.selectedDate);
    if (!normalizedDate) {
      this.displayedTransactions = [];
      return;
    }

    this.displayedTransactions = this.transactions.filter(t => t.date === normalizedDate);
  }

  private normalizeDateInput(input: string): string | null {
    const trimmedInput = input.trim();
    const slashDateMatch = trimmedInput.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (slashDateMatch) {
      const day = Number(slashDateMatch[1]);
      const month = Number(slashDateMatch[2]);
      const year = Number(slashDateMatch[3]);
      const parsed = new Date(year, month - 1, day);

      const isValidDate =
        parsed.getFullYear() === year &&
        parsed.getMonth() === month - 1 &&
        parsed.getDate() === day;

      if (!isValidDate) {
        return null;
      }

      const monthText = String(month).padStart(2, '0');
      const dayText = String(day).padStart(2, '0');
      return `${year}-${monthText}-${dayText}`;
    }
    if (/^\d{4}-\d{2}-\d{2}$/.test(trimmedInput)) {
      return trimmedInput;
    }

    return null;
  }

  sortByAmount(): void {
    this.displayedTransactions = [...this.displayedTransactions].sort((a, b) => {
      const amountA = typeof a.amount === 'number' ? a.amount : parseFloat(a.amount.replace(/[^0-9.-]+/g, ''));
      const amountB = typeof b.amount === 'number' ? b.amount : parseFloat(b.amount.replace(/[^0-9.-]+/g, ''));
      return amountA - amountB;
    } );
  }
}