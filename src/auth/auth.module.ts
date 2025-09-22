import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { User } from './entities/user.entity';
import { JwtStrategy } from './strategies/jwt.strategy';


@Module({
imports: [
TypeOrmModule.forFeature([User]),
JwtModule.register({
global: true,
secret: process.env.JWT_SECRET || 'changeme_please',
signOptions: { expiresIn: process.env.JWT_EXPIRES_IN || '1d' },
}),
],
controllers: [AuthController],
providers: [AuthService, JwtStrategy],
exports: [TypeOrmModule],
})
export class AuthModule {}