
import GalleryPage from "../components/gallery/GalleryPage";

export const metadata = {
    title: "Gallery | DXM India",
    description:
        "Explore photographs from DXM India events, live performances, underground metal shows and tours.",
};

export default function GalleryRoute() {
    return (
        <main className="w-full min-w-0 overflow-x-clip">
            <div className="mx-auto w-full min-h-screen">
                <GalleryPage />
            </div>
        </main>
    );
}
