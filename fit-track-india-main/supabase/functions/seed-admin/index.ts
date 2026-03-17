import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

Deno.serve(async () => {
  const supabaseAdmin = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
  );

  const email = "admin123@gmail.com";
  const password = "admin@123";

  // Check if admin already exists
  const { data: existingUsers } = await supabaseAdmin.auth.admin.listUsers();
  const adminExists = existingUsers?.users?.find((u) => u.email === email);

  if (adminExists) {
    // Ensure admin role exists
    await supabaseAdmin.from("user_roles").upsert(
      { user_id: adminExists.id, role: "admin" },
      { onConflict: "user_id,role" }
    );
    return new Response(JSON.stringify({ message: "Admin already exists, role ensured" }));
  }

  // Create admin user
  const { data, error } = await supabaseAdmin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });

  if (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }

  // Assign admin role
  await supabaseAdmin.from("user_roles").insert({
    user_id: data.user.id,
    role: "admin",
  });

  // Create admin profile
  await supabaseAdmin.from("profiles").upsert({
    user_id: data.user.id,
    full_name: "Admin",
    age: 30,
    gender: "other",
    weight: 70,
    goal: "weight_loss",
    diet_budget: "medium",
  }, { onConflict: "user_id" });

  return new Response(JSON.stringify({ message: "Admin created successfully" }));
});
