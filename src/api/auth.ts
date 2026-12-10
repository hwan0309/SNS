import supabse from "@/lib/supabse";
import supabase from "@/lib/supabse";

export default async function signUp({
  email,
  password,
}: {
  email: string;
  password: string;
}) {
  const { data, error } = await supabse.auth.signUp({
    email,
    password,
  });

  if (error) throw error;
  return data;
}
