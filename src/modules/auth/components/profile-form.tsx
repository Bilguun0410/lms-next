"use client"

import { useAuth } from "../hooks/useAuth"
import { useAccountForm } from "../hooks/useAccountForm"
import { useEffect } from "react";
import { useUpdateUser } from "../hooks/useUpdateUser";
import { TUpdateUser } from "../types";
import { Card } from "@/components/ui/card";
import { Controller, FormProvider } from "react-hook-form";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form } from "@/components/ui/form";
import { Spinner } from "@/components/ui/spinner";
import { InfoCard } from "@/components/ui/info-card";

export const ProfileForm = () => {
  const { user } = useAuth();
  const form = useAccountForm();
  const { handleSubmit, control, reset } = form;
  const { handleUpdateUser, loading } = useUpdateUser();

  useEffect(() => {
    if (user) {
      reset({
        name: user.name,
        email: user.email,
      });
    }
  }, [user, reset]);

  const onSubmit = (data: TUpdateUser) => {
    handleUpdateUser({ ...data, id: user?.id });
  };
  return (
    <InfoCard
      title="Profile"
      description="Update your profile information"
    >
      <InfoCard.Content>
        <Form {...form}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Form.Field
              control={control}
              name="name"
              render={({ field }) => (
                <Form.Item>
                  <Form.Label>Name</Form.Label>
                  <Form.Description>Name</Form.Description>
                  <Form.Control>
                    <Input placeholder="Name" {...field} />
                  </Form.Control>
                  <Form.Message />
                </Form.Item>
              )}
            />
            <Form.Field
              control={control}
              name="email"
              render={({ field }) => (
                <Form.Item>
                  <Form.Label>Email</Form.Label>
                  <Form.Description>Email</Form.Description>
                  <Form.Control>
                    <Input placeholder="Email" type="email" {...field} />
                  </Form.Control>
                  <Form.Message />
                </Form.Item>
              )}
            />
            <div className="flex justify-end">
              <Button type="submit" disabled={loading}>
                <Spinner show={loading} /> Update
              </Button>
            </div>
          </form>
        </Form>
      </InfoCard.Content>
    </InfoCard>
  )
}