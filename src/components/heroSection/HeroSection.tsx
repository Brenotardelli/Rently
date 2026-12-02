import SearchForm from "../searchForm/SearchForm";
import HeroContent from "./heroContent/HeroContent";
import HeroImage from "./heroImage/HeroImage";
import HeroSubtitle from "./heroSubtitle/HeroSubtitle";

interface HeroSectionProps {
  searchTerm: string;
  onSearch: (destination: string) => void;
}

export default function HeroSection({ searchTerm, onSearch }: HeroSectionProps) {
  return (
    <section className="bg-navy-900 text-white">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6 sm:pb-10 sm:pt-14 lg:px-8">
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-10">
          <HeroContent />
          <HeroImage />
        </div>

        <SearchForm searchTerm={searchTerm} onSearch={onSearch} />
        <HeroSubtitle />
      </div>
    </section>
  );
}
