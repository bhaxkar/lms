import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { IssueBookDto } from './dto/issue-book.dto';
import { ReturnBookDto } from './dto/return-book.dto';
import { MAX_BORROW_LIMIT } from './borrow.constants';
import { BORROW_DAYS } from './borrow.constants';

@Injectable()
export class BorrowService {
    constructor(private prisma: PrismaService) { }

    async issueBook(dto: IssueBookDto) {
        const { userId, bookId } = dto;

        const activeBorrows = await this.prisma.borrow.count({
            where: {
                userId,
                status: 'ISSUED',
            },
        });

        if (activeBorrows >= MAX_BORROW_LIMIT) {
            throw new BadRequestException(
                `User can borrow max ${MAX_BORROW_LIMIT} books`,
            );
        }

        const book = await this.prisma.book.findUnique({
            where: { id: bookId },
        });

        if (!book || book.availableCopies <= 0) {
            throw new BadRequestException('Book is not available');
        }

        const existingBorrow = await this.prisma.borrow.findFirst({
            where: {
                userId,
                bookId,
                status: 'ISSUED',
            },
        });

        if (existingBorrow) {
            throw new BadRequestException(
                'Same book already issued to this user',
            );
        }

        const issueDate = new Date();
        const dueDate = new Date();
        dueDate.setDate(issueDate.getDate() + BORROW_DAYS);

        return this.prisma.$transaction(async (tx) => {
            const borrow = await tx.borrow.create({
                data: {
                    userId,
                    bookId,
                    issueDate,
                    dueDate,
                    status: 'ISSUED',
                },
            });

            await tx.book.update({
                where: { id: bookId },
                data: {
                    availableCopies: { decrement: 1 },
                },
            });

            return borrow;
        });
    }


    async returnBook(dto: ReturnBookDto) {
        const borrow = await this.prisma.borrow.findUnique({
            where: { id: dto.borrowId },
        });

        if (!borrow || borrow.status !== 'ISSUED') {
            throw new BadRequestException('Invalid borrow record');
        }

        return this.prisma.$transaction(async (tx) => {

            const updatedBorrow = await tx.borrow.update({
                where: { id: borrow.id },
                data: {
                    status: 'RETURNED',
                    returnDate: new Date(),
                },
            });

            await tx.book.update({
                where: { id: borrow.bookId },
                data: {
                    availableCopies: { increment: 1 },
                },
            });

            return updatedBorrow;
        });
    }
}
