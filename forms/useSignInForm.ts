import { signInScheme, SignInSchemeType } from "@/schemes/auth.scheme";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

export const useSignInForm = () => {
  return useForm<SignInSchemeType>({
    resolver: zodResolver(signInScheme),
    defaultValues: {
      email: "",
      password: "",
    },
  });
};
