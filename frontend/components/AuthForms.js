"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getAuthMessage } from "@/lib/authErrors";
import { getNextPage } from "@/lib/nextPage";
import { supabase } from "@/lib/supabase";
import { useAuth } from "./AuthProvider";
import { NotConnected } from "./RequireAuth";
import styles from "./AuthForms.module.css";

const MIN_PASSWORD = 8;

function Field({ label, hint, ...input }) {
  return (
    <label className={styles.field}>
      {label}
      <input {...input} required aria-describedby={hint && `${input.name}-hint`} />
      {hint && (
        <span id={`${input.name}-hint`} className={styles.hint}>
          {hint}
        </span>
      )}
    </label>
  );
}

function PasswordField({ label = "Password", isNew }) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div>
      <Field
        label={label}
        name="password"
        type={isVisible ? "text" : "password"}
        autoComplete={isNew ? "new-password" : "current-password"}
        minLength={isNew ? MIN_PASSWORD : undefined}
        hint={isNew ? `At least ${MIN_PASSWORD} characters` : undefined}
      />
      <label className={styles.show}>
        <input
          type="checkbox"
          checked={isVisible}
          onChange={() => setIsVisible(!isVisible)}
        />
        Show password
      </label>
    </div>
  );
}

// The parts that every form here shares: title, error, button and loading.
// "onSend" gets the form values and returns a Supabase error, or nothing.
function AuthForm({ title, intro, button, onSend, children, footer }) {
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));

    setError("");
    setSending(true);
    try {
      const problem = await onSend(values);
      if (problem) setError(getAuthMessage(problem));
    } catch (problem) {
      setError(getAuthMessage(problem));
    } finally {
      setSending(false);
    }
  }

  return (
    <main className={styles.page}>
      <div className={styles.box}>
        <h1>{title}</h1>
        {intro && <p className="muted">{intro}</p>}
        <form onSubmit={handleSubmit}>
          {children}
          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}
          <button type="submit" className="button" disabled={sending}>
            {sending ? "Please wait..." : button}
          </button>
        </form>
        {footer}
      </div>
    </main>
  );
}

function Message({ title, children }) {
  return (
    <main className={styles.page}>
      <div className={styles.box} role="status">
        <h1>{title}</h1>
        {children}
      </div>
    </main>
  );
}

// People who are signed in don't need these forms.
function useSkipIfSignedIn() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) router.replace(getNextPage());
  }, [user, router]);
}

export function SignUpForm() {
  useSkipIfSignedIn();
  const [sentTo, setSentTo] = useState("");

  if (!supabase) return <NotConnected />;

  if (sentTo) {
    return (
      <Message title="Check your email">
        <p>
          We sent a link to <strong>{sentTo}</strong>. Open it to finish making
          your account.
        </p>
        <p>
          No email? Look in your spam folder. If you already have an account,{" "}
          <Link href="/signin">sign in</Link>.
        </p>
      </Message>
    );
  }

  async function handleSend({ name, email, password }) {
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { full_name: name.trim() },
        emailRedirectTo: `${window.location.origin}/check`,
      },
    });
    if (error) return error;
    // No session means that the email must be confirmed first.
    if (!data.session) setSentTo(email.trim());
  }

  return (
    <AuthForm
      title="Create your account"
      intro="It's free. You need an account to check the air."
      button="Sign up"
      onSend={handleSend}
      footer={
        <>
          <p>
            Already have an account? <Link href="/signin">Sign in</Link>
          </p>
          <p className={styles.hint}>
            We save your name, email and sign-in times. We never save who you
            check the air for. Read our{" "}
            <Link href="/privacy">privacy page</Link>.
          </p>
        </>
      }
    >
      <Field label="Name" name="name" autoComplete="name" maxLength={80} />
      <Field label="Email" name="email" type="email" autoComplete="email" />
      <PasswordField isNew />
    </AuthForm>
  );
}

export function SignInForm() {
  useSkipIfSignedIn();

  if (!supabase) return <NotConnected />;

  async function handleSend({ email, password }) {
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    return error;
  }

  return (
    <AuthForm
      title="Sign in"
      intro="Sign in to check the air for you and your family."
      button="Sign in"
      onSend={handleSend}
      footer={
        <>
          <p>
            <Link href="/forgot-password">Forgot your password?</Link>
          </p>
          <p>
            New here? <Link href="/signup">Create an account</Link>
          </p>
        </>
      }
    >
      <Field label="Email" name="email" type="email" autoComplete="email" />
      <PasswordField />
    </AuthForm>
  );
}

export function ForgotPasswordForm() {
  const [isSent, setIsSent] = useState(false);

  if (!supabase) return <NotConnected />;

  if (isSent) {
    return (
      <Message title="Check your email">
        <p>
          If that email has an account, we sent a link to choose a new password.
        </p>
      </Message>
    );
  }

  async function handleSend({ email }) {
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (error) return error;
    setIsSent(true);
  }

  return (
    <AuthForm
      title="Forgot your password?"
      intro="We'll email you a link to choose a new one."
      button="Send the link"
      onSend={handleSend}
      footer={
        <p>
          <Link href="/signin">Back to sign in</Link>
        </p>
      }
    >
      <Field label="Email" name="email" type="email" autoComplete="email" />
    </AuthForm>
  );
}

// People come here from the link in the email, which signs them in.
export function ResetPasswordForm() {
  const { user, loading } = useAuth();
  const [isDone, setIsDone] = useState(false);

  if (!supabase) return <NotConnected />;

  if (loading) return <Message title="Checking your link..." />;

  if (isDone) {
    return (
      <Message title="Your password is changed">
        <Link href="/check" className="button">
          Check the air
        </Link>
      </Message>
    );
  }

  if (!user) {
    return (
      <Message title="This link doesn't work anymore">
        <p>
          Ask for a new one on the{" "}
          <Link href="/forgot-password">forgot password page</Link>.
        </p>
      </Message>
    );
  }

  async function handleSend({ password }) {
    const { error } = await supabase.auth.updateUser({ password });
    if (error) return error;
    setIsDone(true);
  }

  return (
    <AuthForm
      title="Choose a new password"
      button="Save password"
      onSend={handleSend}
    >
      <PasswordField label="New password" isNew />
    </AuthForm>
  );
}
