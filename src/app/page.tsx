"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import FaqBase from '@/components/sections/faq/FaqBase';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { Coffee, Sparkles, Heart, HelpCircle } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-bubble"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="medium"
      background="animatedGrid"
      cardStyle="glass-depth"
      primaryButtonStyle="flat"
      secondaryButtonStyle="solid"
      showBlurBottom={true}
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          brandName="Brew Haven"
          logoAlt="Brew Haven logo"
          button={{
            text: "Reserve Now",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardGallery
          title="Brew Haven - Your Daily Coffee Escape"
          description="Discover the perfect cup of coffee crafted by passionate baristas using the finest beans from around the world"
          tag="Premium Coffee"
          tagIcon={Coffee}
          buttons={[
            {
              text: "Order Now",
              href: "#features"
            },
            {
              text: "Learn More",
              href: "about"
            }
          ]}
          mediaItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764081214048-3h9271pj.jpg",
              imageAlt: "Specialty coffee latte art"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764081215252-p510f9et.jpg",
              imageAlt: "Coffee shop interior"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764081216431-2efwwfzl.jpg",
              imageAlt: "Fresh coffee beans"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764081217682-czr7qclj.jpg",
              imageAlt: "Barista making espresso"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764081218776-45zvbf09.jpg",
              imageAlt: "Cozy seating area"
            }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="About Brew Haven"
          description={[
            "At Brew Haven, we believe that every cup of coffee tells a story. Founded in 2015, our coffeeshop has become a beloved gathering place for coffee enthusiasts and casual visitors alike.",
            "We source our beans directly from ethical farmers across Africa, South America, and Asia. Each roast is carefully crafted by our expert roasters to bring out the unique flavors and characteristics of each origin.",
            "Our mission is simple: serve exceptional coffee in a warm, welcoming environment where community comes first."
          ]}
          buttons={[
            {
              text: "Visit Us Today",
              href: "contact"
            }
          ]}
          showBorder={true}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardOne
          title="Our Signature Drinks"
          description="Carefully crafted beverages that showcase our passion for coffee excellence"
          tag="Featured"
          tagIcon={Sparkles}
          textboxLayout="default"
          animationType="slide-up"
          gridVariant="three-columns-all-equal-width"
          features={[
            {
              title: "Signature Espresso",
              description: "Double shot of our house blend espresso with velvety crema and bold, rich flavors that define specialty coffee",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764081219837-i1nk63t1.jpg",
              imageAlt: "Double espresso shot"
            },
            {
              title: "Artisan Cappuccino",
              description: "Perfectly steamed milk with microfoam creating the ideal canvas for our award-winning espresso blend",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764081220857-uresl8an.jpg",
              imageAlt: "Cappuccino with latte art"
            },
            {
              title: "Fresh Pastries",
              description: "Freshly baked croissants, donuts, and pastries made daily by our in-house bakery team",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764081221986-d9pbvk2b.jpg",
              imageAlt: "Selection of fresh pastries"
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="What Our Customers Say"
          description="Real feedback from coffee lovers who visit Brew Haven regularly"
          tag="Reviews"
          tagIcon={Heart}
          textboxLayout="default"
          animationType="scale-rotate"
          gridVariant="two-columns-alternating-heights"
          testimonials={[
            {
              id: "1",
              name: "Sarah Thompson",
              role: "Regular Customer",
              company: "Coffee Enthusiast",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764081223051-tyeqelfq.jpg",
              imageAlt: "Portrait of Sarah"
            },
            {
              id: "2",
              name: "Michael Chen",
              role: "Local Business Owner",
              company: "Community Member",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764081223861-660lniys.jpg",
              imageAlt: "Portrait of Michael"
            },
            {
              id: "3",
              name: "Emma Rodriguez",
              role: "Student",
              company: "Campus Regular",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764081224872-xzmstxuc.jpg",
              imageAlt: "Portrait of Emma"
            },
            {
              id: "4",
              name: "David Williams",
              role: "Freelancer",
              company: "Remote Worker",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764081226077-74eos3tp.jpg",
              imageAlt: "Portrait of David"
            }
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqBase
          title="Frequently Asked Questions"
          description="Find answers to common questions about Brew Haven and our services"
          tag="Help"
          tagIcon={HelpCircle}
          textboxLayout="default"
          animationType="smooth"
          faqs={[
            {
              id: "1",
              title: "What hours are you open?",
              content: "We're open Monday to Sunday from 6:00 AM to 8:00 PM. We also offer early morning rush specials from 6-7 AM with 15% off all beverages."
            },
            {
              id: "2",
              title: "Do you offer WiFi and seating?",
              content: "Yes! Free high-speed WiFi is available to all customers. We have comfortable seating throughout the shop, including a quiet study area and a social gathering space."
            },
            {
              id: "3",
              title: "Can I order online for pickup?",
              content: "Absolutely! You can order through our mobile app or website for pickup within 15 minutes. We also offer delivery in the local area."
            },
            {
              id: "4",
              title: "Do you have options for dietary restrictions?",
              content: "Yes, we offer oat, almond, soy, and coconut milk alternatives. All our pastries are labeled for common allergens, and we have vegan pastry options available."
            },
            {
              id: "5",
              title: "Can I book a private event or meeting room?",
              content: "We have a private meeting room available for rent. It accommodates up to 20 people and includes complimentary coffee and light snacks. Contact us for booking details."
            },
            {
              id: "6",
              title: "Where do you source your coffee beans from?",
              content: "We work directly with ethical farmers in Ethiopia, Colombia, Kenya, and Peru. We visit our suppliers annually to ensure fair practices and quality standards."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Get In Touch"
          description="Have questions or want to make a reservation? We'd love to hear from you. Reach out and we'll respond within 24 hours."
          inputs={[
            {
              name: "name",
              type: "text",
              placeholder: "Your name",
              required: true
            },
            {
              name: "email",
              type: "email",
              placeholder: "Your email",
              required: true
            },
            {
              name: "phone",
              type: "tel",
              placeholder: "Phone number",
              required: false
            }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us about your inquiry or reservation request...",
            rows: 5,
            required: true
          }}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764081227239-12zfc5op.jpg"
          imageAlt="Brew Haven interior"
          mediaPosition="right"
          buttonText="Send Message"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Brew Haven"
          columns={[
            {
              items: [
                {
                  label: "Home",
                  href: "#"
                },
                {
                  label: "About Us",
                  href: "about"
                },
                {
                  label: "Menu",
                  href: "#features"
                },
                {
                  label: "Contact",
                  href: "contact"
                }
              ]
            },
            {
              items: [
                {
                  label: "Hours",
                  href: "#"
                },
                {
                  label: "Location",
                  href: "#"
                },
                {
                  label: "Careers",
                  href: "#"
                },
                {
                  label: "Feedback",
                  href: "#"
                }
              ]
            },
            {
              items: [
                {
                  label: "Instagram",
                  href: "#"
                },
                {
                  label: "Facebook",
                  href: "#"
                },
                {
                  label: "Twitter",
                  href: "#"
                },
                {
                  label: "Newsletter",
                  href: "#"
                }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}