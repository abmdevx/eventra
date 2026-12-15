import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useToast } from "../../hooks/useToast";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { Alert, Button, Input, LockIcon, MailIcon } from "../../components/ui";
import { AuthShell } from "../../components/auth";

export default function Login() {
  useDocumentTitle("Log in");
  const { login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast.success(`Welcome back, ${user.name.split(" ")[0]}!`);
      const from = location.state?.from;
      navigate(from ? `${from.pathname}${from.search || ""}` : "/events", { replace: true });
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to manage your event registrations."
      footer={
        <>
          Don&rsquo;t have an account?{" "}
          <Link to="/register" className="font-semibold text-primary-ink hover:underline">
            Sign up
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="flex flex-col gap-5">
        <Alert tone="error">{error}</Alert>
        <Input
          label="Email"
          type="email"
          name="email"
          icon={MailIcon}
          autoComplete="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={onChange}
          required
        />
        <Input
          label="Password"
          type="password"
          name="password"
          icon={LockIcon}
          autoComplete="current-password"
          placeholder="••••••••"
          value={form.password}
          onChange={onChange}
          required
          minLength={8}
        />
        <Button type="submit" size="lg" loading={loading} className="mt-1 w-full">
          Log in
        </Button>
      </form>
    </AuthShell>
  );
}
