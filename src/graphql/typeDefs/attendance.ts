export const typeDefs = /* GraphQL */ `
  type Attendance {
    id: ID!
    userId: ID!
    date: String!
    status: AttendanceStatus!
    checkIn: String
    checkOut: String
    note: String
    createdAt: String!
    updatedAt: String!
  }

  enum AttendanceStatus {
    present
    absent
    late
  }

  type Query {
    attendances: [Attendance!]
    attendance(id: ID!): Attendance
    attendancesByUser(userId: ID!): [Attendance!]
  }

  type Mutation {
    addAttendance(
      userId: ID!
      date: String!
      status: AttendanceStatus
      checkIn: String
      checkOut: String
      note: String
    ): Attendance!
    updateAttendance(
      id: ID!
      status: AttendanceStatus
      checkIn: String
      checkOut: String
      note: String
    ): Attendance
    removeAttendance(id: ID!): Boolean!
  }
`;
