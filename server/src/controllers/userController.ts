import { Request, Response } from 'express';
import { PrismaClient, Prisma } from '@prisma/client';

const prisma = new PrismaClient();

const parseNumber = (value: string | undefined, defaultValue: number): number => {
  if (!value) return defaultValue;
  const num = Number(value);
  return isNaN(num) ? defaultValue : num;
};

const isValidOrder = (order: string): order is 'asc' | 'desc' => {
  return order === 'asc' || order === 'desc';
};


export const getUsers = async (req: Request, res: Response) => {
  try {
    const { search, sort = 'name', order = 'asc' } = req.query;

    const sortOrder = isValidOrder(order as string) ? order as 'asc' | 'desc' : 'asc';

    const where: Prisma.UserWhereInput = {};

    if (search && typeof search === 'string') {
      where.OR = [
        { name: { contains: search } },
        { email: { contains: search } }
      ];
    }

    let orderBy: Prisma.UserOrderByWithRelationInput = { name: sortOrder };

    if (sort === 'email') {
      orderBy = { email: sortOrder };
    } else if (sort === 'group') {
      orderBy = { group: { name: sortOrder } };
    }

    const users = await prisma.user.findMany({
      where,
      orderBy,
      include: {
        group: true
      }
    });

    res.json(users);
  } catch (error) {
    console.error('Ошибка при получении пользователей:', error);
    res.status(500).json({ error: 'Ошибка сервера при получении списка пользователей' });
  }
};


export const getUserById = async (req: Request, res: Response) => {
  try {
    const id = parseNumber(req.params.id, -1);
    if (id <= 0) {
      return res.status(400).json({ error: 'Некорректный ID пользователя' });
    }

    const user = await prisma.user.findUnique({
      where: { id },
      include: { group: true }
    });

    if (!user) {
      return res.status(404).json({ error: 'Пользователь не найден' });
    }

    res.json(user);
  } catch (error) {
    console.error('Ошибка при получении пользователя:', error);
    res.status(500).json({ error: 'Ошибка сервера при получении данных пользователя' });
  }
};


export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email, groupId } = req.body;


    if (!name || !email) {
      return res.status(400).json({ error: 'Поля name и email обязательны' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Некорректный формат email' });
    }

    if (groupId !== undefined && groupId !== null) {
      const groupExists = await prisma.group.findUnique({
        where: { id: Number(groupId) }
      });
      if (!groupExists) {
        return res.status(400).json({ error: 'Группа с указанным ID не найдена' });
      }
    }

    const newUser = await prisma.user.create({
      data: {
        name: name.trim(),
        email: email.toLowerCase().trim(),
        groupId: groupId ? Number(groupId) : null
      },
      include: { group: true }
    });

    res.status(201).json(newUser);
  } catch (error: any) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2002') {
        return res.status(400).json({ error: 'Пользователь с таким email уже существует' });
      }
    }
    console.error('Ошибка при создании пользователя:', error);
    res.status(500).json({ error: 'Ошибка сервера при создании пользователя' });
  }
};


export const updateUser = async (req: Request, res: Response) => {
  try {
    const id = parseNumber(req.params.id, -1);
    if (id <= 0) {
      return res.status(400).json({ error: 'Некорректный ID пользователя' });
    }

    const { name, email, groupId } = req.body;

    if (!name || !email) {
      return res.status(400).json({ error: 'Поля name и email обязательны' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Некорректный формат email' });
    }

    if (groupId !== undefined && groupId !== null) {
      const groupExists = await prisma.group.findUnique({
        where: { id: Number(groupId) }
      });
      if (!groupExists) {
        return res.status(400).json({ error: 'Группа с указанным ID не найдена' });
      }
    }

    const updatedUser = await prisma.user.update({
      where: { id },
      data: {
        name: name.trim(),
        email: email.toLowerCase().trim(),
        groupId: groupId ? Number(groupId) : null
      },
      include: { group: true }
    });

    res.json(updatedUser);
  } catch (error: any) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2002') {
        return res.status(400).json({ error: 'Пользователь с таким email уже существует' });
      }
      if (error.code === 'P2025') {
        return res.status(404).json({ error: 'Пользователь не найден' });
      }
    }
    console.error('Ошибка при обновлении пользователя:', error);
    res.status(500).json({ error: 'Ошибка сервера при обновлении пользователя' });
  }
};