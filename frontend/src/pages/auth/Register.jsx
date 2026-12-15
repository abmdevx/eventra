import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useToast } from "../../hooks/useToast";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { Alert, Button, Input, LockIcon, MailIcon, UserIcon } from "../../components/ui";
import { AuthShell } from "../../components/auth";

export default function Register() {
  useDocumentTitle("Create account");
  const { register } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.name.trim().length < 3 || form.name.trim().length > 10) {
      setError("Name must be between 3 and 10 characters.");
      return;
    }
    if (form.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (form.password !== form.confirm) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const user = await register(form);
      toast.success(`Welcome to Eventra, ${user.name.split(" ")[0]}!`);
      navigate("/events", { replace: true });
    } catch (err) {
      setError(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="Join Eventra to start registering for events."
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-primary-ink hover:underline">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="flex flex-col gap-5">
        <Alert tone="error">{error}</Alert>
        <Input
          label="Name"
          name="name"
          icon={UserIcon}
          placeholder="3–10 characters"
          value={form.name}
          onChange={onChange}
          maxLength={10}
          required
        />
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
          autoComplete="new-password"
          placeholder="At least 8 characters"
          value={form.password}
          onChange={onChange}
          minLength={8}
          required
        />
        <Input
          label="Confirm password"
          type="password"
          name="confirm"
          icon={LockIcon}
          autoComplete="new-password"
          placeholder="Repeat your password"
          value={form.confirm}
          onChange={onChange}
          minLength={8}
          required
        />
        <Button type="submit" size="lg" loading={loading} className="mt-1 w-full">
          Create account
        </Button>
      </form>
    </AuthShell>
  );
}
