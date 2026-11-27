export const company = {
  name: 'PT Afandi Putra',
  logo: '/images/logo.jpg',
  brand: 'Elegant Interior',
  city: 'Surabaya, Indonesia',
  siteUrl: 'https://afandiputra.holidaymyboss.com',
  whatsapp: '628170157777',
  email: '',
} as const satisfies Record<string, string>

export function consultationUrl(message: string) {
  return company.whatsapp
    ? `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`
    : '/kontak'
}
