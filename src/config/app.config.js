import { defaultBrand } from "./brand.config";
import landingData from "../../landing.data.json";

export const appConfig = {
  name: landingData.project.displayName,
  description: landingData.seo.description,
  brand: defaultBrand,
  features: { catalog: false, account: false, admin: false },
  navigation: [
    { label: "Golpes", to: "#golpes" },
    { label: "Restituição", to: "#restituicao" },
    { label: "Providências", to: "#providencias" },
    { label: "O escritório", to: "#escritorio" },
    { label: "Dúvidas", to: "#duvidas" },
  ],
};
