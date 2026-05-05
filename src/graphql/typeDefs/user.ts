export const typeDefs = /* GraphQL */ `
  type User {
    id: ID!
    name: String!
    email: String!
    role: String!
    avatar: String
    createdAt: String!
    updatedAt: String!
  }

  type AuthPayload {
    token: String
    message: String
    user: User
  }

  type Query {
    users: [User!]
    user(id: ID!): User
    currentUser: User
  }

  type Mutation {
    registerUser(
      name: String!
      email: String!
      password: String!
      role: String!
    ): User!
    loginUser(email: String!, password: String!): AuthPayload
    logoutUser: Boolean!
    updateUser(
      id: ID!
      name: String
      email: String
      password: String
      role: String
      avatar: String
    ): User!
    deleteUser(id: ID!): User!
  }
`;
