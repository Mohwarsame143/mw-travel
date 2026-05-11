"use client";

import { useState } from "react";
import { Plane, Building2, Car, MapPin, Calendar, Users, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function HeroSearch() {
  const [activeTab, setActiveTab] = useState("flights");

  const tabs = [
    { id: "flights", label: "Flights", icon: <Plane className="h-4 w-4" /> },
    { id: "hotels", label: "Hotels", icon: <Building2 className="h-4 w-4" /> },
    { id: "cars", label: "Cars", icon: <Car className="h-4 w-4" /> },
    { id: "esim", label: "eSIM", icon: <Wifi className="h-4 w-4" /> },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden mt-8">
      <div className="flex border-b overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center space-x-2 py-4 px-6 text-sm font-medium transition-colors whitespace-nowrap
              ${
                activeTab === tab.id
                  ? "bg-[#F8FAFC] text-[#0F172A] border-b-2 border-[#D4AF37]"
                  : "text-[#64748B] hover:bg-gray-50 hover:text-[#0F172A]"
              }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="p-6 bg-[#F8FAFC]">
        {activeTab === "flights" && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-3">
              <label className="block text-xs font-medium text-gray-500 mb-1">From</label>
              <Input icon={<MapPin className="h-4 w-4" />} placeholder="City or Airport" />
            </div>
            <div className="md:col-span-3">
              <label className="block text-xs font-medium text-gray-500 mb-1">To</label>
              <Input icon={<MapPin className="h-4 w-4" />} placeholder="City or Airport" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-gray-500 mb-1">Depart</label>
              <Input type="date" icon={<Calendar className="h-4 w-4" />} />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-gray-500 mb-1">Return</label>
              <Input type="date" icon={<Calendar className="h-4 w-4" />} />
            </div>
            <div className="md:col-span-2 flex items-end">
              <Button variant="accent" className="w-full h-10">Search</Button>
            </div>
          </div>
        )}

        {activeTab === "hotels" && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-4">
              <label className="block text-xs font-medium text-gray-500 mb-1">Destination</label>
              <Input icon={<Building2 className="h-4 w-4" />} placeholder="City, Hotel, or Landmark" />
            </div>
            <div className="md:col-span-3">
              <label className="block text-xs font-medium text-gray-500 mb-1">Check-in</label>
              <Input type="date" icon={<Calendar className="h-4 w-4" />} />
            </div>
            <div className="md:col-span-3">
              <label className="block text-xs font-medium text-gray-500 mb-1">Check-out</label>
              <Input type="date" icon={<Calendar className="h-4 w-4" />} />
            </div>
            <div className="md:col-span-2 flex items-end">
              <Button variant="accent" className="w-full h-10">Search</Button>
            </div>
          </div>
        )}

        {activeTab === "cars" && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-4">
              <label className="block text-xs font-medium text-gray-500 mb-1">Pick-up Location</label>
              <Input icon={<MapPin className="h-4 w-4" />} placeholder="City or Airport" />
            </div>
            <div className="md:col-span-3">
              <label className="block text-xs font-medium text-gray-500 mb-1">Pick-up Date</label>
              <Input type="date" icon={<Calendar className="h-4 w-4" />} />
            </div>
            <div className="md:col-span-3">
              <label className="block text-xs font-medium text-gray-500 mb-1">Drop-off Date</label>
              <Input type="date" icon={<Calendar className="h-4 w-4" />} />
            </div>
            <div className="md:col-span-2 flex items-end">
              <Button variant="accent" className="w-full h-10">Search</Button>
            </div>
          </div>
        )}

        {activeTab === "esim" && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-10">
              <label className="block text-xs font-medium text-gray-500 mb-1">Where are you traveling to?</label>
              <Input icon={<MapPin className="h-4 w-4" />} placeholder="Country or Region" />
            </div>
            <div className="md:col-span-2 flex items-end">
              <Button variant="accent" className="w-full h-10">Search</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
