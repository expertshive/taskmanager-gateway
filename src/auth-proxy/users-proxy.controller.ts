import {
  Controller,
  Get,
  Post,
  Patch,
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

@ApiTags('Users')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersProxyController {
  constructor(private proxyService: AuthProxyService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create user → auth-service' })
  create(@Req() req: Request) {
    return this.proxyService.forward(req, '/users');
  }

  @Get()
  @ApiOperation({ summary: 'List all users → auth-service' })
  findAll(@Req() req: Request) {
    return this.proxyService.forward(req, '/users');
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get user by ID → auth-service' })
  findOne(@Req() req: Request, @Param('id') id: string) {
    return this.proxyService.forward(req, `/users/${id}`);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update user → auth-service' })
  update(@Req() req: Request, @Param('id') id: string) {
    return this.proxyService.forward(req, `/users/${id}`);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete user → auth-service' })
  remove(@Req() req: Request, @Param('id') id: string) {
    return this.proxyService.forward(req, `/users/${id}`);
  }
}
