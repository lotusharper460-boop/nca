import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class InstitutionsService {
  constructor(private readonly prisma: PrismaService) {}

  listStates() {
    return this.prisma.state.findMany({ orderBy: { name: 'asc' } });
  }

  listInstitutions(stateId?: string) {
    return this.prisma.institution.findMany({
      where: { isActive: true, ...(stateId ? { stateId } : {}) },
      include: { state: true, campuses: { where: { isActive: true } } },
      orderBy: [{ isPilot: 'desc' }, { name: 'asc' }],
    });
  }
}
