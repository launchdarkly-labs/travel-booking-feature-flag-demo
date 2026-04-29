import Image from "next/image";
import Link from "next/link";
import users from "@/data/users.json";

export default function ProfilePage() {
  const user = users[0];

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row items-start gap-8">
        {/* Left: Avatar Card */}
        <div className="border border-gray-200 rounded-xl p-6 text-center w-full sm:w-64 shrink-0">
          <div className="relative w-24 h-24 rounded-full overflow-hidden mx-auto mb-4">
            <Image src={user.avatar} alt={user.name} fill className="object-cover" sizes="96px" />
          </div>
          <h2 className="text-xl font-semibold">{user.name}</h2>
          <p className="text-sm text-gray-400">Guest</p>
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="text-2xl font-bold">{user.trips.length}</div>
            <div className="text-xs text-gray-400">Trips</div>
          </div>
        </div>

        {/* Right: Info */}
        <div className="flex-1 w-full">
          <h1 className="text-2xl font-semibold mb-2">About {user.name.split(" ")[0]}</h1>
          <p className="text-gray-500 mb-6">{user.bio}</p>

          <div className="space-y-4">
            <div className="flex items-center gap-3 text-sm">
              <span className="text-lg">📧</span>
              <span>{user.email}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-lg">📅</span>
              <span>Member since {new Date(user.joinedDate).toLocaleDateString("en-US", { month: "long", year: "numeric" })}</span>
            </div>
          </div>

          <div className="mt-8">
            <button className="border border-foreground rounded-lg px-6 py-2 text-sm font-semibold hover:bg-gray-50 transition-colors">
              Edit profile
            </button>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Your trips</h3>
              <Link href="/trips" className="text-sm text-primary font-medium hover:underline">
                View all
              </Link>
            </div>
            {user.trips.length === 0 ? (
              <p className="text-sm text-gray-400">No trips yet.</p>
            ) : (
              <p className="text-sm text-gray-500">
                You have {user.trips.filter((t) => t.status === "upcoming").length} upcoming and{" "}
                {user.trips.filter((t) => t.status === "completed").length} completed trips.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
