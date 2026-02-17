import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { BookModule } from './book/book.module';
import { BorrowModule } from './borrow/borrow.module';
import { FineModule } from './fine/fine.module';
import { CatogeryModule } from './category/category.module';

@Module({
  imports: [PrismaModule, AuthModule, UserModule, BookModule, BorrowModule, FineModule, CatogeryModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
