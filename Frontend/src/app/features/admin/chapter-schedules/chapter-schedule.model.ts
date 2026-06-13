export type ChapterScheduleAccent = 'teal' | 'blue' | 'purple' | 'orange' | 'green';

export type ChapterScheduleFilter = 'all' | 'visible' | 'hidden' | 'home' | 'sell' | 'duration';

export interface ChapterScheduleLookupOption {
  id: string;
  name: string;
}

export interface ChapterScheduleRow {
  id: string;
  isDuration: boolean;
  duration: number;
  chapterId: string | null;
  chapterName: string;
  title: string;
  detials: string;
  startDate: string;
  endDate: string;
  isVisible: boolean;
  publishFrom: string;
  publishTo: string;
  defaultPrice: number;
  defaultDiscount: number;
  priceAfterDiscount: number;
  displayOrder: number;
  showInHome: boolean;
  changeAffectsTheStudents: boolean;
  isSell: boolean;
  accent: ChapterScheduleAccent;
}

export type ChapterScheduleForm = Pick<
  ChapterScheduleRow,
  | 'isDuration'
  | 'duration'
  | 'chapterId'
  | 'title'
  | 'detials'
  | 'startDate'
  | 'endDate'
  | 'isVisible'
  | 'publishFrom'
  | 'publishTo'
  | 'defaultPrice'
  | 'defaultDiscount'
  | 'priceAfterDiscount'
  | 'displayOrder'
  | 'showInHome'
  | 'changeAffectsTheStudents'
  | 'isSell'
>;
