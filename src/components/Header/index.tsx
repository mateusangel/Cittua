import React from "react";

function Header({ children }: { children: React.ReactNode}) {
  return (
    <div className="c-header">
      { children }
    </div>
  )
}

export default Header