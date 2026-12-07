"use client";

import NavbarDropdown from "./navbar-dropdown";
import NavbarLinkItem from "./navbar-link-item";

interface NavItem {
  name: string;
  link: string;
  children?: { name: string; link: string }[];
}

interface Props {
  items: NavItem[];
  onClick?: () => void;
}

export default function NavbarLinks({ items, onClick }: Props) {
  return (
    <>
      {items.map((item, index) =>
        item.children ? (
          <NavbarDropdown key={index} item={item} onClick={onClick} />
        ) : (
          <NavbarLinkItem
            key={index}
            name={item.name}
            link={item.link}
            onClick={onClick}
          />
        ),
      )}
    </>
  );
}
