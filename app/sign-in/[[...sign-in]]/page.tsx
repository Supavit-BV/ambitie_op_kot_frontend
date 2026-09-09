import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-cream px-6">
      <SignIn
        appearance={{
          variables: {
            colorPrimary: "#084532",
            colorBackground: "#ffffff",
            colorForeground: "#084532",
            colorInput: "#ffffff",
            colorInputForeground: "#084532",
          },
        }}
      />
    </main>
  );
}
