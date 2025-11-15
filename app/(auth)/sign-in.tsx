import SignInField from "@/fields/auth/signInField";
import { useSignInForm } from "@/forms/useSignInForm";
import { useClerkGoogleSignIn } from "@/hooks/auth/useClerkGoogleSignIn";
import { SignInSchemeType } from "@/schemes/auth.scheme";
import { Ionicons } from "@expo/vector-icons";
import { useCallback, useState } from "react";
import { Controller } from "react-hook-form";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  Appbar,
  Button,
  HelperText,
  TextInput,
  Text as TextPaper,
} from "react-native-paper";

export default function SignInScreen({ navigation }: { navigation: any }) {
  const [isShowPasword, setIsShowPasword] = useState(false);
  const { isPending, mutateAsync: sigInMutate } = useClerkGoogleSignIn();
  const { isPending: isPendingGoogleSignIn, mutateAsync: googleSigInMutate } =
    useClerkGoogleSignIn();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useSignInForm();

  const onSignInPress = async (data: SignInSchemeType) => {
    // await sigInMutate(data);
  };

  const onSignInGooglePress = useCallback(async () => {
    await googleSigInMutate();
  }, []);

  const togglePassword = () => {
    setIsShowPasword((prev) => !prev);
  };
  return (
    <>
      <Appbar.Header mode="center-aligned" style={styles.bgWhite}>
        <Appbar.Content title={"auth.login"} />
      </Appbar.Header>
      <ScrollView className="flex-1 bg-white">
        <View className="flex">
          <View className="flex-row justify-center pt-8">
            <Image
              source={require("../../assets/images/icon.png")}
              className="h-32 w-32"
            />
          </View>
        </View>
        <View className="flex-1 bg-white px-8 pt-8">
          <View className="form gap-y-4">
            {SignInField.map(
              ({
                label,
                name,
                secureText,
                icon,
                autoCapitalize,
                inputMode,
              }) => (
                <View key={name}>
                  <Controller
                    control={control}
                    name={name}
                    rules={{
                      required: true,
                    }}
                    render={({ field: { onBlur, onChange, value } }) => (
                      <TextInput
                        mode="outlined"
                        label={label}
                        inputMode={inputMode}
                        autoCapitalize={autoCapitalize}
                        secureTextEntry={!isShowPasword && secureText}
                        value={value}
                        theme={{
                          colors: {
                            primary: "#333333",
                          },
                        }}
                        onBlur={onBlur}
                        onChangeText={onChange}
                        right={
                          icon ? (
                            <TextInput.Icon
                              icon={(props) => (
                                <Ionicons
                                  name={
                                    isShowPasword
                                      ? "eye-outline"
                                      : "eye-off-outline"
                                  }
                                  onPress={togglePassword}
                                  {...props}
                                />
                              )}
                            />
                          ) : null
                        }
                      />
                    )}
                  />
                  {errors[name] && (
                    <HelperText type="error" visible={!!errors[name]}>
                      {errors[name]?.message}
                    </HelperText>
                  )}
                </View>
              )
            )}
            <Button
              mode="contained"
              style={{ borderRadius: 8, marginTop: 24 }}
              contentStyle={{ paddingVertical: 2 }}
              labelStyle={{ fontSize: 16 }}
              disabled={isPending || isPendingGoogleSignIn}
              loading={isPending}
              onPress={handleSubmit(onSignInPress)}
            >
              {"auth.login"}
            </Button>
          </View>
          <Text className="py-5 text-center text-xl font-bold text-gray-700">
            {"auth.or"}
          </Text>
          <View className="flex-row justify-center space-x-12">
            <Button
              icon={() => (
                <Image
                  source={{
                    uri: "https://cdn4.iconfinder.com/data/icons/logos-brands-7/512/google_logo-google_icongoogle-512.png",
                  }}
                  className="h-10 w-10"
                />
              )}
              mode="elevated"
              dark={false}
              style={{ backgroundColor: "white" }}
              labelStyle={{ fontSize: 16 }}
              disabled={isPending || isPendingGoogleSignIn}
              loading={isPendingGoogleSignIn}
              onPress={onSignInGooglePress}
            >
              {"auth.googleSignIn"}
            </Button>
          </View>
          <View className="mt-12 flex-row justify-center">
            <TextPaper variant="bodyLarge">{"auth.noAccount"}</TextPaper>
            <TouchableOpacity
              disabled={isPending || isPendingGoogleSignIn}
              onPress={() => navigation.navigate("SignUp")}
            >
              <TextPaper variant="bodyLarge" style={{ color: "blue" }}>
                {" "}
                {"register"}
              </TextPaper>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  logoGoogle: {
    height: 32,
    width: 32,
  },
  bgWhite: {
    backgroundColor: "#FFFFFF",
  },
});
