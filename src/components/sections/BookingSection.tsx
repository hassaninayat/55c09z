import { useState } from "react"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Mail, User, Clock, CalendarDays, Palette } from "lucide-react"
import FormInput from "@/components/forms/FormInput"
import { toast } from "react-hot-toast"
import { useForm } from "react-hook-form"

type BookingFormData = {
  fullName: string
  email: string
  service: string
  date: Date | null
  time: string
}

const SERVICE_OPTIONS = [
  { value: "brand-identity", label: "Brand Identity Design" },
  { value: "social-media", label: "Social Media Graphics" },
  { value: "web-design", label: "Website/UX Design" },
  { value: "illustration", label: "Custom Illustration" },
  { value: "presentation", label: "Presentation Design" },
]

const TIME_SLOTS: (date: Date) => string[] = (date) => {
  // Sample logic: different time slots on weekends vs weekdays
  const weekdays = [
    "09:00 AM", "10:00 AM", "11:00 AM",
    "2:00 PM", "3:00 PM", "4:00 PM"
  ]
  const weekends = [
    "11:00 AM", "1:00 PM",
    "3:00 PM"
  ]
  // 0 - Sunday, 6 - Saturday
  if (!date) return []
  const d = date.getDay()
  return d === 0 || d === 6 ? weekends : weekdays
}

const defaultValues: BookingFormData = {
  fullName: "",
  email: "",
  service: "",
  date: null,
  time: ""
}

function BookingSection() {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting }
  } = useForm<BookingFormData>({ defaultValues })

  const [submitted, setSubmitted] = useState(false)
  const selectedDate = watch("date")
  const selectedService = watch("service")

  const availableTimeSlots = selectedDate ? TIME_SLOTS(selectedDate) : []
  const onSubmit = async (data: BookingFormData) => {
    setSubmitted(false)
    await new Promise((res) => setTimeout(res, 1800))
    setSubmitted(true)
    toast.success("Booking request submitted!")
    reset()
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section
      id="booking"
      aria-labelledby="booking-title"
      className="relative z-10 py-20 px-4 sm:px-6 lg:px-0 bg-gradient-to-br from-blue-900/90 via-slate-900/90 to-blue-950/95 dark:from-blue-950/95 dark:to-black"
    >
      <div className="flex flex-col items-center max-w-2xl mx-auto">
        <Card className="w-full shadow-2xl shadow-blue-500/10 border border-white/10 bg-white/50 dark:bg-white/5 backdrop-blur-xl rounded-3xl">
          <CardHeader className="pb-0">
            <CardTitle
              id="booking-title"
              className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-2"
            >
              <Palette className="h-6 w-6 text-blue-700 dark:text-blue-400" />
              Book a Project Consultation
            </CardTitle>
            <p className="mt-1 text-slate-800 dark:text-slate-200 text-base font-medium">
              Ready to bring your visual ideas to life? Schedule a consultation &mdash; select your preferred service, date, and time. Let’s co-create!
            </p>
          </CardHeader>
          <CardContent className="pt-6">
            <form
              className="space-y-6"
              onSubmit={handleSubmit(onSubmit)}
              autoComplete="off"
              aria-describedby="booking-form"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="fullName" className="text-slate-900 dark:text-white flex items-center gap-1">
                    <User className="h-4 w-4 mr-1 text-blue-600 dark:text-blue-400" /> Full Name
                  </Label>
                  <FormInput
                    id="fullName"
                    autoComplete="name"
                    {...register("fullName", { required: "Please enter your name" })}
                    placeholder="E.g. Jamie Taylor"
                    error={!!errors.fullName}
                    aria-invalid={!!errors.fullName}
                  />
                  {errors.fullName && (
                    <p className="text-xs mt-1 text-red-600">{errors.fullName.message}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="email" className="text-slate-900 dark:text-white flex items-center gap-1">
                    <Mail className="h-4 w-4 mr-1 text-blue-600 dark:text-blue-400" /> Email Address
                  </Label>
                  <FormInput
                    id="email"
                    type="email"
                    autoComplete="email"
                    {...register("email", {
                      required: "Please enter your email",
                      pattern: {
                        value: /^\S+@\S+\.\S{2,}$/,
                        message: "Please enter a valid email",
                      },
                    })}
                    placeholder="you@email.com"
                    error={!!errors.email}
                  />
                  {errors.email && (
                    <p className="text-xs mt-1 text-red-600">{errors.email.message}</p>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <Label htmlFor="service" className="text-slate-900 dark:text-white flex items-center gap-1">
                    <Palette className="h-4 w-4 mr-1 text-blue-600 dark:text-blue-400" /> Service
                  </Label>
                  <Select
                    onValueChange={val => setValue("service", val, { shouldValidate: true })}
                    value={selectedService}
                  >
                    <SelectTrigger
                      className="w-full border border-slate-200 dark:border-slate-700 bg-white/90 dark:bg-slate-950/60 shadow"
                      aria-label="Select design service"
                      id="service"
                    >
                      <SelectValue placeholder="Select a Service" />
                    </SelectTrigger>
                    <SelectContent className="z-30">
                      {SERVICE_OPTIONS.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.service && (
                    <p className="text-xs mt-1 text-red-600">Please select a service</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="date" className="text-slate-900 dark:text-white flex items-center gap-1">
                    <CalendarDays className="h-4 w-4 mr-1 text-blue-600 dark:text-blue-400" /> Date
                  </Label>
                  <div className="relative w-full">
                    <Calendar
                      selected={selectedDate}
                      onSelect={date => setValue("date", date, { shouldValidate: true })}
                      mode="single"
                      disablePast
                      aria-label="Choose a date"
                      className="bg-white/90 dark:bg-slate-900/90 border rounded-lg shadow p-1"
                    />
                  </div>
                  {errors.date && (
                    <p className="text-xs mt-1 text-red-600">Please select a date</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="time" className="text-slate-900 dark:text-white flex items-center gap-1">
                    <Clock className="h-4 w-4 mr-1 text-blue-600 dark:text-blue-400" /> Time
                  </Label>
                  <RadioGroup
                    aria-label="Select Time Slot"
                    defaultValue=""
                    className="flex flex-col gap-2 py-2"
                    onValueChange={val => setValue("time", val, { shouldValidate: true })}
                    value={watch("time")}
                    id="time"
                  >
                    {availableTimeSlots.length === 0 && (
                      <span className="text-xs text-slate-500 dark:text-slate-300 pt-2">
                        Select a date to see available times.
                      </span>
                    )}
                    {availableTimeSlots.map(slot => (
                      <Label
                        key={slot}
                        className={`flex items-center space-x-2 rounded-lg px-4 py-1.5 cursor-pointer transition border border-transparent focus-within:ring-2 ring-blue-300 dark:ring-blue-700
                        bg-slate-50 dark:bg-slate-900
                        hover:border-blue-600 dark:hover:border-blue-400
                        ${watch("time") === slot ? "bg-blue-500/10 border-blue-700 dark:border-blue-300" : ""}
                        `}
                        htmlFor={slot}
                      >
                        <RadioGroupItem value={slot} id={slot} />
                        <span>{slot}</span>
                      </Label>
                    ))}
                  </RadioGroup>
                  {errors.time && (
                    <p className="text-xs mt-1 text-red-600">Please select a time</p>
                  )}
                </div>
              </div>
              <div className="pt-2 md:pt-4 flex gap-3 flex-wrap">
                <Button
                  type="submit"
                  size="lg"
                  className="rounded-xl bg-gradient-to-r from-blue-700 via-blue-500 to-emerald-500 text-white shadow-lg transition hover:shadow-xl hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-blue-300 font-semibold min-w-[160px] disabled:opacity-60"
                  aria-label="Submit booking request"
                  disabled={isSubmitting || submitted}
                  data-variant="filled"
                >
                  {isSubmitting ? "Submitting..." : submitted ? "Submitted ✔" : "Request Booking"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="rounded-xl font-semibold border-blue-200 dark:border-blue-800"
                  onClick={() => reset()}
                  aria-label="Reset booking form"
                  disabled={isSubmitting}
                >
                  Reset
                </Button>
              </div>
            </form>
          </CardContent>
          {submitted && (
            <div
              className="px-8 pb-5 pt-3 text-center animate-in fade-in slide-in-from-top-4"
              aria-live="polite"
            >
              <div className="text-green-700 dark:text-green-400 font-semibold text-lg flex items-center justify-center gap-2">
                <Palette className="h-5 w-5" /> Thank you! Your request has been received.
              </div>
              <p className="text-slate-600 dark:text-slate-200 text-sm">
                I&apos;ll be in touch soon to confirm your appointment.
              </p>
            </div>
          )}
        </Card>
      </div>
    </section>
  )
}

export default BookingSection