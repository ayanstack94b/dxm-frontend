import ContactForm from "../components/contact/ContactForm";
import ContactHero from "../components/contact/ContactHero";
import ContactInformation from "../components/contact/ContactInformation";

export const metadata = {
  title: "Contact DXM India | Get in Touch",
  description:
    "Contact DXM India for event enquiries, artist bookings, partnerships and media enquiries.",
};

export default function ContactPage() {
  return (
    <main>
      <ContactHero />
      <ContactInformation />
      <ContactForm />
    </main>
  );
}
