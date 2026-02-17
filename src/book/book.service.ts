import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { SearchBookDto } from './dto/search-book.dto';

@Injectable()
export class BookService {
    constructor(private prisma: PrismaService) { }

    async create(dto: CreateBookDto) {
        return this.prisma.book.create({
            data: {
                ...dto,
                availableCopies: dto.totalCopies,
            },
        });
    }

    async update(id: string, dto: UpdateBookDto) {
        const book = await this.prisma.book.findUnique({ where: { id } });
        if (!book || book.isDeleted) {
            throw new NotFoundException('Book not found');
        }

        return this.prisma.book.update({
            where: { id },
            data: dto,
        });
    }

    async remove(id: string) {
        const book = await this.prisma.book.findUnique({ where: { id } });
        if (!book || book.isDeleted) {
            throw new NotFoundException('Book not found');
        }

        return this.prisma.book.update({
            where: { id },
            data: { isDeleted: true },
        });
    }

    async searchBooks(searchBookDto: SearchBookDto) {
        const { title, author, category } = searchBookDto;

        return this.prisma.book.findMany({
            where: {
                isDeleted: false,

                title: title
                    ? { contains: title, mode: 'insensitive' }
                    : undefined,

                author: author
                    ? { contains: author, mode: 'insensitive' }
                    : undefined,

                category: category
                    ? {
                        name: { contains: category, mode: 'insensitive' },
                    }
                    : undefined,
            },
            include: {
                category: true,
            },
            orderBy: {
                createdAt: 'desc',
            },
        });
    }

    async findById(id: string) {
        const book = await this.prisma.book.findFirst({
            where: { id, isDeleted: false },
            include: { category: true },
        });

        if (!book) throw new NotFoundException('Book not found');
        return book;
    }
}
