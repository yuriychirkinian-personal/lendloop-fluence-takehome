import { SignUp } from "@clerk/nextjs";
import { Brand } from "../../../components/brand";

export default function SignUpPage() {
  return (
    <main className="auth-page">
      <section className="auth-story signup-story">
        <Brand />
        <div><span className="eyebrow light-eyebrow">Join the loop</span><h1>Your next project starts nearby.</h1><p>Create an account to borrow useful gear, share what you own, and make the neighborhood a little lighter.</p></div>
        <div className="auth-benefits"><span>✓ Borrow without buying</span><span>✓ Give idle tools a purpose</span><span>✓ Build a trusted local network</span></div>
      </section>
      <section className="auth-form-panel"><div className="auth-mobile-brand"><Brand /></div><SignUp forceRedirectUrl="/dashboard" /></section>
    </main>
  );
}
