import CardNav from '../CardNav';

export const Navbar = () => {
  const items = [
    {
      label: "Product",
      bgColor: "#0D0716",
      textColor: "#fff",
      links: [
        { label: "Learn More", ariaLabel: "Learn more about Voixly", href: "/learn-more" },
        { label: "Pricing", ariaLabel: "View pricing", href: "/pricing" },
        { label: "Get Started", ariaLabel: "Get started with Voixly", href: "/get-started" }
      ]
    },
    {
      label: "Platform", 
      bgColor: "#170D27",
      textColor: "#fff",
      links: [
        { label: "Assistants", ariaLabel: "Explore assistants", href: "/dashboard#assistants" },
        { label: "Campaigns", ariaLabel: "View campaigns", href: "/dashboard#campaigns" }
      ]
    },
    {
      label: "Account",
      bgColor: "#271E37", 
      textColor: "#fff",
      links: [
        { label: "Login", ariaLabel: "Login", href: "/login" },
        { label: "Sign up", ariaLabel: "Sign up", href: "/signup" }
      ]
    }
  ];

  return (
    <CardNav
      brandName="Voixly"
      items={items.map(section => ({
        ...section,
        links: section.links.map(link => ({
          ...link,
          href: link.href || "#"
        }))
      }))}
      baseColor="var(--background)"
      menuColor="var(--foreground)"
      buttonBgColor="var(--primary)"
      buttonTextColor="var(--primary-foreground)"
      ease="power3.out"
    />
  );
};