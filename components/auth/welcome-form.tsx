"use client";

import { IconLoader2 } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-hot-toast";

import { authClient } from "@/lib/auth-client";

export const WelcomeForm = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [name, setName] = useState<string>("");
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name) {
      toast.error("Please enter your full name");
      return;
    }
    try {
      setIsLoading(true);
      await authClient.updateUser(
        { name },
        {
          onSuccess: () => {
            toast.success("Onboarding completed successfully");
            router.push("/dashboard");
          },
        },
      );
    } catch (error) {
      console.error(error);
      toast.error("Failed to update name");
    } finally {
      setIsLoading(false);
      setName("");
    }
  };
  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name" className="label">
          <span className="label-text">Full Name</span>
        </label>
        <input
          id="name"
          type="text"
          placeholder="John Doe"
          className="input w-full"
          required
          autoComplete="off"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={isLoading}
        />
      </div>
      <button
        type="submit"
        className="btn btn-primary btn-block"
        disabled={isLoading || !name}
      >
        {isLoading ? (
          <IconLoader2 className="size-5 animate-spin" />
        ) : (
          <>Let&apos;s jump in</>
        )}
      </button>
    </form>
  );
};
