import { Component, inject, OnInit, signal } from '@angular/core';
import { Directories } from '../components/directories/directories';
import { DirectoryService } from '../services/directoryService';
import { Files } from '../components/files/files';

@Component({
  imports: [Directories, Files],
  selector: 'app-file-browser',
  styleUrl: './file-browser.css',
  templateUrl: './file-browser.html',
})
export class FileBrowser implements OnInit {
  directoryService = inject(DirectoryService);
  directories = signal<Array<string>>([]);
  files = signal<Array<string>>([]);

  ngOnInit(): void {
    this.directoryService.getDirectoryFromApi().subscribe((dir) => {
      this.directories.set(dir.dirs);
      this.files.set(dir.files.filter((file) => /\.(cbr|cbz|jpg|jpeg|png|gif|tmp)$/i.test(file)));
    });
  }
}
