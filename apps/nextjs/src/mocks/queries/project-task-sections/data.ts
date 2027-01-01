import deepmerge from 'deepmerge';
import type { Query, Response } from './type';

export const data = (
  options?: Response,
  deepMergeOptions?: deepmerge.Options,
): Query =>
  deepmerge<Query>(
    {
      projectTaskSections: {
        edges: [
          {
            node: {
              id: '0AY01GK0BWB63MCY28B35M1XB6H6A',
              name: 'Backlog',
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
              createdAt: '2022-11-26T09:16:40+09:00',
              updatedAt: '2022-11-29T09:16:40+09:00',
            },
          },
          {
            node: {
              id: '0AY01GK0BWB63MCY28B35M4ABDJEK',
              name: 'Ready',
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
              createdAt: '2022-11-27T09:16:40+09:00',
              updatedAt: '2022-11-29T09:16:40+09:00',
            },
          },
          {
            node: {
              id: '0AY01GK0BWB63MCY28B35M5DTFJ4N',
              name: 'In Progress',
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
              createdAt: '2022-11-28T09:16:40+09:00',
              updatedAt: '2022-11-29T09:16:40+09:00',
            },
          },
          {
            node: {
              id: '0AY01GK0BWB63MCY28B35M61RNK2R',
              name: 'Done',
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
