/* |||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||
             task-details.ts
||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||| */

import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';

import { TaskService } from '../services/task.service';
import { CommentService } from '../services/comment.service';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-task-details',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-details.html',
  styleUrl: './task-details.css'
})
export class TaskDetailsComponent implements OnInit, OnChanges {

  /* -------------------------
     Inputs / Outputs
  ------------------------- */
  @Input() task: any = null;
  @Output() comment = new EventEmitter<void>();
  @Output() closeTaskDetailsView = new EventEmitter<void>();
  @Output() editTask = new EventEmitter<void>();
  @Output() deleteTask = new EventEmitter<number>();

  /* -------------------------
     Injected Services
  ------------------------- */
  fb = inject(FormBuilder);
  taskService = inject(TaskService);
  commentService = inject(CommentService);
  auth = inject(Auth);
  reload = inject(ChangeDetectorRef);

  /* -------------------------
     State Variables
  ------------------------- */
  comments: any[] = [];
  currentUser: any = null;
  deleteConfirmId: number | null = null;

  /* Task fields */
  title = '';
  description = '';
  dueDate = '';
  status = '';
  priority = '';
  assignedToId: number = 0;
  assignedToname = 'Unassign';

  /* -------------------------
     Lifecycle Hooks
  ------------------------- */
  ngOnInit() { 
    this.currentUser = this.auth.getUser(); 
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['task'] && this.task) this.initializeTask();
  }

  /* -------------------------
     Initialize Task
  ------------------------- */
  initializeTask() {
    this.title = this.task.title;
    this.description = this.task.description;
    this.dueDate = this.task.dueDate;
    this.status = this.task.status;
    this.priority = this.task.priority;
    this.assignedToId = this.task.assignedToId;
    this.assignedToname = this.task.assignedUserName;

    if (this.task?.id) this.loadComments(this.task.id);
  }

  /* -------------------------
     Load Comments
  ------------------------- */
  loadComments(taskId: number) {
    this.commentService.getAllComments(taskId).subscribe({
      next: (res: any[]) => { this.comments = res ?? []; this.reload.detectChanges(); },
      error: (err) => console.log("Comment fetch Error:", err)
    });
  }

  /* -------------------------
     Comment Form
  ------------------------- */
  comment_form = this.fb.group({ 
    body: ['', [Validators.required, Validators.minLength(3)]] 
  });

  commentSave() {
    if (this.comment_form.invalid) { 
      this.comment_form.markAllAsTouched(); 
      return; 
    }
    const bodyValue = this.comment_form.value.body!;
    this.commentService.sendComment(this.task.id, bodyValue).subscribe({
      next: () => { 
        this.comment_form.reset(); 
        this.loadComments(this.task.id); 
      },
      error: (err) => console.log("Comment Save Error:", err)
    });
  }

  /* -------------------------
     Comment Delete
  ------------------------- */
   isOwner(comment: any): boolean { 
    return comment.authorId === this.currentUser?.userId; 
  }

  confirmDelete(commentId: number) { this.deleteConfirmId = commentId; }
  cancelDelete() { this.deleteConfirmId = null; }

  executeDelete(commentId: number) {
    this.commentService.deleteComment(commentId).subscribe({
      next: () => { 
        this.comments = this.comments.filter(c => c.id !== commentId); 
        this.deleteConfirmId = null; 
      },
      error: (err) => console.log("Delete Error:", err)
    });
  }

  /* -------------------------
     Task Actions
  ------------------------- */
  edit() { 
    this.closeTaskDetailsView.emit(); 
    this.editTask.emit(this.task); 
  }

  delete() { 
    this.closeTaskDetailsView.emit(); 
    this.deleteTask.emit(this.task.id); 
  }

  cancel() { 
    this.closeTaskDetailsView.emit(); 
  }

  /* -------------------------
     Format Comment Date
  ------------------------- */
  formatDate(dateValue: string): string {
    const commentDate = new Date(dateValue);
    const today = new Date();
    const isToday = commentDate.getDate() === today.getDate() &&
                    commentDate.getMonth() === today.getMonth() &&
                    commentDate.getFullYear() === today.getFullYear();
    if (isToday) return 'Today ' + commentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    return commentDate.toLocaleString();
  }

  /* -------------------------
     Check if Task is Assigned to Current User
  ------------------------- */
  isAssignToMe(): boolean {
    if (this.task.userId !== this.currentUser.userId) {
      return true;
    }
    // if (this.task.assignedToId === this.currentUser.userId) {
      return false;
    // }
    // return !this.task.assignedToId === this.currentUser.userId || this.task.userId !== this.currentUser.userId ? false : true;
  }

}