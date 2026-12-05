export interface GenerationJobsType {
  id?: string;
  prompt?: string;
  mode?: string;
  style?: string;
  aspectRatio?: string;
  durationSeconds?: number;
  creditsCost?: number;
  currentStage?: string;
  progressPercentage?: number;
  previewImageUrl?: string;
  createdAt?: Date;
}
