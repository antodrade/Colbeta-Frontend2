import { TestBed } from '@angular/core/testing';

import { CalculadoraPlanillaService } from './calculadora-planilla.service';

describe('CalculadoraPlanillaService', () => {
  let service: CalculadoraPlanillaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CalculadoraPlanillaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
