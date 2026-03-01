import ProtectedClientWrapper from "./protectClientWrapper";


export default function ProtectedLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <ProtectedClientWrapper>{children}</ProtectedClientWrapper>;
}