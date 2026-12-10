import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <main className="page-shell">
      <div className="card">
        <SignUp forceRedirectUrl="/dashboard" />
      </div>
    </main>
  );
}
