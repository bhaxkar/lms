import { Body, Controller, Post, Patch, Param, Delete, Get, Query, UseGuards } from '@nestjs/common';
import { BookService } from './book.service';

import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { SearchBookDto } from './dto/search-book.dto';

import { JwtGuard } from 'src/auth/guards/jwt/jwt.guard';
import { RolesGuard } from 'src/auth/guards/roles/roles.guard';
import { Roles } from 'src/auth/role.decorator';
import { Role } from '@prisma/client';
import { ApiTags, ApiBearerAuth, ApiBody, ApiOperation } from '@nestjs/swagger';


@ApiTags("Book")
@UseGuards(JwtGuard, RolesGuard)
@Controller('book')
export class BookController {
    constructor(private readonly bookService: BookService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new book' })
    @ApiBody({ type: CreateBookDto })
    @ApiBearerAuth('accessToken')
    @Roles(Role.ADMIN, Role.LIBRARIAN)
    create(@Body() createBookDto: CreateBookDto) {
        return this.bookService.create(createBookDto);
    }

    @Patch(':id')
    @ApiBearerAuth('accessToken')
    @ApiOperation({ summary: 'Update a book' })
    @Roles(Role.ADMIN, Role.LIBRARIAN)
    update(@Param('id') id: string, @Body() updateBookDto: UpdateBookDto) {
        return this.bookService.update(id, updateBookDto);
    }

    @Delete(':id')
    @ApiBearerAuth("accessToken")
    @ApiOperation({ summary: 'Remove a book' })
    @Roles(Role.ADMIN)
    remove(@Param('id') id: string) {
        return this.bookService.remove(id);
    }

    @Get()
    @ApiOperation({ summary: 'Search a book based title, author, and ID' })
    search(@Query() query: SearchBookDto) {
        return this.bookService.searchBooks(query);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Find a book by ID' })
    findById(@Param('id') id: string) {
        return this.bookService.findById(id);
    }
}
