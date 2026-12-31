import { Component, inject, OnInit, signal } from '@angular/core';
import { Directories } from '../components/directories/directories';
import { DirectoryService } from '../services/directory-service';
import { Files } from '../components/files/files';
import { Book } from '../components/book-viewer/book-viewer';
import { PathService } from '../services/path-service';

@Component({
  imports: [Directories, Files, Book],
  selector: 'app-file-browser',
  styleUrl: './file-browser.css',
  templateUrl: './file-browser.html',
})
export class FileBrowser implements OnInit {
  pathService = inject(PathService);
  directoryService = inject(DirectoryService);
  directories = signal<Array<string>>([]);
  files = signal<Array<string>>([]);

  ngOnInit(): void {
    this.loadDirectory();
  }

  loadDirectory(): void {
    this.directoryService.getDirectoryFromApi().subscribe((dir) => {
      this.directories.set(dir.dirs);
      this.files.set(dir.files.filter((file) => /\.(cbr|cbz|jpg|jpeg|png|gif|tmp)$/i.test(file)));
    });
  }

  changeDirectory() {
    this.loadDirectory();
  }
}
