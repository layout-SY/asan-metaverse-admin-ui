import "./navigation.css";
import "./navigation.responsive.css";

import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import { useNavigationStore } from "~/widgets/side-navigation/model/navigation.store";
import { useUserStore } from "~/entities/users/model/user.store";

import useLanguage from "~/shared/lib/hooks/use-language";

import blankIcon from "~/shared/assets/icons/blank.icon";
import chevronLeftIcon from "~/shared/assets/icons/chevron-left.icon";
import chevronRightIcon from "~/shared/assets/icons/chevron-right.icon";
import keyboardArrowDownIcon from "~/shared/assets/icons/keyboard-arrow-down.icon";

import { buildNavigationItems } from "~/widgets/side-navigation/lib/build-navigation-items";

const Navigation = () => {
  const location = useLocation();
  const { mui } = useLanguage();
  const user = useUserStore((state) => state.user);

  const navigationItems = useMemo(() => buildNavigationItems(user?.roles), [user]);

  const [selectedLinks, setSelectedLinks] = useState(new Set());

  const isOpen = useNavigationStore((state) => state.isOpen);
  const toggleNavigation = useNavigationStore((state) => state.toggle);

  const handleOpen = (path: string) => {
    setSelectedLinks(new Set([path]));
  };

  const handleSelect = (path: string) => {
    const _newSet = new Set(selectedLinks);
    _newSet.has(path) ? _newSet.delete(path) : _newSet.add(path);
    setSelectedLinks(_newSet);
  };
  return (
    <nav id="nav" className={isOpen ? "open" : "closed"}>
      <button className="nav-toggle" onClick={() => toggleNavigation()}>
        {isOpen ? chevronLeftIcon : chevronRightIcon}
      </button>

      <div className="nav-content">
        {navigationItems.map((navItems, navIndex) => (
          <ul key={navIndex}>
            {navItems.map((x, i) => (
              <li key={i} className={location.pathname.startsWith(x.path) ? "nav-item active" : "nav-item"} data-expanded={selectedLinks.has(x.path)}>
                {x.sublinks.length > 0 && (
                  <button
                    type="button"
                    className="icon"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleSelect(x.path);
                    }}
                  >
                    {keyboardArrowDownIcon}
                  </button>
                )}
                <div className="nav-item-inner">
                  <Link to={x.path} data-active={location.pathname.startsWith(x.path)} onClick={() => handleOpen(x.path)}>
                    <div className="icon">{x.icon}</div>
                    <span className="ellipsis">{mui[x.label as keyof typeof mui]}</span>
                  </Link>
                  {x.sublinks.length > 0 &&
                    x.sublinks.map((y, j) => (
                      <Link key={y.path || j} to={y.path} className="nav-sublist-item" data-active={location.pathname === y.path}>
                        <div className="icon">{blankIcon}</div>
                        <span className="ellipsis">{mui[y.label as keyof typeof mui]}</span>
                      </Link>
                    ))}
                </div>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;
