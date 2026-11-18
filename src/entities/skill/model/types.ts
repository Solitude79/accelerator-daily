export interface Skill {
  name: string
  level: number
}

export interface SkillGroup {
  title: string
  icon: string
  items: Skill[]
}
