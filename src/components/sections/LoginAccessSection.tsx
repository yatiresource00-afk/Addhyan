import Link from "next/link";
import { GraduationCap, Shield } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";

export function LoginAccessSection() {
  return (
    <section id="sign-in" className="border-y border-border bg-white py-16">
      <Container className="space-y-10">
        <SectionHeader
          eyebrow="Account access"
          title="Student login and Administration login"
          description="Choose the portal that matches your role. Students open courses and progress. Moderators and Directors manage the academy."
        />
        <div className="grid gap-6 md:grid-cols-2">
<article className="relative flex flex-col overflow-hidden rounded-xl border border-border p-6 text-white sm:p-8">
            <img
<div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/90 via-white/75 to-white/30" />
              src="/brand/student-portal-bg.png"
              alt=""
              aria-hidden
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <div className="relative z-10 flex flex-1 flex-col">
              <div className="bg-secondary text-primary mb-4 inline-flex size-11 items-center justify-center rounded-lg">
                <GraduationCap className="size-5" aria-hidden />
              </div>
              <h3 className="font-heading text-2xl font-semibold">Student login</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-white/90">
                Sign in with password, email OTP or WhatsApp OTP to open your enrolled courses, video
                modules and learning progress.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link href="/login" className={cn(buttonVariants({ size: "lg" }), "h-11 px-5")}>
                  Student sign in
                </Link>
                <Link
                  href="/register"
                  className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 bg-white/80 px-5")}
                >
                  Create student account
                </Link>
              </div>
            </div>
          </article>

          <article className="relative flex flex-col overflow-hidden rounded-xl border border-border p-6 text-white sm:p-8">
            <img
<div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#001850]/90 via-[#001850]/75 to-[#001850]/35" />
              src="/brand/admin-portal-bg.png"
              alt=""
              aria-hidden
              className="pointer-events-none absolute inset-0 h-full w-full object-cover "
            />
            <div className="relative z-10 flex flex-1 flex-col">
              <div className="mb-4 inline-flex size-11 items-center justify-center rounded-lg bg-white/10 text-white">
                <Shield className="size-5" aria-hidden />
              </div>
              <h3 className="font-heading text-2xl font-semibold">Administration login</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-white/80">
                For Moderators and Directors only. Manage users, enrolments, video lessons and site
                settings. Password, email OTP or WhatsApp OTP.
              </p>
              <div className="mt-6">
                <Link
                  href="/admin/login"
                  className={cn(
                    buttonVariants({ variant: "secondary", size: "lg" }),
                    "h-11 px-5"
                  )}
                >
                  Admin sign in
                </Link>
              </div>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
