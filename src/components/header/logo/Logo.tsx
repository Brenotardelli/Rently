import { Link } from "react-router-dom";

export default function Logo() {
  return (
    <>
      <Link to="/" className="text-2xl font-extrabold tracking-[-0.04em] text-navy-900">
        RENTLY<span className="text-brand-500">.</span>
      </Link>
    </>
  );
}
