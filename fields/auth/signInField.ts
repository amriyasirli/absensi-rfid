interface SignInSchemeTypes {
  name: "email" | "password";
  label: string;
  secureText?: boolean;
  icon?: boolean;
  inputMode?: "none" | "email" | "text" | "url" | "decimal" | "numeric";
  autoCapitalize?: "none" | "characters" | "sentences" | "words";
}

const SignInField: SignInSchemeTypes[] = [
  {
    name: "email",
    label: "Email",
    inputMode: "email",
    autoCapitalize: "none",
  },
  {
    name: "password",
    label: "Password",
    secureText: true,
    icon: true,
  },
];

export default SignInField;
