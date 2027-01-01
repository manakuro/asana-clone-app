import deepmerge from 'deepmerge';
import type { Query, Response } from './type';

export const data = (
  options?: Response,
  deepMergeOptions?: deepmerge.Options,
): Query =>
  deepmerge<Query>(
    {
      archivedActivities: [
        {
          id: '0BT01GK0BWBWV6K2WJ48HB6NNWYS4',
          type: 'WORKSPACE',
          updatedAt: '2022-11-28T09:16:40+09:00',
        },
        {
          id: '0BR01GK0BWBVMW7W2JT5JPZMTA600',
          type: 'TASK',
          updatedAt: '2022-11-29T09:16:40+09:00',
        },
      ],
      archivedTaskActivities: {
        edges: [
          {
            node: {
              id: '0BR01GK0BWBVMW7W2JT5JPZMTA600',
              teammateId: '0AC01GK0BWAQM2G89ZEQW6TVYJC17',
              activityTypeId: '0BM01GK0BWBQPZY1067NXR3PQZJ6J',
              activityType: {
                id: '0BM01GK0BWBQPZY1067NXR3PQZJ6J',
                typeCode: 'TASK',
                createdAt: '2022-11-29T09:16:40+09:00',
                updatedAt: '2022-11-29T09:16:40+09:00',
              },
              archivedTaskActivityTasks: [
                {
                  id: '0BS01GK0BWBW6C0MVEMBAGV7BWS3Q',
                  archivedTaskActivityId: '0BR01GK0BWBVMW7W2JT5JPZMTA600',
                  taskId: '0BA01GK0BWB1Z78B3A3PK83RYFV8C',
                  task: {
                    id: '0BA01GK0BWB1Z78B3A3PK83RYFV8C',
                    name: 'Export to PDF file',
                    description: {
                      content: [
                        {
                          content: null,
                          type: 'paragraph',
                        },
                      ],
                      type: 'doc',
                    },
                    assigneeId: '0AC01GK0BWAQM2G89ZEQW6TVYJC17',
                    taskFeeds: [
                      {
                        id: '0BH01GK0BWBFTRSJ835VPWJYPDNW7',
                        taskId: '0BA01GK0BWB1Z78B3A3PK83RYFV8C',
                        teammateId: '0AC01GK0BWAQM2G89ZEQW6TVYJC17',
                        description: {
                          content: [
                            {
                              content: null,
                              type: 'paragraph',
                            },
                          ],
                          type: 'doc',
                        },
                        isPinned: false,
                        isFirst: true,
                        createdAt: '2022-11-29T09:16:40+09:00',
                        updatedAt: '2022-11-29T09:16:40+09:00',
                      },
                    ],
                    taskLikes: [],
                    taskFeedLikes: [],
                    taskFiles: [],
                    taskTags: [],
                    taskCollaborators: [],
                    subTasks: [],
                    parentTask: null,
                    projectTasks: [
                      {
                        id: '0BC01GK0BWBA4G55H3FPK8P4XHESY',
                        taskId: '0BA01GK0BWB1Z78B3A3PK83RYFV8C',
                        projectId: '0AG01GK0BWAWW1RDQ0KJJEKB6HC3G',
                        projectTaskSectionId: '0AY01GK0BWB63MCY28B35M5DTFJ4N',
                        project: {
                          id: '0AG01GK0BWAWW1RDQ0KJJEKB6HC3G',
                          name: 'App Development',
                          projectBaseColorId: '0AI01GK0BWARZDJ7DV0QC8D00VKEN',
                          projectLightColorId: '0AJ01GK0BWASYFS2ABT0SKNJT7H04',
                          projectIconId: '0AK01GK0BWAVC6X7D4HNHZ06N4ADE',
                          description: {
                            content: [
                              {
                                content: [
                                  {
                                    attrs: {
                                      mentionId: '',
                                      mentionType: '',
                                    },
                                    text: 'Welcome to the App Development team! We’ll be using this project to track our progress on our Q1 product launch. Final ad designs are in the “Key Resources” section below. Use this form to submit new ideas! 😆',
                                    type: 'text',
                                  },
                                ],
                                type: 'paragraph',
                              },
                              {
                                content: null,
                                type: 'paragraph',
                              },
                              {
                                content: null,
                                type: 'paragraph',
                              },
                              {
                                content: null,
                                type: 'paragraph',
                              },
                              {
                                content: null,
                                type: 'paragraph',
                              },
                            ],
                            type: 'doc',
                          },
                          descriptionTitle: "How we'll collaborate",
                          projectTeammates: [
                            {
                              id: '0AH01GK0BWAXJ1S3A8ZD03128ZZYF',
                              isOwner: true,
                              role: '',
                              projectId: '0AG01GK0BWAWW1RDQ0KJJEKB6HC3G',
                              teammateId: '0AC01GK0BWAQM2G89ZEQW6TVYJC17',
                              teammate: {
                                id: '0AC01GK0BWAQM2G89ZEQW6TVYJC17',
                                name: 'Manato Kuroda',
                                image: '/images/cat_img.png',
                                email: 'manato.kuroda@example.com',
                                createdAt: '2022-11-29T09:16:39+09:00',
                                updatedAt: '2022-11-29T09:16:39+09:00',
                              },
                              createdAt: '2022-11-29T09:16:39+09:00',
                              updatedAt: '2022-11-29T09:16:39+09:00',
                            },
                            {
                              id: '0AH01GK0BWAXJ1S3A8ZD033SJMMXV',
                              isOwner: false,
                              role: '',
                              projectId: '0AG01GK0BWAWW1RDQ0KJJEKB6HC3G',
                              teammateId: '0AC01GK0BWAQM2G89ZEQW6V2CG974',
                              teammate: {
                                id: '0AC01GK0BWAQM2G89ZEQW6V2CG974',
                                name: 'Dan Abrahmov',
                                image: '/images/dan.jpg',
                                email: 'dan.abrahmov@example.com',
                                createdAt: '2022-11-29T09:16:39+09:00',
                                updatedAt: '2022-11-29T09:16:39+09:00',
                              },
                              createdAt: '2022-11-29T09:16:39+09:00',
                              updatedAt: '2022-11-29T09:16:39+09:00',
                            },
                            {
                              id: '0AH01GK0BWAXJ1S3A8ZD036H4RMBP',
                              isOwner: false,
                              role: '',
                              projectId: '0AG01GK0BWAWW1RDQ0KJJEKB6HC3G',
                              teammateId: '0AC01GK0BWAQM2G89ZEQW6XCNRHWV',
                              teammate: {
                                id: '0AC01GK0BWAQM2G89ZEQW6XCNRHWV',
                                name: 'Kent Dodds',
                                image: '/images/kent.jpg',
                                email: 'kent.dodds@example.com',
                                createdAt: '2022-11-29T09:16:39+09:00',
                                updatedAt: '2022-11-29T09:16:39+09:00',
                              },
                              createdAt: '2022-11-29T09:16:39+09:00',
                              updatedAt: '2022-11-29T09:16:39+09:00',
                            },
                          ],
                          dueDate: '2022-11-29T09:16:39+09:00',
                          createdBy: '0AC01GK0BWAQM2G89ZEQW6TVYJC17',
                          createdAt: '2022-11-29T09:16:39+09:00',
                          updatedAt: '2022-11-29T09:16:39+09:00',
                        },
                        createdAt: '2022-11-29T09:16:40+09:00',
                        updatedAt: '2022-11-29T09:16:40+09:00',
                      },
                    ],
                    isNew: false,
                    taskParentId: '',
                    completedAt: '2022-11-22T09:16:39+09:00',
                    completed: true,
                    taskPriorityId: '0AZ01GK0BWB0B1Y7H4B6YANXHPAN7',
                    dueDate: '',
                    dueTime: '',
                    createdBy: '0AC01GK0BWAQM2G89ZEQW6TVYJC17',
                    createdAt: '2022-11-29T09:16:39+09:00',
                    updatedAt: '2022-11-29T09:16:39+09:00',
                  },
                  createdAt: '2022-11-29T09:16:40+09:00',
                  updatedAt: '2022-11-29T09:16:40+09:00',
                },
              ],
              createdAt: '2022-11-29T09:16:40+09:00',
              updatedAt: '2022-11-29T09:16:40+09:00',
            },
          },
        ],
      },
      archivedWorkspaceActivities: {
        edges: [
          {
            node: {
              id: '0BT01GK0BWBWV6K2WJ48HB6NNWYS4',
              activityType: {
                id: '0BM01GK0BWBQPZY1067NXR5XSPV5K',
                typeCode: 'WORKSPACE',
              },
              activityTypeId: '0BM01GK0BWBQPZY1067NXR5XSPV5K',
              teammateId: '0AC01GK0BWAQM2G89ZEQW6TVYJC17',
              teammate: {
                id: '0AC01GK0BWAQM2G89ZEQW6TVYJC17',
                name: 'Manato Kuroda',
                image: '/images/cat_img.png',
                email: 'manato.kuroda@example.com',
                createdAt: '2022-11-29T09:16:39+09:00',
                updatedAt: '2022-11-29T09:16:39+09:00',
              },
              workspaceId: '0AD01GK0BWAQZYWRN2T89M5K2620Z',
              workspace: {
                id: '0AD01GK0BWAQZYWRN2T89M5K2620Z',
                name: 'My Workspace',
                description: {
                  content: [
                    {
                      content: [
                        {
                          text: 'A Workspace is a collection of people that collaborate on projects and tasks. Workspaces can be used by any group of people and do not require a common company email domain.',
                          type: 'text',
                        },
                      ],
                      type: 'paragraph',
                    },
                  ],
                  type: 'doc',
                },
                createdBy: '0AC01GK0BWAQM2G89ZEQW6TVYJC17',
                createdAt: '2022-11-29T09:16:39+09:00',
                updatedAt: '2022-11-29T09:16:39+09:00',
              },
              projectId: '0AG01GK0BWAWW1RDQ0KJJEKB6HC3G',
              project: {
                id: '0AG01GK0BWAWW1RDQ0KJJEKB6HC3G',
                name: 'App Development',
                projectBaseColorId: '0AI01GK0BWARZDJ7DV0QC8D00VKEN',
                projectLightColorId: '0AJ01GK0BWASYFS2ABT0SKNJT7H04',
                projectIconId: '0AK01GK0BWAVC6X7D4HNHZ06N4ADE',
                description: {
                  content: [
                    {
                      content: [
                        {
                          attrs: {
                            mentionId: '',
                            mentionType: '',
                          },
                          text: 'Welcome to the App Development team! We’ll be using this project to track our progress on our Q1 product launch. Final ad designs are in the “Key Resources” section below. Use this form to submit new ideas! 😆',
                          type: 'text',
                        },
                      ],
                      type: 'paragraph',
                    },
                    {
                      content: null,
                      type: 'paragraph',
                    },
                    {
                      content: null,
                      type: 'paragraph',
                    },
                    {
                      content: null,
                      type: 'paragraph',
                    },
                    {
                      content: null,
                      type: 'paragraph',
                    },
                  ],
                  type: 'doc',
                },
                descriptionTitle: "How we'll collaborate",
                projectTeammates: [
                  {
                    id: '0AH01GK0BWAXJ1S3A8ZD03128ZZYF',
                    isOwner: true,
                    role: '',
                    projectId: '0AG01GK0BWAWW1RDQ0KJJEKB6HC3G',
                    teammateId: '0AC01GK0BWAQM2G89ZEQW6TVYJC17',
                    teammate: {
                      id: '0AC01GK0BWAQM2G89ZEQW6TVYJC17',
                      name: 'Manato Kuroda',
                      image: '/images/cat_img.png',
                      email: 'manato.kuroda@example.com',
                      createdAt: '2022-11-29T09:16:39+09:00',
                      updatedAt: '2022-11-29T09:16:39+09:00',
                    },
                    createdAt: '2022-11-29T09:16:39+09:00',
                    updatedAt: '2022-11-29T09:16:39+09:00',
                  },
                  {
                    id: '0AH01GK0BWAXJ1S3A8ZD033SJMMXV',
                    isOwner: false,
                    role: '',
                    projectId: '0AG01GK0BWAWW1RDQ0KJJEKB6HC3G',
                    teammateId: '0AC01GK0BWAQM2G89ZEQW6V2CG974',
                    teammate: {
                      id: '0AC01GK0BWAQM2G89ZEQW6V2CG974',
                      name: 'Dan Abrahmov',
                      image: '/images/dan.jpg',
                      email: 'dan.abrahmov@example.com',
                      createdAt: '2022-11-29T09:16:39+09:00',
                      updatedAt: '2022-11-29T09:16:39+09:00',
                    },
                    createdAt: '2022-11-29T09:16:39+09:00',
                    updatedAt: '2022-11-29T09:16:39+09:00',
                  },
                  {
                    id: '0AH01GK0BWAXJ1S3A8ZD036H4RMBP',
                    isOwner: false,
                    role: '',
                    projectId: '0AG01GK0BWAWW1RDQ0KJJEKB6HC3G',
                    teammateId: '0AC01GK0BWAQM2G89ZEQW6XCNRHWV',
                    teammate: {
                      id: '0AC01GK0BWAQM2G89ZEQW6XCNRHWV',
                      name: 'Kent Dodds',
                      image: '/images/kent.jpg',
                      email: 'kent.dodds@example.com',
                      createdAt: '2022-11-29T09:16:39+09:00',
                      updatedAt: '2022-11-29T09:16:39+09:00',
                    },
                    createdAt: '2022-11-29T09:16:39+09:00',
                    updatedAt: '2022-11-29T09:16:39+09:00',
                  },
                ],
                dueDate: '2022-11-29T09:16:39+09:00',
                createdBy: '0AC01GK0BWAQM2G89ZEQW6TVYJC17',
                createdAt: '2022-11-29T09:16:39+09:00',
                updatedAt: '2022-11-29T09:16:39+09:00',
              },
              archivedWorkspaceActivityTasks: [
                {
                  id: '0BU01GK0BWBXEKN7860X5Q5HQVXMD',
                  archivedWorkspaceActivityId: '0BT01GK0BWBWV6K2WJ48HB6NNWYS4',
                  taskId: '0BA01GK0BWB1Z78B3A3PK83RYFV8C',
                  task: {
                    id: '0BA01GK0BWB1Z78B3A3PK83RYFV8C',
                    name: 'Export to PDF file',
                    description: {
                      content: [
                        {
                          content: null,
                          type: 'paragraph',
                        },
                      ],
                      type: 'doc',
                    },
                    assigneeId: '0AC01GK0BWAQM2G89ZEQW6TVYJC17',
                    taskFeeds: [
                      {
                        id: '0BH01GK0BWBFTRSJ835VPWJYPDNW7',
                        taskId: '0BA01GK0BWB1Z78B3A3PK83RYFV8C',
                        teammateId: '0AC01GK0BWAQM2G89ZEQW6TVYJC17',
                        description: {
                          content: [
                            {
                              content: null,
                              type: 'paragraph',
                            },
                          ],
                          type: 'doc',
                        },
                        isPinned: false,
                        isFirst: true,
                        createdAt: '2022-11-29T09:16:40+09:00',
                        updatedAt: '2022-11-29T09:16:40+09:00',
                      },
                    ],
                    taskLikes: [],
                    taskFeedLikes: [],
                    taskFiles: [],
                    taskTags: [],
                    taskCollaborators: [],
                    subTasks: [],
                    parentTask: null,
                    projectTasks: [
                      {
                        id: '0BC01GK0BWBA4G55H3FPK8P4XHESY',
                        taskId: '0BA01GK0BWB1Z78B3A3PK83RYFV8C',
                        projectId: '0AG01GK0BWAWW1RDQ0KJJEKB6HC3G',
                        projectTaskSectionId: '0AY01GK0BWB63MCY28B35M5DTFJ4N',
                        project: {
                          id: '0AG01GK0BWAWW1RDQ0KJJEKB6HC3G',
                          name: 'App Development',
                          projectBaseColorId: '0AI01GK0BWARZDJ7DV0QC8D00VKEN',
                          projectLightColorId: '0AJ01GK0BWASYFS2ABT0SKNJT7H04',
                          projectIconId: '0AK01GK0BWAVC6X7D4HNHZ06N4ADE',
                          description: {
                            content: [
                              {
                                content: [
                                  {
                                    attrs: {
                                      mentionId: '',
                                      mentionType: '',
                                    },
                                    text: 'Welcome to the App Development team! We’ll be using this project to track our progress on our Q1 product launch. Final ad designs are in the “Key Resources” section below. Use this form to submit new ideas! 😆',
                                    type: 'text',
                                  },
                                ],
                                type: 'paragraph',
                              },
                              {
                                content: null,
                                type: 'paragraph',
                              },
                              {
                                content: null,
                                type: 'paragraph',
                              },
                              {
                                content: null,
                                type: 'paragraph',
                              },
                              {
                                content: null,
                                type: 'paragraph',
                              },
                            ],
                            type: 'doc',
                          },
                          descriptionTitle: "How we'll collaborate",
                          projectTeammates: [
                            {
                              id: '0AH01GK0BWAXJ1S3A8ZD03128ZZYF',
                              isOwner: true,
                              role: '',
                              projectId: '0AG01GK0BWAWW1RDQ0KJJEKB6HC3G',
                              teammateId: '0AC01GK0BWAQM2G89ZEQW6TVYJC17',
                              teammate: {
                                id: '0AC01GK0BWAQM2G89ZEQW6TVYJC17',
                                name: 'Manato Kuroda',
                                image: '/images/cat_img.png',
                                email: 'manato.kuroda@example.com',
                                createdAt: '2022-11-29T09:16:39+09:00',
                                updatedAt: '2022-11-29T09:16:39+09:00',
                              },
                              createdAt: '2022-11-29T09:16:39+09:00',
                              updatedAt: '2022-11-29T09:16:39+09:00',
                            },
                            {
                              id: '0AH01GK0BWAXJ1S3A8ZD033SJMMXV',
                              isOwner: false,
                              role: '',
                              projectId: '0AG01GK0BWAWW1RDQ0KJJEKB6HC3G',
                              teammateId: '0AC01GK0BWAQM2G89ZEQW6V2CG974',
                              teammate: {
                                id: '0AC01GK0BWAQM2G89ZEQW6V2CG974',
                                name: 'Dan Abrahmov',
                                image: '/images/dan.jpg',
                                email: 'dan.abrahmov@example.com',
                                createdAt: '2022-11-29T09:16:39+09:00',
                                updatedAt: '2022-11-29T09:16:39+09:00',
                              },
                              createdAt: '2022-11-29T09:16:39+09:00',
                              updatedAt: '2022-11-29T09:16:39+09:00',
                            },
                            {
                              id: '0AH01GK0BWAXJ1S3A8ZD036H4RMBP',
                              isOwner: false,
                              role: '',
                              projectId: '0AG01GK0BWAWW1RDQ0KJJEKB6HC3G',
                              teammateId: '0AC01GK0BWAQM2G89ZEQW6XCNRHWV',
                              teammate: {
                                id: '0AC01GK0BWAQM2G89ZEQW6XCNRHWV',
                                name: 'Kent Dodds',
                                image: '/images/kent.jpg',
                                email: 'kent.dodds@example.com',
                                createdAt: '2022-11-29T09:16:39+09:00',
                                updatedAt: '2022-11-29T09:16:39+09:00',
                              },
                              createdAt: '2022-11-29T09:16:39+09:00',
                              updatedAt: '2022-11-29T09:16:39+09:00',
                            },
                          ],
                          dueDate: '2022-11-29T09:16:39+09:00',
                          createdBy: '0AC01GK0BWAQM2G89ZEQW6TVYJC17',
                          createdAt: '2022-11-29T09:16:39+09:00',
                          updatedAt: '2022-11-29T09:16:39+09:00',
                        },
                        createdAt: '2022-11-29T09:16:40+09:00',
                        updatedAt: '2022-11-29T09:16:40+09:00',
                      },
                    ],
                    isNew: false,
                    taskParentId: '',
                    completedAt: '2022-11-22T09:16:39+09:00',
                    completed: true,
                    taskPriorityId: '0AZ01GK0BWB0B1Y7H4B6YANXHPAN7',
                    dueDate: '',
                    dueTime: '',
                    createdBy: '0AC01GK0BWAQM2G89ZEQW6TVYJC17',
                    createdAt: '2022-11-29T09:16:39+09:00',
                    updatedAt: '2022-11-29T09:16:39+09:00',
                  },
                  createdAt: '2022-11-29T09:16:40+09:00',
                  updatedAt: '2022-11-29T09:16:40+09:00',
                },
              ],
              createdAt: '2022-11-28T09:16:40+09:00',
              updatedAt: '2022-11-28T09:16:40+09:00',
            },
          },
        ],
      },
    },
    (options || {}) as Query,
    {
      arrayMerge(target: any[], source: any[]): any[] {
        if (!source.length) return source;

        return [...target, ...source];
      },
      ...deepMergeOptions,
    },
  );
