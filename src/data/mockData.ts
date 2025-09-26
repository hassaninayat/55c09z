const mockData = {
  companyInfo: {
    name: "Creative Visions",
    tagline: "Transforming Ideas into Visual Masterpieces",
    description: "Creative Visions is a premier graphic design studio dedicated to crafting stunning visual content that captivates and inspires. Our mission is to transform your ideas into visually compelling designs that elevate your brand.",
    address: "1234 Design Lane, Art City, Creativity State, 56789",
    phone: "(123) 456-7890",
    email: "info@creativevisions.com",
    socialLinks: {
      facebook: "https://facebook.com/creativevisions",
      twitter: "https://twitter.com/creativevisions",
      instagram: "https://instagram.com/creativevisions",
      linkedin: "https://linkedin.com/company/creativevisions"
    }
  },
  services: [
    {
      id: "service-1",
      title: "Brand Identity Design",
      description: "We create distinctive brand identities that resonate with your target audience and set you apart from the competition.",
      price: "$1,500"
    },
    {
      id: "service-2",
      title: "Print Design",
      description: "From brochures to billboards, our print design services cover a wide range of marketing materials to make your brand shine.",
      price: "Starting at $500"
    },
    {
      id: "service-3",
      title: "Digital Illustration",
      description: "Our digital illustrations add a unique and artistic flair to your projects, making them memorable and engaging.",
      price: "Starting at $300"
    },
    {
      id: "service-4",
      title: "Web Design",
      description: "We design beautiful and functional websites that provide an excellent user experience and drive conversions.",
      price: "Custom pricing based on project scope"
    }
  ],
  testimonials: [
    {
      id: "testimonial-1",
      name: "Jane Doe",
      photo: "/images/testimonials/jane-doe.jpg",
      feedback: "Creative Visions transformed our brand with their amazing design work. We couldn't be happier with the results!",
      company: "Doe Enterprises"
    },
    {
      id: "testimonial-2",
      name: "John Smith",
      photo: "/images/testimonials/john-smith.jpg",
      feedback: "The team at Creative Visions is incredibly talented and easy to work with. They delivered exactly what we needed.",
      company: "Smith & Co."
    },
    {
      id: "testimonial-3",
      name: "Emily Johnson",
      photo: "/images/testimonials/emily-johnson.jpg",
      feedback: "Their attention to detail and creativity is unmatched. Our new brand identity has received rave reviews.",
      company: "Johnson Design"
    }
  ],
  contactInfo: {
    phone: "(123) 456-7890",
    email: "contact@creativevisions.com",
    address: "1234 Design Lane, Art City, Creativity State, 56789",
    businessHours: "Monday - Friday: 9am - 6pm"
  },
  portfolioProjects: [
    {
      id: "project-1",
      title: "Brand Redesign for TechCorp",
      description: "A comprehensive brand redesign for TechCorp, including a new logo, color palette, and marketing materials.",
      image: "/images/portfolio/techcorp-redesign.jpg"
    },
    {
      id: "project-2",
      title: "Illustrations for Children's Book",
      description: "A series of whimsical illustrations created for a popular children's book, bringing the story to life.",
      image: "/images/portfolio/childrens-book.jpg"
    },
    {
      id: "project-3",
      title: "E-commerce Website Design for Fashion Brand",
      description: "Designed a sleek and modern e-commerce website for a leading fashion brand, enhancing user experience and driving sales.",
      image: "/images/portfolio/fashion-website.jpg"
    }
  ]
};

export default mockData;