export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #0A0A0A 0%, #1A1A2E 50%, #0A0A0A 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
        }}>
            {children}
        </div>
    );
}
