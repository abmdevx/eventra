import { useEffect, useState } from "react";
import { eventsApi } from "../../api/endpoints";
import { toDateInput, toTimeInput } from "../../utils/format";
import { Alert, Button, EditIcon, Input, LockIcon, SparklesIcon, Textarea } from "../ui";

const emptyForm = {
  title: "",
  description: "",
  date: "",
  time: "",
  location: "",
  capacity: 20,
};

function getTodayInputValue() {
  const today = new Date();
  const pad = (value) => String(value).padStart(2, "0");
  return `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
}

export default function EventForm({ event, onSaved, onCancel }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [titleLocked, setTitleLocked] = useState(false);
  const [generatedFor, setGeneratedFor] = useState(""); // title the AI text was written for

  useEffect(() => {
    if (event) {
      setForm({
        title: event.title || "",
        description: event.description || "",
        date: toDateInput(event.date),
        time: toTimeInput(event.date),
        location: event.location || "",
        capacity: event.capacity ?? 20,
      });
      setTitleLocked(true); // saved events start with a locked title
    } else {
      setForm(emptyForm);
      setTitleLocked(false); // new events: type the title, then lock it
    }
    setGeneratedFor("");
    setError("");
  }, [event]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: name === "capacity" ? Number(value) : value }));
  };

  const canLock = form.title.trim().length >= 5;

  const handleLockTitle = () => {
    if (!canLock) {
      setError("Title must be at least 5 characters.");
      return;
    }
    setError("");
    setTitleLocked(true);
  };

  const handleGenerateDescription = async () => {
    setGenerating(true);
    setError("");
    try {
      const title = form.title.trim();
      const result = await eventsApi.generateDescriptionFromTitle(title);
      setForm((f) => ({ ...f, description: result.description }));
      setGeneratedFor(title);
    } catch (err) {
      setError(err.message || "Could not generate description");
    } finally {
      setGenerating(false);
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.title.trim().length < 5) {
      setError("Title must be at least 5 characters.");
      return;
    }
    if (form.description.trim().length < 20) {
      setError("Description must be at least 20 characters.");
      return;
    }
    if (!form.date || !form.time) {
      setError("Please select both a date and time.");
      return;
    }
    const eventDate = new Date(`${form.date}T${form.time}`);
    if (Number.isNaN(eventDate.getTime()) || eventDate <= new Date()) {
      setError("Date must be in the future.");
      return;
    }
    if (form.location.trim().length < 3) {
      setError("Location is required.");
      return;
    }
    if (!form.capacity || form.capacity < 1) {
      setError("Capacity must be greater than 0.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        title: form.title.trim(),
        description: form.description.trim(),
        date: eventDate.toISOString(),
        location: form.location.trim(),
        capacity: form.capacity,
      };
      if (event) {
        await eventsApi.update(event._id, payload);
      } else {
        await eventsApi.create(payload);
      }
      onSaved();
    } catch (err) {
      setError(err.message || "Could not save event");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5">
      <Alert tone="error">{error}</Alert>

      <div className="flex items-end gap-2">
        <Input
          label="Title"
          name="title"
          wrapperClassName="flex-1"
          value={form.title}
          onChange={onChange}
          readOnly={titleLocked}
          hint={titleLocked ? undefined : "At least 5 characters. Lock the title to enable AI descriptions."}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault(); // don't submit the whole form
              if (!titleLocked) handleLockTitle();
            }
          }}
          required
        />
        {titleLocked ? (
          <Button type="button" variant="secondary" onClick={() => setTitleLocked(false)}>
            <EditIcon width={14} height={14} /> Edit title
          </Button>
        ) : (
          <Button type="button" variant="outline" onClick={handleLockTitle} disabled={!canLock}>
            <LockIcon width={14} height={14} /> Lock title
          </Button>
        )}
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label htmlFor="event-description" className="text-sm font-medium text-ink">
            Description
          </label>
          <button
            type="button"
            onClick={handleGenerateDescription}
            disabled={!titleLocked || generating}
            title={titleLocked ? "" : "Lock the title first"}
            className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold text-primary-ink transition-colors hover:bg-primary-soft disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent"
          >
            <SparklesIcon width={14} height={14} className={generating ? "animate-pulse" : ""} />
            {generating ? "Generating…" : "Generate with AI"}
          </button>
        </div>
        <Textarea
          id="event-description"
          name="description"
          rows={4}
          value={form.description}
          onChange={onChange}
          required
        />
        {generatedFor && generatedFor !== form.title.trim() && (
          <p className="mt-1.5 text-xs font-medium text-warning-ink">
            The title changed since this description was generated. Generate again if needed.
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Event date"
          type="date"
          name="date"
          min={getTodayInputValue()}
          value={form.date}
          onChange={onChange}
          required
        />
        <Input label="Event time" type="time" name="time" value={form.time} onChange={onChange} required />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_9rem]">
        <Input label="Location" name="location" value={form.location} onChange={onChange} required />
        <Input
          label="Capacity"
          type="number"
          name="capacity"
          min={1}
          value={form.capacity}
          onChange={onChange}
          required
        />
      </div>

      <div className="mt-1 flex justify-end gap-2 border-t border-line pt-5">
        <Button type="button" variant="ghost" onClick={onCancel} disabled={saving}>
          Cancel
        </Button>
        <Button type="submit" loading={saving}>
          {event ? "Save changes" : "Create event"}
        </Button>
      </div>
    </form>
  );
}
