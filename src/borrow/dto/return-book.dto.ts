import { IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ReturnBookDto {
  @ApiProperty()
  @IsUUID()
  borrowId: string;
}
