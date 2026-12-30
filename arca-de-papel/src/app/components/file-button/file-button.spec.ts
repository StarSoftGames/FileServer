import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FileButton } from './file-button';

describe('FileButton', () => {
  let component: FileButton;
  let fixture: ComponentFixture<FileButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FileButton],
    }).compileComponents();

    fixture = TestBed.createComponent(FileButton);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
