import { Controller, Get, Query } from '@nestjs/common';
import { InstitutionsService } from './institutions.service';

@Controller('institutions')
export class InstitutionsController {
  constructor(private readonly institutionsService: InstitutionsService) {}

  @Get('states')
  getStates() {
    return this.institutionsService.listStates();
  }

  @Get()
  getInstitutions(@Query('stateId') stateId?: string) {
    return this.institutionsService.listInstitutions(stateId);
  }
}
