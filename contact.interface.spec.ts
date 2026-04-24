import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactInterface } from './contact.interface';

describe('ContactInterface', () => {
  let component: ContactInterface;
  let fixture: ComponentFixture<ContactInterface>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactInterface],
    }).compileComponents();

    fixture = TestBed.createComponent(ContactInterface);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
