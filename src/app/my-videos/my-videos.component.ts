import { ChangeDetectorRef, Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IGX_CARD_DIRECTIVES, IGX_CHIPS_DIRECTIVES, IGX_DIALOG_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES, IGX_SLIDER_DIRECTIVES, IgxAvatarComponent, IgxBadgeComponent, IgxButtonDirective, IgxIconButtonDirective, IgxIconComponent, IgxSnackbarComponent, IgxSwitchComponent } from 'igniteui-angular';
import { Subject, takeUntil } from 'rxjs';
import { VideoProjectsType } from '../models/video-project-records/video-projects-type';
import { VideoProjectRecordsService } from '../services/video-project-records.service';

@Component({
  selector: 'app-my-videos',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_SELECT_DIRECTIVES, IGX_SLIDER_DIRECTIVES, IGX_DIALOG_DIRECTIVES, IGX_CHIPS_DIRECTIVES, IGX_CARD_DIRECTIVES, IgxIconButtonDirective, IgxBadgeComponent, IgxButtonDirective, IgxIconComponent, IgxAvatarComponent, IgxSwitchComponent, IgxSnackbarComponent, FormsModule, RouterLink],
  templateUrl: './my-videos.component.html',
  styleUrls: ['./my-videos.component.scss']
})
export class MyVideosComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  private changeDetectorRef: ChangeDetectorRef = inject(ChangeDetectorRef);
  public voiceoverVolumePercent = 80;
  public musicVolumePercent = 40;
  public isAudioDuckingActive = true;
  public value?: string;
  public value1 = '1';
  public value2 = 'Cinematic close-up of neural interface with neon blue reflections and anamorphic lens flares, 30fps steadycam.';
  public value3 = '1';
  public value4 = '2';
  public value5 = '2';
  public checked = true;
  public videoProjectRecordsVideoProjects: VideoProjectsType[] = [];

  constructor(
    public videoProjectRecordsService: VideoProjectRecordsService,
  ) {}


  ngOnInit() {
    this.videoProjectRecordsService.getVideoProjects().pipe(takeUntil(this.destroy$)).subscribe(
      data => {
        this.videoProjectRecordsVideoProjects = data;
        this.changeDetectorRef.markForCheck();
      }
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  public clickResetMix(): void {
    this.voiceoverVolumePercent = parseFloat('80');
    this.musicVolumePercent = parseFloat('40');
    this.isAudioDuckingActive = true;
  }
}
