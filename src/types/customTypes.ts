export type SocialItem = {
  title: string
  icon: string
  path: string
}

export type NavButtonProps = {
  title: string
  icon: string
  path: string
  id: string
}

export type WorkImage = {
  src: string
  alt: string
  srcset: {
    small: string
    medium: string
    large: string
  }
}

export type WorkCard = {
  title: string
  description: string
  color: string
  slug: string
  image: WorkImage
  link: string
}
