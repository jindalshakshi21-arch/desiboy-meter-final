import { useState, FormEvent } from "react";
import { Shield, Eye, EyeOff, Loader2, CheckCircle, LogOut, KeyRound } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdminPanel() {
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPass, setShowLoginPass] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPass, setShowNewPass] = useState(false);
  const [changeLoading, setChangeLoading] = useState(false);
  const [changeError, setChangeError] = useState("");
  const [changeSuccess, setChangeSuccess] = useState("");

  const handleAdminLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoginLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: loginUsername, password: loginPassword }),
      });
      const data = await res.json() as { ok: boolean; error?: string; token?: string };
      if (!data.ok) {
        setLoginError(data.error ?? "Login failed");
      } else {
        setAdminToken(data.token ?? null);
      }
    } catch {
      setLoginError("Server se connect nahi ho pa raha.");
    }
    setLoginLoading(false);
  };

  const handleChangeCredentials = async (e: FormEvent) => {
    e.preventDefault();
    setChangeError("");
    setChangeSuccess("");
    if (newPassword !== confirmPassword) {
      setChangeError("Dono passwords match nahi kar rahe.");
      return;
    }
    setChangeLoading(true);
    try {
      const res = await fetch("/api/admin/change-credentials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: adminToken, username: newUsername, password: newPassword }),
      });
      const data = await res.json() as { ok: boolean; error?: string; message?: string };
      if (!data.ok) {
        setChangeError(data.error ?? "Change failed");
        if (res.status === 403) setAdminToken(null);
      } else {
        setChangeSuccess("✅ " + (data.message ?? "Credentials change ho gaye!"));
        setNewUsername("");
        setNewPassword("");
        setConfirmPassword("");
      }
    } catch {
      setChangeError("Server se connect nahi ho pa raha.");
    }
    setChangeLoading(false);
  };

  if (!adminToken) {
    return (
      <div className="app-container flex flex-col min-h-dvh bg-gradient-to-br from-gray-900 to-gray-800">
        <div className="flex-1 flex flex-col items-center justify-center px-6">
          <div className="w-16 h-16 rounded-2xl bg-amber-500 flex items-center justify-center mb-4 shadow-lg">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-1">Admin Panel</h1>
          <p className="text-gray-400 text-sm mb-8">DESIBOY — Authorized Access Only</p>

          <div className="w-full max-w-sm bg-white/10 backdrop-blur rounded-2xl p-6 border border-white/10">
            <form onSubmit={handleAdminLogin} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-gray-300 tracking-wide">Admin Username</label>
                <input
                  type="text"
                  value={loginUsername}
                  onChange={(e) => setLoginUsername(e.target.value)}
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  placeholder="admin username"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-gray-300 tracking-wide">Admin Password</label>
                <div className="relative">
                  <input
                    type={showLoginPass ? "text" : "password"}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    required
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 pr-11 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    placeholder="••••••••"
                  />
                  <button type="button" onClick={() => setShowLoginPass((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
                    {showLoginPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              {loginError && (
                <div className="bg-red-500/20 border border-red-500/30 text-red-300 text-xs rounded-xl px-3 py-2.5">
                  {loginError}
                </div>
              )}
              <button type="submit" disabled={loginLoading}
                className="w-full py-3 rounded-xl bg-amber-500 text-white text-sm font-bold hover:bg-amber-400 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-70">
                {loginLoading ? <><Loader2 className="w-4 h-4 animate-spin" /> Verifying...</> : "Admin Login"}
              </button>
            </form>
          </div>
        </div>
        <p className="text-center text-xs text-gray-600 pb-6">© 2026 DESIBOY. All Rights Reserved.</p>
      </div>
    );
  }

  return (
    <div className="app-container flex flex-col min-h-dvh bg-gradient-to-br from-gray-900 to-gray-800">
      <header className="flex items-center justify-between px-5 py-4 border-b border-white/10">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-amber-400" />
          <span className="text-white font-bold text-sm">Admin Panel</span>
        </div>
        <button onClick={() => setAdminToken(null)}
          className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors">
          <LogOut className="w-3.5 h-3.5" /> Logout
        </button>
      </header>

      <div className="flex-1 overflow-y-auto px-5 py-6">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
            <CheckCircle className="w-4 h-4 text-green-400" />
          </div>
          <div>
            <p className="text-white text-sm font-semibold">Admin Access Granted</p>
            <p className="text-gray-400 text-xs">Aap users ke credentials change kar sakte hain</p>
          </div>
        </div>

        <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 mb-6">
          <div className="flex items-start gap-2">
            <KeyRound className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
            <div>
              <p className="text-amber-300 text-xs font-semibold mb-1">Credentials Change Karne Ka Effect</p>
              <p className="text-amber-200/70 text-xs leading-relaxed">
                Jab aap naya username/password set karenge, sabhi logged-in users automatic logout ho jayenge (30 seconds ke andar). Unhe aapke diye naye credentials se login karna hoga.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white/10 border border-white/10 rounded-2xl p-5">
          <p className="text-white text-sm font-bold mb-4">User Credentials Set Karein</p>
          <form onSubmit={handleChangeCredentials} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-300 tracking-wide">Naya Username</label>
              <input
                type="text"
                value={newUsername}
                onChange={(e) => setNewUsername(e.target.value)}
                autoCapitalize="none"
                spellCheck={false}
                minLength={3}
                required
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                placeholder="kam se kam 3 characters"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-300 tracking-wide">Naya Password</label>
              <div className="relative">
                <input
                  type={showNewPass ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  minLength={6}
                  required
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 pr-11 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  placeholder="kam se kam 6 characters"
                />
                <button type="button" onClick={() => setShowNewPass((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
                  {showNewPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-300 tracking-wide">Password Confirm Karein</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className={cn(
                  "w-full bg-white/10 border rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50",
                  confirmPassword && newPassword !== confirmPassword
                    ? "border-red-500/50"
                    : "border-white/20"
                )}
                placeholder="wahi password dobara likhen"
              />
              {confirmPassword && newPassword !== confirmPassword && (
                <p className="text-red-400 text-xs">Passwords match nahi kar rahe</p>
              )}
            </div>

            {changeError && (
              <div className="bg-red-500/20 border border-red-500/30 text-red-300 text-xs rounded-xl px-3 py-2.5">
                {changeError}
              </div>
            )}
            {changeSuccess && (
              <div className="bg-green-500/20 border border-green-500/30 text-green-300 text-xs rounded-xl px-3 py-2.5">
                {changeSuccess}
              </div>
            )}

            <button
              type="submit"
              disabled={changeLoading || (!!confirmPassword && newPassword !== confirmPassword)}
              className="w-full py-3 rounded-xl bg-amber-500 text-white text-sm font-bold hover:bg-amber-400 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50">
              {changeLoading
                ? <><Loader2 className="w-4 h-4 animate-spin" /> Updating...</>
                : <><KeyRound className="w-4 h-4" /> Credentials Update Karein</>}
            </button>
          </form>
        </div>
      </div>

      <p className="text-center text-xs text-gray-600 pb-5">© 2026 DESIBOY. All Rights Reserved.</p>
    </div>
  );
}
