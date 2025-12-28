import { useMutation } from "@tanstack/react-query";
import { api, type errorSchemas } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

type InsertBooking = z.infer<typeof api.bookings.create.input>;

export function useCreateBooking() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertBooking) => {
      const res = await fetch(api.bookings.create.path, {
        method: api.bookings.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = await res.json() as z.infer<typeof errorSchemas.validation>;
          throw new Error(error.message);
        }
        throw new Error("Failed to submit booking");
      }

      return await res.json();
    },
    onSuccess: () => {
      toast({
        title: "Booking Request Sent",
        description: "We will contact you shortly to confirm details.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
