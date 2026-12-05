"use client";

import Image from "next/image";
import { useState } from "react";
import { Hand } from "lucide-react";
import standing from "@/public/images/profile/figure/standing.webp";
import raising from "@/public/images/profile/figure/raising.webp";
import waving from "@/public/images/profile/figure/waving.webp";
import styles from "./about-figure.module.css";

const poses = [
  { image: standing, className: styles.standing },
  { image: raising, className: styles.raising },
  { image: waving, className: styles.waving },
];

export function AboutFigure() {
  const [replay, setReplay] = useState(0);

  return (
    <div className={styles.figure}>
      <div
        key={replay}
        className={styles.stage}
        data-replay={replay > 0 ? "" : undefined}
        role="img"
        aria-label="Illustrated figure of Divyanshu Pandey"
      >
        {poses.map(({ image, className }) => (
          <Image
            key={image.src}
            src={image}
            alt=""
            fill
            sizes="(min-width: 1200px) 245px, 185px"
            className={className}
          />
        ))}
      </div>
      <button type="button" className={styles.replay} onClick={() => setReplay((count) => count + 1)}>
        <Hand size={17} aria-hidden="true" />
        Say hi
      </button>
    </div>
  );
}
