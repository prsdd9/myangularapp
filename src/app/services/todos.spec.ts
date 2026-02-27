import { TestBed } from '@angular/core/testing';

import { Todoss } from './todos';

describe('Todos', () => {
  let service: Todoss;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Todoss);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
