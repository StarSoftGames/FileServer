import { Component } from '@angular/core';
import { Book } from '../components/book/book';
import { FileBrowser } from '../file-browser/file-browser';

@Component({
  imports: [FileBrowser, Book],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
