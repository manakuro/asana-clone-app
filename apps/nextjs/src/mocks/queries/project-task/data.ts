import deepmerge from 'deepmerge';
import type { Query, Response } from './type';

export const data = (
  options?: Response,
  deepMergeOptions?: deepmerge.Options,
): Query =>
  deepmerge<Query>(
    {
      projectTask: {
        id: '0BC01GK0BWBA4G55H3FPK89AJEG9J',
        taskId: '0BA01GK0BWB1Z78B3A3PK795SFJW9',
        projectId: '0AG01GK0BWAWW1RDQ0KJJEKB6HC3G',
        projectTaskSectionId: '0AY01GK0BWB63MCY28B35M1XB6H6A',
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
                    text: 'Welcome to the App Development team! We’ll be using this project to track our progress on our Q1 product launch. Final ad designs are in the “Key Resources” section below. Use this form to submit new ideas! 😆',
                    type: 'text',
                  },
                ],
                type: 'paragraph',
              },
              {
                type: 'paragraph',
              },
              {
                type: 'paragraph',
              },
              {
                type: 'paragraph',
              },
              {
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
          updatedAt: '2022-11-29T09:27:12+09:00',
        },
        task: {
          id: '0BA01GK0BWB1Z78B3A3PK795SFJW9',
          name: 'Implement new card design',
          description: {
            content: [
              {
                content: [
                  {
                    text: 'Implement a new card design for the Home page by the end of this month.',
                    type: 'text',
                  },
                ],
                type: 'paragraph',
              },
              {
                type: 'paragraph',
              },
              {
                content: [
                  {
                    text: 'Please look at the attachment below.',
                    type: 'text',
                  },
                ],
                type: 'paragraph',
              },
              {
                type: 'paragraph',
              },
              {
                type: 'paragraph',
              },
            ],
            type: 'doc',
          },
          assigneeId: '0AC01GK0BWAQM2G89ZEQW6TVYJC17',
          taskFeeds: [
            {
              id: '0BH01GK0BWBFTRSJ835VPVN7PJXPZ',
              taskId: '0BA01GK0BWB1Z78B3A3PK795SFJW9',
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
            {
              id: '0BH01GK0BWBFTRSJ835VPVS2C5FAY',
              taskId: '0BA01GK0BWB1Z78B3A3PK795SFJW9',
              teammateId: '0AC01GK0BWAQM2G89ZEQW6TVYJC17',
              description: {
                content: [
                  {
                    content: [
                      {
                        attrs: {
                          mentionId: '',
                          mentionType: '',
                        },
                        text: 'Take a look at the attachment above.',
                        type: 'text',
                      },
                    ],
                    type: 'paragraph',
                  },
                ],
                type: 'doc',
              },
              isPinned: false,
              isFirst: false,
              createdAt: '2022-11-29T09:16:40+09:00',
              updatedAt: '2022-11-29T09:16:40+09:00',
            },
            {
              id: '0BH01GK0BWBFTRSJ835VPVWG7VBDC',
              taskId: '0BA01GK0BWB1Z78B3A3PK795SFJW9',
              teammateId: '0AC01GK0BWAQM2G89ZEQW6TVYJC17',
              description: {
                content: [
                  {
                    content: [
                      {
                        attrs: {
                          mentionId: '',
                          mentionType: '',
                        },
                        text: 'Could you give me a review for the proposal?',
                        type: 'text',
                      },
                    ],
                    type: 'paragraph',
                  },
                ],
                type: 'doc',
              },
              isPinned: false,
              isFirst: false,
              createdAt: '2022-11-29T09:16:40+09:00',
              updatedAt: '2022-11-29T09:16:40+09:00',
            },
          ],
          taskLikes: [
            {
              id: '0BD01GK0BWBB8GZYKW6A9W54Q2GJ4',
              taskId: '0BA01GK0BWB1Z78B3A3PK795SFJW9',
              teammateId: '0AC01GK0BWAQM2G89ZEQW6TVYJC17',
              workspaceId: '0AD01GK0BWAQZYWRN2T89M5K2620Z',
              createdAt: '2022-11-29T09:16:40+09:00',
              updatedAt: '2022-11-29T09:16:40+09:00',
            },
            {
              id: '0BD01GK0BWBB8GZYKW6A9W5Y19MWW',
              taskId: '0BA01GK0BWB1Z78B3A3PK795SFJW9',
              teammateId: '0AC01GK0BWAQM2G89ZEQW6V2CG974',
              workspaceId: '0AD01GK0BWAQZYWRN2T89M5K2620Z',
              createdAt: '2022-11-29T09:16:40+09:00',
              updatedAt: '2022-11-29T09:16:40+09:00',
            },
            {
              id: '0BD01GK0BWBB8GZYKW6A9W6HS468D',
              taskId: '0BA01GK0BWB1Z78B3A3PK795SFJW9',
              teammateId: '0AC01GK0BWAQM2G89ZEQW6XCNRHWV',
              workspaceId: '0AD01GK0BWAQZYWRN2T89M5K2620Z',
              createdAt: '2022-11-29T09:16:40+09:00',
              updatedAt: '2022-11-29T09:16:40+09:00',
            },
          ],
          taskFeedLikes: [
            {
              id: '0BI01GK0BWBGQN1W2EYPPC7MAK2RQ',
              taskId: '0BA01GK0BWB1Z78B3A3PK795SFJW9',
              teammateId: '0AC01GK0BWAQM2G89ZEQW6TVYJC17',
              taskFeedId: '0BH01GK0BWBFTRSJ835VPVN7PJXPZ',
              createdAt: '2022-11-29T09:16:40+09:00',
              updatedAt: '2022-11-29T09:16:40+09:00',
            },
            {
              id: '0BI01GK0BWBGQN1W2EYPPC8VQSYS9',
              taskId: '0BA01GK0BWB1Z78B3A3PK795SFJW9',
              teammateId: '0AC01GK0BWAQM2G89ZEQW6V2CG974',
              taskFeedId: '0BH01GK0BWBFTRSJ835VPVN7PJXPZ',
              createdAt: '2022-11-29T09:16:40+09:00',
              updatedAt: '2022-11-29T09:16:40+09:00',
            },
            {
              id: '0BI01GK0BWBGQN1W2EYPPCA2H887C',
              taskId: '0BA01GK0BWB1Z78B3A3PK795SFJW9',
              teammateId: '0AC01GK0BWAQM2G89ZEQW6XCNRHWV',
              taskFeedId: '0BH01GK0BWBFTRSJ835VPVN7PJXPZ',
              createdAt: '2022-11-29T09:16:40+09:00',
              updatedAt: '2022-11-29T09:16:40+09:00',
            },
          ],
          taskFiles: [
            {
              id: '0BK01GK0BWBHF2HWFCARRRASBY4X6',
              projectId: '0AG01GK0BWAWW1RDQ0KJJEKB6HC3G',
              taskId: '0BA01GK0BWB1Z78B3A3PK795SFJW9',
              taskFeedId: '0BH01GK0BWBFTRSJ835VPVN7PJXPZ',
              name: '/images/cat_img.png',
              src: '/images/cat_img.png',
              fileTypeId: '0BJ01GK0BWAQCTAFH007BCWPPTY5E',
              fileType: {
                id: '0BJ01GK0BWAQCTAFH007BCWPPTY5E',
                name: 'Image',
                typeCode: 'IMAGE',
                createdAt: '2022-11-29T09:16:39+09:00',
                updatedAt: '2022-11-29T09:16:39+09:00',
              },
              attached: false,
              createdAt: '2022-11-29T09:16:40+09:00',
              updatedAt: '2022-11-29T09:16:40+09:00',
            },
            {
              id: '0BK01GK0BWBHF2HWFCARRRCZ6WQJ7',
              projectId: '0AG01GK0BWAWW1RDQ0KJJEKB6HC3G',
              taskId: '0BA01GK0BWB1Z78B3A3PK795SFJW9',
              taskFeedId: '0BH01GK0BWBFTRSJ835VPVN7PJXPZ',
              name: '/files/pdf-test.pdf',
              src: '/files/pdf-test.pdf',
              fileTypeId: '0BJ01GK0BWAQCTAFH007BCY3WXH0H',
              fileType: {
                id: '0BJ01GK0BWAQCTAFH007BCY3WXH0H',
                name: 'PDF',
                typeCode: 'PDF',
                createdAt: '2022-11-29T09:16:39+09:00',
                updatedAt: '2022-11-29T09:16:39+09:00',
              },
              attached: false,
              createdAt: '2022-11-29T09:16:40+09:00',
              updatedAt: '2022-11-29T09:16:40+09:00',
            },
            {
              id: '0BK01GK0BWBHF2HWFCARRRGF4VK6G',
              projectId: '0AG01GK0BWAWW1RDQ0KJJEKB6HC3G',
              taskId: '0BA01GK0BWB1Z78B3A3PK795SFJW9',
              taskFeedId: '0BH01GK0BWBFTRSJ835VPVN7PJXPZ',
              name: '/files/pdf-test-2.pdf',
              src: '/files/pdf-test-2.pdf',
              fileTypeId: '0BJ01GK0BWAQCTAFH007BCY3WXH0H',
              fileType: {
                id: '0BJ01GK0BWAQCTAFH007BCY3WXH0H',
                name: 'PDF',
                typeCode: 'PDF',
                createdAt: '2022-11-29T09:16:39+09:00',
                updatedAt: '2022-11-29T09:16:39+09:00',
              },
              attached: false,
              createdAt: '2022-11-29T09:16:40+09:00',
              updatedAt: '2022-11-29T09:16:40+09:00',
            },
            {
              id: '0BK01GK0BWBHF2HWFCARRRGT97N7E',
              projectId: '0AG01GK0BWAWW1RDQ0KJJEKB6HC3G',
              taskId: '0BA01GK0BWB1Z78B3A3PK795SFJW9',
              taskFeedId: '0BH01GK0BWBFTRSJ835VPVN7PJXPZ',
              name: '/files/test.js',
              src: '/files/test.js',
              fileTypeId: '0BJ01GK0BWAQCTAFH007BD0284H77',
              fileType: {
                id: '0BJ01GK0BWAQCTAFH007BD0284H77',
                name: 'Text',
                typeCode: 'TEXT',
                createdAt: '2022-11-29T09:16:39+09:00',
                updatedAt: '2022-11-29T09:16:39+09:00',
              },
              attached: false,
              createdAt: '2022-11-29T09:16:40+09:00',
              updatedAt: '2022-11-29T09:16:40+09:00',
            },
          ],
          taskTags: [
            {
              id: '0BF01GK0BWBC6KJ32RV9KHXQHM2GX',
              tagId: '0BE01GK0BWB0ZRSHP6XPRWB91MDHP',
              taskId: '0BA01GK0BWB1Z78B3A3PK795SFJW9',
              tag: {
                id: '0BE01GK0BWB0ZRSHP6XPRWB91MDHP',
                name: 'Development',
                color: {
                  id: '0AE01GK0BWANSFX67CEBWCVFMWZC8',
                  name: 'orange.400',
                  color: 'orange.400',
                  createdAt: '2022-11-29T09:16:39+09:00',
                  updatedAt: '2022-11-29T09:16:39+09:00',
                },
                createdAt: '2022-11-29T09:16:39+09:00',
                updatedAt: '2022-11-29T09:16:39+09:00',
              },
              createdAt: '2022-11-29T09:16:40+09:00',
              updatedAt: '2022-11-29T09:16:40+09:00',
            },
          ],
          taskCollaborators: [
            {
              id: '0BG01GK0BWBD2VRGD48ASCNVGCMVG',
              taskId: '0BA01GK0BWB1Z78B3A3PK795SFJW9',
              teammateId: '0AC01GK0BWAQM2G89ZEQW6TVYJC17',
              teammate: {
                id: '0AC01GK0BWAQM2G89ZEQW6TVYJC17',
                name: 'Manato Kuroda',
                image: '/images/cat_img.png',
                email: 'manato.kuroda@example.com',
                createdAt: '2022-11-29T09:16:39+09:00',
                updatedAt: '2022-11-29T09:16:39+09:00',
              },
              createdAt: '2022-11-29T09:16:40+09:00',
              updatedAt: '2022-11-29T09:16:40+09:00',
            },
            {
              id: '0BG01GK0BWBD2VRGD48ASCPJH999C',
              taskId: '0BA01GK0BWB1Z78B3A3PK795SFJW9',
              teammateId: '0AC01GK0BWAQM2G89ZEQW6V2CG974',
              teammate: {
                id: '0AC01GK0BWAQM2G89ZEQW6V2CG974',
                name: 'Dan Abrahmov',
                image: '/images/dan.jpg',
                email: 'dan.abrahmov@example.com',
                createdAt: '2022-11-29T09:16:39+09:00',
                updatedAt: '2022-11-29T09:16:39+09:00',
              },
              createdAt: '2022-11-29T09:16:40+09:00',
              updatedAt: '2022-11-29T09:16:40+09:00',
            },
            {
              id: '0BG01GK0BWBD2VRGD48ASCPQDTTDY',
              taskId: '0BA01GK0BWB1Z78B3A3PK795SFJW9',
              teammateId: '0AC01GK0BWAQM2G89ZEQW6XCNRHWV',
              teammate: {
                id: '0AC01GK0BWAQM2G89ZEQW6XCNRHWV',
                name: 'Kent Dodds',
                image: '/images/kent.jpg',
                email: 'kent.dodds@example.com',
                createdAt: '2022-11-29T09:16:39+09:00',
                updatedAt: '2022-11-29T09:16:39+09:00',
              },
              createdAt: '2022-11-29T09:16:40+09:00',
              updatedAt: '2022-11-29T09:16:40+09:00',
            },
          ],
          subTasks: [],
          parentTask: null,
          projectTasks: [
            {
              id: '0BC01GK0BWBA4G55H3FPK89AJEG9J',
              taskId: '0BA01GK0BWB1Z78B3A3PK795SFJW9',
              projectId: '0AG01GK0BWAWW1RDQ0KJJEKB6HC3G',
              projectTaskSectionId: '0AY01GK0BWB63MCY28B35M1XB6H6A',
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
                          text: 'Welcome to the App Development team! We’ll be using this project to track our progress on our Q1 product launch. Final ad designs are in the “Key Resources” section below. Use this form to submit new ideas! 😆',
                          type: 'text',
                        },
                      ],
                      type: 'paragraph',
                    },
                    {
                      type: 'paragraph',
                    },
                    {
                      type: 'paragraph',
                    },
                    {
                      type: 'paragraph',
                    },
                    {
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
                updatedAt: '2022-11-29T09:27:12+09:00',
              },
              createdAt: '2022-11-29T09:16:40+09:00',
              updatedAt: '2022-11-29T09:16:40+09:00',
            },
          ],
          isNew: false,
          taskParentId: '',
          completedAt: '',
          completed: false,
          taskPriorityId: '0AZ01GK0BWB0B1Y7H4B6YASV90HW7',
          dueDate: '2022-12-09T09:16:39+09:00',
          dueTime: '',
          createdBy: '0AC01GK0BWAQM2G89ZEQW6TVYJC17',
          createdAt: '2022-11-29T09:16:39+09:00',
          updatedAt: '2022-11-29T09:26:37+09:00',
        },
        createdAt: '2022-11-29T09:16:40+09:00',
        updatedAt: '2022-11-29T09:16:40+09:00',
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
