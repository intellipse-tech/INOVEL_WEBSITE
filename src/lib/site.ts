export const site = {
  email: "shriniwasnatekar841@gmail.com",
  phone: "+91 9890264156",
  phoneHref: "tel:+919890264156",
  whatsappNumber: "919890264156",
  whatsappMessage: `Hello INOVEL,

I'm interested in learning more about your services and would like to discuss my project.

Please let me know a convenient time to connect.

Thank you.`,
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/inoveltech/" },
    { label: "Instagram", href: "https://www.instagram.com/inovel.in/" },
  ],
};

export const whatsappLink = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
  site.whatsappMessage,
)}`;
