
export default function GalleryLayout({ filters, content }) {
    return (
        <section className="w-full px-4 pb-20 pt-8 sm:px-6 sm:pt-10 lg:px-10 lg:pb-28">

            <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[280px_minmax(0,1fr)]">

                {/* Desktop Filter Sidebar */}
                <aside className="hidden min-w-0 lg:block">
                    {filters}
                </aside>

                {/* Main Gallery Content */}
                <div className="min-w-0 w-full">
                    {content}
                </div>

            </div>
        </section>
    );
}
