import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { services } from "@/data/services";

const quoteRequestSchema = z.object({
  name: z.string().trim().min(2, "Ange ditt namn.").max(100, "Namnet får vara högst 100 tecken."),
  company: z.string().trim().max(150, "Företagsnamnet får vara högst 150 tecken."),
  email: z.string().trim().email("Ange en giltig e-postadress.").max(255, "E-postadressen får vara högst 255 tecken."),
  phone: z.string().trim().max(30, "Telefonnumret får vara högst 30 tecken."),
  service: z.string().min(1, "Välj vilket område förfrågan gäller."),
  location: z.string().trim().max(200, "Platsen får vara högst 200 tecken."),
  timeline: z.string().trim().max(200, "Tidplanen får vara högst 200 tecken."),
  message: z.string().trim().min(20, "Beskriv projektet med minst 20 tecken.").max(3000, "Beskrivningen får vara högst 3 000 tecken."),
  website: z.string().max(0),
});

type QuoteRequest = z.infer<typeof quoteRequestSchema>;
type FormErrors = Partial<Record<keyof QuoteRequest, string>>;

const emptyForm: QuoteRequest = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  location: "",
  timeline: "",
  message: "",
  website: "",
};

const QuoteRequestSection = () => {
  const { toast } = useToast();
  const [form, setForm] = useState<QuoteRequest>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const updateField = (field: keyof QuoteRequest, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setIsSent(false);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = quoteRequestSchema.safeParse(form);

    if (!result.success) {
      const nextErrors: FormErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof QuoteRequest;
        if (!nextErrors[field]) nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);
    setIsSent(false);
    try {
      const { data, error } = await supabase.functions.invoke("submit-quote-request", {
        body: result.data,
      });
      if (error) throw error;
      if (!data?.success) throw new Error("Offertförfrågan kunde inte sparas.");

      setForm(emptyForm);
      setErrors({});
      setIsSent(true);
      toast({
        title: "Offertförfrågan är skickad",
        description: "Tack! Din förfrågan är sparad och Lynx återkommer till dig.",
      });
    } catch {
      toast({
        title: "Förfrågan kunde inte skickas",
        description: "Ingen bekräftelse har skapats. Försök igen eller ring 070-889 65 88.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const fieldError = (field: keyof QuoteRequest) =>
    errors[field] ? <p className="mt-1.5 text-sm text-destructive">{errors[field]}</p> : null;

  return (
    <section id="offertforfragan" className="mb-14 scroll-mt-28 rounded-lg border border-border bg-secondary/40 p-6 md:p-10">
      <div className="mb-8 max-w-2xl">
        <p className="mb-2 font-body text-sm font-semibold uppercase tracking-widest text-accent">Direkt förfrågan</p>
        <h2 className="mb-3 font-heading text-2xl font-bold text-foreground md:text-3xl">Begär offert på naturvård och inventering</h2>
        <p className="leading-relaxed text-muted-foreground">
          Beskriv ditt projekt så får du förslag på lämpligt upplägg. Din förfrågan sparas direkt och du får en bekräftelse när den har tagits emot.
        </p>
      </div>

      {isSent && (
        <div role="status" className="mb-6 flex items-start gap-3 rounded-md border border-primary/30 bg-card p-4 text-foreground">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <p><strong>Tack för din förfrågan!</strong> Den är sparad och Lynx återkommer till dig.</p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="grid gap-5 md:grid-cols-2">
        <div>
          <Label htmlFor="quote-name">Namn *</Label>
          <Input id="quote-name" name="name" autoComplete="name" value={form.name} onChange={(e) => updateField("name", e.target.value)} maxLength={100} required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "quote-name-error" : undefined} className="mt-1.5 bg-card" />
          <div id="quote-name-error">{fieldError("name")}</div>
        </div>
        <div>
          <Label htmlFor="quote-company">Företag eller organisation</Label>
          <Input id="quote-company" name="company" autoComplete="organization" value={form.company} onChange={(e) => updateField("company", e.target.value)} maxLength={150} className="mt-1.5 bg-card" />
          {fieldError("company")}
        </div>
        <div>
          <Label htmlFor="quote-email">E-post *</Label>
          <Input id="quote-email" name="email" type="email" autoComplete="email" value={form.email} onChange={(e) => updateField("email", e.target.value)} maxLength={255} required aria-invalid={Boolean(errors.email)} className="mt-1.5 bg-card" />
          {fieldError("email")}
        </div>
        <div>
          <Label htmlFor="quote-phone">Telefon</Label>
          <Input id="quote-phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={(e) => updateField("phone", e.target.value)} maxLength={30} className="mt-1.5 bg-card" />
          {fieldError("phone")}
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="quote-service">Vad gäller förfrågan? *</Label>
          <Select value={form.service} onValueChange={(value) => updateField("service", value)}>
            <SelectTrigger id="quote-service" aria-invalid={Boolean(errors.service)} className="mt-1.5 bg-card">
              <SelectValue placeholder="Välj tjänst eller område" />
            </SelectTrigger>
            <SelectContent>
              {services.map((service) => (
                <SelectItem key={service.slug} value={service.slug}>{service.title}</SelectItem>
              ))}
              <SelectItem value="ovisst">Vet inte – hjälp mig välja</SelectItem>
            </SelectContent>
          </Select>
          {fieldError("service")}
        </div>
        <div>
          <Label htmlFor="quote-location">Plats eller fastighet</Label>
          <Input id="quote-location" name="location" value={form.location} onChange={(e) => updateField("location", e.target.value)} maxLength={200} placeholder="Till exempel kommun eller fastighetsbeteckning" className="mt-1.5 bg-card" />
          {fieldError("location")}
        </div>
        <div>
          <Label htmlFor="quote-timeline">Önskad tidplan</Label>
          <Input id="quote-timeline" name="timeline" value={form.timeline} onChange={(e) => updateField("timeline", e.target.value)} maxLength={200} placeholder="Till exempel vår 2027 eller inför planerad avverkning" className="mt-1.5 bg-card" />
          {fieldError("timeline")}
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="quote-message">Beskriv projektet *</Label>
          <Textarea id="quote-message" name="message" value={form.message} onChange={(e) => updateField("message", e.target.value)} maxLength={3000} rows={6} required aria-invalid={Boolean(errors.message)} placeholder="Berätta om områdets storlek, aktuella förhållanden, planerad åtgärd och vad du behöver hjälp med." className="mt-1.5 resize-none bg-card" />
          <div className="flex items-start justify-between gap-4">
            <div>{fieldError("message")}</div>
            <p className="mt-1.5 shrink-0 text-xs text-muted-foreground">{form.message.length}/3 000</p>
          </div>
        </div>
        <div className="absolute -left-[9999px]" aria-hidden="true">
          <Label htmlFor="quote-website">Webbplats</Label>
          <Input id="quote-website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => updateField("website", e.target.value)} />
        </div>
        <div className="md:col-span-2">
          <Button type="submit" size="lg" className="w-full md:w-auto" disabled={isSubmitting}>
            {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
            {isSubmitting ? "Skickar förfrågan..." : "Skicka offertförfrågan"}
          </Button>
          <p className="mt-3 text-sm text-muted-foreground">Dina uppgifter används för att hantera din offertförfrågan.</p>
        </div>
      </form>
    </section>
  );
};

export default QuoteRequestSection;
