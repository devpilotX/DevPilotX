import { getSortedPosts } from "@/lib/blog";

export const newsletterTitle = "Build notes from DevPilotX";
export const newsletterDescription =
  "Short field notes from Dipanshu Kumar on building websites, automating business workflows and running Linux servers, with examples from shipped projects.";

// A provider-hosted signup accepts subscriptions on its own HTTPS origin.
// Only a public landing-page URL belongs here. Provider secrets stay off-site.
const signupUrl = process.env.NEWSLETTER_SIGNUP_URL?.trim();
if (signupUrl && new URL(signupUrl).protocol !== "https:") {
  throw new Error("NEWSLETTER_SIGNUP_URL must be a public HTTPS signup page.");
}
export const hostedSignup = signupUrl || null;

export function getIssues() {
  return getSortedPosts().filter(post => post.newsletter);
}
