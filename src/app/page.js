import Hero from "./components/home/Hero";

const featuredEvents = [
  {
    id: "event-1",
    title: "Kolkata Block Party",
    date: "13 January 2027",
    location: "WhatsApp Cafe, Kolkata",
    poster: "/images/events/kolkata-block-party.jpg",
    ticketUrl: "/events",
  },
  {
    id: "event-2",
    title: "Brahmaputra Brutality V.2",
    date: "6 February 2027",
    location: "Guwahati, Assam",
    poster: "/images/events/brahmaputra-brutality.jpg",
    ticketUrl: "/events",
  },
  {
    id: "event-3",
    title: "Kolkata Summer Slaughter V.3",
    date: "7 March 2027",
    location: "5 Mad Men, Salt Lake",
    poster: "/images/events/kolkata-summer-slaughter.jpg",
    ticketUrl: "/events",
  },
];

export default function Home() {
  return (
    <>
      <main className="min-h-screen w-full bg-[#090909]">
        <Hero featuredEvents={featuredEvents} />
      </main>
    </>
  );
}
