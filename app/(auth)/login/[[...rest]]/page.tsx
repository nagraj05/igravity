import { SignIn } from "@clerk/nextjs";
import { SIGNUP_URL } from "@/constants/app-routes";
import AfterHydration from "@/components/gravity-components/after-hydration";
import { authFormAppearance } from "@/lib/clerk-appearance";

export default function Login() {
  return (
    <AfterHydration>
      <SignIn signUpUrl={SIGNUP_URL} appearance={authFormAppearance} />
    </AfterHydration>
  );
}
