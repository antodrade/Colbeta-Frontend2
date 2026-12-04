import { TestBed } from '@angular/core/testing';

import { PreparadorPlanillaService } from './preparador-planilla.service';

describe('PreparadorPlanillaService', () => {
  let service: PreparadorPlanillaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PreparadorPlanillaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
