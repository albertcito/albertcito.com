/**
 * The fixed bar stays clear over the hero image.
 * Once the hero has moved above the bar, the bar turns solid so copy
 * underneath it cannot be read through the navigation.
 * A page with no hero keeps the solid bar.
 */
export function headerIsSolid(heroBottom: number | null, headerHeight: number): boolean {
  if (heroBottom === null) {
    return true
  }

  return heroBottom <= headerHeight
}
