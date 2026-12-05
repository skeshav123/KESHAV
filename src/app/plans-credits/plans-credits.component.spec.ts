import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { IgxButtonDirective, IgxIconComponent, IGX_CARD_DIRECTIVES, IGX_CHIPS_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IgxBadgeComponent, IGX_CIRCULAR_PROGRESS_BAR_DIRECTIVES, IGX_BANNER_DIRECTIVES, IGX_SLIDER_DIRECTIVES, IGX_SELECT_DIRECTIVES, IGX_GRID_DIRECTIVES, IGX_DIALOG_DIRECTIVES, IgxRadioComponent, IgxRadioGroupDirective, IgxSnackbarComponent } from 'igniteui-angular';
import { PlansCreditsComponent } from './plans-credits.component';

describe('PlansCreditsComponent', () => {
  let component: PlansCreditsComponent;
  let fixture: ComponentFixture<PlansCreditsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlansCreditsComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, RouterTestingModule, HttpClientTestingModule, IgxButtonDirective, IgxIconComponent, IGX_CARD_DIRECTIVES, IGX_CHIPS_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IgxBadgeComponent, IGX_CIRCULAR_PROGRESS_BAR_DIRECTIVES, IGX_BANNER_DIRECTIVES, IGX_SLIDER_DIRECTIVES, IGX_SELECT_DIRECTIVES, IGX_GRID_DIRECTIVES, IGX_DIALOG_DIRECTIVES, IgxRadioComponent, IgxRadioGroupDirective, IgxSnackbarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlansCreditsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
