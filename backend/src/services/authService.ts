import bcrypt from 'bcryptjs';
import { prisma } from '../config/prisma.js';
import { generateToken } from '../utils/jwt.js';
import { ValidationError, ConflictError, UnauthorizedError, NotFoundError } from '../utils/errors.js';

export interface RegisterInput {
  name: string;
  email: string;
  phone?: string;
  password: string;
  confirmPassword: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthResponse {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: string;
  token: string;
}

export const register = async (input: RegisterInput): Promise<AuthResponse> => {
  // Validation
  if (!input.email || !input.password || !input.name) {
    throw new ValidationError('Missing required fields: name, email, password');
  }

  if (input.password !== input.confirmPassword) {
    throw new ValidationError('Passwords do not match');
  }

  if (input.password.length < 6) {
    throw new ValidationError('Password must be at least 6 characters');
  }

  // Check if user exists
  const existingUser = await prisma.user.findUnique({
    where: { email: input.email.toLowerCase() },
  });

  if (existingUser) {
    throw new ConflictError('Email already registered');
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(input.password, 10);

  // Create user
  const user = await prisma.user.create({
    data: {
      name: input.name,
      email: input.email.toLowerCase(),
      phone: input.phone,
      passwordHash: hashedPassword,
      role: 'CUSTOMER', // Default role
      status: 'ACTIVE',
    },
  });

  // Generate token
  const token = generateToken({
    id: user.id,
    email: user.email,
    role: user.role as 'CUSTOMER' | 'ADMIN' | 'TECHNICIAN',
  });

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone || undefined,
    role: user.role,
    token,
  };
};

export const login = async (input: LoginInput): Promise<AuthResponse> => {
  // Validation
  if (!input.email || !input.password) {
    throw new ValidationError('Email and password are required');
  }

  // Find user
  const user = await prisma.user.findUnique({
    where: { email: input.email.toLowerCase() },
  });

  if (!user) {
    throw new UnauthorizedError('Invalid email or password');
  }

  if (user.status === 'SUSPENDED') {
    throw new UnauthorizedError('Account is suspended');
  }

  // Verify password
  const isPasswordValid = await bcrypt.compare(input.password, user.passwordHash);

  if (!isPasswordValid) {
    throw new UnauthorizedError('Invalid email or password');
  }

  // Generate token
  const token = generateToken({
    id: user.id,
    email: user.email,
    role: user.role as 'CUSTOMER' | 'ADMIN' | 'TECHNICIAN',
  });

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone || undefined,
    role: user.role,
    token,
  };
};

export const getCurrentUser = async (userId: string) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      role: true,
      status: true,
      profileImage: true,
      createdAt: true,
    },
  });

  if (!user) {
    throw new NotFoundError('User not found');
  }

  return user;
};
