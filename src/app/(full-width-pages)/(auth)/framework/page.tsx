import SelectFrameWork from "@/components/auth/FrameWork";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Next.js Onboarding| TailAdmin - Next.js Onboarding",
  description: "This is Next.js Onboarding Page TailAdmin Dashboard Template",
};

export default function FrameWorks() {
  return <SelectFrameWork />;
}
