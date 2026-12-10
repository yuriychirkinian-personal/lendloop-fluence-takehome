import { SignIn } from "@clerk/nextjs";
import { Brand } from "../../../components/brand";

export default function SignInPage() {
  return (
    <main className="auth-page">
      <section className="auth-story">
        <Brand />
        <div><span className="eyebrow light-eyebrow">Welcome back</span><h1>Good tools belong in good hands.</h1><p>Sign in to discover what your neighbors are sharing and keep track of every request.</p></div>
        <div className="auth-quote"><span>“</span><p>One drill shared is one less drill gathering dust.</p></div>
      </section>
      <section className="auth-form-panel"><div className="auth-mobile-brand"><Brand /></div><SignIn forceRedirectUrl="/dashboard" /></section>
    </main>
  );
}
