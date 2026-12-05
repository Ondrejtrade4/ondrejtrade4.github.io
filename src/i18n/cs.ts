export const cs = {
  meta: {
    title: 'Ondřej Malý | Performance Coach',
    description: 'Performance coach pro tradery, sportovce a podnikatele. Pomáhám rozhodovat se klidně pod tlakem a podávat konzistentní výkon.',
    ogAlt: 'Ondřej Malý, performance coach',
  },
  nav: {
    logo: 'OM',
    logoFull: 'Ondřej Malý',
    tagline: 'Performance Coach',
    areas: [
      { label: 'Trading', href: '/oblasti/trading' },
      { label: 'Sport', href: '/oblasti/sport' },
      { label: 'Podnikání', href: '/oblasti/podnikani' },
      { label: 'Osobní výkon', href: '/oblasti/osobni-vykon' },
    ],
    links: [
      { label: 'Jak pracuji', href: '/jak-pracuji' },
      { label: 'Spolupráce', href: '/spoluprace' },
      { label: 'O mně', href: '/o-mne' },
      { label: 'Kontakt', href: '/kontakt' },
    ],
    cta: 'Rezervovat konzultaci',
    ctaHref: '/konzultace',
  },
  hero: {
    label: 'Performance Coach',
    h1: 'Performance coaching pro tradery, sportovce a podnikatele',
    sub: 'Pomáhám lidem, kteří potřebují výkon tam, kde se rozhoduje pod tlakem. Bez emocí. Podle plánu.',
    primaryCta: 'Rezervovat konzultaci',
    primaryHref: '/konzultace',
    secondaryCta: 'Jak pracuji',
    secondaryHref: '/jak-pracuji',
  },
  sections: {
    areas: {
      label: 'Oblasti',
      title: 'Se kterými situacemi pracuji',
      sub: 'Výkon pod tlakem má svá specifika v každé oblasti. Rozhoduje ale vždy hlava.',
    },
    about: {
      label: 'O mně',
      title: 'Výkon jako disciplína, ne talent',
      body: [
        'Pracuji s lidmi, kteří vědí, co chtít, ale pod tlakem to nedodrží. Tradeři, kteří porušují vlastní plán. Sportovci, kteří hrají jinak než trénují. Podnikatelé, kteří odkládají rozhodnutí, protože jich mají příliš.',
        'Nejde o motivaci. Jde o strukturu, návyky a schopnost fungovat v podmínkách, které se nedají kontrolovat.',
      ],
      cta: 'Více o mně',
      ctaHref: '/o-mne',
    },
    method: {
      label: 'Metoda',
      title: 'Jak spolupráce funguje',
      steps: [
        {
          title: 'Diagnostika',
          desc: 'Zjistíme, kde přesně se výkon ztrácí a proč. Bez odhadů, s konkrétními daty.',
        },
        {
          title: 'Nastavení',
          desc: 'Definujeme cíl, cestu a kritéria úspěchu. Konkrétní, měřitelné, vaše.',
        },
        {
          title: 'Práce',
          desc: 'Pravidelná setkání, zpětná vazba, korekce kurzu. Jdeme hloubkou, ne šíří.',
        },
        {
          title: 'Ukotvení',
          desc: 'Výsledky, které vydrží i bez další podpory. Systém, který funguje sám.',
        },
      ],
      cta: 'Detailní popis metody',
      ctaHref: '/jak-pracuji',
    },
    programs: {
      label: 'Spolupráce',
      title: 'Jak můžeme pracovat',
    },
    testimonials: {
      label: 'Reference',
      title: 'Co říkají klienti',
      featuredVideoLabel: 'Ondřej Malý — rozhovor o performance coachingu',
      videoLabel: 'Ondřej o psychologii tradingu',
      items: [
        {
          quote: 'Každému určitě doporučuji začít u psychologie, protože ta sice není tak sexy jako samotné obchodování, ale pokud jí vynecháte, tak vás k ní trading dřív nebo později stejně vrátí. Třešničkou na dortu bylo osobní navázání mentoringu s Ondrou — je rozdíl mezi tím učit se něco z kurzu a reálně to s ním aplikovat.',
          name: 'Michal',
          role: 'Trader',
          source: 'FundedMind community',
        },
        {
          quote: 'Ondra ve mně otevřel množství uvědomění, která mi pomohla nejen v tradingu, ale i v osobním životě. Nejsilnější uvědomění přišlo po calle o práci s emocemi a regulaci nervového systému. Mé nejlepší výsledky přišly, když jsem se přestal fixovat na peníze a začal rozvíjet jiné oblasti života. Paradoxně — větší spokojenost, lepší výkony v tradingu.',
          name: 'P. J.',
          role: 'Funded trader, 3× FTMO',
          source: 'FundedMind Exclusive',
        },
        {
          quote: 'Já jsem za to hrozně rád, že jsem do mentoringu s Ondrou šel. Na tu hlavu.',
          name: 'Ondřej Vejvoda',
          role: 'Trader',
          source: 'FundedMind rozhovor',
        },
      ],
    },
    faq: {
      label: 'Časté otázky',
      title: 'Otázky a odpovědi',
      cta: 'Všechny otázky',
      ctaHref: '/caste-dotazy',
    },
    finalCta: {
      label: 'Kontakt',
      title: 'Začněme jednou konzultací',
      sub: 'Šedesát minut, žádné závazky. Zjistíme, jestli spolupráce dává smysl. Odpovím do 48 hodin.',
      btnLabel: 'Rezervovat konzultaci',
      btnHref: '/konzultace',
      note: 'Odpovím do 48 hodin',
    },
  },
  form: {
    name: 'Jméno',
    email: 'E-mail',
    area: 'Oblast',
    areaOptions: [
      { value: '', label: 'Vyberte oblast' },
      { value: 'trading', label: 'Trading' },
      { value: 'sport', label: 'Sport' },
      { value: 'podnikani', label: 'Podnikání' },
      { value: 'osobni-vykon', label: 'Osobní výkon' },
      { value: 'other', label: 'Jiné' },
    ],
    message: 'Zpráva',
    messagePlaceholder: 'Co řešíte a čeho chcete dosáhnout?',
    submit: 'Odeslat zprávu',
    sending: 'Odesílám...',
    success: 'Přijato. Ozvu se do 48 hodin.',
    error: 'Nepodařilo se odeslat. Zkuste znovu nebo napište přímo.',
    gdpr: 'Odesláním souhlasíte se zpracováním osobních údajů pro účely odpovědi.',
  },
  disclaimers: {
    trading: 'Coaching v oblasti tradingu se zaměřuje výhradně na psychologii a disciplínu. Neposkytuje investiční poradenství. Obchodování na finančních trzích nese riziko ztráty kapitálu.',
    footer: 'Tato stránka neposkytuje investiční poradenství. Obchodování nese riziko ztráty.',
  },
  footer: {
    tagline: 'Performance Coach',
    links: [
      { label: 'GDPR', href: '/gdpr' },
      { label: 'Obchodní podmínky', href: '/obchodni-podminky' },
      { label: 'Disclaimer', href: '/disclaimer' },
    ],
    social: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: 'linkedin' },
      { label: 'Instagram', href: 'https://www.instagram.com/imondrejmaly/', icon: 'instagram' },
    ],
  },
};
