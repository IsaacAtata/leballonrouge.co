import { s as supabase } from '../../../chunks/supabase_EeScCvEA.mjs';
export { renderers } from '../../../renderers.mjs';

const POST = async ({ request, cookies, redirect }) => {
  try {
    const formData = await request.formData();
    const email = formData.get("email")?.toString()?.trim();
    const password = formData.get("password")?.toString();
    if (!email || !password) {
      return redirect("/accounts/login?error=missing_fields");
    }
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    if (error || !data.session) {
      console.error("[SIGNIN ERROR]", error?.message);
      return redirect(`/accounts/login?error=${encodeURIComponent(error?.message || "Invalid credentials")}`);
    }
    const token = data.session.access_token;
    const cookieOptions = {
      path: "/",
      httpOnly: true,
      secure: false,
      // Keep false for localhost!
      sameSite: "lax"
    };
    cookies.set("sb-access-token", token, { ...cookieOptions, maxAge: 60 * 60 * 24 * 7 });
    cookies.set("sb-refresh-token", token, { ...cookieOptions, maxAge: 60 * 60 * 24 * 30 });
    console.log("[SIGNIN SUCCESS] Valid token set for:", email);
    return redirect("/accounts/dashboard");
  } catch (err) {
    console.error("[SIGNIN EXCEPTION]", err);
    return redirect("/accounts/login?error=server_error");
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
