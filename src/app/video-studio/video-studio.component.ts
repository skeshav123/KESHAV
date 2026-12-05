import { ChangeDetectorRef, Component, CUSTOM_ELEMENTS_SCHEMA, inject, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IGX_BANNER_DIRECTIVES, IGX_CARD_DIRECTIVES, IGX_CHIPS_DIRECTIVES, IGX_DIALOG_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_LINEAR_PROGRESS_BAR_DIRECTIVES, IGX_SELECT_DIRECTIVES, IgxBadgeComponent, IgxButtonDirective, IgxIconComponent, IgxSnackbarComponent, IgxSwitchComponent } from 'igniteui-angular';
import { IgcGridLite } from 'igniteui-grid-lite';
import { defineComponents } from 'igniteui-webcomponents';
import { Subject, takeUntil } from 'rxjs';
import { GenerationJobsType } from '../models/generation-job/generation-jobs-type';
import { GenerationJobService } from '../services/generation-job.service';

defineComponents(IgcGridLite);

@Component({
  selector: 'app-video-studio',
  imports: [IGX_LINEAR_PROGRESS_BAR_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_BANNER_DIRECTIVES, IGX_SELECT_DIRECTIVES, IGX_DIALOG_DIRECTIVES, IGX_CHIPS_DIRECTIVES, IGX_CARD_DIRECTIVES, IgxButtonDirective, IgxIconComponent, IgxBadgeComponent, IgxSwitchComponent, IgxSnackbarComponent, RouterLink, FormsModule],
  templateUrl: './video-studio.component.html',
  styleUrls: ['./video-studio.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class VideoStudioComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  private changeDetectorRef: ChangeDetectorRef = inject(ChangeDetectorRef);
  public generationPrompt?: string;
  public targetAspectRatio = '16:9 Landscape';
  public generationMode = 'Text to Video';
  public enableSubtitles = false;
  public visualStyle = 'Cinematic';
  public selectedDuration = '30 Seconds';
  public value = 'Female Voice (English)';
  public value1 = '1080p Full HD';
  public value2 = 'Camera dollies backward revealing futuristic glass towers with violet haze.';
  public value3 = 'Dolly Zoom';
  public generationJobGenerationJobs: GenerationJobsType[] = [];

  constructor(
    public generationJobService: GenerationJobService,
  ) {}


  ngOnInit() {
    this.generationJobService.getGenerationJobs().pipe(takeUntil(this.destroy$)).subscribe(
      data => {
        this.generationJobGenerationJobs = data;
        this.changeDetectorRef.markForCheck();
      }
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  public clickResetConfig(): void {
    this.generationMode = 'Text to Video';
    this.selectedDuration = '30 Seconds';
    this.visualStyle = 'Cinematic';
    this.targetAspectRatio = '16:9 Landscape';
    this.enableSubtitles = true;
  }
}
