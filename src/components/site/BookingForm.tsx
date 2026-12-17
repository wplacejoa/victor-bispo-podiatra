import { useState, type FormEvent } from "react";
import { format, startOfDay } from "date-fns";
import { ptBR } from "date-fns/locale";
import { CalendarIcon } from "lucide-react";

import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { TIME_SLOTS, bookingSchema, buildWhatsAppBookingUrl } from "@/lib/booking";
import { SERVICES } from "@/lib/clinic";
import { cn } from "@/lib/utils";

import { WhatsAppIcon } from "./WhatsAppIcon";

type Errors = Partial<Record<"service" | "date" | "time" | "name" | "note", string>>;

export function BookingForm({
  service,
  onServiceChange,
}: {
  service: string;
  onServiceChange: (value: string) => void;
}) {
  const [date, setDate] = useState<Date | undefined>();
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  function clearError(key: keyof Errors) {
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const { [key]: _removed, ...rest } = prev;
      return rest;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = bookingSchema.safeParse({ service, date, time, name, note });
    const next: Errors = {};
    if (!result.success) {
      for (const issue of result.error.issues) {
        const key = issue.path[0];
        if (
          (key === "service" || key === "date" || key === "time" || key === "name" || key === "note") &&
          !next[key]
        ) {
          next[key] = issue.message;
        }
      }
    } else if (result.data.date < startOfDay(new Date())) {
      next.date = "Escolha uma data a partir de hoje.";
    }
    setErrors(next);
    if (!result.success || Object.keys(next).length > 0) return;

    const url = buildWhatsAppBookingUrl(result.data);
    const opened = window.open(url, "_blank");
    if (opened) opened.opener = null;
    else window.location.href = url;
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 rounded-3xl border border-border bg-card p-5 shadow-soft sm:p-8"
    >
      <div className="space-y-2">
        <Label htmlFor="servico">Tipo de atendimento</Label>
        <Select
          value={service}
          onValueChange={(v) => {
            onServiceChange(v);
            clearError("service");
          }}
        >
          <SelectTrigger id="servico" className="h-12 w-full text-base" aria-invalid={!!errors.service}>
            <SelectValue placeholder="Selecione o serviço" />
          </SelectTrigger>
          <SelectContent>
            {SERVICES.map((s) => (
              <SelectItem key={s.id} value={s.name} className="py-2.5 text-base">
                {s.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.service && <p className="text-sm text-destructive">{errors.service}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="data">Data desejada</Label>
        <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
          <PopoverTrigger asChild>
            <button
              id="data"
              type="button"
              aria-invalid={!!errors.date}
              className={cn(
                "flex h-12 w-full items-center gap-3 rounded-md border border-input bg-card px-3 text-left text-base outline-hidden focus-visible:ring-3 focus-visible:ring-ring/50",
                !date && "text-muted-foreground",
              )}
            >
              <CalendarIcon className="size-5 shrink-0 text-primary" />
              {date ? format(date, "EEEE, dd 'de' MMMM", { locale: ptBR }) : "Escolha no calendário"}
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={date}
              onSelect={(d) => {
                setDate(d);
                if (d) {
                  setCalendarOpen(false);
                  clearError("date");
                }
              }}
              disabled={{ before: startOfDay(new Date()) }}
              locale={ptBR}
              className="pointer-events-auto p-3 [--cell-size:2.5rem]"
            />
          </PopoverContent>
        </Popover>
        {errors.date && <p className="text-sm text-destructive">{errors.date}</p>}
      </div>

      <fieldset className="space-y-2">
        <legend className="text-sm font-medium">Horário preferido</legend>
        <p className="text-sm text-muted-foreground">Segunda a domingo, das 09h00 às 18h00.</p>
        <div className="grid grid-cols-3 gap-2 pt-1">
          {TIME_SLOTS.map((slot) => (
            <button
              key={slot}
              type="button"
              aria-pressed={time === slot}
              onClick={() => {
                setTime(slot);
                clearError("time");
              }}
              className={cn(
                "h-12 rounded-xl border text-base font-semibold transition-colors outline-hidden focus-visible:ring-3 focus-visible:ring-ring/50",
                time === slot
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-secondary/50 text-primary hover:bg-secondary",
              )}
            >
              {slot}
            </button>
          ))}
        </div>
        {errors.time && <p className="text-sm text-destructive">{errors.time}</p>}
      </fieldset>

      <div className="space-y-2">
        <Label htmlFor="nome">Nome do paciente</Label>
        <Input
          id="nome"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            clearError("name");
          }}
          maxLength={80}
          autoComplete="name"
          placeholder="Seu nome completo"
          aria-invalid={!!errors.name}
          className="h-12 bg-card text-base"
        />
        {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="observacao">
          Observação <span className="font-normal text-muted-foreground">(opcional)</span>
        </Label>
        <Textarea
          id="observacao"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          maxLength={300}
          rows={3}
          placeholder="Ex.: sinto dor no dedão direito há uma semana."
          className="bg-card text-base"
        />
        {errors.note && <p className="text-sm text-destructive">{errors.note}</p>}
      </div>

      <button
        type="submit"
        className="flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-4 text-[0.95rem] font-bold text-whatsapp-foreground shadow-soft transition-transform hover:brightness-105 active:scale-[0.98]"
      >
        <WhatsAppIcon className="size-5 shrink-0" />
        Confirmar e Enviar para o WhatsApp
      </button>
      <p className="text-center text-sm text-muted-foreground">
        Você será levado ao WhatsApp com a mensagem pronta. O horário é confirmado pelo Victor na
        conversa.
      </p>
    </form>
  );
}
