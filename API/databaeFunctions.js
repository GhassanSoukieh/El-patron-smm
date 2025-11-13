import supabase from "./database";

async function getUsers() {
  const { data, error } = await supabase.from("users").select("*");

  if (error) {
    console.error("Error fetching users:", error);
    return { error };
  }

  return { data };
}

export { getUsers };
