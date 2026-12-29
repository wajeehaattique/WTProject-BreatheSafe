export const metadata = {
  title: "BreatheSafe",
  description: "Find out if the air is safe for you today.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
