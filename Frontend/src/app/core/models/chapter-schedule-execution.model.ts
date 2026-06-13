export interface ChapterScheduleExecutionApiItem {
  id?: string;
  Id?: string;
  isDuration?: boolean;
  IsDuration?: boolean;
  duration?: number | string;
  Duration?: number | string;
  chapterId?: string | null;
  ChapterId?: string | null;
  title?: string;
  Title?: string;
  detials?: string | null;
  Detials?: string | null;
  details?: string | null;
  Details?: string | null;
  startDate?: string | Date;
  StartDate?: string | Date;
  endDate?: string | Date;
  EndDate?: string | Date;
  isVisible?: boolean;
  IsVisible?: boolean;
  publishFrom?: string | Date;
  PublishFrom?: string | Date;
  publishTo?: string | Date;
  PublishTo?: string | Date;
  defaultPrice?: number | string;
  DefaultPrice?: number | string;
  defaultDiscount?: number | string;
  DefaultDiscount?: number | string;
  priceAfterDiscount?: number | string;
  PriceAfterDiscount?: number | string;
  displayOrder?: number | string;
  DisplayOrder?: number | string;
  showInHome?: boolean;
  ShowInHome?: boolean;
  changeAffectsTheStudents?: boolean;
  ChangeAffectsTheStudents?: boolean;
  isSell?: boolean;
  IsSell?: boolean;
  chapter?: ChapterScheduleExecutionChapterApiItem | string | null;
  Chapter?: ChapterScheduleExecutionChapterApiItem | string | null;
  chapterName?: string | null;
  ChapterName?: string | null;
  chapterTitle?: string | null;
  ChapterTitle?: string | null;
}

export interface ChapterScheduleExecutionChapterApiItem {
  id?: string;
  Id?: string;
  title?: string;
  Title?: string;
  name?: string;
  Name?: string;
  displayOrder?: number | string;
  DisplayOrder?: number | string;
}
