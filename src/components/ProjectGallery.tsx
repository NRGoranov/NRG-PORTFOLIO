'use client'

import { useState, useEffect } from 'react'
import { Project } from '@/types/project'
import { siteText, type SiteLocale } from '@/lib/site-locale'
import { ProjectCard } from './ProjectCard'

// Client work first, then the strongest demonstrations.
const pinnedTopSlugs = ['gola-handcrafted', 'clever-solution', 'restaurant-website', 'praline-and-fig', 'event-hub']

interface ProjectGalleryProps {
  projects: Project[]
  locale?: SiteLocale
  searchQuery: string
  selectedTags: string[]
  selectedYear: number | null
  sortBy: string
  onProjectsChange?: (projects: Project[]) => void
  className?: string
}

export function ProjectGallery({
  projects,
  locale = 'en',
  searchQuery,
  selectedTags,
  selectedYear,
  sortBy,
  onProjectsChange,
  className
}: ProjectGalleryProps) {
  const [filteredProjects, setFilteredProjects] = useState<Project[]>(projects)

  useEffect(() => {
    let filtered = [...projects]

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(project =>
        project.title.toLowerCase().includes(query) ||
        project.shortDescription.toLowerCase().includes(query) ||
        project.tags.some(tag => tag.toLowerCase().includes(query)) ||
        project.stack.some(tech => tech.toLowerCase().includes(query))
      )
    }

    // Apply tag filter
    if (selectedTags.length > 0) {
      filtered = filtered.filter(project =>
        selectedTags.some(selectedTag =>
          project.tags.some(tag => tag.toLowerCase().includes(selectedTag.toLowerCase()))
        )
      )
    }

    // Apply year filter
    if (selectedYear !== null) {
      filtered = filtered.filter(project => project.year === selectedYear)
    }

    // Apply sorting
    switch (sortBy) {
      case 'newest':
        filtered.sort((a, b) => b.year - a.year)
        break
      case 'oldest':
        filtered.sort((a, b) => a.year - b.year)
        break
      case 'alphabetical':
        filtered.sort((a, b) => a.title.localeCompare(b.title))
        break
      case 'stars':
        filtered.sort((a, b) => (b.metrics?.stars || 0) - (a.metrics?.stars || 0))
        break
    }

    // Keep designated outlier projects pinned to the top.
    filtered.sort((a, b) => {
      const aPinned = pinnedTopSlugs.indexOf(a.slug)
      const bPinned = pinnedTopSlugs.indexOf(b.slug)
      if (aPinned === -1 && bPinned === -1) return 0
      if (aPinned === -1) return 1
      if (bPinned === -1) return -1
      return aPinned - bPinned
    })

    setFilteredProjects(filtered)
    onProjectsChange?.(filtered)
  }, [projects, searchQuery, selectedTags, selectedYear, sortBy, onProjectsChange])

  if (filteredProjects.length === 0) {
    return (
      <div className={`text-center py-12 ${className}`}>
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-muted-foreground">
            {siteText(locale, 'No projects found', 'Няма намерени проекти')}
          </h3>
          <p className="text-sm text-muted-foreground">
            {siteText(locale, "Try adjusting your search or filters to find what you're looking for.", 'Променете търсенето или филтрите.')}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className={`grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3 ${className}`}>
      {filteredProjects.map((project, index) => (
        <ProjectCard
          key={project.slug}
          project={project}
          locale={locale}
          index={index}
        />
      ))}
    </div>
  )
}















