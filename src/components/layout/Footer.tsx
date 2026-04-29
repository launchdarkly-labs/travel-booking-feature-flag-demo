import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <h3 className="text-sm font-bold mb-4">Support</h3>
            <ul className="space-y-3">
              <li><Link href="/" className="text-sm text-gray-500 hover:underline">Help Center</Link></li>
              <li><Link href="/" className="text-sm text-gray-500 hover:underline">Safety information</Link></li>
              <li><Link href="/" className="text-sm text-gray-500 hover:underline">Cancellation options</Link></li>
              <li><Link href="/" className="text-sm text-gray-500 hover:underline">Report a concern</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold mb-4">Hosting</h3>
            <ul className="space-y-3">
              <li><Link href="/" className="text-sm text-gray-500 hover:underline">List your home</Link></li>
              <li><Link href="/" className="text-sm text-gray-500 hover:underline">Host resources</Link></li>
              <li><Link href="/" className="text-sm text-gray-500 hover:underline">Community forum</Link></li>
              <li><Link href="/" className="text-sm text-gray-500 hover:underline">Responsible hosting</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold mb-4">Staybnb</h3>
            <ul className="space-y-3">
              <li><Link href="/" className="text-sm text-gray-500 hover:underline">Newsroom</Link></li>
              <li><Link href="/" className="text-sm text-gray-500 hover:underline">Careers</Link></li>
              <li><Link href="/" className="text-sm text-gray-500 hover:underline">Investors</Link></li>
              <li><Link href="/" className="text-sm text-gray-500 hover:underline">Gift cards</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-200 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400">&copy; 2026 Staybnb, Inc. All rights reserved.</p>
          <div className="flex gap-4 text-sm text-gray-400">
            <Link href="/" className="hover:underline">Privacy</Link>
            <Link href="/" className="hover:underline">Terms</Link>
            <Link href="/" className="hover:underline">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
