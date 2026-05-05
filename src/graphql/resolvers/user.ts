import { User } from "@/models/User";
import { signToken, verifyToken } from "@/lib/jwt";

export const resolvers = {
  Query: {
    users: async () => {
      return await User.find();
    },
    user: async (_: unknown, { id }: { id: string }) => {
      return await User.findById(id);
    },
    currentUser: async (_: unknown, __: unknown, { token }: { token: string | null }) => {
      if (!token) return null;

      const profile = await verifyToken(token);
      if (!profile) return null;

      return await User.findById(profile.id as string);
    },
  },
  Mutation: {
    registerUser: async (
      _: unknown,
      {
        name,
        email,
        password,
        role,
      }: { name: string; email: string; password: string; role: string },
    ) => {
      const user = new User({ name, email, password, role });
      return await user.save();
    },
    loginUser: async (
      _: unknown,
      { email, password }: { email: string; password: string },
    ) => {
      const user = await User.findOne({ email });

      if (user && user.password === password) {
        const token = await signToken({ id: user._id.toString() });

        return {
          token,
          message: "Login successful",
          user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
          },
        };
      }
      throw new Error("Invalid credentials");
    },
    logoutUser: async () => {
      // Token invalidation is handled client-side (localStorage cleared)
      return true;
    },
    updateUser: async (
      _: unknown,
      {
        id,
        name,
        email,
        password,
        role,
        avatar,
      }: {
        id: string;
        name?: string;
        email?: string;
        password?: string;
        role?: string;
        avatar?: string;
      },
    ) => {
      const user = await User.findById(id);
      if (user) {
        if (name) user.name = name;
        if (email) user.email = email;
        if (password) user.password = password;
        if (role) user.role = role;
        if (avatar) user.avatar = avatar;
        return await user.save();
      }
      return null;
    },
    deleteUser: async (_: unknown, { id }: { id: string }) => {
      const user = await User.findById(id);
      if (user) {
        await user.deleteOne();
        return user;
      }
      return null;
    },
  },
};
