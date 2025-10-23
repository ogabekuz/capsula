import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { UpdatePaymentDto } from './dto/update-payment.dto';
import { BaseService } from 'src/infrastructure/base/base.service';
import { Payment } from '@prisma/client';
import { PrismaService } from 'src/core/prisma/prisma.service';
import { successRes } from 'src/infrastructure/response/success';
import { Status } from 'src/common/enum';

@Injectable()
export class PaymentService extends BaseService<
  CreatePaymentDto,
  UpdatePaymentDto,
  Payment
> {
  constructor(protected prisma: PrismaService) {
    super(prisma, prisma.payment, 'payment not fount');
  }

  async checkExists(model: any, id: number, name: string) {
    const record = await model.findUnique({ where: { id } });
    if (!record) {
      throw new NotFoundException(`${name} not found`);
    }
    return record;
  }

  async createPayment(createPaymentDto: CreatePaymentDto) {
    const {
      book_doctor_id,
      pateints_name,
      doctor_name,
      payment_type,
      description,
      meeting_date,
    } = createPaymentDto;

    const bookDoctor = await this.prisma.book_doctor.findUnique({
      where: { id: book_doctor_id },
      include: { service: true },
    });
    if (!bookDoctor) throw new NotFoundException('Book_doctor not found');

    const servicePrice = Number(bookDoctor.service.price);

    const doctorWallet = await this.prisma.wallet.findFirst({
      where: { user_id: bookDoctor.doctor_id },
    });
    if (!doctorWallet) throw new NotFoundException('Doctor Wallet not found');

    const patientWallet = await this.prisma.wallet.findFirst({
      where: { user_id: bookDoctor.patient_id },
    });
    if (!patientWallet) throw new NotFoundException('Patient Wallet not found');

    const result = await this.prisma.$transaction(async (tx) => {
      let paymentStatus: Status;

      if (patientWallet.balence < servicePrice) {
        paymentStatus = Status.CANCELLED;
        await tx.book_doctor.update({
          where: { id: book_doctor_id },
          data: { status: Status.CANCELLED },
        });
        return {
          message: 'Patient balance insufficient',
          status: paymentStatus,
        };
      }

      paymentStatus = Status.SUCCESS;

      const payment = await tx.payment.create({
        data: {
          book_doctor_id,
          patient_name: pateints_name,
          doctor_name,
          payment_type,
          description: description || '',
          meeting_date,
          status: paymentStatus,
        },
      });

      await tx.book_doctor.update({
        where: { id: book_doctor_id },
        data: { status: paymentStatus },
      });

      await tx.wallet.update({
        where: { id: patientWallet.id },
        data: { balence: { decrement: servicePrice } },
      });

      await tx.wallet.update({
        where: { id: doctorWallet.id },
        data: { balence: { increment: servicePrice } },
      });

      return payment;
    });

    return successRes(result, 201);
  }

  async updatePayment(id: number, updatePaymentDto: CreatePaymentDto) {
    const {
      book_doctor_id,
      pateints_name,
      doctor_name,
      payment_type,
      description,
      meeting_date,
    } = updatePaymentDto;

    const oldPayment = await this.prisma.payment.findUnique({ where: { id } });
    if (!oldPayment) throw new NotFoundException('Payment not found');

    const bookDoctor = await this.prisma.book_doctor.findUnique({
      where: { id: book_doctor_id },
      include: { service: true },
    });
    if (!bookDoctor) throw new NotFoundException('Book_doctor not found');

    const servicePrice = Number(bookDoctor.service.price);

    const doctorWallet = await this.prisma.wallet.findFirst({
      where: { user_id: bookDoctor.doctor_id },
    });
    if (!doctorWallet) throw new NotFoundException('Doctor Wallet not found');

    const patientWallet = await this.prisma.wallet.findFirst({
      where: { user_id: bookDoctor.patient_id },
    });
    if (!patientWallet) throw new NotFoundException('Patient Wallet not found');

    const result = await this.prisma.$transaction(async (tx) => {
      // eski  summani qaytarish
      const oldBookDoctor = await tx.book_doctor.findUnique({
        where: { id: oldPayment.book_doctor_id },
        include: { service: true },
      });
      const oldServicePrice = oldBookDoctor
        ? Number(oldBookDoctor.service.price)
        : 0;

      await tx.wallet.update({
        where: { id: doctorWallet.id },
        data: { balence: { decrement: oldServicePrice } },
      });

      await tx.wallet.update({
        where: { id: patientWallet.id },
        data: { balence: { increment: oldServicePrice } },
      });

      const refreshedPatient = await tx.wallet.findUnique({
        where: { id: patientWallet.id },
      });

      if (!refreshedPatient) {
        throw new NotFoundException('Patient Wallet not found after refresh');
      }

      if (refreshedPatient.balence < servicePrice) {
        await tx.book_doctor.update({
          where: { id: book_doctor_id },
          data: { status: Status.CANCELLED },
        });
        return {
          message: 'Patient balance insufficient',
          status: Status.CANCELLED,
        };
      }

      const updatedPayment = await tx.payment.update({
        where: { id },
        data: {
          book_doctor_id,
          patient_name: pateints_name,
          doctor_name,
          payment_type,
          description: description || '',
          meeting_date,
          status: Status.SUCCESS,
        },
      });

      await tx.wallet.update({
        where: { id: patientWallet.id },
        data: { balence: { decrement: servicePrice } },
      });

      await tx.wallet.update({
        where: { id: doctorWallet.id },
        data: { balence: { increment: servicePrice } },
      });

      await tx.book_doctor.update({
        where: { id: book_doctor_id },
        data: { status: Status.SUCCESS },
      });

      return updatedPayment;
    });

    return successRes(result, 200);
  }
}
