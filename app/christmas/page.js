// Next.js needs a page.js to publish the /christmas route.
// The page itself lives in christmas.js and christmas.css.
import Christmas from "./christmas";

export const metadata = {
  title: "2-Week New Zealand OSCE Training — Just NZD 800 | Mindtree",
  description:
    "2-week OSCE training in New Zealand for just NZD 800, in Auckland and Christchurch. For internationally qualified nurses who have cleared the theory exam. WhatsApp or call 9778286707.",
};

export default function ChristmasPage() {
  return <Christmas />;
}
