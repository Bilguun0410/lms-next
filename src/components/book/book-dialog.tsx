"use client"

import { Controller, Form, FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { Dialog } from "../ui/dialog";
import { Field, FieldGroup } from "../ui/field";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import { useCallback, useState } from "react";

const ADD_BOOK = gql`
  mutation AddBook($title: String!, $author: String!) {
    addBook(title: $title, author: $author) {
      id
      title
      author
    }
  }
`;

const bookSchema = z.object({
  title: z.string().min(1, "Title is required"),
  author: z.string().min(1, "Author is required"),
});

type TAddBookMutation = {
  addBook: {
    id: string;
    title: string;
    author: string;
  };
};

type TBookSchema = z.infer<typeof bookSchema>;

const BookDialog = () => {
  const [open, setOpen] = useState(false);
  const [addBook] = useMutation<TAddBookMutation>(ADD_BOOK);
  const form = useForm<TBookSchema>({
    resolver: zodResolver(bookSchema),
    defaultValues: {
      title: "",
      author: "",
    },
  });

  const onSubmit: SubmitHandler<TBookSchema> = useCallback((data) => {
    addBook({
      variables: data,
      onCompleted: () => {
        setOpen(false);
      },
      refetchQueries: ["GetBooks"],
    });
  }, [addBook]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Dialog.Trigger>Add book</Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Header>
          <Dialog.Title>Add book</Dialog.Title>
        </Dialog.Header>
        <FormProvider {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                control={form.control}
                name="title"
                render={({ field, fieldState }) => (
                  <Field data-invalid={!!fieldState.invalid}>
                    <Input
                      {...field}
                      placeholder="Title"
                    />
                  </Field>
                )}
              />
              <Controller
                control={form.control}
                name="author"
                render={({ field, fieldState }) => (
                  <Field data-invalid={!!fieldState.invalid}>
                    <Input
                      {...field}
                      placeholder="Author"
                    />
                  </Field>
                )}
              />
              <Button type="submit">Add book</Button>
            </FieldGroup>
          </form>
        </FormProvider>
      </Dialog.Content>
    </Dialog>
  );
};

export default BookDialog;