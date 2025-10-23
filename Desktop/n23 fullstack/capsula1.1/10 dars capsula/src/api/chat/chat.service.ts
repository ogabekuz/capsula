import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { CreateChatDto } from './dto/create-chat.dto';
import { UpdateChatDto } from './dto/update-chat.dto';

@Injectable()
export class ChatService {
  private prisma = new PrismaClient();

  async create(dto: CreateChatDto) {
    return this.prisma.chat.create({
      data: {
        rating: dto.rating,
        comments: dto.comments,
        complaint: dto.complaint ?? 'PENDING',
        doctor_id: dto.doctor_id,
        patient_id: dto.patient_id,
      },
      include: {
        doctor: true,
        patient: true,
      },
    });
  }

  async findAll() {
    return this.prisma.chat.findMany({
      include: {
        doctor: true,
        patient: true,
      },
      orderBy: { id: 'desc' },
    });
  }

  async findOne(id: number) {
    return this.prisma.chat.findUnique({
      where: { id },
      include: {
        doctor: true,
        patient: true,
      },
    });
  }

  async update(id: number, dto: UpdateChatDto) {
    return this.prisma.chat.update({
      where: { id },
      data: dto,
      include: {
        doctor: true,
        patient: true,
      },
    });
  }

  async remove(id: number) {
    return this.prisma.chat.delete({
      where: { id },
    });
  }
}
