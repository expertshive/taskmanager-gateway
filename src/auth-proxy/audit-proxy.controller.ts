import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Request } from 'express';
import { AuthProxyService } from './auth-proxy.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@ApiTags('Audit')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('audit')
export class AuditProxyController {
  constructor(private proxyService: AuthProxyService) {}

  @Get()
  @ApiOperation({ summary: 'List audit logs → auth-service' })
  findAll(@Req() req: Request) {
    return this.proxyService.forward(req, '/audit');
  }
}
