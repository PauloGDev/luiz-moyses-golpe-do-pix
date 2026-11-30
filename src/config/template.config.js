import { displayName, hasWhatsapp, phoneLabel, projectData, projectWhatsappUrl, whatsappDigits } from "./project.data";

export const templateConfig = {
  ...projectData,
  contact: { ...projectData.contact, phone: hasWhatsapp ? whatsappDigits : "" },
  displayName,
  phoneLabel,
};

export function whatsappUrl(message = projectData.contact.whatsappMessage) {
  return projectWhatsappUrl(message);
}
