import { gql } from "@apollo/client";

const SIGNUP_USER = gql`
  mutation register(
    $name: String!
    $email: String!
    $password: String!
    $role: String!
  ) {
    registerUser(name: $name, email: $email, password: $password, role: $role) {
      id
      name
      email
      role
    }
  }
`;

const LOGIN_USER = gql`
  mutation LoginUser($email: String!, $password: String!) {
    loginUser(email: $email, password: $password) {
      token
      message
      user {
        id
        name
        email
        role
      }
    }
  }
`;

const LOGOUT_USER = gql`
  mutation LogoutUser {
    logoutUser
  }
`;

const UPDATE_USER = gql`
  mutation UpdateUser(
    $id: ID!
    $name: String
    $email: String
    $password: String
    $role: String
    $avatar: String
  ) {
    updateUser(
      id: $id
      name: $name
      email: $email
      password: $password
      role: $role
      avatar: $avatar
    ) {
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

export { SIGNUP_USER, LOGIN_USER, LOGOUT_USER, UPDATE_USER };
