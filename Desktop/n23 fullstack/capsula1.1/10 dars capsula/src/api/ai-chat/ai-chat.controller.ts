import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Put,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AiChatService } from './ai-chat.service';
import { CreateAiChatDto } from './dto/create-ai-chat.dto';
import { UpdateAiChatDto } from './dto/update-ai-chat.dto';

@ApiTags('AI Chat')
@Controller('ai-chat')
export class AiChatController {
  constructor(private readonly aiChatService: AiChatService) {}

  @Post()
  @ApiOperation({ summary: 'AI ga savol berish' })
  @ApiResponse({ status: 201, description: 'AI javobini qaytaradi' })
  async create(@Body() createAiChatDto: CreateAiChatDto) {
    return this.aiChatService.create(createAiChatDto);
  }

  @Get()
  @ApiOperation({ summary: 'Barcha AI maslahatlarini olish' })
  async findAll() {
    return this.aiChatService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'ID bo‘yicha bitta maslahatni olish' })
  async findOne(@Param('id') id: number) {
    return this.aiChatService.findOne(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Maslahatni yangilash' })
  async update(
    @Param('id') id: number,
    @Body() updateAiChatDto: UpdateAiChatDto,
  ) {
    return this.aiChatService.update(id, updateAiChatDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Maslahatni o‘chirish' })
  async remove(@Param('id') id: number) {
    return this.aiChatService.remove(id);
  }
}
