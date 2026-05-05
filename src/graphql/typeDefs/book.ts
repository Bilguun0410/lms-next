export const typeDefs = /* GraphQL */ `
  type Book {
    id: ID!
    title: String!
    author: String!
    createdAt: String!
    updatedAt: String!
  }

  type Query {
    books: [Book!]
    book(id: ID!): Book
  }

  type Mutation {
    addBook(title: String!, author: String!): Book!
    updateBook(id: ID!, title: String, author: String): Book!
    removeBooks(ids: [ID!]): Boolean!
  }
`;
