import * as z from "zod";

export const signInScheme = z.object({
  email: z
    .string({
      required_error: "Username is required",
    })
    .email({
      message: "Invalid email",
    })
    .min(1, "Username must be at least 1 character long"),
  password: z
    .string({
      required_error: "Password is required",
    })
    .min(1, "Password must be at least 1 character long"),
});

export const signUpScheme = z
  .object({
    firstName: z
      .string({
        required_error: "First name is required",
      })
      .min(3, "First name is required"),
    lastName: z
      .string({
        required_error: "Last name is required",
      })
      .min(3, "Last name is required!"),
    email: z.string().email({
      message: "Invalid Email!",
    }),
    password: z
      .string({
        required_error: "Password is required",
      })
      .min(8, "Minimal 8 karakter")
      .max(32, "Maksimal 32 karakter")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&^()]{8,}$/,
        {
          message: `Kata sandi harus minimal 8 karakter, mengandung huruf besar, huruf kecil, dan setidaknya satu simbol.`,
        }
      ),
    confirmPassword: z.string({
      required_error: "Confirm Password is required",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"], // akan menampilkan error di field confirmPassword
  });

export type SignInSchemeType = z.infer<typeof signInScheme>;
export type SignUpSchemeType = z.infer<typeof signUpScheme>;
