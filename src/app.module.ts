import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { TerminusModule } from '@nestjs/terminus';
import { AuthProxyModule } from './auth-proxy/auth-proxy.module';
import { TaskProxyModule } from './task-proxy/task-proxy.module';
import { HealthController } from './health/health.controller';
import { JwtStrategy } from './common/strategies/jwt.strategy';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: ['../../.env', '.env'] }),
    PassportModule,
    JwtModule.registerAsync({
      useFactory: () => ({
        secret: process.env.JWT_ACCESS_SECRET ?? '',
        signOptions: { expiresIn: '15m' },
      }),
    }),
    TerminusModule,
    AuthProxyModule,
    TaskProxyModule,
  ],
  controllers: [HealthController],
  providers: [JwtStrategy],
})
export class AppModule {}
