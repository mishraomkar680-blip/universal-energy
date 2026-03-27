import Array "mo:core/Array";

actor {
  type HealingService = {
    name : Text;
    description : Text;
    icon : Text;
  };

  type CrystalProduct = {
    name : Text;
    description : Text;
  };

  type Testimonial = {
    quote : Text;
  };

  type ContactInfo = {
    whatsapp : Text;
    email : Text;
  };

  let healingServices : [HealingService] = [
    {
      name = "Akashic Records Reading";
      description = "Discover your soul's journey and receive spiritual guidance.";
      icon = "🔮";
    },
    {
      name = "Tarot Card Reading";
      description = "Get clarity about life situations and future possibilities.";
      icon = "🃏";
    },
    {
      name = "Aura Reading & Energy Healing";
      description = "Identify and balance your energetic field.";
      icon = "🌈";
    },
    {
      name = "Pendulum Dowsing";
      description = "Receive intuitive yes/no guidance.";
      icon = "🧿";
    },
    {
      name = "Energy Healing";
      description = "Release negativity and restore inner harmony.";
      icon = "✨";
    },
  ];

  let crystalProducts : [CrystalProduct] = [
    {
      name = "All-in-One Crystal Bracelet";
      description = "Multiple healing crystals for love, protection, abundance, and balance.";
    },
    {
      name = "Protection Rotation Bracelet";
      description = "Shields your aura from negative energies with powerful protective stones.";
    },
    {
      name = "7 Chakra Bracelet";
      description = "Seven crystals aligned to balance and activate all your chakras.";
    },
    {
      name = "Rose Quartz Bracelet";
      description = "Opens the heart chakra to attract love, self-care, and compassion.";
    },
  ];

  let testimonials : [Testimonial] = [
    { quote = "The reading gave me deep clarity about my life path. I feel truly guided now." },
    { quote = "I felt very peaceful after the healing session. My energy completely transformed." },
    { quote = "The crystal bracelet is beautiful and powerful. I wear it every single day." },
  ];

  let contactInfo : ContactInfo = {
    whatsapp = "8779191599";
    email = "universalenergypradnya@gmail.com";
  };

  public query ({ caller }) func getHealingServices() : async [HealingService] {
    healingServices;
  };

  public query ({ caller }) func getCrystalProducts() : async [CrystalProduct] {
    crystalProducts;
  };

  public query ({ caller }) func getTestimonials() : async [Testimonial] {
    testimonials;
  };

  public query ({ caller }) func getContactInfo() : async ContactInfo {
    contactInfo;
  };
};
