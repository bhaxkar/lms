import { IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class PayFineDto {
  @ApiProperty()
  @IsUUID()
  borrowId: string;
}
