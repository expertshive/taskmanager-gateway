import {
  Controller,
  All,
  Req,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { Request } from 'express';
import { AuthProxyService } from './auth-proxy.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { Public } from '../common/decorators/public.decorator';

@ApiTags('Auth')
@Controller('auth')
export class AuthProxyController {
  constructor(private proxyService: AuthProxyService) {}

  @All('register')
  @Public()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Register → auth-service' })
  register(@Req() req: Request) {
    return this.proxyService.forward(req, '/auth/register');
  }

  @All('login')
  @Public()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Login → auth-service' })
  login(@Req() req: Request) {
    return this.proxyService.forward(req, '/auth/login');
  }

  @All('refresh')
  @Public()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Refresh token → auth-service' })
  refresh(@Req() req: Request) {
    return this.proxyService.forward(req, '/auth/refresh');
  }

  @All('logout')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Logout → auth-service' })
  logout(@Req() req: Request) {
    return this.proxyService.forward(req, '/auth/logout');
  }

  @All('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get current user → auth-service' })
  me(@Req() req: Request) {
    return this.proxyService.forward(req, '/auth/me');
  }

  @All('forgot-password')
  @Public()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Request password reset → auth-service' })
  forgotPassword(@Req() req: Request) {
    return this.proxyService.forward(req, '/auth/forgot-password');
  }

  @All('reset-password')
  @Public()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Reset password with token → auth-service' })
  resetPassword(@Req() req: Request) {
    return this.proxyService.forward(req, '/auth/reset-password');
  }
}
