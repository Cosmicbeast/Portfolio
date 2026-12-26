// Global reactive story state coordinating active chapter, themes, and the preloader hand-off
export const useStoryState = () => {
  const activeChapter = useState<string>('story_active_chapter', () => 'genesis')
  const currentTheme = useState<'light' | 'dark'>('story_current_theme', () => 'light')
  // Flips to true once the visitor dismisses the preloader ("enter the Drift")
  const isEntered = useState<boolean>('story_is_entered', () => false)

  const setChapter = (id: string) => {
    if (activeChapter.value !== id) {
      activeChapter.value = id
    }
  }

  const setTheme = (theme: 'light' | 'dark') => {
    if (currentTheme.value !== theme) {
      currentTheme.value = theme
    }
  }

  const setEntered = (value: boolean) => {
    isEntered.value = value
  }

  return {
    activeChapter,
    currentTheme,
    isEntered,
    setChapter,
    setTheme,
    setEntered
  }
}
