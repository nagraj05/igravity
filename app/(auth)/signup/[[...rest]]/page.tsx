import { SignUp } from "@clerk/nextjs";
import { LOGIN_URL } from "@/constants/app-routes";
import { authFormAppearance } from "@/lib/clerk-appearance";

export default function Signup() {
  return <SignUp signInUrl={LOGIN_URL} appearance={authFormAppearance} />;
}
