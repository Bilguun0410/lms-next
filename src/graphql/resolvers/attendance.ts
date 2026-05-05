import { Attendance } from "@/models/Attendance";

export const resolvers = {
  Query: {
    attendances: async () => {
      return await Attendance.find();
    },
    attendance: async (_: unknown, { id }: { id: string }) => {
      return await Attendance.findById(id);
    },
    attendancesByUser: async (_: unknown, { userId }: { userId: string }) => {
      return await Attendance.find({ userId });
    },
  },
  Mutation: {
    addAttendance: async (
      _: unknown,
      args: {
        userId: string;
        date: string;
        status?: string;
        checkIn?: string;
        checkOut?: string;
        note?: string;
      },
    ) => {
      const attendance = new Attendance({
        userId: args.userId,
        date: new Date(args.date),
        status: args.status ?? "present",
        checkIn: args.checkIn ? new Date(args.checkIn) : undefined,
        checkOut: args.checkOut ? new Date(args.checkOut) : undefined,
        note: args.note,
      });
      return await attendance.save();
    },
    updateAttendance: async (
      _: unknown,
      args: {
        id: string;
        status?: string;
        checkIn?: string;
        checkOut?: string;
        note?: string;
      },
    ) => {
      const attendance = await Attendance.findById(args.id);
      if (!attendance) return null;

      if (args.status !== undefined) attendance.status = args.status as never;
      if (args.checkIn !== undefined)
        attendance.checkIn = new Date(args.checkIn);
      if (args.checkOut !== undefined)
        attendance.checkOut = new Date(args.checkOut);
      if (args.note !== undefined) attendance.note = args.note;

      return await attendance.save();
    },
    removeAttendance: async (_: unknown, { id }: { id: string }) => {
      await Attendance.findByIdAndDelete(id);
      return true;
    },
  },
};
