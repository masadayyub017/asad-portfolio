import Image from "next/image";
import { stack } from "@/data/profile";
import { findLogo } from "@/lib/logos";

export default function MicrosoftStack() {
  return (
    <section className="stack" aria-labelledby="stack-title">
      <div className="wrap">
        <h2 id="stack-title">The Microsoft platform I work on</h2>
        <ul>
          {stack.map(({ name, use, file }) => {
            const logo = findLogo(file);
            return (
              <li key={file}>
                {logo && (
                  <span className="logo-tile">
                    <Image src={logo} alt="" width={32} height={32} unoptimized />
                  </span>
                )}
                <span>
                  <strong>{name}</strong>
                  <span>{use}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
