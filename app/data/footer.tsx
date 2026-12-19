export interface FooterLinkInput {
  href: string;
  text: string;
  // If provided, resolve URL as: eshop.kostumeweb.net/{countryCode}/{pathByLang[lang]}
  // For 'ar', no country prefix is used: eshop.kostumeweb.net/{pathByLang.es}
  pathByLang?: { es?: string; en?: string };
}

interface FooterSectionInput {
  title: string;
  links: FooterLinkInput[];
  // Bloque extra debajo de los links (título en negrita + un link subrayado)
  extra?: { lines: string[]; link: { href: string; text: string } };
}

const footer: FooterSectionInput[] = [
    { 
      title: 'Contact',
      links: [
        { href: 'mailto:contacto@kostumeweb.net', text: 'EMAIL' },
        { href: 'https://wa.me/5491167671108', text: 'WHATSAPP' }
      ]
    },
    {
      title: 'Info',
      links: [
        {
          href: 'https://eshop.kostumeweb.net/nosotros/',
          text: 'ABOUT US',
          pathByLang: { es: 'nosotros/', en: 'about-us/' }
        },
        {
          href: 'https://eshop.kostumeweb.net/preguntas-frecuentes/',
          text: 'FAQ',
          pathByLang: { es: 'preguntas-frecuentes/', en: 'faqs/' }
        }
      ]
    },
    {
      title: 'Social M.',
      links: [
        { href: 'https://www.instagram.com/kostumeba', text: 'INSTAGRAM' },
        { href: 'https://www.tiktok.com/@kostumeba', text: 'TIKTOK' }
      ]
    },
    {
      title: 'Store',
      links: [
        { href: 'https://maps.app.goo.gl/Va5Tjw4gF4NMDg3g7 ', text: 'HONDURAS 4771, PALERMO' },
        { href: 'https://wa.me/5491167671108', text: '+54 9 11 5350 5298' }
      ],
      extra: {
        lines: ['International wholesale', 'represented by Boon Paris'],
        link: { href: 'mailto:sales@boonparis.com', text: 'sales@boonparis.com' }
      }
    }  
  ];
  
export default footer;
