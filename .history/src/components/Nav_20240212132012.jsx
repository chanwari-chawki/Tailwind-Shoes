import NikeLogo from "../assets/nike-logo.svg?react";
import { RxHamburgerMenu} from "react-icons/r"
export function Nav() {
  return (
    <div className="">
      {/* Logo */}
      <a href="">
      <NikeLogo className="h-20 w-20" />
      </a>
    </div>
  )
}