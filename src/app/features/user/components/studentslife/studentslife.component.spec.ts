import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentslifeComponent } from './studentslife.component';

describe('StudentslifeComponent', () => {
  let component: StudentslifeComponent;
  let fixture: ComponentFixture<StudentslifeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentslifeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentslifeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
