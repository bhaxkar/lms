import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login-user.dto';
import { CreateUserDto } from './dto/create-user.dto';

import { JwtGuard } from './guards/jwt/jwt.guard';
import { RolesGuard } from './guards/roles/roles.guard';
import { Roles } from './role.decorator';
import { Role } from '@prisma/client';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { IAuthUserResponse, ILoginResponse } from './auth.interface';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) { }

  @Post('register')
  @ApiOperation({ summary: 'Register a member' })
  register(@Body() createUserdto: CreateUserDto) {
    return this.authService.create(createUserdto);
  }

  @ApiBearerAuth('accessToken')
  @ApiOperation({ summary: 'Register a Librarian or Admin' })
  @UseGuards(JwtGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Post()
  createUserByAdmin(@Body() createUserdto: CreateUserDto, @Req() req) : Promise<IAuthUserResponse> {
    return this.authService.create(createUserdto, req.user.role);
  }

  @Post('login')
  @ApiOperation({ summary: 'Login a User' })
  login(@Body() Logindto: LoginDto) : Promise<ILoginResponse>  {
    return this.authService.login(Logindto);
  }
}
