import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { BorrowService } from './borrow.service';
import { IssueBookDto } from './dto/issue-book.dto';
import { ReturnBookDto } from './dto/return-book.dto';

import { JwtGuard } from 'src/auth/guards/jwt/jwt.guard';
import { RolesGuard } from 'src/auth/guards/roles/roles.guard';
import { Roles } from 'src/auth/role.decorator';
import { Role } from '@prisma/client';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags("Borrow")
@Controller('borrow')
@UseGuards(JwtGuard, RolesGuard)

export class BorrowController {
  constructor(private readonly borrowService: BorrowService) {}

  @ApiOperation({ summary: 'Issue a book' })
  @ApiBearerAuth("accessToken")
  @Post('issue')
  @Roles(Role.ADMIN, Role.LIBRARIAN)
  issueBook(@Body() dto: IssueBookDto) {
    return this.borrowService.issueBook(dto);
  }

  @ApiOperation({ summary: 'Return a book' })
  @ApiBearerAuth("accessToken")
  @Post('return')
  @Roles(Role.ADMIN, Role.LIBRARIAN)
  returnBook(@Body() dto: ReturnBookDto) {
    return this.borrowService.returnBook(dto);
  }
}
