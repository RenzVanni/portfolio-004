"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { email, z } from "zod";

const formSchema = z.object({
  name: z.string().trim(),
  email: z.email().trim(),
  subject: z.string().trim(),
  context: z.string().trim(),
});

export const messageForm = () => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      context: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    const { name, email, subject, context } = values;
    const response = await fetch(`${process.env.VITE_DOMAIN}`, {
      method: "POST",
      body: JSON.stringify(values),
    });
    if (response.status == 200) {
      toast.success("Message Sent");
    }
  };

  return { form, onSubmit };
};
