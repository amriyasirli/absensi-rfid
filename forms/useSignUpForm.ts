import { signUpScheme, SignUpSchemeType } from "@/schemes/auth.scheme";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

export const useSignUpForm = () => {
  return useForm<SignUpSchemeType>({
    resolver: zodResolver(signUpScheme),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });
};
