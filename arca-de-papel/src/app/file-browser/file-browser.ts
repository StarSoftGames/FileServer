import { Component, inject, OnInit, signal } from '@angular/core';
import { Directories } from '../components/directories/directories';
import { DirectoryService } from '../services/directoryService';
import { Files } from '../components/files/files';
import { Directory } from '../model/directory.type';
import { File } from '../model/file.type';

@Component({
  imports: [Directories, Files],
  selector: 'app-file-browser',
  styleUrl: './file-browser.css',
  templateUrl: './file-browser.html',
})
export class FileBrowser implements OnInit {
  directoryService = inject(DirectoryService);
  directories = signal<Array<string>>([]);
  files = signal<File[]>([]);

  ngOnInit(): void {
    this.directoryService.getDirectoryFromApi().subscribe((dir) => {
      this.directories.set(dir.dirs);
    });
  }
}
