import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Loader2, Linkedin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const ContactSection = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const { data, error } = await supabase.functions.invoke("send-contact-email", {
        body: form
      });
      if (error) throw error;
      toast({
        title: "Meddelande skickat!",
        description: "Tack för att du hör av dig. Jag återkommer så snart jag kan."
      });
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      console.error("Contact form error:", err);
      toast({
        title: "Något gick fel",
        description: "Meddelandet kunde inte skickas. Försök igen senare.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-secondary/40">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold tracking-widest text-accent uppercase mb-2 font-body">
            Begär offert
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
            Kontakt
          </h2>
          <p className="text-muted-foreground font-body mt-4 max-w-2xl mx-auto leading-relaxed">
            Beskriv ditt projekt så återkommer jag med förslag på upplägg, tidplan och pris för
            naturvärdesinventering, fågelinventering, artskyddsutredning eller skoglig rådgivning.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 max-w-5xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Input
                aria-label="Ditt namn"
                placeholder="Ditt namn"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                maxLength={100}
                className="bg-card" />

            </div>
            <div>
              <Input
                type="email"
                aria-label="E-postadress"
                placeholder="E-postadress"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                maxLength={255}
                className="bg-card" />

            </div>
            <div>
              <Input
                type="tel"
                aria-label="Telefonnummer"
                placeholder="Telefonnummer"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                maxLength={20}
                className="bg-card" />

            </div>
            <div>
              <Textarea
                aria-label="Berätta kort om ditt projekt"
                placeholder="Berätta kort om ditt projekt – område, omfattning och tidplan"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
                maxLength={1000}
                rows={5}
                className="bg-card resize-none" />

            </div>
            <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
              {isSubmitting ?
              <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Skickar...
                </> :

              "Begär offert"
              }
            </Button>
          </form>

          <div className="flex flex-col justify-center space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-heading font-semibold text-foreground mb-1">E-post</h4>
                <a
                  href="mailto:lynx@beverskog.com"
                  className="text-muted-foreground text-sm font-body hover:text-primary transition-colors"
                >
                  lynx@beverskog.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-heading font-semibold text-foreground mb-1">Telefon</h4>
                <a
                  href="tel:+46708896588"
                  className="text-muted-foreground text-sm font-body hover:text-primary transition-colors"
                >
                  070-889 65 88
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-heading font-semibold text-foreground mb-1">Plats</h4>
                <p className="text-muted-foreground text-sm font-body">
                  Sverige
                  <br />
                  Tillgänglig för uppdrag i hela landet
                </p>
                <a
                  href="https://maps.google.com/maps?cid=18332369266630285630"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  <MapPin className="w-4 h-4" />
                  Hitta oss på Google Maps
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                <Linkedin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-heading font-semibold text-foreground mb-1">LinkedIn</h4>
                <a
                  href="https://www.linkedin.com/company/beverskog-consulting-ab/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground text-sm font-body hover:text-primary transition-colors"
                >
                  Beverskog Consulting AB på LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);
};

export default ContactSection;