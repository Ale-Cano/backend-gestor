import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from './entities/user.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';


@Injectable()
export class AuthService {
constructor(
@InjectRepository(User) private usersRepo: Repository<User>,
private jwt: JwtService,
) {}


async register(dto: RegisterDto) {
const exists = await this.usersRepo.findOne({ where: { email: dto.email } });
if (exists) throw new BadRequestException('Email ya está en uso');


const hash = await bcrypt.hash(dto.password, 10);
const user = this.usersRepo.create({ email: dto.email, password: hash });
await this.usersRepo.save(user);
return { message: 'Usuario creado' };
}


async login(dto: LoginDto) {
const user = await this.usersRepo.findOne({ where: { email: dto.email } });
if (!user) throw new UnauthorizedException('Credenciales inválidas');


const ok = await bcrypt.compare(dto.password, user.password);
if (!ok) throw new UnauthorizedException('Credenciales inválidas');


const payload = { sub: user.id, email: user.email };
const token = await this.jwt.signAsync(payload);
return { access_token: token };
}
}