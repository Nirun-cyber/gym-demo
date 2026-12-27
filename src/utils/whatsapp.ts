export interface WhatsAppEnquiryPayload {
  source: string;
  label: string;
  message: string;
  phoneNumber: string;
  url: string;
}

export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const digitsOnly = phoneNumber.replace(/[^\d]/g, '');
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${digitsOnly}?text=${encoded}`;
}

export function createMembershipMessage(planName: string, price: string, billingCycle: string): string {
  return [
    'Hi Forge Fitness team,',
    '',
    `I'm interested in the ${planName} Membership (${price} ${billingCycle}).`,
    'Could you share the joining details and next available tour slot in Coimbatore?',
  ].join('\n');
}

export function createTrialMessage(params: {
  name: string;
  goal: string;
  preferredTime: string;
}): string {
  return [
    'Hi Forge Fitness team,',
    '',
    'I would like to book a Free Trial session.',
    `Name: ${params.name.trim()}`,
    `Fitness Goal: ${params.goal}`,
    `Preferred Time: ${params.preferredTime}`,
    '',
    'Please confirm an available slot. Thank you!',
  ].join('\n');
}
