import SignInForm from "../../components/auth/SignInForm";

export default function SignIn() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-6">
        <h1 className="text-2xl font-bold text-center mb-6">
          Login to your account
        </h1>
        <SignInForm />
      </div>
    </div>
  );
}