interface SignUpSchemeTypes {
  name: "firstName" | "lastName" | "email" | "password" | "confirmPassword";
  label: string;
  secureText?: boolean;
  icon?: boolean;
  inputMode?: "none" | "email" | "text" | "url" | "decimal" | "numeric";
  autoCapitalize?: "none" | "characters" | "sentences" | "words";
}

const SignUpField: SignUpSchemeTypes[] = [
  {
    name: "firstName",
    label: "Nama depan",
    inputMode: "text",
    autoCapitalize: "sentences",
  },
  {
    name: "lastName",
    label: "Nama belakang",
    inputMode: "text",
    autoCapitalize: "sentences",
  },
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
  {
    name: "confirmPassword",
    label: "Ulangi Password",
    secureText: true,
    icon: true,
  },
];

export default SignUpField;
