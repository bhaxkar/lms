import { Controller, Post, Param, Get } from '@nestjs/common';
import { FineService } from './fine.service';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags("Fine")
@Controller('fines')
export class FineController {
  constructor(private fineService: FineService) {}

  @ApiOperation({summary: 'Calculate fine'})
  @Post('calculate/:borrowId')
  calculate(@Param('borrowId') borrowId: string) {
    return this.fineService.calculateFine(borrowId);
  }

  @ApiOperation({summary: 'Pay fine'})
  @Post('pay/:borrowId')
  pay(@Param('borrowId') borrowId: string) {
    return this.fineService.payFine(borrowId);
  }

  @ApiOperation({summary: 'Get fine detail'})
  @Get(':borrowId')
  getFine(@Param('borrowId') borrowId: string) {
    return this.fineService.getFineByBorrow(borrowId);
  }
}
