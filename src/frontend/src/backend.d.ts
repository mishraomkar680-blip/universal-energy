import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface HealingService {
    icon: string;
    name: string;
    description: string;
}
export interface CrystalProduct {
    name: string;
    description: string;
}
export interface ContactInfo {
    whatsapp: string;
    email: string;
}
export interface Testimonial {
    quote: string;
}
export interface backendInterface {
    getContactInfo(): Promise<ContactInfo>;
    getCrystalProducts(): Promise<Array<CrystalProduct>>;
    getHealingServices(): Promise<Array<HealingService>>;
    getTestimonials(): Promise<Array<Testimonial>>;
}
