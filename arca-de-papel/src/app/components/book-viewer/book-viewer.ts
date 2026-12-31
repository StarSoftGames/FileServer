import { Component, inject, Input, signal, SimpleChanges } from '@angular/core';
import { PathService } from '../../services/path-service';
import { FileService } from '../../services/file-service';
import { catchError, EMPTY } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-book-viewer',
  styleUrl: './book-viewer.css',
  templateUrl: './book-viewer.html',
})
export class Book {
  pathService = inject(PathService);
  fileService = inject(FileService);
  private fileName = '';
  private image = signal('Work.gif');
  private pageNumber = 1;
  private maxPage = 1;

  @Input() isVisible = true;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['isVisible'] && !this.isVisible) {
      this.fileName = this.pathService.getSelectedFile();
      this.pageNumber = 1;
      this.fileService
        .getFileFromApi(this.fileName)
        .pipe(catchError(() => EMPTY))
        .subscribe((file) => {
          this.image.set('data:image/jpg;base64,' + file.base64);
          this.maxPage = file.nimagens;
        });
    }
  }

  loadPage(): void {
    this.fileService
      .getFileFromApi(this.fileName, this.pageNumber)
      .pipe(catchError(() => EMPTY))
      .subscribe((file) => {
        this.image.set('data:image/jpg;base64,' + file.base64);
      });
  }

  nextPage(): void {
    if (this.pageNumber < this.maxPage) {
      this.pageNumber++;
      this.loadPage();
    }
  }

  prevPage(): void {
    if (this.pageNumber > 1) {
      this.pageNumber--;
      this.loadPage();
    }
  }

  firstPage(): void {
    if (this.pageNumber > 1) {
      this.pageNumber = 1;
      this.loadPage();
    }
  }

  return(): void {
    this.pathService.setSelectedFile('');
  }
}
