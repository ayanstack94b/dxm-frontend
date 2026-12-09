
export default function Copyright() {
    const currentYear = new Date().getFullYear();

    return (
        <p className="text-xs text-[var(--text-secondary)]">
            &copy; {currentYear} DXM India. All rights reserved.
        </p>
    );
}
