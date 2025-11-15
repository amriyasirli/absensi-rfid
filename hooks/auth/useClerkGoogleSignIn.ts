import { useClerkAuthService } from "@/services/apiAuth";
import { useMutation } from "@tanstack/react-query";

export const useClerkGoogleSignIn = () => {
  const { googleSignIn } = useClerkAuthService();

  return useMutation({
    mutationKey: ["sign-in-with-google"],
    mutationFn: googleSignIn,
    onSuccess: () => {
      // Toast.show({
      //   type: "success",
      //   text1: "Success",
      //   text2: "Login berhasil.",
      //   position: "bottom",
      //   visibilityTime: 4000,
      //   autoHide: true,
      // });
    },
    onError: (error: any) => {
      // Toast.show({
      //   type: "error",
      //   text1: "Something wrong!",
      //   text2: error.message || "Unknown error occurred.",
      //   position: "bottom",
      //   visibilityTime: 4000,
      //   autoHide: true,
      // });
    },
  });
};
