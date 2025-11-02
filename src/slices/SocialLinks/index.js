import React from "react";
import { PrismicLink } from "@prismicio/react";

const ICONS = {
  linkedin: "fab fa-linkedin",
  instagram: "fab fa-instagram",
  twitter: "fab fa-twitter",
  youtube: "fab fa-youtube",
  github: "fab fa-github",
  website: "fas fa-globe",
  email: "fas fa-envelope",
  whatsapp: "fab fa-whatsapp",
};

const SocialLinks = ({ slice }) => {
  return (
    <section className="flex gap-4 justify-center py-6">
      {slice.items.map((item, i) => {
        const icon = ICONS[item.icon] || "fas fa-link";
        return (
          <PrismicLink
            key={i}
            field={item.url}
            className="text-2xl hover:text-purple-600 transition-all"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className={icon}></i>
          </PrismicLink>
        );
      })}
    </section>
  );
};

export default SocialLinks;
