import { projects } from './projects'

const summaries: Record<string, string> = {
  'praline-and-fig': 'Демонстрационен сайт на измислена сладкарница с каталог, количка и симулирана поръчка. Не приема реални поръчки или плащания.',
  'clever-solution': 'Уебсайт за бизнес услуги.',
  'gola-handcrafted': 'Онлайн представяне на марка за ръчно изработени изделия.',
  'restaurant-website': 'Сайт за ресторант с представяне на менюто и информация за резервации.',
  'bnp-paribas-esg': 'Приложение за работа с данни и оценки на ESG риска.',
  'matcha-shop-sofia': 'Сайт за марка за матча в София.',
  'react-real-estate-platform': 'Демонстрационна платформа за разглеждане на имоти.',
  'nonprofit-donation': 'Демонстрационен сайт за неправителствена организация и дарителски кампании.',
  'responsive-restaurant-website': 'Адаптивен сайт за ресторант с меню и форма за контакт.',
  'event-hub': 'Демонстрация на билети и регистрация на събития с QR код.',
  'tech-blog': 'Демонстрационна платформа за технически статии.',
}

export const projectsBg = projects.map((project) => ({
  ...project,
  shortDescription: summaries[project.slug] ?? project.shortDescription,
}))
