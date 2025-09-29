function myFunction() {
  const navItems = document.getElementById("menuItems");
  if (navItems.className === "menu-items") {
    navItems.className += " responsive";
  } else {
    navItems.className = "menu-items";
  }
}