import { ChangeDetectorRef, Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IGX_BANNER_DIRECTIVES, IGX_CARD_DIRECTIVES, IGX_CHIPS_DIRECTIVES, IGX_CIRCULAR_PROGRESS_BAR_DIRECTIVES, IGX_DIALOG_DIRECTIVES, IGX_GRID_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES, IGX_SLIDER_DIRECTIVES, IgxBadgeComponent, IgxButtonDirective, IgxIconComponent, IgxRadioComponent, IgxRadioGroupDirective, IgxSnackbarComponent } from 'igniteui-angular';
import { Subject, takeUntil } from 'rxjs';
import { CreditTransactionsType } from '../models/credit-transaction-audit/credit-transactions-type';
import { CreditTransactionAuditService } from '../services/credit-transaction-audit.service';

@Component({
  selector: 'app-plans-credits',
  imports: [IGX_CIRCULAR_PROGRESS_BAR_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_BANNER_DIRECTIVES, IGX_SLIDER_DIRECTIVES, IGX_SELECT_DIRECTIVES, IGX_DIALOG_DIRECTIVES, IGX_CHIPS_DIRECTIVES, IGX_CARD_DIRECTIVES, IGX_GRID_DIRECTIVES, IgxRadioGroupDirective, IgxButtonDirective, IgxIconComponent, IgxBadgeComponent, IgxRadioComponent, IgxSnackbarComponent, FormsModule, RouterLink],
  templateUrl: './plans-credits.component.html',
  styleUrls: ['./plans-credits.component.scss']
})
export class PlansCreditsComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  private changeDetectorRef: ChangeDetectorRef = inject(ChangeDetectorRef);
  public calculatorResolutionTier = '1080p Full HD';
  public calculatorTargetSeconds = 60;
  public value = 'Pro Top-Up: 3,200 Credits (₹299)';
  public value1 = 'UPI Instant (Google Pay, PhonePe, Paytm)';
  public creditTransactionAuditCreditTransactions: CreditTransactionsType[] = [];

  constructor(
    public creditTransactionAuditService: CreditTransactionAuditService,
  ) {}


  ngOnInit() {
    this.creditTransactionAuditService.getCreditTransactions().pipe(takeUntil(this.destroy$)).subscribe(
      data => {
        this.creditTransactionAuditCreditTransactions = data;
        this.changeDetectorRef.markForCheck();
      }
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  public clickSetStandard60sButton(): void {
    this.calculatorTargetSeconds = parseFloat('60');
    this.calculatorResolutionTier = '1080p Full HD';
  }
}
