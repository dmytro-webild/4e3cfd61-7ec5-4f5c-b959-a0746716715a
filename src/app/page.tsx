"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import { Coffee } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="mediumLargeSizeMediumTitles"
        background="fluid"
        cardStyle="glass-elevated"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="glass"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "Menu",
          id: "#popular-menu",
        },
        {
          name: "Reviews",
          id: "#reviews",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      logoSrc="http://img.b2bpic.net/free-photo/clean-white-paper-bags-with-coffee-cup-table_9975-134629.jpg"
      logoAlt="KopiKita Nilai Logo"
      brandName="KopiKita Nilai"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{
        variant: "plain",
      }}
      title="Fresh Coffee. Good Vibes. Your Favourite Spot in Nilai."
      description="Premium coffee, matcha and signature drinks made fresh daily at affordable prices."
      leftCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/busy-asian-journalist-takes-interview-famous-celebrity-makes-notes-notepad_273609-18135.jpg",
          imageAlt: "KopiKita Signature Drink",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/latte-coffee-cup_1203-3394.jpg",
          imageAlt: "Barista Preparing Coffee",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/glass-frappucino-table_23-2148922865.jpg",
          imageAlt: "Various Signature Drinks",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/always-is-great-spend-some-time-with-friends_329181-2895.jpg",
          imageAlt: "Friends enjoying coffee",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/team-young-colleagues-having-meeting-cafe_273609-16250.jpg",
          imageAlt: "Colleagues having meeting",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/friends-studying-together-cafe_273609-13442.jpg",
          imageAlt: "KopiKita Nilai Exterior at Night",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/brown-brew-maker-jar-freshness_1203-3928.jpg",
          imageAlt: "Assortment of Coffee Drinks",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/black-cafe-food-old-background_1339-66.jpg",
          imageAlt: "Happy Customer with Coffee",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/multicultural-friends-laughing-together-medium-shot_23-2148422484.jpg",
          imageAlt: "Friends laughing together",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/learning-together-brings-better-results_329181-2908.jpg",
          imageAlt: "Students studying together",
        },
      ]}
      buttons={[
        {
          text: "Call Now",
          href: "tel:+60123456789",
        },
        {
          text: "WhatsApp Order",
          href: "https://wa.me/60123456789",
        },
        {
          text: "View Menu",
          href: "#popular-menu",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/african-american-man-red-t-shirt-smiling-yellow-wall_291650-225.jpg",
          alt: "Customer 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/expressive-senior-woman-posing_344912-3035.jpg",
          alt: "Customer 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/person-enjoying-berry-snack-outdoors_52683-107514.jpg",
          alt: "Customer 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-woman-isolated-dark-wall-showing-thumbs-up-with-two-hands_114579-58464.jpg",
          alt: "Customer 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/supportive-cute-blond-girlfriend-cheering-liking-interesting-concept-cool-idea-thumbsup-smiling_1258-229592.jpg",
          alt: "Customer 5",
        },
      ]}
      avatarText="⭐⭐⭐⭐⭐ 4.9 Rating (28+ Reviews) | Open Daily Until 1AM"
      carouselPosition="right"
      marqueeItems={[
        {
          type: "image",
          src: "http://img.b2bpic.net/free-vector/coffee-logo-template_23-2150529118.jpg",
          alt: "Coffee Bean Logo",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-vector/premium-quality_1034-286.jpg",
          alt: "Quality Seal",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/top-view-shape-star-table_23-2148330475.jpg",
          alt: "Customer Favorite Icon",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-vector/gradient-cafe-signage-design_23-2149281253.jpg",
          alt: "Fresh Brew Icon",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/female-holding-stencil-outdoors-with-sign_53876-42849.jpg",
          alt: "WiFi Available Icon",
        },
      ]}
    />
  </div>

  <div id="why-choose-us" data-section="why-choose-us">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "1",
          value: "Signature",
          title: "Signature Drinks",
          items: [
            "Cloud Black Latte",
            "Tiramisu Latte",
            "Cream Cloud",
          ],
        },
        {
          id: "2",
          value: "Affordable",
          title: "Affordable Prices",
          items: [
            "Starting from RM7",
            "Great Value",
          ],
        },
        {
          id: "3",
          value: "Late Night",
          title: "Late Night Hangout",
          items: [
            "Open until 1AM Daily",
            "Comfortable Environment",
          ],
        },
      ]}
      title="Why Choose KopiKita?"
      description="Experience the unique blend of quality, affordability, and a vibrant atmosphere."
    />
  </div>

  <div id="popular-menu" data-section="popular-menu">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Americano",
          price: "RM7",
          imageSrc: "http://img.b2bpic.net/free-photo/high-view-cup-coffee-table_23-2148251702.jpg",
          imageAlt: "Americano",
        },
        {
          id: "2",
          name: "Latte",
          price: "RM9",
          imageSrc: "http://img.b2bpic.net/free-photo/cup-hot-cappuccino-plate-with-cookies-top-view_140725-7005.jpg",
          imageAlt: "Latte",
        },
        {
          id: "3",
          name: "Cappuccino",
          price: "RM9",
          imageSrc: "http://img.b2bpic.net/free-photo/cup-cappuccino-served-with-cookies_141793-16618.jpg",
          imageAlt: "Cappuccino",
        },
        {
          id: "4",
          name: "Cloud Black Latte",
          price: "RM12",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-ice-coffee-with-milk-table_23-2148463964.jpg",
          imageAlt: "KopiKita Cloud Black Latte",
        },
        {
          id: "5",
          name: "Earl Grey Matcha",
          price: "RM10",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-woman-holding-hands-trendy-green-matcha-drink-with-latte-art_169016-34119.jpg",
          imageAlt: "Earl Grey Matcha",
        },
        {
          id: "6",
          name: "Taro Matcha",
          price: "RM11",
          imageSrc: "http://img.b2bpic.net/free-photo/matcha-latte-with-drizzles-white-pedestal_23-2152002565.jpg",
          imageAlt: "Taro Matcha",
        },
        {
          id: "7",
          name: "Virgin Mojito",
          price: "RM10",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-smiley-woman-pouring-sangria_23-2149426400.jpg",
          imageAlt: "Virgin Mojito",
        },
        {
          id: "8",
          name: "Sparkling Espresso",
          price: "RM11",
          imageSrc: "http://img.b2bpic.net/free-photo/iced-coffee-glass-with-ice-sugar-syrup_166373-764.jpg",
          imageAlt: "Sparkling Espresso",
        },
      ]}
      title="Popular Menu"
      description="Our most loved coffee, matcha, and mocktail selections."
      buttons={[
        {
          text: "See Full Menu",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="signature-drinks" data-section="signature-drinks">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="asymmetric-60-wide-40-narrow"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Cloud Black Latte",
          price: "RM12",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-hot-coffee-table_53876-33528.jpg",
          imageAlt: "Cloud Black Latte",
          priceButtonProps: {
            text: "Order Now",
          },
        },
        {
          id: "2",
          name: "Cream Cloud",
          price: "RM13",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-cup-cappuccino-with-raspberries-blackberries-black-currants-macarons-stand-wooden-surface_141793-18622.jpg",
          imageAlt: "Cream Cloud",
          priceButtonProps: {
            text: "Order Now",
          },
        },
        {
          id: "3",
          name: "Strawberry Matcha",
          price: "RM13",
          imageSrc: "http://img.b2bpic.net/free-photo/man-drinking-matcha-tea_23-2150163372.jpg",
          imageAlt: "Strawberry Matcha",
          priceButtonProps: {
            text: "Order Now",
          },
        },
      ]}
      title="Our Signature Drinks"
      description="Handcrafted to perfection, these are the must-try beverages at KopiKita Nilai."
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          handle: "Google Review",
          testimonial: "My favourite Coconut Sea Salt, should try! Great place and friendly staff.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-beautiful-joyful-african-student-woman-with-dark-wavy-hair-green-cardigan-sitting-cafe-drinking-cup-coffee-smiling-camera-woman-waiting-her-boyfriend-after-university_176420-12329.jpg",
          imageAlt: "Sarah J.",
        },
        {
          id: "2",
          name: "Michael C.",
          handle: "Google Review",
          testimonial: "Good place and vibe. Tempat best untuk hangout with friends or for studying.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-cup-coffee_23-2148494611.jpg",
          imageAlt: "Michael C.",
        },
        {
          id: "3",
          name: "Emily R.",
          handle: "Google Review",
          testimonial: "Excellent coffee and super cozy atmosphere. Perfect for remote work!",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-older-business-woman-having-cup-coffee-working-laptop_23-2148661151.jpg",
          imageAlt: "Emily R.",
        },
        {
          id: "4",
          name: "David K.",
          handle: "Google Review",
          testimonial: "The Cloud Black Latte is a game-changer! Definitely my new regular spot.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-friends-enjoying-time-together_23-2148395433.jpg",
          imageAlt: "David K.",
        },
        {
          id: "5",
          name: "Grace L.",
          handle: "Google Review",
          testimonial: "Love the late-night hours and the amazing selection of matcha drinks. A must-visit!",
          imageSrc: "http://img.b2bpic.net/free-photo/waitress-resting-with-cup-drink_23-2147830588.jpg",
          imageAlt: "Grace L.",
        },
        {
          id: "6",
          name: "Alex W.",
          handle: "Google Review",
          testimonial: "Friendly service and delicious pastries. KopiKita has it all for a perfect coffee experience.",
          imageSrc: "http://img.b2bpic.net/free-photo/elegant-vegan-alcohol-arrangement_23-2149337753.jpg",
          imageAlt: "Alex W.",
        },
      ]}
      title="Customer Reviews"
      description="Hear what our amazing customers have to say about KopiKita Nilai."
      buttons={[
        {
          text: "View All Reviews",
          href: "https://g.page/KopiKitaNilai/reviews",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="Our Story"
      title="About KopiKita Nilai"
      description="KopiKita is a relaxed coffee spot in Nilai known for its Cloud Black Latte, Tiramisu Latte and handcrafted drinks made fresh every day."
      subdescription="We pride ourselves on using fresh ingredients, offering affordable pricing, providing friendly service, and creating a cozy environment for everyone."
      icon={Coffee}
      imageSrc="http://img.b2bpic.net/free-photo/freelance-asian-woman-working-home-business-female-working-laptop-using-mobile-phone-talking-with-customer-sofa-living-room-home_7861-1858.jpg"
      imageAlt="KopiKita Nilai Cafe Interior"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="gallery" data-section="gallery">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Cafe Interior",
          price: "",
          imageSrc: "http://img.b2bpic.net/free-photo/serious-blonde-girl-black-shoes-chilling-outdoor-cafe-enjoying-tea-attractive-young-woman-wears-stylish-sandals-brown-hat-looking-away-holding-cup-coffee_197531-4274.jpg",
          imageAlt: "KopiKita Cafe Interior",
        },
        {
          id: "2",
          name: "Signature Coffee",
          price: "",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hot-cup-coffee_53876-123577.jpg",
          imageAlt: "Signature Coffee Drink",
        },
        {
          id: "3",
          name: "Happy Customers",
          price: "",
          imageSrc: "http://img.b2bpic.net/free-photo/friends-spending-together-afternoon_1139-275.jpg",
          imageAlt: "Customers Enjoying Coffee",
        },
        {
          id: "4",
          name: "Night Ambiance",
          price: "",
          imageSrc: "http://img.b2bpic.net/free-photo/urban-mysterious-lights-film-aesthetic_23-2149098540.jpg",
          imageAlt: "KopiKita at Night",
        },
        {
          id: "5",
          name: "Handcrafted Drinks",
          price: "",
          imageSrc: "http://img.b2bpic.net/free-photo/crop-woman-pouring-batter-into-muffin-tin_23-2147787092.jpg",
          imageAlt: "Barista Handcrafting Drink",
        },
        {
          id: "6",
          name: "Cozy Corner",
          price: "",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-sitting-cafe-drinking-coffee-working-computer_1303-30730.jpg",
          imageAlt: "Cozy Cafe Corner",
        },
      ]}
      title="Our Visual Story"
      description="A glimpse into the vibrant atmosphere and delicious offerings at KopiKita Nilai."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Get in Touch with KopiKita Nilai"
      description="5847 Jalan BBN 9/3K Taman Desa Anggerik 71800 Nilai Negeri Sembilan. We're here to serve you!"
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Phone Number",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Your Message",
        rows: 4,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/lovable-tanned-caucasian-woman-posing-with-pleasure-near-cafeteria-fashionable-fair-haired-girl-sunglasses-enjoying-photoshoot-summer-weekend_197531-9241.jpg"
      imageAlt="KopiKita Nilai Location on Map"
      mediaAnimation="slide-up"
      mediaPosition="right"
      buttonText="Send Inquiry"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Quick Links",
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "Menu",
              href: "#popular-menu",
            },
            {
              label: "Reviews",
              href: "#reviews",
            },
            {
              label: "About Us",
              href: "#about",
            },
          ],
        },
        {
          title: "Contact Us",
          items: [
            {
              label: "Call Now",
              href: "tel:+60123456789",
            },
            {
              label: "WhatsApp",
              href: "https://wa.me/60123456789",
            },
            {
              label: "Get Directions",
              href: "https://maps.app.goo.gl/YourGoogleMapsLink",
            },
          ],
        },
        {
          title: "Operating Hours",
          items: [
            {
              label: "Open Daily",
              href: "#",
            },
            {
              label: "Until 1 AM",
              href: "#",
            },
          ],
        },
      ]}
      logoText="KopiKita Nilai"
      copyrightText="© 2024 KopiKita Nilai. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
