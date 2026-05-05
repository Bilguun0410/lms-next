"use client";

import { Card } from "@/components/ui/card";
import { useRegister } from "../hooks/useRegister";
import { useSignUpForm } from "../hooks/useSignUpForm";
import { TSignupForm } from "../types";
import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { FieldDescription, FieldGroup, Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { IconBrandGoogle } from "@tabler/icons-react";
import { Form, Spinner } from "@/components/ui";
import { PasswordStrength } from "./password-strength";

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const { form } = useSignUpForm();
  const { handleSubmit } = form;
  const { handleRegister, loading } = useRegister();

  const onSubmit = async (data: TSignupForm) => {
    const { reTypePassword, ...registerData } = data;
    await handleRegister(registerData);
  };

  return (
    <div className={cn("flex flex-col gap-6 z-3", className)} {...props}>
      <Card className="bg-background">
        <Card.Header>
          <Card.Title>Create an account</Card.Title>
          <Card.Description>
            Enter your information below to create your account
          </Card.Description>
        </Card.Header>
        <Card.Content>
          <Form {...form}>
            <form onSubmit={handleSubmit(onSubmit)}>
              <FieldGroup className="gap-y-3">
                <Form.Field
                  name="name"
                  control={form.control}
                  render={({ field }) => (
                    <Form.Item>
                      <Form.Label htmlFor="name">Name</Form.Label>
                      <Input id="name" placeholder="Full Name" {...field} />
                      <Form.Message />
                    </Form.Item>
                  )}
                />
                <Form.Field
                  name="email"
                  control={form.control}
                  render={({ field }) => (
                    <Form.Item>
                      <Form.Label htmlFor="email">Email</Form.Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="name@example.com"
                        {...field}
                      />
                      <Form.Message />
                    </Form.Item>
                  )}
                />
                <Form.Field
                  name="password"
                  control={form.control}
                  render={({ field }) => (
                    <Form.Item>
                      <Form.Label htmlFor="password">Password</Form.Label>
                      <Input
                        id="password"
                        type="password"
                        autoComplete="new-password"
                        placeholder="Password"
                        {...field}
                      />
                      <Form.Message />
                    </Form.Item>
                  )}
                />
                <Form.Field
                  name="reTypePassword"
                  control={form.control}
                  render={({ field }) => (
                    <Form.Item>
                      <Form.Label htmlFor="reTypePassword">
                        Re-type Password
                      </Form.Label>
                      <Input
                        id="reTypePassword"
                        type="password"
                        autoComplete="new-password"
                        placeholder="Re-type Password"
                        {...field}
                      />
                    </Form.Item>
                  )}
                />
                <PasswordStrength
                  value={form.watch("password")}
                  reTypeValue={form.watch("reTypePassword")}
                />
                <Field>
                  <Button type="submit" disabled={loading}>
                    {loading ? <Spinner /> : "Sign up"}
                  </Button>
                  {/* <Button variant="outline" type="button">
                    Signup with Google <IconBrandGoogle />
                  </Button> */}
                  <FieldDescription className="text-center">
                    Already have an account? <Link href="/login">Login</Link>
                  </FieldDescription>
                </Field>
              </FieldGroup>
            </form>
          </Form>
        </Card.Content>
      </Card>
    </div>
  );
}
