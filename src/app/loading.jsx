
"use client";
import Image from "next/image";


export default function Loading() {
    return (
        <main className="min-h-screen bg-[#090909] flex flex-col items-center justify-center gap-6">
            {/* DXM Logo */}
            <div className="relative w-32 h-32 md:w-40 md:h-40">
                <Image
                    src="/images/dxm-logo.png"
                    alt="DXM India"
                    fill
                    priority
                    sizes="160px"
                    className="object-contain"
                />
            </div>
        </main>
    );
}
