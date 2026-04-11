"use client";

import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { status } = useSession();

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError(null);
    setIsLoading(true);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      console.log(result);
      if (!result?.ok) {
        throw new Error(result?.error || "Login failed");
      }

      setEmail("");
      setPassword("");

      router.push("/");
    } catch (error) {
      if (error instanceof Error)
        setError(error.message || "Something Went Wrong!");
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
        <h2 className="text-2xl font-semibold mb-8 text-center">Login</h2>
        {error && (
          <div className="text-sm font-medium mb-3 text-red-700 tracking-wider text-center">
            <p>{error}</p>
          </div>
        )}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            id="email"
            placeholder="Email address"
            className="p-3 outline-none border-b border-white/50 flex-1 text-sm"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            id="password"
            placeholder="Password"
            className="p-3 outline-none border-b border-white/50 flex-1 text-sm"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="submit"
            disabled={isLoading}
            className="px-8 py-2.5 bg-white text-black rounded-md tracking-widest uppercase text-sm mt-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
          >
            {isLoading ? "Processing..." : "Login"}
          </button>

          <div className="text-sm font-medium mt-3 text-center">
            <p>
              Don't have an account?{" "}
              <button
                onClick={() => router.push("/register")}
                className="underline font-semibold cursor-pointer"
              >
                Register
              </button>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
