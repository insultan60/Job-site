"use client";

import { useCallback, useEffect, useState } from "react";
import {
  DEFAULT_EMAIL_NOTIFICATION_SETTINGS,
  EMAIL_NOTIFICATION_ITEMS,
  EMAIL_NOTIFICATION_KEYS,
  getEmailNotificationSettings,
  updateEmailNotificationSettings,
  type EmailNotificationKey,
  type EmailNotificationSettings,
} from "@/lib/emailSettings";
import { Loader } from "@/components/Loader";
import { LoadError, errorMessage } from "@/components/admin/LoadError";

export default function AdminEmailAlertsPage() {
  const [settings, setSettings] = useState<EmailNotificationSettings>(
    DEFAULT_EMAIL_NOTIFICATION_SETTINGS,
  );
  const [adminNotifyEmail, setAdminNotifyEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [savingKey, setSavingKey] = useState<EmailNotificationKey | "all" | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    let active = true;
    getEmailNotificationSettings()
      .then((data) => {
        if (!active) return;
        setSettings(data.settings);
        setAdminNotifyEmail(data.adminNotifyEmail);
      })
      .catch((err) => {
        if (!active) return;
        setError(errorMessage(err, "Could not load email alert settings."));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reloadTick]);

  const load = useCallback(() => {
    setLoading(true);
    setError(null);
    setReloadTick((n) => n + 1);
  }, []);

  async function toggleOne(key: EmailNotificationKey) {
    const prev = settings;
    const nextValue = !prev[key];
    setSaveError(null);
    setNotice(null);
    setSettings({ ...prev, [key]: nextValue });
    setSavingKey(key);
    try {
      const data = await updateEmailNotificationSettings({ [key]: nextValue });
      setSettings(data.settings);
      setNotice("Email alert settings saved.");
    } catch (err) {
      setSettings(prev);
      setSaveError(errorMessage(err, "Could not save that change. Try again."));
    } finally {
      setSavingKey(null);
    }
  }

  async function setAll(enabled: boolean) {
    const prev = settings;
    const patch = Object.fromEntries(
      EMAIL_NOTIFICATION_KEYS.map((k) => [k, enabled]),
    ) as EmailNotificationSettings;
    setSaveError(null);
    setNotice(null);
    setSettings(patch);
    setSavingKey("all");
    try {
      const data = await updateEmailNotificationSettings(patch);
      setSettings(data.settings);
      setNotice(enabled ? "All email alerts turned on." : "All email alerts turned off.");
    } catch (err) {
      setSettings(prev);
      setSaveError(errorMessage(err, "Could not update email alerts. Try again."));
    } finally {
      setSavingKey(null);
    }
  }

  const enabledCount = EMAIL_NOTIFICATION_KEYS.filter((k) => settings[k]).length;
  const allOn = enabledCount === EMAIL_NOTIFICATION_KEYS.length;
  const allOff = enabledCount === 0;

  return (
    <div className="max-w-3xl">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="eyebrow uppercase">Access</p>
          <h1 className="mt-1.5 text-xl font-extrabold tracking-tight text-ink">
            Email alerts
          </h1>
          <p className="mt-1 text-xs text-muted">
            Turn individual automatic email notifications on or off. Manual emails
            you send directly (broadcasts, reminders, replies) are unaffected.
          </p>
        </div>

        {!loading && !error && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={savingKey !== null || allOn}
              onClick={() => setAll(true)}
              className="rounded-pill border border-line bg-white px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-primary hover:text-primary disabled:opacity-50"
            >
              Turn all on
            </button>
            <button
              type="button"
              disabled={savingKey !== null || allOff}
              onClick={() => setAll(false)}
              className="rounded-pill border border-line bg-white px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-coral hover:text-coral disabled:opacity-50"
            >
              Turn all off
            </button>
          </div>
        )}
      </div>

      {error && <LoadError what="email alert settings" message={error} onRetry={load} />}

      {loading ? (
        <div className="grid h-40 place-items-center rounded-2xl border border-line bg-white">
          <Loader />
        </div>
      ) : !error ? (
        <>
          {adminNotifyEmail && (
            <div className="mb-4 rounded-2xl border border-line bg-cream/50 px-4 py-3 text-xs text-muted">
              Admin inbox alerts are delivered to{" "}
              <span className="font-semibold text-ink">{adminNotifyEmail}</span>.
            </div>
          )}

          {saveError && (
            <p className="mb-4 rounded-xl bg-coral-soft px-4 py-2.5 text-xs font-medium text-coral">
              {saveError}
            </p>
          )}

          {notice && (
            <p className="mb-4 rounded-xl bg-primary-soft px-4 py-2.5 text-xs font-medium text-primary">
              {notice}
            </p>
          )}

          <div className="divide-y divide-line rounded-2xl border border-line bg-white">
            {EMAIL_NOTIFICATION_ITEMS.map((item) => {
              const on = settings[item.key];
              const busy = savingKey === item.key || savingKey === "all";
              return (
                <div
                  key={item.key}
                  className="flex items-start justify-between gap-4 p-4 sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-bold text-ink">{item.title}</p>
                      <span className="rounded-pill bg-cream px-2 py-0.5 text-[10px] font-semibold text-muted">
                        {item.recipient}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted">{item.description}</p>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={on}
                    aria-label={item.title}
                    disabled={busy}
                    onClick={() => toggleOne(item.key)}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary/40 disabled:opacity-60 ${
                      on ? "bg-primary" : "bg-line"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                        on ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </>
      ) : null}
    </div>
  );
}
