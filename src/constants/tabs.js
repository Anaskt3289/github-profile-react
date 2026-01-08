import {
  RepoIcon,
  BookIcon,
  ProjectIcon,
  PackageIcon,
  StarIcon
} from '@primer/octicons-react';

export const TABS = {
  OVERVIEW: {
    key: 'OVERVIEW',
    label: 'Overview',
    icon: BookIcon,
  },
  REPOSITORIES: {
    key: 'REPOSITORIES',
    label: 'Repositories',
    icon: RepoIcon,
  },
  PROJECTS: {
    key: 'PROJECTS',
    label: 'Projects',
    icon: ProjectIcon,
  },
  PACKAGES: {
    key: 'PACKAGES',
    label: 'Packages',
    icon: PackageIcon,
  },
  STARS: {
    key: 'STARS',
    label: 'Stars',
    icon: StarIcon,
  },
};
