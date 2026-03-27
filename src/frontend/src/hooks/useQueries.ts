import { useQuery } from "@tanstack/react-query";
import type {
  ContactInfo,
  CrystalProduct,
  HealingService,
  Testimonial,
} from "../backend.d";
import { useActor } from "./useActor";

export function useHealingServices() {
  const { actor, isFetching } = useActor();
  return useQuery<HealingService[]>({
    queryKey: ["healingServices"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getHealingServices();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCrystalProducts() {
  const { actor, isFetching } = useActor();
  return useQuery<CrystalProduct[]>({
    queryKey: ["crystalProducts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCrystalProducts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useTestimonials() {
  const { actor, isFetching } = useActor();
  return useQuery<Testimonial[]>({
    queryKey: ["testimonials"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTestimonials();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useContactInfo() {
  const { actor, isFetching } = useActor();
  return useQuery<ContactInfo>({
    queryKey: ["contactInfo"],
    queryFn: async () => {
      if (!actor) return { whatsapp: "", email: "" };
      return actor.getContactInfo();
    },
    enabled: !!actor && !isFetching,
  });
}
