"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { FieldDescription, FieldGroup, Field } from "@/components/ui/field";
import Link from "next/link";
import { useLoginForm } from "../hooks/useLoginForm";
import { useLogin } from "../hooks/useLogin";
import { TLoginUser } from "../types";
import { IconBrandGoogle } from "@tabler/icons-react";
import { Form, Spinner } from "@/components/ui";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const { form } = useLoginForm();
  const { control } = form;
  const { handleLogin, loading } = useLogin();

  const {
    handleSubmit,
    formState: { errors },
  } = form;

  const onSubmit = async (data: TLoginUser) => {
    await handleLogin(data);
  };

  return (
    <div className={cn("flex flex-col gap-6 z-3", className)} {...props}>
      <Card className="bg-background">
        <Card.Header>
          <Card.Title>Login</Card.Title>
          <Card.Description>
            Enter your credentials to access your account.
          </Card.Description>
        </Card.Header>
        <Card.Content>
          <Form {...form}>
            <form onSubmit={handleSubmit(onSubmit)}>
              <FieldGroup>
                <Form.Field
                  name="email"
                  control={control}
                  render={({ field }) => (
                    <Form.Item>
                      <Form.Label htmlFor="email">Email</Form.Label>
                      <Input
                        id="email"
                        type="email"
                        autoComplete="username"
                        placeholder="name@example.com"
                        {...field}
                      />
                      <Form.Message />
                    </Form.Item>
                  )}
                />
                <Form.Field
                  name="password"
                  control={control}
                  render={({ field }) => (
                    <Form.Item>
                      <div className="flex items-center">
                        <Form.Label htmlFor="password">Password</Form.Label>
                        <Button
                          variant={"link"}
                          className="ml-auto inline-block text-xs hover:bg-transparent hover:underline underline-offset-4"
                        >
                          <Link href="/forgot-password">
                            Forgot your password?
                          </Link>
                        </Button>
                      </div>
                      <Input
                        id="password"
                        type="password"
                        placeholder="Password"
                        autoComplete="current-password"
                        {...field}
                      />
                      <Form.Message />
                    </Form.Item>
                  )}
                />
                <Field>
                  <Button type="submit" disabled={loading}>
                    {loading ? <Spinner /> : "Login"}
                  </Button>
                  {/* <Button variant="outline" type="button">
                    Login with Google <IconBrandGoogle />
                  </Button> */}
                  <FieldDescription className="text-center">
                    Don&apos;t have an account?{" "}
                    <Link href="/sign-up">Sign up</Link>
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
