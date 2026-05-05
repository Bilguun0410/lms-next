import { gql } from "@apollo/client";

const GET_CURRENT_USER = gql`
  query getCurrentUser {
    currentUser {
      id
      name
      email
      role
      avatar
      createdAt
      updatedAt
    }
  }
`;

export { GET_CURRENT_USER };
