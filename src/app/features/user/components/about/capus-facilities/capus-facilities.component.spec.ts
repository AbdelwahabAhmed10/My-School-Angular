import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CapusFacilitiesComponent } from './capus-facilities.component';

describe('CapusFacilitiesComponent', () => {
  let component: CapusFacilitiesComponent;
  let fixture: ComponentFixture<CapusFacilitiesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CapusFacilitiesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CapusFacilitiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
