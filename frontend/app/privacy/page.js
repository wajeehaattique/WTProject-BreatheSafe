export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <main className="text-page">
      <h1>Your privacy</h1>
      <p>BreatheSafe is a student project. We save as little as we can.</p>

      <h2>What we save</h2>
      <ul>
        <li>Your name and email.</li>
        <li>The day you joined and the last time you signed in.</li>
        <li>
          Your password, in a protected form that nobody can read, including us.
        </li>
      </ul>

      <h2>What we don&apos;t save</h2>
      <p>
        We don&apos;t save who you check the air for, your activity or your
        answers. Those choices can say something about a person&apos;s health.
      </p>

      <h2>What stays on your device</h2>
      <p>
        Your browser remembers that you are signed in, and the last city you
        searched for.
      </p>

      <h2>Who can see your details</h2>
      <p>
        You, and the BreatheSafe admin. Supabase stores the accounts for us. The
        city you search for is sent to Open-Meteo to get the air quality, without
        your name or email.
      </p>

      <h2>Delete your account</h2>
      <p>
        Ask any member of the BreatheSafe team, and we will delete your account
        and your details.
      </p>
    </main>
  );
}
