"use client";

import { useState } from "react";
import { X, Eye, EyeOff, Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
}

type Tab = "signin" | "signup";

export function AuthModal({ open, onClose }: AuthModalProps) {
  const [tab, setTab] = useState<Tab>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [forgotMode, setForgotMode] = useState(false);

  const { signIn, signUp, resetPassword } = useAuth();

  const resetForm = () => {
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setFullName("");
    setError("");
    setSuccess("");
    setShowPassword(false);
    setForgotMode(false);
  };

  const handleTabChange = (newTab: Tab) => {
    setTab(newTab);
    resetForm();
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error } = await signIn(email, password);
    setLoading(false);

    if (error) {
      setError(error);
    } else {
      handleClose();
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    const { error, needsConfirmation } = await signUp(email, password, fullName);
    setLoading(false);

    if (error) {
      setError(error);
    } else if (needsConfirmation) {
      setSuccess("Account created! Check your email to verify your account.");
    } else {
      handleClose();
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error } = await resetPassword(email);
    setLoading(false);

    if (error) {
      setError(error);
    } else {
      setSuccess("Password reset link sent to your email.");
    }
  };

  return (
    <>
      {open && (
        <>
          <div
            onClick={handleClose}
            className="overlay-backdrop animate-fade-in"
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-scale-in">
            <div className="w-full max-w-md bg-surface border border-border rounded-2xl overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between p-5 border-b border-border">
                <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold">
                  {forgotMode ? "Reset Password" : tab === "signin" ? "Welcome Back" : "Create Account"}
                </h2>
                <button
                  onClick={handleClose}
                  className="p-2 hover:bg-elevated rounded-lg cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Tabs */}
              {!forgotMode && (
                <div className="flex border-b border-border">
                  <button
                    onClick={() => handleTabChange("signin")}
                    className={`flex-1 py-3 text-sm font-medium transition-colors cursor-pointer ${
                      tab === "signin"
                        ? "text-gold border-b-2 border-gold"
                        : "text-muted hover:text-white"
                    }`}
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => handleTabChange("signup")}
                    className={`flex-1 py-3 text-sm font-medium transition-colors cursor-pointer ${
                      tab === "signup"
                        ? "text-gold border-b-2 border-gold"
                        : "text-muted hover:text-white"
                    }`}
                  >
                    Create Account
                  </button>
                </div>
              )}

              {/* Form */}
              <div className="p-5">
                {error && (
                  <div className="mb-4 p-3 bg-red/10 border border-red/20 rounded-xl text-sm text-red">
                    {error}
                  </div>
                )}

                {success && (
                  <div className="mb-4 p-3 bg-green/10 border border-green/20 rounded-xl text-sm text-green">
                    {success}
                  </div>
                )}

                {forgotMode ? (
                  <form onSubmit={handleForgotPassword} className="space-y-4">
                    <p className="text-sm text-muted mb-4">
                      Enter your email and we&apos;ll send you a reset link.
                    </p>
                    <InputField
                      label="Email"
                      type="email"
                      value={email}
                      onChange={setEmail}
                      required
                    />
                    <Button
                      type="submit"
                      className="w-full"
                      size="lg"
                      disabled={loading}
                    >
                      {loading ? (
                        <Loader2 size={18} className="animate-spin" />
                      ) : (
                        "Send Reset Link"
                      )}
                    </Button>
                    <button
                      type="button"
                      onClick={() => {
                        setForgotMode(false);
                        setError("");
                        setSuccess("");
                      }}
                      className="w-full text-sm text-muted hover:text-gold transition-colors cursor-pointer"
                    >
                      Back to Sign In
                    </button>
                  </form>
                ) : tab === "signin" ? (
                  <form onSubmit={handleSignIn} className="space-y-4">
                    <InputField
                      label="Email"
                      type="email"
                      value={email}
                      onChange={setEmail}
                      required
                    />
                    <div className="relative">
                      <InputField
                        label="Password"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={setPassword}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-9 text-muted hover:text-white cursor-pointer"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setForgotMode(true);
                        setError("");
                        setSuccess("");
                      }}
                      className="text-sm text-muted hover:text-gold transition-colors cursor-pointer"
                    >
                      Forgot password?
                    </button>
                    <Button
                      type="submit"
                      className="w-full"
                      size="lg"
                      disabled={loading}
                    >
                      {loading ? (
                        <Loader2 size={18} className="animate-spin" />
                      ) : (
                        "Sign In"
                      )}
                    </Button>
                  </form>
                ) : (
                  <form onSubmit={handleSignUp} className="space-y-4">
                    <InputField
                      label="Full Name"
                      type="text"
                      value={fullName}
                      onChange={setFullName}
                      required
                    />
                    <InputField
                      label="Email"
                      type="email"
                      value={email}
                      onChange={setEmail}
                      required
                    />
                    <div className="relative">
                      <InputField
                        label="Password"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={setPassword}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-9 text-muted hover:text-white cursor-pointer"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    <InputField
                      label="Confirm Password"
                      type="password"
                      value={confirmPassword}
                      onChange={setConfirmPassword}
                      required
                    />
                    <Button
                      type="submit"
                      className="w-full"
                      size="lg"
                      disabled={loading}
                    >
                      {loading ? (
                        <Loader2 size={18} className="animate-spin" />
                      ) : (
                        "Create Account"
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}

function InputField({
  label,
  type,
  value,
  onChange,
  required,
}: {
  label: string;
  type: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm text-muted mb-1.5">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full px-4 py-2.5 bg-elevated border border-border rounded-xl text-white text-sm placeholder:text-muted/50 focus:outline-none focus:border-gold/50 transition-colors"
      />
    </div>
  );
}
