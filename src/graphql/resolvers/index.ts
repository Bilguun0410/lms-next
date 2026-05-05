import { resolvers as bookResolvers } from "./book";
import { resolvers as userResolvers } from "./user";
import { resolvers as attendanceResolvers } from "./attendance";

export const resolvers = {
  Query: {
    ...bookResolvers.Query,
    ...userResolvers.Query,
    ...attendanceResolvers.Query,
  },
  Mutation: {
    ...bookResolvers.Mutation,
    ...userResolvers.Mutation,
    ...attendanceResolvers.Mutation,
  },
};
