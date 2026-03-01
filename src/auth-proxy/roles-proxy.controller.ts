import {
  Controller,
  Get,
  Post,
  Delete,
  Req,
  Param,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Request } from 'express';
import { AuthProxyService } from './auth-proxy.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@ApiTags('Roles')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('roles')
export class RolesProxyController {
  constructor(private proxyService: AuthProxyService) {}

  @Get()
  @ApiOperation({ summary: 'List all roles → auth-service' })
  findAll(@Req() req: Request) {
    return this.proxyService.forward(req, '/roles');
  }

  @Post(':roleId/assign/:userId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Assign role to user → auth-service' })
  assign(@Req() req: Request, @Param('roleId') roleId: string, @Param('userId') userId: string) {
    return this.proxyService.forward(req, `/roles/${roleId}/assign/${userId}`);
  }

  @Delete(':roleId/revoke/:userId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Revoke role from user → auth-service' })
  revoke(@Req() req: Request, @Param('roleId') roleId: string, @Param('userId') userId: string) {
    return this.proxyService.forward(req, `/roles/${roleId}/revoke/${userId}`);
  }
}
