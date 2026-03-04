import React from "react";
import {
  ShoppingBag,
  Users,
  Award,
  TrendingUp,
  Heart,
  Shield,
  Truck,
  Clock,
} from "lucide-react";
import Header from "../components/Header/Header";
import { Link } from "react-router-dom";

export default function AboutUsPage() {
  const values = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Customer First",
      description:
        "Your satisfaction is our top priority. We're committed to providing exceptional service and quality products.",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Trust & Quality",
      description:
        "Every product is carefully selected and verified to meet our high standards of quality and authenticity.",
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: "Fast Delivery",
      description:
        "Quick and reliable shipping to get your products to you as soon as possible, wherever you are.",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Best Value",
      description:
        "Competitive prices without compromising on quality. Great deals and offers throughout the year.",
    },
  ];

  const stats = [
    { number: "10,000+", label: "Happy Customers" },
    { number: "5,000+", label: "Products" },
    { number: "50+", label: "Categories" },
    { number: "24/7", label: "Support" },
  ];

  const team = [
    {
      name: "Md. Saiful Islam",
      role: "Founder & CEO",
      description: "Visionary leader with 15 years of ecommerce experience",
    },
    {
      name: "Ayesha Khan",
      role: "Head of Operations",
      description: "Expert in logistics and supply chain management",
    },
    {
      name: "Ravi Patel",
      role: "Customer Experience",
      description:
        "Dedicated to ensuring every customer has the best experience",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <Header />
      <div className=" ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900">About 52Bazaar</h1>
            <p className="text-gray-600 mt-2">
              Your trusted online marketplace for quality products at unbeatable
              prices. Shopping made simple, affordable, and enjoyable.
            </p>
          </div>
        </div>
      </div>

      {/* Our Story Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                Founded in 2020, 52Bazaar began with a simple mission: to make
                quality products accessible to everyone, everywhere. We started
                as a small online store and have grown into a thriving
                marketplace serving thousands of happy customers.
              </p>
              <p>
                The name "52Bazaar" represents our commitment to being there for
                you every week of the year (52 weeks), offering a bazaar of
                diverse products that cater to your every need. From fashion and
                electronics to home essentials and beauty products, we curate
                the best selection just for you.
              </p>
              <p>
                Today, we're proud to be a trusted name in online shopping,
                known for our exceptional customer service, competitive prices,
                and commitment to quality. But we're just getting started – our
                journey continues with you.
              </p>
            </div>
          </div>
          <div className="bg-gradient-to-br from-purple-100 to-indigo-100 rounded-2xl p-8 lg:p-12">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-(--color-primary) rounded-lg flex items-center justify-center">
                  <ShoppingBag className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">2020</h3>
                  <p className="text-gray-600">52Bazaar Founded</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-(--color-primary) rounded-lg flex items-center justify-center">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">10,000+</h3>
                  <p className="text-gray-600">Satisfied Customers</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-(--color-primary) rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">5,000+</h3>
                  <p className="text-gray-600">Products Available</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-(--color-primary) mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Our Values */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            These core principles guide everything we do at 52Bazaar
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition"
            >
              <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center text-(--color-primary) mb-4">
                {value.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {value.title}
              </h3>
              <p className="text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="bg-gradient-to-r from-purple-50 to-indigo-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-md">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Our Mission
              </h3>
              <p className="text-gray-600">
                To revolutionize online shopping by providing a seamless,
                trustworthy platform where customers can find quality products
                at competitive prices. We strive to make shopping convenient,
                affordable, and enjoyable for everyone.
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-md">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Our Vision
              </h3>
              <p className="text-gray-600">
                To become the most customer-centric ecommerce platform, where
                people can discover and purchase anything they want online. We
                envision a future where 52Bazaar is synonymous with trust,
                quality, and exceptional service.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Meet Our Team
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            The passionate people behind 52Bazaar, working hard to serve you
            better every day
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
            >
              <div className="h-48 bg-gradient-to-br from-purple-400 to-indigo-500"></div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-(--color-primary) font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-gradient-to-r from-(--color-primary) to-(--color-primary-hover) text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Join the 52Bazaar Family</h2>
          <p className="text-xl text-purple-100 mb-8">
            Experience the difference of shopping with a company that truly
            cares about you
          </p>
          <Link
            to="/product-list"
            className="bg-white text-(--color-primary) px-8 py-3 rounded-lg font-semibold hover:bg-purple-50 transition"
          >
            Start Shopping Now
          </Link>
        </div>
      </div>
    </div>
  );
}
