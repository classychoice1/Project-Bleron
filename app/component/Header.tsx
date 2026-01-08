import Link from "next/link"
import SearchBar from "./SearchBar"
import AuthButton from "./AuthButton"

export default async function Header() {
    return (
        <header className="bg-gradient-to-r from-purple-400 via-blue-400 to-red-600 text-white shadow-lg">
            <div className="container mx-auto px-5 py-5">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex gap-3 items-center">
                        <img src="./Icon.png" alt="" className="rounded-4xl h-10 w-10" />
                        <Link href="/" className="text-2xl">Bleron Technews</Link>
                    </div>

                    <nav className="flex flex-wrap justify-center gap-3 md:gap-6 md:text-base text-sm">
                        <Link href="/News" className="hover:opacity-50 transition">News</Link>
                        <Link href="/Trends" className="hover:opacity-50 transition">Trends</Link>
                        <Link href="/History" className="hover:opacity-50 transition">History</Link>
                    </nav>

                    <div className="flex gap-3 items-center w-full md:w-auto">
                        <SearchBar />
                        <AuthButton />
                    </div>
                </div>
            </div>
        </header>
    )
}