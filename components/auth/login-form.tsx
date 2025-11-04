"use client";

import { IconLoader2 } from "@tabler/icons-react";
import { useState } from "react";
import toast from "react-hot-toast";

import { GitHubIcon } from "@/components/shared/icons";
import { authClient } from "@/lib/auth-client";

export const LoginForm = () => {
  const [isSocialLoading, setIsSocialLoading] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("");

  const handleClick = async () => {
    try {
      setIsSocialLoading(true);
      await authClient.signIn.social(
        {
          provider: "github",
        },
        {
          onSuccess: () => {
            toast.success("Please wait. We are logging you in");
          },
        },
      );
    } catch (error) {
      console.error(error);
      toast.error("Failed to sign in");
    } finally {
      setIsSocialLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email");
      return;
    }
    try {
      setIsLoading(true);
      const { data, error } = await authClient.signIn.magicLink({
        email,
        callbackURL: "/dashboard",
        newUserCallbackURL: "/welcome",
      });
      if (data && !error) {
        toast.success("Verification email sent. Please check your inbox");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to sign in");
    } finally {
      setIsLoading(false);
      setEmail("");
    }
  };

  return (
    <>
      <button
        type="button"
        className="btn btn-neutral btn-block mb-4"
        onClick={handleClick}
        disabled={isSocialLoading || isLoading}
      >
        {isSocialLoading ? (
          <IconLoader2 className="size-5 animate-spin" />
        ) : (
          <>
            <GitHubIcon className="mr-2 size-5" />
            Continue with GitHub
          </>
        )}
      </button>
      <div className="divider text-base-content">or</div>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email" className="label">
            <span className="label-text">Email</span>
          </label>
          <input
            id="email"
            type="email"
            placeholder="your@email.com"
            className="input w-full"
            required
            autoComplete="off"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLoading || isSocialLoading}
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary btn-block"
          disabled={isLoading || isSocialLoading || !email}
        >
          {isLoading ? (
            <IconLoader2 className="size-5 animate-spin" />
          ) : (
            "Continue with email"
          )}
        </button>
      </form>
    </>
  );
};
