import { SignUp } from "@clerk/nextjs";
import { LOGIN_URL } from "@/constants/app-routes";
import AfterHydration from "@/components/gravity-components/after-hydration";
import { authFormAppearance } from "@/lib/clerk-appearance";

export default function Signup() {
  return (
    <AfterHydration>
      <SignUp signInUrl={LOGIN_URL} appearance={authFormAppearance} />
    </AfterHydration>
  );
}
