import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';


const FINE_PER_DAY = 10; 


@Injectable()
export class FineService {
  constructor(private prisma: PrismaService) {}

  async calculateFine(borrowId: string) {
    const borrow = await this.prisma.borrow.findUnique({
      where: { id: borrowId },
      include: { fine: true },
    });

    if (!borrow) throw new NotFoundException('Borrow record not found');

    if (borrow.fine?.paid) {
      return borrow.fine; 
    }

    const today = borrow.returnDate ?? new Date();

    if (today <= borrow.dueDate) return null;

    const overdueDays = Math.ceil(
      (today.getTime() - borrow.dueDate.getTime()) / (1000 * 60 * 60 * 24),
    );

    const fineAmount = overdueDays * FINE_PER_DAY;

    if (borrow.fine) {
      return this.prisma.fine.update({
        where: { borrowId },
        data: { fineAmount },
      });
    }

    return this.prisma.fine.create({
      data: {
        borrowId,
        fineAmount,
      },
    });
  }

  async payFine(borrowId: string) {
    const fine = await this.prisma.fine.findUnique({
      where: { borrowId },
    });

    if (!fine) throw new NotFoundException('Fine not found');
    if (fine.paid) throw new BadRequestException('Fine already paid');

    return this.prisma.fine.update({
      where: { borrowId },
      data: { paid: true },
    });
  }

  async getFineByBorrow(borrowId: string) {
    return this.prisma.fine.findUnique({
      where: { borrowId },
    });
  }
}
