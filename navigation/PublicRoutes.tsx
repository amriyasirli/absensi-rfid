import { SignedOut } from "@clerk/clerk-expo";
import { Slot } from "expo-router";
import React from "react";
import { StyleSheet } from "react-native";

const PublicRoutes = () => {
  return (
    <SignedOut>
      <Slot />
    </SignedOut>
  );
};

export default PublicRoutes;

const styles = StyleSheet.create({});
