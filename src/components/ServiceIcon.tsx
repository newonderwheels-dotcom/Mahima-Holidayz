import {
  Backpack,
  Briefcase,
  Compass,
  FileCheck2,
  Globe,
  GraduationCap,
  Heart,
  MapPin,
  Plane,
  Stethoscope,
  Users,
} from "lucide-react";
import type { ServiceItem } from "@/lib/constants";

export function ServiceIcon({
  name,
  className = "h-6 w-6",
}: {
  name: ServiceItem["icon"];
  className?: string;
}) {
  switch (name) {
    case "map-pin":
      return <MapPin className={className} />;
    case "globe":
      return <Globe className={className} />;
    case "plane":
      return <Plane className={className} />;
    case "heart":
      return <Heart className={className} />;
    case "backpack":
      return <Backpack className={className} />;
    case "graduation-cap":
      return <GraduationCap className={className} />;
    case "stethoscope":
      return <Stethoscope className={className} />;
    case "briefcase":
      return <Briefcase className={className} />;
    case "file-check":
      return <FileCheck2 className={className} />;
    case "users":
      return <Users className={className} />;
    case "compass":
      return <Compass className={className} />;
  }
}
