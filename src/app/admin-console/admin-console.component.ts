import { ChangeDetectorRef, Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_BANNER_DIRECTIVES, IGX_BUTTON_GROUP_DIRECTIVES, IGX_CARD_DIRECTIVES, IGX_CHIPS_DIRECTIVES, IGX_DIALOG_DIRECTIVES, IGX_GRID_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES, IgxAvatarComponent, IgxBadgeComponent, IgxButtonDirective, IgxIconComponent, IgxSnackbarComponent, IgxSwitchComponent } from 'igniteui-angular';
import { ApexAxisChartSeries, ApexChart, ApexDataLabels, ApexLegend, ApexMarkers, ApexTheme, ApexTitleSubtitle, ApexXAxis, ApexYAxis, ChartComponent } from 'ng-apexcharts';
import { Subject, takeUntil } from 'rxjs';
import { ProvidersType } from '../models/provider-integration-1/providers-type';
import { ProvidersTypeProviderIntegration } from '../models/provider-integration/providers-type-provider-integration';
import { UsersType } from '../models/user-account-data-source/users-type';
import { ProviderIntegration1Service } from '../services/provider-integration-1.service';
import { ProviderIntegrationService } from '../services/provider-integration.service';
import { UserAccountDataSourceService } from '../services/user-account-data-source.service';

@Component({
  selector: 'app-admin-console',
  imports: [IGX_BUTTON_GROUP_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_BANNER_DIRECTIVES, IGX_SELECT_DIRECTIVES, IGX_DIALOG_DIRECTIVES, IGX_CHIPS_DIRECTIVES, IGX_CARD_DIRECTIVES, IGX_GRID_DIRECTIVES, IgxBadgeComponent, IgxButtonDirective, IgxIconComponent, IgxAvatarComponent, IgxSwitchComponent, IgxSnackbarComponent, ChartComponent, FormsModule],
  templateUrl: './admin-console.component.html',
  styleUrls: ['./admin-console.component.scss']
})
export class AdminConsoleComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  private changeDetectorRef: ChangeDetectorRef = inject(ChangeDetectorRef);

  private _providers: ProvidersTypeProviderIntegration[] = [];
  public get providers(): ProvidersTypeProviderIntegration[] {
    return this._providers;
  }
  public set providers(value: ProvidersTypeProviderIntegration[]) {
    this._providers = value;
    this.series = this.getSeries();
  }
  public series: ApexAxisChartSeries = this.getSeries();
  public colors: string[] = [
    '#a881fc',
    '#38bdf8',
    '#60a5fa',
    '#34d399',
    '#fbbf24'
  ];
  public chart: ApexChart = {
    type: 'bar',
    background: 'var(--ig-surface-500)',
    zoom: {
      enabled: false
    },
    toolbar: {
      show: false
    },
    fontFamily: 'var(--ig-font-family)',
    height: '100%'
  };
  public title: ApexTitleSubtitle = {
    text: 'AI Generation Latency (ms) & Reliability (%)'
  };
  public xaxis: ApexXAxis = {
    title: {
      text: 'AI Video Generation Provider'
    }
  };
  public yaxis: ApexYAxis = {
    title: {
      text: 'Benchmark Score'
    }
  };
  public theme: ApexTheme = {
    mode: 'dark'
  };
  public legend: ApexLegend = {
    show: true
  };
  public markers: ApexMarkers = {
    size: 6
  };
  public dataLabels: ApexDataLabels = {
    enabled: false
  };
  public value?: string;
  public value1?: string;
  public value2 = 0;
  public value3?: string;
  public value4?: string;
  public value5?: string;
  public value6 = 16;
  public checked = true;
  public providerIntegration1Providers: ProvidersType[] = [];
  public userAccountDataSourceUsers: UsersType[] = [];

  constructor(
    public providerIntegrationService: ProviderIntegrationService,
    public providerIntegration1Service: ProviderIntegration1Service,
    public userAccountDataSourceService: UserAccountDataSourceService,
  ) {}


  ngOnInit() {
    this.providerIntegrationService.getProviders().pipe(takeUntil(this.destroy$)).subscribe(
      data => {
        this.providers = data;
        this.changeDetectorRef.markForCheck();
      }
    );
    this.providerIntegration1Service.getProviders().pipe(takeUntil(this.destroy$)).subscribe(
      data => {
        this.providerIntegration1Providers = data;
        this.changeDetectorRef.markForCheck();
      }
    );
    this.userAccountDataSourceService.getUsers().pipe(takeUntil(this.destroy$)).subscribe(
      data => {
        this.userAccountDataSourceUsers = data;
        this.changeDetectorRef.markForCheck();
      }
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private getSeries(): ApexAxisChartSeries {
    return [
      {
        name: 'latencyMs',
        data: this.providers,
        parsing: {
          x: 'providerName',
          y: [
            'latencyMs'
          ]
        }
      },
      {
        name: 'successRate',
        data: this.providers,
        parsing: {
          x: 'providerName',
          y: [
            'successRate'
          ]
        }
      }
    ];
  }

  public stringToNumber(value: string): number {
    return parseFloat(value);
  }
}
