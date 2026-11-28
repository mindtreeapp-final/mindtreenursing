// Next.js needs a page.js to publish the /christmas route.
// The page itself lives in christmas.js and christmas.css.
import Christmas from "./christmas";

export const metadata = {
  title: "Free 3-Day New Zealand OSCE Training | December Batches",
  description:
    "Free 3-day New Zealand OSCE training in Kerala this December. 10 AM to 5 PM, hostel on campus, limited seats. WhatsApp or call 9778286707.",
};

export default function ChristmasPage() {
  return <Christmas />;
}
