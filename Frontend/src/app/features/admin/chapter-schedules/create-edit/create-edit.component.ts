import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { ChapterScheduleForm, ChapterScheduleLookupOption } from '../chapter-schedule.model';

@Component({
  selector: 'app-chapter-schedule-create-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-edit.component.html',
  styleUrl: './create-edit.component.scss'
})
export class ChapterScheduleCreateEditComponent {
  // #region Inputs: parent-provided modal data, chapter options, and loading/error flags.
  @Input({ required: true }) formModel!: ChapterScheduleForm;
  @Input() formTitle = '';
  @Input() formActionLabel = '';
  @Input() chapterOptions: ChapterScheduleLookupOption[] = [];
  @Input() loading = false;
  @Input() errorMessage: string | null = null;
  // #endregion

  // #region Outputs: notifies the parent when the user wants to save the modal form.
  @Output() save = new EventEmitter<void>();
  // #endregion

  // #region Derived preview values: keeps the modal summary readable while the user edits.
  get selectedChapterName(): string {
    return this.chapterOptions.find(option => option.id === this.formModel.chapterId)?.name ?? 'بدون فصل';
  }

  get durationPreview(): string {
    return this.formModel.isDuration
      ? `${this.formModel.duration || 0} يوم`
      : `${this.formModel.startDate || 'بداية غير محددة'} - ${this.formModel.endDate || 'نهاية غير محددة'}`;
  }

  get publishPreview(): string {
    return `${this.formModel.publishFrom || 'غير محدد'} - ${this.formModel.publishTo || 'غير محدد'}`;
  }

  get statusPreview(): string {
    if (!this.formModel.isVisible) {
      return 'مخفي';
    }

    if (!this.formModel.isSell) {
      return 'ظاهر وغير متاح للبيع';
    }

    return 'ظاهر ومتاح للبيع';
  }
  // #endregion

  // #region Save action: delegates persistence to the parent container.
  saveChapterSchedule(): void {
    this.save.emit();
  }
  // #endregion
}
