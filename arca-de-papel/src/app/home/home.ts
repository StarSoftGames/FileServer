import { Component } from '@angular/core';
import { FileBrowser } from '../file-browser/file-browser';

@Component({
  imports: [FileBrowser],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
