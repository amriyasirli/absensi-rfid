// services/clerkAuthService.ts
import { useWarmUpBrowser } from "@/hooks/useWarmUpBrowser";
import { SignInSchemeType, SignUpSchemeType } from "@/schemes/auth.scheme";
import { useSSO, useSignIn, useSignUp } from "@clerk/clerk-expo";
import * as AuthSession from "expo-auth-session";
import * as WebBrowser from "expo-web-browser";

// Handle any pending authentication sessions
WebBrowser.maybeCompleteAuthSession();

export const useClerkAuthService = () => {
  useWarmUpBrowser();
  // Use the `useSSO()` hook to access the `startSSOFlow()` method
  const { startSSOFlow } = useSSO();

  const {
    signIn,
    setActive: setActiveSignIn,
    isLoaded: isLoadedSignIn,
  } = useSignIn();
  const {
    signUp,
    setActive: setActiveSignUp,
    isLoaded: isLoadedSignUp,
  } = useSignUp();

  const signInWithEmail = async (payload: SignInSchemeType) => {
    if (!isLoadedSignIn) return;

    try {
      const signInAttempt = await signIn.create({
        identifier: payload.email,
        password: payload.password,
      });

      if (signInAttempt.status === "complete") {
        await setActiveSignIn({ session: signInAttempt.createdSessionId });
      } else {
        throw new Error("Something went wrong during sign in!");
      }
    } catch (err: any) {
      throw new Error(err.errors?.[0]?.message || "Unknown error occurred.");
    }
  };

  const signUpWithEmail = async (payload: SignUpSchemeType) => {
    if (!isLoadedSignUp) {
      return;
    }
    try {
      await signUp.create({
        firstName: payload.firstName,
        lastName: payload.lastName,
        emailAddress: payload.email,
        password: payload.password,
      });

      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });
    } catch (err: any) {
      throw new Error(err.errors?.[0]?.message || "Unknown error occurred.");
      //   console.log('Error:> ' + err?.status || '');
      //   console.log('Error:> ' + err?.errors ? JSON.stringify(err.errors) : err);
    }
  };

  const verificationCode = async (code: string) => {
    if (!isLoadedSignUp) return;

    try {
      // Use the code the user provided to attempt verification
      const signUpAttempt = await signUp.attemptEmailAddressVerification({
        code,
      });

      // If verification was completed, set the session to active
      // and redirect the user
      if (signUpAttempt.status === "complete") {
        await setActiveSignUp({ session: signUpAttempt.createdSessionId });
        // Ambil info user dari Clerk
        if (signUp) {
          // Simpan ke Supabase
          //   const { data, error } = await supabase.from('users').insert([
          //     {
          //       email: signUp.emailAddress,
          //       firstname: signUp.firstName,
          //       lastname: signUp.lastName,
          //       username: signUp.username,
          //       avatar_url: null,
          //     },
          //   ]);
          //   if (error) {
          //     throw new Error(error.message);
          //   }
        }
      } else {
        throw new Error("Invalid verification code.");
      }
    } catch (err: any) {
      throw new Error(err.errors?.[0]?.message || "Unknown error occurred.");
    }
  };

  const googleSignIn = async () => {
    try {
      // Start the authentication process by calling `startSSOFlow()`
      const { createdSessionId, setActive } = await startSSOFlow({
        strategy: "oauth_google",
        redirectUrl: AuthSession.makeRedirectUri(),
      });

      // If sign in was successful, set the active session
      if (createdSessionId) {
        setActive!({ session: createdSessionId });
      } else {
        throw new Error("Failed to start SSO flow.");
      }
    } catch (err: any) {
      throw new Error(err.errors?.[0]?.message || "Unknown error occurred.");
    }
  };

  return {
    signInWithEmail,
    signUpWithEmail,
    verificationCode,
    googleSignIn,
  };
};
