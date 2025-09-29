export interface SectionResponse {
  data: Section[]
  requestId: string
}

export interface Section {
  id: number
  name: string
  icon: string
  code: string
  isHidden: boolean
  createdAt: number
  updatedAt: number
}
