import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  // Tüm kullanıcıları getir
  async findAll() {
    return this.prisma.user.findMany({
      select: { id: true, email: true, username: true, createdAt: true },
    });
  }

  // Yeni kullanıcı oluştur
  async create(data: { email: string; username: string; password: string }) {
    const hashedPassword = await bcrypt.hash(data.password, 10);
    return this.prisma.user.create({
      data: {
        email: data.email,
        username: data.username,
        password: hashedPassword,
      },
      select: { id: true, email: true, username: true, createdAt: true },
    });
  }

  // Kullanıcıyı ID ile bul
  async findById(id: number) {
    return this.prisma.user.findUnique({
      where: { id },
      select: { id: true, email: true, username: true, createdAt: true },
    });
  }

  // Kullanıcıyı sil
  async remove(id: number) {
    return this.prisma.user.delete({ where: { id } });
  }
}
