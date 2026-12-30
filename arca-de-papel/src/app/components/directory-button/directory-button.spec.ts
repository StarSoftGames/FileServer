import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DirectoryButton } from './directory-button';

describe('DirectoryButton', () => {
  let component: DirectoryButton;
  let fixture: ComponentFixture<DirectoryButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DirectoryButton],
    }).compileComponents();

    fixture = TestBed.createComponent(DirectoryButton);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
