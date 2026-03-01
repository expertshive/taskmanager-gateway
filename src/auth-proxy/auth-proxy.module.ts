import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { AuthProxyController } from './auth-proxy.controller';
import { AuthProxyService } from './auth-proxy.service';
import { UsersProxyController } from './users-proxy.controller';
import { RolesProxyController } from './roles-proxy.controller';
import { AuditProxyController } from './audit-proxy.controller';

@Module({
  imports: [
    HttpModule.registerAsync({
      useFactory: () => ({
        timeout: 10000,
        baseURL: process.env.AUTH_SERVICE_URL ?? 'http://localhost:4001',
      }),
    }),
  ],
  controllers: [AuthProxyController, UsersProxyController, RolesProxyController, AuditProxyController],
  providers: [AuthProxyService],
})
export class AuthProxyModule {}
