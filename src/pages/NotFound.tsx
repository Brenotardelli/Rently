import ButtonLink from "../components/ui/button/ButtonLink";

export default function NotFound() {
  return (
    <section className="grid justify-items-center gap-6 bg-surface px-4 py-20 text-center text-navy-900">
      <h1 className="font-heading text-4xl font-bold">404 · Page not found</h1>
      <p>Check the address or start a new search.</p>
      <ButtonLink to="/">Back to home</ButtonLink>
    </section>
  );
}
