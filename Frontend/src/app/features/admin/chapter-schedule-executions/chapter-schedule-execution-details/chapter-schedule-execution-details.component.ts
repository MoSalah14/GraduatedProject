import { CommonModule, Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { ChapterScheduleExecutionApiItem, ChapterScheduleExecutionChapterApiItem } from '../../../../core/models/chapter-schedule-execution.model';
import { BaseService } from '../../../../core/services/base.service';
import { ChapterScheduleExecutionDetailsService } from '../../../../core/services/chapter-schedule-executions/ChapterScheduleExecutionDetails/chapter-schedule-execution-details.service';

type ChapterScheduleExecutionTone = 'teal' | 'blue' | 'purple' | 'orange' | 'green' | 'danger';

interface ChapterScheduleExecutionBooleanField {
  label: string;
  value: boolean;
  hint: string;
  icon: string;
}

interface ChapterScheduleExecutionTimelineItem {
  label: string;
  value: string;
  icon: string;
  tone: ChapterScheduleExecutionTone;
}

interface ChapterScheduleExecutionDetailsModel {
  id: string;
  title: string;
  detials: string;
  isDuration: boolean;
  duration: number;
  chapterId: string;
  chapterName: string;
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
}

const EMPTY_CHAPTER_SCHEDULE_EXECUTION_DETAILS: ChapterScheduleExecutionDetailsModel = {
  id: '',
  title: 'جاري تحميل جدول تنفيذ الفصل',
  detials: '',
  isDuration: false,
  duration: 0,
  chapterId: '',
  chapterName: 'بدون فصل',
  startDate: '',
  endDate: '',
  isVisible: true,
  publishFrom: '',
  publishTo: '',
  defaultPrice: 0,
  defaultDiscount: 0,
  priceAfterDiscount: 0,
  displayOrder: 0,
  showInHome: true,
  changeAffectsTheStudents: true,
  isSell: true,
};

@Component({
  selector: 'app-chapter-schedule-execution-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './chapter-schedule-execution-details.component.html',
  styleUrl: './chapter-schedule-execution-details.component.scss'
})
export class ChapterScheduleExecutionDetailsComponent extends BaseService implements OnInit {
  chapterScheduleExecution: ChapterScheduleExecutionDetailsModel = EMPTY_CHAPTER_SCHEDULE_EXECUTION_DETAILS;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly location: Location,
    public readonly chapterScheduleExecutionDetailsService: ChapterScheduleExecutionDetailsService
  ) {
    super();
  }

  async ngOnInit(): Promise<void> {
    await this.loadChapterScheduleExecution();
  }

  async loadChapterScheduleExecution(): Promise<void> {
    const chapterScheduleExecutionId = this.route.snapshot.paramMap.get('id');

    if (!chapterScheduleExecutionId) {
      console.error('Chapter schedule execution id not found in route');
      return;
    }

    const response = await this.chapterScheduleExecutionDetailsService.getChapterScheduleExecutionById(
      chapterScheduleExecutionId
    );

    if (response.success && response.data) {
      this.chapterScheduleExecution = this.mapChapterScheduleExecutionApiToDetails(response.data);
      return;
    }

    this.chapterScheduleExecution = EMPTY_CHAPTER_SCHEDULE_EXECUTION_DETAILS;
    console.error(response.message || response.errors);
  }

  get booleanFields(): ChapterScheduleExecutionBooleanField[] {
    return [
      {
        label: 'مدة بالأيام',
        value: this.chapterScheduleExecution.isDuration,
        hint: 'تحديد ما إذا كان التنفيذ يعتمد على عدد أيام محدد',
        icon: 'bi-hourglass-split'
      },
      {
        label: 'ظاهر للطلاب',
        value: this.chapterScheduleExecution.isVisible,
        hint: 'إظهار جدول تنفيذ الفصل داخل المنصة',
        icon: 'bi-eye'
      },
      {
        label: 'الظهور في الرئيسية',
        value: this.chapterScheduleExecution.showInHome,
        hint: 'عرض التنفيذ ضمن عناصر الصفحة الرئيسية',
        icon: 'bi-house-heart'
      },
      {
        label: 'التغيير يؤثر على الطلاب',
        value: this.chapterScheduleExecution.changeAffectsTheStudents,
        hint: 'تطبيق أي تعديل جديد على الطلاب المرتبطين بالفعل',
        icon: 'bi-people'
      },
      {
        label: 'متاح للبيع',
        value: this.chapterScheduleExecution.isSell,
        hint: 'السماح ببيع جدول تنفيذ الفصل للطلاب',
        icon: 'bi-cart-check'
      }
    ];
  }

  get timelineItems(): ChapterScheduleExecutionTimelineItem[] {
    return [
      { label: 'بداية التنفيذ', value: this.chapterScheduleExecution.startDate, icon: 'bi-calendar2-plus', tone: 'teal' },
      { label: 'نهاية التنفيذ', value: this.chapterScheduleExecution.endDate, icon: 'bi-calendar2-check', tone: 'blue' },
      { label: 'النشر من', value: this.chapterScheduleExecution.publishFrom, icon: 'bi-broadcast', tone: 'purple' },
      { label: 'النشر إلى', value: this.chapterScheduleExecution.publishTo, icon: 'bi-calendar2-x', tone: 'orange' }
    ];
  }

  goBack(): void {
    this.location.back();
  }

  booleanLabel(value: boolean): string {
    return value ? 'مفعل' : 'غير مفعل';
  }

  formatPrice(value: number): string {
    return `${value.toLocaleString('ar-EG')} ج.م`;
  }

  private mapChapterScheduleExecutionApiToDetails(
    item: ChapterScheduleExecutionApiItem
  ): ChapterScheduleExecutionDetailsModel {
    const chapter = item.chapter ?? item.Chapter;

    return {
      id: this.getStringValue(item.id ?? item.Id),
      title: this.getStringValue(item.title ?? item.Title, 'جدول تنفيذ فصل بدون عنوان'),
      detials: this.getStringValue(item.detials ?? item.Detials ?? item.details ?? item.Details, 'لا توجد تفاصيل'),
      isDuration: Boolean(item.isDuration ?? item.IsDuration ?? false),
      duration: this.getNumberValue(item.duration ?? item.Duration, 0),
      chapterId: this.getStringValue(item.chapterId ?? item.ChapterId ?? this.getChapterValue(chapter, 'id')),
      chapterName: this.getStringValue(
        item.chapterName ?? item.ChapterName ?? item.chapterTitle ?? item.ChapterTitle ?? this.getChapterValue(chapter, 'title'),
        'بدون فصل'
      ),
      startDate: this.formatDate(item.startDate ?? item.StartDate),
      endDate: this.formatDate(item.endDate ?? item.EndDate),
      isVisible: Boolean(item.isVisible ?? item.IsVisible ?? true),
      publishFrom: this.formatDate(item.publishFrom ?? item.PublishFrom),
      publishTo: this.formatDate(item.publishTo ?? item.PublishTo),
      defaultPrice: this.getNumberValue(item.defaultPrice ?? item.DefaultPrice, 0),
      defaultDiscount: this.getNumberValue(item.defaultDiscount ?? item.DefaultDiscount, 0),
      priceAfterDiscount: this.getNumberValue(item.priceAfterDiscount ?? item.PriceAfterDiscount, 0),
      displayOrder: this.getNumberValue(item.displayOrder ?? item.DisplayOrder, 0),
      showInHome: Boolean(item.showInHome ?? item.ShowInHome ?? true),
      changeAffectsTheStudents: Boolean(
        item.changeAffectsTheStudents ?? item.ChangeAffectsTheStudents ?? true
      ),
      isSell: Boolean(item.isSell ?? item.IsSell ?? true),
    };
  }

  private getChapterValue(
    chapter: ChapterScheduleExecutionApiItem['chapter'] | ChapterScheduleExecutionApiItem['Chapter'],
    field: 'id' | 'title'
  ): string {
    if (!chapter || typeof chapter === 'string') {
      return typeof chapter === 'string' && field === 'title' ? chapter : '';
    }

    const chapterItem = chapter as ChapterScheduleExecutionChapterApiItem;

    if (field === 'id') {
      return this.getStringValue(chapterItem.id ?? chapterItem.Id);
    }

    return this.getStringValue(
      chapterItem.title ?? chapterItem.Title ?? chapterItem.name ?? chapterItem.Name
    );
  }

  private formatDate(value: unknown): string {
    const rawValue = this.getStringValue(value);

    if (!rawValue) {
      return 'غير محدد';
    }

    const dateValue = new Date(rawValue);

    if (Number.isNaN(dateValue.getTime())) {
      return rawValue;
    }

    return new Intl.DateTimeFormat('ar-EG', {
      dateStyle: 'medium',
      timeStyle: 'short'
    }).format(dateValue);
  }

  private getStringValue(value: unknown, fallback = ''): string {
    const normalizedValue = typeof value === 'string'
      ? value.trim()
      : value === null || value === undefined
        ? ''
        : String(value).trim();

    return normalizedValue || fallback;
  }

  private getNumberValue(value: unknown, fallback = 0): number {
    if (typeof value === 'number' && Number.isFinite(value)) {
      return value;
    }

    if (typeof value === 'string') {
      const numericValue = Number(value);

      if (Number.isFinite(numericValue)) {
        return numericValue;
      }
    }

    return fallback;
  }
}
