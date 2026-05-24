import { RegisterForm } from "@/components/register-form";

export default function RegisterPage() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-4.5rem)] max-w-lg flex-col items-center justify-center px-6 py-12">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-ice">Join the frost</h1>
        <p className="mt-2 text-frost/70">
          Create an account to explore the protected dashboard.
        </p>
      </div>

      <div className="frost-card w-full rounded-2xl p-8">
        <RegisterForm />
      </div>
    </div>
  );
}
