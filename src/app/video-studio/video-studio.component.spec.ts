import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { IGX_BANNER_DIRECTIVES, IgxButtonDirective, IgxIconComponent, IgxBadgeComponent, IGX_CARD_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES, IgxSwitchComponent, IGX_CHIPS_DIRECTIVES, IGX_LINEAR_PROGRESS_BAR_DIRECTIVES, IGX_DIALOG_DIRECTIVES, IgxSnackbarComponent } from 'igniteui-angular';
import { VideoStudioComponent } from './video-studio.component';

describe('VideoStudioComponent', () => {
  let component: VideoStudioComponent;
  let fixture: ComponentFixture<VideoStudioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VideoStudioComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, RouterTestingModule, HttpClientTestingModule, IGX_BANNER_DIRECTIVES, IgxButtonDirective, IgxIconComponent, IgxBadgeComponent, IGX_CARD_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES, IgxSwitchComponent, IGX_CHIPS_DIRECTIVES, IGX_LINEAR_PROGRESS_BAR_DIRECTIVES, IGX_DIALOG_DIRECTIVES, IgxSnackbarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VideoStudioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
