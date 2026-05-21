import { prisma } from '../config/prisma.js';
import { NotFoundError, ValidationError } from '../utils/errors.js';
import { v4 as uuidv4 } from 'uuid';

export interface CreateServiceBookingInput {
  userId: string;
  serviceCategoryId: string;
  addressId: string;
  preferredDate: Date;
  preferredTimeSlot?: string;
  description?: string;
}

export interface UpdateServiceBookingInput {
  status?: string;
  assignedTechnicianId?: string;
  preferredDate?: Date;
  preferredTimeSlot?: string;
}

export const createServiceBooking = async (input: CreateServiceBookingInput) => {
  if (
    !input.userId ||
    !input.serviceCategoryId ||
    !input.addressId ||
    !input.preferredDate
  ) {
    throw new ValidationError(
      'Missing required fields: userId, serviceCategoryId, addressId, preferredDate'
    );
  }

  // Verify service category exists
  const serviceCategory = await prisma.serviceCategory.findUnique({
    where: { id: input.serviceCategoryId },
  });

  if (!serviceCategory) {
    throw new NotFoundError('Service category not found');
  }

  // Verify address exists and belongs to user
  const address = await prisma.address.findFirst({
    where: {
      id: input.addressId,
      userId: input.userId,
    },
  });

  if (!address) {
    throw new NotFoundError('Address not found or does not belong to user');
  }

  const booking = await prisma.serviceBooking.create({
    data: {
      userId: input.userId,
      serviceCategoryId: input.serviceCategoryId,
      addressId: input.addressId,
      bookingNo: `SB-${Date.now()}-${uuidv4().substring(0, 8)}`,
      preferredDate: input.preferredDate,
      preferredTimeSlot: input.preferredTimeSlot,
      description: input.description,
      status: 'PENDING',
    },
    include: {
      serviceCategory: true,
      address: true,
    },
  });

  return booking;
};

export const getServiceBookings = async (filters?: {
  userId?: string;
  status?: string;
  skip?: number;
  take?: number;
}) => {
  const skip = filters?.skip || 0;
  const take = filters?.take || 20;

  const where: any = {};

  if (filters?.userId) {
    where.userId = filters.userId;
  }

  if (filters?.status) {
    where.status = filters.status;
  }

  const [bookings, total] = await Promise.all([
    prisma.serviceBooking.findMany({
      where,
      include: {
        serviceCategory: true,
        address: true,
        assignedTechnician: { select: { id: true, name: true, phone: true } },
        updates: { orderBy: { createdAt: 'desc' } },
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take,
    }),
    prisma.serviceBooking.count({ where }),
  ]);

  return {
    data: bookings,
    pagination: { total, skip, take, pages: Math.ceil(total / take) },
  };
};

export const getServiceBookingById = async (id: string) => {
  const booking = await prisma.serviceBooking.findUnique({
    where: { id },
    include: {
      serviceCategory: true,
      address: true,
      assignedTechnician: {
        select: { id: true, name: true, phone: true, email: true },
      },
      updates: { orderBy: { createdAt: 'desc' } },
      user: { select: { name: true, email: true, phone: true } },
    },
  });

  if (!booking) {
    throw new NotFoundError('Service booking not found');
  }

  return booking;
};

export const updateServiceBooking = async (
  id: string,
  input: UpdateServiceBookingInput
) => {
  const booking = await prisma.serviceBooking.findUnique({ where: { id } });

  if (!booking) {
    throw new NotFoundError('Service booking not found');
  }

  const updateData: any = {};

  if (input.status) {
    const validStatuses = [
      'PENDING',
      'CONFIRMED',
      'ASSIGNED',
      'IN_PROGRESS',
      'COMPLETED',
      'CANCELLED',
      'RESCHEDULED',
    ];

    if (!validStatuses.includes(input.status)) {
      throw new ValidationError('Invalid service status');
    }

    updateData.status = input.status;
  }

  if (input.assignedTechnicianId) {
    // Verify technician exists
    const technician = await prisma.user.findUnique({
      where: { id: input.assignedTechnicianId },
    });

    if (!technician) {
      throw new NotFoundError('Technician not found');
    }

    updateData.assignedTechnicianId = input.assignedTechnicianId;
    updateData.status = 'ASSIGNED';
  }

  if (input.preferredDate) {
    updateData.preferredDate = input.preferredDate;
  }

  if (input.preferredTimeSlot) {
    updateData.preferredTimeSlot = input.preferredTimeSlot;
  }

  const updated = await prisma.serviceBooking.update({
    where: { id },
    data: updateData,
  });

  // Create update record if status changed
  if (input.status) {
    await prisma.serviceUpdate.create({
      data: {
        bookingId: id,
        status: input.status as any,
      },
    });
  }

  return updated;
};

export const addServiceUpdate = async (
  id: string,
  status: string,
  remarks?: string,
  workDone?: string,
  nextAction?: string
) => {
  const booking = await prisma.serviceBooking.findUnique({ where: { id } });

  if (!booking) {
    throw new NotFoundError('Service booking not found');
  }

  const validStatuses = [
    'PENDING',
    'CONFIRMED',
    'ASSIGNED',
    'IN_PROGRESS',
    'COMPLETED',
    'CANCELLED',
    'RESCHEDULED',
  ];

  if (!validStatuses.includes(status)) {
    throw new ValidationError('Invalid service status');
  }

  // Update booking status
  await prisma.serviceBooking.update({
    where: { id },
    data: { status: status as any },
  });

  // Create update record
  const update = await prisma.serviceUpdate.create({
    data: {
      bookingId: id,
      status: status as any,
      remarks,
      workDone,
      nextAction,
    },
  });

  return update;
};

export const cancelServiceBooking = async (id: string) => {
  const booking = await prisma.serviceBooking.findUnique({ where: { id } });

  if (!booking) {
    throw new NotFoundError('Service booking not found');
  }

  if (booking.status === 'COMPLETED') {
    throw new ValidationError('Cannot cancel completed bookings');
  }

  const updated = await prisma.serviceBooking.update({
    where: { id },
    data: { status: 'CANCELLED' },
  });

  return updated;
};
