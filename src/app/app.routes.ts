import { Routes } from '@angular/router';

import { NotFound } from './error-routing/not-found/not-found';
import { UncaughtError } from './error-routing/error/uncaught-error';
import { VideoStudioComponent } from './video-studio/video-studio.component';
import { MyVideosComponent } from './my-videos/my-videos.component';
import { PlansCreditsComponent } from './plans-credits/plans-credits.component';
import { AdminConsoleComponent } from './admin-console/admin-console.component';

export const routes: Routes = [
  { path: '', redirectTo: 'video-studio', pathMatch: 'full' },
  { path: 'error', component: UncaughtError },
  { path: 'video-studio', component: VideoStudioComponent, data: { text: 'Video-Studio' } },
  { path: 'my-videos', component: MyVideosComponent, data: { text: 'My-Videos' } },
  { path: 'plans-credits', component: PlansCreditsComponent, data: { text: 'Plans-Credits' } },
  { path: 'admin-console', component: AdminConsoleComponent, data: { text: 'Admin-Console' } },
  { path: '**', component: NotFound } // must always be last
];
