import { SignIn } from "@clerk/nextjs";
import { SIGNUP_URL } from "@/constants/app-routes";
import { authFormAppearance } from "@/lib/clerk-appearance";

export default function Login() {
  return <SignIn signUpUrl={SIGNUP_URL} appearance={authFormAppearance} />;
}
