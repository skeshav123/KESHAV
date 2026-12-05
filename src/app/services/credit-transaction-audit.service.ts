import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { CreditTransactionsType } from '../models/credit-transaction-audit/credit-transactions-type';
import { CreditTransactionAudit } from '../static-data/credit-transaction-audit';

@Injectable({
  providedIn: 'root'
})
export class CreditTransactionAuditService {
  public getCreditTransactions(): Observable<CreditTransactionsType[]> {
    return of(CreditTransactionAudit['CreditTransactionsType']);
  }
}
