import { useEffect, useState } from "react";
import { Alert, Button, Input, Modal } from "../ui";

const emptyForm = { name: "", email: "", password: "" };

/** Create or edit a user. `onSubmit(form)` should throw on failure so the message shows here. */
export default function UserFormModal({ open, user, onClose, onSubmit }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    setForm(user ? { name: user.name, email: user.email, password: "" } : emptyForm);
    setError("");
  }, [open, user]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      await onSubmit(form);
      onClose();
    } catch (err) {
      setError(err.message || "Could not save user");
    } finally {
      setSaving(false);
    }
  };

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={user ? "Edit user" : "Create user"}
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button type="submit" form="user-form" loading={saving}>
            {user ? "Save changes" : "Create user"}
          </Button>
        </>
      }
    >
      <form id="user-form" onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Alert tone="error">{error}</Alert>
        <Input label="Name" value={form.name} onChange={set("name")} required minLength={3} maxLength={10} />
        <Input label="Email" type="email" value={form.email} onChange={set("email")} required />
        {!user && (
          <Input
            label="Password"
            type="password"
            autoComplete="new-password"
            hint="At least 8 characters."
            value={form.password}
            onChange={set("password")}
            required
            minLength={8}
          />
        )}
      </form>
    </Modal>
  );
}
