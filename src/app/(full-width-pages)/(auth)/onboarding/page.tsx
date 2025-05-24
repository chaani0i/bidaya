import Onboarding from "@/components/auth/Onboarding";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Next.js Onboarding| TailAdmin - Next.js Onboarding",
  description: "This is Next.js Onboarding Page TailAdmin Dashboard Template",
};

export default function SignIn() {
  return <Onboarding />;
}
