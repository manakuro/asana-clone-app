import { favoriteProjectIdsQuery } from './favorite-project-ids';
import { favoriteWorkspaceIdsQuery } from './favorite-workspace-ids';
import { homePageQuery } from './home-page';
import { homeTaskDetailPageQuery } from './home-task-detail-page';
import { inboxActivityPageQuery } from './inbox-activity-page';
import { inboxArchivePageQuery } from './inbox-archive-page';
import { meQuery } from './me';
import { mentionQuery } from './mention';
import { myTasksDetailPageQuery } from './my-tasks-detail-page';
import { myTasksPageQuery } from './my-tasks-page';
import { projectBaseColorsQuery } from './project-base-colors';
import { projectIconsQuery } from './project-icons';
import { projectLightColorsQuery } from './project-light-colors';
import { projectTaskQuery } from './project-task';
import { projectTaskSectionsQuery } from './project-task-sections';
import { projectTeammatesQuery } from './project-teammates';
import { projectsQuery } from './projects';
import { projectsPageQuery } from './projects-page';
import { projectsTaskDetailPageQuery } from './projects-task-detail-page';
import { subTasksQuery } from './sub-tasks';
import { tagsQuery } from './tags';
import { taskQuery } from './task';
import { taskFeedLikesQuery } from './task-feed-likes';
import { taskLikesQuery } from './task-likes';
import { taskPrioritiesQuery } from './task-priorities';
import { teammateTaskTabStatusQuery } from './teammate-task-tab-status';
import { testTodoQuery } from './test-todo';
import { testUserQuery } from './test-user';
import { testUsersQuery } from './test-users';
import { workspaceQuery } from './workspace';
import { workspacePageQuery } from './workspace-page';
import { workspaceTeammatesQuery } from './workspace-teammates';

export const handlers = [
  favoriteProjectIdsQuery(),
  favoriteWorkspaceIdsQuery(),
  meQuery(),
  mentionQuery(),
  projectBaseColorsQuery(),
  projectIconsQuery(),
  projectLightColorsQuery(),
  projectTaskQuery(),
  projectTaskSectionsQuery(),
  projectTeammatesQuery(),
  projectsQuery(),
  subTasksQuery(),
  tagsQuery(),
  taskQuery(),
  taskFeedLikesQuery(),
  taskLikesQuery(),
  taskPrioritiesQuery(),
  teammateTaskTabStatusQuery(),
  testTodoQuery(),
  testUserQuery(),
  testUsersQuery(),
  workspaceQuery(),
  workspaceTeammatesQuery(),
  homePageQuery(),
  homeTaskDetailPageQuery(),
  inboxActivityPageQuery(),
  inboxArchivePageQuery(),
  myTasksPageQuery(),
  myTasksDetailPageQuery(),
  projectsPageQuery(),
  projectsTaskDetailPageQuery(),
  workspacePageQuery(),
];
