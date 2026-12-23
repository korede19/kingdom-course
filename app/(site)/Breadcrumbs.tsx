import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbNode, graph } from "@/lib/schema";
import { academy } from "@/lib/site";
import styles from "./site.module.css";

/** Visible trail at the top of a page, plus the same trail as structured data. */
export function Breadcrumbs({ trail }: { trail: { name: string; path: string }[] }) {
  const all = [{ name: "Home", path: "/" }, ...trail];
  return (
    <>
      <JsonLd data={graph(breadcrumbNode(all))} />
      <div className={styles.paths}>
        <span className={styles.pathHere} aria-current="page">
          David Dixon
        </span>
        <Link href={academy()} className={styles.pathOther}>
          Free online course <span aria-hidden="true">→</span>
        </Link>
      </div>
      <nav aria-label="Breadcrumb" className={styles.crumbs}>
        <ol>
          {all.map((c, i) => (
            <li key={c.path}>
              {i < all.length - 1 ? <Link href={c.path}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
