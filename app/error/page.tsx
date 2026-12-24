import NotFound from "../not-found";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "CODERZWEB | Page Not Found",
  description:
    "The page you are looking for could not be found. Return to CODERZWEB for web development, SEO, and performance marketing.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ErrorPage() {
  return <NotFound />;
}
