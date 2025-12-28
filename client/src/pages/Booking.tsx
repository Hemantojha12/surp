import { Layout } from "@/components/Layout";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { api } from "@shared/routes";
import { useCreateBooking } from "@/hooks/use-bookings";
import { Button } from "@/components/Button";
import { motion } from "framer-motion";
import { z } from "zod";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

// Booking schema based on the backend requirements
const bookingSchema = api.bookings.create.input;
type BookingFormValues = z.infer<typeof bookingSchema>;

export default function Booking() {
  const { mutate, isPending } = useCreateBooking();
  const [date, setDate] = useState<Date | undefined>(undefined);

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      status: "pending",
      serviceType: "photography"
    }
  });

  const onSubmit = (data: BookingFormValues) => {
    if (!date) {
      form.setError("date", { message: "Date is required" });
      return;
    }
    // Need to use the date state as react-hook-form integration with complex 3rd party UI can be tricky
    mutate({ ...data, date: date });
  };

  return (
    <Layout>
      <div className="bg-black min-h-screen py-24">
        <div className="container mx-auto px-6 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-center mb-12">
              <h1 className="font-display text-5xl font-bold mb-4">Book Your Session</h1>
              <p className="text-gray-400">Tell us about your event and let's make magic happen.</p>
            </div>

            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 bg-zinc-950 p-8 md:p-12 border border-white/10 shadow-2xl">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Full Name</label>
                  <input
                    {...form.register("name")}
                    className="w-full bg-black border border-zinc-800 p-4 text-white focus:outline-none focus:border-white transition-colors"
                    placeholder="John Doe"
                  />
                  {form.formState.errors.name && (
                    <p className="text-red-500 text-xs mt-1">{form.formState.errors.name.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Email Address</label>
                  <input
                    {...form.register("email")}
                    className="w-full bg-black border border-zinc-800 p-4 text-white focus:outline-none focus:border-white transition-colors"
                    placeholder="john@example.com"
                  />
                  {form.formState.errors.email && (
                    <p className="text-red-500 text-xs mt-1">{form.formState.errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">Service Type</label>
                <div className="grid grid-cols-2 gap-4">
                  {['photography', 'videography'].map((type) => (
                    <label 
                      key={type}
                      className={cn(
                        "cursor-pointer border p-4 text-center transition-all hover:bg-white/5",
                        form.watch('serviceType') === type 
                          ? "bg-white text-black border-white font-bold" 
                          : "bg-black border-zinc-800 text-gray-400"
                      )}
                    >
                      <input 
                        type="radio" 
                        value={type} 
                        {...form.register("serviceType")} 
                        className="hidden" 
                      />
                      <span className="capitalize">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-2 flex flex-col">
                <label className="text-sm font-medium text-gray-300">Preferred Date</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <button
                      type="button"
                      className={cn(
                        "w-full flex items-center justify-start text-left bg-black border border-zinc-800 p-4 hover:border-white/50 transition-colors focus:outline-none",
                        !date && "text-gray-500"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {date ? format(date, "PPP") : <span>Pick a date</span>}
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-zinc-900 border-zinc-800 text-white" align="start">
                    <DayPicker
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      initialFocus
                      disabled={(date) => date < new Date()}
                      className="bg-zinc-900 text-white border-zinc-800 p-4"
                      modifiersStyles={{
                        selected: { backgroundColor: 'white', color: 'black' }
                      }}
                    />
                  </PopoverContent>
                </Popover>
                {form.formState.errors.date && (
                  <p className="text-red-500 text-xs mt-1">Please select a date</p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">Additional Notes</label>
                <textarea
                  {...form.register("notes")}
                  rows={4}
                  className="w-full bg-black border border-zinc-800 p-4 text-white focus:outline-none focus:border-white transition-colors resize-none"
                  placeholder="Tell us about your venue, vision, or any specific requirements..."
                />
              </div>

              <Button 
                type="submit" 
                className="w-full" 
                size="lg"
                isLoading={isPending}
              >
                {isPending ? "Submitting..." : "Confirm Booking Request"}
              </Button>
              
              <p className="text-xs text-center text-gray-500 mt-4">
                This is a request only. We will confirm availability via email within 24 hours.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
