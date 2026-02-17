import { Body, Controller, Get, Param, Patch, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { Roles } from 'src/auth/role.decorator';
import { Role } from '@prisma/client';
import { ToggleUserStatusDto } from './dto/toggle-user.dto';
import { UpdateUserRoleDto } from './dto/update-role.dto';
import { JwtGuard } from 'src/auth/guards/jwt/jwt.guard';
import { RolesGuard } from 'src/auth/guards/roles/roles.guard';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

@ApiTags("User")
@Controller('user')
@UseGuards(JwtGuard, RolesGuard)
export class UserController {
    constructor(private readonly usersService: UserService) { }

    @ApiOperation({summary: 'Get all users'})
    @ApiBearerAuth("accessToken")
    @Get()
    @Roles(Role.ADMIN)
    getAllUsers() {
        return this.usersService.findAll();
    }

    @ApiOperation({summary: 'Get user by ID'})
    @ApiBearerAuth("accessToken")
    @Get(':id')
    @Roles(Role.ADMIN)
    getUserById(@Param('id') id: string) {
        return this.usersService.getUserById(id);
    }

    @ApiOperation({summary: 'Update user status'})
    @ApiBearerAuth("accessToken")
    @Patch(':id/status')
    @Roles(Role.ADMIN)
    toggleUserStatus(
        @Param('id') id: string,
        @Body() dto: ToggleUserStatusDto,
    ) {
        return this.usersService.toggleUserStatus(id, dto);
    }

    @ApiOperation({summary: 'Update user role'})
    @ApiBearerAuth("accessToken")
    @Patch(':id/role')
    @Roles(Role.ADMIN)
    changeUserRole(
        @Param('id') id: string,
        @Body() dto: UpdateUserRoleDto,
    ) {
        return this.usersService.changeUserRole(id, dto);
    }
}
