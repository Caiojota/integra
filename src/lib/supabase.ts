import { createClient } from "@supabase/supabase-js";

// Preenchidas no .env.local (não versionado) — ver .env.example.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

if (!supabaseUrl || !supabaseAnonKey) {
  // Em dev isso avisa cedo se o .env.local não foi preenchido.
  console.warn(
    "Supabase não configurado: defina VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY em .env.local"
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Toda tabela do Integra+ é multiempresa: cada linha pertence a uma `empresa_id`.
 * O isolamento real acontece via Row Level Security no Postgres (cada empresa só
 * enxerga suas próprias linhas), mas o front-end também deve sempre filtrar e
 * preencher `empresa_id` — nunca confie só no RLS para a UX, só para a segurança.
 */
export type EmpresaId = string;
