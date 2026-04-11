"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";

interface IFromData {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

function Register() {
  const { status } = useSession();
  const [formData, setFormData] = useState<IFromData>({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { username, email, password, confirmPassword } = formData;
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [id]: value }));
  };
  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Both passwords are do not match");
      return;
    }

    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
      });
      const data = await response.json();
      if (!response?.ok) {
        throw new Error(data?.error || "User registration failed");
      }
      setFormData({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
      router.push("/login");
    } catch (error) {
      console.error(error);
      if (error instanceof Error) {
        setError(error.message || "User registration failed");
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (status === "authenticated") {
      router.push("/");
    }
  }, [status]);

  useEffect(() => {
    if (!error) return;

    const timeOutId = setTimeout(() => {
      setError("");
    }, 3000);

    return () => clearTimeout(timeOutId);
  }, [error]);
  return (
    <div className="min-h-dvh flex justify-center items-center">
      <div className="max-w-sm w-full p-6 rounded-lg border border-white/50">
        <h2 className="text-2xl font-semibold mb-8 text-center">
          Registration Form
        </h2>
        {error && (
          <div className="text-sm font-medium mb-3 text-red-700 tracking-wider text-center">
            <p>{error}</p>
          </div>
        )}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            id="username"
            placeholder="Name"
            className="p-3 outline-none border-b border-white/50 flex-1 text-sm"
            value={username}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            id="email"
            placeholder="Email address"
            className="p-3 outline-none border-b border-white/50 flex-1 text-sm"
            value={email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            id="password"
            placeholder="Password"
            className="p-3 outline-none border-b border-white/50 flex-1 text-sm"
            value={password}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            id="confirmPassword"
            placeholder="Confirm password"
            className="p-3 outline-none border-b border-white/50 flex-1 text-sm"
            value={confirmPassword}
            onChange={handleChange}
            required
          />
          <button
            type="submit"
            disabled={isLoading}
            className="px-8 py-2.5 bg-white text-black rounded-md tracking-widest uppercase text-sm mt-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
          >
            {isLoading ? "Processing..." : "Create Account"}
          </button>
        </form>
        <div className="text-sm font-medium mt-3 text-center">
          <p>
            Already have an account?{" "}
            <Link href="/login" className="underline font-semibold">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
