"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import FeatureCardNineteen from '@/components/sections/feature/FeatureCardNineteen';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import { Award, CheckCircle, Clock, Dumbbell, Heart, MapPin, Phone, Sparkles, Star, Users, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="largeSizeMediumTitles"
      background="blurBottom"
      cardStyle="inset"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="layered"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          brandName="313 Fitness Club"
          navItems={[
            { name: "Services", id: "services" },
            { name: "About", id: "about" },
            { name: "Reviews", id: "reviews" },
            { name: "Contact", id: "contact" }
          ]}
          button={{ text: "Call Now", href: "tel:+923071110515" }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardCarousel
          title="Get Fit. Play Hard. Join 313 Fitness Club Today."
          description="Affordable fitness + indoor sports in Quaid-e-Azam Industrial Estate, Lahore. State-of-the-art equipment, welcoming community, and 24-hour access."
          tag="Welcome to Excellence"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          background={{ variant: "downward-rays-animated" }}
          buttons={[
            { text: "Book Free Trial", href: "#contact" },
            { text: "Call +92 307 1110515", href: "tel:+923071110515" }
          ]}
          buttonAnimation="slide-up"
          mediaItems={[
            { imageSrc: "http://img.b2bpic.net/free-photo/dumbbells-rack_23-2147688546.jpg", imageAlt: "313 Fitness Club main gym facility with modern equipment" },
            { imageSrc: "http://img.b2bpic.net/free-photo/man-working-out-gym_23-2148197794.jpg", imageAlt: "Cardio area with treadmills and exercise bikes" },
            { imageSrc: "http://img.b2bpic.net/free-photo/equipments-gym_93675-129477.jpg?_wi=1", imageAlt: "Complete free weights and dumbbell collection" },
            { imageSrc: "http://img.b2bpic.net/free-photo/full-shot-man-training-with-dumbbells_23-2149734709.jpg?_wi=1", imageAlt: "Group fitness class with professional training" },
            { imageSrc: "http://img.b2bpic.net/free-photo/male-field-hockey-coach-arena_23-2149668534.jpg?_wi=1", imageAlt: "Indoor cricket net facility for members" },
            { imageSrc: "http://img.b2bpic.net/free-photo/field-hockey-player-training-practicing-sport-grass_23-2149668556.jpg?_wi=1", imageAlt: "Professional indoor futsal court" }
          ]}
          ariaLabel="313 Fitness Club hero section with carousel gallery"
        />
      </div>

      <div id="socialProof" data-section="socialProof">
        <SocialProofOne
          title="Trusted by 300+ Members"
          description="4.4 ⭐ rating from our community. Join hundreds of satisfied members transforming their fitness journey at 313 Fitness Club."
          names={["300+ Active Members", "4.4★ Average Rating", "Open 24 Hours", "Multiple Sports Facilities"]}
          textboxLayout="default"
          useInvertedBackground={false}
          buttonAnimation="slide-up"
          ariaLabel="Social proof section - member ratings and statistics"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardNineteen
          title="Complete Fitness & Sports Solutions"
          description="Everything you need under one roof - from professional gym equipment to indoor sports courts. We cater to all fitness levels and sports interests."
          tag="What We Offer"
          tagIcon={Zap}
          tagAnimation="slide-up"
          textboxLayout="split"
          useInvertedBackground={false}
          features={[
            {
              id: 1,
              tag: "Strength Training",              title: "Full-Equipped Gym",              subtitle: "Professional Grade Equipment",              description: "Complete free weights, dumbbells, barbells, strength machines, and modern cardio equipment for all fitness levels.",              imageSrc: "http://img.b2bpic.net/free-photo/equipments-gym_93675-129477.jpg?_wi=2",              imageAlt: "Professional gym equipment and free weights",              buttons: [{ text: "Learn More", href: "#contact" }]
            },
            {
              id: 2,
              tag: "Group Activities",              title: "Fitness Classes",              subtitle: "Expert Guidance & Community",              description: "Professional trainers lead group fitness classes. Build strength, stamina, and friendships in a supportive environment.",              imageSrc: "http://img.b2bpic.net/free-photo/full-shot-man-training-with-dumbbells_23-2149734709.jpg?_wi=2",              imageAlt: "Group fitness class with professional instruction",              buttons: [{ text: "Join a Class", href: "#contact" }]
            },
            {
              id: 3,
              tag: "Indoor Sports",              title: "Cricket & Futsal",              subtitle: "Competitive & Recreational",              description: "Indoor cricket nets and professional futsal court. Perfect for teams, tournaments, and casual sports enthusiasts.",              imageSrc: "http://img.b2bpic.net/free-photo/male-field-hockey-coach-arena_23-2149668534.jpg?_wi=2",              imageAlt: "Indoor cricket facility",              buttons: [{ text: "Book Court", href: "tel:+923071110515" }]
            }
          ]}
          buttons={[{ text: "Book Free Trial", href: "#contact" }]}
          buttonAnimation="slide-up"
          ariaLabel="Features section showcasing gym facilities and services"
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardThree
          title="Why Choose 313 Fitness Club"
          description="Real numbers from our growing community. Join Lahore's most trusted fitness destination."
          tag="Our Impact"
          tagIcon={Award}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          metrics={[
            { id: "1", icon: Users, title: "Active Members", value: "300+" },
            { id: "2", icon: Star, title: "Average Rating", value: "4.4★" },
            { id: "3", icon: Clock, title: "24/7 Access", value: "Always Open" },
            { id: "4", icon: Dumbbell, title: "Facilities", value: "5 Types" }
          ]}
          buttons={[{ text: "Start Your Journey", href: "#contact" }]}
          buttonAnimation="slide-up"
          ariaLabel="Key metrics section showing club statistics"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="What Our Members Say"
          description="Real feedback from 313 Fitness Club members. See how we're transforming fitness in Lahore."
          tag="Member Stories"
          tagIcon={Heart}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          testimonials={[
            { id: "1", name: "Ali Khan", role: "Fitness Enthusiast", company: "QIE, Lahore", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/young-sports-man-happy-expression_1194-1589.jpg", imageAlt: "happy gym member portrait fitness" },
            { id: "2", name: "Fatima Ahmed", role: "Member", company: "Kot Lakhpat", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-young-fitness-woman_329181-1295.jpg", imageAlt: "woman fitness gym portrait smiling" },
            { id: "3", name: "Hassan Malik", role: "Sports Player", company: "Lahore", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/sportive-man-red-shirt-demonstrating-his-upper-muscles_114579-14211.jpg", imageAlt: "young man gym transformation portrait" },
            { id: "4", name: "Zainab Hussain", role: "Transformation Journey", company: "QIE Community", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/close-up-shot-smiling-sportswoman-wearing-activewear-sits-medicine-ball_197531-22610.jpg", imageAlt: "woman gym fitness journey portrait" },
            { id: "5", name: "Muhammad Saif", role: "Regular Member", company: "Lahore", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/close-up-handsome-african-athlete-with-healthy-tanned-skin-confident-look-wearing-black-sportswear-squinting-his-eyes-while-resting-outdoors-listening-his-favourite-music-with-earphones_273609-1205.jpg", imageAlt: "family gym fitness together portrait" },
            { id: "6", name: "Samira Rauf", role: "Gym & Sports", company: "Member", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-handsome-sportsman-holds-hand-chin-dark-background_613910-19200.jpg", imageAlt: "gym athlete training portrait professional" }
          ]}
          buttons={[{ text: "Join Our Community", href: "#contact" }]}
          buttonAnimation="slide-up"
          ariaLabel="Member testimonials section with ratings and reviews"
        />
      </div>

      <div id="about" data-section="about">
        <AboutMetric
          title="About 313 Fitness Club"
          useInvertedBackground={false}
          metricsAnimation="slide-up"
          metrics={[
            { icon: MapPin, label: "Location", value: "Quaid-e-Azam Industrial Estate" },
            { icon: Phone, label: "Contact", value: "+92 307 1110515" },
            { icon: Clock, label: "Hours", value: "Open Till 12 AM" },
            { icon: CheckCircle, label: "Mission", value: "Affordable Fitness for All" }
          ]}
          ariaLabel="About section with key club information"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Start Your Fitness Journey Today"
          description="Book your free trial, ask about membership options, or inquire about sports facilities. We're here to help you achieve your goals."
          inputs={[
            { name: "fullName", type: "text", placeholder: "Your Full Name", required: true },
            { name: "phone", type: "tel", placeholder: "Phone Number", required: true },
            { name: "email", type: "email", placeholder: "Email Address", required: false },
            { name: "goal", type: "text", placeholder: "Your Fitness Goal (Gym / Sports / Trial)", required: false }
          ]}
          textarea={{ name: "message", placeholder: "Tell us more about what you're looking for...", rows: 4, required: false }}
          useInvertedBackground={false}
          mediaAnimation="slide-up"
          mediaPosition="right"
          imageSrc="http://img.b2bpic.net/free-photo/field-hockey-player-training-practicing-sport-grass_23-2149668556.jpg?_wi=2"
          imageAlt="313 Fitness Club contact form section"
          buttonText="Book Free Trial"
          ariaLabel="Contact and trial booking form section"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseCard
          logoText="313 Fitness Club"
          copyrightText="© 2025 313 Fitness Club. All rights reserved."
          columns={[
            {
              title: "Quick Links",              items: [
                { label: "Home", href: "#hero" },
                { label: "Services", href: "#features" },
                { label: "Reviews", href: "#testimonials" },
                { label: "Contact", href: "#contact" }
              ]
            },
            {
              title: "Services",              items: [
                { label: "Gym Membership", href: "#contact" },
                { label: "Cricket Facility", href: "#contact" },
                { label: "Futsal Court", href: "#contact" },
                { label: "Personal Training", href: "#contact" }
              ]
            },
            {
              title: "Get In Touch",              items: [
                { label: "Call: +92 307 1110515", href: "tel:+923071110515" },
                { label: "Location: QIE, Lahore", href: "#about" },
                { label: "WhatsApp Us", href: "https://wa.me/923071110515" },
                { label: "Book Free Trial", href: "#contact" }
              ]
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Membership Terms", href: "#" }
              ]
            }
          ]}
          ariaLabel="Site footer with navigation and contact information"
        />
      </div>
    </ThemeProvider>
  );
}