"use client";

import { useSession } from "next-auth/react";
import { useState } from "react";

export default function ProfilePage() {
  const { data: session, update } = useSession();
  const [name, setName] = useState(session?.user?.name || "");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState("B.A. Programme");
  const [semester, setSemester] = useState("3");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="glass rounded-2xl p-6 border border-border">
        <h1 className="font-heading text-xl font-bold text-foreground mb-1">Personal Profile</h1>
        <p className="text-xs text-muted-foreground">Manage your student details and contact information</p>

        {success && (
          <div className="mt-4 p-3 rounded-xl bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400 text-xs">
            ✅ Profile updated successfully!
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-muted border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                placeholder="Full Name"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Email (Primary)</label>
              <input
                type="email"
                disabled
                value={session?.user?.email || "student@pgdav.du.ac.in"}
                className="w-full px-3 py-2 rounded-xl bg-muted/50 border border-border text-muted-foreground text-sm cursor-not-allowed"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-muted border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                placeholder="+91 XXXXX XXXXX"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Course enrolled</label>
              <select
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-muted border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                <option>B.A. Programme</option>
                <option>B.Com (Honours)</option>
                <option>B.A. (Hons.) Hindi</option>
                <option>B.A. (Hons.) Political Science</option>
                <option>B.A. (Hons.) English</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-foreground mb-1">Current Semester</label>
            <select
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              className="w-full sm:w-1/2 px-3 py-2 rounded-xl bg-muted border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              <option>1</option>
              <option>2</option>
              <option>3</option>
              <option>4</option>
              <option>5</option>
              <option>6</option>
            </select>
          </div>

          <button
            type="submit"
            className="px-4 py-2 bg-primary text-primary-foreground font-semibold text-xs rounded-xl hover:shadow-lg transition-all"
          >
            Save Profile
          </button>
        </form>
      </div>
    </div>
  );
}
