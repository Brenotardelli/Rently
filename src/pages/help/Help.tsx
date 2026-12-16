import ButtonLink from "../../components/ui/button/ButtonLink";

const answers = [
  ["Can I book as a guest?", "Yes. This portfolio simulates bookings and payments. Use test card details only. No reservation is sent to a hotel. You can print your summary or save it as a PDF."],
  ["Where are my trips?", "Sign in before checkout to save a trip. Trips and favorites stay in this browser on this device. Clearing site data removes them. Avoid shared devices."],
  ["How do I cancel?", "Open My bookings and select Cancel stay before the check-in date. This only changes your local simulation."],
  ["What happens to my data?", "Supabase Auth handles account registration and sign-in. The demo stores trip summaries and favorite hotel IDs locally. It does not send card details to a payment provider."],
];

export default function Help() {
  return (
    <section className="bg-surface px-4 py-12 text-navy-900">
      <div className="mx-auto grid max-w-3xl gap-5">
        <h1 className="font-heading text-3xl font-bold">Help &amp; support</h1>
        {answers.map(([question, answer]) => (
          <details key={question} className="rounded-xl bg-card p-5">
            <summary className="cursor-pointer font-semibold">{question}</summary>
            <p className="mt-3 text-text-muted">{answer}</p>
          </details>
        ))}
        <ButtonLink to="/stays" className="justify-self-start">Explore stays</ButtonLink>
      </div>
    </section>
  );
}
