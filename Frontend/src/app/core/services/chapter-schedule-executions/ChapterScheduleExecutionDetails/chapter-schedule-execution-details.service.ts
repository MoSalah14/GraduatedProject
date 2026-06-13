import { Injectable } from '@angular/core';

import { ChapterScheduleExecutionApiItem } from '../../../models/chapter-schedule-execution.model';
import { BaseService } from '../../base.service';

export interface ChapterScheduleExecutionDetailsResponse {
  success: boolean;
  data?: ChapterScheduleExecutionApiItem;
  message?: string;
  errors?: unknown;
}

@Injectable({
  providedIn: 'root'
})
export class ChapterScheduleExecutionDetailsService extends BaseService {
  async getChapterScheduleExecutionById(id: string): Promise<ChapterScheduleExecutionDetailsResponse> {
    return this.get<ChapterScheduleExecutionDetailsResponse>(`ChapterScheduleExecutions/${id}`);
  }
}
