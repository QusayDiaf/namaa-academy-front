import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Offercourses } from './offercourses';

describe('Offercourses', () => {
  let component: Offercourses;
  let fixture: ComponentFixture<Offercourses>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Offercourses],
    }).compileComponents();

    fixture = TestBed.createComponent(Offercourses);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
