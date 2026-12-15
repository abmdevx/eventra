import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useToast } from "../../hooks/useToast";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  CardHeader,
  ConfirmDialog,
  Input,
  MailIcon,
  UserIcon,
} from "../../components/ui";
import { RoleBadge } from "../../components/shared";
import { Container, PageHeader } from "../../components/layout";
import { ACCESS_AREAS } from "../../utils/access";

export default function Profile() {
  useDocumentTitle("Profile");
  const { user, updateProfile, changePassword, deleteAccount, can } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [profileForm, setProfileForm] = useState({ name: user?.name || "", email: user?.email || "" });
  const [profileError, setProfileError] = useState("");
  const [profileLoading, setProfileLoading] = useState(false);

  const [pwForm, setPwForm] = useState({ oldPassword: "", newPassword: "" });
  const [pwError, setPwError] = useState("");
  const [pwLoading, setPwLoading] = useState(false);

  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const onProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileError("");
    setProfileLoading(true);
    try {
      await updateProfile(profileForm);
      toast.success("Profile updated");
    } catch (err) {
      setProfileError(err.message || "Update failed");
    } finally {
      setProfileLoading(false);
    }
  };

  const onPasswordSubmit = async (e) => {
    e.preventDefault();
    setPwError("");
    if (pwForm.newPassword.length < 8) {
      setPwError("New password must be at least 8 characters.");
      return;
    }
    setPwLoading(true);
    try {
      await changePassword(pwForm);
      toast.success("Password changed");
      setPwForm({ oldPassword: "", newPassword: "" });
    } catch (err) {
      setPwError(err.message || "Could not change password");
    } finally {
      setPwLoading(false);
    }
  };

  const onDelete = async () => {
    setDeleting(true);
    try {
      await deleteAccount();
      toast.success("Account deleted");
      navigate("/login");
    } catch (err) {
      toast.error(err.message || "Could not delete account");
    } finally {
      setDeleting(false);
      setConfirmDelete(false);
    }
  };

  const isAdmin = user?.role === "admin";
  const grantedAreas = ACCESS_AREAS.filter(({ key }) => can(key));

  return (
    <Container className="animate-fade-in py-10">
      <PageHeader eyebrow="Account" title="Your profile" description="Manage your account details and security." />

      <div className="grid gap-6 lg:grid-cols-[18rem_1fr] lg:items-start">
        <Card className="p-6 text-center lg:sticky lg:top-24">
          <Avatar name={user?.name} size="lg" className="mx-auto" />
          <p className="mt-4 font-display text-lg font-semibold text-ink">{user?.name}</p>
          <p className="mt-0.5 truncate text-sm text-ink-soft">{user?.email}</p>
          <RoleBadge role={user?.role} className="mt-3" />

          {(isAdmin || user?.role === "owner") && (
            <div className="mt-5 border-t border-line pt-4 text-left">
              <p className="text-xs font-semibold tracking-wide text-ink-soft uppercase">Access</p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {grantedAreas.length > 0 ? (
                  grantedAreas.map(({ key, label }) => (
                    <Badge key={key} tone="primary">
                      {label}
                    </Badge>
                  ))
                ) : (
                  <span className="text-sm text-ink-soft">No management areas enabled yet.</span>
                )}
              </div>
            </div>
          )}
        </Card>

        <div className="space-y-6">
          <Card className="p-6">
            <CardHeader title="Account details" description="Update your name and email address." />
            <form onSubmit={onProfileSubmit} className="mt-5 flex flex-col gap-4">
              <Alert tone="error">{profileError}</Alert>
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label="Name"
                  icon={UserIcon}
                  value={profileForm.name}
                  onChange={(e) => setProfileForm((f) => ({ ...f, name: e.target.value }))}
                  maxLength={10}
                  required
                />
                <Input
                  label="Email"
                  type="email"
                  icon={MailIcon}
                  value={profileForm.email}
                  onChange={(e) => setProfileForm((f) => ({ ...f, email: e.target.value }))}
                  required
                />
              </div>
              <Button type="submit" loading={profileLoading} className="self-start">
                Save changes
              </Button>
            </form>
          </Card>

          <Card className="p-6">
            <CardHeader title="Change password" description="Use at least 8 characters." />
            <form onSubmit={onPasswordSubmit} className="mt-5 flex flex-col gap-4">
              <Alert tone="error">{pwError}</Alert>
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label="Current password"
                  type="password"
                  autoComplete="current-password"
                  value={pwForm.oldPassword}
                  onChange={(e) => setPwForm((f) => ({ ...f, oldPassword: e.target.value }))}
                  minLength={8}
                  required
                />
                <Input
                  label="New password"
                  type="password"
                  autoComplete="new-password"
                  value={pwForm.newPassword}
                  onChange={(e) => setPwForm((f) => ({ ...f, newPassword: e.target.value }))}
                  minLength={8}
                  required
                />
              </div>
              <Button type="submit" variant="secondary" loading={pwLoading} className="self-start">
                Update password
              </Button>
            </form>
          </Card>

          <Card className="border-danger/30 p-6">
            <CardHeader
              title="Danger zone"
              description="Deleting your account also removes your event registrations. This can't be undone."
            />
            <Button variant="danger-soft" className="mt-5" onClick={() => setConfirmDelete(true)}>
              Delete my account
            </Button>
          </Card>
        </div>
      </div>

      <ConfirmDialog
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        onConfirm={onDelete}
        loading={deleting}
        title="Delete account"
        message="This will permanently delete your account and all of your registrations."
        confirmLabel="Delete account"
        cancelLabel="Keep my account"
      />
    </Container>
  );
}
