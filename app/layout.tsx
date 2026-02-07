import Link from "next/link";
import "./globals.css";


export default function RootLayout({ children }: { children: React.ReactNode }) {
return (
<html lang="en">
<body className="min-h-screen flex flex-col">
<header className="bg-gray-900 text-white p-4">
<nav className="flex gap-4">
<Link href="/">Hjem</Link>
<Link href="/route">Ruten</Link>
<Link href="/gallery">Galleri</Link>
<Link href="/forening">Kontakt</Link>
<Link href="/admin">Admin</Link>
</nav>
</header>


<main className="flex-1 p-6">{children}</main>


<footer className="bg-gray-100 text-center p-4">
Paris a la Danmark <br></br>
Telefon: 50 41 45 77 <br></br>
Mail: parisaladanmark@gmail.com
</footer>
</body>
</html>
);
}