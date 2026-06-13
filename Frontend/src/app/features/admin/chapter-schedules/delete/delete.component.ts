import { Component, EventEmitter, Input, Output } from '@angular/core';

import { ChapterScheduleRow } from '../chapter-schedule.model';

@Component({
  selector: 'app-chapter-schedule-delete',
  standalone: true,
  templateUrl: './delete.component.html',
  styleUrl: './delete.component.scss'
})
export class ChapterScheduleDeleteComponent {
  // #region Inputs: selected chapter schedule plus parent loading/error state for the confirmation dialog.
  @Input() chapterSchedule: ChapterScheduleRow | null = null;
  @Input() loading = false;
  @Input() errorMessage: string | null = null;
  // #endregion

  // #region Outputs: emits only after the user confirms deletion.
  @Output() confirmDelete = new EventEmitter<void>();
  // #endregion

  // #region Actions: delegates the actual delete flow to the parent ChapterSchedule component.
  onConfirmDelete(): void {
    this.confirmDelete.emit();
  }
  // #endregion
}
