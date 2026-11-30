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
          {/* Student Login Card - Light Sketch Theme */}
          <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 p-6 shadow-sm transition-shadow hover:shadow-md sm:p-8">
            <img
              src="/brand/student-portal-bg.png"
              alt=""
              aria-hidden
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/20"
            />
            <div className="relative z-10 flex flex-1 flex-col">
              <div className="mb-4 inline-flex size-11 items-center justify-center rounded-xl bg-navy/10 text-navy backdrop-blur-xs">
                <GraduationCap className="size-5" aria-hidden />
              </div>
              <h3 className="font-heading text-2xl font-bold text-navy">Student login</h3>
              <p className="mt-2 max-w-sm flex-1 text-sm leading-relaxed font-medium text-slate-700">
                Sign in with password, email OTP or WhatsApp OTP to open your enrolled courses, video
                modules and learning progress.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link href="/login" className={cn(buttonVariants({ size: "lg" }), "h-11 px-5 shadow-xs")}>
                  Student sign in
                </Link>
                <Link
                  href="/register"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-11 border-slate-300 bg-white/90 px-5 text-navy hover:bg-white"
                  )}
                >
                  Create student account
                </Link>
              </div>
            </div>
          </article>

          {/* Administration Login Card - Executive Navy Sketch Theme */}
          <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#001850]/20 p-6 text-white shadow-sm transition-shadow hover:shadow-md sm:p-8">
            <img
              src="/brand/admin-portal-bg.png"
              alt=""
              aria-hidden
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#001850]/95 via-[#001850]/80 to-[#001850]/25"
            />
            <div className="relative z-10 flex flex-1 flex-col">
              <div className="mb-4 inline-flex size-11 items-center justify-center rounded-xl border border-white/15 bg-white/15 text-white backdrop-blur-xs">
                <Shield className="size-5" aria-hidden />
              </div>
              <h3 className="font-heading text-2xl font-bold text-white">Administration login</h3>
              <p className="mt-2 max-w-sm flex-1 text-sm leading-relaxed text-white/90">
                For Moderators and Directors only. Manage users, enrolments, video lessons and site
                settings. Password, email OTP or WhatsApp OTP.
              </p>
              <div className="mt-6">
                <Link
                  href="/admin/login"
                  className={cn(
                    buttonVariants({ variant: "secondary", size: "lg" }),
                    "h-11 px-5 font-semibold shadow-xs"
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
