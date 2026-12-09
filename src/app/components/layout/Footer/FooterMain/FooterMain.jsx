
import BrandSection from "./BrandSection/BrandSection";
import NavigationSection from "./NavigationSection/NavigationSection";
import ServicesSection from "./ServicesSection/ServicesSection";
import ContactSection from "./ContactSection/ContactSection";
import NewsletterSection from "./NewsletterSection/NewsletterSection";

export default function FooterMain() {
    return (
        <div className="w-full border-b border-white/10">
            <div className="w-full px-[clamp(1.25rem,4vw,5rem)] py-14 lg:py-20">

                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.35fr_0.65fr_0.9fr_0.9fr_1.35fr] xl:gap-8 2xl:gap-14">

                    <BrandSection />
                    <NavigationSection />
                    <ServicesSection />
                    <ContactSection />
                    <NewsletterSection />

                </div>

            </div>
        </div>
    );
}
