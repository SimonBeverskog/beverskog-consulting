import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const serviceNames: Record<string, string> = {
  naturvardesinventering: "Naturvärdesinventering (NVI)",
  fagelinventeringar: "Fågelinventeringar",
  artinventeringar: "Artinventeringar & artskydd",
  nyckelbiotoper: "Nyckelbiotoper & naturvärden",
  hansynsforslag: "Hänsyns- & åtgärdsförslag",
  "strategisk-radgivning": "Strategisk rådgivning",
  utbildningar: "Utbildningar & föreläsningar",
  "mkb-exploateringsunderlag": "MKB & exploateringsunderlag",
  ovisst: "Vet inte – hjälp mig välja",
};

const jsonResponse = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

const textValue = (value: unknown, maxLength: number) =>
  typeof value === "string" && value.trim().length <= maxLength ? value.trim() : null;

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return jsonResponse({ error: "Metoden stöds inte." }, 405);

  try {
    const body = await req.json();

    // Honeypot: return normally without storing automated spam.
    if (typeof body.website === "string" && body.website.length > 0) {
      return jsonResponse({ success: true });
    }

    const name = textValue(body.name, 100);
    const company = textValue(body.company ?? "", 150);
    const email = textValue(body.email, 255)?.toLowerCase();
    const phone = textValue(body.phone ?? "", 30);
    const service = textValue(body.service, 60);
    const location = textValue(body.location ?? "", 200);
    const timeline = textValue(body.timeline ?? "", 200);
    const message = textValue(body.message, 3000);

    if (!name || name.length < 2 || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      company === null || phone === null || !service || !(service in serviceNames) ||
      location === null || timeline === null || !message || message.length < 20) {
      return jsonResponse({ error: "Kontrollera namn, e-post, tjänst och projektbeskrivning." }, 400);
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!supabaseUrl || !serviceRoleKey) throw new Error("Database configuration is unavailable");

    const supabase = createClient(supabaseUrl, serviceRoleKey);
    const { data, error } = await supabase
      .from("quote_requests")
      .insert({
        name,
        company: company || null,
        email,
        phone: phone || null,
        service: serviceNames[service],
        location: location || null,
        timeline: timeline || null,
        message,
        source: "naturvard-artskydd-inventeringar",
      })
      .select("id")
      .single();

    if (error || !data?.id) {
      console.error("Quote request could not be stored");
      return jsonResponse({ error: "Förfrågan kunde inte sparas. Försök igen." }, 500);
    }

    return jsonResponse({ success: true, id: data.id }, 201);
  } catch {
    return jsonResponse({ error: "Förfrågan kunde inte sparas. Försök igen." }, 500);
  }
});
