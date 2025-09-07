import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FacultyStuffComponent } from './faculty-stuff.component';

describe('FacultyStuffComponent', () => {
  let component: FacultyStuffComponent;
  let fixture: ComponentFixture<FacultyStuffComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FacultyStuffComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FacultyStuffComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
