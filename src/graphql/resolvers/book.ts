import { Book } from "@/models/Book";

export const resolvers = {
  Query: {
    books: async () => {
      return await Book.find();
    },
    book: async (_: unknown, { id }: { id: string }) => {
      return await Book.findById(id);
    },
  },
  Mutation: {
    addBook: async (
      _: unknown,
      { title, author }: { title: string; author: string },
    ) => {
      const book = new Book({ title, author });
      return await book.save();
    },
    updateBook: async (
      _: unknown,
      { id, title, author }: { id: string; title?: string; author?: string },
    ) => {
      const book = await Book.findById(id);
      if (book) {
        if (title) book.title = title;
        if (author) book.author = author;
        return await book.save();
      }
      return null;
    },
    removeBooks: async (_: unknown, { ids }: { ids: string[] }) => {
      await Book.deleteMany({ _id: { $in: ids } });
      return true;
    },
  },
};
