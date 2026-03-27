export interface Service {
  id: string;
  title: string;
  description: string;
  price?: string;
  image: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  description: string;
  services: Service[];
  image: string;
}
